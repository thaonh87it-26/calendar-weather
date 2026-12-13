# Lời nhắc khởi động cho task mới (dán nguyên văn vào tin nhắn đầu tiên)

```
Bạn tiếp nhận dự án "Thời tiết & Lịch" (ứng dụng web cài được, chạy offline). Mã nguồn đã được bàn giao
trong thư mục thoitiet-app/. Làm việc theo các quy tắc sau (bắt buộc, để tiết kiệm token):

ĐỌC TRƯỚC (chỉ các file này, theo thứ tự):
1. BAN-GIAO-TASK.md   2. CODEMAP.md   3. NHAT-KY-YEU-CAU.md (chỉ lướt mục 2 và mục 4)

QUY TẮC:
- KHÔNG mở hoặc in toàn bộ index.html (hơn 110 KB). Đó là bản ghép tự động từ src/.
- Tìm bằng `grep -n`, xem đúng đoạn cần (`sed -n 'a,bp'`), sửa bằng thay thế đoạn nhỏ trong src/.
  KHÔNG viết lại cả file, KHÔNG dùng script sinh lại file.
- Sau mỗi thay đổi: `node build.js && node tests/run.js`. Chỉ đọc các dòng "LỖI" và dòng tổng kết.
- Không tạo zip, không đọc lại ảnh, không xem trước ảnh icon, trừ khi tôi yêu cầu. Khi tôi nói "đóng gói" thì
  nén một lần ở cuối.
- Trả lời ngắn: (1) đã sửa gì, (2) file nào, (3) tôi cần kiểm tra gì trên máy. Không dán lại mã đã sửa.
- Yêu cầu chưa rõ: hỏi tôi đúng 1 câu rồi làm, không đoán dài.
- Không đảo ngược các "Quyết định đã chốt" (BAN-GIAO-TASK.md mục 9) nếu chưa hỏi tôi.
- Mỗi thay đổi xong: thêm 1 dòng vào NHAT-KY-YEU-CAU.md mục 4. Khi phát hành: tăng VER và thêm dòng đầu CHG
  (src/js/80-settings.js), tăng V trong sw.js.
- Chỉ sửa các file thật sự cần; nói rõ nếu có thay đổi ảnh hưởng bản tách thoitiet-licham-app/.
- Dùng tiếng Việt, xưng hô ngắn gọn.

YÊU CẦU ĐẦU TIÊN CỦA TÔI:
<điền yêu cầu ở đây, mỗi lần một nhóm thay đổi nhỏ, kèm ảnh chụp màn hình nếu là lỗi giao diện>
```
