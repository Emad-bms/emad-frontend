#!/usr/bin/env node
/* eslint-disable no-console, no-undef, import-x/no-dynamic-require -- Node CLI, not part of the app bundle */
// Modified by Emad — additive CI assertion (doc 06 §4.3, doc 13 §6): the built surfaces must not
// carry the upstream product name outside the protected phrases (installation types, API values)
// and the licence attribution keys.
import { createRequire } from "node:module";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { KEEP_KEY_PREFIXES, offendingOccurrences } = require(
  resolve(ROOT, "build-scripts/emad-rebrand.cjs")
);
const OUT = resolve(ROOT, "hass_frontend");

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const targets = [
  ...walk(resolve(OUT, "frontend_latest")).filter((f) => f.endsWith(".js")),
  ...walk(resolve(OUT, "frontend_es5")).filter((f) => f.endsWith(".js")),
  ...walk(resolve(OUT, "static/translations")).filter((f) =>
    f.endsWith(".json")
  ),
  ...[
    "index.html",
    "onboarding.html",
    "authorize.html",
    "sw-modern.js",
    "sw-legacy.js",
    "service_worker.js",
  ].map((f) => resolve(OUT, f)),
].filter((f) => {
  try {
    return statSync(f).isFile();
  } catch {
    return false;
  }
});

let failures = 0;
let scanned = 0;
for (const file of targets) {
  scanned += 1;
  const text = readFileSync(file, "utf8");
  if (file.endsWith(".json")) {
    // Flattened translation fragments: check per key so the attribution keys stay allowed.
    const data = JSON.parse(text);
    for (const [key, value] of Object.entries(data)) {
      if (typeof value !== "string") continue;
      if (KEEP_KEY_PREFIXES.some((p) => key.startsWith(p))) continue;
      for (const hit of offendingOccurrences(value)) {
        failures += 1;
        console.log(`${file.replace(ROOT + "/", "")} :: ${key} :: ${hit}`);
      }
    }
    continue;
  }
  for (const hit of offendingOccurrences(text)) {
    failures += 1;
    console.log(`${file.replace(ROOT + "/", "")} :: ${hit}`);
  }
}
console.log(
  `emad-check-strings: scanned ${scanned} files, ${failures} offending occurrence(s)`
);
process.exit(failures ? 1 : 0);
