#!/usr/bin/env node
/* Ghép src/ thành index.html (không cần thư viện).
 *   node build.js           tạo index.html
 *   node build.js --check   chỉ kiểm tra index.html có khớp src/ không (thoát mã 1 nếu lệch)
 * Thứ tự ghép: các file trong src/css và src/js, theo tên file (00-, 10-, 20-...). */
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, 'src');
const join = dir => fs.readdirSync(path.join(SRC, dir)).filter(f => /\.(css|js)$/.test(f)).sort()
  .map(f => fs.readFileSync(path.join(SRC, dir, f), 'utf8').replace(/\n$/, '')).join('\n');
const out = fs.readFileSync(path.join(SRC, 'index.template.html'), 'utf8')
  .replace('@@CSS@@', () => join('css')).replace('@@JS@@', () => join('js'));
const target = path.join(__dirname, 'index.html');
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
  if (cur !== out) { console.error('index.html KHÔNG khớp src/. Chạy: node build.js'); process.exit(1); }
  console.log('index.html khớp src/'); process.exit(0);
}
fs.writeFileSync(target, out);
console.log('Đã tạo index.html (' + Math.round(out.length / 1024) + ' KB) từ src/');
