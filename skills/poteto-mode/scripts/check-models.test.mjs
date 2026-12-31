import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const checker = fileURLToPath(new URL("./check-models.mjs", import.meta.url));
const example = readFileSync(new URL("../../setup-pstack/SKILL.md", import.meta.url), "utf8");
const defaults = JSON.parse(example.split("```json")[1].split("```")[0]);

function project(t) {
  const cwd = mkdtempSync(join(tmpdir(), "pstack roles "));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  return cwd;
}

function run(t, args, input, cwd = project(t)) {
  const result = spawnSync(process.execPath, [checker, "--json", ...args], {cwd, input, encoding: "utf8"});
  assert.equal(result.error, undefined);
  assert.equal(result.stderr, "");
  return {cwd, status: result.status, report: JSON.parse(result.stdout)};
}

function check(t, roles) {
  return run(t, ["-"], JSON.stringify({version: 1, roles}));
}

test("an unconfigured project previews the documented defaults without writing files", t => {
  const {cwd, status, report} = run(t, []);
  assert.equal(status, 0);
  assert.equal(report.source, "defaults");
  assert.deepEqual(report.roles, defaults.roles);
  assert.deepEqual(report.needsHostCheck, []);
  assert.equal(report.crossJudge, "skip");
  assert.deepEqual(readdirSync(cwd), []);
});

test("preview preserves panel seats and pool order, deduplicating only host checks", t => {
  const a = {model: "sample", reasoning_effort: "high"};
  const b = {model: "sample", reasoning_effort: "medium"};
  const pool = [{model: "auto"}, b, a];
  const {report, status} = check(t, {
    "arena runners": [a, a, b],
    "arena cross-judge pool": pool,
    "swarm workers": a,
  });
  assert.equal(status, 0);
  assert.deepEqual(report.roles["arena runners"], [a, a, b]);
  assert.deepEqual(report.roles["arena cross-judge pool"], pool);
  assert.equal(report.crossJudge, "check-vendor");
  assert.deepEqual(report.needsHostCheck, [a, b]);
  assert.equal(report.roles["interrogate reviewers"].length, 2);
});

test("reports all invalid role paths and never substitutes a default for a bad selection", t => {
  const {status, report} = check(t, {
    "bug-fix": [],
    "how explainer": {model: "  "},
    "arena runners": [],
    "architect runners": {model: "auto"},
    "interrogate reviewers": [null, {model: "auto", reasoning_effort: "high"}],
    "arena cross-judge pool": [{model: "inherit-parent", reasoning_effort: null}],
    "swarm workers": {model: "sample", reasoning_effort: 42},
  });
  assert.equal(status, 1);
  assert.equal(report.roles, undefined);
  for (const path of ["bug-fix", "how explainer", "arena runners", "architect runners",
    "interrogate reviewers[0]", "interrogate reviewers[1]", "arena cross-judge pool[0]", "swarm workers"]) {
    assert.ok(report.errors.some(error => error.includes(path)), path);
  }
});

test("accepts a Windows BOM and leaves retired and unknown settings untouched", t => {
  const dir = project(t);
  const file = join(dir, "my models.json");
  const raw = "\uFEFF" + JSON.stringify({version: 1, roles: {
    "why investigators": ["legacy"], "new role": 12, "perf-issue": {model: "auto"},
  }});
  writeFileSync(file, raw);
  const {report, status} = run(t, [file], undefined, dir);
  assert.equal(status, 0);
  assert.deepEqual(report.ignoredRoles, ["why investigators", "new role"]);
  assert.deepEqual(report.needsHostCheck, []);
  assert.equal(readFileSync(file, "utf8"), raw);
});

