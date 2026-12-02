#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILL_ROOT = path.join(ROOT, "skills/super-visual");
const CATALOG_PATH = path.join(SKILL_ROOT, "companions/recommender/catalog.json");

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s/-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseArgs(argv) {
  const opts = {
    query: "",
    format: "auto",
    type: "",
    json: false,
    list: false,
    selfTest: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--query" || a === "-q") opts.query = argv[++i] || "";
    else if (a === "--format" || a === "-f") opts.format = (argv[++i] || "auto").toLowerCase();
    else if (a === "--type" || a === "-t") opts.type = argv[++i] || "";
    else if (a === "--json") opts.json = true;
    else if (a === "--list") opts.list = true;
    else if (a === "--self-test") opts.selfTest = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (!a.startsWith("-") && !opts.query) opts.query = a;
  }
  return opts;
}

function inferFormat(queryNorm, explicitFormat) {
  if (explicitFormat && explicitFormat !== "auto") return explicitFormat;
  if (/\b(cmyk|in an|namecard|flyer|standee|backdrop|bao bi|bleed|300 dpi)\b/.test(queryNorm)) return "cmyk-pdf";
  if (/\b(icns|app icon|appicon|squircle)\b/.test(queryNorm)) return "icns";
  if (/\b(drawio|draw\.io)\b/.test(queryNorm)) return "drawio";
  if (/\b(excalidraw|whiteboard|bang trang)\b/.test(queryNorm)) return "excalidraw";
  if (/\b(svg|logo|diagram|so do|flowchart|mermaid|infographic)\b/.test(queryNorm)) return "svg";
  return "png";
}

