#!/usr/bin/env node
/* Kiểm tra tự động toàn bộ app, không cần trình duyệt.
 *   node tests/run.js            chỉ in dòng LỖI và tổng kết (tiết kiệm đầu ra)
 *   node tests/run.js --verbose  in cả dòng đạt
 * Cách chạy: nạp script trong index.html vào máy ảo Node với DOM giả và ngày cố định (08/12/2026),
 * rồi gọi từng hàm/màn và kiểm tra kết quả. Không thay thế việc thử trên thiết bị thật. */
const vm = require('vm'), fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), VERBOSE = process.argv.includes('--verbose');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];

let oks = 0, fails = 0;
const ok = (n, c) => { if (c) { oks++; if (VERBOSE) console.log('OK  ', n) } else { fails++; console.log('LỖI', n) } };

// ---------- 0. index.html phải khớp với src/ ----------
const chk = cp.spawnSync('node', ['build.js', '--check'], { cwd: ROOT });
ok('index.html khớp src/ (nếu lệch: chạy node build.js)', chk.status === 0);

// ---------- DOM giả, ngày cố định: Thứ ba 08/12/2026 10:00 ----------
const FIXED = new Date(2026, 11, 8, 10, 0, 0);
class FDate extends Date { constructor(...a) { a.length ? super(...a) : super(FIXED.getTime()) } static now() { return FIXED.getTime() } }
const nf = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : nf(), apply: () => nf(), set: () => true });
const els = {};
const el = sel => els[sel] || (els[sel] = new Proxy({
  hidden: false, innerHTML: '', textContent: '', value: '', checked: false, dataset: {}, style: { setProperty() {} }, children: [], scrollLeft: 0, clientWidth: 300,
  classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, querySelector: () => el('q' + sel), querySelectorAll: () => [],
  appendChild() {}, insertAdjacentHTML() {}, addEventListener() {}, closest: () => null, getContext: () => nf(), toBlob() {}, scrollBy() {}, remove() {}, click() {}, focus() {}, play: () => Promise.resolve()
}, { get: (t, k) => k in t ? t[k] : k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : nf(), set: (t, k, v) => (t[k] = v, true) }));
const store = {};
const ls = new Proxy(store, { get: (t, k) => k == 'getItem' ? (x => t[x] ?? null) : k == 'setItem' ? ((x, v) => t[x] = String(v)) : k == 'removeItem' ? (x => delete t[x]) : t[k], set: (t, k, v) => (t[k] = String(v), true), has: (t, k) => k in t });
const LI = {}, add = (t, f) => (LI[t] = LI[t] || []).push(f);
const doc = { querySelector: el, querySelectorAll: () => [], createElement: () => el('new' + Math.random()), addEventListener: add, documentElement: el('html'), body: el('body'), hidden: false };
const ctx = { console, document: doc, localStorage: ls, location: { protocol: 'file:', search: '' }, history: { pushState() {}, go() {}, back() {} },
  indexedDB: { open: () => ({}) }, MutationObserver: class { observe() {} }, navigator: {}, setInterval: () => 0, setTimeout: () => 0, clearTimeout() {}, clearInterval() {},
  requestAnimationFrame() {}, fetch: () => Promise.reject(new Error('offline')), URL, Blob, File: class {}, TextEncoder, TextDecoder, Image: class {}, FileReader: class {},
  URLSearchParams, addEventListener: add, confirm: () => true, Promise, Date: FDate };
ctx.window = ctx; vm.createContext(ctx);
const run = (code, n) => { try { return vm.runInContext(code, ctx) } catch (e) { ok((n || code.slice(0, 60)) + ' => ' + e.message.split('\n')[0], false) } };
const get = x => vm.runInContext(x, ctx);
try { vm.runInContext(js, ctx); ok('tải script không lỗi', true) } catch (e) { console.log('LỖI tải script =>', e.stack.split('\n').slice(0, 3).join(' | ')); process.exit(1) }

// ---------- 1. lịch âm ----------
for (const [d, m, y, e] of [[8, 12, 2026, '30/10'], [17, 2, 2026, '1/1'], [10, 2, 2024, '1/1'], [29, 1, 2025, '1/1'], [25, 9, 2023, '11/8']]) { const r = get(`solar2lunar(${d},${m},${y},7)`); ok(`âm lịch ${d}/${m}/${y} = ${e}`, r[0] + '/' + r[1] == e) }
ok('Tết 2026 là ngày nghỉ; có Giỗ Tổ trong lễ năm', get('hols(17,2,2026)').some(h => h[2]) && get('yearHols(2026)').some(x => /Giỗ Tổ/.test(x[2][0])));

