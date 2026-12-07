#!/usr/bin/env node
// language: JavaScript (ESM), file: generate-t-app-brand.mjs, target: Node 18+ on macOS
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const BRAND_DIR = path.join(REPO_ROOT, "skills/super-visual/companions/t-app-brand");
const REGISTRY_PATH = path.join(BRAND_DIR, "registry.json");
const SWIFT_SRC = path.join(BRAND_DIR, "svg2png.swift");
const DEFAULT_OUT_ROOT = path.join(BRAND_DIR, "assets/icons");
const SVG2PNG_DIR = path.join(os.tmpdir(), "t-app-brand-bin");
const SVG2PNG_BIN = path.join(SVG2PNG_DIR, "svg2png");

function ensureRendererBinary() {
  fs.mkdirSync(SVG2PNG_DIR, { recursive: true });
  let needCompile = !fs.existsSync(SVG2PNG_BIN);
  if (!needCompile) {
    const srcStat = fs.statSync(SWIFT_SRC);
    const binStat = fs.statSync(SVG2PNG_BIN);
    if (srcStat.mtimeMs > binStat.mtimeMs) needCompile = true;
  }
  if (needCompile) {
    execFileSync("swiftc", ["-O", "-framework", "Cocoa", "-framework", "WebKit", SWIFT_SRC, "-o", SVG2PNG_BIN], {
      stdio: "inherit",
    });
  }
  return SVG2PNG_BIN;
}

function buildMacosSvg(glyphSvg, accentHex, mode = "dark") {
  const isLight = mode === "light";
  const isGlass = mode === "glass";
  const bgTop = isGlass ? "#1B2230" : isLight ? "#FFFFFF" : "#151923";
  const bgBot = isGlass ? "#10141D" : isLight ? "#E8ECF3" : "#0E1118";
  const glyphColor = isLight ? "#111827" : "#F4F6FA";
  const lensFill = isLight ? "rgba(255,255,255,0.68)" : "rgba(255,255,255,0.055)";
  const lensStroke = isGlass ? accentHex : "#FFFFFF";
  const lensStrokeOp = isGlass ? "0.35" : isLight ? "0.80" : "0.11";
  const rimOpTop = isLight ? "0.92" : "0.24";
  const ambOp = isGlass ? "0.42" : isLight ? "0.18" : "0.24";
  const shadowOp = isLight ? "0.18" : "0.34";

  return `<svg viewBox="0 0 1024 1024" width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="ds" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#000000" flood-opacity="${shadowOp}"/>
    </filter>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${bgTop}"/>
      <stop offset="100%" stop-color="${bgBot}"/>
    </linearGradient>
    <radialGradient id="amb" cx="50%" cy="88%" r="60%">
      <stop offset="0%" stop-color="${accentHex}" stop-opacity="${ambOp}"/>
      <stop offset="100%" stop-color="${accentHex}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="spec" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="${rimOpTop}"/>
      <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.03"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.09"/>
    </linearGradient>
  </defs>
  <g filter="url(#ds)">
    <rect x="100" y="100" width="824" height="824" rx="185" fill="url(#bg)"/>
    <rect x="100" y="100" width="824" height="824" rx="185" fill="url(#amb)"/>
  </g>
  <rect x="200" y="200" width="624" height="624" rx="142" fill="${lensFill}" stroke="${lensStroke}" stroke-opacity="${lensStrokeOp}" stroke-width="8.5"/>
  <rect x="105.5" y="105.5" width="813" height="813" rx="179.5" fill="none" stroke="url(#spec)" stroke-width="11"/>
  <circle cx="740" cy="278" r="30" fill="${accentHex}"/>
  <g transform="translate(228,228) scale(8.875)" color="${isGlass ? "#FFFFFF" : glyphColor}">
    ${glyphSvg}
  </g>
</svg>
`;
}

