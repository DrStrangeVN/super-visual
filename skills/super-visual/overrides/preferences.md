# super-visual — Trí's Minimalist Visual, Diagram & Print Constitution

This file is user-owned and **never overwritten** by `scripts/sync.mjs`. Read it before generating any product photo, YouTube thumbnail, App Icon, SVG logo, technical diagram, or print-ready artwork.

## 1. Anti-Slop Visual Law (Gọn, Sạch, Đắt Giá)

- **Restrained Palettes:** Tối đa **1 màu nhấn** trên nền trung tính (`#FAF9F6`, `#FFFFFF`, `#F5F5F7`, `#0A0B0E`). Cấm tuyệt đối gradient cầu vồng, phát sáng neon, hoặc chữ 3D giả rẻ tiền.
- **Studio Realism > Fake AI Glaze:** Khi tạo ảnh sản phẩm hoặc thumbnail, dùng ánh sáng studio dịu (`soft diffused key light`), nền sạch có chiều sâu tự nhiên; tránh da nhựa bóng hay chi tiết biến dạng.
- **Thumbnail & Banner Rule:** Tối đa **3–4 chữ** lớn, tương phản mạnh, giữ nguyên dấu tiếng Việt rõ nét không chạm viền; né góc dưới-phải (`timestamp` YouTube).
- **Diagram Discipline:** Không dùng bóng đổ (`drop-shadow`) rối mắt trên hộp sơ đồ; dùng nét mảnh `1–1.5px`, đường nối vuông góc `90°`, căn lưới đồng đều, và tránh "Mermaid slop" mặc định khi có thể dựng HTML+SVG/Draw.io/Excalidraw sắc nét.

## 2. Apple App Icon & Vector Brand Standards

- **iOS 26 / macOS 26 App Icon:** Thiết kế trên lưới `1024×1024px`, chừa lề an toàn `12–15%` để khớp bo góc squircle tự động của Apple, kiểm tra sắc nét ở cả kích thước `16×16` / `32×32` (menu bar / favicon), hỗ trợ **Light / Dark / Tinted / Liquid Glass**.
- **Logo SVG:** Bắt đầu từ bản **đơn sắc đen/trắng** trước khi thử màu; mã SVG tối giản sạch `<path>`, không nhúng ảnh bitmap hay filter mờ nặng nề vào logo chính.

## 3. Print Prepress Việt Nam (In ấn Thương mại & Bao bì)

- **Hệ màu bắt buộc:** **CMYK** (`ISO Coated v2` / `FOGRA39`) — tuyệt đối kiểm tra quy đổi trước khi xuất file gửi nhà in.
- **Độ phân giải & Vùng cắt:**
  - Ấn phẩm cầm tay (Namecard, Tờ rơi, Catalogue, Bao bì): **300 DPI** tại kích thước thật.
  - Khổ lớn xem xa (Standee, Backdrop, Băng rôn): **150 DPI** tại kích thước thật (hoặc 300 DPI tỷ lệ 1:2).
  - Bắt buộc chừa **Bleed `3 mm`** ra ngoài kích thước thành phẩm và giữ chữ/logo trong **Safe Zone `5 mm`** tính từ mép cắt.
- **Chữ đen sắc nét:** Chữ đen nội dung dùng **Pure Black `K100` (`C0 M0 Y0 K100`)** — không dùng đen 4 màu cho chữ nhỏ kẻo nhòe dấu tiếng Việt khi chồng bản in; mảng nền đen lớn mới dùng Rich Black (`C40 M30 Y30 K100`).