// ---------- 2. lịch/nhật ký: hiển thị theo khoảng áp dụng và lặp ----------
const O = (o, k) => get(`occ(${JSON.stringify({ type: 'lich', date: '2026-12-10', rep: 'none', from: '', to: '', ...o })},'${k}')`);
ok('không lặp: đúng ngày', O({}, '2026-12-10') && !O({}, '2026-12-11'));
ok('khoảng áp dụng ngoài ngày: ẩn', !O({ from: '2026-12-11' }, '2026-12-10') && !O({ to: '2026-12-09' }, '2026-12-10') && O({ from: '2026-12-01', to: '2026-12-31' }, '2026-12-10'));
ok('lặp ngày: chỉ "từ" không giới hạn sau; chỉ "đến" dừng đúng ngày', O({ rep: 'day', from: '2026-12-12' }, '2030-01-01') && !O({ rep: 'day', from: '2026-12-12' }, '2026-12-11') && O({ rep: 'day', to: '2026-12-20' }, '2026-12-20') && !O({ rep: 'day', to: '2026-12-20' }, '2026-12-21'));
ok('lặp tuần/tháng/năm', O({ rep: 'week' }, '2026-12-17') && !O({ rep: 'week' }, '2026-12-18') && O({ rep: 'month' }, '2027-01-10') && O({ rep: 'year' }, '2030-12-10'));
ok('nhật ký bỏ qua from/to', get(`occ({type:'nk',date:'2026-12-10',from:'2027-01-01'},'2026-12-10')`));

// ---------- 3. nhập bằng giọng nói (hôm nay = 08/12/2026, thứ ba) ----------
const V = [['ngày mai 8 giờ họp', 'lich', '2026-12-09', '08:00', 'Họp'], ['thứ hai tuần trước chạy bộ', 'nk', '2026-11-30', undefined, 'Chạy bộ'], ['hôm qua đi chợ lúc 5 giờ chiều', 'nk', '2026-12-07', '17:00', 'Đi chợ'],
  ['chiều mai tám giờ rưỡi họp', 'lich', '2026-12-09', '20:30', 'Họp'], ['mỗi thứ hai 8 giờ lên Hà Nội', 'lich', '2026-12-14', '08:00', 'Lên Hà Nội', 'week'], ['hàng ngày 17h chạy thể dục', 'lich', undefined, '17:00', 'Chạy thể dục', 'day'],
  ['ngày 25 tháng 12 đi chơi', 'lich', '2026-12-25', undefined, 'Đi chơi'], ['3 ngày nữa nộp báo cáo', 'lich', '2026-12-11', undefined, 'Nộp báo cáo'], ['hai mươi ba giờ ba mươi phút đi ngủ', 'lich', undefined, '23:30', 'Đi ngủ'],
  ['ngày mười lăm họp lúc chín giờ', 'lich', '2026-12-15', '09:00', 'Họp'], ['thứ ba tuần sau khám bệnh', 'lich', '2026-12-15', undefined, 'Khám bệnh'], ['tối nay 7 giờ xem phim', 'lich', '2026-12-08', '19:00', 'Xem phim'],
  ['hôm kìa thứ sáu về quê 6:30', 'nk', '2026-12-04', '06:30', 'Về quê'], ['tomorrow 3 pm dentist', 'lich', '2026-12-09', '15:00', 'Dentist'], ['ngày mai họp lúc 12 giờ trưa nhé', 'lich', '2026-12-09', '12:00', 'Họp']];
for (const [i, ty, d, t, x, r] of V) { const o = get(`parseVoice(${JSON.stringify(i)},'${ty}')`); ok(`giọng nói: "${i}"`, o.date == d && o.time == t && o.text == x && o.rep == r) }

// ---------- 4. mã QR: tạo, đọc lại, dữ liệu chia sẻ; sao lưu: lọc dữ liệu lạ ----------
const rt = e => get(`(()=>{const e=${JSON.stringify(e)},q=qrMake(payload(e));if(!q)return null;const sc=5,W=(q.n+8)*sc,d=new Uint8ClampedArray(W*W*4).fill(255);
 for(let y=0;y<q.n;y++)for(let x=0;x<q.n;x++)if(q.m[y][x])for(let a=0;a<sc;a++)for(let b=0;b<sc;b++){const i=(((y+4)*sc+a)*W+(x+4)*sc+b)*4;d[i]=d[i+1]=d[i+2]=0}
 return parsePayload(qrDecode({width:W,height:W,data:d}))})()`);
