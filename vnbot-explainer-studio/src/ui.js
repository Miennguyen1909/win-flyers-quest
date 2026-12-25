/* VNBot Video Studio: bộ phận giao diện
 * Bố cục, nhãn nút và màu lấy theo app VNBot (apps/web, packages/ui-tokens, packages/i18n/locales/vi). */
'use strict';

const nf = (n) => Math.round(n).toLocaleString('vi-VN');
/** Số nhảy từ a tới b trong khoảng thời gian t0..t0+d. */
const count = (a, b, t0, d = 1.2) => lerp(a, b, E.expo(prog(S.t, t0, t0 + d)));

// ---------- nút ----------
/** Bề rộng nút, chừa đủ chỗ cho cả nhãn trước và sau khi bấm. */
const btnW = (b, sz = b.sz || 15) => b.w || Math.max(mw(b.s, sz, 600), b.doneS ? mw(b.doneS, sz, 600) : 0) + (b.ic ? 22 : 0) + 30;
function button(x, y, h, b) {
  const th = S.th, sz = b.sz || 15, ic = b.ic ? 22 : 0, w = btnW(b), k = press(b.id), kind = b.kind || 'sec';
  const on = clickedAt(b.id) <= S.t && b.doneS; const label = on ? b.doneS : b.s;
  const fill = { prim: th.prim, sec: th.soft, out: null, ghost: null, danger: null }[kind], ink = { prim: th.primInk, danger: th.bad }[kind] || th.ink;
  at(x + w / 2, y + h / 2, 1 - k * 0.06, () => {
    box(-w / 2, -h / 2, w, h, 11, fill, kind === 'out' ? th.field : null, 1.2);
    if (k) withAlpha(k * 0.35, () => box(-w / 2, -h / 2, w, h, 11, kind === 'prim' ? '#fff' : PAL.olive));
    if (b.ic) icon(b.ic, -w / 2 + 22, 0, 17, ink);
    tx(label, ic / 2, 0.5, sz, ink, 600, 'center', w - ic - 12);
  });
  hit(b.id, x, y, w, h); return w;
}
function toggle(x, y, on) { const th = S.th; box(x, y, 40, 23, 12, on > 0.5 ? th.prim : th.field); S.ctx.fillStyle = '#fff'; S.ctx.beginPath(); S.ctx.arc(x + 11.5 + on * 17, y + 11.5, 8.8, 0, 7); S.ctx.fill(); }
const flip = (id, was = 0) => { const c = clickedAt(id); return S.t < c ? was : lerp(was, 1 - was, E.out((S.t - c) / 0.22)); };

