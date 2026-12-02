# Preset 5: Minimal Brand Identity (Logo SVG, Favicon & OG Banner)

- **Quy trình Logo 2 Bước (Đơn sắc trước):**
  1. Thiết kế ký hiệu (logomark) bằng vector hình học thuần trên lưới vuông (`viewBox="0 0 64 64"`), chỉ dùng **1 màu đen `#111111` trên nền trắng `#FFFFFF`** (và bản đảo ngược `#FFFFFF` trên `#111111`).
  2. Test ngay ở kích thước `16×16 px` (favicon trình duyệt) và `32×32 px` — mọi khoảng hở tối thiểu phải >= `2px` ở cỡ gốc để không bị dính nét.
- **Khoảng thoáng (Clear Space) & Tỷ lệ:**
  - Chừa khoảng trắng xung quanh logo tối thiểu bằng `0.5 × chiều cao` của logomark.
  - Xuất đủ 4 file cốt lõi: `logo-mark.svg`, `logo-wordmark.svg`, `logo-mono-light.svg`, `logo-mono-dark.svg`.
- **Bộ kích thước Social / OG Banner chuẩn:**
  - **Open Graph (`og:image`):** `1200 × 630 px` (tỷ lệ `1.91:1`), giữ chữ & logo trong vùng an toàn giữa `1000 × 500 px`.
  - **Facebook / LinkedIn Cover:** `1200 × 628 px` hoặc `1584 × 396 px` (né vùng avatar che góc dưới-trái).
  - **X / Twitter Header:** `1500 × 500 px`.
- **Anti-Slop:** Không ghép biểu tượng bóng đèn/não bộ/tên lửa/cầu vồng AI quen thuộc; ưu tiên chữ sắc nét + 1 hình học trừu tượng sạch sẽ.
