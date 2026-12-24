/* VNBot Video Studio: engine
 * Mọi khung hình là hàm thuần của thời gian t. Vì vậy tua, phát trực tiếp, xuất video
 * và render ra MP4 đều cho đúng một hình giống nhau. */
'use strict';

// ---------- toán chuyển động ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const prog = (t, a, b) => clamp((t - a) / (b - a || 1e-6));
const E = {
  out: (k) => 1 - Math.pow(1 - clamp(k), 3),
  in: (k) => Math.pow(clamp(k), 3),
  io: (k) => ((k = clamp(k)) < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  expo: (k) => ((k = clamp(k)) >= 1 ? 1 : 1 - Math.pow(2, -10 * k)),
};
/** Lò xo tắt dần: f là tần số (Hz), z là độ tắt. Trả về 0 → 1, có nảy quá khi z < 1. */
function spring(t, f = 2.1, z = 0.62) {
  if (t <= 0) return 0;
  const w = 2 * Math.PI * f;
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
}
/** Hiện rồi ẩn: 0 → 1 → 0. */
const env = (t, a, b, i = 0.45, o = 0.35) => Math.min(E.out((t - a) / i), 1 - E.in((t - (b - o)) / o));
const seeded = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- màu ----------
const PAL = { olive: '#93A460', oliveDeep: '#6D7C3D', leaf: '#B4C384', cream: '#F5F1E8', gold: '#E9BE4B', son: '#C8322B', sen: '#F1A4A4', ink: '#161616', cham: '#4D5A80', zalo: '#0068FF', tele: '#2AABEE' };
const THEMES = {
  dark: {
    name: 'dark', bg0: '#12140E', bg1: '#1C2013', glow: '147,164,96', dot: 'rgba(245,241,232,.055)', title: '#F5F1E8', dim: 'rgba(245,241,232,.62)', hot: '#C3D48D',
    win: '#161616', side: '#0E0E0E', card: '#222321', bubble: '#262725', me: '#3E3E3E', meInk: '#F5F5F5', ink: '#F5F5F5', mut: 'rgba(245,245,245,.66)', faint: 'rgba(245,245,245,.42)', line: 'rgba(245,245,245,.12)', field: 'rgba(245,245,245,.30)', sel: 'rgba(147,164,96,.20)', prim: '#93A460', primInk: '#10140A', soft: 'rgba(245,245,245,.09)', link: '#B4C384', ok: '#26C281', warn: '#F0A63A', bad: '#FF6463', work: '#4D9BFF', pop: '#262725', shadow: 0.55, chip: 'rgba(245,241,232,.09)',
  },
  light: {
    name: 'light', bg0: '#F6F2E7', bg1: '#E6E7D2', glow: '147,164,96', dot: 'rgba(40,44,20,.07)', title: '#1D2012', dim: 'rgba(29,32,18,.66)', hot: '#55652A',
    win: '#FFFFFF', side: '#F5F5F5', card: '#F2F2F2', bubble: '#F2F2F2', me: '#1C1C1C', meInk: '#FFFFFF', ink: '#1C1C1C', mut: 'rgba(28,28,28,.68)', faint: 'rgba(28,28,28,.48)', line: 'rgba(28,28,28,.12)', field: 'rgba(28,28,28,.45)', sel: 'rgba(109,124,61,.18)', prim: '#6D7C3D', primInk: '#FFFFFF', soft: 'rgba(28,28,28,.06)', link: '#4A5A1F', ok: '#00854A', warn: '#955700', bad: '#CD2834', work: '#0B6DD3', pop: '#FFFFFF', shadow: 0.26, chip: 'rgba(29,32,18,.07)',
  },
};

// ---------- khung hình hiện tại ----------
/** S là trạng thái của khung đang vẽ. hits ghi lại vị trí từng nút để con trỏ bấm đúng chỗ. */
const S = { ctx: null, W: 1920, H: 1080, P: false, t: 0, th: THEMES.dark, hits: {}, mat: null, clicks: [], issues: null };

const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };

