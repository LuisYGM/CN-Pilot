import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { verifyManifestMetadata } from "../update/updater.mjs";

const SCRIPT = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(SCRIPT), "../..");
const REQUIRED = [
  "AGENTS.md", ".cn-pilot/NUCLEO.md", ".cn-pilot/MANIFIESTO.md",
  ".cn-pilot/update/updater.mjs", ".cn-pilot/update/manifest.json",
  ".cn-pilot/documentacion/EMPIEZA-AQUI.md",
];
const OPTIONAL = "recursos/README.md";

function inspect(root, relative) {
  let current = root;
  for (const component of relative.split("/")) {
    current = path.join(current, component);
    const stat = fs.lstatSync(current, { throwIfNoEntry: false });
    if (!stat) return { code: "ENOENT" };
    if (stat.isSymbolicLink()) return { code: "SYMLINK_PATH" };
  }
  return fs.statSync(current).isFile() ? { file: current } : { code: "NON_REGULAR_FILE" };
}

function read(root, relative) {
  const result = inspect(root, relative);
  return result.file ? fs.readFileSync(result.file, "utf8") : "";
}

function validateSkills(root, manifest) {
  const paths = manifest.managedFiles.map(({ path: item }) => item).filter((item) => item.startsWith(".agents/skills/"));
  const folders = new Set(paths.map((item) => item.split("/")[2]));
  const problems = [];
  if (!folders.size) problems.push("No hay skills gestionadas.");
  for (const folder of folders) {
    const relative = ".agents/skills/" + folder + "/SKILL.md";
    const body = read(root, relative);
    const header = body.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/);
    const name = header?.[1].match(/^name: ([a-z0-9-]+)\s*$/m)?.[1];
    const description = header?.[1].match(/^description: (.+)$/m)?.[1]?.trim();
    if (!paths.includes(relative) || name !== folder || !description || !header[2].trim()) problems.push(relative);
  }
  for (const relative of paths) {
    if (!inspect(root, relative).file || (/\.md$/i.test(relative) &&
      /(?:\.kilo\/|\.cn-pilot\/adapters\/|^agent:)/m.test(read(root, relative)))) problems.push(relative);
  }
  return { count: folders.size, problems };
}

export function runCoreChecks(rootDir = ROOT) {
  const root = fs.realpathSync(rootDir);
  if (!fs.statSync(root).isDirectory()) throw new Error("La raíz debe ser una carpeta.");
  const checks = [];
  const add = (id, valid, details = {}, level = "FAIL") =>
    checks.push({ id, status: valid ? "PASS" : level, details });

  const version = read(root, ".cn-pilot-version").trim();
  add("core.version", /^\d+\.\d+\.\d+$/.test(version), { version });
  const missing = REQUIRED.filter((item) => !inspect(root, item).file);
  add("core.paths", missing.length === 0, { missing });

  const scaffold = inspect(root, OPTIONAL);
  add("core.optionalScaffold", Boolean(scaffold.file), {
    path: OPTIONAL, note: "Expected input scaffold; not required to run Core", code: scaffold.code,
  }, scaffold.code === "ENOENT" ? "WARN" : "FAIL");

  let verified;
  let manifestError;
  try { verified = verifyManifestMetadata(root); }
  catch (error) { manifestError = error.code ?? "INVALID_MANIFEST"; }
  const skills = verified ? validateSkills(root, verified.manifest) : { problems: ["Manifiesto no válido."] };
  add("skills.native", skills.problems.length === 0, skills);
  const unsafe = verified?.manifest.managedFiles.filter(({ path: item }) => !inspect(root, item).file)
    .map(({ path: item }) => item) ?? [];
  add("security.managedPaths", Boolean(verified) && unsafe.length === 0, { unsafe, code: manifestError });
  const ignored = read(root, ".gitignore").split(/\r?\n/).includes("/.cn-pilot/runtime/");
  add("runtime.gitignore", ignored, { path: ".gitignore" });
  add("distribution.manifest", Boolean(verified), { count: verified?.hashesDeclared, code: manifestError });

  const findings = checks.filter((item) => item.status !== "PASS")
    .map(({ id, status, details }) => ({ id, status, ...details }));
  const status = findings.some((item) => item.status === "FAIL") ? "FAIL" : findings.length ? "WARN" : "PASS";
  return { schemaVersion: 1, version, status, checks, findings };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    const args = process.argv.slice(2);
    const index = args.indexOf("--root");
    const root = index === -1 ? ROOT : args[index + 1];
    if (!root || args.some((arg, i) => arg !== "--json" && (index === -1 || (i !== index && i !== index + 1)))) {
      throw new Error("Uso: core-check.mjs [--json] [--root PATH]");
    }
    const report = runCoreChecks(root);
    if (args.includes("--json")) console.log(JSON.stringify(report));
    else {
      console.log("CN Pilot Core QA " + report.version);
      for (const check of report.checks) console.log(check.status, check.id,
        check.status === "PASS" ? "" : JSON.stringify(check.details));
      console.log("Resultado", report.status);
    }
    process.exitCode = report.status === "FAIL" ? 1 : 0;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