// ---------- các dòng xếp chồng: dùng cho bảng bên, hộp thoại, thẻ ----------
const ROW = {
  h: { h: (r, w) => paraH(r.s, r.sz || 20, 700, w - (r.x ? 40 : 0), 1.35), d(r, x, y, w) { para(r.s, r.al === 'c' ? x + w / 2 : x, y, r.sz || 20, S.th.ink, 700, w - (r.x ? 40 : 0), 1.35, r.al === 'c' ? 'center' : 'left'); if (r.x) icon('x', x + w - 10, y + 13, 19, S.th.mut); } },
  p: { h: (r, w) => paraH(r.s, r.sz || 15, r.w || 400, w, 1.45), d(r, x, y, w) { para(r.s, x, y, r.sz || 15, S.th[r.c || 'mut'], r.w || 400, w, 1.45); } },
  g: { h: (r) => r.h || 10, d() {} },
  div: { h: () => 15, d(r, x, y, w) { S.ctx.fillStyle = S.th.line; S.ctx.fillRect(x, y + 7, w, 1); } },
  in: {
    h: (r) => (r.label ? 25 : 0) + (r.lines ? r.lines * 22 + 22 : 42) + 4,
    d(r, x, y, w) {
      const th = S.th, H = r.lines ? r.lines * 22 + 22 : 42; if (r.label) { tx(r.label, x, y + 10, 14, th.mut, 600); y += 25; }
      const n = r.t === undefined ? Infinity : Math.max(0, Math.floor((S.t - r.t) * (r.cps || 26))), val = r.val || '', act = r.t !== undefined && S.t > r.t - 0.35 && S.t < r.t + val.length / (r.cps || 26) + 0.8;
      box(x, y, w, H, 11, null, act ? th.prim : th.field, act ? 2.2 : 1.2);
      if (r.ic) icon(r.ic, x + 20, y + 21, 17, th.mut);
      const px = x + (r.ic ? 38 : 14);
      if (!n || !val) tx(r.ph || '', px, y + 21.5, 15, th.faint, 400);
      else if (r.lines) para(val, px, y + 10, 15, th.ink, 400, w - 28, 22 / 15, 'left', n);
      else { const s = val.slice(0, n); const ww = tx(s, px, y + 21.5, 15, th.ink, 500, 'left', w - (px - x) - 10); if (act && Math.sin(S.t * 9) > -0.3) { S.ctx.fillStyle = th.prim; S.ctx.fillRect(px + ww + 2, y + 12, 2, 19); } }
      hit(r.id, x, y, w, H);
    },
  },
  btns: { h: () => 42, d(r, x, y, w) { if (r.left) tx(r.left, x + 4, y + 21, 15, S.th.ink, 600); const ws = r.list.map((b) => btnW(b)), tot = ws.reduce((a, b) => a + b + 9, -9); let cx = r.al === 'r' ? x + w - tot : r.al === 'c' ? x + (w - tot) / 2 : x; r.list.forEach((b, i) => { button(cx, y + 1, 39, b); cx += ws[i] + 9; }); } },
  opt: {
    h: (r, w) => 14 + 21 + (r.d ? paraH(r.d, 13.5, 400, w - 58, 1.4) : 0) + 17,
    d(r, x, y, w) { const th = S.th, on = r.on ? r.on(S.t) : 0, H = ROW.opt.h(r, w) - 7, k = press(r.id); box(x, y, w, H, 12, on ? th.sel : th.soft, on ? th.prim : null, 1.8); if (k) withAlpha(k * 0.25, () => box(x, y, w, H, 12, th.prim)); const c = S.ctx; c.strokeStyle = on ? th.prim : th.field; c.lineWidth = on ? 6 : 1.6; c.beginPath(); c.arc(x + 23, y + 23, on ? 6.5 : 8.5, 0, 7); c.stroke(); tx(r.s, x + 44, y + 23, 15.5, th.ink, 700); if (r.d) para(r.d, x + 44, y + 35, 13.5, th.mut, 400, w - 58, 1.4); hit(r.id, x, y, w, H); },
  },
  li: {
    h: (r) => (r.d ? 58 : 48),
    d(r, x, y, w) {
      const th = S.th, H = ROW.li.h(r) - 6, k = press(r.id), hl = r.on ? r.on(S.t) : 0; if (hl || k) withAlpha(Math.max(hl, k), () => box(x - 8, y, w + 16, H, 11, th.sel));
      let px = x; const my = y + H / 2;
      if (r.logo) { logoTile(r.logo, x + 18, my, 35); px += 48; } else if (r.mas) { mascot(r.mas, x + 19, my, 41, { shadow: false }); px += 48; } else if (r.av) { S.ctx.fillStyle = r.c || PAL.cham; S.ctx.beginPath(); S.ctx.arc(x + 18, my, 17, 0, 7); S.ctx.fill(); tx(r.av, x + 18, my + 0.5, 14, '#fff', 700, 'center'); px += 47; } else if (r.ic) { icon(r.ic, x + 11, my, 20, r.icc ? th[r.icc] : th.mut); px += 34; }
      let rw = 0; const R = r.r;
      if (R) {
        const s = R.at !== undefined && S.t >= R.at ? R.s2 : R.s;
        if (R.kind === 'tog') { rw = 44; toggle(x + w - 40, my - 11.5, R.on(S.t)); hit(R.id, x + w - 40, my - 11, 40, 23); }
        else if (R.kind === 'txt') { rw = tx(s, x + w, my, 14.5, R.c ? th[R.c] : th.mut, 600, 'right') + 10; }
        else if (R.kind === 'badge') { const c = th[R.at !== undefined && S.t >= R.at ? R.c2 : R.c || 'ok']; rw = mw(s, 13, 700) + 22; box(x + w - rw, my - 13, rw, 26, 13, th.soft); tx(s, x + w - rw / 2, my + 0.5, 13, c, 700, 'center'); rw += 8; }
        else { rw = mw(R.s, 14, 600) + 28; button(x + w - rw, my - 17, 34, { sz: 14, w: rw, ...R }); rw += 10; }
      }
      const mx = w - (px - x) - rw; tx(r.s, px, r.d ? y + 17 : my + 0.5, 15.5, th.ink, 600, 'left', mx); if (r.d) tx(r.d, px, y + 38, 13.5, th[r.dc || 'mut'], 400, 'left', mx); hit(r.id, x, y, w, H);
    },
  },
  tb: {
    h: (r) => (r.head ? 32 : 0) + r.rows.length * 33 + 6,
    d(r, x, y, w) {
      const th = S.th, cx = []; let a = 0; for (const f of r.cols) { cx.push(a); a += f * w; } const cell = (s, i, yy, c, wt) => { const num = r.num && r.num.includes(i); tx(s, x + cx[i] + (num ? r.cols[i] * w - 12 : 12), yy, 14.5, c, wt, num ? 'right' : 'left', r.cols[i] * w - 18); };
      box(x, y, w, ROW.tb.h(r) - 6, 10, th.name === 'dark' ? 'rgba(255,255,255,.03)' : '#fff', th.line);
      if (r.head) { r.head.forEach((s, i) => cell(s, i, y + 17, th.mut, 700)); y += 32; }
      r.rows.forEach((row, j) => { const c = Array.isArray(row) ? row : row.c, ta = row.t ?? r.t0 ?? 0, k = E.out((S.t - ta) / 0.4); S.ctx.fillStyle = th.line; S.ctx.fillRect(x, y, w, 1); if (k > 0) { const hk = row.hl !== undefined ? env(S.t, row.hl, row.hl2 ?? row.hl + 2.4, 0.25, 0.4) : 0; if (hk > 0) withAlpha(hk, () => { box(x + 2, y + 2, w - 4, 30, 7, row.bad ? 'rgba(220,60,60,.18)' : th.sel); }); withAlpha(k, () => at((1 - k) * 18, 0, 1, () => c.forEach((s, i) => cell(s, i, y + 17.5, row.bad && i === r.cols.length - 1 ? th.bad : th.ink, i ? 500 : 600)))); } y += 33; });
    },
  },
  bar: { h: () => 47, d(r, x, y, w) { const th = S.th, k = r.val * E.out((S.t - r.t0) / 1.1); tx(r.s, x, y + 10, 14.5, th.ink, 600); tx(typeof r.r === 'function' ? r.r(S.t) : r.r, x + w, y + 10, 14.5, th.mut, 600, 'right'); box(x, y + 24, w, 10, 5, th.soft); if (k > 0.01) box(x, y + 24, w * k, 10, 5, r.c || th.prim); } },
  tabs: { h: () => 47, d(r, x, y, w) { let cx = x; const th = S.th; r.list.forEach((s, i) => { const id = r.ids && r.ids[i], on = r.on(S.t) === i, bw = mw(s, 14.5, 600) + 26, k = press(id); box(cx, y, bw, 34, 17, on ? th.ink : th.soft); if (k) withAlpha(k * 0.3, () => box(cx, y, bw, 34, 17, th.prim)); tx(s, cx + bw / 2, y + 17.5, 14.5, on ? th.win : th.ink, 600, 'center'); hit(id, cx, y, bw, 34); cx += bw + 8; }); } },
  mas: { h: (r) => r.sz || 112, d(r, x, y, w) { const s = r.sz || 112; mascot(r.shape(S.t), x + w / 2, y + s * 0.53, s, { color: r.color(S.t), hop: r.hop ? r.hop(S.t) : 0 }); } },
  looks: { h: () => 112, d(r, x, y, w) { const th = S.th, cw = w / 4; r.list.forEach((s, i) => { const cx = x + cw * (i % 4 + 0.5), cy = y + 26 + Math.floor(i / 4) * 54, on = r.on(S.t) === i; if (on) box(cx - 25, cy - 25, 50, 50, 13, null, th.prim, 2.4); mascot(s, cx, cy + 1, 45, { shadow: false, color: r.color }); hit(r.ids && r.ids[i], cx - 25, cy - 25, 50, 50); }); } },
  pal: { h: () => 82, d(r, x, y, w) { const c = S.ctx, cw = w / 6; c.fillStyle = S.th.line; c.fillRect(x, y, w, 1); r.list.forEach((s, i) => { const cx = x + cw * (i % 6 + 0.5), cy = y + 24 + Math.floor(i / 6) * 33; c.fillStyle = s; c.strokeStyle = S.th.line; c.lineWidth = 1.2; c.beginPath(); c.arc(cx, cy, 11.5, 0, 7); c.fill(); c.stroke(); }); } },
  seg: {
    h: (r) => (r.d ? 84 : 48), d(r, x, y, w) {
      const th = S.th, on = r.on(S.t), ws = r.list.map((s) => mw(s, 14, 600) + 24), tot = ws.reduce((a, b) => a + b, 8); tx(r.s, x, y + 19, 15.5, th.ink, 600); let cx = x + w - tot; box(cx, y, tot, 38, 11, th.soft); cx += 4;
      r.list.forEach((s, i) => { const id = r.ids[i]; if (on === i) box(cx, y + 4, ws[i], 30, 8, th.name === 'dark' ? '#4A4C45' : '#fff', th.line, 1); if (press(id)) withAlpha(press(id) * 0.3, () => box(cx, y + 4, ws[i], 30, 8, th.prim)); tx(s, cx + ws[i] / 2, y + 19.5, 14, on === i ? th.ink : th.mut, 600, 'center'); hit(id, cx, y + 4, ws[i], 30); cx += ws[i]; });
      if (r.d) para(r.d[on], x, y + 45, 14, th.mut, 400, w, 1.35);
    },
  },
  screen: { h: (r) => r.h || 150, d(r, x, y, w) { const H = r.h || 150; box(x, y, w, H, 13, '#10130B'); S.ctx.save(); rr(x + 10, y + 10, w - 20, H - 20, 7); S.ctx.clip(); S.ctx.fillStyle = '#F6F4EC'; S.ctx.fillRect(x + 10, y + 10, w - 20, H - 20); S.ctx.fillStyle = '#E4DCCB'; S.ctx.fillRect(x + 10, y + 10, w - 20, 20); ['#C8322B', '#E9BE4B', '#93A460'].forEach((c, i) => { S.ctx.fillStyle = c; S.ctx.beginPath(); S.ctx.arc(x + 22 + i * 12, y + 20, 3.6, 0, 7); S.ctx.fill(); }); r.draw(x + 10, y + 30, w - 20, H - 40); S.ctx.restore(); hit(r.id, x, y, w, H); } },
  fn: { h: (r) => r.h, d(r, x, y, w) { r.d(x, y, w); } },
};
const rowOn = (r) => (r.until === undefined || S.t < r.until) && (r.from === undefined || S.t >= r.from);
const rowsH = (rows, w) => rows.reduce((a, r) => a + (rowOn(r) ? ROW[r.k].h(r, w) : 0), 0);
function drawRows(rows, x, y, w) {
  for (const r of rows) { if (!rowOn(r)) continue; const h = ROW[r.k].h(r, w), k = r.t0 === undefined || r.k === 'bar' || r.k === 'tb' ? 1 : E.out((S.t - r.t0) / 0.4); if (k > 0) withAlpha(k, () => at(0, (1 - k) * 12, 1, () => ROW[r.k].d(r, x, y, w))); y += h; }
  return y;
}

