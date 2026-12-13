# Thời tiết & Lịch: hướng dẫn đóng gói (APK, Windows)

## 1. Bộ file (đặt chung một thư mục)
| File | Vai trò |
|---|---|
| `index.html` | Toàn bộ ứng dụng (một file, không phụ thuộc thư viện ngoài) |
| `manifest.json` | Khai báo PWA: tên, icon, màu, phím tắt "Thêm lịch / Thêm nhật ký" |
| `sw.js` | Service worker: lưu app để chạy offline |
| `icon-48.png` ... `icon-1024.png` (11 file), `icon-maskable-192.png`, `icon-maskable-512.png` | Bộ icon ứng dụng (PNG, có kênh trong suốt) |

**Chỉ các file trong bảng này mới đưa lên hosting.** Thư mục `src/`, `tools/`, `tests/`, `build.js`, `package.json` và các file `.md` chỉ dùng khi phát triển.
`index.html` được ghép từ `src/` bằng `node build.js`; luôn chạy lệnh này trước khi tải lên.

## 2. Đưa lên mạng (bắt buộc HTTPS)
PWABuilder, camera, micro, vị trí và thông báo đều cần HTTPS. Có thể dùng miễn phí:
GitHub Pages, Netlify, Cloudflare Pages, Vercel. Tải toàn bộ file trong gói (index.html, manifest.json, sw.js và 13 file icon) lên cùng một thư mục, rồi mở
địa chỉ đó bằng Chrome để thử.

Kiểm tra nhanh trong Chrome: F12 > Application > Manifest (không báo lỗi) và Service Workers
(trạng thái "activated"). Sau đó tích "Offline", tải lại trang: app phải mở được.

## 3. Tạo file APK / AAB (Android)
1. Vào https://www.pwabuilder.com và dán địa chỉ trang web. Chờ chấm điểm xong.
2. Chọn **Package for stores > Android**.
   - Cần APK để cài trực tiếp: chọn bản "Other Android" (hoặc tải cả hai).
   - Cần đưa lên Google Play: dùng file AAB.
3. Điền *Package ID* (ví dụ `vn.thaonh.thoitiet`) và tên ứng dụng. Để PWABuilder **tạo khóa ký mới**.
4. Tải file zip về. **Giữ lại file `signing.keystore` và mật khẩu**: mất khóa này thì không cập nhật được
   ứng dụng cũ.
5. Trong zip có `assetlinks.json`: đưa file này lên hosting tại đường dẫn
   `https://<tên-miền>/.well-known/assetlinks.json`. Làm bước này thì ứng dụng mới chạy toàn màn hình,
   không hiện thanh địa chỉ.
6. Cài thử: chép APK vào điện thoại, cho phép "cài từ nguồn không xác định".

## 4. Tạo bản cài Windows
1. Trên PWABuilder chọn **Package for stores > Windows**.
2. Tải gói MSIX về. Để cài thử không qua Store: dùng "test package" của PWABuilder (kèm hướng dẫn
   cài chứng chỉ thử) hoặc bật Developer Mode rồi cài gói.
3. Muốn phát hành rộng: đăng ký tài khoản Microsoft Partner Center và nộp gói lên Microsoft Store.

## 5. Quyền và giới hạn cần biết
- **Camera** (quét QR), **vị trí** (thời tiết nơi bạn ở), **micro** (nhập giọng nói), **thông báo**:
  app chỉ hỏi khi bạn dùng tính năng đó.
- **Nhập giọng nói** dùng dịch vụ nhận dạng của trình duyệt nên cần mạng. Trên bản Windows (WebView2)
  có thể không dùng được, khi đó hãy gõ bằng bàn phím.
- **Nhắc lịch và báo thức** chỉ chạy khi app đang mở hoặc chạy nền. Nếu hệ điều hành tắt hẳn app
  thì sẽ không báo.
- **Cần mạng** cho: lần đầu tải thời tiết mỗi thành phố, tìm thành phố, đổi tọa độ thành tên địa danh.
  Mất mạng thì thời tiết hiện dữ liệu đã lưu lần gần nhất, còn lịch âm, lịch, nhật ký, QR hoạt động bình thường.
- Mã QR do app tạo chỉ app này đọc được (camera mặc định chỉ hiện ra chữ).
- Dữ liệu lưu ngay trên máy (IndexedDB). Hãy dùng **Cài đặt > Sao lưu** để lưu ra file định kỳ.
  Gỡ ứng dụng hoặc xóa dữ liệu trình duyệt sẽ mất dữ liệu chưa sao lưu.

## 6. Cập nhật phiên bản
1. Sửa trong `src/` (tìm đúng module bằng `CODEMAP.md`).
2. `sw.js`: tăng số ở dòng `const V = 'tt-v21'` (thành `tt-v22`...). Bắt buộc để máy người dùng tải bản mới.
3. `src/js/80-settings.js`: tăng `VER` và thêm một dòng ở đầu mảng `CHG` (mục Cập nhật).
4. Chạy `node build.js && node tests/run.js` (phải báo 0 lỗi).
5. Tải `index.html`, `sw.js` (và các file đổi) lên hosting. Ứng dụng đã cài tự nhận bản mới ở lần mở sau (có thể phải mở lại 2 lần).
   Bản APK/MSIX không phải đóng gói lại, vì nội dung lấy từ website.

## 7. Danh sách kiểm thử trước khi phát hành
- [ ] Bật chế độ máy bay: mở app, xem lịch âm, thêm một lịch và một nhật ký có ảnh, tạo mã QR.
- [ ] Có mạng: thời tiết nơi bạn ở và một thành phố thêm vào; sau đó bật máy bay, mở lại: vẫn thấy dữ liệu, có nhãn "dữ liệu cũ" nếu quá 30 phút.
- [ ] Vuốt back từ popup, từ màn thời tiết, từ màn xem ảnh về màn chính; vuốt back ở màn chính thoát app.
- [ ] Quét mã QR chia sẻ giữa hai máy; thử lưu trùng nội dung để thấy cảnh báo.
- [ ] Sao lưu, xóa dữ liệu, khôi phục từ file.
- [ ] Đổi cỡ chữ, phông chữ, °C/°F, ngôn ngữ.

## 8. Xử lý lỗi thường gặp
### Windows: "Couldn't find a suitable base image..." (Status code 500)
PWABuilder cần tải được một ảnh PNG vuông từ 512x512 trở lên trong `manifest.json` để tạo toàn bộ ảnh của gói Windows.
Lỗi này nghĩa là nó không đọc được ảnh `icon-512.png` trên trang của bạn. Cách xử lý:
1. Tải lại bộ icon mới trong gói này (đã tạo lại ở dạng PNG 8 bit có kênh trong suốt, có thêm bản 1024x1024).
2. Trên GitHub: **Add file > Upload files**, **kéo thả file** từ thư mục đã giải nén (đừng mở file bằng trình soạn thảo rồi sao chép nội dung, vì sẽ làm hỏng ảnh). Ghi đè các file cùng tên, bấm **Commit**.
3. Chờ 1 đến 3 phút để GitHub Pages cập nhật. Mở trực tiếp `.../icon-512.png` trên trình duyệt: phải thấy hình nền xanh có mặt trời, đám mây, tờ lịch. Bấm chuột phải > lưu ảnh: file phải nặng khoảng **58 KB** (58.917 byte) (58.917 byte) và kích thước 512x512.
4. Mở `.../manifest.json` trên trình duyệt: phải thấy 13 mục trong `icons`.
5. Quay lại PWABuilder bằng cửa sổ ẩn danh, nhập lại địa chỉ, bấm Start rồi tạo lại gói Windows.
