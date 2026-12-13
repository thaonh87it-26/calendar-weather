/* ===== Bước 6: thiết lập ===== */
const VER='2.5';
const FONTS={sys:['Mặc định','Default','system-ui,"Segoe UI",Roboto,sans-serif'],sans:['Sans','Sans','Arial,Helvetica,sans-serif'],serif:['Serif','Serif','Georgia,"Times New Roman",serif'],round:['Tròn','Rounded','"Trebuchet MS",Verdana,sans-serif'],mono:['Mono','Mono','"Courier New",monospace']};
const fsv=()=>Math.min(1.4,Math.max(.8,+localStorage.fs||1));
function applyLook(){document.documentElement.classList.toggle('pl',localStorage.pn=='l');const r=document.documentElement.style;r.setProperty('--fs',fsv());r.setProperty('--ff',(FONTS[localStorage.ff]||FONTS.sys)[2])}
applyLook();
const CHG=[['2.5','12/2026','Sửa lỗi: vuốt Back ở màn chính không thoát app (xử lý lại lịch sử popup, thoát được bằng một lần vuốt)','Fix: Back on the home screen did not exit the app (popup history reworked; one swipe exits)'],
['2.4','12/2026','Sửa lỗi: popup chi tiết mở từ danh sách bị che dưới danh sách; popup mở sau luôn nằm trên','Fix: detail popup opened from the list was hidden under the list; newer popups now always stack on top'],
['2.3','12/2026','Giao diện gọn: nút và ô nhập nhỏ lại, bớt khoảng trắng ở mọi popup, sửa thanh cuộn ngang ở Cài đặt','Compact UI: smaller buttons and inputs, less whitespace in all popups, fixed horizontal scrollbar in Settings'],
['2.2','12/2026','Popup kiểu kính mờ ít trong suốt; thêm tùy chọn Kiểu khung: Kính mờ hoặc Sáng','Frosted popups with less transparency; new Panel style option: Frosted or Bright'],
['2.1','12/2026','Lịch/nhật ký lên đầu, thẻ kính mờ thống nhất, bỏ dải giờ và dải ngày, popup cách lề, giảm lỗi treo khi mở lại app','Agenda on top, unified glass cards, removed hourly/daily strips, popup margin, fewer freezes on reopen'],
['2.0','12/2026','Màn chính mới: thẻ thời tiết lớn, dải giờ, dải 7 ngày có lịch âm và thời tiết, logo ứng dụng','New home: big weather card, hourly strip, 7-day strip with lunar dates and weather, app logo'],
['1.9','12/2026','Nền động theo thời tiết: nắng, mây, mưa, dông, tuyết, sương mù, ngày và đêm','Animated weather background: sun, clouds, rain, storm, snow, fog, day and night'],
['1.8','12/2026','Lịch có thời gian áp dụng từ ngày - đến ngày (để trống là không giới hạn)','Events can have an applied period from - to (empty = unlimited)'],
['1.7','12/2026','Hoàn thiện: số trên đồ thị nhỏ hơn, phím tắt thêm lịch/nhật ký, kiểm tra an toàn dữ liệu','Polish: smaller chart numbers, add shortcuts, safer data import'],
['1.6','12/2026','Cài đặt: cỡ chữ, phông chữ, °C/°F, sao lưu, giới thiệu','Settings: font size, font, °C/°F, backup, about'],
['1.5','12/2026','Nút Back, popup lên trên, xem ảnh, giao diện gọn hơn','Back button, top popups, photo viewer, more compact UI'],
['1.4','12/2026','Thời tiết 10 ngày, đồ thị giờ, chất lượng không khí, nhiều thành phố','10-day weather, hourly chart, air quality, multiple cities'],
['1.3','12/2026','Chia sẻ và quét mã QR, cảnh báo trùng lịch','QR sharing and scanning, duplicate warning'],
['1.2','12/2026','Nhập bằng giọng nói, tự tách ngày giờ, nhắc và báo thức','Voice input, auto date/time parsing, reminders and alarms'],
['1.1','12/2026','Lịch và nhật ký: lặp lại, ảnh, danh sách, bộ lọc','Calendar and diary: repeat, photos, list, filters'],
['1.0','12/2026','Lịch âm, ngày lễ, giờ hoàng đạo, chạy offline','Lunar calendar, holidays, auspicious hours, offline']];
const ABT=[['cal','Lịch âm, can chi, ngày lễ, giờ hoàng đạo','Lunar calendar, holidays, auspicious hours'],['book','Lịch và nhật ký: lặp lại, ảnh, nhập bằng giọng nói','Calendar and diary: repeat, photos, voice input'],['bell','Nhắc trước giờ và báo thức','Reminders and alarms'],['qr','Chia sẻ và quét mã QR, cảnh báo trùng lịch','QR sharing and scanning, duplicate warning'],['sun','Thời tiết 10 ngày, đồ thị giờ, chất lượng không khí','10-day weather, hourly chart, air quality'],['dl','Sao lưu và khôi phục dữ liệu, chạy offline','Backup and restore, works offline']];
function openInfo(k){const i=li(lang);
 $('#xm').innerHTML=`<div class="sheet"><div class="mh"><span>${ic(k=='chg'?'list':'info')}${t(k=='chg'?'upd':'about')}</span><button data-a="xx">${ic('x')}</button></div><div class="fb">`+
 (k=='chg'?CHG.slice(0,10).map(c=>`<div class="chg"><b>${c[0]}</b><small>${c[1]}</small><p>${c[2+i]}</p></div>`).join(''):
  `<h3>${t('wea')} &amp; ${t('lich')}</h3><p class="mut sm" style="margin:0">${t('ver')} ${VER}</p>`+ABT.map(a=>`<div class="abt">${ic(a[0])}<span>${a[1+i]}</span></div>`).join(''))+`</div></div>`;$('#xm').hidden=false}
