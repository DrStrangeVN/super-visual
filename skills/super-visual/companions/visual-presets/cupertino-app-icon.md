# Preset 3: Cupertino App Icon (iOS 26 & macOS 26 Tahoe)

- **Canvas gốc:** `1024 × 1024 px` sRGB, không đổ bóng ngoài trên iOS (hệ điều hành tự áp mặt nạ squircle & bóng).
- **Lưới an toàn Apple Squircle:**
  - Trọng tâm ký hiệu (glyph) nằm gọn trong vòng tròn an toàn đường kính `640–720 px` ở giữa (chừa lề an toàn `15–18%` mỗi cạnh để khi bo góc squircle không bao giờ bị cắt nét).
  - Trên **macOS Tahoe / Sequoia**, khung icon có khoảng đệm `~10%` xung quanh bo góc squircle `22.37%` bán kính cạnh.
- **3 Biến thể Bắt buộc (iOS 18–26+):**
  1. **Default Light/Brand:** Nền phẳng hoặc chuyển sắc cực nhẹ đơn tông (ví dụ `#111318 → #1C2029` hoặc `#F5F6F8 → #E5E8EE`) + 1 biểu tượng hình học tối giản sắc nét.
  2. **Dark Mode Icon:** Nền tối sâu `#0D0F14` + glyph sáng/nhấn dịu để hòa nhập Home Screen tối.
  3. **Tinted / Liquid Glass Layer:** Xuất riêng lớp **Background** và **Foreground monochrome glyph** (nền trong suốt) để iOS 26 ghép hiệu ứng Liquid Glass tự động.
- **Kiểm tra:** Thu nhỏ xuống `16×16 px` và `29×29 px` (Spotlight / Menu bar) — nếu nét chi tiết bết lại thành một cục mờ thì đơn giản hóa lại hình khối.
