# Bàn giao: ứng dụng "Thời tiết & Lịch" (bản gốc, dòng phát triển chính)

Đọc theo thứ tự: file này, `CODEMAP.md`, rồi lướt `NHAT-KY-YEU-CAU.md`. **Không cần mở `index.html`** (là bản ghép tự động).

## 1. Tóm tắt
Ứng dụng web cài được (PWA), chạy offline, tiếng Việt và tiếng Anh. Phiên bản trong app: **2.5** (xem `VER`). Kết hợp: **lịch âm**, **lịch và nhật ký cá nhân**, **thời tiết 10 ngày**.
Mục tiêu phát hành: web (GitHub Pages), đóng gói Android (APK/AAB) và Windows (MSIX) bằng PWABuilder.
Chủ dự án chỉ có điện thoại Android (Chrome) và máy Windows để thử. Người dùng cuối nói tiếng Việt.
Ngoài ra có bản tách riêng `thoitiet-licham-app/` (chỉ thời tiết và lịch âm), xem mục 10.

## 2. Chức năng
- **Lịch âm:** nút ngày âm lịch góc trên trái mở lịch tháng dương/âm; ngày lễ nghỉ có sao; bấm ngày xem can chi, giờ hoàng đạo, việc nên/không nên làm (tính theo 12 trực, chỉ để tham khảo); xem lễ cả năm.
- **Lịch và nhật ký:** thêm/sửa/xóa; lịch có giờ, lặp ngày/tuần/tháng/năm, **thời gian áp dụng từ ngày đến ngày (để trống = không giới hạn)**, báo thức; nhật ký có giờ, không lặp; ảnh từ máy hoặc chụp (xem ảnh toàn màn hình, vuốt); chuyển lịch thành nhật ký; danh sách có lọc; lịch nhật ký tháng.
- **Nhập giọng nói:** nhận dạng của trình duyệt, tự tách ngày, giờ, lặp từ câu nói.
- **Nhắc lịch:** thông báo trước N phút (mặc định 5), báo thức đúng giờ; chỉ chạy khi app đang mở hoặc chạy nền.
- **QR:** tạo mã QR cho một lịch/nhật ký để chia sẻ (Zalo, Messenger), quét bằng camera hoặc từ ảnh để nhập; cảnh báo trùng (nội dung + ngày + giờ).
- **Thời tiết:** vị trí hiện tại + nhiều thành phố (kéo thả sắp xếp); thẻ hiện tại (7 thông số, đồng hồ giờ địa phương); đồ thị giờ (tab nhiệt độ/khả năng mưa); 10 thẻ ngày; đồ thị 10 ngày; màn chi tiết (bấm thẻ hiện tại).
- **Cài đặt:** ngôn ngữ, cỡ chữ, phông, °C/°F, kiểu khung (Kính mờ / Sáng), hiệu ứng nền, nhắc lịch, sao lưu/khôi phục (file JSON), Cập nhật (10 bản gần nhất), Giới thiệu.
- **Giao diện:** nền động theo thời tiết thật (11 kiểu), khung kính mờ hoặc sáng, popup lên đầu màn hình, nút Back.

## 3. Cấu trúc và quy trình làm việc
```
thoitiet-app/
├─ src/index.template.html      khung HTML (head, thân, ô giữ chỗ @@CSS@@ và @@JS@@)
├─ src/css/*.css  (8 file)      CSS, ghép theo tên file; THỨ TỰ QUAN TRỌNG (quy tắc sau ghi đè quy tắc trước)
├─ src/js/*.js    (15 file)     JS, ghép theo tên file
├─ src/modules.json             mô tả từng module (dùng để tạo CODEMAP.md)
├─ build.js                     ghép src/ thành index.html
├─ index.html                   KẾT QUẢ ghép (đưa lên hosting). Đừng sửa trực tiếp
├─ manifest.json, sw.js, icon-*.png   PWA
├─ tests/run.js                 kiểm tra tự động
├─ tools/codemap.js             tạo lại CODEMAP.md
├─ CODEMAP.md                   bản đồ module/hàm, công thức "muốn làm gì thì sửa ở đâu"
└─ HUONG-DAN-DONG-GOI.md, BAN-GIAO-TASK.md, NHAT-KY-YEU-CAU.md, PROMPT-KHOI-DONG.md
```
**Quy trình mỗi lần sửa:** (1) tìm trong `CODEMAP.md`, mở đúng module (hoặc `grep -n`); (2) sửa đoạn nhỏ trong `src/`; (3) `node build.js`; (4) `node tests/run.js` (phải 0 lỗi; bộ kiểm tra tự kiểm tra `index.html` khớp `src/`); (5) khi phát hành: tăng `VER`, thêm dòng đầu `CHG` (`src/js/80-settings.js`), tăng `V` trong `sw.js`.
Nếu máy không có Node: sửa `src/`, rồi nhờ người có Node chạy `node build.js` (không cần thư viện).

