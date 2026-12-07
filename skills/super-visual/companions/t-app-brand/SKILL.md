---
name: t-app-brand
description: Official T-App Ecosystem Brand System (Option 01 — Cupertino Liquid Monolith) for all 37 current T-Apps and every future T-App. Owns canonical registry, 5 pillar accents, SVG/PNG/.icns/iOS AppIcon generator, and SwiftUI/CSS tokens.
---

# T-App Brand System — Option 01: Cupertino Liquid Monolith

Canonical brand identity for Trí's entire T-App ecosystem (37+ apps across macOS 26 Tahoe, iOS 26, and Web). Every new or existing `T-*` app **must** inherit this specification automatically when `super-visual` is invoked.

## 1. Visual Architecture (Option 01)

- **Chassis (Default macOS Dark):** Machined Smoked Obsidian squircle (`#151923 → #0E1118`) inside `1024×1024` canvas (`824×824` body, `100px` Apple HIG inset, `rx=185`, soft studio contact shadow).
- **Chassis (Light Pearl Glass):** `#FFFFFF → #E8ECF3` with `#111827` Titanium Dark glyph.
- **Chassis (Liquid Glass / Tinted):** `#1B2230 → #10141D` with elevated ambient pillar wash (`42%`) and accent-rimmed inner lens (`35%`).
- **Machined Specular Rim:** Top-to-bottom 1px-equivalent rim highlight (`#FFFFFF` 24% → 3% → 9%).
- **Inner Frosted Lens:** Centered rounded lens (`624×624`, `rx=142` on macOS) holding one crisp monochrome geometric glyph (`#F4F6FA`) built on a `64×64` grid (safe zone `16..48`, stroke `3.0–3.6`).
- **Single Pillar Accent Dot:** Upper-right dot (`cx=740, cy=278, r=30` on 1024px macOS canvas) in the app's exact pillar HEX — strictly **1 accent color per app**.

## 2. The 5 Ecosystem Pillars (Non-Negotiable HEX Tokens)

| Pillar ID | Pillar Name | Accent Name | HEX | Representative T-Apps |
|---|---|---|---|---|
| `finance` | Finance & Markets | Emerald Studio | `#10B981` | T-Trading, T-VNindex, T-Money, T-Tax, T-Land |
| `ai` | AI & Automation | Cupertino Blue | `#0A84FF` | T-Switch, T-Nexus, T-Agent, T-Data, T-Google Trial, T-Sheerid, T-Hub, T-Cal |
| `system` | Network & System | Signal Cyan | `#06B6D4` | T-VPN, T-Proxy, T-Tool, T-Go, T-Vault, T-Keyboard |
| `business` | Business & Office | Warm Amber | `#F59E0B` | T-CRM, T-Office, T-PDF, T-Mind, T-Task, T-Shopee, T-Note, T-Sign, T-HR |
| `media` | Media & Learning | Studio Coral | `#F43F5E` | T-Mix Studio, T-Sound, T-Event 3D, T-Studio, T-CapCut, T-Sub, T-English, T-Show, T-Social |

## 3. Master Emblem & Wordmark Lockup

- **Master Emblem (T-Keystone):** `master/t-keystone-brand.svg`, `master/t-keystone-mono-light.svg`, `master/t-keystone-mono-dark.svg`.
- **Wordmark:** Bold **`T-`** + Medium product name (`SF Pro Display` / `-apple-system`, `-0.02em` tracking) paired with a single pillar dot.
- **Telemetry / Badges:** `SF Mono` with `tabular-nums`.

## 4. Generating Assets for Existing or Future T-Apps

Canonical registry: `companions/t-app-brand/registry.json`
Tokens: `companions/t-app-brand/tokens/t-app-brand-tokens.css` & `tokens/TAppBrandTokens.swift`

```bash
# Regenerate all 37 T-Apps (SVG + 1024px PNG + .icns + iOS Dark/Tinted + favicon + menu bar)
node scripts/generate-t-app-brand.mjs --all

# Regenerate one registered T-App
node scripts/generate-t-app-brand.mjs --app t-trading

# Generate Option 01 pack for a brand-new future T-App
node scripts/generate-t-app-brand.mjs --new \
  --id t-voice \
  --name "T-Voice" \
  --pillar media \
  --glyph '<circle cx="32" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="3.4"/>' \
  --out /path/to/output-dir

# Validate registry & generator integrity
node scripts/generate-t-app-brand.mjs --self-test
```

## 5. Output Files Per T-App (`assets/icons/<app-id>/`)

- `macos-1024.svg` / `macos-light-1024.svg` / `macos-glass-1024.svg`
- `macos-1024.png` / `macos-light-1024.png` / `macos-glass-1024.png`
- `AppIcon.icns` (all 10 native macOS `.iconset` resolutions via `sips` + `iconutil`)
- `ios-1024.svg` / `ios-dark-1024.svg` / `ios-tinted-1024.svg` + corresponding `1024×1024` PNGs (full-bleed, ready for `AppIcon.appiconset`)
- `favicon.svg` (adaptive Light/Dark `@media (prefers-color-scheme)`)
- `mono-16.svg`, `mono-18.png`, `mono-36.png` (macOS Menu Bar `Template` icons), plus optional `mono-20.png` / `mono-40.png`

## 6. Mandatory 3-Surface Parity & macOS Menu Bar Standards

Every T-App build or rebrand **must** synchronize all three visible icon surfaces simultaneously:
1. **Dock & Finder:** `AppIcon.icns` (and `macos-1024.png` / `NSApp.applicationIconImage` if loaded at runtime).
2. **Menu Bar Status Item (`MenuBarTemplate.png` + `MenuBarTemplate@2x.png`):**
   - Optical size **`18 × 18 pt`** (`mono-18.png` `@1x`, `mono-36.png` `@2x`), visual glyph height **`~14–15 pt` (`~80–84%` canvas fill)**, thin normalized stroke weight **`~1.20 pt`** matching macOS system badges (`VI`, Control Center).
   - Set `isTemplate = true` (and `.renderingMode(.template)` on SwiftUI `Image(nsImage:)` inside `MenuBarExtra`).
   - **Never set `NSApp.appearance`** to `.aqua` / `.darkAqua` when a menu bar icon is active — forcing `NSApp.appearance` stamps `.aqua` onto macOS's `NSStatusBarWindow` and turns white template icons **solid black** on dark menu bars. Keep `NSApp.appearance = nil`, apply `appearance` only to app windows/popovers (skipping `"StatusBar"` windows), and set `statusItem.button?.appearance = nil; statusItem.button?.window?.appearance = nil`.
3. **In-App Surfaces:** Navigation headers, sidebars, About sheets, Popovers, HTML/React SVGs (`BrandLogo.tsx`, `Icons.tsx`, `dashboard.html`, `popover.html`).
