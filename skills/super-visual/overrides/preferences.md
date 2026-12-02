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

## 4. T-App Ecosystem Brand Constitution (Option 01 — Cupertino Liquid Monolith)

Mọi ứng dụng `T-*` hiện tại (27 apps) và **mọi T-App tạo mới trong tương lai** bắt buộc kế thừa tự động **Option 01 — Cupertino Liquid Monolith** (`companions/t-app-brand/SKILL.md` & `registry.json`):

- **Chassis chuẩn macOS 26 Tahoe:** Squircle `824×824` căn giữa trên canvas `1024×1024` (lề Apple HIG `100px`, `rx=185`), nền kính hun khói **Smoked Obsidian** (`#151923 → #0E1118`) ở Dark mặc định hoặc **Pearl Glass** (`#FFFFFF → #E8ECF3`) ở Light, mép trên có đường specular rim mảnh và 1 thấu kính mờ trung tâm.
- **Glyph & 1 Chấm Trụ Cột Duy Nhất:** 1 biểu tượng hình học đơn sắc `#F4F6FA` (Dark) / `#111827` (Light) vẽ trên lưới `64×64` (vùng an toàn `16..48`), kết hợp đúng **1 chấm màu trụ cột** ở góc trên-phải:
  - `finance` (Finance & Markets): `#10B981` (Emerald Studio)
  - `ai` (AI & Automation): `#0A84FF` (Cupertino Blue)
  - `system` (Network & System): `#06B6D4` (Signal Cyan)
  - `business` (Business & Office): `#F59E0B` (Warm Amber)
  - `media` (Media & Learning): `#F43F5E` (Studio Coral)
- **Generator bắt buộc:** Khi tạo hoặc cập nhật icon cho bất kỳ T-App nào, chạy `node scripts/generate-t-app-brand.mjs --app <id>` (hoặc `--new --id t-<slug> --name "T-<Name>" --pillar <pillar> --glyph '<svg>'`) thay vì vẽ tự do lệch nhận diện.
