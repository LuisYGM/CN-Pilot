import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { prepareMultidisciplinary, suite } from "../agent-evals/prepare-multidisciplinary.mjs";
import { validateWorkspaceTarget } from "../agent-evals/prepare.mjs";

test("los escenarios multidisciplinarios conservan el contexto y preparan skills nativas", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "cnp-multi-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const scenario of suite.scenarios) {
    const fixture = path.join(root, scenario.id);
    const record = prepareMultidisciplinary(scenario.id, fixture);
    assert.equal(record.result, "INCONCLUSIVE");
    assert.equal(record.evidenceLevel, "PREPARED_NOT_EXECUTED");
    assert.ok(fs.existsSync(path.join(fixture, ".agents/skills/cnp-wordpress/SKILL.md")));
    assert.ok(fs.existsSync(path.join(fixture, "PROYECTO.md")));
    for (const relative of [".git", ".kilo", "artefactos"]) assert.ok(!fs.existsSync(path.join(fixture, relative)));
    assert.throws(() => validateWorkspaceTarget(fixture), /already exists/);
  }
});