function scoreArchetype(arch, queryNorm, fmt) {
  let score = 0;
  const matchedKeywords = [];

  for (const kw of arch.keywords || []) {
    const kwNorm = normalize(kw);
    if (!kwNorm) continue;
    const escaped = kwNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const wholeWordRe = new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`);
    if (wholeWordRe.test(queryNorm)) {
      const weight = kwNorm.includes(" ") ? 6 : 4;
      score += weight;
      matchedKeywords.push(kw);
    } else if (kwNorm.length >= 4 && queryNorm.includes(kwNorm)) {
      score += 2;
      matchedKeywords.push(kw);
    }
  }

  if (fmt !== "auto" && (arch.formats || []).includes(fmt)) {
    score += 2;
  }

  return { score, matchedKeywords };
}

function recommend(catalog, opts) {
  const queryNorm = normalize(opts.query);
  const format = inferFormat(queryNorm, opts.format);

  let chosen = null;
  let scoreInfo = { score: 0, matchedKeywords: [] };

  if (opts.type) {
    chosen = catalog.archetypes.find((a) => a.id === opts.type);
    if (!chosen) {
      throw new Error(`Unknown archetype "${opts.type}". Run with --list to see valid IDs.`);
    }
    scoreInfo = { score: 100, matchedKeywords: [opts.type] };
  } else {
    const ranked = catalog.archetypes
      .map((arch) => ({ arch, ...scoreArchetype(arch, queryNorm, format) }))
      .sort((a, b) => b.score - a.score);

    chosen = ranked[0].arch;
    scoreInfo = { score: ranked[0].score, matchedKeywords: ranked[0].matchedKeywords };

    if (scoreInfo.score <= 2 && !queryNorm) {
      const fallbackId =
        format === "cmyk-pdf"
          ? "print-namecard-flyer"
          : format === "icns"
          ? "app-icon-apple"
          : format === "drawio"
          ? "architecture-diagram-drawio"
          : format === "svg"
          ? "editorial-diagram-svg"
          : "product-photo-ecommerce";
      chosen = catalog.archetypes.find((a) => a.id === fallbackId) || chosen;
    }
  }

  const preset = catalog.presets[chosen.primaryPreset];
  const extraGuides = [];
  if (/\bt-app\b|\bt-[a-z0-9]+\b|\boption 0?1\b|\bcupertino liquid monolith\b/.test(queryNorm)) {
    extraGuides.push("companions/t-app-brand/SKILL.md");
  }

  const readFirst = [
    ...new Set([
      "overrides/preferences.md",
      preset.file,
      ...(chosen.guideRefs || []),
      ...extraGuides,
    ]),
  ];

  return {
    query: opts.query,
    format,
    archetype: {
      id: chosen.id,
      title: chosen.title,
      confidenceScore: scoreInfo.score,
      matchedKeywords: scoreInfo.matchedKeywords,
    },
    primaryPreset: {
      id: chosen.primaryPreset,
      ...preset,
    },
    readFirst,
    engineRefs: chosen.engineRefs,
    rules: chosen.rules,
  };
}

function printHuman(res) {
  console.log("=== super-visual Recommendation ===");
  if (res.query) console.log(`Query:       ${res.query}`);
  console.log(`Format:      ${res.format}`);
  console.log(`Archetype:   ${res.archetype.title} (${res.archetype.id})`);
  if (res.archetype.matchedKeywords.length > 0) {
    console.log(`Matched:     ${res.archetype.matchedKeywords.join(", ")}`);
  }
  console.log(`Preset:      ${res.primaryPreset.name} -> ${res.primaryPreset.file}`);
  console.log(`Style Spec:  ${res.primaryPreset.styleNote}`);
  console.log("");
  console.log("Read Only These Files (Progressive Disclosure):");
  for (const f of [...new Set(res.readFirst)]) console.log(`  - ${f}`);
  for (const f of res.engineRefs) console.log(`  - ${f}`);
  console.log("");
  console.log("Mandatory Visual & Print Rules:");
  for (const r of res.rules) console.log(`  * ${r}`);
}

function runSelfTest(catalog) {
  const errors = [];
  for (const [id, p] of Object.entries(catalog.presets)) {
    const fp = path.join(SKILL_ROOT, p.file);
    if (!fs.existsSync(fp)) errors.push(`Missing preset file for "${id}": ${p.file}`);
  }
  for (const a of catalog.archetypes) {
    for (const ref of [...(a.guideRefs || []), ...(a.engineRefs || [])]) {
      if (!fs.existsSync(path.join(SKILL_ROOT, ref))) {
        errors.push(`Archetype "${a.id}" references missing file: ${ref}`);
      }
    }
  }

  const probes = [
    { query: "chup anh san pham ban tren shopee nen trang", format: "png", expect: "product-photo-ecommerce" },
    { query: "lam thumbnail youtube noi bat it chu", format: "png", expect: "youtube-thumbnail" },
    { query: "thiet ke app icon macos ios squircle icns", format: "icns", expect: "app-icon-apple" },
    { query: "in an namecard va to roi cmyk 300 dpi", format: "cmyk-pdf", expect: "print-namecard-flyer" },
    { query: "ve so do kien truc cloud bang drawio", format: "drawio", expect: "architecture-diagram-drawio" },
    { query: "tao icon option 1 cho T-Voice app macos", format: "icns", expect: "t-app-brand-identity", expectReadFirst: "companions/t-app-brand/SKILL.md" },
    { query: "Option 01 brand identity for T-Google Trial", format: "icns", expect: "t-app-brand-identity", expectReadFirst: "companions/t-app-brand/SKILL.md" },
  ];

  for (const p of probes) {
    const out = recommend(catalog, p);
    if (out.archetype.id !== p.expect) {
      errors.push(`Probe "${p.query}" expected "${p.expect}", got "${out.archetype.id}"`);
    }
    if (p.expectReadFirst && !out.readFirst.includes(p.expectReadFirst)) {
      errors.push(`Probe "${p.query}" missing readFirst "${p.expectReadFirst}"`);
    }
    if (new Set(out.readFirst).size !== out.readFirst.length) {
      errors.push(`Probe "${p.query}" returned duplicate readFirst entries: ${out.readFirst.join(", ")}`);
    }
  }

  if (errors.length > 0) {
    console.error("Recommender self-test failed:");
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(
    `Recommender self-test passed: ${Object.keys(catalog.presets).length} presets, ${catalog.archetypes.length} archetypes, and ${probes.length} probe queries verified.`
  );
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      "Usage: super-visual-recommend [--query \"...\"] [--format svg|png|webp|icns|cmyk-pdf|drawio|excalidraw] [--type <id>] [--json] [--list] [--self-test]"
    );
    return;
  }

  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));

  if (opts.selfTest) {
    runSelfTest(catalog);
    return;
  }

  if (opts.list) {
    console.log(`=== Minimalist Visual Presets (${Object.keys(catalog.presets).length}) ===`);
    for (const [id, p] of Object.entries(catalog.presets)) {
      console.log(`  - ${id.padEnd(26)} ${p.name} [${p.formatDefault}]`);
    }
    console.log(`\n=== Visual Archetypes (${catalog.archetypes.length}) ===`);
    for (const a of catalog.archetypes) {
      console.log(`  - ${a.id.padEnd(28)} -> ${a.primaryPreset} [${a.formats.join(", ")}]`);
    }
    return;
  }

  const res = recommend(catalog, opts);
  if (opts.json) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    printHuman(res);
  }
}

main();
