# Đồng Hồ Điện Tử

## 1. Giới thiệu
Đây là trang web hiển thị đồng hồ điện tử bằng hình ảnh GIF và lời chào theo thời gian thực, được xây dựng bằng HTML, CSS và JavaScript.

Trang web hiển thị giờ, phút, giây bằng các ảnh chữ số kết hợp với dấu hai chấm ngăn cách, đồng thời tự động cập nhật lời chào phù hợp với từng buổi trong ngày.

## 2. Nội dung
Trang web gồm các thành phần chính:
- Khu vực hiển thị đồng hồ điện tử với 6 ảnh chữ số (giờ, phút, giây) và 2 ảnh dấu hai chấm trên nền đen.
- Thẻ hiển thị lời chào tự động theo khung giờ ("Chào buổi sáng!", "Chào buổi chiều!", "Chào buổi tối!").
- Tiêu đề ẩn hỗ trợ trình đọc màn hình (accessibility).

## 3. Công nghệ sử dụng
- **HTML5:** Xây dựng cấu trúc semantic (`main`, `header`, `section`) và thuộc tính hỗ trợ truy cập (`aria-label`, `aria-live`, `aria-hidden`).
- **CSS3:** Thiết kế giao diện bằng biến CSS (`:root`), Flexbox, bo góc và hiệu ứng chuyển đổi (`transition`).
- **Media Queries:** Hỗ trợ responsive (`<= 600px`, `<= 380px`), chế độ tối (`prefers-color-scheme: dark`) và giảm chuyển động (`prefers-reduced-motion: reduce`).
- **JavaScript (Vanilla JS):** Thao tác DOM, tách chữ số bằng `padStart(2, '0')` và xác định lời chào theo giờ.

## 4. Chức năng
- Hiển thị cặp chữ số giờ, phút, giây bằng hình ảnh GIF tương ứng (`images/00.gif` – `images/09.gif`).
- Tự động chọn lời chào phù hợp theo giờ:
  - Từ `5` giờ đến trước `11` giờ: **"Chào buổi sáng!"**
  - Từ `11` giờ đến trước `18` giờ: **"Chào buổi chiều!"**
  - Các giờ còn lại: **"Chào buổi tối!"**
- Hỗ trợ ẩn/hiện dấu hai chấm (`.hai-cham.an`) và tự động tắt hiệu ứng nhấp nháy nếu người dùng bật chế độ giảm chuyển động.
- Tự động điều chỉnh kích thước theo màn hình:
  - Máy tính / màn hình lớn: chữ số `40px`, dấu hai chấm `20px`, khung tối đa `760px`.
  - Tablet / điện thoại (`<= 600px`): chữ số `28px`, dấu hai chấm `14px`, thu gọn khoảng cách.
  - Điện thoại nhỏ (`<= 380px`): chữ số `22px`, dấu hai chấm `10px`, lời chào `1.7rem`.

## 5. Cấu trúc thư mục
- `index.html`: File HTML của trang web.
- `css/style.css`: File CSS thiết kế giao diện, responsive, dark mode và accessibility.
- `js/script.js`: File JavaScript xử lý hiển thị chữ số và lời chào.
- `images/`: Thư mục chứa ảnh chữ số (`00.gif` – `09.gif`) và ảnh dấu hai chấm (`haicham.gif`).

## 6. Cách chạy
- Tải hoặc clone dự án về máy.
- Mở thư mục dự án bằng Visual Studio Code.
- Mở file `index.html` bằng trình duyệt hoặc **Live Server**.
- Xem giao diện Đồng hồ điện tử và lời chào hiển thị trên màn hình.

## 7. Kết luận
Bài tập giúp thực hành kết hợp HTML5, CSS3 và JavaScript thuần để xây dựng giao diện đồng hồ điện tử bằng hình ảnh, đồng thời rèn luyện tư duy responsive, dark mode và tối ưu khả năng truy cập (accessibility).

## 8. Hình ảnh minh họa

Dưới đây là giao diện trang web Đồng Hồ Điện Tử sau khi chạy (lưu ảnh chụp màn hình thành `images/page_illustration.png` trong thư mục `ex13/`):

![Giao diện Đồng Hồ Điện Tử](images/page_illustration.png)

## 9. Sinh viên thực hiện
- **Họ và tên:** Trần Mạnh Hùng
- **Mã sinh viên:** `2551261032`
- **Tài khoản GitHub:** https://github.com/mhung27/cse122-2551261032