function buildIosSvg(glyphSvg, accentHex, variant = "default") {
  // Full-bleed 1024x1024 (iOS applies squircle mask & shadow automatically)
  if (variant === "tinted") {
    return `<svg viewBox="0 0 1024 1024" width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="tbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E1E22"/>
      <stop offset="100%" stop-color="#0D0D10"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="1024" height="1024" fill="url(#tbg)"/>
  <rect x="116" y="116" width="792" height="792" rx="180" fill="rgba(255,255,255,0.06)" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="10"/>
  <circle cx="806" cy="218" r="34" fill="#FFFFFF" opacity="0.88"/>
  <g transform="translate(152,152) scale(11.25)" color="#FFFFFF">
    ${glyphSvg}
  </g>
</svg>
`;
  }
  const isDark = variant === "dark" || variant === "default";
  const bgTop = isDark ? "#151923" : "#FFFFFF";
  const bgBot = isDark ? "#0E1118" : "#E8ECF3";
  const glyphColor = isDark ? "#F4F6FA" : "#111827";
  const lensFill = isDark ? "rgba(255,255,255,0.055)" : "rgba(255,255,255,0.68)";
  const lensStrokeOp = isDark ? "0.11" : "0.80";
  const ambOp = variant === "dark" ? "0.32" : "0.24";

  return `<svg viewBox="0 0 1024 1024" width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${bgTop}"/>
      <stop offset="100%" stop-color="${bgBot}"/>
    </linearGradient>
    <radialGradient id="amb" cx="50%" cy="88%" r="60%">
      <stop offset="0%" stop-color="${accentHex}" stop-opacity="${ambOp}"/>
      <stop offset="100%" stop-color="${accentHex}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="1024" height="1024" fill="url(#bg)"/>
  <rect x="0" y="0" width="1024" height="1024" fill="url(#amb)"/>
  <rect x="116" y="116" width="792" height="792" rx="180" fill="${lensFill}" stroke="#FFFFFF" stroke-opacity="${lensStrokeOp}" stroke-width="10"/>
  <circle cx="806" cy="218" r="36" fill="${accentHex}"/>
  <g transform="translate(152,152) scale(11.25)" color="${glyphColor}">
    ${glyphSvg}
  </g>
</svg>
`;
}

function buildFaviconSvg(glyphSvg, accentHex) {
  return `<svg viewBox="0 0 128 128" width="128" height="128" xmlns="http://www.w3.org/2000/svg">
  <style>
    .bg-top { stop-color: #151923; }
    .bg-bot { stop-color: #0E1118; }
    .lens { fill: rgba(255,255,255,0.06); stroke: rgba(255,255,255,0.12); }
    .glyph { color: #F4F6FA; }
    @media (prefers-color-scheme: light) {
      .bg-top { stop-color: #FFFFFF; }
      .bg-bot { stop-color: #E8ECF3; }
      .lens { fill: rgba(255,255,255,0.70); stroke: rgba(15,23,42,0.10); }
      .glyph { color: #111827; }
    }
  </style>
  <defs>
    <linearGradient id="fbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" class="bg-top"/>
      <stop offset="100%" class="bg-bot"/>
    </linearGradient>
    <radialGradient id="famb" cx="50%" cy="88%" r="60%">
      <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="${accentHex}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#fbg)"/>
  <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#famb)"/>
  <rect x="18" y="18" width="92" height="92" rx="21" class="lens" stroke-width="1.4"/>
  <circle cx="96" cy="30" r="4.8" fill="${accentHex}"/>
  <g transform="translate(22,22) scale(1.3125)" class="glyph">
    ${glyphSvg}
  </g>
</svg>
`;
}

