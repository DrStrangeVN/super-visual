# Preset 1: Apple Studio Product (E-Commerce & Clean Hero Photography)

- **Dùng cho:** Ảnh sản phẩm sàn TMĐT (Shopee, TikTok Shop, Shopify, Amazon), ảnh hero web/app, flat-lay thiết bị, mockup packaging.
- **Kích thước & Tỷ lệ chuẩn:**
  - Sàn TMĐT / Danh mục: `1:1` (`2048×2048 px`) hoặc `4:5` (`1600×2000 px`), sản phẩm chiếm `75–85%` khung hình.
  - Hero Web / Landing: `16:9` (`2560×1440 px`), chừa vùng thoáng `35%` bên trái/trên cho tiêu đề.
- **Ánh sáng & Bảng màu nền:**
  - Nền trắng tinh khiết (`#FFFFFF`) cho sàn TMĐT; nền xám đá ấm (`#F5F5F7` / `#EAE8E4`) hoặc đá slate tối (`#111318`) cho ảnh flagship.
  - Ánh sáng studio softbox dịu 45°, bóng đổ tiếp xúc (`contact shadow`) mềm tự nhiên dưới đáy sản phẩm — **cấm** hiệu ứng tia laser, khói màu tím-xanh hay ánh phản chiếu nhựa giả tạo.
- **Cấu trúc Prompt Chuẩn (`Nano Banana 2` / `Flux 2` / `GPT Image`):**
  1. *Subject & Material:* Mô tả chính xác chất liệu (nhôm anodized, gốm lì matte, thủy tinh trong, hộp giấy kraft).
  2. *Camera & Lens:* `85mm macro/studio lens, f/5.6, crisp edge-to-edge focus, subtle natural contact shadow`.
  3. *Background & Constraint:* `seamless #F5F5F7 studio cyclorama, no floating text, no watermarks, no extra clutter props`.
- **Hậu kỳ bắt buộc:** Tách nền sạch qua `rembg` (nếu ghép mockup), nén bản web sang `.webp` / `.avif` dưới `150 KB` bằng `sharp`, giữ bản gốc `PNG/TIFF` 2K–4K.