test("accepts project candidates and keeps external previews on stdin", t => {
  const root = project(t);
  const cwd = join(root, "project");
  mkdirSync(cwd);
  const json = JSON.stringify({version: 1, roles: {"bug-fix": {model: "sample"}}});
  writeFileSync(join(cwd, "candidate.json"), json);
  writeFileSync(join(root, "candidate.json"), json);
  const local = run(t, ["candidate.json"], undefined, cwd);
  const piped = run(t, ["-"], json, cwd);
  assert.equal(local.status, 0);
  assert.equal(piped.status, 0);
  assert.deepEqual(local.report.roles, piped.report.roles);
  for (const file of [join("..", "candidate.json"), join(root, "candidate.json")]) {
    const outside = run(t, [file], undefined, cwd);
    assert.equal(outside.status, 1);
    assert.match(outside.report.errors[0], /project/);
    assert.equal(outside.report.roles, undefined);
  }
});

test("a link within the project can select a nested candidate with spaces", t => {
  const cwd = project(t);
  const nested = join(cwd, "saved configurations", "review");
  mkdirSync(nested, {recursive: true});
  writeFileSync(join(nested, "my models.json"), JSON.stringify(defaults));
  symlinkSync(nested, join(cwd, "current"), "junction");
  const name = join("current", "my models.json");
  const {status, report} = run(t, [name], undefined, cwd);
  assert.equal(status, 0);
  assert.equal(report.source, name);
  assert.deepEqual(report.roles, defaults.roles);
});

test("the project boundary applies to default and explicit paths through links", t => {
  const cwd = project(t);
  const external = project(t);
  writeFileSync(join(external, "models.json"), JSON.stringify(defaults));
  mkdirSync(join(cwd, ".codex"));
  symlinkSync(external, join(cwd, ".codex", "pstack"), "junction");
  for (const args of [[], [".codex/pstack/models.json"]]) {
    const result = run(t, args, undefined, cwd);
    assert.equal(result.status, 1);
    assert.match(result.report.errors[0], /project/);
  }
});

test("named candidates must be regular JSON files", t => {
  const cwd = project(t);
  writeFileSync(join(cwd, "config.txt"), JSON.stringify(defaults));
  mkdirSync(join(cwd, "folder.json"));
  for (const file of ["config.txt", "folder.json"]) {
    const result = run(t, [file], undefined, cwd);
    assert.equal(result.status, 1);
    assert.match(result.report.errors[0], /JSON file/);
  }
});

test("missing explicit paths, broken JSON, unsupported versions and non-object roles fail", t => {
  assert.equal(run(t, ["absent.json"]).status, 1);
  for (const raw of ["{", "null", "[]", '{"version":2,"roles":{}}', '{"version":1,"roles":[]}']) {
    const {status, report} = run(t, ["-"], raw);
    assert.equal(status, 1);
    assert.ok(report.errors.length);
  }
});

test("flags misspelled fields without treating them as effort overrides", t => {
  const {report, status} = check(t, {"arena runners": [{model: "sample", "reasoning-effort": "high"}]});
  assert.equal(status, 0);
  assert.deepEqual(report.ignoredFields, ["arena runners[0].reasoning-effort"]);
  assert.deepEqual(report.needsHostCheck, [{model: "sample"}]);
});

test("a control character cannot create a second line in a role preview", t => {
  assert.equal(check(t, {"bug-fix": {model: "model\nfake"}}).status, 1);
  assert.equal(check(t, {"bug-fix": {model: "sample", reasoning_effort: "high\u001b[0m"}}).status, 1);
});

test("text mode reads the project file and distinguishes run counts from judge candidates", t => {
  const cwd = mkdtempSync(join(tmpdir(), "pstack project "));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  mkdirSync(join(cwd, ".codex/pstack"), {recursive: true});
  const file = join(cwd, ".codex/pstack/models.json");
  writeFileSync(file, JSON.stringify({version: 1, roles: {"arena runners": [{model: "example"}]}}));
  const {status, stdout} = spawnSync(process.execPath, [checker], {cwd, encoding: "utf8"});
  assert.equal(status, 0);
  assert.match(stdout, /arena runners.*1 run.*example/);
  assert.match(stdout, /arena cross-judge pool.*skip/);
  assert.match(stdout, /host check.*example/i);
});