function buildMonoTemplateSvg(glyphSvg, color = "#000000", appId = "") {
  let scale = 1.38;
  let cx = 32;
  let cy = 32;
  if (appId === "t-vnindex") {
    scale = 1.36;
    cy = 30;
  } else if (appId === "t-tool") {
    scale = 1.64;
    cx = 30;
    cy = 30;
  } else if (appId === "t-switch") {
    scale = 1.48;
    cy = 32.5;
  } else if (appId === "t-mix") {
    scale = 1.62;
  } else if (appId === "t-vpn") {
    scale = 1.66;
    cy = 33;
  } else if (["t-money", "t-sub", "t-english", "t-capcut", "t-go", "t-keyboard", "t-land", "t-social"].includes(appId)) {
    scale = 1.44;
  } else if (["t-cal", "t-hr", "t-hub", "t-note", "t-show", "t-vault", "t-sign"].includes(appId)) {
    scale = 1.40;
  }
  const strokeFactor = 1.20 / ((3.3 * scale * 18) / 64);
  const thinGlyph = glyphSvg.replace(/stroke-width="([0-9.]+)"/g, (_, w) =>
    `stroke-width="${(parseFloat(w) * strokeFactor).toFixed(2)}"`
  );
  const transform = `translate(32,32) scale(${scale}) translate(${-cx},${-cy})`;
  return `<svg viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
  <g transform="${transform}" color="${color}">
    ${thinGlyph}
  </g>
</svg>
`;
}

