# super-visual

Unified visual creation, technical diagramming, Apple App Icon, SVG brand identity, product photography, YouTube thumbnail, batch image processing, and CMYK commercial print prepress hub. One `/super-visual` entry point keeps assets clean, minimalist, sharp, and print/web ready.

## Architecture

```text
super-visual/
├── sources.json                          # 11 curated visual/diagram/print engines + 10 tracked runtimes
├── sources.lock.json                     # Deterministic locked commits, versions & file counts
├── UPSTREAM-WATCH.md                     # Auto-generated upstream status table (engines + runtime SHAs)
├── skills/super-visual/
│   ├── SKILL.md                          # Thin router (< 8 KB): 8-lane routing + asset quick matrix
│   ├── overrides/
│   │   ├── preferences.md                # Trí's Minimalist Visual, Icon & Print Constitution
│   │   └── local-skills/                 # Staging drop-zone for local-only visual skills
│   ├── companions/
│   │   ├── recommender/                  # Deterministic task-to-visual recommender (16 archetypes)
│   │   ├── visual-presets/               # 5 clean visual presets (Studio, YouTube, Icon, Diagram, Brand)
│   │   ├── print-prepress-vn/            # Commercial print CMYK, 300/150 DPI, 3mm bleed, K100 black
│   │   ├── app-icon-pipeline/            # macOS .icns, iOS AppIcon & Web/PWA favicon + OG pipeline
│   │   └── batch-image-pipeline/         # CLI batch processing (sips, sharp, magick, rembg, Real-ESRGAN)
│   └── engines/                          # Read-only vendored upstream snapshots (auto-synced)
├── scripts/
│   ├── recommend.mjs                     # Task-to-Visual CLI (super-visual-recommend)
│   ├── sync.mjs                          # Sparse-clone & sync engines, generate INDEX.md & UPSTREAM-WATCH.md
│   ├── install.sh                        # Symlink skill across agents + install CLI wrappers
│   ├── update.sh                         # Pull latest repo + optional upstream sync + doctor
│   └── doctor.sh                         # Verify symlinks, presets, companions, engines & runtimes
└── .github/workflows/
    ├── validate.yml                      # Validates router, presets, recommender & lockfile
    └── upstream-sync.yml                 # Daily scheduled upstream sync -> PR
```

## 5 Minimalist Visual Presets

| Preset | Focus | Standard |
|---|---|---|
| `apple-studio-product` | E-commerce & studio hero photography | `2048×2048`, softbox lighting, `#FFFFFF`/`#F5F5F7` |
| `youtube-high-ctr-clean` | Clean high-CTR thumbnails | `1280×720`, max 3–4 words, timestamp safe zone |
| `cupertino-app-icon` | iOS 26 & macOS 26 squircle icons | `1024×1024` (15% safe pad), Default/Dark/Tinted |
| `swiss-editorial-diagram` | Architectural & editorial diagrams | Flat, `1–1.5px` lines, 90° connectors, zero shadow |
| `minimal-brand-identity` | SVG logos, favicons & OG banners | Monochrome first, `16px` check, `1200×630` OG |

## 8-Lane Coverage (11 Engines · 10 Tracked Runtimes)

| Lane | Engines / Companions | Focus |
|---|---|---|
| **1** | `visual-presets`, `recommender` | 5 minimalist visual presets & 16-archetype recommender |
| **2** | `inference-visual`, `genmedia-image`, `dnd-visual-pack` | Product photography, Nano Banana 2, Flux, GPT Image, retouching |
| **3** | `inference-visual`, `brand-banner-pro`, `dnd-visual-pack` | YouTube thumbnails, OG `1200×630`, banners, App Store screenshots |
| **4** | `app-icon-pipeline`, `ecc-visual-pack`, `logo-generator`, `brand-banner-pro` | Apple App Icons (`.icns`), SVG logos, brand discovery |
| **5** | `diagram-design`, `drawio-skill`, `excalidraw-diagram`, `mermaid-excalidraw` | 54 HTML+SVG diagrams, Draw.io `.drawio`, Excalidraw, Mermaid |
| **6** | `anthropic-visual`, `dnd-visual-pack` | Canvas posters, algorithmic art, book covers, packaging die-lines |
| **7** | `print-prepress-vn`, `dnd-visual-pack` | Commercial print CMYK, 300/150 DPI, 3mm bleed, K100 black |
| **8** | `batch-image-pipeline`, `genmedia-image` | `rembg` cutout, `sharp`/`sips` WebP, `magick` CMYK, `Real-ESRGAN` 4K |

## Installation & Daily Usage

```bash
git clone https://github.com/DrStrangeVN/super-visual.git
cd super-visual
./scripts/install.sh
```

Examples:

```bash
super-visual-recommend --query "chup anh san pham ban tren shopee" --format png
super-visual-recommend --query "lam thumbnail youtube noi bat" --format png
super-visual-recommend --query "thiet ke app icon macos ios icns" --format icns
super-visual-recommend --query "in an namecard to roi cmyk 300 dpi" --format cmyk-pdf
super-visual-recommend --query "ve so do kien truc cloud drawio" --format drawio
super-visual-doctor
super-visual-update --sync
```
