# Lịch Vạn Niên

## 1. Giới thiệu
Đây là trang web hiển thị lịch vạn niên và lời chào theo thời gian thực, được xây dựng bằng HTML, CSS và JavaScript.

Trang web cho phép người dùng tra cứu ngày, tháng, năm bất kỳ (từ 1900 đến 2100), kiểm tra tính hợp lệ của ngày và in lịch trực tiếp mà không cần tải lại trang.

## 2. Nội dung
Trang web gồm các thành phần chính:
- Tờ lịch hiển thị năm, tháng, ngày và thứ trong tuần bằng tiếng Việt.
- Lời chào tự động theo thời gian thực ("Chào buổi sáng!", "Chào buổi chiều!", "Chào buổi tối!").
- Biểu mẫu nhập ngày (1–31), tháng (1–12), năm (1900–2100) và nút **In lịch**.
- Thông báo lỗi khi nhập ngày không tồn tại.

## 3. Công nghệ sử dụng
- **HTML5:** Xây dựng cấu trúc semantic (`main`, `header`, `form`, `label`).
- **CSS3:** Thiết kế giao diện, biến CSS (`:root`), Flexbox và nền ảnh GIF.
- **Media Queries:** Hỗ trợ responsive (`<= 480px`) và chế độ tối (`prefers-color-scheme: dark`).
- **JavaScript (Vanilla JS):** Thao tác DOM, xử lý sự kiện submit, kiểm tra ngày hợp lệ và định dạng thứ bằng `Intl.DateTimeFormat("vi-VN")`.

## 4. Chức năng
- Tự động hiển thị ngày, tháng, năm hiện tại khi mở trang.
- Hiển thị lời chào phù hợp theo giờ hệ thống.
- Kiểm tra ngày hợp lệ và báo lỗi *"Ngày không tồn tại, nhập lại!"* nếu sai.
- Tự động điều chỉnh bố cục theo kích thước màn hình:
  - Máy tính / màn hình lớn: khung lịch 420px căn giữa.
  - Điện thoại (`<= 480px`): thu gọn padding, cho phép form xuống dòng và nút **In lịch** rộng 100%.

## 5. Cấu trúc thư mục
- `index.html`: File HTML của trang web.
- `css/style.css`: File CSS thiết kế giao diện, responsive và dark mode.
- `js/script.js`: File JavaScript xử lý logic lịch và lời chào.
- `images/Nen.gif` *(hoặc `css/images/Nen.gif`)*: Ảnh nền động lặp lại của trang.

## 6. Cách chạy
- Tải hoặc clone dự án về máy.
- Mở thư mục dự án bằng Visual Studio Code.
- Mở file `index.html` bằng trình duyệt hoặc **Live Server**.
- Xem giao diện Lịch Vạn Niên và thử nhập ngày tháng năm để kiểm tra.

## 7. Kết luận
Bài tập giúp thực hành kết hợp HTML5, CSS3 và JavaScript thuần để xây dựng ứng dụng tương tác nhỏ, đồng thời rèn luyện xử lý ngày tháng, responsive và dark mode.

## 8. Hình ảnh minh họa

Dưới đây là giao diện trang web Lịch Vạn Niên sau khi chạy (lưu ảnh chụp màn hình thành `images/demo.png` trong thư mục `ex12/`):

![Giao diện Lịch Vạn Niên](images/demo.png)

## 9. Sinh viên thực hiện
- **Họ và tên:** Trần Mạnh Hùng
- **Mã sinh viên:** `2551261032`
- **Tài khoản GitHub:** https://github.com/mhung27/cse122-2551261032
