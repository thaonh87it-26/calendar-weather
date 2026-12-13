# Nhật ký yêu cầu và quyết định (thay cho lịch sử trò chuyện)

Task mới không có lịch sử trao đổi trước đây; mọi thứ cần biết nằm ở đây và trong `BAN-GIAO-TASK.md`. **Sau mỗi thay đổi, thêm một dòng ở mục 4.**

## 1. Yêu cầu gốc của chủ dự án (rút gọn)
App xem **lịch âm**, **lịch - nhật ký**, **thời tiết**; tham khảo ảnh một app thời tiết có sẵn (lịch & nhật ký, thành phố, thẻ thông số, đồ thị).
- Lịch âm: góc trên trái hiện thứ, ngày dương, ngày âm; bấm mở lịch tháng; ngày lễ nghỉ của nhà nước có sao ở góc trên phải; bấm ngày xem giờ hoàng đạo, việc nên/không nên, lễ của năm.
- Lịch - nhật ký: màn chính có Hôm qua/Hôm nay/7 ngày tới; nhóm theo ngày (ngày dương, ngày âm, tối đa 3 sao, mỗi nhật ký +1 sao); mỗi dòng có giờ, icon lịch/nhật ký, nội dung rút gọn, biểu tượng ảnh/lặp/xóa; thêm mới (lịch: nội dung, ngày, giờ, lặp ngày/tuần/tháng/năm, áp dụng từ-đến, ảnh; nhật ký: nội dung, ngày, giờ, ảnh); sửa, lịch chuyển thành nhật ký; nhập bằng giọng nói tự tách thông tin; chia sẻ mã QR (Zalo, Messenger), quét QR để nhập (cho sửa trước khi lưu), cảnh báo trùng (nội dung + ngày + giờ).
- Thời tiết: thành phố hiện tại theo vị trí, chọn nhiều thành phố, kéo thả đổi vị trí; thông số hiện tại (tên thành phố đầy đủ, giờ thành phố, nhiệt độ, mô tả, độ ẩm, mây, gió, lượng mưa, chất lượng không khí, mặt trời mọc/lặn); đồ thị 24 giờ từ giờ của thành phố; dự báo 10 ngày; bấm ngày để xem đồ thị giờ của ngày đó.
- Thiết lập: ngôn ngữ (cờ), sao lưu/khôi phục, cỡ chữ, phông, °C/°F, 10 lần cập nhật gần nhất, giới thiệu.
- Chung: nút có icon, hạn chế chữ; giao diện hài hòa, tối ưu khoảng trống; **chạy offline**; dùng được trên điện thoại; xuất HTML để PWABuilder tạo APK và bản cài Windows.

## 2. Các đợt chỉnh sửa theo yêu cầu (đã làm)
- Ngày âm lịch góc trên trái: nhỏ gọn; bấm chỉ hiện lịch tháng âm (không kèm danh sách lịch); thông tin âm lịch không đặt ở màn chính.
- Bộ lọc ngày: nhỏ, căn trái (Hôm qua, Hôm nay, Ngày mai, 7 ngày tới); danh sách lịch cuộn trong khung cao khoảng 7 dòng; giảm khoảng trắng, nhiều nội dung trong một màn hình điện thoại.
- Icon lịch (xanh dương) và nhật ký (xanh lá) khác nhau rõ; bỏ nút "+" trong popup danh sách; xem ảnh toàn màn hình, vuốt, Back để thoát.
- Popup: Back/Esc/bấm ra ngoài đóng; popup nằm sát phía trên có cách mép; ở màn bất kỳ, Back về màn trước, ở màn chính Back thoát app.
- Ngôn ngữ chuyển vào Cài đặt (bỏ cờ ở màn chính).
- Lịch có "áp dụng từ ngày đến ngày" cho mọi lịch (kể cả không lặp), để trống = không giới hạn; lịch chỉ hiện trong khoảng này.
- Thời tiết: thẻ thông số đầy đủ như ảnh mẫu; đồ thị mưa dạng đường tô nền, có nhãn %; bỏ đồ thị gió; đồ thị giờ/ngày thấp còn 70%, số trên đồ thị và nhãn nhỏ; thẻ 10 ngày to hơn 20% rồi thấp còn 90%; nhãn ngày kiểu "Thứ 4", "CN"; lỗi bấm thành phố không tải dữ liệu đã sửa.
- Màn chính mới: lịch/nhật ký lên đầu; thẻ thời tiết lớn (hero) có nhiệt độ lớn, cao/thấp, 7 thông số; **bỏ** dải thời tiết theo giờ và dải 7 ngày; đồ thị giờ giữ ở cuối trang.
- Nền động theo thời tiết (ngày/đêm, nắng, mây, mưa, dông, tuyết, sương mù); thẻ kính mờ; thêm tùy chọn "Kiểu khung": Kính mờ (mặc định) hoặc Sáng (nền sáng, ít trong suốt, dễ đọc); popup đồng bộ kiểu kính mờ nhưng ít trong suốt hơn.
- Nút bấm, ô nhập nhỏ gọn cân đối với chữ (đơn vị em); sửa thanh cuộn ngang ở Cài đặt.
- Tắt hiệu ứng làm mờ nền (backdrop-filter), thêm công tắc "Hiệu ứng nền động", xử lý vòng đời trang: để giảm lỗi treo khi mở lại app trên Chrome điện thoại.
- Icon app thiết kế lại: mặt trời, mây, tờ lịch (bản gốc); bản tách riêng dùng icon mặt trời, mây, mưa (không có lịch).
- Đã tách bản "Thời tiết & Lịch âm" (`thoitiet-licham-app/`).

## 3. Tình trạng đóng gói (theo lời chủ dự án)
Hosting GitHub Pages: `https://thaonh87it-26.github.io/calendar-weather/`. Build Windows bằng PWABuilder lỗi `Couldn't find a suitable base image… 512x512` (Status 500); đã tạo lại icon nhưng sau đó chủ dự án báo "vẫn chưa build được" mà không kèm thông báo lỗi mới. Chưa thử build Android.

## 4. Nhật ký thay đổi (thêm dòng mới ở cuối, ngắn gọn)
| Ngày | Phiên bản | Thay đổi | Người làm |
|---|---|---|---|
| 12/2026 | 2.3 | Gói bàn giao: tách src/, build.js, tests/run.js, CODEMAP, tài liệu | (task bàn giao) |
| 12/2026 | 2.4 | Sửa lỗi: popup chi tiết (form) mở từ danh sách lịch/nhật ký bị che dưới danh sách. Nguyên nhân: các popup cùng độ cao lớp phủ, popup nằm sau trong HTML đè lên. Cách sửa: `lyZ()` trong `src/js/75-layers.js` gán z-index theo thứ tự mở | (task bàn giao) |
| 12/2026 | 2.5 | Sửa lỗi: vuốt Back ở màn chính không thoát app. Nguyên nhân: đóng popup bằng mã dùng `history.go` bất đồng bộ nên lệch mục lịch sử, còn mục thừa nuốt lần Back; thêm tải lại khi khôi phục làm mất sổ sách. Cách sửa: không động vào lịch sử khi đóng bằng mã, `lyBack()` tự thoát khi hết popup, độ sâu đọc từ `history.state` | (task bàn giao) |
