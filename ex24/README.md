# Bài tập HTML và CSS - Bài 24: Bảng giá khoá học

## Mô tả

Trang hiển thị bảng giá các khoá học với bố cục thẻ so sánh rõ ràng bằng HTML và CSS.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<header>`, `<section>`, `<article>` để tổ chức các gói khoá học.
- **CSS Grid (`repeat(3, 1fr)`)**: Bố cục 3 cột bằng nhau cho các thẻ bảng giá (`.plans`).
- **Flexbox (`flex-direction: column`)**: Căn chỉnh nội dung bên trong từng thẻ (`.plan`) thẳng hàng và đẩy nút hành động đồng đều.
- **CSS Variables (`:root`)**: Quản lý bảng màu, đổ bóng (`--shadow-card`, `--shadow-hot`) và làm nổi bật gói phổ biến (`.plan.hot`).
- **Hiệu ứng Hover**: Nâng thẻ (`transform: translateY(-6px)`) và tăng đổ bóng mượt mà bằng `transition`.
- **Gói nổi bật (`.plan.hot`)**: Viền chàm `2px solid #4f46e5`, nhấc thẻ bằng `transform: translateY(-10px)` và đổ bóng `0 18px 40px rgba(79, 70, 229, 0.22)`.
- **Responsive**: Dưới `768px`, lưới chuyển thành 1 cột và bỏ `translateY` của gói Pro.
- **Chế độ tối**: Hỗ trợ `prefers-color-scheme: dark` bằng cách đổi giá trị các biến CSS trong `:root`.