// ---------- hình cơ bản ----------
function rr(x, y, w, h, r) { const c = S.ctx; c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.max(0, Math.min(r, w / 2, h / 2))); }
function box(x, y, w, h, r, fill, stroke, lw = 1) {
  const c = S.ctx; rr(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function withAlpha(a, fn) { if (a <= 0.003) return; const c = S.ctx; const p = c.globalAlpha; c.globalAlpha = p * clamp(a); fn(); c.globalAlpha = p; }
function at(x, y, sc, fn, rot = 0) { const c = S.ctx; c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (sc !== 1) c.scale(sc, sc); fn(); c.restore(); }

const shadowCache = new Map();
/** Bóng đổ vẽ sẵn một lần rồi dùng lại, vì shadowBlur mỗi khung rất chậm. */
function shadow(x, y, w, h, r, blur, alpha, dy = blur * 0.45) {
  const q = 0.25, key = [Math.round(w), Math.round(h), r, blur].join();
  let c = shadowCache.get(key);
  if (!c) {
    if (shadowCache.size > 90) shadowCache.clear();
    c = mkCanvas((w + blur * 4) * q, (h + blur * 4) * q);
    const g = c.getContext('2d');
    g.scale(q, q); g.shadowColor = '#000'; g.shadowBlur = blur * 2 * q; g.shadowOffsetX = 9000 * q; g.fillStyle = '#000';
    g.beginPath(); g.roundRect(blur * 2 - 9000, blur * 2, w, h, r); g.fill();
    shadowCache.set(key, c);
  }
  withAlpha(alpha, () => S.ctx.drawImage(c, x - blur * 2, y - blur * 2 + dy, w + blur * 4, h + blur * 4));
}

// ---------- chữ ----------
const FONT = '"Be Vietnam Pro", system-ui, sans-serif';
const fstr = (size, w) => `${w} ${size}px ${FONT}`;
const mCache = new Map();
function mw(str, size, w) {
  const k = w + '|' + size + '|' + str; let v = mCache.get(k);
  if (v === undefined) { const c = S.ctx; c.save(); c.font = fstr(size, w); v = c.measureText(str).width; c.restore(); if (mCache.size > 20000) mCache.clear(); mCache.set(k, v); }
  return v;
}
/** Một dòng chữ. max: bề ngang tối đa, quá thì cắt bằng dấu ba chấm. */
function tx(str, x, y, size, color, w = 400, align = 'left', max = 0) {
  const c = S.ctx; str = String(str);
  if (max && mw(str, size, w) > max) {
    if (S.issues) S.issues.add('cắt chữ: ' + str);
    while (str.length > 1 && mw(str + '…', size, w) > max) str = str.slice(0, -1);
    str = str.trimEnd() + '…';
  }
  c.font = fstr(size, w); c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(str, x, y);
  return mw(str, size, w);
}
const wCache = new Map();
/** Ngắt dòng, hỗ trợ **đậm**. Trả về các dòng, mỗi dòng là danh sách {s, b, w}. */
function wrap(str, size, w, max) {
  const key = [size, w, Math.round(max), str].join('|'); let v = wCache.get(key); if (v) return v;
  const lines = []; const bw = Math.max(700, w);
  for (const para of String(str).split('\n')) {
    let line = [], x = 0, bold = false;
    for (const tok of para.split(/(\*\*)/)) {
      if (tok === '**') { bold = !bold; continue; }
      for (const word of tok.split(/(?<= )/)) {
        if (!word || (!line.length && !word.trim())) continue;
        const ww = mw(word, size, bold ? bw : w), bare = mw(word.trimEnd(), size, bold ? bw : w);
        if (word.trim() && x + bare > max && line.length) { lines.push(line); line = []; x = 0; }
        line.push({ s: word, b: bold, w: ww }); x += ww;
      }
    }
    lines.push(line);
  }
  for (const l of lines) { while (l.length && !l.at(-1).s.trim()) l.pop(); const r = l.at(-1); if (r) { r.s = r.s.trimEnd(); r.w = mw(r.s, size, r.b ? bw : w); } }
  if (wCache.size > 4000) wCache.clear();
  wCache.set(key, lines); return lines;
}
/** Ngắt dòng cân đều, tránh rớt một chữ xuống dòng cuối. */
function balance(str, size, w, max) { const n = wrap(str, size, w, max).length; if (n < 2) return max; let a = max / n, b = max; for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (wrap(str, size, w, m).length <= n) b = m; else a = m; } return b + 0.5; }
const linesW = (ls) => Math.max(0, ...ls.map((l) => l.reduce((a, r) => a + r.w, 0)));
function para(str, x, y, size, color, w = 400, max = 9999, lh = 1.45, align = 'left', limit = Infinity) {
  const c = S.ctx, ls = wrap(str, size, w, max), h = size * lh; let left = limit;
  ls.forEach((l, i) => {
    let cx = align === 'center' ? x - linesW([l]) / 2 : x;
    for (const r of l) {
      if (left <= 0) return;
      const s = r.s.length > left ? r.s.slice(0, left) : r.s; left -= r.s.length;
      c.font = fstr(size, r.b ? Math.max(700, w) : w); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(s, cx, y + h * (i + 0.5)); cx += r.w;
    }
  });
  return ls.length * h;
}
const paraH = (str, size, w, max, lh = 1.45) => wrap(str, size, w, max).length * size * lh;

// ---------- biểu tượng ----------
const P2 = new Map();
const path = (d) => { let p = P2.get(d); if (!p) P2.set(d, (p = new Path2D(d))); return p; };
const ICON = { // nét 24×24
  plus: 'M12 5v14M5 12h14', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4', bell: 'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20h4', panel: 'M4 5h16v14H4zM10 5v14', phone: 'M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z', monitor: 'M3 5h18v11H3zM8 20h8M12 16v4', up: 'M12 19V5M6 11l6-6 6 6', stop: 'M7 7h10v10H7z', check: 'M5 12.500l4.500 4.500L19 7.500', x: 'M6 6l12 12M18 6L6 18', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', users: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM3 20a6 6 0 0 1 12 0M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500a6 6 0 0 1 3 5.500', file: 'M6 3h8l4 4v14H6zM14 3v4h4', gear: 'M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100', down: 'M6 9l6 6 6-6', right: 'M9 6l6 6-6 6', left: 'M15 6l-6 6 6 6', shield: 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5', video: 'M3 7h12v10H3zM15 11l6-3.500v9L15 13', link: 'M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 6 6l1-1', mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3ZM6 12a6 6 0 0 0 12 0M12 18v3', chat: 'M4 5h16v11H9l-5 4z', key: 'M8 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 12h9M18 12v4', brain: 'M5 4h14v16H5zM9 8h6M9 12h6M9 16h3', warn: 'M12 4l9 16H3zM12 10v4M12 17v.5', home: 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6', spark: 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', moon: 'M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10Z', app: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM17 13v7M13.500 16.500h7',
};
function icon(n, x, y, size, color, lw = 1.9) { const c = S.ctx; c.save(); c.translate(x - size / 2, y - size / 2); c.scale(size / 24, size / 24); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(path(ICON[n])); c.restore(); }
const LOGO_COLOR = { zalo: '#0068FF', telegram: '#2AABEE', gmail: '#EA4335', googlesheets: '#1E9E5A', googlecalendar: '#4285F4', googledrive: '#1FA463', googledocs: '#4285F4', slack: '#8A3D8C', whatsapp: '#25D366', notion: '#8a8a8a', openai: '#10A37F', claude: '#D97757', googlegemini: '#5B8DEF' };
function logo(n, x, y, size, color) { const c = S.ctx; c.save(); c.translate(x - size / 2, y - size / 2); c.scale(size / 24, size / 24); c.fillStyle = color || LOGO_COLOR[n] || S.th.ink; c.fill(path(LOGO[n]), 'evenodd'); c.restore(); }
function logoTile(n, x, y, size) { box(x - size / 2, y - size / 2, size, size, size * 0.26, '#FFFFFF', 'rgba(0,0,0,.10)'); logo(n, x, y, size * 0.6); }
function wordmark(x, y, h, color) { const c = S.ctx, k = h / 93.5; c.save(); c.translate(x + 0.3 * k, y - 10.1 * k); c.scale(k, k); c.fillStyle = color; c.fill(path(WORDMARK.letters)); c.translate(275.9, 47.1); c.fillStyle = PAL.olive; c.fill(path(WORDMARK.leaf)); c.restore(); return 313.2 * k; }

// ---------- linh vật VNBot ----------
const BODY = { sen: '#F1A4A4', chung: '#93A460', non: '#93A460', aodai: '#F3E1C9', ran: '#4D5A80', suong: '#A9C8EC', longden: '#C8322B', tre: '#F2B705' };
const mascotImg = new Map();
async function loadMascot(shape, color) {
  const key = shape + color; if (mascotImg.has(key)) return;
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ART[shape].svg.replace(/var\(--body,#[0-9A-Fa-f]+\)/g, color).replace(/var\(--[\w-]+,(#[0-9A-Fa-f]+)\)/g, '$1'));
  await im.decode();
  const steps = [512, 128, 48].map((s) => { const c = mkCanvas(s, s); c.getContext('2d').drawImage(im, 0, 0, s, s); return c; });
  mascotImg.set(key, steps);
}
/** o: {color, hop: 0..1, look: -1..1, squash, seed, shadow, happy} */
function mascot(shape, x, y, size, o = {}) {
  const color = o.color || BODY[shape], im = mascotImg.get(shape + color); if (!im) return;
  const c = S.ctx, seed = o.seed ?? shape.length, t = S.t;
  const breathe = Math.sin(t * 2.4 + seed) * 0.012, sq = (o.squash || 0) + breathe;
  const hop = (o.hop || 0) * size * 0.2;
  if (o.shadow !== false && size > 60) { c.fillStyle = `rgba(0,0,0,${0.22 - hop / size * 0.5})`; c.beginPath(); c.ellipse(x, y + size * 0.35, size * 0.29 * (1 - hop / size), size * 0.032, 0, 0, 7); c.fill(); }
  c.save(); c.translate(x, y + size * 0.34 - hop); c.rotate(o.rot || 0); c.scale(1 + sq * 0.8, 1 - sq);
  const pick = size > 200 ? im[0] : size > 60 ? im[1] : im[2];
  c.imageSmoothingQuality = 'high'; c.drawImage(pick, -size / 2, -size * 0.84, size, size);
  const cyc = (t + seed * 1.37) % 3.7, bl = cyc < 0.16 ? 1 - Math.sin((cyc / 0.16) * Math.PI) * 0.92 : 1, k = size / 256;
  c.fillStyle = '#000';
  for (const [ex, ey] of ART[shape].eyes) {
    const X = (ex - 128 + (o.look || 0) * 9) * k, Y = ey * k - size * 0.84;
    if (o.happy) { c.strokeStyle = '#000'; c.lineWidth = 6.5 * k; c.lineCap = 'round'; c.beginPath(); c.arc(X + 6 * k, Y + 15 * k, 9 * k, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); }
    else { const h = 22 * k * bl; c.beginPath(); c.roundRect(X, Y + (22 * k - h) / 2, 12 * k, h, Math.min(6 * k, h / 2)); c.fill(); }
  }
  c.restore();
}

// ---------- phối cảnh 3D bằng WebGL ----------
const GLW = { c: null, gl: null, ok: null };
function glInit() {
  if (GLW.ok !== null) return GLW.ok;
  const c = mkCanvas(1920, 1920), gl = c.getContext('webgl2', { premultipliedAlpha: true, preserveDrawingBuffer: true, alpha: true, antialias: false });
  if (!gl) return (GLW.ok = false);
  const sh = (ty, s) => { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 a; uniform vec4 q[4]; uniform vec2 r; out vec2 v; void main(){ int i=int(a.x+a.y*2.0+.5); vec4 s=q[i]; v=a; gl_Position=vec4((s.x/r.x*2.0-s.w), (s.w-s.y/r.y*2.0), 0.0, s.w); }`));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float; in vec2 v; uniform sampler2D t; uniform float g; out vec4 o; void main(){ vec4 c=texture(t,v); float s=smoothstep(.0,.5,1.0-abs((v.x+v.y*.45)-g)*2.6)*.05; o=c+vec4(vec3(s)*c.a,0.0); }`));
  gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); gl.useProgram(p);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  Object.assign(GLW, { c, gl, uq: gl.getUniformLocation(p, 'q'), ur: gl.getUniformLocation(p, 'r'), ug: gl.getUniformLocation(p, 'g') });
  return (GLW.ok = true);
}
/** Chiếu điểm (x,y) trong thẻ w×h ra màn hình, trả về [X·W, Y·W, 0, W]. */
function project(o, w, h, x, y) {
  const s = o.s ?? 1, px = (x - w / 2) * s, py = (y - h / 2) * s, D = 2100;
  const cx = Math.cos(o.rx || 0), sx = Math.sin(o.rx || 0), cy = Math.cos(o.ry || 0), sy = Math.sin(o.ry || 0), cz = Math.cos(o.rz || 0), sz = Math.sin(o.rz || 0);
  const x0 = px * cz - py * sz, y0 = px * sz + py * cz;
  const x1 = x0 * cy, z1 = -x0 * sy, y2 = y0 * cx - z1 * sx, z2 = y0 * sx + z1 * cx;
  const W = (D - z2) / D; return [o.x * W + x1, o.y * W + y2, 0, W];
}
const layers = [];
let layerDepth = 0;
/** Vẽ một thẻ w×h (đơn vị riêng), đặt tâm tại o.x, o.y với tỉ lệ o.s và góc nghiêng rx, ry, rz.
 *  Nghiêng gần 0 thì vẽ thẳng cho chữ sắc nét, còn lại đi qua WebGL. */
function card3d(o, w, h, fn) {
  const a = o.a ?? 1; if (a <= 0.003) return;
  const c = S.ctx, prevMat = S.mat;
  const flat = Math.abs(o.rx || 0) + Math.abs(o.ry || 0) < 0.004;
  if (flat || !glInit()) {
    c.save(); c.globalAlpha *= a; c.translate(o.x, o.y); c.rotate(o.rz || 0); c.scale(o.s ?? 1, o.s ?? 1); c.translate(-w / 2, -h / 2); fn(); c.restore(); return;
  }
  const pad = 70, ss = Math.min(1.35, Math.max(0.6, (o.s ?? 1) * 1.15)), LW = Math.ceil((w + pad * 2) * ss), LH = Math.ceil((h + pad * 2) * ss);
  let L = layers[layerDepth]; if (!L || L.width !== LW || L.height !== LH) L = layers[layerDepth] = mkCanvas(LW, LH);
  const g = L.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, LW, LH); g.setTransform(ss, 0, 0, ss, pad * ss, pad * ss);
  S.mat = (X, Y) => { const v = project(o, w, h, X / ss - pad, Y / ss - pad); return [v[0] / v[3], v[1] / v[3]]; };
  layerDepth++; S.ctx = g; fn(); S.ctx = c; layerDepth--; S.mat = prevMat;
  const gl = GLW.gl; if (GLW.c.width !== S.W || GLW.c.height !== S.H) { GLW.c.width = S.W; GLW.c.height = S.H; }
  gl.viewport(0, 0, S.W, S.H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, L); gl.generateMipmap(gl.TEXTURE_2D);
  const q = [[-pad, -pad], [w + pad, -pad], [-pad, h + pad], [w + pad, h + pad]].flatMap(([x, y]) => project(o, w, h, x, y));
  gl.uniform4fv(GLW.uq, new Float32Array(q)); gl.uniform2f(GLW.ur, S.W, S.H); gl.uniform1f(GLW.ug, o.gloss ?? -3);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  c.save(); c.globalAlpha *= a; c.drawImage(GLW.c, 0, 0); c.restore();
}

