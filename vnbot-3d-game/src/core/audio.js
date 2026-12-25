// Toàn bộ âm thanh tạo bằng Web Audio, không dùng file thu sẵn.
import { clamp } from './util.js';
const PENTA = [0, 2, 5, 7, 9]; // ngũ cung
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const deg = (d, base = 62) => (d = Math.round(d) || 0, base + PENTA[((d % 5) + 5) % 5] + 12 * Math.floor(d / 5));

export class Sound {
  constructor() { this.on = true; this.level = 0.25; this.mood = 'calm'; this.beat = 0; this.next = 0; this.cache = new Map(); }
  start() {
    if (this.ac) { this.ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ac = (this.ac = new AC());
    this.master = ac.createGain(); this.master.gain.value = this.on ? 0.85 : 0;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; this.master.connect(comp); comp.connect(ac.destination);
    this.music = ac.createGain(); this.music.gain.value = 0.5; this.duck = ac.createBiquadFilter(); this.duck.type = 'lowpass'; this.duck.frequency.value = 18000; this.music.connect(this.duck); this.duck.connect(this.master);
    this.fx = ac.createGain(); this.fx.gain.value = 0.75; this.fx.connect(this.master);
    // Tiếng vang từ nhiễu tắt dần
    const len = ac.sampleRate * 2.2, ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
    this.rev = ac.createConvolver(); this.rev.buffer = ir; const rg = ac.createGain(); rg.gain.value = 0.32; this.rev.connect(rg); rg.connect(this.master);
    const n = ac.sampleRate; this.noise = ac.createBuffer(1, n, n); const nd = this.noise.getChannelData(0); for (let i = 0; i < n; i++) nd[i] = Math.random() * 2 - 1;
    this.next = ac.currentTime + 0.1; this.timer = setInterval(() => this.schedule(), 60);
  }
  toggle(v = !this.on) { this.on = v; if (this.ac) this.master.gain.setTargetAtTime(v ? 0.85 : 0, this.ac.currentTime, 0.05); return v; }
  suspend(v) { if (this.ac) { if (v) this.ac.suspend(); else this.ac.resume(); } }
  muffle(v) { if (this.ac) this.duck.frequency.setTargetAtTime(v ? 650 : 18000, this.ac.currentTime, 0.12); }
  /** Dây gảy kiểu đàn tranh (Karplus-Strong), dựng sẵn từng nốt. */
  string(note) {
    if (this.cache.has(note)) return this.cache.get(note);
    const sr = this.ac.sampleRate, f = midi(note), N = Math.round(sr / f), len = Math.floor(sr * 1.7), b = this.ac.createBuffer(1, len, sr), d = b.getChannelData(0), ring = new Float32Array(N);
    for (let i = 0; i < N; i++) ring[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin((i / N) * Math.PI)); let p = 0, last = 0;
    for (let i = 0; i < len; i++) { const c = ring[p]; const s = (c + last) * 0.4985; last = c; ring[p] = s; d[i] = c * Math.min(1, i / 40); p = (p + 1) % N; }
    this.cache.set(note, b); return b;
  }
  pluck(note, t, g = 0.3, bus = this.music, bend = 0) { const s = this.ac.createBufferSource(), a = this.ac.createGain(); s.buffer = this.string(note); a.gain.value = g; if (bend) { s.playbackRate.setValueAtTime(1, t + 0.08); s.playbackRate.linearRampToValueAtTime(1 + bend, t + 0.16); s.playbackRate.linearRampToValueAtTime(1, t + 0.26); } s.connect(a); a.connect(bus); a.connect(this.rev); s.start(t); s.stop(t + 1.7); }
  tone(f, t, dur, g = 0.2, type = 'sine', bus = this.fx, f2, rev = false) { const o = this.ac.createOscillator(), a = this.ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(g, t + Math.min(0.012, dur / 4)); a.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(a); a.connect(bus); if (rev) a.connect(this.rev); o.start(t); o.stop(t + dur + 0.02); }
  hiss(t, dur, g, f, q = 1, type = 'bandpass', f2, bus = this.fx) { const s = this.ac.createBufferSource(), b = this.ac.createBiquadFilter(), a = this.ac.createGain(); s.buffer = this.noise; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur); a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(g, t + dur * 0.15); a.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(b); b.connect(a); a.connect(bus); s.start(t); s.stop(t + dur + 0.02); }
  schedule() {
    if (!this.ac || this.ac.state !== 'running') return; const ac = this.ac, bpm = { calm: 84, busy: 116, warm: 98, tense: 126, storm: 138, joy: 108 }[this.mood] || 96, st = 60 / bpm / 2;
    if (this.next < ac.currentTime - 0.5) this.next = ac.currentTime + 0.05;
    while (this.next < ac.currentTime + 0.2) { this.bar(this.next, this.beat++, st); this.next += st; }
  }
  bar(t, i, st) {
    const L = this.level, s = i % 16, bar = Math.floor(i / 16), M = this.music, dark = this.mood === 'storm' || this.mood === 'tense', root = dark ? [50, 48, 45, 48][bar % 4] : [50, 57, 55, 52][bar % 4];
    if (s % 8 === 0) { this.tone(midi(root - 12), t, st * 6, 0.26, 'triangle', M); if (s === 0) for (const k of [0, 7, 12]) { const o = ac5(this, midi(root + k), t, st * 16, 0.035 + 0.02 * L); void o; } }
    const mel = [[0, -1, 2, 3, -1, 4, 3, 2, -1, 1, 2, -1, 4, -1, 3, -1], [5, -1, 4, 3, -1, 2, 3, -1, 4, 2, -1, 1, 0, -1, -1, 2], [2, 3, 4, -1, 6, -1, 5, 4, -1, 3, 4, -1, 2, -1, 1, -1], [7, -1, 6, 5, 4, -1, 5, -1, 3, -1, 4, 2, -1, 1, 0, -1]][bar % 4][s];
    if (mel >= 0 && (L > 0.18 || s % 4 === 0)) this.pluck(deg(mel, dark ? 57 : 62), t, 0.2 + 0.12 * L, M, s % 5 === 0 ? 0.03 : 0);
    if (L > 0.35 && s % 2 === 1) this.pluck(deg((s * 3 + bar) % 7, 50), t, 0.13 * L, M);
    if (L > 0.3) { if (s % 4 === 0) this.tone(150, t, 0.13, 0.42 * L, 'sine', M, 48); if (s % 2 === 1) this.hiss(t, 0.045, 0.1 * L, 7600, 0.8, 'highpass', 0, M); }
    if (L > 0.5 && (s === 4 || s === 12 || (dark && s === 14))) { this.tone(880, t, 0.05, 0.16 * L, 'square', M, 620); this.hiss(t, 0.1, 0.16 * L, 1700, 0.9, 'bandpass', 0, M); }
    if (L > 0.75 && s % 2 === 0) this.pluck(deg(((s / 2) * 2 + bar) % 10, 74), t, 0.09, M);
  }
  play(name, x = 0) {
    if (!this.ac || !this.on || this.ac.state !== 'running') return; const t = this.ac.currentTime, T = (...a) => this.tone(...a), H = (...a) => this.hiss(...a);
    if (name === 'coin') { const n = deg(5 + Math.min(12, x), 74); T(midi(n), t, 0.09, 0.1, 'square'); T(midi(n + 7), t + 0.05, 0.16, 0.09, 'triangle', this.fx, 0, true); }
    else if (name === 'pop') T(300 + x * 40, t, 0.11, 0.24, 'sine', this.fx, 720 + x * 60);
    else if (name === 'done') { this.pluck(deg(5 + (x % 6), 69), t, 0.3, this.fx); T(midi(deg(5 + (x % 6), 81)), t, 0.18, 0.05, 'sine', this.fx, 0, true); }
    else if (name === 'call') { T(740, t, 0.09, 0.09, 'triangle'); T(988, t + 0.1, 0.13, 0.09, 'triangle'); }
    else if (name === 'miss') { T(230, t, 0.32, 0.2, 'sawtooth', this.fx, 82); H(t, 0.2, 0.1, 420, 1); }
    else if (name === 'pick') { T(420, t, 0.14, 0.22, 'triangle', this.fx, 940); }
    else if (name === 'land') { T(130, t, 0.4, 0.6, 'sine', this.fx, 34); H(t, 0.35, 0.3, 900, 0.6, 'lowpass', 90); }
    else if (name === 'whoosh') H(t, 0.42, 0.24, 380, 1.4, 'bandpass', 2600);
    else if (name === 'dash') H(t, 0.22, 0.2, 700, 1.1, 'bandpass', 3000);
    else if (name === 'step') H(t, 0.04, 0.035, 900 + Math.random() * 500, 1.5);
    else if (name === 'card') { H(t, 0.13, 0.2, 2200, 0.8, 'bandpass', 700); this.pluck(74, t + 0.04, 0.3, this.fx); this.pluck(81, t + 0.13, 0.26, this.fx); }
    else if (name === 'yes') { T(110, t, 0.16, 0.4, 'sine', this.fx, 50); [0, 2, 4].forEach((d, i) => this.pluck(deg(d + 5, 69), t + 0.05 + i * 0.07, 0.34, this.fx)); }
    else if (name === 'no') { H(t, 0.16, 0.24, 1400, 0.7, 'bandpass', 300); T(196, t, 0.2, 0.2, 'triangle', this.fx, 130); }
    else if (name === 'bad') { [0, 0.13, 0.26].forEach((d, i) => T(300 - i * 62, t + d, 0.22, 0.17, 'sawtooth', this.fx, 240 - i * 62)); }
    else if (name === 'level') { [0, 2, 4, 5, 7, 9, 10].forEach((d, i) => { this.pluck(deg(d, 69), t + i * 0.085, 0.36, this.fx); T(midi(deg(d, 81)), t + i * 0.085, 0.3, 0.05, 'sine', this.fx, 0, true); }); }
    else if (name === 'tick') T(1500, t, 0.03, 0.09, 'square');
    else if (name === 'bell') { [523, 1046, 1318, 1570].forEach((f, i) => T(f, t, 1.9 - i * 0.3, 0.14 / (i + 1), 'sine', this.fx, 0, true)); }
    else if (name === 'zap') { T(1300, t, 0.2, 0.13, 'sawtooth', this.fx, 180); H(t, 0.16, 0.13, 3200, 0.8); }
    else if (name === 'roar') { T(74, t, 1.5, 0.5, 'sawtooth', this.fx, 32); H(t, 1.5, 0.34, 210, 0.6, 'lowpass', 70); }
    else if (name === 'boom') { T(150, t, 0.7, 0.7, 'sine', this.fx, 26); H(t, 0.85, 0.42, 1500, 0.5, 'lowpass', 70); }
    else if (name === 'fire') { H(t, 0.5, 0.1, 500, 2, 'bandpass', 2400); H(t + 0.5, 0.6, 0.17, 1800, 0.5, 'lowpass', 300); }
    else if (name === 'off') { T(520, t, 0.75, 0.24, 'triangle', this.fx, 56); }
    else if (name === 'ui') T(640, t, 0.05, 0.1, 'triangle', this.fx, 840);
  }
}
function ac5(s, f, t, dur, g) { const ac = s.ac, a = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 900; a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(clamp(g), t + dur * 0.3); a.gain.linearRampToValueAtTime(0.0001, t + dur * 1.05); for (const d of [-5, 5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d; o.connect(l); o.start(t); o.stop(t + dur * 1.1); } l.connect(a); a.connect(s.music); a.connect(s.rev); return a; }