const badge = (n, x, y, s) => { if (n === 'zalo' || n === 'telegram') { box(x - s / 2, y - s / 2, s, s, s * 0.28, LOGO_COLOR[n]); logo(n === 'telegram' ? 'telegram' : n, x, y, s * (n === 'zalo' ? 0.84 : 0.8), '#fff'); } else logo(n, x, y, s * 0.88); };

// ---------- các mục trong cuộc trò chuyện ----------
const dots = (x, y) => [0, 1, 2].forEach((i) => { const k = 0.35 + 0.65 * Math.max(0, Math.sin(S.t * 6 - i * 0.9)); withAlpha(k, () => { S.ctx.fillStyle = S.th.ok; S.ctx.beginPath(); S.ctx.arc(x + i * 11, y, 4, 0, 7); S.ctx.fill(); }); });
const askRows = (it) => [
  { k: 'fn', h: 58, d(x, y, w) { ROW.li.d({ logo: it.logo, ic: it.logo ? undefined : it.ic || 'shield', s: it.title, d: it.src }, x, y, w - 34); const c = S.ctx, id = it.id + ':more'; if (press(id)) box(x + w - 32, y + 2, 32, 30, 9, S.th.sel); c.fillStyle = S.th.mut; for (let i = -1; i < 2; i++) { c.beginPath(); c.arc(x + w - 16 + i * 7, y + 17, 2.3, 0, 7); c.fill(); } hit(id, x + w - 32, y + 2, 32, 30); } },
  ...(it.detail ? [{ k: 'p', s: it.detail, c: 'ink', sz: 15 }, { k: 'g', h: 10 }] : []),
  ...(it.rows || []),
  { k: 'btns', list: [{ s: 'Cho phép một lần', id: it.id + ':ok', kind: 'prim' }, { s: 'Từ chối', id: it.id + ':no', kind: 'out' }] },
  ...(it.menu ? [{ k: 'g', h: 8, from: clickedAt(it.id + ':more') + 0.1 }, { k: 'li', ic: 'shield', s: 'Luôn cho phép công cụ này', id: it.id + ':al', from: clickedAt(it.id + ':more') + 0.1, t0: clickedAt(it.id + ':more') + 0.1, on: () => 0.8 }, { k: 'li', ic: 'gear', s: 'Cài đặt phê duyệt…', from: clickedAt(it.id + ':more') + 0.1, t0: clickedAt(it.id + ':more') + 0.18 }] : []),
];
const draftRows = (it) => [
  { k: 'fn', h: 29, d(x, y, w) { badge(it.logo, x + 11, y + 11, 22); tx('Bản nháp ' + it.src, x + 28, y + 11.5, 14.5, S.th.mut, 700); } },
  { k: 'fn', h: 33, d(x, y, w) { const a = tx('Gửi tới', x, y + 12, 14, S.th.mut, 500); tx(it.to, x + a + 12, y + 12, 15, S.th.ink, 600); S.ctx.fillStyle = S.th.line; S.ctx.fillRect(x, y + 26, w, 1); } },
  { k: 'p', s: it.s, c: 'ink', sz: 16 }, { k: 'g', h: 12 },
  { k: 'btns', list: [{ s: 'Gửi', id: it.id + ':ok', kind: 'prim', w: 84 }, { s: 'Hủy bỏ', id: it.id + ':no', kind: 'sec' }] },
];
const BUB = 16.5;
const ITEM = {
  me: { h: (i, w) => paraH(i.s, BUB, 400, w * 0.72 - 36) + 24, d(i, x, y, w) { const mx = w * 0.72 - 36, ww = linesW(wrap(i.s, BUB, 400, mx)) + 36, h = ITEM.me.h(i, w); box(x + w - ww, y, ww, h, 19, S.th.me); para(i.s, x + w - ww + 18, y + 12, BUB, S.th.meInk, 400, mx); } },
  bot: {
    h: (i, w) => paraH(i.s, BUB, 400, w * 0.8 - 36) + 24, d(i, x, y, w) {
      const mx = w * 0.8 - 36, n = Math.floor((S.t - i.t) * (i.cps || 75)), ww = linesW(wrap(i.s, BUB, 400, mx)) + 36; box(x, y, ww, ITEM.bot.h(i, w), 19, S.th.bubble); para(i.s, x + 18, y + 12, BUB, S.th.ink, 400, mx, 1.45, 'left', n);
    },
  },
  ext: {
    h: (i, w) => paraH(i.s, BUB, 500, w * 0.78 - 36) + 50, d(i, x, y, w) {
      const mx = w * 0.78 - 36, ww = Math.max(linesW(wrap(i.s, BUB, 500, mx)), mw(i.who, 13.5, 700) + 30) + 36, h = ITEM.ext.h(i, w), c = LOGO_COLOR[i.logo]; box(x, y, ww, h, 19, S.th.win, c, 1.8); withAlpha(0.09, () => box(x, y, ww, h, 19, c)); badge(i.logo, x + 27, y + 22, 21); tx(i.who, x + 44, y + 22.5, 13.5, S.th.mut, 700); para(i.s, x + 18, y + 36, BUB, S.th.ink, 500, mx);
    },
  },
  tools: {
    h: (i) => 28 + i.list.reduce((a, q, j) => a + 27 * E.out((S.t - (i.t + 0.25 + (j * i.dur) / i.list.length)) / 0.3), 0),
    d(i, x, y) { const th = S.th, done = S.t >= i.t + i.dur; if (done) { icon('check', x + 9, y + 12, 17, th.ok, 2.6); tx(`Xong · ${i.list.length} công cụ`, x + 26, y + 12.5, 14, th.mut, 600); } else { dots(x + 5, y + 12.5); tx('Đang làm…', x + 40, y + 12.5, 14, th.mut, 600); } i.list.forEach((q, j) => { const t0 = i.t + 0.25 + (j * i.dur) / i.list.length, k = E.out((S.t - t0) / 0.3); withAlpha(k, () => at((1 - k) * -14, 0, 1, () => { const yy = y + 40 + j * 27; S.ctx.fillStyle = th.line; S.ctx.fillRect(x + 8, yy - 13, 2, 26); icon(q.ic || 'file', x + 30, yy, 16, th.mut); tx(q.s, x + 47, yy, 14.5, th.ink, 500); })); }); },
  },
  file: { h: (i) => i.files.length * 50 - 6, d(i, x, y, w) { i.files.forEach((f, j) => { const k = E.out((S.t - i.t - j * 0.18) / 0.35), ww = mw(f.s, 15, 600) + 66; withAlpha(k, () => at(x + w - ww, y + j * 50 + (1 - k) * 20, 1, () => { box(0, 0, ww, 43, 13, S.th.bubble, S.th.line); box(9, 7, 29, 29, 7, f.c || '#1E9E5A'); icon('file', 23.5, 21.5, 17, '#fff'); tx(f.s, 49, 22, 15, S.th.ink, 600); })); }); } },
  sys: { h: () => 24, d(i, x, y, w) { const tw = mw(i.s, 14, 600), r = i.ic ? 24 : 0; if (i.ic) icon(i.ic, x + w / 2 - tw / 2 - 5, y + 11, 17, S.th[i.c || 'mut'], 2.4); tx(i.s, x + w / 2 + r / 2, y + 11.5, 14, S.th[i.c || 'mut'], 600, 'center'); } },
  card: { h: (i, w) => rowsH(i.rows, Math.min(w, i.w || 440) - 40) + 32, d(i, x, y, w) { const ww = Math.min(w, i.w || 440), h = ITEM.card.h(i, w); shadow(x, y, ww, h, 18, 14, S.th.shadow * 0.5); box(x, y, ww, h, 18, S.th.name === 'dark' ? '#2B2C29' : '#fff', i.edge ? S.th[i.edge] : S.th.line, i.edge ? 2 : 1.2); drawRows(i.rows, x + 20, y + 16, ww - 40); } },
};
/** Thẻ duyệt và bản nháp: mở đủ nút, bấm xong thì thu lại còn một dòng kết quả. */
function decision(rowsOf, line, yes) {
  const F = (i, w) => ITEM.card.h({ rows: rowsOf(i), w: i.w || 440 }, w);
  const kOf = (i) => { const c = Math.min(clickedAt(i.id + ':ok'), clickedAt(i.id + ':no'), clickedAt(i.id + ':al')); return E.io((S.t - c - 0.35) / 0.4); };
  const two = (i, w) => mw(line(i) + ' · ' + yes, 15, 600) > w - 36;
  return { h: (i, w) => lerp(F(i, w), i.keep ? F(i, w) : two(i, w) ? 52 : 32, kOf(i)), d(i, x, y, w) {
    const k = kOf(i), no = clickedAt(i.id + ':no') < Infinity; withAlpha(1 - k * 1.6, () => ITEM.card.d({ rows: rowsOf(i), w: i.w || 440, edge: k > 0 ? null : 'prim' }, x, y, w));
    withAlpha(k * 2 - 1, () => { icon(no ? 'x' : 'check', x + 10, y + 15, 18, no ? S.th.bad : S.th.ok, 2.8); const st = no ? 'Đã từ chối' : yes; if (two(i, w)) { tx(line(i), x + 28, y + 15.5, 15, S.th.mut, 600, 'left', w - 30); tx(st, x + 28, y + 37, 14, S.th.mut, 500); } else tx(line(i) + ' · ' + st, x + 28, y + 15.5, 15, S.th.mut, 600, 'left', w - 30); });
  } };
}
ITEM.ask = decision(askRows, (i) => i.title.replace(/\?$/, ''), 'Đã cho phép một lần');
ITEM.draft = decision(draftRows, (i) => 'Bản nháp ' + i.src, 'Đã gửi');