// ---------- vùng bấm ----------
/** Ghi lại vị trí nút trên màn hình thật (đã qua mọi phép biến đổi). */
function hit(id, x, y, w, h) {
  if (!id) return;
  const m = S.ctx.getTransform(), cx = x + w / 2, cy = y + h / 2;
  let X = m.a * cx + m.c * cy + m.e, Y = m.b * cx + m.d * cy + m.f;
  if (S.mat) [X, Y] = S.mat(X, Y);
  S.hits[id] = [X, Y];
}
/** Độ lún của nút khi con trỏ bấm vào id: 0..1 */
function press(id) { let k = 0; for (const c of S.clicks) if (c.id === id) { const d = S.t - c.t; if (d > -0.1 && d < 0.32) k = Math.max(k, d < 0 ? 1 + d / 0.1 : 1 - d / 0.32); } return k; }
const clickedAt = (id) => { const c = S.clicks.find((c) => c.id === id && !c.move); return c ? c.t : Infinity; };

// ---------- nền ----------
const bgCache = new Map();
function background(drift = 0) {
  const { W, H, th } = S, c = S.ctx, key = th.name + W + H;
  let L = bgCache.get(key);
  if (!L) {
    L = mkCanvas(W, H); const g = L.getContext('2d');
    const gr = g.createLinearGradient(0, 0, W * 0.6, H); gr.addColorStop(0, th.bg0); gr.addColorStop(1, th.bg1); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // hoa văn lạt bánh chưng: những ô vuông đan rất mờ
    g.strokeStyle = th.dot; g.lineWidth = 1.5; const st = 90;
    for (let x = st / 2; x < W; x += st) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = st / 2; y < H; y += st) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // hạt mịn, tránh vằn màu khi nén video
    const n = mkCanvas(256, 256), ng = n.getContext('2d'), d = ng.createImageData(256, 256);
    for (let i = 0; i < d.data.length; i += 4) { const v = seeded(i) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 9; }
    ng.putImageData(d, 0, 0); g.fillStyle = g.createPattern(n, 'repeat'); g.fillRect(0, 0, W, H);
    bgCache.set(key, L);
  }
  c.drawImage(L, 0, 0);
  let G = bgCache.get('glow' + th.name);
  if (!G) { G = mkCanvas(256, 256); const g = G.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128); const a = th.name === 'dark' ? 0.30 : 0.38; r.addColorStop(0, `rgba(${th.glow},${a})`); r.addColorStop(0.5, `rgba(${th.glow},${a * 0.32})`); r.addColorStop(1, `rgba(${th.glow},0)`); g.fillStyle = r; g.fillRect(0, 0, 256, 256); bgCache.set('glow' + th.name, G); }
  const t = S.t + drift, R = Math.max(W, H) * 0.95;
  c.drawImage(G, W * (0.78 + Math.sin(t * 0.17) * 0.08) - R / 2, H * (0.12 + Math.cos(t * 0.13) * 0.06) - R / 2, R, R);
  c.drawImage(G, W * (0.12 + Math.cos(t * 0.11) * 0.07) - R / 2, H * (0.95 + Math.sin(t * 0.15) * 0.05) - R / 2, R, R);
}

