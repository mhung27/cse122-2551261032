# Lịch Vạn Niên

## 1. Giới thiệu
Đây là trang web hiển thị lịch vạn niên và lời chào theo thời gian thực, được xây dựng bằng HTML, CSS và JavaScript[span_0](start_span)[span_0](end_span)[span_1](start_span)[span_1](end_span)[span_2](start_span)[span_2](end_span).

Trang web cho phép người dùng tra cứu ngày, tháng, năm bất kỳ (từ 1900 đến 2100), kiểm tra tính hợp lệ của ngày và in lịch trực tiếp mà không cần tải lại trang[span_3](start_span)[span_3](end_span)[span_4](start_span)[span_4](end_span).

## 2. Nội dung
Trang web gồm các thành phần chính:
- Tờ lịch hiển thị năm, tháng, ngày và thứ trong tuần bằng tiếng Việt[span_5](start_span)[span_5](end_span)[span_6](start_span)[span_6](end_span)[span_7](start_span)[span_7](end_span).
- Lời chào tự động theo thời gian thực ("Chào buổi sáng!", "Chào buổi chiều!", "Chào buổi tối!")[span_8](start_span)[span_8](end_span)[span_9](start_span)[span_9](end_span)[span_10](start_span)[span_10](end_span).
- Biểu mẫu nhập ngày (`1–31`), tháng (`1–12`), năm (`1900–2100`) và nút **In lịch**[span_11](start_span)[span_11](end_span)[span_12](start_span)[span_12](end_span).
- Thông báo lỗi khi nhập ngày không tồn tại[span_13](start_span)[span_13](end_span)[span_14](start_span)[span_14](end_span).

## 3. Công nghệ sử dụng
- **HTML5:** Xây dựng cấu trúc semantic (`main`, `header`, `form`, `label`)[span_15](start_span)[span_15](end_span).
- **CSS3:** Thiết kế giao diện, biến CSS (`:root`), Flexbox và nền ảnh GIF[span_16](start_span)[span_16](end_span)[span_17](start_span)[span_17](end_span).
- **Media Queries:** Hỗ trợ responsive (`<= 480px`) và chế độ tối (`prefers-color-scheme: dark`)[span_18](start_span)[span_18](end_span).
- **JavaScript (Vanilla JS):** Thao tác DOM, xử lý sự kiện submit, kiểm tra ngày hợp lệ và định dạng thứ bằng `Intl.DateTimeFormat("vi-VN")`[span_19](start_span)[span_19](end_span).

## 4. Chức năng
- Tự động hiển thị ngày, tháng, năm hiện tại khi mở trang[span_20](start_span)[span_20](end_span)[span_21](start_span)[span_21](end_span)[span_22](start_span)[span_22](end_span).
- Hiển thị lời chào phù hợp theo giờ hệ thống[span_23](start_span)[span_23](end_span)[span_24](start_span)[span_24](end_span)[span_25](start_span)[span_25](end_span).
- Kiểm tra ngày hợp lệ và báo lỗi *"Ngày không tồn tại, nhập lại!"* nếu sai[span_26](start_span)[span_26](end_span)[span_27](start_span)[span_27](end_span).
- Tự động điều chỉnh bố cục theo kích thước màn hình:
  - Máy tính / màn hình lớn: khung lịch 420px căn giữa[span_28](start_span)[span_28](end_span)[span_29](start_span)[span_29](end_span).
  - Điện thoại (`<= 480px`): thu gọn padding, cho phép form xuống dòng và nút **In lịch** rộng 100%[span_30](start_span)[span_30](end_span).

## 5. Cấu trúc thư mục
- `index.html`: File HTML của trang web[span_31](start_span)[span_31](end_span)[span_32](start_span)[span_32](end_span)[span_33](start_span)[span_33](end_span).
- `css/style.css`: File CSS thiết kế giao diện, responsive và dark mode[span_34](start_span)[span_34](end_span)[span_35](start_span)[span_35](end_span)[span_36](start_span)[span_36](end_span).
- `js/script.js`: File JavaScript xử lý logic lịch và lời chào[span_37](start_span)[span_37](end_span)[span_38](start_span)[span_38](end_span)[span_39](start_span)[span_39](end_span).
- `images/Nen.gif` *(hoặc `css/images/Nen.gif`)*: Ảnh nền động lặp lại của trang[span_40](start_span)[span_40](end_span)[span_41](start_span)[span_41](end_span)[span_42](start_span)[span_42](end_span).

## 6. Cách chạy
- Tải hoặc clone dự án về máy[span_43](start_span)[span_43](end_span).
- Mở thư mục dự án bằng Visual Studio Code[span_44](start_span)[span_44](end_span).
- Mở file `index.html` bằng trình duyệt hoặc **Live Server**[span_45](start_span)[span_45](end_span)[span_46](start_span)[span_46](end_span)[span_47](start_span)[span_47](end_span).
- Xem giao diện Lịch Vạn Niên và thử nhập ngày tháng năm để kiểm tra[span_48](start_span)[span_48](end_span)[span_49](start_span)[span_49](end_span)[span_50](start_span)[span_50](end_span).

## 7. Kết luận
Bài tập giúp thực hành kết hợp HTML5, CSS3 và JavaScript thuần để xây dựng ứng dụng tương tác nhỏ, đồng thời rèn luyện xử lý ngày tháng, responsive và dark mode[span_51](start_span)[span_51](end_span)[span_52](start_span)[span_52](end_span)[span_53](start_span)[span_53](end_span).

## 8. Hình ảnh minh họa

Dưới đây là giao diện trang web Lịch Vạn Niên sau khi chạy (lưu ảnh chụp màn hình thành `images/demo.png` trong thư mục `ex12/`):

![Giao diện Lịch Vạn Niên](images/demo.png)[span_54](start_span)[span_54](end_span)

## 9. Sinh viên thực hiện
- **Họ và tên:** Trần Mạnh Hùng
- **Mã sinh viên:** `2551261032`[span_55](start_span)[span_55](end_span)
- **Tài khoản GitHub:** https://github.com/mhung27/cse122-2551261032[span_56](start_span)[span_56](end_span)
