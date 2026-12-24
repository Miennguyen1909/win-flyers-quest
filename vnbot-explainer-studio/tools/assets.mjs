// Tạo phụ đề, ảnh bìa, kịch bản lời đọc và dữ liệu cho trang Studio, rồi gộp lại. Dùng: node tools/assets.mjs
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = (f, s) => { fs.mkdirSync(path.dirname(path.join(R, f)), { recursive: true }); fs.writeFileSync(path.join(R, f), s); };
execFileSync('node', [path.join(R, 'build.mjs')]); const two = (n) => String(n).padStart(2, '0'), ts = (t, c) => { const m = Math.round(t * 1000); return `${two(Math.floor(m / 3600000))}:${two(Math.floor(m / 60000) % 60)}:${two(Math.floor(m / 1000) % 60)}${c}${String(m % 1000).padStart(3, '0')}`; };
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const D = await Promise.all(fs.readdirSync(R).filter((f) => /^tap-\d\d\.html$/.test(f)).sort().map(async (f) => {
  const pg = await br.newPage(); await pg.goto('file://' + path.join(R, f) + '?render=1&cc=0'); await pg.waitForFunction(() => window.STUDIO);
  const e = await pg.evaluate(() => { const e = STUDIO.ep, b = e.cues.find((c) => c.id === 'b'); STUDIO.frame(Math.round((b.t0 - 0.5) * 60), 'l'); const c = document.createElement('canvas'); c.width = 960; c.height = 540; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(STUDIO.canvas, 0, 0, 960, 540); return { no: e.no, title: e.title.replace(/\*\*/g, ''), sub: e.sub || '', dur: e.dur, cues: e.cues.map((c) => [c.t0, c.t1, c.text]), scenes: e.scenes.filter((s) => s.label).map((s) => [s.t0, s.label]), img: c.toDataURL('image/jpeg', 0.88) }; });
  const n = two(e.no); w(`posters/tap-${n}.jpg`, Buffer.from(e.img.split(',')[1], 'base64')); w(`subtitles/tap-${n}.srt`, e.cues.map(([a, b, s], i) => `${i + 1}\n${ts(a, ',')} --> ${ts(b, ',')}\n${s}\n`).join('\n')); w(`subtitles/tap-${n}.vtt`, 'WEBVTT\n\n' + e.cues.map(([a, b, s]) => `${ts(a, '.')} --> ${ts(b, '.')}\n${s}\n`).join('\n')); await pg.close(); return e;
})); await br.close();
w('src/data.json', JSON.stringify(D.map(({ no, title, sub, dur, cues }) => ({ no, title, sub, dur, cues: cues.map(([a, , s]) => [a, s]) })), null, 1) + '\n'); w('src/script.json', JSON.stringify(D.map(({ img, ...e }) => e), null, 1) + '\n');
const table = (e) => `| Bắt đầu | Kết thúc | Hình trên màn hình | Lời đọc |\n|---|---|---|---|\n` + e.cues.map(([a, b, s]) => `| ${a.toFixed(1)}s | ${b.toFixed(1)}s | ${(e.scenes.filter((x) => x[0] <= a + 0.8).at(-1) || ['', ''])[1]} | ${s} |`).join('\n');
const head = fs.readFileSync(path.join(R, 'src/voiceover-head.md'), 'utf8').trim(), body = D.map((e) => `## Tập ${two(e.no)}: ${e.title}\n\nDài ${e.dur} giây.\n\n${table(e)}\n\nBản đọc liền (dán vào công cụ giọng đọc):\n\n\`\`\`text\n${e.cues.map((c) => c[2]).join('\n')}\n\`\`\``).join('\n\n');
w('scripts-voiceover.md', head + '\n\n' + body + '\n');
// điền bảng tập và lời đọc vào README
const rm = path.join(R, 'README-STUDIO.md'), put = (s, k, v) => { const A = `<!-- ${k} -->`, B = `<!-- /${k} -->`; return s.includes(A) && s.includes(B) ? s.split(A)[0] + A + '\n' + v + '\n' + B + s.split(B)[1] : s; };
if (fs.existsSync(rm)) {
  let s = fs.readFileSync(rm, 'utf8');
  s = put(s, 'BANG', '| Tập | Tên | Dài | File |\n|---|---|---|---|\n' + D.map((e) => `| ${two(e.no)} | ${e.title} | ${String(e.dur).replace('.', ',')} giây | \`tap-${two(e.no)}.html\` |`).join('\n'));
  s = put(s, 'LOI-DOC', D.map((e) => `### Tập ${two(e.no)}: ${e.title}\n\n| Từ giây | Lời đọc |\n|---|---|\n${e.cues.map(([a, , t]) => `| ${a.toFixed(1)} | ${t} |`).join('\n')}`).join('\n\n'));
  fs.writeFileSync(rm, s);
}
execFileSync('node', [path.join(R, 'build.mjs')], { stdio: 'inherit' });