function openSet(){const r=REM(),f=Math.round(fsv()*100),u=localStorage.unit=='F'?'F':'C';
 $('#sm').innerHTML=`<div class="sheet"><div class="mh"><span>${ic('gear')}${t('set')}</span><button data-a="sx">${ic('x')}</button></div><div class="fb">
 <div class="sh">${ic('globe')}${t('lang')}</div>
 <div class="seg">${['vi','en'].map(l=>`<button class="lgb${lang==l?' on':''}" data-a="lang" data-v="${l}">${FLAG[l]}<span>${l=='vi'?'Tiếng Việt':'English'}</span></button>`).join('')}</div>
 <div class="sh">${ic('type')}${t('fsz')}<b id="fsv">${f}%</b><button data-a="fsr" title="100%">${ic('rep')}</button></div>
 <input type="range" id="fsr" min="80" max="140" step="5" value="${f}">
 <select id="ffs">${Object.keys(FONTS).map(k=>`<option value="${k}"${(localStorage.ff||'sys')==k?' selected':''}>${FONTS[k][li(lang)]}</option>`).join('')}</select>
 <div class="sh">${ic('sun')}${t('unit')}</div>
 <div class="seg">${['C','F'].map(x=>`<button class="${u==x?'on':''}" data-a="unit" data-v="${x}">°${x}</button>`).join('')}</div>
 <div class="sh">${ic('layers')}${t('pnl')}</div>
 <div class="seg">${[['g','pgl'],['l','plt']].map(([k,l])=>`<button class="${(localStorage.pn=='l'?'l':'g')==k?'on':''}" data-a="pn" data-v="${k}">${t(l)}</button>`).join('')}</div>
 <label class="chk"><input type="checkbox" id="sFx"${localStorage.fx=='0'?'':' checked'}>${ic('sun')}${t('fx')}</label>
 <label class="chk"><input type="checkbox" id="sOn"${r.on?' checked':''}>${ic('bell')}${t('remind')}</label>
 <label>${t('before')}<input type="number" id="sMin" min="0" max="1440" value="${r.min}"></label>
 <button class="btn" data-a="ntest">${ic('bell')}<span>${t('test')}</span></button><p class="mut sm" style="margin:0">${t('nnote')}</p>
 <div class="sh">${ic('dl')}${t('bkt')}</div>
 <div class="two"><button class="btn" data-a="bk">${ic('dl')}<span>${t('bk')}</span></button><button class="btn" data-a="rs">${ic('upl')}<span>${t('rs')}</span></button></div>
 <div class="two"><button class="btn" data-a="chg">${ic('list')}<span>${t('upd')}</span></button><button class="btn" data-a="abt">${ic('info')}<span>${t('about')}</span></button></div>
 </div><div class="mf"><button class="on" data-a="sx">${ic('ok')}<span>${t('done')}</span></button></div></div>`;$('#sm').hidden=false}
function saveSet(){if(!$('#sOn'))return;const on=$('#sOn').checked;localStorage.rem=JSON.stringify({on,min:Math.min(1440,Math.max(0,+$('#sMin').value||0))});if(on)askPerm()}
document.addEventListener('input',e=>{if(e.target.id=='fsr'){localStorage.fs=e.target.value/100;applyLook();$('#fsv').textContent=e.target.value+'%'}});
document.addEventListener('change',e=>{if(e.target.id=='ffs'){localStorage.ff=e.target.value;applyLook()}if(e.target.id=='sFx'){localStorage.fx=e.target.checked?'1':'0';SKYK='';skyUpdate()}});
