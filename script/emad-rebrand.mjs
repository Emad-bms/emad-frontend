#!/usr/bin/env node
/* eslint-disable no-console, no-undef, no-await-in-loop, consistent-return, import-x/no-dynamic-require -- Node CLI, not part of the app bundle */
// Modified by Emad — additive tooling (doc 06 §4 B2/B7, doc 13 §4.3, §8).
//
//   node script/emad-rebrand.mjs --icons            # regenerate public/static/icons + the loading logo from brand/emad-mark.svg (needs sharp)
//   node script/emad-rebrand.mjs --modifications    # write EMAD-MODIFICATIONS.md (Apache-2.0 §4(b)) from git against the upstream tag
//   node script/emad-rebrand.mjs --text "…"         # show how a string is rebranded (debug)
//
// The string transform itself runs inside the build (build-scripts/emad-rebrand.cjs); this CLI
// only regenerates assets and the licence bookkeeping.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { rebrandText } = require(
  resolve(ROOT, "build-scripts/emad-rebrand.cjs")
);

const INK = "#181715"; // Emad ink (doc 06 §2 dark surface)
const MARK_SVG = resolve(ROOT, "brand/emad-mark.svg");
const MONO_SVG = resolve(ROOT, "brand/emad-mark-mono.svg");
const ICONS_DIR = resolve(ROOT, "public/static/icons");
const IMAGES_DIR = resolve(ROOT, "public/static/images");

// Additive paths never count against the modified-upstream budget (doc 13 §4).
const ADDITIVE_PREFIXES = [
  "src/panels/emad-",
  "src/emad/",
  "src/translations/emad/",
  "brand/",
  "script/emad-",
  "build-scripts/emad-",
  "public/static/emad/",
  "public/static/fonts/emad/",
  ".github/workflows/build.yml",
  "EMAD-MODIFICATIONS.md",
  "NOTICE",
  "THIRD_PARTY_NOTICES.md",
];

function markInner() {
  const svg = readFileSync(MARK_SVG, "utf8");
  return svg.slice(svg.indexOf("<g"), svg.lastIndexOf("</g>") + 4);
}

// One SVG document per icon variant: an optional background plus the mark centred at `scale`.
function iconSvg({ size, background, radius, scale, wide = false }) {
  const box = 1000;
  const w = wide ? box * 2 : box;
  const rx = radius ? Math.round(box * radius) : 0;
  const glyphSide = box * scale;
  const offset = (box - glyphSide) / 2;
  const xOffset = wide ? offset + box / 2 : offset;
  const rect = background
    ? `<rect x="0" y="0" width="${w}" height="${box}" rx="${rx}" ry="${rx}" fill="${background}"/>`
    : "";
  const width = wide ? Math.round((size * 310) / 150) : size;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${size}" viewBox="0 0 ${w} ${box}" preserveAspectRatio="xMidYMid meet">${rect}<g transform="translate(${xOffset} ${offset}) scale(${(glyphSide / 694).toFixed(6)}) translate(-153 -153)">${markInner()}</g></svg>`;
}

async function loadSharp() {
  try {
    // CommonJS resolution honours NODE_PATH, ESM import() does not.
    return require("sharp");
  } catch {
    console.error(
      "sharp is not installed (it is not a dependency of the fork on purpose). Install it in a scratch directory and run with NODE_PATH=<dir>/node_modules, e.g.\n  mkdir -p /tmp/brand-tools && cd /tmp/brand-tools && npm init -y && npm i sharp && cd - && NODE_PATH=/tmp/brand-tools/node_modules node script/emad-rebrand.mjs --icons"
    );
    process.exit(2);
  }
}

// ICO container with PNG entries (supported by every current browser).
function icoFromPngs(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  const dir = [];
  let offset = 6 + 16 * entries.length;
  for (const { size, png } of entries) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    dir.push(entry);
    offset += png.length;
  }
  return Buffer.concat([header, ...dir, ...entries.map((e) => e.png)]);
}

