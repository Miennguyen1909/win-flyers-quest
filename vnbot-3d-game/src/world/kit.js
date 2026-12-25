// Bộ đồ nghề dựng hình: hoạ tiết vẽ bằng canvas, vật liệu PBR dùng chung, hàm tạo khối.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, TAU } from '../core/util.js';

export function tex(w, h, draw, { rep, srgb = true } = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; }
const R = rng(77);
const speck = (g, w, h, n, a, s = 1.6) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${R() > 0.5 ? '255,255,255' : '0,0,0'},${R() * a})`; g.fillRect(R() * w, R() * h, s * R() + 0.5, s * R() + 0.5); } };

const bricks = [];
{ const N = 4; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) bricks.push([x, y, R(), R()]); }
export const T = {
  tile: tex(512, 512, (g, w) => { g.fillStyle = '#a77a5e'; g.fillRect(0, 0, w, w); const s = w / 4; for (const [x, y, a, b] of bricks) { g.fillStyle = `hsl(${15 + a * 9},${32 + b * 11}%,${57 + a * 9}%)`; g.beginPath(); g.roundRect(x * s + 4, y * s + 4, s - 8, s - 8, 9); g.fill(); g.strokeStyle = 'rgba(120,60,38,.13)'; g.lineWidth = 5; g.beginPath(); g.arc(x * s + s / 2, y * s + s / 2, s * 0.25, 0, TAU); g.stroke(); g.beginPath(); for (let k = 0; k < 4; k++) { const q = (k / 4) * TAU + TAU / 8; g.moveTo(x * s + s / 2, y * s + s / 2); g.lineTo(x * s + s / 2 + Math.cos(q) * s * 0.25, y * s + s / 2 + Math.sin(q) * s * 0.25); } g.stroke(); } speck(g, w, w, 7000, 0.09, 2.4); }, { rep: [1, 1] }),
  tileB: tex(512, 512, (g, w) => { g.fillStyle = '#222'; g.fillRect(0, 0, w, w); const s = w / 4; for (const [x, y, a] of bricks) { const v = 175 + a * 50; g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.roundRect(x * s + 5, y * s + 5, s - 10, s - 10, 9); g.fill(); g.strokeStyle = 'rgba(60,60,60,.5)'; g.lineWidth = 5; g.beginPath(); g.arc(x * s + s / 2, y * s + s / 2, s * 0.25, 0, TAU); g.stroke(); } speck(g, w, w, 5000, 0.2, 3); }, { rep: [1, 1], srgb: false }),
  wood: tex(256, 256, (g, w) => { g.fillStyle = '#c9966a'; g.fillRect(0, 0, w, w); for (let i = 0; i < 90; i++) { const y = R() * w; g.strokeStyle = `rgba(${R() > 0.6 ? '255,220,170' : '80,40,18'},${0.05 + R() * 0.16})`; g.lineWidth = 0.6 + R() * 2.4; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + R() * 9 - 4, w * 0.6, y + R() * 9 - 4, w, y); g.stroke(); } }, { rep: [1, 1] }),
  felt: tex(256, 256, (g, w) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, w); g.lineCap = 'round'; for (let i = 0; i < 5200; i++) { const x = R() * w, y = R() * w, a = R() * TAU, l = 4 + R() * 9, v = R() > 0.5 ? 255 : 0; g.strokeStyle = `rgba(${v},${v},${v},${0.05 + R() * 0.16})`; g.lineWidth = 0.7 + R(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.8) * l, y + Math.sin(a + 0.8) * l); g.stroke(); } }, { rep: [3, 2], srgb: false }),
  fuzz: tex(256, 256, (g, w) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, w); for (let i = 0; i < 5200; i++) { const x = R() * w, y = R() * w, r = 0.8 + R() * 1.3, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } }, { rep: [5, 4], srgb: false }),
  ging: tex(128, 128, (g) => { g.fillStyle = '#f7f4ee'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(16,16,22,.62)'; g.fillRect(0, 0, 64, 128); g.fillRect(0, 0, 128, 64); }, { rep: [22, 3] }),
  grass: tex(256, 256, (g, w) => { g.fillStyle = '#8fae5c'; g.fillRect(0, 0, w, w); for (let i = 0; i < 260; i++) { const x = R() * w, y = R() * w, r = 8 + R() * 26, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, R() > 0.5 ? 'rgba(176,200,110,.26)' : 'rgba(78,116,56,.24)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } speck(g, w, w, 5000, 0.12, 2.2); }, { rep: [0.16, 0.16] }),
  glow: tex(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }),
};
const std = (o) => new THREE.MeshStandardMaterial(o);
export const M = {
  tile: std({ map: T.tile, bumpMap: T.tileB, bumpScale: 1.6, roughness: 0.62, metalness: 0.02 }),
  grass: std({ map: T.grass, roughness: 0.95 }), wood: std({ map: T.wood, roughness: 0.6 }), woodD: std({ map: T.wood, color: '#8a5a3c', roughness: 0.55 }), woodR: std({ map: T.wood, color: '#b5553c', roughness: 0.5 }),
  wall: std({ color: '#fbf0d9', roughness: 0.88 }), roof: std({ color: '#c4603f', roughness: 0.55 }), stone: std({ color: '#b6aa98', roughness: 0.9 }), dark: std({ color: '#2c2b3a', roughness: 0.42, metalness: 0.2 }),
  gold: std({ color: '#f0b93a', roughness: 0.24, metalness: 0.95 }), cream: std({ color: '#fff6e2', roughness: 0.62 }), son: std({ color: '#c8322b', roughness: 0.4 }), cham: std({ color: '#4d5a80', roughness: 0.6 }), leaf: std({ color: '#6f9a48', roughness: 0.6, side: THREE.DoubleSide }), leafD: std({ color: '#4d7a3a', roughness: 0.65, side: THREE.DoubleSide }), pink: std({ color: '#f4a3b4', roughness: 0.55, side: THREE.DoubleSide }), clay: std({ color: '#b86b48', roughness: 0.75 }), white: std({ color: '#ffffff', roughness: 0.4 }),
};
/** Vật liệu phát sáng, sáng dần theo độ tối của trời. */
export const NIGHT = []; // {m, base, gain}
export function lamp(color, base = 0.4, gain = 3) { const m = std({ color, emissive: color, emissiveIntensity: base, roughness: 0.5 }); NIGHT.push({ m, base, gain }); return m; }
export const G = { box: (w, h, d, r = 0.06, s = 2) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), cyl: (a, b, h, s = 20) => new THREE.CylinderGeometry(a, b, h, s), sph: (r, s = 24) => new THREE.SphereGeometry(r, s, Math.round(s * 0.7)), cap: (r, l, s = 12) => new THREE.CapsuleGeometry(r, l, 6, s), tor: (r, t, s = 40) => new THREE.TorusGeometry(r, t, 12, s), cone: (r, h, s = 24) => new THREE.ConeGeometry(r, h, s) };
export function mesh(geo, mat, x = 0, y = 0, z = 0, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); if (o.s) { if (typeof o.s === 'number') m.scale.setScalar(o.s); else m.scale.set(...o.s); } m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false; return m; }
export const group = (x = 0, y = 0, z = 0, ...kids) => { const g = new THREE.Group(); g.position.set(x, y, z); if (kids.length) g.add(...kids); return g; };
/** Vẽ chữ lên một tấm bảng. */
export function sign(text, { w = 512, h = 128, bg = '#7c3026', fg = '#ffe2a6', size = 74, border = '#f0b93a', weight = 800, sub } = {}) {
  return tex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (border) { g.strokeStyle = border; g.lineWidth = 6; g.strokeRect(9, 9, w - 18, h - 18); } g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = size; do { g.font = `${weight} ${s}px "Be Vietnam Pro", sans-serif`; s -= 2; } while (g.measureText(text).width > w - 46 && s > 10); g.fillText(text, w / 2, h / 2 + (sub ? -h * 0.12 : 4)); if (sub) { g.font = `600 ${h * 0.2}px "Be Vietnam Pro", sans-serif`; g.fillText(sub, w / 2, h * 0.76); } });
}

/** Gộp các khối đứng yên trong một nhóm theo vật liệu để giảm số lệnh vẽ. Khối có userData.dyn (và con của nó) được chừa lại. */
export function bake(g, direct = false) {
  g.updateWorldMatrix(true, true); const inv = g.matrixWorld.clone().invert(), by = new Map(); const walk = (o) => { for (const c of o.children) { if (c.userData.dyn) continue; if (c.isMesh && !c.isInstancedMesh && !c.isReflector && !Array.isArray(c.material) && !c.children.length && !c.geometry.attributes.color && !c.material.isShaderMaterial && c.geometry.attributes.uv) { const k = c.material.uuid + c.castShadow + c.receiveShadow; if (!by.has(k)) by.set(k, []); by.get(k).push(c); } else if (!direct) walk(c); } }; walk(g);
  for (const l of by.values()) { if (l.length < 2) continue; const gs = l.map((m) => { const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); for (const n of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(n)) q.deleteAttribute(n); return q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld)); }); const r = new THREE.Mesh(mergeGeometries(gs), l[0].material); r.castShadow = l[0].castShadow; r.receiveShadow = l[0].receiveShadow; l.forEach((m) => m.removeFromParent()); g.add(r); }
  return g;
}
export const dyn = (o) => { o.userData.dyn = true; return o; };
