import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { runCoreChecks } from "./core-check.mjs";
import { NATIVE_QA_CHECK_IDS, verifyManifestFiles, verifyTrackedManifest } from "../update/updater.mjs";

const root = new URL("../../", import.meta.url);
const manifestPath = ".cn-pilot/update/manifest.json";
const manifest = JSON.parse(fs.readFileSync(new URL(manifestPath, root), "utf8"));

function fixture(t) {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), "cnp-native-qa-"));
  t.after(() => fs.rmSync(workspace, { recursive: true, force: true }));
  for (const relative of [...manifest.managedFiles.map(({ path: item }) => item), manifestPath, ".gitignore"]) {
    const dest = path.join(workspace, relative);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(new URL(relative, root), dest);
  }
  return workspace;
}

test("distribución canónica: QA, inventario y hashes", () => {
  const report = runCoreChecks();
  assert.equal(report.status, "PASS");
  assert.equal(report.version, "4.0.0");
  assert.deepEqual(report.checks.map(({ id }) => id), NATIVE_QA_CHECK_IDS);
  assert.deepEqual(manifest.updaterRuntimes, ["codex"]);
  assert.equal(verifyManifestFiles(process.cwd()).verified, manifest.managedFiles.length);
  assert.equal(verifyTrackedManifest(process.cwd()).trackedFiles, manifest.managedFiles.length);
});

test("el QA permite contexto, configuraciones y skills propias en un proyecto derivado", (t) => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, "PROYECTO.md"), "Proyecto histórico con datos de la instalación anterior.\n");
  fs.mkdirSync(path.join(root, ".agents/skills/personal"));
  fs.writeFileSync(path.join(root, ".agents/skills/personal/SKILL.md"), "# Personal\n");
  assert.deepEqual(runCoreChecks(root).findings, [{
    id: "core.optionalScaffold", status: "WARN", path: "recursos/README.md",
    note: "Expected input scaffold; not required to run Core", code: "ENOENT",
  }]);
});

test("el QA bloquea skills inválidas y rutas de runtime sin protección", (t) => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, ".agents/skills/cnp-diseno/SKILL.md"), "---\nname: another\ndescription: Prueba\n---\nUsa .kilo/skills.\n");
  fs.writeFileSync(path.join(root, ".gitignore"), "otro\n");
  const report = runCoreChecks(root);
  assert.equal(report.status, "FAIL");
  for (const id of ["skills.native", "runtime.gitignore"]) {
    assert.ok(report.findings.some((finding) => finding.id === id && finding.status === "FAIL"));
  }
});

test("el QA detecta un archivo gestionado ausente", (t) => {
  const root = fixture(t);
  fs.unlinkSync(path.join(root, ".cn-pilot/config/responsive.json"));
  assert.ok(runCoreChecks(root).findings.some(({ id, status }) => id === "security.managedPaths" && status === "FAIL"));
});
