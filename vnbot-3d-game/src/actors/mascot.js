// Linh vật VNBot bản nỉ: Nón, Sen, Bánh chưng, Áo dài, Khăn rằn. Tỉ lệ lấy theo bộ hình gốc của sản phẩm.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { G, T, M, mesh, group, bake, dyn } from '../world/kit.js';
import { Spring, damp, angDiff, rng, TAU } from '../core/util.js';

export const BOTS = {
  non: { name: 'Chief', color: '#93a460', eyeY: 0.52, eyeX: 0.19, w: 0.72, foot: '#78894a' },
  sen: { name: 'Sen', color: '#f3a0b6', eyeY: 0.62, eyeX: 0.19, w: 0.75, foot: '#dd8aa3' },
  chung: { name: 'Chưng', color: '#6e9a4a', eyeY: 0.72, eyeX: 0.23, w: 0.76, foot: '#587e3b' },
  ran: { name: 'Rằn', color: '#4a62a4', eyeY: 0.95, eyeX: 0.21, w: 0.78, foot: '#3a4e86' },
  aodai: { name: 'Áo Dài', color: '#f3e4c6', eyeY: 0.82, eyeX: 0.19, w: 0.74, foot: '#d9c8a6' },
};
const lathe = (pts, seg = 56) => { const c = new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(...p))).getPoints(44); c[0].x = c[c.length - 1].x = 0; const g = new THREE.LatheGeometry(c.map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), seg); g.computeVertexNormals(); return g; };
const SHAPE = {
  non: () => lathe([[0, 0.07], [0.34, 0.07], [0.6, 0.15], [0.71, 0.36], [0.69, 0.6], [0.58, 0.84], [0.36, 1.01], [0, 1.07]]),
  sen: () => lathe([[0, 0.07], [0.34, 0.07], [0.62, 0.18], [0.74, 0.45], [0.68, 0.8], [0.48, 1.18], [0.22, 1.5], [0, 1.72]]),
  ran: () => lathe([[0, 0.07], [0.38, 0.07], [0.68, 0.17], [0.76, 0.42], [0.73, 0.78], [0.6, 1.14], [0.36, 1.36], [0, 1.44]]),
  aodai: () => lathe([[0, 0.07], [0.36, 0.07], [0.65, 0.17], [0.73, 0.42], [0.65, 0.78], [0.49, 1.18], [0.28, 1.4], [0, 1.47]]),
  chung: () => { const g = G.box(1.42, 1.32, 1.18, 0.3, 7); g.translate(0, 0.76, 0); return g; },
};
const eyeM = new THREE.MeshPhysicalMaterial({ color: '#08080a', roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04 });
const R = rng(5);
const straw = new THREE.MeshStandardMaterial({ map: T.wood, color: '#ffe0a3', roughness: 0.72, bumpMap: T.felt, bumpScale: 0.8, side: THREE.DoubleSide });

