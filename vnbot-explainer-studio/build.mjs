// Gộp engine, font, linh vật và kịch bản thành các file tap-XX.html chạy độc lập.
// Dùng: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const R = path.dirname(fileURLToPath(import.meta.url)), rd = (f) => fs.readFileSync(path.join(R, 'src', f), 'utf8');
const W = [[400, 'Regular'], [600, 'SemiBold'], [700, 'Bold'], [800, 'ExtraBold']].map(([w, n]) => [w, fs.readFileSync(path.join(R, 'src/assets', `bvp-${n}.woff2`)).toString('base64')]);
const fonts = 'const FONTS=' + JSON.stringify(W) + ';\n', shared = [rd('assets.js'), rd('engine.js'), rd('ui.js'), rd('audio.js'), rd('player.js')].join('\n').replaceAll("'use strict';", '');
const css = W.filter(([w]) => w !== 800).map(([w, d]) => `@font-face{font-family:"Be Vietnam Pro";font-weight:${w};src:url(data:font/woff2;base64,${d})}`).join('\n');
const tpl = rd('template.html'), esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
for (const f of fs.readdirSync(path.join(R, 'src/episodes')).filter((f) => /^tap-\d\d\.js$/.test(f)).sort()) {
  const src = rd('episodes/' + f), title = src.match(/title: '([^']+)'/)[1].replace(/\*\*/g, ''), no = f.slice(4, 6);
  const fill = { TITLE: `Tập ${no}: ${esc(title)} | VNBot`, H1: `Tập ${no}: ${esc(title)}`, FONTCSS: '', CODE: (fonts + shared + '\n' + src).replaceAll('</script', '<\\/script') };
  fs.writeFileSync(path.join(R, f.replace('.js', '.html')), tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k]));
  console.log(f.replace('.js', '.html'), title);
}
// Trang Studio: cần src/data.json (mốc lời đọc), do tools/assets.mjs tạo ra.
const dj = path.join(R, 'src/data.json');
if (fs.existsSync(dj)) {
  const data = JSON.parse(fs.readFileSync(dj, 'utf8')).map((e) => ({ ...e, mp4: ['16x9', '9x16'].filter((f) => fs.existsSync(path.join(R, 'exports', `vnbot-tap-${String(e.no).padStart(2, '0')}-${f}.mp4`))) }));
  const fill = { FONTCSS: css, LOGO: rd('assets/vnbot-wordmark-v4-dark.svg').replace(/<\?xml[^>]*>/, '').trim(), DATA: JSON.stringify(data).replace(/</g, '\\u003c') };
  fs.writeFileSync(path.join(R, 'index.html'), rd('hub.html').replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k])); console.log('index.html VNBot Video Studio');
}
