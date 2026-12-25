// Đóng gói src/ thành một file index.html duy nhất (mở thẳng bằng trình duyệt là chơi).
import { build } from 'esbuild';
import { readFileSync as rd, writeFileSync } from 'node:fs';
const b64 = (f) => rd(f).toString('base64'), A = 'src/assets/';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', write: false, loader: { '.svg': 'dataurl' }, legalComments: 'none', logLevel: 'warning' });
const fonts = [['Regular', '400'], ['SemiBold', '600'], ['Bold', '700'], ['ExtraBold', '800']].map(([n, w]) => `@font-face{font-family:"Be Vietnam Pro";font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${b64(`${A}bvp-${n}.woff2`)}) format("woff2")}`).join('');
const icon = 'data:image/svg+xml;base64,' + b64(A + 'bot-non.svg'), put = (s, k, v) => s.split(k).join(v);
let h = rd('src/index.html', 'utf8'); h = put(h, '/*ICON*/', icon); h = put(h, '/*CSS*/', fonts + ['src/ui/style.css', 'src/app/app.css', 'src/rpg/rpg.css'].map((f) => rd(f, 'utf8')).join('')); h = put(h, '/*JS*/', r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'));
writeFileSync('index.html', h); console.log(`index.html: ${(h.length / 1048576).toFixed(2)} MB`);