function chatList(items, x, y, w, h) {
  const live = items.filter((i) => S.t >= i.t && (i.until === undefined || S.t < i.until)), gap = 13; let tot = 0; const hs = live.map((i) => { const v = (ITEM[i.k].h(i, w) + gap) * E.out((S.t - i.t) / 0.38); tot += v; return v; });
  const c = S.ctx; c.save(); c.beginPath(); c.rect(x - 14, y, w + 28, h); c.clip(); let yy = y + 12 - Math.max(0, tot + 14 - h);
  live.forEach((i, n) => { const a = S.t - i.t, k = i.k === 'tools' || i.k === 'sys' ? 1 : lerp(0.86, 1, spring(a, 2.4, 0.6)); if (yy + hs[n] > y - 20) withAlpha(a / 0.2, () => { const ox = i.k === 'me' || i.k === 'file' ? x + w : x; at(ox, yy, k, () => ITEM[i.k].d(i, ox === x ? 0 : -w, 0, w)); }); yy += hs[n]; });
  c.restore();
}

// ---------- cửa sổ app VNBot ----------
function sidebar(o, w, h) {
  const th = S.th, p = S.P; S.ctx.fillStyle = th.side; S.ctx.fillRect(0, 0, w, h); S.ctx.fillStyle = th.line; S.ctx.fillRect(w - 1, 0, 1, h);
  ['search', 'bell', 'panel', 'plus'].forEach((n, i) => { const x = w - 24 - (3 - i) * (p ? 44 : 35), k = n === 'plus' ? press('plus') : 0; if (k) box(x - 16, 11, 32, 32, 9, th.sel); icon(n, x, 27, p ? 21 : 18, th.mut); if (n === 'plus') hit('plus', x - 14, 13, 28, 28); });
  let y = 56;
  for (const r of o.side || []) {
    const k = r.t === undefined ? 1 : E.out((S.t - r.t) / 0.45); if (k <= 0) continue;
    if (r.k === 'sec') { withAlpha(k, () => { if (r.lock) icon('lock', 22, y + 12, 13, th.ink); tx(r.s, r.lock ? 33 : 15, y + 12.5, 11.5, th.ink, 700); icon('down', w - 20, y + 12, 14, th.mut); }); y += 29 * k; continue; }
    const H = p ? 62 : 54, on = r.on ? (typeof r.on === 'function' ? r.on(S.t) : 1) : 0, pk = press(r.id);
    withAlpha(k, () => at((1 - spring(S.t - (r.t ?? -9), 2, 0.6)) * -40, 0, 1, () => {
      if (on || pk) withAlpha(Math.max(on, pk), () => box(8, y, w - 16, H - 4, 11, th.sel));
      if (r.k === 'space') { box(15, y + H / 2 - 20, 36, 36, 10, th.soft); icon('lock', 33, y + H / 2 - 2, 16, th.mut); tx(r.s, 61, y + H / 2 - 1.5, 14.5, th.ink, 600, 'left', w - 76); }
      else { mascot(r.shape, 33, y + H / 2 - 4, p ? 45 : 39, { shadow: false, color: r.color }); tx(r.s, 61, y + (r.d ? 17 : 25), 14.5, th.ink, 700, 'left', w - 112); const work = r.work && S.t >= r.work[0] && S.t < r.work[1]; const d = r.d2 && S.t >= r.d2[0] ? r.d2[1] : r.d; if (r.d) tx(work ? 'Đang làm…' : d, 61, y + 36, 12.8, work ? th.work : th.mut, work ? 700 : 400, 'left', w - 78); if (r.time) tx(r.time, w - 18, y + 17, 11.5, th.mut, 400, 'right'); }
      hit(r.id, 8, y, w - 16, H - 4);
    })); y += H * k;
  }
  const by = h - 50; S.ctx.fillStyle = th.side; S.ctx.fillRect(0, by, w - 1, 50); S.ctx.fillStyle = th.line; S.ctx.fillRect(0, by, w, 1); S.ctx.fillStyle = PAL.olive; S.ctx.beginPath(); S.ctx.arc(26, by + 25, 14, 0, 7); S.ctx.fill(); tx('H', 26, by + 25.5, 13, '#10140A', 700, 'center'); hit('acct', 10, by + 9, 32, 32); const pk = press('apps'); box(49, by + 8, w - 60, 34, 10, pk ? th.sel : th.soft); tx('Kết nối ứng dụng', 60, by + 25.5, 13, th.ink, 600, 'left', w - 82); hit('apps', 49, by + 8, w - 60, 34);
}
function composer(o, x, y, w) {
  const th = S.th, ty = (o.type || []).find((q) => S.t >= q.t - 0.4 && S.t < q.send), busy = (o.items || []).some((i) => i.k === 'tools' && S.t >= i.t && S.t < i.t + i.dur);
  box(x, y, w, 48, 24, th.name === 'dark' ? '#222321' : '#fff', ty ? th.prim : th.line, ty ? 2 : 1.3); box(x + 7, y + 7, 34, 34, 17, th.soft); icon('plus', x + 24, y + 24, 17, th.mut); hit('attach', x + 7, y + 7, 34, 34); hit('composer', x + 60, y + 7, 140, 34);
  if (ty) { const s = ty.s.slice(0, Math.max(0, Math.floor((S.t - ty.t) * (ty.cps || 34)))), mx = w - 112; let v = s; while (mw(v, 15.5, 400) > mx) v = v.slice(1); const a = tx(v, x + 53, y + 24.5, 15.5, th.ink, 400); if (Math.sin(S.t * 9) > -0.2) { S.ctx.fillStyle = th.prim; S.ctx.fillRect(x + 55 + a, y + 14, 2, 20); } }
  else tx(`Nhắn cho ${o.bot.s}…`, x + 53, y + 24.5, 15.5, th.faint, 400);
  const k = press('send'); at(x + w - 24, y + 24, 1 - k * 0.12, () => { box(-17, -17, 34, 34, 17, ty || busy ? th.prim : th.soft); icon(busy ? 'stop' : 'up', 0, 0, 17, ty || busy ? th.primInk : th.mut, 2.4); }); hit('send', x + w - 41, y + 7, 34, 34);
}
function chatPane(o, x, w, h) {
  const th = S.th, c = S.ctx, b = o.bot, cx = x + w / 2; c.save(); c.beginPath(); c.rect(x, 0, w, h); c.clip(); c.fillStyle = th.win; c.fillRect(x, 0, w, h);
  const tw = mw(b.s, 16, 700); mascot(b.shape, cx - tw / 2 - 17, 28, 36, { shadow: false, color: b.color }); tx(b.s, cx + 8, 28, 16, th.ink, 700, 'center'); hit('botname', cx - tw / 2, 12, tw, 32);
  const ic = o.head || ['phone', 'monitor']; ic.forEach((n, i) => { const ix = x + w - 26 - (ic.length - 1 - i) * 38, k = press('head:' + n); if (k) box(ix - 16, 12, 32, 32, 9, th.sel); icon(n, ix, 28, 19, th.mut); hit('head:' + n, ix - 15, 13, 30, 30); });
  if (S.P) { icon('left', x + 24, 28, 21, th.mut); hit('back', x + 10, 14, 28, 28); }
  const pad = S.P ? 20 : Math.max(24, (w - 640) / 2); chatList(o.items || [], x + pad, 52, w - pad * 2, h - 52 - 68); composer(o, x + pad - 6, h - 60, w - pad * 2 + 12); c.restore();
}
const span = (q, d = 0.4) => clamp(Math.min(E.out((S.t - q.t0) / d), 1 - E.in((S.t - q.t1) / (d * 0.7))));
/** o: {t0,t1, side, bot, items, type, menu, panel, modals, cam, list} */
function app(o) {
  const p = S.P, t = S.t, W = p ? 500 : 980, H = p ? 680 : 540, s0 = p ? 1.96 : 1.55, X = S.W / 2, Y = p ? 806 : 490;
  const inn = spring(t - o.t0, 1.05, 0.8), out = E.in((t - (o.t1 - 0.45)) / 0.45), dir = o.dir || 1; let z = 1, fx = 0.5, fy = 0.5;
  const cam = (o.cam || []).filter((q) => !q.only || q.only === (p ? 'p' : 'l')); for (const q of cam) { const k = E.io((t - q.t) / (q.d || 0.9)); const zz = 1 + ((q.z || 1) - 1) * (p ? 0.35 : 0.5); z = lerp(z, zz, k); fx = lerp(fx, q.x ?? 0.5, k); fy = lerp(fy, q.y ?? 0.5, k); }
  const s = s0 * z * (1 - (1 - inn) * 0.12 - out * 0.06), sway = o.still ? 0 : 1;
  const ry = (1 - inn) * -0.62 * dir + out * 0.5 * dir, rx = (1 - inn) * 0.34 + out * 0.08; void sway;
  const q = { x: X + (0.5 - fx) * W * s0 * (z - 1) + (1 - inn) * 210 * dir - out * 320 * dir, y: Y + (0.5 - fy) * H * s0 * (z - 1) + (1 - inn) * 150, s, rx: Math.abs(rx) < 0.002 ? 0 : rx, ry: Math.abs(ry) < 0.002 ? 0 : ry, a: Math.min(E.out((t - o.t0) / 0.35), 1 - out), gloss: lerp(-0.3, 2.2, prog(t, o.t0 + 0.1, o.t0 + 1.3)) };
  if (!p && z > 1) q.y = Math.max(q.y, lerp(q.y, 14 + (H * s0 * z) / 2, clamp((z - 1) / 0.03))); // phóng to vẫn giữ trọn thanh tiêu đề
  S.zoom = Math.max(S.zoom, z); const sh = S.th.shadow;
  inUi(() => card3d(q, W, H, () => {
    const c = S.ctx, th = S.th, R = p ? 26 : 17; shadow(0, 0, W, H, R, 34, sh, 22); c.save(); rr(0, 0, W, H, R); c.clip(); c.fillStyle = th.win; c.fillRect(0, 0, W, H);
    if (p) {
      let l = 0; for (const [a, b] of o.list || []) l = Math.max(l, Math.min(a <= o.t0 ? 1 : E.io((t - a) / 0.4), 1 - E.io((t - b) / 0.4)));
      if (l < 1) at(l * W * 0.3, 0, 1, () => chatPane(o, 0, W, H)); if (l > 0) at((l - 1) * W, 0, 1, () => sidebar(o, W, H));
    } else {
      const pn = (o.panels || []).reduce((m, q) => Math.max(m, span(q)), 0), sw = 222, pw = 300; chatPane(o, sw, W - sw - pn * pw, H); sidebar(o, sw, H);
    }
    for (const q of o.panels || []) { const k = span(q); if (k <= 0) continue; const pw = p ? W : 300; at(W - k * pw, 0, 1, () => { c.fillStyle = th.win; c.fillRect(0, 0, pw, H); c.fillStyle = th.line; c.fillRect(0, 0, 1, H); const px = p ? 26 : 20; if (q.back) icon('left', px + 4, 28, 18, th.mut); tx(q.title, q.back ? pw / 2 : px, 28, 16, th.ink, 700, q.back ? 'center' : 'left'); icon('x', pw - 25, 28, 18, th.mut); hit('pclose', pw - 38, 15, 26, 26); let sc = 0; if (q.scroll) for (const [ts, v] of q.scroll) sc = lerp(sc, v, E.io((t - ts) / 0.6)); c.save(); c.beginPath(); c.rect(0, 50, pw, H - 50); c.clip(); drawRows(q.rows, px, 58 - (p ? 0 : sc), pw - px * 2); c.restore(); }); }
    for (const m of o.menus || []) { const k = span(m, 0.25); if (k <= 0) continue; const mwid = 268, hh = m.items.length * 43 + 14, mx = m.x ? m.x(W) : (p ? W : 222) - mwid - 12 + (p ? 0 : 128), my = m.y ?? 48; withAlpha(k, () => at(mx + mwid, my, lerp(0.85, 1, spring(t - m.t0, 3, 0.7)), () => { shadow(-mwid, 0, mwid, hh, 14, 16, th.shadow * 0.8); box(-mwid, 0, mwid, hh, 14, th.pop, th.line, 1.2); m.items.forEach((it, i) => { const y = 7 + i * 43, pk = press(it.id); if (pk) box(-mwid + 6, y, mwid - 12, 41, 9, th.sel); icon(it.ic, -mwid + 28, y + 20.5, 18, th.mut); tx(it.s, -mwid + 49, y + 21, 15, th.ink, 600); hit(it.id, -mwid + 6, y, mwid - 12, 41); }); })); }
    for (const m of o.modals || []) {
      const k = span(m, 0.3); if (k <= 0) continue; withAlpha(k, () => { c.fillStyle = 'rgba(0,0,0,.52)'; c.fillRect(0, 0, W, H); });
      const w = Math.min(m.w || 480, W - 36), full = rowsH(m.rows, w - 52) + 46, hh = Math.min(m.h || full, H - 24); let sc = 0; for (const [ts, v] of m.scroll || []) sc = lerp(sc, Math.min(v, Math.max(0, full - hh)), E.io((t - ts) / 0.6));
      withAlpha(k, () => at(W / 2, H / 2, lerp(0.9, 1, spring(t - m.t0, 2.4, 0.68)), () => { shadow(-w / 2, -hh / 2, w, hh, 20, 26, 0.5); box(-w / 2, -hh / 2, w, hh, 20, th.pop, th.line, 1.2); c.save(); rr(-w / 2, -hh / 2, w, hh, 20); c.clip(); drawRows(m.rows, -w / 2 + 26, -hh / 2 + 24 - sc, w - 52); c.restore(); if (S.issues && full > H - 24 && !m.scroll) S.issues.add('hộp thoại cao quá: ' + Math.round(full) + ' > ' + (H - 24)); }));
    }
    c.restore(); box(0.5, 0.5, W - 1, H - 1, R, null, th.name === 'dark' ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.12)', 1.2);
  }));
  sample(o.t0, o.t1);
}
/** Nhãn nhắc người xem đây là màn hình mô phỏng với dữ liệu mẫu. */
function sample(a, b) { const s = 'Mô phỏng · dữ liệu mẫu', sz = 21, w = mw(s, sz, 600) + 34, x = S.W - w - (S.P ? 60 : 56), y = S.P ? 70 : 34; withAlpha(env(S.t, a, b, 0.5, 0.3), () => { const zz = S.zoom > 1.03; box(x, y, w, 38, 19, zz ? 'rgba(20,22,14,.86)' : S.th.chip); tx(s, x + w / 2, y + 19.5, sz, zz ? 'rgba(245,241,232,.85)' : S.th.dim, 600, 'center'); }); }

