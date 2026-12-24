/* VNBot Video Studio: nhạc nền ngũ cung và hiệu ứng, tổng hợp bằng Web Audio (không dùng mẫu có bản quyền) */
'use strict';
const SR = 48000;
function collectSfx(ep) {
  const L = [...ep.sfx]; const add = (t, k, v = 1) => { if (t !== undefined && t >= 0 && t < ep.dur) L.push({ t, k, v }); };
  for (const c of ep.cursor) if (!c.move) add(c.t, 'click');
  for (const s of ep.scenes) for (const o of s.src || []) {
    if (o.msgs) for (const m of o.msgs) add(m.t, m.me ? 'msg' : 'reply');
    for (const i of o.items || []) { if (i.t < o.t0) continue; if (i.k === 'me') add(i.t, 'pop'); else if (i.k === 'ext') add(i.t, 'msg'); else if (i.k === 'bot') add(i.t, 'reply', 0.7); else if (i.k === 'draft' || i.k === 'ask' || i.k === 'card') add(i.t, 'card'); else if (i.k === 'tools') i.list.forEach((q, j) => add(i.t + 0.25 + (j * i.dur) / i.list.length, 'tick', 1.6)); else if (i.k === 'sys' && i.c === 'ok') add(i.t, 'ok'); else if (i.k === 'file') i.files.forEach((f, j) => add(i.t + j * 0.18, 'pop')); }
    for (const q of o.type || []) for (let i = 0; i < q.s.length; i += 3) add(q.t + i / (q.cps || 34), 'tick');
    for (const m of [...(o.modals || []), ...(o.panels || [])]) { if (m.t0 > o.t0 + 0.05) add(m.t0, 'swish', 0.6); for (const r of m.rows) if (r.k === 'in' && r.t !== undefined) for (let i = 0; i < r.val.length; i += 3) add(r.t + i / (r.cps || 26), 'tick'); }
    if (o.swish !== false && o.t0 > 0.2) add(o.t0, 'swish');
  }
  return L.sort((a, b) => a.t - b.t);
}
async function renderAudio(ep, opt = {}) {
  const ac = new OfflineAudioContext(2, Math.ceil(ep.dur * SR), SR), out = ac.createGain(); out.gain.value = 1;
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 5; out.connect(comp).connect(ac.destination);
  const fx = ac.createGain(), mu = ac.createGain(); fx.gain.value = opt.fx ?? 0.5; mu.gain.value = opt.music ?? 0.3; fx.connect(out);
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3600; mu.connect(lp).connect(out);
  // tiếng vang nhẹ
  const ir = ac.createBuffer(2, SR * 1.6, SR); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (seeded(i + c * 9e5) * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
  const rv = ac.createConvolver(); rv.buffer = ir; const rg = ac.createGain(); rg.gain.value = 0.16; mu.connect(rv).connect(rg).connect(out);
  const nb = ac.createBuffer(1, SR, SR); { const d = nb.getChannelData(0); for (let i = 0; i < SR; i++) d[i] = seeded(i + 77) * 2 - 1; }
  const tone = (t, f0, f1, d, v, type = 'sine', to = fx, atk = 0.004) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + d * 0.5); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + atk); g.gain.exponentialRampToValueAtTime(0.0004, t + d); o.connect(g).connect(to); o.start(t); o.stop(t + d + 0.02); };
  const noise = (t, d, v, f0, f1, q = 0.8) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + d * 0.45); g.gain.exponentialRampToValueAtTime(0.0004, t + d); s.connect(b).connect(g).connect(fx); s.start(t, (t * 0.37) % 0.4, d + 0.02); };
  const KIT = {
    click: (t, v) => { noise(t, 0.035, 0.5 * v, 2600, 1500, 1.2); tone(t, 210, 120, 0.05, 0.25 * v); },
    tick: (t, v) => noise(t, 0.022, 0.09 * v, 3800, 3000, 2),
    pop: (t, v) => tone(t, 380, 760, 0.12, 0.34 * v), reply: (t, v) => { tone(t, 520, 700, 0.13, 0.26 * v); tone(t + 0.07, 780, 880, 0.16, 0.2 * v); },
    msg: (t, v) => { tone(t, 1046, 1046, 0.32, 0.26 * v, 'triangle'); tone(t + 0.1, 1568, 1568, 0.42, 0.22 * v, 'triangle'); tone(t, 160, 90, 0.12, 0.3 * v); },
    card: (t, v) => { noise(t, 0.2, 0.12 * v, 900, 2400); tone(t + 0.05, 440, 660, 0.2, 0.2 * v); }, swish: (t, v) => noise(Math.max(0, t - 0.05), 0.5, 0.2 * v, 320, 2100, 0.6),
    ok: (t, v) => [784, 988, 1318].forEach((f, i) => tone(t + i * 0.07, f, f, 0.55, 0.17 * v, 'triangle')), warn: (t, v) => { tone(t, 330, 311, 0.22, 0.3 * v, 'triangle'); tone(t + 0.17, 247, 233, 0.34, 0.3 * v, 'triangle'); },
    bump: (t, v) => { noise(Math.max(0, t - 0.02), 0.6, 0.34 * v, 220, 2800, 0.5); tone(t + 0.4, 130, 46, 0.55, 0.7 * v); }, count: (t, v) => tone(t, 1300, 1300, 0.035, 0.08 * v, 'square'),
  };
  for (const s of collectSfx(ep)) KIT[s.k](s.t, s.v ?? 1);
  if (mu.gain.value > 0) {
    const bpm = 88 + (ep.no % 4) * 4, b = 60 / bpm, root = [146.83, 130.81, 164.81, 146.83, 174.61, 130.81, 155.56, 146.83, 164.81, 130.81][ep.no - 1] || 146.83, semi = (n) => root * Math.pow(2, n / 12), SC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], CH = [[0, 7, 16], [-5, 7, 14], [-3, 4, 12], [5, 9, 12]];
    const fin = ep.dur - 0.6; mu.gain.setValueAtTime(0, 0); mu.gain.linearRampToValueAtTime(opt.music ?? 0.3, 1.2); mu.gain.setValueAtTime(opt.music ?? 0.3, fin - 1.6); mu.gain.linearRampToValueAtTime(0, ep.dur - 0.05); let idx = 4;
    for (let t = 0, bar = 0; t < fin; t += b * 4, bar++) {
      const ch = CH[bar % 4]; ch.forEach((n) => tone(t, semi(n), semi(n), b * 4.3, 0.1, 'sine', mu, b * 0.9)); tone(t, semi(ch[0] - 12), semi(ch[0] - 12), b * 1.7, 0.3, 'sine', mu, 0.02); tone(t + b * 2.5, semi(ch[0] - 12), semi(ch[0] - 12), b * 1.2, 0.2, 'sine', mu, 0.02);
      for (let i = 0; i < 8; i++) { const r = seeded(ep.no * 100 + (bar % 8) * 8 + i); if (r < 0.36 && i % 4) continue; idx = clamp(idx + Math.round((seeded(ep.no * 31 + (bar % 8) * 8 + i * 3) - 0.5) * 4), 0, 9); const f = semi(SC[idx] + 12), tt = t + i * b * 0.5; if (tt > fin) break; tone(tt, f * 1.006, f, 0.75, 0.13 * (i % 4 ? 0.75 : 1), 'triangle', mu); tone(tt, f * 2, f * 2, 0.28, 0.035, 'sine', mu); }
    }
  }
  return ac.startRendering();
}
function toWav(buf) {
  const n = buf.length, ch = buf.numberOfChannels, dv = new DataView(new ArrayBuffer(44 + n * ch * 2)), w = (o, s) => [...s].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); dv.setUint32(4, 36 + n * ch * 2, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, ch, true); dv.setUint32(24, buf.sampleRate, true); dv.setUint32(28, buf.sampleRate * ch * 2, true); dv.setUint16(32, ch * 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * ch * 2, true);
  const D = [...Array(ch)].map((_, c) => buf.getChannelData(c)); let o = 44; for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++, o += 2) dv.setInt16(o, clamp(D[c][i], -1, 1) * 32767, true); return dv.buffer;
}