## 4. Dữ liệu, dịch vụ ngoài, quyền
- **IndexedDB** `tt`, kho `ev`: danh sách lịch/nhật ký. Mỗi bản ghi: `{id, type:'lich'|'nk', text, date:'YYYY-MM-DD', time:'HH:MM'|'', rep:'none'|'day'|'week'|'month'|'year', from, to, alarm, imgs:[dataURL JPEG ≤24]}`. Ảnh được nén còn tối đa khoảng 900px.
- **localStorage:** `lang`, `fs` (cỡ chữ), `ff` (phông), `unit`, `pn` (kiểu khung, `l` = Sáng), `fx` (`0` = tắt nền động), `rem` (cài đặt nhắc), `fired` (nhắc đã báo), `wcities`, `wgps`, `wc<lat,lon>` (bộ nhớ thời tiết).
- **Dịch vụ ngoài** (không khóa API): Open-Meteo (thời tiết, chất lượng không khí, tìm thành phố), BigDataCloud (đổi tọa độ thành tên địa danh).
- **Quyền:** vị trí, camera (quét QR, chụp ảnh), micro (giọng nói), thông báo.
- **Mã QR:** chuỗi `TTL1` + JSON `{t,x,d,h,r,f,e,a}` (loại, nội dung, ngày, giờ, lặp, từ, đến, báo thức). Bộ tạo/đọc QR viết tay trong `60-qr-codec.js`. Chỉ app này đọc được.

## 5. Hành vi cần giữ nguyên
1. **Popup và Back** (`75-layers.js`, khối `//#LAYERS`): mọi `.ov` mở bằng bỏ thuộc tính `hidden`; `MutationObserver` theo dõi và, mỗi popup mở, thêm 1 mục lịch sử `{u: độ sâu}`. **Đóng popup bằng mã (nút X, Esc, bấm ra ngoài) không động vào lịch sử** (không dùng `history.go/back` bất đồng bộ, vì từng gây lệch và làm Back ở màn chính không thoát). Vuốt Back gọi `lyBack()`: còn popup thì đóng popup trên cùng; hết popup thì nhảy về mục gốc rồi lùi thêm một bước để thoát app (một lần vuốt). Độ sâu luôn đọc từ `history.state`, nên đúng cả sau khi tải lại trang. Thêm popup mới: thêm id vào danh sách `OVS`; nếu cần dọn dẹp thì xử lý trong `closeLayer`. Popup mở sau luôn nằm trên (`lyZ`).
2. **Chống treo khi mở lại app** (`90-sky-lifecycle.js`): ẩn thì dừng hiệu ứng; `pageshow` có `persisted` thì tải lại; ẩn quá 10 phút mà không có popup thì tải lại. Chưa kiểm chứng trên máy thật.
3. **Không dùng `backdrop-filter`** (đã tắt toàn cục) để nhẹ GPU; khung "kính mờ" chỉ là nền tối bán trong suốt.
4. **Hai kiểu khung:** quy tắc kính mờ có tiền tố `html:not(.pl)`, kiểu sáng có tiền tố `html.pl`. Thành phần mới phải xử lý cả hai.
5. **Kích thước điều khiển theo `em`** để co giãn theo cỡ chữ; đừng đổi sang `px` cố định.
6. **Service worker:** cache-first cho tệp cùng nguồn, không chặn API. Bộ nhớ `tt-vNN`; **mỗi lần sửa phải tăng NN**; chỉ xóa bộ nhớ có tiền tố `tt-`.
7. **Mọi chuỗi từ người dùng/dịch vụ phải qua `esc()`** trước khi gắn `innerHTML`. Dữ liệu nhập từ QR/file sao lưu phải qua kiểm tra (`parsePayload`, `cleanEv`).
8. Màn chính: lịch/nhật ký ở trên cùng, rồi thẻ thời tiết lớn, rồi đồ thị giờ. Không có dải giờ hoặc dải 7 ngày dạng thanh ngang (chủ dự án đã yêu cầu bỏ).

