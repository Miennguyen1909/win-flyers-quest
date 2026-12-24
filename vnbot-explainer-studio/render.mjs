// Xuất MP4 bằng Chromium + FFmpeg. Từng khung được vẽ đúng thời điểm nên luôn đủ 60 khung/giây, không rớt hình.
// Dùng: node render.mjs                     → cả 10 tập, cả 2 khung
//       node render.mjs 03 05 --fmt=9x16    → chọn tập, chọn khung (16x9 hoặc 9x16)
//       thêm --cc=0 (bỏ phụ đề) --jobs=2 (số luồng) --crf=20 (chất lượng)
// Lời thu: đặt voiceover/tap-01.mp3 (hoặc .wav, .m4a) rồi chạy lại, nhạc nền tự giảm.
import fs from 'node:fs'; import path from 'node:path'; import { spawn, execFileSync } from 'node:child_process'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { createRequire } from 'node:module';
import cfg from './render.config.mjs';
let chromium; try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { console.error('Thiếu Playwright. Chạy: npm install && npx playwright install chromium'); process.exit(1); }
try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); } catch { console.error('Thiếu FFmpeg. Tải tại https://ffmpeg.org/download.html rồi chạy lại.'); process.exit(1); }
const R = path.dirname(fileURLToPath(import.meta.url)), arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || `=${d}`).split('=')[1];
const cc = arg('cc', '1') !== '0', jobs = Number(arg('jobs', cfg.jobs)), crf = arg('crf', cfg.crf), only = process.argv.slice(2).filter((a) => /^\d\d?$/.test(a)).map((a) => a.padStart(2, '0'));
const fmts = arg('fmt', cfg.formats.join(',')).split(','), eps = fs.readdirSync(R).map((f) => f.match(/^tap-(\d\d)\.html$/)?.[1]).filter((n) => n && (!only.length || only.includes(n))).sort(); fs.mkdirSync(path.join(R, 'exports'), { recursive: true });
const q = eps.flatMap((n) => fmts.map((f) => [n, f]));
async function one(n, f) {
  const t0 = Date.now(), br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), pg = await br.newPage(); const out = path.join(R, 'exports', `vnbot-tap-${n}-${f}${cc ? '' : '-khong-phu-de'}.mp4`), tmp = path.join(R, 'exports', '.tam', path.basename(out)), wav = tmp + '.wav'; fs.mkdirSync(path.dirname(tmp), { recursive: true });
  try {
    const errs = []; pg.on('pageerror', (e) => errs.push(e.message)); await pg.goto(pathToFileURL(path.join(R, `tap-${n}.html`)).href + `?render=1${cc ? '' : '&cc=0'}`); await pg.waitForFunction(() => window.STUDIO);
    const N = await pg.evaluate(() => STUDIO.frames), vo = ['mp3', 'wav', 'm4a'].map((e) => path.join(R, 'voiceover', `tap-${n}.${e}`)).find((p) => fs.existsSync(p));
    const b64 = await pg.evaluate(async () => { const u = new Uint8Array(await STUDIO.audio()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); }); fs.writeFileSync(wav, Buffer.from(b64, 'base64'));
    const mix = vo ? ['-i', vo, '-filter_complex', `[1:a]volume=${cfg.duck}[m];[2:a]aresample=48000,apad[v];[m][v]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]`, '-map', '0:v', '-map', '[a]'] : ['-af', 'loudnorm=I=-18:TP=-1.5:LRA=11,aresample=48000'];
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '60', '-c:v', 'mjpeg', '-i', '-', '-i', wav, ...mix, '-vf', 'scale=in_color_matrix=bt601:in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-c:v', 'libx264', '-preset', cfg.preset, '-crf', String(crf), '-r', '60', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-t', String(N / 60), '-movflags', '+faststart', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((ok, no) => ff.on('close', (c) => (c ? no(new Error('ffmpeg lỗi ' + c)) : ok()))); done.catch(() => {});
    const B = 12; for (let i = 0; i < N; i += B) { const L = await pg.evaluate(async ([a, z, p, k]) => { const o = []; for (let j = a; j < z; j++) { STUDIO.frame(j, p); o.push(STUDIO.canvas.toDataURL('image/jpeg', k).slice(23)); } return o; }, [i, Math.min(N, i + B), f === '9x16' ? 'p' : 'l', cfg.jpeg]); for (const s of L) if (!ff.stdin.write(Buffer.from(s, 'base64'))) await Promise.race([new Promise((r) => ff.stdin.once('drain', r)), done.catch(() => {})]); }
    ff.stdin.end(); await done; if (errs.length) throw new Error(errs[0]); fs.renameSync(tmp, out); console.log(`✓ tập ${n} ${f}: ${N} khung, ${(fs.statSync(out).size / 1e6).toFixed(1)} MB, ${((Date.now() - t0) / 1000).toFixed(0)} giây${vo ? ', có lời thu' : ''}`);
  } finally { fs.rmSync(wav, { force: true }); await br.close(); }
}
let bad = 0; await Promise.all(Array.from({ length: jobs }, async () => { while (q.length) { const [n, f] = q.shift(); try { await one(n, f); } catch (e) { bad++; console.error(`✗ tập ${n} ${f}: ${e.message}`); } } })); fs.rmSync(path.join(R, 'exports', '.tam'), { recursive: true, force: true }); process.exit(bad ? 1 : 0);
