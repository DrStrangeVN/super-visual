---
name: app-icon-pipeline
description: Pipeline tạo đủ bộ icon cho macOS (.icns), iOS (AppIcon.appiconset) và Web/PWA (favicon.svg, apple-touch-icon, OG banner) từ 1 file SVG hoặc PNG 1024x1024 chuẩn Apple squircle.
---

# Pipeline Xuất App Icon macOS / iOS / Web (`app-icon-pipeline`)

## 1. Xuất từ SVG sang PNG `1024×1024` Sắc Nét

```bash
# Dùng resvg (chuẩn xác nhất cho SVG hiện đại)
resvg icon-1024.svg icon-1024.png -w 1024 -h 1024
```

## 2. Tạo macOS `.icns` Native Bằng `sips` + `iconutil` (Có sẵn trên macOS)

```bash
mkdir -p AppIcon.iconset
for sz in 16 32 128 256 512; do
  sips -z $sz $sz icon-1024.png --out "AppIcon.iconset/icon_${sz}x${sz}.png" >/dev/null
  sz2=$((sz * 2))
  sips -z $sz2 $sz2 icon-1024.png --out "AppIcon.iconset/icon_${sz}x${sz}@2x.png" >/dev/null
done
iconutil -c icns AppIcon.iconset -o AppIcon.icns
rm -rf AppIcon.iconset
```

*Lưu ý khi cập nhật icon cho app macOS đã cài:* Tăng `CFBundleVersion` trong `Info.plist` và refresh cache LaunchServices (`lsregister -f /Applications/YourApp.app`) để macOS hiển thị icon mới ngay.

## 3. Bộ Web / PWA Favicon & Social OG Chuẩn

| File | Kích thước | Công dụng |
|---|---|---|
| `favicon.svg` | Vector | Icon sắc nét mọi màn hình Retina (hỗ trợ `@media (prefers-color-scheme: dark)` bên trong SVG) |
| `favicon-32x32.png` / `icon.png` | `32×32 px` | Fallback trình duyệt cũ |
| `apple-touch-icon.png` | `180×180 px` | Ghim màn hình chính iOS/iPadOS |
| `icon-192.png` & `icon-512.png` | `192×192`, `512×512 px` | `manifest.webmanifest` PWA |
| `og-image.png` | `1200×630 px` | Ảnh chia sẻ link Facebook, Zalo, Slack, X |