let p = rt({ type: 'lich', text: 'Họp nhóm Đà Nẵng ☀', date: '2026-12-09', time: '08:00', rep: 'week', from: '2026-12-09', to: '2027-03-01', alarm: true });
ok('QR vòng tròn: lịch lặp có khoảng áp dụng + báo thức', p && p.text === 'Họp nhóm Đà Nẵng ☀' && p.rep === 'week' && p.to === '2027-03-01' && p.alarm);
p = rt({ type: 'nk', text: 'x'.repeat(300), date: '2026-12-05', time: '' });
ok('QR vòng tròn: nội dung dài 300 ký tự', p && p.text.length === 300 && p.type === 'nk');
ok('payload lạ bị từ chối', get(`parsePayload('hello')===null&&parsePayload('TTL1{x')===null&&parsePayload('TTL1{"t":"lich"}')===null`));
const C = (o) => get(`cleanEv(${JSON.stringify({ id: 'a1', type: 'lich', text: 'x', date: '2026-12-10', rep: 'none', ...o })})`);
ok('sao lưu: id có ký tự lạ bị loại (chống chèn HTML)', C({ id: 'a"><img' }) === null && C({}) !== null);
ok('sao lưu: ngày/loại sai bị loại; giờ sai => rỗng; nhật ký bỏ lặp', C({ date: '9/12' }) === null && C({ type: 'x' }) === null && C({ time: '8h', alarm: true }).alarm === false && C({ type: 'nk', rep: 'week' }).rep === 'none');
ok('sao lưu: ảnh phải là data:image/', C({ imgs: ['data:image/png;base64,A', 'http://x/y.jpg'] }).imgs.length === 1);

// ---------- Back và popup (mô phỏng lịch sử trình duyệt) ----------
const H = { stack: [null], pos: 0, exited: false, get state() { return this.stack[this.pos] },
  pushState(s) { this.stack = this.stack.slice(0, this.pos + 1); this.stack.push(s); this.pos++ },
  go(n) { const np = this.pos + n; if (np < 0) { this.exited = true; return } this.pos = np; (LI.popstate || []).forEach(f => f()) }, back() { this.go(-1) } };
