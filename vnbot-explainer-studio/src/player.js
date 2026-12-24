/* VNBot Video Studio: trình phát, tua, đổi khung và xuất video */
'use strict';
const EPS = [];
const episode = (def) => EPS.push(def);
let CUR = null;
const EP = () => CUR;
const $id = (i) => document.getElementById(i);
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

async function boot() {
  const q = new URLSearchParams(location.search), cv = $id('stage'), def = EPS[0];
  try { await Promise.all(FONTS.map(async ([w, d]) => { const f = new FontFace('Be Vietnam Pro', `url(data:font/woff2;base64,${d})`, { weight: String(w) }); document.fonts.add(await f.load()); })); } catch (e) { console.warn('Không nạp được font nhúng', e); }
  const need = new Set(Object.entries(BODY).map(([s, c]) => s + '|' + c)); (def.mascots || []).forEach(([s, c]) => need.add(s + '|' + c)); if (def.starColor) need.add(def.star + '|' + def.starColor);
  await Promise.all([...need].map((k) => loadMascot(...k.split('|'))));
  const probe = mkCanvas(8, 8).getContext('2d'); S.ctx = probe; const ep = (CUR = buildEpisode(def)); resolveCursor(ep);
  const st = { t: 0, play: false, fmt: q.get('fmt') === '9x16' ? 'p' : 'l', cc: q.get('cc') !== '0', snd: true, theme: q.get('theme') || ep.theme || 'dark', vo: null, exporting: null };
  let ctx; const size = () => { cv.width = st.fmt === 'p' ? 1080 : 1920; cv.height = st.fmt === 'p' ? 1920 : 1080; ctx = cv.getContext('2d', { alpha: false }); ctx.imageSmoothingQuality = 'high'; document.body.dataset.fmt = st.fmt; fit(); };
  const draw = () => renderFrame(ctx, ep, st.t, st);
  const fit = () => { const b = $id('view').getBoundingClientRect(), k = Math.min(b.width / cv.width, b.height / cv.height); cv.style.width = Math.floor(cv.width * k) + 'px'; cv.style.height = Math.floor(cv.height * k) + 'px'; };
  // cổng cho công cụ render và kiểm thử
  window.STUDIO = { ep, st, S, fps: 60, frames: Math.round(ep.dur * 60), frame(i, fmt = 'l', theme) { if (st.fmt !== fmt) { st.fmt = fmt; size(); } if (theme) st.theme = theme; st.t = i / 60; draw(); }, audio: async (o) => toWav(await renderAudio(ep, o)), canvas: cv };
  size(); st.t = Math.min(Number(q.get('t')) || 0, ep.dur); draw(); if (q.has('render')) { document.documentElement.classList.add('render'); return; }

  // ----- âm thanh -----
  let ac = null, buf = null, gain = null, nodes = []; const bufP = renderAudio(ep).then((b) => (buf = b)).catch(() => null);
  const audioOn = () => { if (!ac) { ac = new AudioContext(); gain = ac.createGain(); gain.connect(ac.destination); } ac.resume(); };
  const stopSnd = () => { nodes.forEach((n) => { try { n.stop(); } catch { /* đã dừng */ } }); nodes = []; };
  const startSnd = (dest) => { stopSnd(); if (!ac) return; [buf && [buf, st.vo ? 0.55 : 1], st.vo && [st.vo, 1]].filter(Boolean).forEach(([b, v]) => { if (st.t >= b.duration) return; const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = v; s.buffer = b; s.connect(g); g.connect(gain); if (dest) g.connect(dest); s.start(0, st.t); nodes.push(s); }); gain.gain.value = st.snd ? 1 : 0; };

  // ----- nhịp phát -----
  let base = 0, from = 0; const now = () => performance.now() / 1000;
  const loop = () => { if (!st.play) return; st.t = from + (now() - base); if (st.t >= ep.dur) { st.t = ep.dur; setPlay(false); if (st.exporting) st.exporting.finish(); else parent.postMessage({ vnbot: 'ended', no: ep.no }, '*'); } draw(); ui(); if (st.play) requestAnimationFrame(loop); };
  async function setPlay(v) { if (v === st.play) return; if (v) { audioOn(); if (!buf) await Promise.race([bufP, new Promise((r) => setTimeout(r, 2500))]); if (st.t >= ep.dur - 0.05) st.t = 0; from = st.t; base = now(); st.play = true; startSnd(st.exporting && st.exporting.dest); requestAnimationFrame(loop); } else { st.play = false; stopSnd(); } ui(); }
  const seek = (t) => { st.t = clamp(t, 0, ep.dur); from = st.t; base = now(); if (st.play) startSnd(); draw(); ui(); };

  // ----- bảng điều khiển -----
  const bar = $id('bar'), fill = $id('fill'), knob = $id('knob');
  function ui() { const k = (st.t / ep.dur) * 100; fill.style.width = k + '%'; knob.style.left = k + '%'; $id('time').textContent = `${mmss(st.t)} / ${mmss(ep.dur)}`; $id('play').dataset.on = st.play; $id('play').setAttribute('aria-label', st.play ? 'Tạm dừng' : 'Phát'); bar.setAttribute('aria-valuenow', st.t.toFixed(1)); bar.setAttribute('aria-valuetext', mmss(st.t)); if (parent !== window) parent.postMessage({ vnbot: 'time', no: ep.no, t: st.t }, '*'); }
  for (const s of ep.scenes.filter((s) => s.label)) { const m = document.createElement('i'); m.style.left = (s.t0 / ep.dur) * 100 + '%'; m.title = s.label; bar.appendChild(m); }
  const posT = (e) => { const r = bar.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width) * ep.dur; }; const tip = $id('tip');
  bar.onpointerdown = (e) => { if (st.exporting) return; bar.setPointerCapture(e.pointerId); seek(posT(e)); bar.onpointermove = (v) => { hover(v); if (v.buttons) seek(posT(v)); }; };
  const hover = (e) => { const t = posT(e), s = ep.scenes.filter((s) => s.label && s.t0 <= t).at(-1); tip.hidden = false; tip.textContent = mmss(t) + (s ? ' · ' + s.label : ''); tip.style.left = (t / ep.dur) * 100 + '%'; }; bar.onpointermove = hover; bar.onpointerleave = () => (tip.hidden = true); bar.setAttribute('aria-valuemax', ep.dur);
  const seg = (name, val) => document.querySelectorAll(`[data-${name}]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset[name] === val));
  const setFmt = (f) => { if (st.exporting) return; st.fmt = f; size(); draw(); seg('fmtb', f); }, setCc = (v) => { st.cc = v; $id('cc').setAttribute('aria-pressed', v); draw(); }, setSnd = (v) => { st.snd = v; if (gain) gain.gain.value = v ? 1 : 0; $id('snd').setAttribute('aria-pressed', v); }, setTheme = (v) => { st.theme = v; $id('theme').setAttribute('aria-pressed', v === 'light'); draw(); };
  document.querySelectorAll('[data-fmtb]').forEach((b) => (b.onclick = () => setFmt(b.dataset.fmtb))); $id('play').onclick = () => !st.exporting && setPlay(!st.play); cv.onclick = $id('play').onclick; $id('replay').onclick = () => { if (st.exporting) return; seek(0); setPlay(true); }; $id('cc').onclick = () => setCc(!st.cc); $id('snd').onclick = () => setSnd(!st.snd); $id('theme').onclick = () => setTheme(st.theme === 'light' ? 'dark' : 'light');
  $id('full').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : $id('app').requestFullscreen && $id('app').requestFullscreen());
  $id('vo').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; audioOn(); try { st.vo = await ac.decodeAudioData(await f.arrayBuffer()); say(`Đã nạp lời thu: ${f.name} (${mmss(st.vo.duration)}). Bấm phát để nghe khớp hình.`); } catch { say('Không đọc được file âm thanh này. Hãy thử MP3, WAV hoặc M4A.'); } };
  addEventListener('resize', () => { fit(); }); addEventListener('keydown', (e) => { if (e.target.matches('input,button') && e.key === ' ') return; const m = { ' ': () => $id('play').click(), k: () => $id('play').click(), ArrowLeft: () => seek(st.t - 1), ArrowRight: () => seek(st.t + 1), ',': () => seek(st.t - 1 / 60), '.': () => seek(st.t + 1 / 60), Home: () => seek(0), c: () => setCc(!st.cc), m: () => setSnd(!st.snd), v: () => setFmt(st.fmt === 'p' ? 'l' : 'p'), t: () => $id('theme').click(), f: () => $id('full').click(), r: () => $id('replay').click() }[e.key]; if (m && !st.exporting) { e.preventDefault(); m(); } });
  const say = (s) => { $id('msg').textContent = s; $id('msg').classList.add('on'); fit(); };

  // ----- xuất video sạch: chỉ quay canvas, không dính nút điều khiển -----
  const MIME = ['video/mp4;codecs=avc1.640033,mp4a.40.2', 'video/mp4;codecs=avc1.4d0028,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  $id('export').onclick = async () => {
    if (st.exporting) { st.exporting.cancel = true; st.exporting.finish(); return; }
    if (!window.MediaRecorder || !cv.captureStream) return say('Trình duyệt này chưa hỗ trợ quay video. Hãy dùng Chrome hoặc Edge, hoặc lấy file MP4 trong thư mục exports.');
    const mime = MIME.find((m) => MediaRecorder.isTypeSupported(m)); if (!mime) return say('Trình duyệt không có bộ mã hóa phù hợp.');
    await setPlay(false); audioOn(); if (!buf) await bufP; const dest = ac.createMediaStreamDestination(), stream = cv.captureStream(60); dest.stream.getAudioTracks().forEach((a) => stream.addTrack(a));
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 16e6, audioBitsPerSecond: 192e3 }), parts = []; rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
    const x = (st.exporting = { dest, cancel: false, finish() { if (x.done) return; x.done = true; setTimeout(() => rec.state !== 'inactive' && rec.stop(), x.cancel ? 0 : 250); } });
    rec.onstop = () => { const c = x.cancel; st.exporting = null; setPlay(false); document.body.classList.remove('rec'); $id('export').textContent = 'Export Clean Video'; stream.getTracks().forEach((k) => k.stop()); if (c) return say('Đã hủy xuất video.'); const ext = mime.includes('mp4') ? 'mp4' : 'webm', b = new Blob(parts, { type: mime.split(';')[0] }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `vnbot-tap-${String(ep.no).padStart(2, '0')}-${st.fmt === 'p' ? '9x16' : '16x9'}.${ext}`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); say(`Xong: ${a.download} (${(b.size / 1e6).toFixed(1)} MB).`); };
    document.body.classList.add('rec'); $id('export').textContent = 'Hủy xuất'; say(`Đang quay ${mmss(ep.dur)} theo thời gian thực. Giữ tab này mở và hiện trên màn hình.`); st.t = 0; draw(); rec.start(500); setPlay(true);
  };
  addEventListener('message', (e) => { const d = e.data || {}; if (d.vnbotCmd === 'play') setPlay(true); if (d.vnbotCmd === 'pause') setPlay(false); if (d.vnbotCmd === 'fmt') setFmt(d.v); if (d.vnbotCmd === 'seek') seek(d.v); if (d.vnbotCmd === 'cc') setCc(d.v); if (d.vnbotCmd === 'theme') setTheme(d.v); });
  if (q.has('embed')) document.documentElement.classList.add('embed'); seg('fmtb', st.fmt); setCc(st.cc); setTheme(st.theme); ui(); parent.postMessage({ vnbot: 'ready', no: ep.no, dur: ep.dur }, '*'); if (q.has('autoplay')) setPlay(true);
}
