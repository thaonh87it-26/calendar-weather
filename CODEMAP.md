# CODEMAP: tìm gì ở đâu

> Tạo tự động bằng `node tools/codemap.js`. **Đọc file này thay vì mở `index.html`** (index.html là bản ghép, không sửa trực tiếp).
> Quy trình sửa: sửa file trong `src/`, chạy `node build.js`, chạy `node tests/run.js`.

## Việc thường gặp

| Muốn làm | Sửa ở đâu |
|---|---|
| Thêm hoặc đổi chữ hiển thị | `src/js/10-data-i18n.js`, mục `LANG` (thêm khóa vào cả `vi` và `en`) |
| Thêm nút hoặc hành động | gắn `data-a="tên"` vào HTML, thêm `case'tên':` trong `act()` ở `src/js/95-actions-boot.js` |
| Đổi dòng lịch/nhật ký, thẻ danh sách | `rowH`, `dayBlock`, `renderAg` trong `src/js/40-diary.js`; kiểu dáng: tìm `.ev` trong `src/css` |
| Đổi form thêm/sửa lịch | `renderForm`, `save`, `read` trong `src/js/40-diary.js` |
| Đổi cách hiện lịch theo ngày (lặp, khoảng áp dụng) | `occ` trong `src/js/40-diary.js` |
| Đổi thẻ thời tiết, đồ thị, thẻ 10 ngày | `heroHtml`, `hourHtml`, `daysHtml`, `chart` trong `src/js/70-weather.js`; kiểu dáng `src/css/60-hero-layout.css`, `30-weather.css` |
| Đổi nguồn dữ liệu thời tiết | `loadW`, `wDaily`, `wHours` trong `src/js/70-weather.js` |
| Đổi nền động | `SKYS`, `skyKind`, `skyFx` trong `src/js/90-sky-lifecycle.js`; kiểu dáng `src/css/50-sky.css` |
| Đổi màu khung kính mờ hoặc kiểu sáng | `src/css/70-panel-styles.css` (mọi quy tắc có tiền tố `html:not(.pl)` hoặc `html.pl`) |
| Đổi kích thước nút, ô nhập | `src/css/80-controls-compact.css` |
| Lễ, ngày nghỉ | `SOL` (dương), `LUN` (âm) trong `src/js/10-data-i18n.js` |
| Popup, nút Back | `src/js/75-layers.js` (thêm popup mới: thêm id vào danh sách `observe`) |
| Cài đặt (thêm mục) | `openSet` trong `src/js/80-settings.js` + xử lý trong `act()` |
| Phát hành bản mới | tăng `VER` và thêm dòng đầu `CHG` (`src/js/80-settings.js`); tăng `V` trong `sw.js`; `node build.js && node tests/run.js` |

## JS (theo thứ tự ghép)

### src/js/00-lunar-core.js (13 dòng, 2.5 KB)
Thuật toán âm lịch (Hồ Ngọc Đức): `solar2lunar`, múi giờ UTC+7. Hiếm khi cần sửa.

Hàm/hằng (tên:dòng): `#LUNAR:2`, `PI:3`, `jdFromDate:4`, `NewMoon:5`, `SunLongitude:6`, `sunLong:7`, `newMoonDay:8`, `lunarMonth11:9`, `leapOffset:10`, `solar2lunar:11`

### src/js/10-data-i18n.js (19 dòng, 10.3 KB)
Hằng số (can chi `CAN/CHI`, giờ hoàng đạo `HD`, 12 trực `TRN/TR`, việc nên/không `ACT`, lễ dương `SOL` và âm `LUN`), chuỗi hai ngôn ngữ `LANG`, `t()`/`L()`, tiện ích `$`/`p2`, icon `IC`/`ic()`, cờ `FLAG`.

Hàm/hằng (tên:dòng): `CAN:1`, `CHI:2`, `HD:3`, `TRN:4`, `TR:5`, `ACT:6`, `SOL:7`, `LUN:8`, `LANG:9`, `lang:13`, `L:14`, `IC:16`, `ic:17`, `FLAG:18`

### src/js/20-lunar-calendar.js (22 dòng, 1.9 KB)
`lunar()` (có nhớ tạm), `info` (can chi, trực), `hols` (lễ của một ngày), `yearHols`, `today`, `detail()` (nội dung chi tiết một ngày âm lịch).

Hàm/hằng (tên:dòng): `lc:1`, `lunar:2`, `info:3`, `hols:4`, `yc:6`, `yearHols:7`, `today:8`, `detail:10`

