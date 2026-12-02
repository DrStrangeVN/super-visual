---
name: super-visual
description: Unified visual creation, technical diagramming, Apple App Icon, SVG brand identity, product photography, YouTube thumbnail, batch image processing, and CMYK commercial print prepress hub.
---

# super-visual

One entry point for creating **clean, restrained, high-craft visual assets**: AI product photography, YouTube thumbnails, OG/social banners, iOS/macOS App Icons (`.icns` / `AppIcon`), SVG brand logos, editorial/architecture diagrams (HTML+SVG, Draw.io, Excalidraw, Mermaid), batch image optimization (`sharp` / `rembg` / `ImageMagick`), and **CMYK/300 DPI commercial print prepress**. Never load all engines at once, never edit `engines/`, and always enforce `overrides/preferences.md`.

`<super-visual-dir>` is the directory containing this `SKILL.md`. Resolve all relative paths from `<super-visual-dir>`.

## Rule 0 — Progressive Disclosure & Asset Selection

1. Read `overrides/preferences.md` first.
2. Run the deterministic recommender for the requested visual asset:
   ```bash
   super-visual-recommend --query "<visual/diagram/print task>" --format <svg|png|webp|icns|cmyk-pdf|drawio|excalidraw|auto>
   ```
3. Read **only** the selected preset in `companions/visual-presets/` + 1–2 lane entry files below.

## Asset-to-Visual Quick Matrix

| Asset / Output Type | Companion / Preset | Key Engine | Standard |
|---|---|---|---|
| **Ảnh sản phẩm E-commerce / Studio Hero** | `apple-studio-product.md` | `engines/inference-visual/INDEX.md` · `dnd-visual-pack` | `2048×2048`, softbox studio, nén WebP < 150 KB |
| **YouTube Thumbnail / Video Cover** | `youtube-high-ctr-clean.md` | `engines/inference-visual/INDEX.md` · `yt-package` | `1280×720`, <= 4 chữ lớn, né góc dưới-phải |
| **iOS 26 / macOS 26 App Icon & Favicon** | `cupertino-app-icon.md` · `app-icon-pipeline` · `t-app-brand` | `engines/ecc-visual-pack/INDEX.md` | `1024×1024` HIG squircle, Option 01 T-App Brand, `.icns` + Dark/Tinted |
| **T-App Ecosystem Brand (Option 01)** | `companions/t-app-brand/SKILL.md` | `scripts/generate-t-app-brand.mjs` | Cupertino Liquid Monolith · 5 Pillar Accents · 27+ T-Apps auto-generator |
| **Logo SVG & OG / Social Banner** | `minimal-brand-identity.md` | `engines/logo-generator/SKILL.md` · `brand-banner-pro` | Đơn sắc trước, đọc rõ ở `16px`, OG `1200×630` |
| **Sơ đồ HTML+SVG / Draw.io / Excalidraw / Mermaid** | `swiss-editorial-diagram.md` | `engines/diagram-design/INDEX.md` · `drawio-skill` · `excalidraw-diagram` | Nét 1–1.5px, nối vuông 90°, zero drop-shadow |
| **In ấn CMYK (Namecard, Flyer, Standee, Bao bì)** | `companions/print-prepress-vn/SKILL.md` | `engines/dnd-visual-pack/INDEX.md` | CMYK, 300 DPI (150 DPI khổ lớn), bleed 3mm, chữ đen K100 |
| **Tách nền, Upscale 4K, Nén ảnh hàng loạt** | `companions/batch-image-pipeline/SKILL.md` | `engines/genmedia-image/INDEX.md` | `rembg` + `sharp` + `magick` + `Real-ESRGAN` |

## 8-Lane Auto-Routing Table

| Lane | Scope & Intent | Entry File to Read | Notes |
|---|---|---|---|
| **1: Visual Presets & Recommender** | 5 preset tối giản & bộ đề xuất 17 nhóm trực quan | `companions/visual-presets/INDEX.md` · `companions/recommender/SKILL.md` | Chạy `super-visual-recommend` trước khi làm |
| **2: AI Product Photo & Image Gen** | Nano Banana 2, Flux, GPT Image, chụp ảnh sản phẩm, retouch, blog cover | `engines/inference-visual/INDEX.md` · `engines/genmedia-image/INDEX.md` · `engines/dnd-visual-pack/INDEX.md` | Mở nhóm `image-gen/*` trong `dnd-visual-pack` |
| **3: Thumbnails, OG & App Store Screens** | Thumbnail CTR cao, OG `1200×630`, banner web, App Store screenshots | `engines/inference-visual/INDEX.md` · `engines/brand-banner-pro/INDEX.md` | Né timestamp & kiểm tra tỷ lệ thu nhỏ |
| **4: Apple App Icons & Brand SVG** | App Icon squircle iOS/macOS, `.icns`, logo SVG, T-App Option 01 brand | `companions/t-app-brand/SKILL.md` · `companions/app-icon-pipeline/SKILL.md` · `engines/ecc-visual-pack/INDEX.md` · `engines/logo-generator/SKILL.md` | Mọi `T-*` app tự động dùng Option 01 (`generate-t-app-brand.mjs`) |
| **5: Editorial & Architecture Diagrams** | 54 loại sơ đồ HTML+SVG, Draw.io `.drawio`, Excalidraw, Mermaid, Infographic | `engines/diagram-design/INDEX.md` · `engines/drawio-skill/SKILL.md` · `engines/excalidraw-diagram/SKILL.md` · `engines/mermaid-excalidraw/INDEX.md` | Zero shadow, nối 90°, không Mermaid slop |
| **6: Canvas, Poster & Packaging** | Poster, bìa sách, algorithmic art, hộp bao bì die-line, patent fig | `engines/anthropic-visual/INDEX.md` · `engines/dnd-visual-pack/INDEX.md` | Mở `diagrams-packaging/*` trong `dnd-visual-pack` |
| **7: Commercial Print Prepress (VN)** | CMYK ISO Coated v2, 300/150 DPI, bleed 3mm, chữ đen K100, preflight | `companions/print-prepress-vn/SKILL.md` | Bắt buộc kiểm tra màu & DPI trước khi gửi in |
| **8: Batch Image CLI Pipeline** | Tách nền `rembg`, resize `sips`/`sharp`, đổi hệ màu `magick`, upscale 4K | `companions/batch-image-pipeline/SKILL.md` | Kiểm tra dung lượng WebP < 150 KB |

## Hybrid Chaining Patterns

- **App / Web Product Launch Asset Pack:** `brand-logo-svg` + `cupertino-app-icon` (`app-icon-pipeline` xuất `.icns` + `favicon.svg`) → `og-image` `1200×630` → `app-store-screenshots`.
- **Sản phẩm E-Commerce lên Sàn & In Bao bì:** `apple-studio-product` (`Nano Banana 2` / `rembg` + `sharp` 2048×2048 WebP) → `print-prepress-vn` (`packaging-designer` xuất CMYK 300 DPI + bleed 3mm).
- **Tài liệu Kỹ thuật & Pitch Deck Sạch:** `diagram-design` / `drawio-skill` xuất SVG sắc nét → nhúng vào `/super-office` (`consulting-scqa-clean` hoặc `mono-architectural-deck`).

## Maintenance & CLI

- Recommend setup: `super-visual-recommend --query "..." --format <svg|png|webp|icns|cmyk-pdf|drawio>`
- Health check: `super-visual-doctor`
- Pull repo & re-sync upstreams: `super-visual-update --sync`
- Sync one engine: `super-visual-sync --engine <name>`
- Validate integrity: `super-visual-sync --validate`