function feltOf(geo, color, shells) {
  const g = new THREE.Group(), c = new THREE.Color(color), mat = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.95, sheen: 0.7, sheenRoughness: 0.55, sheenColor: c.clone().lerp(new THREE.Color('#fff'), 0.45), bumpMap: T.felt, bumpScale: 2.2 }); g.add(mesh(geo, mat)); g.userData.mat = mat;
  // Lớp lông nỉ: vài lớp vỏ mỏng dần
  const fz = new THREE.Group(); const P = geo.attributes.position, Q = geo.attributes.normal; for (let k = 1; k <= shells; k++) { const s = geo.clone(), p = s.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, P.getX(i) + Q.getX(i) * k * 0.0085, P.getY(i) + Q.getY(i) * k * 0.0085 - k * k * 0.0006, P.getZ(i) + Q.getZ(i) * k * 0.0085); const m = new THREE.MeshStandardMaterial({ color: c.clone().multiplyScalar(0.92 + k * 0.05), roughness: 1, alphaMap: T.fuzz, alphaTest: 0.3 + k * 0.13 }); const e = mesh(s, m, 0, 0, 0, { cast: false }); fz.add(e); } g.add(fz); g.userData.fuzz = fz; return g;
}
export class Mascot {
  constructor(kind, scene, fx, sound, tint) {
    const d = (this.d = tint ? { ...BOTS[kind], color: tint, foot: '#' + new THREE.Color(tint).multiplyScalar(0.78).getHexString() } : BOTS[kind]); this.kind = kind; this.name = d.name; this.fx = fx; this.sound = sound; this.root = new THREE.Group(); this.tilt = group(); this.body = group(); this.root.add(this.tilt); this.tilt.add(this.body); scene.add(this.root);
    const geo = SHAPE[kind](); this.felt = feltOf(geo, d.color, 4); this.body.add(this.felt); const Z = kind === 'chung' ? 0.6 : 1;
    this.eyes = [-1, 1].map((s) => { const y = d.eyeY, r = kind === 'chung' ? 0.6 : this.rad(geo, y), x = s * d.eyeX, z = kind === 'chung' ? 0.6 : Math.sqrt(Math.max(0.01, r * r - x * x)); const e = group(x, y, z - 0.01); e.add(mesh(G.sph(0.074, 20), eyeM, 0, 0, 0, { s: [0.86, 1.28, 0.62], cast: false }), mesh(G.sph(0.019, 10), M.white, -0.02, 0.05, 0.036, { cast: false })); e.rotation.y = kind === 'chung' ? 0 : Math.atan2(x, z) * 0.9; this.body.add(e); return e; }); void Z;
    this.feet = [-1, 1].map((s) => { const f = mesh(G.sph(0.19, 18), new THREE.MeshPhysicalMaterial({ color: d.foot, roughness: 0.95, bumpMap: T.felt, bumpScale: 2, sheen: 0.5, sheenColor: new THREE.Color(d.color) }), s * 0.31, 0.1, 0.1, { s: [0.95, 0.62, 1.2] }); this.root.add(f); return f; });
    this.cheeks = [-1, 1].map((s) => { const y = d.eyeY - 0.14, x = s * (d.eyeX + 0.13), r = kind === 'chung' ? 0.6 : this.rad(geo, y); const c = mesh(new THREE.CircleGeometry(0.075, 20), new THREE.MeshStandardMaterial({ color: '#ff7f7a', transparent: true, opacity: 0.42, roughness: 1, depthWrite: false }), x, y, (kind === 'chung' ? 0.6 : Math.sqrt(Math.max(0.01, r * r - x * x))) + 0.045, { cast: false }); c.rotation.y = kind === 'chung' ? 0 : Math.atan2(x, 0.6); this.body.add(c); return c; });
    this.acc = group(); this.body.add(this.acc); this['x' + kind](); if (kind !== 'sen') bake(this.acc);
    this.sq = new Spring(1, 260, 13); this.lx = new Spring(0, 90, 8); this.lz = new Spring(0, 90, 8); this.hat = new Spring(0, 130, 7); this.pos = this.root.position; this.vx = this.vz = 0; this.face = 0; this.to = null; this.phase = R() * 6; this.hop = 0; this.blink = 1 + R() * 3; this.mode = 'idle'; this.sleep = 0; this.glow = 0; this.spin = 0; this.air = null; this.t = R() * 9;
    // Biểu tượng nổi trên đầu
    this.zz = []; this.root.traverse((o) => { if (o.isMesh) o.userData.bot = this; });
  }
  rad(geo, y) { const p = geo.attributes.position; let b = 9, r = 0.6; for (let i = 0; i < p.count; i++) { const e = Math.abs(p.getY(i) - y); if (e < b) { b = e; r = Math.hypot(p.getX(i), p.getZ(i)); } } return r; }
  xnon() {
    const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push(new THREE.Vector2(1.03 * u + 0.001, 0.82 * (1 - u) - 0.06 * Math.sin(u * Math.PI))); } const cone = new THREE.LatheGeometry(pts, 64); const g = group(0, 0.88, 0); g.add(mesh(cone, straw)); const rib = new THREE.MeshStandardMaterial({ color: '#c79b58', roughness: 0.8 }); for (let i = 1; i <= 9; i++) { const u = i / 9.2; g.add(mesh(G.tor(1.03 * u, 0.011, 56), rib, 0, 0.82 * (1 - u) - 0.06 * Math.sin(u * Math.PI) + 0.008, 0, { r: [Math.PI / 2, 0, 0], cast: false })); } g.add(mesh(G.tor(1.03, 0.028, 64), rib, 0, 0, 0, { r: [Math.PI / 2, 0, 0] }), mesh(G.sph(0.045, 12), rib, 0, 0.82, 0)); const sp = []; for (let i = 0; i < 16; i++) { const c = new THREE.CylinderGeometry(0.006, 0.006, 1.3, 4); c.translate(0, -0.65, 0); c.rotateX(-0.895); c.translate(0, 0.815, 0); c.rotateY((i / 16) * TAU); sp.push(c); } g.add(mesh(mergeGeometries(sp), rib, 0, -0.005, 0, { cast: false })); this.acc.add(dyn(bake(g))); this.hatG = g; g.rotation.x = -0.1; g.rotation.z = 0.07;
  }
  xsen() { const c = this.d.color; for (const [ry, s, tilt, col] of [[0, 1, 0.0, '#f8b3c5'], [1.9, 1.03, 0.05, '#e88aa5'], [-1.9, 1.03, 0.05, '#e88aa5'], [3.14, 1, 0.04, '#ea8aa5']]) { const g = lathe([[0, 0.1], [0.3, 0.12], [0.6, 0.22], [0.755, 0.45], [0.7, 0.78], [0.46, 1.08], [0.2, 1.3], [0, 1.44]], 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), lim = 1.05 * Math.pow(Math.max(0, 1 - Math.pow((y - 0.1) / 1.36, 2.2)), 0.55), r = Math.hypot(x, z), k = Math.abs(a) > lim ? 0.72 : 1.0 + 0.06 * Math.cos((a / Math.max(lim, 0.01)) * 1.4); void r; p.setXYZ(i, x * k, y, z * k); } g.computeVertexNormals(); if (ry) { const m = feltOf(g, col, 1); m.rotation.y = ry; m.rotation.x = 0; m.scale.setScalar(s); void tilt; this.acc.add(m); } } }
  xchung() { const st = new THREE.MeshStandardMaterial({ map: T.wood, color: '#ffe3aa', roughness: 0.8 }); this.acc.add(mesh(G.box(0.15, 1.39, 1.25, 0.05), st, 0, 0.76, 0), mesh(G.box(1.49, 0.13, 1.25, 0.05), st, 0, 0.45, 0), mesh(G.box(1.49, 1.39, 0.14, 0.05), st, 0, 0.76, 0), mesh(G.tor(0.12, 0.035, 20), st, -0.12, 1.48, 0, { r: [0.4, 0, 0] }), mesh(G.tor(0.12, 0.035, 20), st, 0.12, 1.48, 0, { r: [0.4, 0, 0] })); }
  xran() { const m = new THREE.MeshStandardMaterial({ map: T.ging, roughness: 0.92, bumpMap: T.felt, bumpScale: 1.4 }); const r = mesh(G.tor(0.735, 0.115, 56), m, 0, 0.68, 0, { r: [Math.PI / 2 - 0.1, 0, 0], s: [1, 1, 1.25] }); this.acc.add(r); const f = T.ging.clone(); f.repeat.set(3, 5); f.needsUpdate = true; const m2 = new THREE.MeshStandardMaterial({ map: f, roughness: 0.92 }); this.tail = group(0.32, 0.6, 0.72); this.tail.add(mesh(G.box(0.27, 0.5, 0.06, 0.025), m2, 0, -0.25, 0.02), mesh(G.sph(0.14, 14), m, 0, 0, 0, { s: [1, 0.8, 0.7] })); this.acc.add(dyn(bake(this.tail))); }
  xaodai() { const g = mesh(G.tor(0.655, 0.04, 56), M.gold, 0, 0.62, 0, { r: [Math.PI / 2 + 0.12, 0, 0] }); this.acc.add(g, mesh(G.sph(0.06, 12), M.gold, 0, 0.55, 0.69)); for (const s of [-1, 1]) this.acc.add(mesh(G.sph(0.09, 12), M.gold, s * 0.11, 0.56, 0.68, { s: [1.1, 0.6, 0.5], r: [0, 0, s * 0.4] })); }
  quality(q) { this.root.traverse((o) => { if (o.userData.fuzz) o.userData.fuzz.visible = q > 0; }); }
  goto(x, z) { this.to = { x, z }; }
  warp(x, z, y = 0) { this.pos.set(x, y, z); this.to = null; this.vx = this.vz = 0; }
  jump(f = 3.4) { this.sq.kick(f); this.hopV = f; if (this.hopY === undefined) this.hopY = 0; }
  /** Rơi từ trời xuống, chạm đất thì gọi cb. */
  drop(h, cb) { this.air = { h, v: 0, cb }; this.pos.y = h; }
  /** Xin duyệt: nhún và vẫy. */
  update(dt, look) {
    this.t += dt; const t = this.t; let sp = 0;
    if (this.to) { const dx = this.to.x - this.pos.x, dz = this.to.z - this.pos.z, d = Math.hypot(dx, dz), v = Math.min(this.speed || 6, d * 4.5); if (d < 0.08) { this.to = null; this.vx = this.vz = 0; } else { this.vx = damp(this.vx, (dx / d) * v, 9, dt); this.vz = damp(this.vz, (dz / d) * v, 9, dt); } } else { this.vx = damp(this.vx, 0, 10, dt); this.vz = damp(this.vz, 0, 10, dt); }
    this.pos.x += this.vx * dt; this.pos.z += this.vz * dt; sp = Math.hypot(this.vx, this.vz);
    if (this.air) { const a = this.air; a.v += 34 * dt; this.pos.y -= a.v * dt; this.fx.trail(this.pos.x, this.pos.y + 1.4, this.pos.z, '#ffd98a', 0.8); if (this.pos.y <= 0) { this.pos.y = 0; this.air = null; this.sq.v = 0.45; this.sq.vel = -4; this.hat.kick(9); a.cb && a.cb(); } }
    else { if (this.hopV !== undefined) { this.hopV -= 19 * dt; this.hopY += this.hopV * dt; if (this.hopY <= 0 && this.hopV < 0) { this.hopY = 0; this.hopV = undefined; this.sq.kick(-3.2); this.hat.kick(3); } } this.phase += dt * (sp * 2.1 + (this.mode === 'work' ? 8.5 : this.mode === 'ask' ? 11 : 0)); const am = this.mode === 'work' && sp < 0.4 ? 0.055 : this.mode === 'ask' && sp < 0.4 ? 0.16 : Math.min(0.2, sp * 0.045); this.hop = damp(this.hop, am, 10, dt); this.pos.y = Math.abs(Math.sin(this.phase)) * this.hop * (this.sleep > 0.5 ? 0 : 1) + (this.hopY || 0); }
    if (sp > 0.4) this.face += angDiff(this.face, Math.atan2(this.vx, this.vz)) * (1 - Math.exp(-11 * dt)); else if (look) this.face += angDiff(this.face, Math.atan2(look.x - this.pos.x, look.z - this.pos.z)) * (1 - Math.exp(-6 * dt)); else if (this.want !== undefined) this.face += angDiff(this.face, this.want) * (1 - Math.exp(-6 * dt)); this.spin = damp(this.spin, 0, 3.2, dt); this.root.rotation.y = this.face + this.spin;
    const cs = Math.cos(this.face), sn = Math.sin(this.face), fw = this.vx * sn + this.vz * cs, sd = this.vx * cs - this.vz * sn; this.lx.to = Math.min(0.26, fw * 0.045); this.lz.to = -sd * 0.04; this.tilt.rotation.x = this.lx.step(dt); this.tilt.rotation.z = this.lz.step(dt) + (this.mode === 'work' && sp < 0.4 ? Math.sin(this.phase) * 0.055 : 0) + Math.sin(t * 1.6) * 0.012;
    this.sleep = damp(this.sleep, this.mode === 'off' ? 1 : 0, 5, dt); this.sq.to = 1 - this.sleep * 0.16 + Math.sin(t * (this.sleep > 0.5 ? 1.5 : 2.5)) * 0.014; const s = this.sq.step(dt); const w = 1 / Math.sqrt(Math.max(0.35, s)); this.tilt.scale.set(w, Math.max(0.3, s), w); if (this.sleep > 0.02) this.tilt.rotation.x += this.sleep * 0.13;
    if (this.hatG) { this.hat.to = -this.lx.vel * 0.02 - this.sleep * -0.22; const h = this.hat.step(dt); this.hatG.rotation.x = -0.1 + h * 0.12; this.hatG.position.y = 0.88 + Math.max(0, h) * 0.035 + (this.hopV ? 0.03 : 0); } if (this.tail) this.tail.rotation.x = -this.lx.v * 1.4 + Math.sin(t * 2.2) * 0.05;
    this.blink -= dt; if (this.blink < -0.13) this.blink = 1.6 + Math.random() * 3.4; const bl = this.blink < 0 ? 0.12 : 1, op = (1 - this.sleep * 0.9) * bl; for (const e of this.eyes) e.scale.y = damp(e.scale.y, op, 34, dt);
    this.feet.forEach((f, i) => { const k = Math.sin(this.phase + i * Math.PI) * Math.min(1, sp * 0.35); f.position.z = 0.1 + k * 0.2; f.position.y = 0.1 + Math.max(0, Math.cos(this.phase + i * Math.PI)) * Math.min(0.15, sp * 0.035); });
    if (this.glow > 0) { this.glow -= dt; if (Math.random() < dt * 26) this.fx.put(this.pos.x + (Math.random() - 0.5) * 1.3, 0.2 + Math.random(), this.pos.z + (Math.random() - 0.5) * 1.3, 0, 1.6, 0, '#ffd45e', 0.3, 0.8); }
    if (this.mode === 'off' && Math.random() < dt * 1.3) this.fx.put(this.pos.x + 0.4, 1.5, this.pos.z, 0.25, 0.7, 0, '#8fb4ff', 0.3, 1.4);
  }
}