## 6. Kiểm thử và tình trạng
`node tests/run.js`: **69 đạt, 0 lỗi** (kiểm tra: lịch âm, hiển thị lịch theo lặp và khoảng áp dụng, 15 câu giọng nói, vòng tròn QR, lọc dữ liệu sao lưu, Back, nền động, thời tiết với dữ liệu giả, mọi màn hình gọi được không lỗi, manifest/icon/sw).
**Chưa làm được (cần thiết bị thật):**
- Chưa ai nhìn giao diện thật (màu, bố cục, độ gọn, hiệu ứng).
- Chưa gọi thật Open-Meteo/BigDataCloud từ môi trường phát triển (không có mạng); cấu trúc dữ liệu dựng theo tài liệu API.
- Camera quét QR, nhận dạng giọng nói, thông báo, báo thức: chỉ kiểm tra bằng mã, chưa thử bằng phần cứng.
- **Lỗi treo khi vuốt Back thoát rồi mở lại bằng Chrome điện thoại** (chủ dự án nói cũng xảy ra với trang web khác): đã có biện pháp giảm nguy cơ, chưa xác nhận hết lỗi. Có công tắc "Hiệu ứng nền động" trong Cài đặt để loại trừ nguyên nhân do hiệu ứng.
- **Build Windows bằng PWABuilder** từng báo `Couldn't find a suitable base image… 512x512` (Status 500). Đã tạo lại icon (PNG RGBA, 11 cỡ + 2 maskable, có 1024); chưa có xác nhận build thành công. Xem `HUONG-DAN-DONG-GOI.md` mục 8.
- Build Android chưa được thử.

## 7. Điểm yếu kỹ thuật đã biết
- `act()` (trong `95-actions-boot.js`) là một `switch` lớn xử lý mọi nút; thêm hành động ở đó.
- Ngày nghỉ Tết và 2/9 là bảng cố định, không theo thông báo hằng năm. Việc nên/không nên làm là bản đơn giản theo 12 trực (không theo tiết khí).
- Âm lịch tính theo múi giờ UTC+7 cố định.
- AQI theo chuẩn Mỹ (có thể khác app địa phương dùng chuẩn Việt Nam).
- Nhắc lịch và báo thức không chạy khi hệ điều hành tắt hẳn app (giới hạn của web).
- CSS tích lũy theo từng đợt chỉnh sửa (các file `src/css` theo thứ tự thời gian), một số quy tắc ghi đè nhau; sửa kiểu dáng nên kiểm tra quy tắc ở file có số lớn hơn.

## 8. Quy ước mã
Chuỗi mẫu gán `innerHTML`; nút dùng `data-a="tên"`; chuỗi hai ngôn ngữ trong `LANG` (mỗi khóa có cả `vi` và `en`); icon SVG nội tuyến `ic('tên')` lấy từ `IC`; không thư viện ngoài; ghi chú mã bằng tiếng Việt.

## 9. Quyết định đã chốt (đừng đảo ngược khi chưa hỏi chủ dự án)
Lịch âm chỉ mở bằng nút ngày âm lịch (không hiện thông tin âm lịch ngoài màn chính). Ngôn ngữ nằm trong Cài đặt (không có cờ ở màn chính). Nút và ô nhập nhỏ gọn. Popup nằm sát phía trên, cách mép, kiểu kính mờ ít trong suốt (nền ~93%). Hai kiểu khung do chủ dự án yêu cầu để dễ đọc. Không đồ thị gió. Đồ thị mưa dạng đường có tô nền. Chi tiết xem `NHAT-KY-YEU-CAU.md`.

## 10. Liên hệ với bản tách `thoitiet-licham-app/`
Bản tách sao các khối lịch âm, thời tiết, popup/Back, nền động và CSS tương ứng từ bản này (phiên bản 2.3), bỏ lịch/nhật ký/QR/giọng nói/nhắc/sao lưu. Khi sửa các khối dùng chung ở bản gốc, nếu muốn đồng bộ thì chuyển tay sang bản tách (không có công cụ tự động). Hai app dùng khóa lưu trữ khác nhau nên đặt chung tên miền không đụng nhau (bản tách dùng tiền tố `tla_`, `tla-`).
