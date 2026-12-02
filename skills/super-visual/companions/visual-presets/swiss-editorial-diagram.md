# Preset 4: Swiss Editorial Diagram (HTML+SVG / Draw.io / Excalidraw)

- **Triết lý:** Sơ đồ phục vụ **hiểu cấu trúc trong 5 giây** — nói không với hộp màu mè 7 sắc cầu vồng, bóng đổ `drop-shadow`, hay Mermaid thô chưa chỉnh layout.
- **Hệ màu & Đường nét:**
  - **Light Paper:** Nền `#FAF9F6` hoặc `#FFFFFF` · Node `#FFFFFF` (nhóm chính `#F2F0EC`) · Viền `1.25px solid #D0CBC2` · Chữ `#18181B` · Đường nối `#52525B` · 1 màu nhấn `#2563EB` cho luồng chính (`critical path`).
  - **Dark Precision:** Nền `#0A0B0E` · Node `#14161D` · Viền `1.25px solid rgba(255,255,255,0.14)` · Chữ `#F5F6F8` · Đường nối `#717A8C` · 1 màu nhấn `#0A84FF`.
- **Quy tắc Hình học:**
  - Toàn bộ đường nối dùng **vuông góc 90° (`orthogonal`)**, không cắt ngang xuyên qua hộp chữ; mũi tên nhỏ gọn (`6–8px`).
  - Khoảng cách tối thiểu giữa các node >= `24px`, padding trong node `12px 16px`, bo góc đồng bộ `8px` (`12px` cho khung nhóm `cluster`).
  - Font chữ sơ đồ: `Inter` / `SF Pro Text` cho nhãn chính, `JetBrains Mono` cho port/API/protocol; `line-height >= 1.35` cho nhãn tiếng Việt.
- **Chọn công cụ:**
  - Trình bày bài viết / báo cáo đẹp nhất → **HTML + SVG** (`engines/diagram-design/`).
  - Kiến trúc cloud / K8s / DB có thể kéo sửa lại → **`.drawio` XML** (`engines/drawio-skill/`).
  - Thảo luận ý tưởng / phác thảo nhanh → **`.excalidraw` JSON** (`engines/excalidraw-diagram/`).
  - Tài liệu Markdown GitHub / Notion → **Mermaid** (`engines/mermaid-excalidraw/`).
