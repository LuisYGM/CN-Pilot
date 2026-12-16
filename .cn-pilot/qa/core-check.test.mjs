import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { runCoreChecks } from "./core-check.mjs";

const root = new URL("../../", import.meta.url);
const files = ["AGENTS.md", ".cn-pilot-version", ".gitignore", ".cn-pilot/NUCLEO.md",
  ".cn-pilot/config", ".cn-pilot/qa/README.md", "README.md", ".agents/skills"];

function fixture(t) {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), "cnp-native-qa-"));
  t.after(() => fs.rmSync(workspace, { recursive: true, force: true }));
  for (const relative of files) {
    const dest = path.join(workspace, relative);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.cpSync(new URL(relative, root), dest, { recursive: true });
  }
  return workspace;
}

test("distribución canónica: Core y skills nativas", () => {
  const report = runCoreChecks();
  assert.equal(report.status, "PASS");
  assert.equal(report.version, fs.readFileSync(new URL(".cn-pilot-version", root), "utf8").trim());
  assert.ok(report.checks.find(({ id }) => id === "skills.native").details.count > 0);
});

test("el QA permite contexto, configuración y skills propias", (t) => {
  const workspace = fixture(t);
  fs.writeFileSync(path.join(workspace, "PROYECTO.md"), "Contexto del usuario.\n");
  fs.mkdirSync(path.join(workspace, ".agents/skills/personal"));
  fs.writeFileSync(path.join(workspace, ".agents/skills/personal/SKILL.md"), "# Personal\n");
  assert.deepEqual(runCoreChecks(workspace).findings, [{
    id: "core.optionalScaffold", status: "WARN", path: "recursos/README.md", code: "ENOENT",
  }]);
});

test("el QA detecta una skill inválida y secrets sin protección", (t) => {
  const workspace = fixture(t);
  fs.writeFileSync(path.join(workspace, ".agents/skills/cnp-creative-web-experience/SKILL.md"), "---\nname: another\ndescription: Prueba\n---\nUsa .kilo/skills.\n");
  fs.writeFileSync(path.join(workspace, ".gitignore"), "otro\n");
  const report = runCoreChecks(workspace);
  assert.equal(report.status, "FAIL");
  for (const id of ["skills.native", "secrets.gitignore"]) {
    assert.ok(report.findings.some((finding) => finding.id === id && finding.status === "FAIL"));
  }
});

test("el QA detecta archivos esenciales ausentes", (t) => {
  const workspace = fixture(t);
  fs.unlinkSync(path.join(workspace, ".cn-pilot/config/responsive.json"));
  fs.unlinkSync(path.join(workspace, ".agents/skills/cnp-creative-web-experience/SKILL.md"));
  const report = runCoreChecks(workspace);
  for (const id of ["core.paths", "skills.native"]) {
    assert.ok(report.findings.some((finding) => finding.id === id && finding.status === "FAIL"));
  }
});

test("detecta perfiles antiguos y referencias a skills ausentes", (t) => {
  const workspace = fixture(t);
  fs.mkdirSync(path.join(workspace, ".codex/agents"), { recursive: true });
  fs.appendFileSync(path.join(workspace, ".agents/skills/cnp-creative-web-experience/SKILL.md"), "\nConsulta cnp-removed-skill.\n");
  const report = runCoreChecks(workspace);
  for (const id of ["core.noLegacy", "skills.native"]) {
    assert.ok(report.findings.some((finding) => finding.id === id && finding.status === "FAIL"));
  }
});