async function generateIcons() {
  const sharp = await loadSharp();
  mkdirSync(ICONS_DIR, { recursive: true });
  const render = async (spec, size) =>
    sharp(Buffer.from(iconSvg({ ...spec, size })))
      .png()
      .toBuffer();
  const written = [];
  // Favicons: ink rounded square, mark at 76 % — legible on light and dark tab bars.
  for (const size of [16, 32, 192, 384, 512, 1024]) {
    const png = await render(
      { background: INK, radius: 0.18, scale: 0.76 },
      size
    );
    writeFileSync(resolve(ICONS_DIR, `favicon-${size}x${size}.png`), png);
    written.push(`favicon-${size}x${size}.png`);
  }
  // Apple touch icon: full-bleed ink square (iOS rounds it).
  writeFileSync(
    resolve(ICONS_DIR, "favicon-apple-180x180.png"),
    await render({ background: INK, scale: 0.72 }, 180)
  );
  written.push("favicon-apple-180x180.png");
  // Maskable icons: mark inside the 80 % safe zone.
  for (const size of [48, 72, 96, 128, 192, 384, 512]) {
    writeFileSync(
      resolve(ICONS_DIR, `maskable_icon-${size}x${size}.png`),
      await render({ background: INK, scale: 0.6 }, size)
    );
    written.push(`maskable_icon-${size}x${size}.png`);
  }
  // Windows tiles: transparent mark on the tile colour of browserconfig.xml.
  for (const size of [70, 150, 310]) {
    writeFileSync(
      resolve(ICONS_DIR, `tile-win-${size}x${size}.png`),
      await render({ scale: 0.7 }, size)
    );
    written.push(`tile-win-${size}x${size}.png`);
  }
  writeFileSync(
    resolve(ICONS_DIR, "tile-win-310x150.png"),
    await render({ scale: 0.6, wide: true }, 150)
  );
  written.push("tile-win-310x150.png");
  const ico = icoFromPngs(
    await Promise.all(
      [16, 32, 48].map(async (size) => ({
        size,
        png: await render({ background: INK, radius: 0.18, scale: 0.76 }, size),
      }))
    )
  );
  writeFileSync(resolve(ICONS_DIR, "favicon.ico"), ico);
  written.push("favicon.ico");
  writeFileSync(resolve(ICONS_DIR, "mask-icon.svg"), readFileSync(MONO_SVG));
  written.push("mask-icon.svg");
  writeFileSync(
    resolve(ICONS_DIR, "browserconfig.xml"),
    `<?xml version="1.0" encoding="utf-8"?>\n<browserconfig>\n  <msapplication>\n    <tile>\n      <square70x70logo src="/static/icons/tile-win-70x70.png"/>\n      <square150x150logo src="/static/icons/tile-win-150x150.png"/>\n      <wide310x150logo src="/static/icons/tile-win-310x150.png"/>\n      <square310x310logo src="/static/icons/tile-win-310x310.png"/>\n      <TileColor>${INK}</TileColor>\n    </tile>\n  </msapplication>\n</browserconfig>\n`
  );
  written.push("browserconfig.xml");
  // Launch screen logo (B3): same file name, Emad mark.
  writeFileSync(
    resolve(IMAGES_DIR, "home-assistant-logo-loading.svg"),
    readFileSync(MARK_SVG)
  );
  written.push("../images/home-assistant-logo-loading.svg");
  console.log(`icons written to ${ICONS_DIR}:\n  ${written.join("\n  ")}`);
}

function upstreamTag() {
  const version = readFileSync(resolve(ROOT, "pyproject.toml"), "utf8").match(
    /version\s*=\s*"([^"]+)"/
  )[1];
  return version;
}

function writeModifications() {
  const tag = upstreamTag();
  const status = execFileSync(
    "git",
    ["diff", "--name-status", `${tag}..HEAD`],
    { cwd: ROOT, encoding: "utf8" }
  )
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => line.split("\t"))
    .map(([code, a, b]) => ({ code: code[0], path: b || a }));
  const isAdditive = (p) =>
    ADDITIVE_PREFIXES.some((prefix) => p.startsWith(prefix));
  const modified = status.filter((f) => !isAdditive(f.path) && f.code !== "A");
  const added = status.filter((f) => isAdditive(f.path) || f.code === "A");
  const numstat = execFileSync(
    "git",
    [
      "diff",
      "--numstat",
      `${tag}..HEAD`,
      "--",
      ...modified.filter((f) => f.code === "M").map((f) => f.path),
    ],
    { cwd: ROOT, encoding: "utf8" }
  )
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => line.split("\t"))
    .reduce(
      (acc, [add, del]) => acc + (Number(add) || 0) + (Number(del) || 0),
      0
    );
  const commits = execFileSync("git", ["rev-list", "--count", `${tag}..HEAD`], {
    cwd: ROOT,
    encoding: "utf8",
  }).trim();
  const lines = [
    "# EMAD-MODIFICATIONS.md",
    "",
    `Modified files of the Home Assistant frontend (upstream tag \`${tag}\`, Apache License 2.0 §4(b)).`,
    "Generated by `node script/emad-rebrand.mjs --modifications`; every listed source file carries a",
    '"Modified by Emad" notice. Additive Emad files (new panels, brand assets, build helpers) are listed',
    "separately and are not modifications of upstream files. The core patch series applied at image build",
    "time lives in `emad-site-controller/patches/core/` and is listed in that repository's EMAD-MODIFICATIONS.md.",
    "",
    `Branch commits since the tag: ${commits} · modified-upstream line delta (added + removed): ${numstat}`,
    "",
    "## Modified upstream files",
    "",
    ...modified.map(
      (f) =>
        `- \`${f.path}\`${f.code === "D" ? " (removed)" : f.code === "R" ? " (renamed)" : ""}`
    ),
    "",
    "## Additive Emad files",
    "",
    ...added.map((f) => `- \`${f.path}\``),
    "",
  ];
  writeFileSync(resolve(ROOT, "EMAD-MODIFICATIONS.md"), lines.join("\n"));
  console.log(
    `EMAD-MODIFICATIONS.md: ${modified.length} modified upstream files (${numstat} lines), ${added.length} additive files, ${commits} commits since ${tag}`
  );
}

const args = process.argv.slice(2);
if (args.includes("--icons")) {
  await generateIcons();
} else if (args.includes("--modifications")) {
  writeModifications();
} else if (args.includes("--text")) {
  console.log(
    rebrandText(
      args[args.indexOf("--text") + 1] || "",
      args.includes("--ar") ? "ar" : "en"
    )
  );
} else {
  console.log(
    "usage: node script/emad-rebrand.mjs --icons | --modifications | --text <string> [--ar]"
  );
  process.exit(1);
}