### src/js/30-home-modal.js (32 dòng, 2.7 KB)
Khung màn chính `renderHome`, popup lịch tháng (`renderGrid`, `renderDet`, `openModal`, `shift`, `pick`), `toast`, `setLang`.

Hàm/hằng (tên:dòng): `sel:1`, `renderHome:2`, `renderGrid:11`, `renderDet:20`, `renderModal:26`, `openModal:27`, `shift:28`, `pick:29`, `toast:30`, `setLang:31`

### src/js/40-diary.js (71 dòng, 8.8 KB)
Lịch/nhật ký: `occ` (ngày nào hiện lịch: lặp + khoảng áp dụng), IndexedDB (`loadEv/putEv/delEv`), dòng và danh sách (`rowH`, `listHtml`, `renderAg`, `openList`), form thêm/sửa (`openForm`, `renderForm`, `save`), ảnh (`addImgs`), xem ảnh (`openIV`).

Hàm/hằng (tên:dòng): `EV:2`, `#OCC:3`, `dkey:4`, `pk:5`, `dk:6`, `addD:7`, `occ:8`, `tk:15`, `nowT:16`, `esc:17`, `DBP:18`, `tx:19`, `loadEv:20`, `putEv:21`, `delEv:22`, `evOn:23`, `rowH:24`, `dayBlock:25`, `listHtml:27`, `evSection:28`, `renderAg:30`, `openList:33`, `renderList:38`, `refresh:39`, `openForm:41`, `read:44`, `setType:45`, `renderForm:46`, `save:59`, `addImgs:67`, `openIV:68`

### src/js/50-voice.js (59 dòng, 4.8 KB)
Nhập bằng giọng nói: `parseVoice` (tách ngày, giờ, lặp từ câu tiếng Việt/Anh), `numWords`, `mic()`.

Hàm/hằng (tên:dòng): `#VOICE:2`, `WDN:3`, `NWV:4`, `numWords:5`, `parseVoice:15`, `rec:47`, `mic:48`

### src/js/55-reminders.js (18 dòng, 2.1 KB)
Nhắc trước giờ và báo thức: `REM`, `notify`, `tick` (chạy 15 giây/lần), `ring`, `beep`.

Hàm/hằng (tên:dòng): `REM:1`, `askPerm:2`, `notify:3`, `once:8`, `tick:9`, `AE:13`, `beep:14`, `ring:15`, `stopAlarm:17`

### src/js/60-qr-codec.js (124 dòng, 11.6 KB)
Bộ tạo và đọc mã QR tự viết (không thư viện): `qrMake`, `qrDecode`, sửa lỗi Reed-Solomon. Không sửa nếu không cần.

Hàm/hằng (tên:dòng): `#QR:1`, `QEC:2`, `QNB:3`, `QM:4`, `EXP:5`, `gm:7`, `qrRaw:8`, `qrData:9`, `fmtBits:10`, `drawFmt:11`, `qrBase:14`, `rsDiv:24`, `rsRem:25`, `qrInter:26`, `qrPen:29`, `qrMake:34`, `rsFix:48`, `qrRead:66`, `qrBin:79`, `qrFind:85`, `qrTriple:96`, `run5:102`, `qrAlign:104`, `homog:110`, `qrDecode:114`

### src/js/65-share-scan.js (41 dòng, 4.6 KB)
Dữ liệu chia sẻ `payload`/`parsePayload` (tiền tố TTL1), `openQR`, quét bằng camera `openScan`, `decCanvas`.

Hàm/hằng (tên:dòng): `#PAY:2`, `payload:3`, `parsePayload:4`, `QB:9`, `sleep:10`, `openQR:11`, `shareQR:18`, `saveQR:20`, `decCanvas:21`, `gotCode:24`, `openScan:25`, `stopScan:30`, `scanLoop:31`

### src/js/70-weather.js (121 dòng, 16.4 KB)
Thời tiết: trạng thái `WS`, gọi API `loadW`, `wGps`, tìm thành phố `openCity`, kéo thả chip, đồ thị `chart`, thẻ `heroHtml`, `hourHtml`, `daysHtml`, `dayChartHtml`, màn chi tiết `wHtml`, dựng `renderW`.

