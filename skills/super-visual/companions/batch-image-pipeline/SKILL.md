---
name: batch-image-pipeline
description: Quy trình xử lý ảnh hàng loạt bằng CLI (sips, sharp, ImageMagick, rembg, Real-ESRGAN): cắt đúng tỷ lệ TMĐT, tách nền sạch, nâng cấp 4K và nén WebP/AVIF cho Web/App.
---

# Quy trình Xử lý Ảnh Hàng Loạt (`batch-image-pipeline`)

## 1. Resize & Nén WebP/AVIF cho Web (< 150 KB, giữ nét Retina)

```bash
# Node + sharp: resize max width 1600px, xuất WebP chất lượng 84
node -e '
  const sharp = require("sharp");
  sharp("input.png").resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 84 }).toFile("output.webp");
'

# macOS native sips: resize hàng loạt nhanh không cần cài thư viện ngoài
mkdir -p out && sips -Z 1600 --setProperty format jpeg --setProperty formatOptions 85 *.png --out out/
```

## 2. Chuẩn hóa Ảnh Sản phẩm E-Commerce (`2048×2048` nền trắng hoặc `#F5F5F7`)

```bash
# 1. Tách nền bằng rembg (AI local miễn phí)
rembg i raw-product.jpg cutout.png

# 2. Căn giữa trên nền #F5F5F7 (chiếm ~80% khung) bằng ImageMagick
magick cutout.png -trim +repage -resize 1640x1640 -background "#F5F5F7" -gravity center -extent 2048x2048 product-2048.jpg
```

## 3. Nâng độ phân giải 4x (Ảnh mờ / Crop nhỏ / In ấn)

- Dùng `Real-ESRGAN` (`realesrgan-ncnn-vulkan` local hoặc Colab L4/A100 trong `super-video`):
  - Ảnh thật / sản phẩm: `-n realesrgan-x4plus`
  - Tranh vẽ / vector / anime: `-n realesrgan-x4plus-anime`
- Sau khi upscale `4x`, luôn kiểm tra kỹ chi tiết chữ in trên nhãn sản phẩm (AI upscaler có thể làm méo chữ nhỏ nếu ảnh gốc quá mờ).
