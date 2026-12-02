---
name: visual-recommender
description: Deterministic task-to-visual recommendation companion for super-visual. Maps image generation, product photography, thumbnails, App Icons, SVG logos, technical diagrams, and print prepress tasks to exact minimalist presets and engine SKILL.md files.
---

# Task-to-Visual Recommender (`super-visual-recommend`)

Run the deterministic recommender before creating any image, icon, diagram, or print file:

```bash
super-visual-recommend --query "<visual/diagram/print task>" --format <svg|png|webp|icns|cmyk-pdf|drawio|excalidraw|auto>
```

Flags:
- `--format svg|png|webp|icns|cmyk-pdf|drawio|excalidraw|auto`
- `--type <archetype-id>`
- `--json`
- `--list` (list all 16 visual archetypes and 5 minimalist presets)