Hàm/hằng (tên:dòng): `#WX:2`, `WS:3`, `tu:5`, `wkey:6`, `wlist:7`, `wsel:8`, `wSave:9`, `getD:10`, `wInfo:11`, `AQ:17`, `aqTxt:18`, `aqiInfo:19`, `chart:20`, `gmt:32`, `wclock:33`, `wDaily:34`, `wHours:38`, `chipsInner:42`, `dayName:46`, `tdegU:47`, `curHtml:48`, `hourHtml:55`, `daysHtml:59`, `dayChartHtml:63`, `wHtml:66`, `DR:71`, `PRE:72`, `heroHtml:73`, `wHero:79`, `wChart:84`, `renderW:85`, `reChips:90`, `loadW:91`, `revName:98`, `wGps:99`, `openCity:103`, `searchC:104`, `addCity:106`, `dEnd:114`

### src/js/75-layers.js (19 dòng, 1.6 KB)
Popup và nút Back: `lyApply/lyPush/lyBack` (mỗi popup mở thêm 1 mục lịch sử; đóng bằng mã không đụng lịch sử; Back thoát app khi hết popup), `lyZ` (xếp lớp), `closeLayer`, `MutationObserver` theo dõi các popup.

Hàm/hằng (tên:dòng): `#LAYERS:2`, `LST:3`, `lyDepth:6`, `lyApply:7`, `lyPush:8`, `lyBack:10`, `closeLayer:12`, `OVS:14`, `lyZ:15`, `mo:16`

### src/js/80-settings.js (49 dòng, 7.1 KB)
Cài đặt `openSet`, `saveSet`, `applyLook` (cỡ chữ, phông, kiểu khung), phiên bản `VER`, lịch sử cập nhật `CHG`, giới thiệu `ABT`, `openInfo`.

Hàm/hằng (tên:dòng): `VER:2`, `FONTS:3`, `fsv:4`, `applyLook:5`, `CHG:7`, `ABT:23`, `openInfo:24`, `openSet:28`, `saveSet:47`

### src/js/85-backup.js (16 dòng, 2.1 KB)
Sao lưu và khôi phục: `exportBk`, nhập file (`cleanEv` lọc dữ liệu lạ), `putMany`.

Hàm/hằng (tên:dòng): `#BK:1`, `RP:2`, `cleanEv:3`, `exportBk:7`, `putMany:10`

### src/js/90-sky-lifecycle.js (36 dòng, 3.3 KB)
Nền động theo thời tiết (`SKYS`, `skyKind`, `skyFx`, `skyUpdate`) và xử lý vòng đời trang (ẩn/hiện, khôi phục từ bộ nhớ, chống treo).

Hàm/hằng (tên:dòng): `#SKY:3`, `SKYS:4`, `skyKind:7`, `rn:9`, `skyFx:10`, `SKYK:22`, `skyUpdate:23`, `HID:30`

### src/js/95-actions-boot.js (55 dòng, 4.8 KB)
`act()` xử lý mọi nút `data-a`, bộ lắng nghe sự kiện chung, gắn nút và khởi động app (`renderHome()`, đăng ký service worker).

Hàm/hằng (tên:dòng): `act:1`, `sx:46`

## CSS (theo thứ tự ghép)

### src/css/10-base.css (69 dòng, 6.9 KB)
Nền tảng: biến màu, header, thẻ, popup `.ov/.sheet`, form, lịch tháng `.cell`, chip.

### src/css/20-mobile-compact.css (21 dòng, 1.5 KB)
Thu gọn cho điện thoại (thẻ lịch, tab, dòng).

### src/css/30-weather.css (46 dòng, 4.0 KB)
Thời tiết: chip thành phố, thẻ thông số, tab, đồ thị, thẻ ngày `.dc`, màn chi tiết.

### src/css/40-popups-modals.css (32 dòng, 2.6 KB)
Popup lên trên, icon lịch/nhật ký, xem ảnh, mục cài đặt, chữ nhỏ.

### src/css/50-sky.css (29 dòng, 3.1 KB)
Nền động `#sky` (mặt trời, mây, mưa, tuyết, sao, chớp, sương mù).

### src/css/60-hero-layout.css (11 dòng, 1.3 KB)
Thẻ thời tiết lớn `.hero` và lưới thông số.

### src/css/70-panel-styles.css (86 dòng, 6.2 KB)
Hai kiểu khung: kính mờ (`html:not(.pl)`) và sáng (`html.pl`), áp dụng cho thẻ và popup.

### src/css/80-controls-compact.css (24 dòng, 1.6 KB)
Kích thước nút và ô nhập gọn (đơn vị em, co giãn theo cỡ chữ).