// ---------- điện thoại của khách ----------
const SKIN = { zalo: { c: '#0068FF', bg: '#E2E9F1', me: '#CFE6FF', n: 'Zalo' }, telegram: { c: '#4A8DBD', bg: '#D5E3CF', me: '#EFFDDE', n: 'Telegram' } };
/** o: {t0,t1,x,y,s,rx,ry,rz,skin,title,sub,msgs:[{t,me,s}],clock} */
function phone(o) {
  const w = 372, h = 706, sk = SKIN[o.skin], t = S.t, inn = spring(t - o.t0, 1.2, 0.72), out = E.in((t - (o.t1 - 0.4)) / 0.4), fl = Math.sin(t * 0.9 + (o.seed || 0)) * 0.018;
  const q = { x: o.x, y: o.y + (1 - inn) * 420 + out * 240 + Math.sin(t * 1.1) * 5, s: o.s, rx: (o.rx || 0) + fl + (1 - inn) * 0.5, ry: (o.ry || 0) + fl * 1.4 + (1 - inn) * (o.ry > 0 ? 0.7 : -0.7), rz: o.rz || 0, a: Math.min(E.out((t - o.t0) / 0.3), 1 - out), gloss: lerp(-0.4, 2.4, prog(t, o.t0 + 0.2, o.t0 + 1.8)) };
  // sóng âm lan ra khi có tin mới
  for (const m of o.msgs) { const d = t - m.t; if (d > 0 && d < 1.5) for (let i = 0; i < 3; i++) { const k = E.out((d - i * 0.16) / 1.1); if (k <= 0 || k >= 1) continue; const g = 26 + k * 150, c = S.ctx; c.save(); c.translate(q.x, q.y); c.rotate(q.rz); c.scale(Math.cos(q.ry), 1); c.strokeStyle = m.me ? sk.c : PAL.olive; c.globalAlpha = (1 - k) * 0.6 * q.a; c.lineWidth = 7 * (1 - k) + 1; c.beginPath(); c.roundRect((-w * o.s) / 2 - g, (-h * o.s) / 2 - g, w * o.s + g * 2, h * o.s + g * 2, 46 * o.s + g); c.stroke(); c.restore(); } }
  card3d(q, w, h, () => {
    const c = S.ctx; shadow(0, 0, w, h, 46, 30, 0.5, 26); box(0, 0, w, h, 46, '#0B0B0B', '#4a4a46', 2.5); c.save(); rr(9, 9, w - 18, h - 18, 38); c.clip(); c.fillStyle = sk.bg; c.fillRect(0, 0, w, h); c.fillStyle = sk.c; c.fillRect(0, 0, w, 104); tx(typeof o.clock === 'function' ? o.clock(t) : o.clock || '9:41', 48, 31, 15, '#fff', 700); box(w / 2 - 46, 18, 92, 25, 13, '#0B0B0B'); box(w - 62, 24, 26, 13, 4, null, '#fff', 1.6); c.fillStyle = '#fff'; c.fillRect(w - 59.500, 26.500, 17, 8);
    if (o.screen) { icon('left', 32, 75, 22, '#fff', 2.4); tx(o.title, 56, 75, 17, '#fff', 700); o.screen(9, 104, w - 18, h - 113); box(w / 2 - 55, h - 19, 110, 4.5, 2.5, '#fff'); c.restore(); return; }
    icon('left', 32, 75, 22, '#fff', 2.4); S.ctx.fillStyle = '#fff'; c.beginPath(); c.arc(68, 75, 18, 0, 7); c.fill(); mascot(o.shape || 'sen', 68, 74, 33, { shadow: false }); tx(o.title || 'Trà Sen Tây Hồ', 96, 67, 16, '#fff', 700, 'left', 210); tx(o.sub || sk.n, 96, 87, 12.5, 'rgba(255,255,255,.85)', 500, 'left', 210); logo(o.skin, w - 44, 75, 26, '#fff');
    // tin nhắn
    const live = o.msgs.filter((m) => t >= m.t), mx = 222, sz = 16.5; let tot = 0; const hs = live.map((m) => { const v = (paraH(m.s, sz, 500, mx) + 22 + 11) * E.out((t - m.t) / 0.3); tot += v; return v; }); c.save(); c.beginPath(); c.rect(0, 104, w, h - 180); c.clip(); let y = 122 - Math.max(0, tot - (h - 208));
    live.forEach((m, i) => { const k = spring(t - m.t, 2.9, 0.42), ww = linesW(wrap(m.s, sz, 500, mx)) + 28, hh = paraH(m.s, sz, 500, mx) + 22, ox = m.me ? w - 24 : 24; at(ox, y + hh, k, () => { box(m.me ? -ww : 0, -hh, ww, hh, 16, m.me ? sk.me : '#fff', 'rgba(0,0,0,.07)'); para(m.s, (m.me ? -ww : 0) + 14, -hh + 11, sz, '#141414', 500, mx); }); y += hs[i]; });
    c.restore(); c.fillStyle = '#fff'; c.fillRect(0, h - 76, w, 76); const lm = live.at(-1), lv = lm ? Math.max(0, 1 - (t - lm.t) / 1.3) : 0;
    for (let i = 0; i < 34; i++) { const a = 3 + (5 + 25 * seeded(i + 3)) * lv * Math.abs(Math.sin(t * 13 + i * 0.8)); box(38 + i * 8.9, h - 45 - a / 2, 4.4, a, 2.2, lv > 0.02 ? sk.c : '#D0D3D8'); }
    box(w / 2 - 55, h - 19, 110, 4.500, 2.500, '#111'); c.restore();
  });
}