ctx.history = H;
const reset = () => { H.stack = [null]; H.pos = 0; H.exited = false; run('LST.length=0') };
const open = id => run(`lyPush(lyApply('${id}',false))`), shut = id => run(`lyApply('${id}',true)`), press = () => H.go(-1);
reset(); press(); ok('Back ở màn chính (chưa mở gì): thoát app', H.exited);
reset(); open('lm'); open('fm'); ok('2 popup: độ sâu lịch sử = 2', H.pos === 2 && get('LST.length') === 2);
press(); ok('Back đóng popup trên cùng, còn lại popup dưới', get('LST.join()') === 'lm' && !H.exited);
press(); ok('Back đóng popup còn lại, vẫn ở trong app', get('LST.length') === 0 && !H.exited);
press(); ok('Back ở màn chính: thoát app chỉ với một lần vuốt', H.exited);
reset(); open('lm'); shut('lm'); press(); ok('đóng popup bằng nút X rồi vuốt Back ở màn chính: thoát ngay, không bị kẹt', H.exited);
reset(); open('lm'); shut('lm'); open('fm'); press(); ok('đóng bằng mã, mở popup khác: Back đóng popup đó', get('LST.length') === 0 && !H.exited);
press(); ok('Back tiếp theo: thoát app', H.exited);
reset(); for (let i = 0; i < 6; i++) { open('lm'); shut('lm') } press(); ok('mở/đóng popup nhiều lần rồi Back ở màn chính: vẫn thoát bằng một lần vuốt', H.exited);
reset(); H.stack = [null, { u: 1 }, { u: 2 }, { u: 3 }]; H.pos = 3; press(); ok('mở lại app ở mục lịch sử cũ còn sót: một lần Back vẫn thoát', H.exited);
reset(); open('lm'); open('fm'); open('iv'); press(); press(); press(); ok('3 popup chồng nhau: 3 lần Back đóng hết, vẫn trong app', get('LST.length') === 0 && !H.exited);
press(); ok('...lần thứ 4 thoát app', H.exited);
reset(); run(`LST.length=0;lyApply('lm',false);lyApply('fm',false);lyZ()`);
ok('popup mở sau nằm trên popup mở trước', +els['#'+'fm'.replace(/'/g,'')].style.zIndex > +els['#'+'lm'.replace(/'/g,'')].style.zIndex);
run(`lyApply('fm',true);lyZ()`);
ok('đóng popup trên cùng: lớp dưới giữ nguyên, lớp đã đóng bỏ z-index riêng', els['#'+'fm'.replace(/'/g,'')].style.zIndex === '' && +els['#'+'lm'.replace(/'/g,'')].style.zIndex === 10);
reset();

// ---------- 6. nền động ----------
for (const [c, d, e] of [[0, 1, 'clear-day'], [0, 0, 'clear-night'], [3, 1, 'cloud-day'], [45, 0, 'fog-night'], [61, 1, 'rain-day'], [75, 0, 'snow-night'], [85, 1, 'snow-day'], [96, 1, 'storm'], [null, 0, 'clear-night']]) ok(`nền: mã ${c} ${d ? 'ngày' : 'đêm'} → ${e}`, get(`skyKind(${c},${d})`) === e);
ok('mọi kiểu nền tạo được hiệu ứng, không NaN', get('Object.keys(SKYS).every(k=>{const h=skyFx(k);return h.length>50&&!/NaN|undefined/.test(h)})'));

// ---------- 7. thời tiết với dữ liệu giả ----------
run(`{const off=25200,n0=new Date(Date.now()+off*1000),d0=new Date(Date.UTC(n0.getUTCFullYear(),n0.getUTCMonth(),n0.getUTCDate())),H=[],T=[];
for(let i=0;i<240;i++){const d=new Date(d0.getTime()+i*36e5);H.push(d.toISOString().slice(0,13)+':00');T.push(20+i%5)}
const D=[];for(let i=0;i<10;i++)D.push(new Date(d0.getTime()+i*864e5).toISOString().slice(0,10));
const fc={utc_offset_seconds:off,current:{temperature_2m:24.3,relative_humidity_2m:90,apparent_temperature:27,is_day:1,precipitation:0,weather_code:3,cloud_cover:10,wind_speed_10m:5},
hourly:{time:H,temperature_2m:T,relative_humidity_2m:T,precipitation_probability:T.map(x=>x*3),wind_speed_10m:T},
daily:{time:D,weather_code:D.map((_,i)=>[0,3,61,95,71,45,2,1,80,3][i]),temperature_2m_max:D.map(_=>30),temperature_2m_min:D.map(_=>20),precipitation_probability_max:D.map(_=>10),wind_speed_10m_max:D.map(_=>9),sunrise:D.map(x=>x+'T06:21'),sunset:D.map(x=>x+'T17:15')}};
WS.gps={id:'gps',name:'X',full:'X, Hà Nội, Việt Nam',lat:21,lon:105};WS.sel='gps';WS.city=[{id:'c1',name:'<img src=x onerror=alert(1)>',full:'<b>x</b>',lat:51.5,lon:-0.12}];
WS.data[wkey(WS.gps)]={t:Date.now(),fc,aq:{current:{us_aqi:134},hourly:{time:H.slice(0,168),us_aqi:T.slice(0,168)}}}}`, 'nạp dữ liệu thời tiết giả');
const cnt = (x, r) => (x.match(r) || []).length;
const hero = get('wHero()'), full = get('wHtml(1)');
ok('hero: nhiệt độ, cao/thấp, 7 ô thông số, AQI, mặt trời', hero.includes('24<small>°C</small>') && hero.includes('↑30°') && cnt(hero, /class="hc/g) === 7 && hero.includes('134 –') && hero.includes('06:21'));
ok('màn thời tiết chi tiết: 10 thẻ ngày, đồ thị 10 ngày, đồ thị giờ', cnt(full, /class="dc/g) === 10 && full.includes('<rect') && full.includes('data-a="wtab"'));
ok('tên thành phố được thoát HTML (chống chèn mã)', !hero.includes('<img src=x') && hero.includes('&lt;img'));
ok('thời tiết không có undefined/NaN', !/undefined|NaN/.test(hero + full));
run("WS.tab='r';WS.day=3"); ok('chọn ngày + tab mưa: đổi tiêu đề và dùng đường %', !get('wHtml(1)').includes('(từ ') && get('wHtml(1)').includes('%</text>'));
run("WS.tab='t';WS.day=0");

// ---------- 8. các màn hình (gọi từng hàm, bắt lỗi chạy) ----------
const EVS = `EV=[{id:'a1',type:'lich',text:'Họp <b>x</b> "y"',date:'2026-12-08',time:'08:00',rep:'week',from:'',to:'',alarm:true,imgs:['data:image/png;base64,AA']},{id:'n1',type:'nk',text:'Đi chợ',date:'2026-12-07',time:'',rep:'none',imgs:[]}]`;
for (const c of [EVS, 'renderHome()', "tab='yest';renderAg();tab='tom';renderAg();tab='week';renderAg();tab='today';renderAg()", "setLang('en');renderHome();setLang('vi')",
  "openModal(today(),'lunar');renderModal()", "shift(1);shift(-2);view='year';renderDet();view='day';renderDet()", "openModal(today(),'diary');sel={d:8,m:12,y:2026};renderDet()",
  'openList();renderList()', "AL.type='nk';renderList()", 'openSet()', "openInfo('chg')", "openInfo('abt')", 'applyLook()',
  "openForm(null,'2026-12-08')", "setType('nk')", 'renderForm()', 'openForm(EV[0])', 'read()', 'openIV(0)', 'exportBk()', 'openQR(F)', 'tick()', 'ring(EV[0]);stopAlarm()',
  'openCity()', "closeLayer('wv');closeLayer('modal');closeLayer('iv')",
  "act('tab','week',{dataset:{}});act('wtab','r',{dataset:{}});act('wday','2',{dataset:{}});act('unit','F',{dataset:{}});act('unit','C',{dataset:{}});act('pn','l',{dataset:{}});act('pn','g',{dataset:{}})",
  "act('wopen',null,{dataset:{}});act('wback',null,{dataset:{}});act('lang','en',{dataset:{}});act('lang','vi',{dataset:{}});act('fsr',null,{dataset:{}})",
  "localStorage.fx='0';SKYK='';skyUpdate();localStorage.pn='l';applyLook();renderHome();renderW();localStorage.pn='g';applyLook()"]) run(c);
const row = get('rowH(EV[0])') + get('rowH(EV[1])');
ok('dòng lịch/nhật ký: lớp kl/kn, chống chèn HTML', row.includes('ev kl') && row.includes('ev kn') && !row.includes('<b>x</b>') && row.includes('&lt;b&gt;'));
ok('cài đặt có đủ mục', ['data-a="lang"', 'id="fsr"', 'id="ffs"', 'data-a="unit"', 'data-a="pn"', 'id="sFx"', 'id="sOn"', 'data-a="bk"', 'data-a="rs"'].every(k => els['#sm'].innerHTML.includes(k)));
for (const f of LI.visibilitychange || []) { try { f() } catch (e) { ok('visibilitychange: ' + e.message, false) } }
ok('có xử lý ẩn/hiện trang (chống treo)', ['visibilitychange', 'pageshow', 'resume'].every(k => LI[k] && LI[k].length));

// ---------- 9. tệp đóng gói ----------
const mf = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const png = f => { const b = fs.readFileSync(path.join(ROOT, f)); return b.slice(0, 8).toString('hex') === '89504e470d0a1a0a' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null };
ok('manifest hợp lệ; mọi icon là PNG vuông đúng kích thước; có icon >= 512', mf.name && mf.display === 'standalone' && mf.icons.every(i => { const d = png(i.src); return d && i.sizes === d[0] + 'x' + d[1] && d[0] === d[1] }) && mf.icons.some(i => png(i.src)[0] >= 512));
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
ok('sw.js: precache đủ tệp tồn tại; chỉ xóa bộ nhớ cùng tiền tố', [...sw.matchAll(/'([^']+\.(?:html|json|png))'/g)].every(m => fs.existsSync(path.join(ROOT, m[1]))) && sw.includes("startsWith('tt-')"));
ok('không gọi thư viện/CDN ngoài (chạy offline)', !/<(?:script|link)[^>]+(?:src|href)="https?:/.test(html));

console.log(`\n${oks} đạt, ${fails} lỗi`); process.exit(fails ? 1 : 0);