// ---------- con trỏ ----------
function drawCursor(ep) {
  const fmt = S.P ? 'p' : 'l', t = S.t;
  for (const seg of ep.cursorSegs) {
    if (t < seg.t0 || t > seg.t1) continue;
    const ks = seg.keys.map((k) => ({ t: k.t, p: k.pt[fmt], c: !k.move })).filter((k) => k.p); if (!ks.length) continue;
    let p; const st = [S.W * (S.P ? 0.86 : 0.8), S.H * (S.P ? 0.72 : 0.84)];
    let i = ks.findIndex((k) => t < k.t); if (i < 0) i = ks.length;
    if (i === ks.length) p = ks[i - 1].p;
    else {
      const A = i ? ks[i - 1] : { t: seg.t0, p: st }, B = ks[i], d = B.t - A.t, dur = Math.min(d, 0.95), k = E.io((t - (B.t - 0.08 - dur)) / dur);
      const nx = B.p[1] - A.p[1], ny = A.p[0] - B.p[0], arc = Math.sin(k * Math.PI) * 0.07;
      p = [lerp(A.p[0], B.p[0], k) + nx * arc, lerp(A.p[1], B.p[1], k) + ny * arc];
    }
    const a = env(t, seg.t0, seg.t1, 0.3, 0.3), c = S.ctx, k = S.P ? 1.35 : 1.15;
    let dn = 0; for (const q of ks) if (q.c) { const d = t - q.t; if (d > -0.08 && d < 0.22) dn = Math.max(dn, d < 0 ? 1 + d / 0.08 : 1 - d / 0.22); if (d >= 0 && d < 0.6) { const r = E.out(d / 0.6); c.strokeStyle = `rgba(233,190,75,${(1 - r) * a})`; c.lineWidth = 6 * (1 - r) + 1; c.beginPath(); c.arc(q.p[0], q.p[1], 12 + r * 62, 0, 7); c.stroke(); } }
    withAlpha(a, () => at(p[0], p[1], k * (1 - dn * 0.16), () => {
      const d = 'M0 0 L0 31 L7.600 24.200 L12.600 35.600 L18.200 33.100 L13.300 22 L23.300 21.200 Z';
      c.save(); c.translate(2, 5); c.fillStyle = 'rgba(0,0,0,.28)'; c.fill(path(d)); c.restore();
      c.fillStyle = '#fff'; c.strokeStyle = '#111'; c.lineWidth = 2.2; c.lineJoin = 'round'; c.fill(path(d)); c.stroke(path(d));
    }));
  }
}