// ---------- chữ động ----------
/** Chữ lớn nảy từng từ. **từ** được tô nổi. o: {x,y,size,max,t0,t1,align,lh,gap,color} (y là tâm khối) */
function kinetic(str, o) {
  const t = S.t; if (t < o.t0 || t > o.t1) return; let size = o.size; const max = o.max; let ls = wrap(str, size, 800, max); while (ls.length > (o.lines || 3) && size > 30) { size -= 3; ls = wrap(str, size, 800, max); }
  ls = wrap(str, size, 800, balance(str, size, 800, max)); const lh = size * (o.lh || 1.2), h = ls.length * lh, c = S.ctx, out = E.in((t - (o.t1 - 0.32)) / 0.32); let n = 0;
  ls.forEach((l, i) => { let x = o.align === 'left' ? o.x : o.x - linesW([l]) / 2; const y = o.y - h / 2 + lh * (i + 0.5); for (const r of l) { const k = spring(t - o.t0 - n * (o.gap ?? 0.06), 1.9, 0.68); n++; if (k > 0) withAlpha(Math.min(1, k * 1.6) * (1 - out), () => { c.save(); c.translate(x, y + (1 - k) * size * 0.75 - out * 46); c.rotate((1 - k) * 0.06); tx(r.s, 0, 0, size, r.b ? o.hot || S.th.hot : o.color || S.th.title, 800); c.restore(); }); x += r.w; } });
  return h;
}
/** Viên chú thích nổi phía trên cửa sổ app. */
function note(s, a, b, ic = 'spark', tone = 'olive') {
  const t = S.t; if (t < a || t > b) return; const sz = S.P ? 33 : 27, max = S.P ? 850 : 1000, ls = wrap(s, sz, 700, max), k = spring(t - a, 2, 0.62), o = E.in((t - (b - 0.3)) / 0.3), h = ls.length * sz * 1.4 + 26, w = linesW(ls) + 92, y = S.P ? 1462 - h : 850 - h; const fill = { olive: PAL.olive, gold: PAL.gold, son: PAL.son }[tone], ink = tone === 'son' ? '#fff' : '#14170C';
  withAlpha(Math.min(k * 1.5, 1) * (1 - o), () => at(S.W / 2, y + h / 2 + (1 - k) * 60, lerp(0.8, 1, k), () => { shadow(-w / 2, -h / 2, w, h, h / 2, 20, 0.45); box(-w / 2, -h / 2, w, h, Math.min(h / 2, 34), fill); icon(ic, -w / 2 + 38, 0, sz * 1.05, ink, 2.4); para(s, -w / 2 + 66, -h / 2 + 13, sz, ink, 700, max, 1.4); }));
}
/** Thẻ nổi tự do với vài dòng, có nghiêng 3D. */
function floatCard(o) {
  const t = S.t; if (t < o.t0 || t > o.t1) return; const w = o.w, h = (o.h || rowsH(o.rows, w - 48) + 44), inn = spring(t - o.t0, 1.35, 0.66), out = E.in((t - (o.t1 - 0.35)) / 0.35), sh = S.th.shadow, fl = Math.sin(t * 0.8 + (o.seed || 0));
  inUi(() => card3d({ x: o.x + (1 - inn) * (o.fromX || 0), y: o.y + (1 - inn) * (o.fromY ?? 260) + fl * 5 + out * 90, s: o.s || 1.5, rx: (o.rx || 0) + fl * 0.012 + (1 - inn) * 0.5, ry: (o.ry || 0) + fl * 0.02, rz: o.rz || 0, a: Math.min(E.out((t - o.t0) / 0.25), 1 - out), gloss: lerp(-0.4, 2.4, prog(t, o.t0 + 0.2, o.t0 + 1.5)) }, w, h, () => { const th = S.th; shadow(0, 0, w, h, 22, 28, sh, 20); box(0, 0, w, h, 22, o.fill || th.pop, o.edge ? th[o.edge] : th.line, o.edge ? 3 : 1.5); drawRows(o.rows, 24, 22, w - 48); }));
}

