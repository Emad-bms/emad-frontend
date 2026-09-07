// Modified by Emad — additive build helper (doc 06 B7, doc 13 §4.3).
// The one place that knows how the product is named. Used at build time by
// build-scripts/gulp/translations.js (locale bundles), build-scripts/emad-rebrand-plugin.cjs
// (hard-coded strings in the JS bundles), script/emad-rebrand.mjs (CLI) and
// script/emad-check-strings.mjs (the CI assertion).
"use strict";

const path = require("path");

const PRODUCT_NAME = "Emad Site Controller";
// Arabic product name — pending brand review (doc 06 B7); until then the Arabic bundles use it.
const PRODUCT_NAME_AR = "إعماد";
const UPSTREAM_NAME = "Home Assistant";

// Phrases that must survive untouched: upstream products, installation types and values the
// frontend compares against the backend's API, plus the attribution the licence requires.
const PROTECTED_PHRASES = [
  "Based on Home Assistant",
  "Home Assistant Operating System",
  "Home Assistant Supervised",
  "Home Assistant Supervisor",
  "Home Assistant Container",
  "Home Assistant Core",
  "Home Assistant Cloud",
  "Home Assistant Cast",
  "Home Assistant Companion",
  "Home Assistant Connect",
  "Home Assistant Yellow",
  "Home Assistant Green",
  "Home Assistant Blue",
  "Home Assistant OS",
  "My Home Assistant",
];

// Translation keys that keep the upstream name verbatim (licence attribution, doc 06 §8).
const KEEP_KEY_PREFIXES = ["ui.panel.config.info.emad_"];

const EMAD_TRANSLATIONS_DIR = path.resolve(
  __dirname,
  "../src/translations/emad"
);
const PLACEHOLDER = (index) => ` EMAD${index} `;

function rebrandText(text, locale = "en") {
  if (typeof text !== "string" || !text.includes(UPSTREAM_NAME)) {
    return text;
  }
  let out = text;
  PROTECTED_PHRASES.forEach((phrase, index) => {
    out = out.split(phrase).join(PLACEHOLDER(index));
  });
  const name = locale.toLowerCase().startsWith("ar")
    ? PRODUCT_NAME_AR
    : PRODUCT_NAME;
  if (name === PRODUCT_NAME) {
    // "a Home Assistant backup" → "an Emad Site Controller backup"
    out = out.replace(/\b([Aa]) Home Assistant\b/g, (_m, article) =>
      article === "A" ? `An ${PRODUCT_NAME}` : `an ${PRODUCT_NAME}`
    );
  }
  out = out.split(UPSTREAM_NAME).join(name);
  PROTECTED_PHRASES.forEach((phrase, index) => {
    out = out.split(PLACEHOLDER(index)).join(phrase);
  });
  return out;
}

function rebrandTranslations(data, locale = "en", prefix = "") {
  if (Array.isArray(data)) {
    return data.map((item) => rebrandTranslations(item, locale, prefix));
  }
  if (data && typeof data === "object") {
    const out = {};
    for (const [key, value] of Object.entries(data)) {
      const keyPath = prefix ? `${prefix}.${key}` : key;
      out[key] = KEEP_KEY_PREFIXES.some((p) => keyPath.startsWith(p))
        ? value
        : rebrandTranslations(value, locale, keyPath);
    }
    return out;
  }
  return rebrandText(data, locale);
}

// JS bundles: same rules as English text. Comments are stripped by the minifier anyway.
function rebrandBundleSource(source) {
  return rebrandText(source, "en");
}

// Does a string still carry the upstream name outside the protected phrases?
function offendingOccurrences(text) {
  let probe = text;
  PROTECTED_PHRASES.forEach((phrase, index) => {
    probe = probe.split(phrase).join(PLACEHOLDER(index));
  });
  const hits = [];
  let at = probe.indexOf(UPSTREAM_NAME);
  while (at !== -1) {
    hits.push(
      probe
        .slice(Math.max(0, at - 60), at + UPSTREAM_NAME.length + 60)
        .replace(/\s+/g, " ")
    );
    at = probe.indexOf(UPSTREAM_NAME, at + 1);
  }
  return hits;
}

module.exports = {
  EMAD_TRANSLATIONS_DIR,
  KEEP_KEY_PREFIXES,
  PRODUCT_NAME,
  PRODUCT_NAME_AR,
  PROTECTED_PHRASES,
  UPSTREAM_NAME,
  offendingOccurrences,
  rebrandBundleSource,
  rebrandText,
  rebrandTranslations,
};
