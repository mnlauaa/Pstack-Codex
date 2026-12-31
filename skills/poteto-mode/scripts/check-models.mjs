#!/usr/bin/env node
import { readdirSync, readFileSync, realpathSync } from "node:fs";
import { extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";

const projectFile = ".codex/pstack/models.json";
const singles = [
  "feature, refactoring", "bug-fix", "perf-issue", "hillclimb", "judgment and prose",
  "hardest tasks", "how explainer", "swarm workers",
];
const panels = ["arena runners", "architect runners", "interrogate reviewers"];
const pool = "arena cross-judge pool";
const inherited = {model: "inherit-parent"};
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const control = /[\p{Cc}\p{Zl}\p{Zp}]/u;
const isName = value => typeof value === "string" && value.length > 0 && value.trim() === value && !control.test(value);
const explicit = ({model}) => model !== "inherit-parent" && model !== "auto";

function projectName(root, path) {
  const name = relative(root, path);
  if (isAbsolute(name) || name === ".." || name.startsWith(`..${sep}`) ||
      (process.platform === "win32" && name.includes(":")) || extname(name).toLowerCase() !== ".json") {
    throw new Error("Expected a JSON file inside the project. For external input, use - on stdin.");
  }
  return name;
}

// Select directories and a regular file from the project's own entries.
// A CLI argument can select a name but cannot supply the path we open.
function readProjectJson(root, name) {
  const parts = name.split(sep);
  const filename = parts.pop();
  let dir = root;
  for (const part of parts) {
    const child = readdirSync(dir, {withFileTypes: true}).find(e => e.isDirectory() && e.name === part);
    if (!child) throw new Error("Expected a directory inside the project.");
    dir = join(dir, child.name);
  }
  const file = readdirSync(dir, {withFileTypes: true}).find(e => e.isFile() && e.name === filename);
  if (!file) throw new Error("Expected a regular JSON file.");
  return readFileSync(join(dir, file.name), "utf8");
}

function readCandidate(file) {
  if (file === "-") return readFileSync(0, "utf8");
  const root = realpathSync.native(".");
  const candidate = resolve(root, file ?? projectFile);
  // Check the argument before filesystem access, then check the resolved target of any links.
  projectName(root, candidate);
  return readProjectJson(root, projectName(root, realpathSync.native(candidate)));
}

function loadConfig(file) {
  try {
    const raw = readCandidate(file);
    return {source: file ?? projectFile, config: JSON.parse(raw.replace(/^\uFEFF/, ""))};
  } catch (error) {
    if (file !== undefined || error.code !== "ENOENT") throw error;
    return {source: "defaults", config: {version: 1, roles: {}}};
  }
}

function preview({source, config}) {
  if (!isObject(config) || config.version !== 1 || !isObject(config.roles)) {
    return {source, errors: ["Expected version 1 and a roles object."]};
  }

  const roles = {};
  const errors = [];
  const ignoredFields = [];
  const checks = new Map();
  function choice(value, path) {
    if (!isObject(value) || !isName(value.model)) {
      errors.push(`${path}: expected an object with a nonempty model name`);
      return;
    }
    const {model, reasoning_effort} = value;
    for (const key of Object.keys(value)) {
      if (key !== "model" && key !== "reasoning_effort") ignoredFields.push(`${path}.${key}`);
    }
    if (Object.hasOwn(value, "reasoning_effort")) {
      if (!explicit(value)) errors.push(`${path}: omit reasoning_effort for ${model}`);
      else if (!isName(reasoning_effort)) errors.push(`${path}: invalid reasoning_effort`);
    }
    const pair = reasoning_effort === undefined ? {model} : {model, reasoning_effort};
    if (explicit(pair)) checks.set(JSON.stringify(pair), pair);
    return pair;
  }

  for (const role of singles) {
    roles[role] = Object.hasOwn(config.roles, role) ? choice(config.roles[role], role) : inherited;
  }
  for (const role of [...panels, pool]) {
    const fallback = role === pool ? [inherited] : [inherited, inherited];
    const entries = Object.hasOwn(config.roles, role) ? config.roles[role] : fallback;
    if (!Array.isArray(entries) || entries.length === 0) {
      errors.push(`${role}: expected a nonempty list`);
      continue;
    }
    roles[role] = entries.map((entry, i) => choice(entry, `${role}[${i}]`));
  }
  if (errors.length) return {source, errors};

  return {
    source, roles, ignoredFields,
    ignoredRoles: Object.keys(config.roles).filter(role => !Object.hasOwn(roles, role)),
    needsHostCheck: [...checks.values()],
    crossJudge: roles[pool].some(explicit) ? "check-vendor" : "skip",
  };
}

function describe({model, reasoning_effort}) {
  return reasoning_effort ? `${model} (${reasoning_effort})` : model;
}

function printPreview({source, roles, ignoredRoles, ignoredFields, needsHostCheck, crossJudge}) {
  console.log(`Source: ${source}`);
  for (const role of singles) console.log(`${role}: ${describe(roles[role])}`);
  for (const role of panels) {
    const runs = roles[role];
    console.log(`${role} (${runs.length} run${runs.length === 1 ? "" : "s"}): ${runs.map(describe).join(", ")}`);
  }
  const judge = crossJudge === "skip" ? "skip" : "check vendor for one judge";
  console.log(`${pool} (${judge}): ${roles[pool].map(describe).join(", ")}`);
  if (ignoredRoles.length) console.log(`Unused roles: ${JSON.stringify(ignoredRoles)}`);
  if (ignoredFields.length) console.log(`Unused fields: ${JSON.stringify(ignoredFields)}`);
  if (needsHostCheck.length) console.log(`Needs host check: ${needsHostCheck.map(describe).join(", ")}`);
}

let report;
let json = false;
try {
  const {positionals, values} = parseArgs({options: {json: {type: "boolean"}}, allowPositionals: true});
  json = values.json;
  if (positionals.length > 1) throw new Error("Usage: node check-models.mjs [--json] [path|-]");
  report = preview(loadConfig(positionals[0]));
} catch (error) {
  report = {errors: [error instanceof SyntaxError ? "Invalid JSON in model configuration." : error.message]};
}
if (json) console.log(JSON.stringify(report, null, 2));
else if (report.errors) console.error(report.errors.join("\n"));
else printPreview(report);
if (report.errors) process.exitCode = 1;