// ---------- thẻ tựa tập và phần kết ----------
function bump(ep, a, b) {
  ep.bumpT = [a + 0.25, b - 0.25];
  const { W, H, P, t } = S; if (t < a || t > b) return; const c = S.ctx, k1 = E.io((t - a) / 0.55), k2 = E.io((t - (b - 0.55)) / 0.55), x0 = k2 * (W + 300), x1 = k1 * (W + 300);
  c.save(); c.beginPath(); c.moveTo(x0 - 150 * Math.min(1, k2 * 9), 0); c.lineTo(x1, 0); c.lineTo(x1 - 150, H); c.lineTo(x0 - 300 * Math.min(1, k2 * 9), H); c.closePath(); c.clip(); c.fillStyle = PAL.olive; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(16,20,10,.10)'; c.lineWidth = 26; for (let i = -H; i < W + H; i += 118) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + H, H); c.stroke(); }
  const ink = '#12160A', t2 = a + 0.16, kk = spring(t - t2, 1.6, 0.6), sz = P ? 520 : 560;
  const no = String(ep.no).padStart(2, '0'), mx = P ? W / 2 : W - 420, my = P ? 640 : H / 2 + 20; mascot(ep.star || 'sen', mx, my + (1 - kk) * 560, sz, { color: ep.starColor || undefined, hop: Math.abs(Math.sin(Math.max(0, t - t2 - 0.5) * 5)) * 0.35 * E.out(1 - prog(t, t2 + 0.5, t2 + 1.8)), look: Math.sin(t * 2) * 0.6, seed: ep.no });
  const ty = P ? 1235 : 560, th = kinetic(ep.title, { x: P ? W / 2 : 150, y: ty, size: P ? 88 : 104, max: P ? 940 : 1010, t0: t2 + 0.12, t1: b + 1, align: P ? 'center' : 'left', color: ink, hot: ink, lines: 3 }) || 0;
  kinetic('Tập ' + no, { x: P ? W / 2 : 150, y: ty - th / 2 - (P ? 62 : 66), size: P ? 62 : 58, max: 900, t0: t2 + 0.12, t1: b + 1, align: P ? 'center' : 'left', color: 'rgba(18,22,10,.72)' });
  c.restore();
}
const TEAM = ['chung', 'aodai', 'sen', 'ran', 'non'];
function outro(ep, a) {
  const { W, H, P, t, th } = S; if (t < a) return; const c = S.ctx, y0 = P ? 520 : 250, k = spring(t - a, 1.5, 0.7), h = P ? 150 : 132, w = (313.2 * h) / 93.5; withAlpha(k, () => wordmark(W / 2 - w / 2, y0 - h / 2 + (1 - k) * 90, h, th.title));
  kinetic(ep.close, { x: W / 2, y: P ? 780 : 430, size: P ? 74 : 62, max: P ? 900 : 1240, t0: a + 0.25, t1: ep.dur + 1, lines: P ? 3 : 2 });
  const b = spring(t - a - 0.75, 1.7, 0.55), s = ep.cta || 'Tải miễn phí tại vnbot.run', sz = P ? 46 : 38, bw = mw(s, sz, 700) + 96, bh = P ? 108 : 88, by = P ? 985 : 585; withAlpha(b * 1.4, () => at(W / 2, by, b * (1 + Math.sin(t * 4) * 0.008), () => { shadow(-bw / 2, -bh / 2, bw, bh, bh / 2, 24, 0.4); box(-bw / 2, -bh / 2, bw, bh, bh / 2, PAL.olive); tx(s, 0, 1, sz, '#10140A', 700, 'center'); }));
  const n = TEAM.length, gap = P ? 186 : 190, ms = P ? 215 : 210, my = P ? 1255 : 790; TEAM.forEach((m, i) => { const q = t - a - 0.95 - i * 0.1, kk = spring(q, 1.7, 0.5); if (q > 0) mascot(m, W / 2 + (i - (n - 1) / 2) * gap, my + (1 - kk) * 330, ms, { hop: Math.max(0, Math.sin(q * 5.2 - i * 0.7)) * 0.55, happy: q > 1.2 && Math.sin(q * 1.4 + i) > 0, look: Math.sin(t + i) * 0.5, seed: i * 2 }); });
  void c; void H;
}