function buildIcnsFromPng(png1024Path, icnsOutPath) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "t-app-icns-"));
  const iconsetDir = path.join(tmpDir, "AppIcon.iconset");
  fs.mkdirSync(iconsetDir, { recursive: true });
  try {
    for (const sz of [16, 32, 128, 256, 512]) {
      const sz2 = sz * 2;
      execFileSync("sips", ["-z", String(sz), String(sz), png1024Path, "--out", path.join(iconsetDir, `icon_${sz}x${sz}.png`)], { stdio: "ignore" });
      execFileSync("sips", ["-z", String(sz2), String(sz2), png1024Path, "--out", path.join(iconsetDir, `icon_${sz}x${sz}@2x.png`)], { stdio: "ignore" });
    }
    execFileSync("iconutil", ["-c", "icns", iconsetDir, "-o", icnsOutPath], { stdio: "inherit" });
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function parseArgs(argv) {
  const opts = {
    all: false,
    app: "",
    newApp: false,
    id: "",
    name: "",
    pillar: "ai",
    glyph: "",
    glyphFile: "",
    out: "",
    selfTest: false,
    noIcns: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--all") opts.all = true;
    else if (a === "--app") opts.app = argv[++i] || "";
    else if (a === "--new") opts.newApp = true;
    else if (a === "--id") opts.id = argv[++i] || "";
    else if (a === "--name") opts.name = argv[++i] || "";
    else if (a === "--pillar") opts.pillar = argv[++i] || "ai";
    else if (a === "--glyph") opts.glyph = argv[++i] || "";
    else if (a === "--glyph-file") opts.glyphFile = argv[++i] || "";
    else if (a === "--out") opts.out = argv[++i] || "";
    else if (a === "--self-test") opts.selfTest = true;
    else if (a === "--no-icns") opts.noIcns = true;
    else if (a === "--help" || a === "-h") opts.help = true;
  }
  return opts;
}

function generateApps(appsList, pillars, outRoot, opts) {
  const bin = ensureRendererBinary();
  const renderJobs = [];
  const icnsJobs = [];

  for (const app of appsList) {
    const pillar = pillars[app.pillar];
    if (!pillar) {
      throw new Error(`Unknown pillar "${app.pillar}" for app "${app.id}". Valid: ${Object.keys(pillars).join(", ")}`);
    }
    const accent = pillar.hex;
    const appDir = opts.newApp && opts.out ? path.resolve(opts.out) : path.join(outRoot, app.id);
    fs.mkdirSync(appDir, { recursive: true });

    const macDarkSvg = path.join(appDir, "macos-1024.svg");
    const macLightSvg = path.join(appDir, "macos-light-1024.svg");
    const macGlassSvg = path.join(appDir, "macos-glass-1024.svg");
    const iosDefaultSvg = path.join(appDir, "ios-1024.svg");
    const iosDarkSvg = path.join(appDir, "ios-dark-1024.svg");
    const iosTintedSvg = path.join(appDir, "ios-tinted-1024.svg");
    const faviconSvg = path.join(appDir, "favicon.svg");
    const monoSvg = path.join(appDir, "mono-16.svg");

    fs.writeFileSync(macDarkSvg, buildMacosSvg(app.glyphSvg, accent, "dark"));
    fs.writeFileSync(macLightSvg, buildMacosSvg(app.glyphSvg, accent, "light"));
    fs.writeFileSync(macGlassSvg, buildMacosSvg(app.glyphSvg, accent, "glass"));
    fs.writeFileSync(iosDefaultSvg, buildIosSvg(app.glyphSvg, accent, "default"));
    fs.writeFileSync(iosDarkSvg, buildIosSvg(app.glyphSvg, accent, "dark"));
    fs.writeFileSync(iosTintedSvg, buildIosSvg(app.glyphSvg, accent, "tinted"));
    fs.writeFileSync(faviconSvg, buildFaviconSvg(app.glyphSvg, accent));
    fs.writeFileSync(monoSvg, buildMonoTemplateSvg(app.glyphSvg, "#000000", app.id));

    const macDarkPng = path.join(appDir, "macos-1024.png");
    const macLightPng = path.join(appDir, "macos-light-1024.png");
    const macGlassPng = path.join(appDir, "macos-glass-1024.png");
    const iosDefaultPng = path.join(appDir, "ios-1024.png");
    const iosDarkPng = path.join(appDir, "ios-dark-1024.png");
    const iosTintedPng = path.join(appDir, "ios-tinted-1024.png");
    const mono18Png = path.join(appDir, "mono-18.png");
    const mono36Png = path.join(appDir, "mono-36.png");
    const mono20Png = path.join(appDir, "mono-20.png");
    const mono40Png = path.join(appDir, "mono-40.png");

    renderJobs.push([macDarkSvg, macDarkPng, 1024]);
    renderJobs.push([macLightSvg, macLightPng, 1024]);
    renderJobs.push([macGlassSvg, macGlassPng, 1024]);
    renderJobs.push([iosDefaultSvg, iosDefaultPng, 1024]);
    renderJobs.push([iosDarkSvg, iosDarkPng, 1024]);
    renderJobs.push([iosTintedSvg, iosTintedPng, 1024]);
    renderJobs.push([monoSvg, mono18Png, 18]);
    renderJobs.push([monoSvg, mono36Png, 36]);
    renderJobs.push([monoSvg, mono20Png, 20]);
    renderJobs.push([monoSvg, mono40Png, 40]);

    if (!opts.noIcns) {
      icnsJobs.push([macDarkPng, path.join(appDir, "AppIcon.icns"), app.id]);
    }
  }

  // Batch render all SVGs in one WebKit process (fast!)
  const manifestPath = path.join(os.tmpdir(), `t-app-brand-manifest-${process.pid}.tsv`);
  fs.writeFileSync(manifestPath, renderJobs.map((j) => j.join("\t")).join("\n") + "\n");
  try {
    execFileSync(bin, [manifestPath], { stdio: "inherit" });
  } finally {
    fs.rmSync(manifestPath, { force: true });
  }

  for (const [pngPath, icnsPath, id] of icnsJobs) {
    buildIcnsFromPng(pngPath, icnsPath);
    console.log(`[OK] ${id.padEnd(12)} -> ${path.relative(REPO_ROOT, icnsPath) || icnsPath}`);
  }
}

function runSelfTest(registry) {
  const errors = [];
  if (registry.apps.length < 27) {
    errors.push(`Expected at least 27 apps in registry.json, got ${registry.apps.length}`);
  }
  const seenIds = new Set();
  const seenCodes = new Set();
  for (const app of registry.apps) {
    if (seenIds.has(app.id)) errors.push(`Duplicate app id: ${app.id}`);
    if (seenCodes.has(app.code)) errors.push(`Duplicate app code: ${app.code}`);
    seenIds.add(app.id);
    seenCodes.add(app.code);
    if (!registry.pillars[app.pillar]) errors.push(`Invalid pillar "${app.pillar}" for ${app.id}`);
    if (!app.glyphSvg || !app.glyphSvg.includes("currentColor")) {
      errors.push(`Missing currentColor geometric glyph for ${app.id}`);
    }
    const svg = buildMacosSvg(app.glyphSvg, registry.pillars[app.pillar].hex, "dark");
    if (!svg.includes('viewBox="0 0 1024 1024"') || !svg.includes('rx="185"')) {
      errors.push(`Malformed macOS SVG generated for ${app.id}`);
    }
    const appDir = path.join(DEFAULT_OUT_ROOT, app.id);
    for (const fname of [
      "AppIcon.icns",
      "macos-1024.svg",
      "macos-light-1024.svg",
      "macos-glass-1024.svg",
      "macos-1024.png",
      "macos-light-1024.png",
      "macos-glass-1024.png",
      "ios-1024.svg",
      "ios-dark-1024.svg",
      "ios-tinted-1024.svg",
      "ios-1024.png",
      "ios-dark-1024.png",
      "ios-tinted-1024.png",
      "favicon.svg",
      "mono-16.svg",
      "mono-18.png",
      "mono-36.png",
      "mono-20.png",
      "mono-40.png",
    ]) {
      const fp = path.join(appDir, fname);
      if (!fs.existsSync(fp) || fs.statSync(fp).size < 100) {
        errors.push(`Missing or empty generated asset for ${app.id}: ${fname}`);
      }
    }
  }
  for (const rel of [
    "SKILL.md",
    "registry.json",
    "svg2png.swift",
    "master/t-keystone-brand.svg",
    "master/t-keystone-mono-light.svg",
    "master/t-keystone-mono-dark.svg",
    "tokens/t-app-brand-tokens.css",
    "tokens/TAppBrandTokens.swift",
  ]) {
    if (!fs.existsSync(path.join(BRAND_DIR, rel))) {
      errors.push(`Missing required brand asset: companions/t-app-brand/${rel}`);
    }
  }
  if (errors.length > 0) {
    console.error("T-App Brand self-test FAILED:");
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }
  console.log(`T-App Brand self-test passed: ${registry.apps.length} apps, ${Object.keys(registry.pillars).length} pillars, all core assets & SVG templates verified.`);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || (!opts.all && !opts.app && !opts.newApp && !opts.selfTest)) {
    console.log("Usage:");
    console.log("  generate-t-app-brand.mjs --all [--out <dir>]");
    console.log("  generate-t-app-brand.mjs --app <id> [--out <dir>]");
    console.log("  generate-t-app-brand.mjs --new --id <t-foo> --name \"T-Foo\" --pillar <finance|ai|system|business|media> (--glyph '<svg-inner>' | --glyph-file <path>) --out <dir>");
    console.log("  generate-t-app-brand.mjs --self-test");
    return;
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));

  if (opts.selfTest) {
    runSelfTest(registry);
    return;
  }

  const outRoot = opts.out ? path.resolve(opts.out) : DEFAULT_OUT_ROOT;

  if (opts.newApp) {
    if (!opts.id || !opts.name) {
      throw new Error("--new requires --id and --name");
    }
    let glyphSvg = opts.glyph;
    if (opts.glyphFile) {
      glyphSvg = fs.readFileSync(path.resolve(opts.glyphFile), "utf8").trim();
    }
    if (!glyphSvg) {
      glyphSvg = '<circle cx="32" cy="32" r="11" fill="none" stroke="currentColor" stroke-width="3.4"/>';
    }
    generateApps([{ id: opts.id, name: opts.name, pillar: opts.pillar, glyphSvg }], registry.pillars, outRoot, opts);
    return;
  }

  if (opts.app) {
    const found = registry.apps.find((a) => a.id === opts.app || a.name.toLowerCase() === opts.app.toLowerCase());
    if (!found) {
      throw new Error(`Unknown T-App "${opts.app}". Registered IDs: ${registry.apps.map((a) => a.id).join(", ")}`);
    }
    generateApps([found], registry.pillars, outRoot, opts);
    return;
  }

  if (opts.all) {
    generateApps(registry.apps, registry.pillars, outRoot, opts);
  }
}

main();
