#!/usr/bin/env node
/* Tạo lại CODEMAP.md: danh sách module và hàm/hằng cấp cao nhất kèm số dòng.
 * Mô tả từng module nằm trong src/modules.json (sửa file đó khi thêm hoặc đổi tên module). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src');
const meta = JSON.parse(fs.readFileSync(path.join(SRC, 'modules.json'), 'utf8'));
let out = '# CODEMAP: tìm gì ở đâu\n\n> Tạo tự động bằng `node tools/codemap.js`. **Đọc file này thay vì mở `index.html`** (index.html là bản ghép, không sửa trực tiếp).\n> Quy trình sửa: sửa file trong `src/`, chạy `node build.js`, chạy `node tests/run.js`.\n\n';
out += '## Việc thường gặp\n\n| Muốn làm | Sửa ở đâu |\n|---|---|\n' + meta.recipes.map(r => `| ${r[0]} | ${r[1]} |`).join('\n') + '\n\n';
for (const kind of ['js', 'css']) {
  out += `## ${kind.toUpperCase()} (theo thứ tự ghép)\n\n`;
  for (const f of fs.readdirSync(path.join(SRC, kind)).sort()) {
    const text = fs.readFileSync(path.join(SRC, kind, f), 'utf8'), lines = text.split('\n');
    out += `### src/${kind}/${f} (${lines.length - 1} dòng, ${(text.length / 1024).toFixed(1)} KB)\n${meta.files[f] || ''}\n\n`;
    if (kind === 'js') {
      const names = [];
      lines.forEach((l, i) => { const m = l.match(/^(?:async )?function (\w+)|^(?:const|let) (\w+)|^\/\/#(\w+)$/); if (m) names.push((m[3] ? '#' + m[3] : m[1] || m[2]) + ':' + (i + 1)) });
      out += names.length ? 'Hàm/hằng (tên:dòng): ' + names.map(n => '`' + n + '`').join(', ') + '\n\n' : '';
    }
  }
}
fs.writeFileSync(path.join(ROOT, 'CODEMAP.md'), out);
console.log('Đã tạo CODEMAP.md (' + Math.round(out.length / 1024) + ' KB)');