// ---------- dựng cảnh ngắn gọn ----------
const scene = (t0, t1, draw, label) => ({ t0, t1, draw, label });
const click = (t, id, o = {}) => ({ t, id, ...o });
/** Chỗ đặt nội dung khác nhau giữa khung ngang và khung dọc. */
const pick = (l, p) => (S.P ? p : l);

// ---------- khối dùng chung giữa các tập ----------
const SEC = (s, x) => ({ k: 'sec', s, ...x });
const BOT = (s, shape, d, time, x) => ({ k: 'bot', s, shape, d, time, ...x });
/** Chữ mở màn: trái ở khung ngang, trên ở khung dọc. */
const lead = (str, a, b, hot, size) => kinetic(str, { t0: a, t1: b, x: pick(130, 540), y: pick(450, 300), size: size || pick(106, 84), max: pick(820, 940), align: pick('left', 'center'), hot, lines: pick(4, 3) });
/** Thẻ mở màn: phải ở khung ngang, giữa ở khung dọc. */
/** Mốc kết thúc cảnh mở màn: chờ thẻ tựa phủ kín rồi mới tắt. */
const hookEnd = (T) => T.b + 0.3;
/** Chuỗi cảnh chuẩn: mở màn, tựa tập, thân, kết. */
const frame = (T, hook, label, next, mid) => [scene(0, hookEnd(T), hook, label), scene(T.b - 0.35, T[next] - 0.2, () => bump(EP(), T.b - 0.35, T[next] - 0.2), 'Tựa tập'), ...mid, scene(T.o - 0.05, T.end + 1, () => outro(EP(), T.o - 0.05), 'Kết')];
const appScene = (o, label, extra) => ({ ...scene(o.t0, o.t1, () => { app(o); if (extra) extra(); }, label), src: [o] });
const mark = (t, label) => ({ t0: t, t1: t + 0.01, draw() {}, label });
const MENU = [{ s: 'Bot mới', ic: 'plus', id: 'm1' }, { s: 'Cuộc trò chuyện nhóm mới', ic: 'users', id: 'm2' }, { s: 'Không gian riêng mới', ic: 'lock', id: 'm3' }];
const leadCard = (o) => floatCard({ x: pick(1385, 540), y: pick(470, 960), s: pick(1.62, 1.95), ry: pick(-0.3, -0.12), rx: 0.08, rz: pick(0.03, 0.015), w: 440, ...o });
/** Chữ lớn ở nửa còn trống, cạnh một thẻ. */
const beside = (str, a, b, hot) => kinetic(str, { t0: a, t1: b, x: pick(1385, 540), y: pick(450, 1130), size: pick(84, 80), max: pick(760, 900), hot });
/** Thẻ giữa màn hình. */
const midCard = (o) => floatCard({ x: S.W / 2, y: pick(470, 860), s: pick(1.75, 1.95), rx: 0.06, ry: -0.1, w: 480, ...o });
const tick = (s, ic = 'check', c = 'ok', x) => ({ k: 'li', ic, icc: c, s, ...x });
/** Điện thoại chạy app VNBot. */
function mobile(o) {
  const w = 372, h = 706, t = S.t, inn = spring(t - o.t0, 1.2, 0.72), out = E.in((t - (o.t1 - 0.4)) / 0.4), fl = Math.sin(t * 0.9) * 0.018, sh = S.th.shadow;
  inUi(() => card3d({ x: o.x, y: o.y + (1 - inn) * 420 + out * 240 + Math.sin(t * 1.1) * 5, s: o.s, rx: (o.rx || 0) + fl + (1 - inn) * 0.5, ry: (o.ry || 0) + fl * 1.4 - (1 - inn) * 0.7, rz: o.rz || 0, a: Math.min(E.out((t - o.t0) / 0.3), 1 - out), gloss: lerp(-0.4, 2.4, prog(t, o.t0 + 0.2, o.t0 + 1.8)) }, w, h, () => {
    const c = S.ctx, th = S.th; shadow(0, 0, w, h, 46, 30, sh, 26); box(0, 0, w, h, 46, '#0B0B0B', '#4a4a46', 2.5); c.save(); rr(9, 9, w - 18, h - 18, 38); c.clip(); c.fillStyle = th.win; c.fillRect(0, 0, w, h); tx(o.clock || '9:41', 48, 31, 15, th.ink, 700); box(w / 2 - 46, 18, 92, 25, 13, '#0B0B0B'); box(w - 62, 24, 26, 13, 4, null, th.ink, 1.6); c.fillStyle = th.ink; c.fillRect(w - 59.5, 26.5, 17, 8);
    c.translate(9, 46); chatPane({ ...o, head: [] }, 0, w - 18, h - 72); c.restore(); box(w / 2 - 55, h - 19, 110, 4.5, 2.5, th.ink);
  }));
}