// ---------- phụ đề ----------
function drawCaption(ep) {
  const { W, H, P, t } = S, cue = ep.cues.find((c) => t >= c.t0 && t < c.t1 + 0.12); if (!cue) return;
  const size = P ? 47 : 41, max = P ? 930 : 1420, a = env(t, cue.t0, cue.t1 + 0.12, 0.18, 0.14), ls = wrap(cue.text, size, 700, (cue.bal ||= {})[size] ??= balance(cue.text, size, 700, max)), lh = size * 1.42, h = ls.length * lh + 30, w = linesW(ls) + 64;
  if (S.issues && ls.length > (P ? 3 : 2)) S.issues.add('phụ đề quá dài: ' + cue.text);
  const y = P ? 1500 : H - 36 - h, x = W / 2, c = S.ctx;
  withAlpha(a, () => {
    box(x - w / 2, y, w, h, 24, 'rgba(12,13,8,.86)');
    const words = ls.flat(), tot = words.reduce((s, r) => s + sylOf(r.s), 0); let acc = 0; const pos = prog(t, cue.t0, cue.t1 - 0.1) * tot;
    ls.forEach((l, i) => { let cx = x - linesW([l]) / 2; for (const r of l) { const n = sylOf(r.s), on = pos >= acc, now = on && pos < acc + n; acc += n; c.font = fstr(size, 700); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = now ? '#F4D06F' : on ? '#FFFFFF' : 'rgba(255,255,255,.56)'; c.fillText(r.s, cx, y + 15 + lh * (i + 0.5)); cx += r.w; } });
  });
}

