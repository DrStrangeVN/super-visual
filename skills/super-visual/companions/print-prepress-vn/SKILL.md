---
name: print-prepress-vn
description: Chuẩn chế bản và xuất file in ấn thương mại Việt Nam (CMYK ISO Coated v2 / FOGRA39, 300 DPI / 150 DPI khổ lớn, bleed 3mm, chữ đen K100 sắc dấu tiếng Việt, namecard, flyer, standee, catalogue, bao bì).
---

# Chuẩn Chế bản & In Ấn Thương Mại Việt Nam (`print-prepress-vn`)

Áp dụng cho mọi ấn phẩm giao nhà in (Namecard, Tờ rơi, Catalogue, Voucher, Tem nhãn, Hộp bao bì, Standee, Backdrop) theo chuẩn ngành in Việt Nam.

## 1. Bảng Thông số Kích thước, DPI & Bleed Chuẩn VN

| Ấn phẩm | Thành phẩm (Trim) | Bleed | File xuất (`+Bleed`) | Độ phân giải | Safe Zone (từ mép cắt) |
|---|---|---|---|---|---|
| **Namecard (Danh thiếp)** | `90 × 54 mm` *(hoặc `88 × 53 mm`)* | `2–3 mm` | `94 × 58 mm` *(hoặc `96 × 60 mm`)* | **300 DPI** | `4–5 mm` |
| **Tờ rơi A5** | `148 × 210 mm` | `3 mm` | `154 × 216 mm` | **300 DPI** | `5 mm` |
| **Tài liệu / Brochure A4** | `210 × 297 mm` | `3 mm` | `216 × 303 mm` | **300 DPI** | `5–8 mm` |
| **Poster A3** | `297 × 420 mm` | `3 mm` | `303 × 426 mm` | **300 DPI** | `8 mm` |
| **Standee chữ X / Cuốn** | `60 × 160 cm` hoặc `80 × 180 cm` | `0–5 mm` *(cuốn chừa dư đầu/chân `2–3 cm` lắp thanh)* | Đúng kích thước thực | **150 DPI** | `30–50 mm` |
| **Backdrop / Băng rôn Hiflex** | Theo mét (`3 × 2 m`, ...) | Chừa `5 cm` đóng khoen / gập mép nếu cần | Đúng kích thước hoặc tỷ lệ `1:10` ở `1000 DPI` | **100–150 DPI** | `50–80 mm` |
| **Tem nhãn / Bao bì hộp** | Theo file **Die-line** riêng | `3 mm` | Theo khung die-line | **300 DPI** | `3–5 mm` (né đường cấn/bế) |

## 2. Quy chuẩn Hệ màu CMYK & Chữ Tiếng Việt Sắc Nét

1. **Hệ màu CMYK bắt buộc:** Luôn xuất `PDF/X-1a` hoặc `TIFF/PDF` hệ màu **CMYK** (profile `ISO Coated v2 (ECI)` / `Coated FOGRA39`). Cảnh báo trước nếu file thiết kế gốc dùng RGB neon rực (`#00FFFF`, `#FF00FF`, `#39FF14`) vì khi in CMYK sẽ xỉn màu.
2. **Pure Black (`K100`) cho chữ nhỏ:** Mọi đoạn văn bản đen cỡ `< 18pt`, mã QR, barcode, đường kẻ mảnh **BẮT BUỘC** dùng `C0 M0 Y0 K100` (không dùng đen 4 màu `C70 M60 Y60 K95`) để tránh lệch bản kẽm làm mờ dấu tiếng Việt.
3. **Rich Black cho mảng nền lớn:** Chỉ dùng `C40 M30 Y30 K100` trên nền đen mảng lớn để màu sâu và đều mực.
4. **Tổng lượng mực (`Total Ink Limit`):** Giữ tổng `C + M + Y + K <= 300%` (giấy Couche/Ivory) để mực khô nhanh, không lem mặt sau.

## 3. Preflight CLI Kiểm tra File Trước Khi Gửi Nhà In

```bash
# Kiểm tra hệ màu, kích thước & DPI ảnh đầu vào bằng ImageMagick
magick identify -verbose artwork.png | grep -E "Colorspace|Geometry|Resolution|Depth"

# Chuyển ảnh RGB sang CMYK 300 DPI (cần ICC profile nếu xuất in chuẩn)
magick input_rgb.png -units PixelsPerInch -density 300 -colorspace CMYK output_cmyk.tif
```

Checklist xuất file bàn giao nhà in:
- [ ] Font chữ đã **Outline / Create Outlines** (vector PDF) hoặc nhúng đủ Unicode 100%.
- [ ] Đường cấn/bế (`Die-line`) đặt trên layer riêng màu Spot, **không** gộp vào ảnh nền in.
- [ ] Đủ **Bleed 3mm** (nền kéo tràn hết mép bleed, không viền trắng) và **Crop Marks**.
- [ ] Quét mắt kiểm tra chính tả, số điện thoại, MST, mã QR (test quét thực tế trên ảnh).
