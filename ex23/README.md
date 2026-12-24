# Bài tập HTML và CSS - Bài 23: Thư viện ảnh — Hiệu ứng Hover

## Mô tả

Trang thư viện ảnh các địa danh nổi tiếng Việt Nam với các hiệu ứng khi di chuột (hover) bằng CSS.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 (`<figure>`, `<figcaption>`)**: Nhóm ảnh và chú thích ngữ nghĩa cho từng địa danh, kết hợp `loading="lazy"` cho ảnh phía dưới.
- **CSS Grid (`repeat(3, 1fr)`)**: Sắp xếp lưới thư viện ảnh 3 cột đều nhau.
- **CSS Variables (`:root`)**: Quản lý màu sắc, kích thước ảnh, bo góc và thời gian chuyển động (`--transition`).
- **Hiệu ứng Hover & Focus**: Phóng to ảnh (`transform: scale(1.12)`) kết hợp `overflow: hidden`, `object-fit: cover` và lớp phủ `linear-gradient` hiển thị chú thích mượt mà bằng `transition`.

