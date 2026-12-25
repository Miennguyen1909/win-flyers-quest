// Hàm nhỏ dùng chung: nội suy, lò xo, số ngẫu nhiên có hạt giống.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const damp = (a, b, speed, dt) => lerp(a, b, 1 - Math.exp(-speed * dt));
export const smooth = (a, b, v) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
export const TAU = Math.PI * 2;
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const ease = {
  out: (t) => 1 - Math.pow(1 - clamp(t), 3),
  io: (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  back: (t) => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
};
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** Lò xo một chiều: nảy qua đích rồi dừng. */
export class Spring {
  constructor(v = 0, k = 180, d = 14) { this.v = v; this.to = v; this.k = k; this.d = d; this.vel = 0; }
  kick(f) { this.vel += f; return this; }
  step(dt) { let n = Math.ceil(dt / 0.008); const h = dt / n; while (n-- > 0) { this.vel += ((this.to - this.v) * this.k - this.vel * this.d) * h; this.v += this.vel * h; } return this.v; }
}
export const vnd = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
export const pickOne = (a, r = Math.random) => a[Math.floor(r() * a.length)];