// ---------- thời lượng lời đọc ----------
const SAY = { VNBot: 3, 'vnbot.run': 5, 'app.vnbot.run': 7, Gmail: 2, Google: 2, Calendar: 3, Sheets: 1, Excel: 2, Telegram: 3, Slack: 1, WhatsApp: 2, KiotViet: 3, Sapo: 2, Zalo: 2, AI: 2, API: 3, OA: 2, catalog: 3, Marketing: 3, Aimie: 2, Zoom: 1, Microsoft: 3, Teams: 1, 'Recall.ai': 4, token: 2, plugin: 2, chat: 1, file: 1, link: 1, Meet: 1 };
function sylOf(w) { const b = w.trim().replace(/[.,!?:;"“”()]+$/g, '').replace(/^["“(]+/, ''); if (!b) return 0; if (SAY[b]) return SAY[b]; if (/^\d/.test(b)) return Math.max(1, b.replace(/\D/g, '').length); return 1; }
const sylCount = (s) => s.split(/\s+/).reduce((n, w) => n + sylOf(w), 0);
const RATE = 3.7; // âm tiết mỗi giây, nhịp nói miền Nam vừa phải

// ---------- dựng tập ----------
/** def: {no, slug, title, sub, theme, cues: [[id, text, nghỉ thêm]], build(T) → {scenes, cursor}} */
function buildEpisode(def) {
  const T = {}; let t = def.lead ?? 0.7; const cues = [];
  for (const [id, text, pause = 0] of def.cues) {
    const d = Math.max(1.5, sylCount(text) / RATE + 0.32);
    const c = { id, text, t0: Math.round(t * 20) / 20, t1: Math.round((t + d) * 20) / 20 }; cues.push(c);
    T[id] = c.t0; T[id + '_'] = c.t1; t = c.t1 + 0.42 + pause;
  }
  const dur = Math.ceil((t + (def.tail ?? 2.1)) * 10) / 10; T.end = dur;
  const b = def.build(T), ep = { ...def, cues, T, dur, scenes: b.scenes, cursor: b.cursor || [], sfx: b.sfx || [] };
  const segs = []; for (const k of ep.cursor) { k.pt = {}; if (!segs.length || k.seg || k.t - segs[segs.length - 1].keys.at(-1).t > 5) segs.push({ keys: [] }); segs.at(-1).keys.push(k); }
  for (const s of segs) { s.t0 = s.keys[0].t - 1.15; s.t1 = s.keys.at(-1).t + 0.95; } ep.cursorSegs = segs;
  return ep;
}
function drawScenes(ep) { for (const s of ep.scenes) if (S.t >= s.t0 && S.t < s.t1) s.draw(S.t, s); }
function setup(ctx, fmt, theme) { S.P = fmt === 'p'; S.W = S.P ? 1080 : 1920; S.H = S.P ? 1920 : 1080; S.ctx = ctx; S.th = THEMES[theme]; S.ui = THEMES[theme === 'dark' ? 'light' : 'dark']; S.mat = null; S.hits = {}; S.zoom = 1; }
/** Vẽ bằng bảng màu của app (ngược sáng tối với sân khấu để cửa sổ nổi bật). */
function inUi(fn) { const p = S.th; S.th = S.ui; fn(); S.th = p; }
/** Tìm sẵn vị trí mọi nút sẽ bấm, bằng cách vẽ thử đúng thời điểm bấm. */
function resolveCursor(ep) {
  const c = mkCanvas(1920, 1920).getContext('2d');
  for (const fmt of ['l', 'p']) for (const k of ep.cursor) {
    setup(c, fmt, ep.theme || 'dark'); S.t = k.t - 0.02; S.clicks = ep.cursor; c.setTransform(1, 0, 0, 1, 0, 0); drawScenes(ep);
    const h = S.hits[k.id]; if (h) k.pt[fmt] = h; else (ep.missing ||= []).push(`${fmt}:${k.id}@${k.t.toFixed(2)}`);
  }
}
function renderFrame(ctx, ep, t, o) {
  setup(ctx, o.fmt, o.theme || ep.theme || 'dark'); S.t = clamp(t, 0, ep.dur - 0.001); S.clicks = ep.cursor;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; background(ep.no * 7);
  drawScenes(ep); drawBug(ep); drawCursor(ep); if (o.cc !== false) drawCaption(ep);
  const f = Math.max(1 - prog(S.t, 0, 0.35), prog(S.t, ep.dur - 0.4, ep.dur)); if (f > 0) { ctx.fillStyle = `rgba(10,11,7,${f})`; ctx.fillRect(0, 0, S.W, S.H); }
}
function drawBug(ep) {
  const { P, W, t, th } = S, o0 = ep.scenes.at(-1).t0, b0 = ep.bumpT || [0, 0], a = env(t, 1, o0, 0.5, 0.3) * 0.92 * (1 - prog(S.zoom, 1.02, 1.08)) * (t > b0[0] && t < b0[1] ? 0 : 1); if (a <= 0) return;
  withAlpha(a, () => { const y = P ? 74 : 36, x = P ? 60 : 56; const w = wordmark(x, y, 30, th.title); tx('Tập ' + String(ep.no).padStart(2, '0') + '/10', x + w + 18, y + 19, 22, th.dim, 600); });
}
