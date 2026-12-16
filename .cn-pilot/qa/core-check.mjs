import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const REQUIRED = [
  "AGENTS.md", ".cn-pilot/NUCLEO.md", ".cn-pilot/config/responsive.json",
  ".cn-pilot/qa/README.md", "README.md", ".gitignore",
];
const OPTIONAL = "recursos/README.md";

function inspect(root, relative, directory = false) {
  let current = root;
  for (const component of relative.split("/")) {
    current = path.join(current, component);
    const stat = fs.lstatSync(current, { throwIfNoEntry: false });
    if (!stat) return { code: "ENOENT" };
    if (stat.isSymbolicLink()) return { code: "SYMLINK_PATH" };
  }
  const stat = fs.statSync(current);
  return (directory ? stat.isDirectory() : stat.isFile()) ? { file: current } : { code: "UNEXPECTED_TYPE" };
}

function read(root, relative) {
  const result = inspect(root, relative);
  return result.file ? fs.readFileSync(result.file, "utf8") : "";
}

function validateSkills(root) {
  const base = ".agents/skills";
  const found = inspect(root, base, true);
  const problems = [];
  if (!found.file) return { count: 0, problems: [base] };

  // CN Pilot reserves cnp-*; user-defined skills outside this prefix remain independent.
  const names = fs.readdirSync(found.file).filter((name) => name.startsWith("cnp-")).sort();
  if (!names.length) problems.push("No hay skills nativas de CN Pilot.");
  for (const name of names) {
    const folder = base + "/" + name;
    if (!inspect(root, folder, true).file) {
      problems.push(folder);
      continue;
    }
    const relative = folder + "/SKILL.md";
    const body = read(root, relative);
    const header = body.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/);
    const declared = header?.[1].match(/^name: ([a-z0-9-]+)\s*$/m)?.[1];
    const description = header?.[1].match(/^description: (.+)$/m)?.[1]?.trim();
    if (declared !== name || !description || !header?.[2].trim()) problems.push(relative);

    const walk = (subpath) => {
      const dir = inspect(root, subpath, true);
      if (!dir.file) { problems.push(subpath); return; }
      for (const entry of fs.readdirSync(dir.file, { withFileTypes: true })) {
        const item = subpath + "/" + entry.name;
        if (entry.isDirectory()) walk(item);
        else if (!inspect(root, item).file) problems.push(item);
        else if (/\.md$/i.test(item) && /(?:\.kilo\/|\.cn-pilot\/adapters\/|^agent:)/m.test(read(root, item))) problems.push(item);
      }
    };
    walk(folder);
    for (const match of body.matchAll(/\bcnp-[a-z0-9-]+\b/g)) {
      if (!names.includes(match[0])) problems.push(relative + ": " + match[0]);
    }
  }
  return { count: names.length, problems: [...new Set(problems)] };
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
  add("core.optionalScaffold", Boolean(scaffold.file), { path: OPTIONAL, code: scaffold.code },
    scaffold.code === "ENOENT" ? "WARN" : "FAIL");
  const skills = validateSkills(root);
  add("skills.native", skills.problems.length === 0, skills);
  const ignored = read(root, ".gitignore").split(/\r?\n/).includes(".env");
  add("secrets.gitignore", ignored, { path: ".gitignore" });
  const legacy = [".kilo", ".codex/agents", ".cn-pilot/update", ".cn-pilot/adapters", "kilo.jsonc", ".kiloignore"]
    .filter((item) => fs.lstatSync(path.join(root, item), { throwIfNoEntry: false }));
  add("core.noLegacy", legacy.length === 0, { legacy });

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
