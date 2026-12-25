// Người chơi tự động: nạp vào trang ở chế độ ?test=1, chơi bằng đúng các nút và luật của game.
window.autoplay = function (g, o = {}) {
  const acc = o.acc ?? 0.95, lag = o.lag ?? 0.25, rnd = Math.random, A = { log: [], days: {}, think: 0, freqTried: false, maxIdle: 0, idle: 0 };
  let tgt = null, re = 0, lastDay = 0, t0 = 0; const q = (s) => document.querySelector('#ui .modal.on ' + s);
  g.input.read = () => { const B = g.boss.pos; if (!g.input.enabled || !tgt) return { x: 0, y: 0, dash: false }; let dx = tgt.x - B.x, dz = tgt.z - B.z; const d = Math.hypot(dx, dz); if (d < 0.35) return { x: 0, y: 0, dash: false }; dx /= d; dz /= d; // tránh vật cản
    for (const s of g.world.solids) { const sx = s.x - B.x, sz = s.z - B.z, sd = Math.hypot(sx, sz); if (sd < s.r + 1.1 && sx * dx + sz * dz > 0 && Math.hypot(tgt.x - s.x, tgt.z - s.z) > s.r + 0.3) { const c = dx * sz - dz * sx > 0 ? 1 : -1; const nx = c * sz / sd, nz = -c * sx / sd; const k = nx * dx + nz * dz < -0.2 ? -1 : 1; dx = dx * 0.35 + nx * k; dz = dz * 0.35 + nz * k; } }
    const m = Math.hypot(dx, dz) || 1; return { x: dx / m, y: dz / m, dash: d > 5 && rnd() < 0.02 }; };
  const goal = () => { const B = g.boss.pos, near = (l) => l.sort((a, b) => Math.hypot(a.x - B.x, a.z - B.z) - Math.hypot(b.x - B.x, b.z - B.z))[0], S = g.world.stations;
    if (g.pcOff) return { x: 0, z: -0.2 }; const lv = g.leaves.filter((l) => l.visible).map((l) => l.position); if (lv.length) return near(lv); const st = g.steps.find((s) => s.visible); if (st) return st.position; if (g.follow && g.hud.goal.classList.contains('on')) return near(S.filter((s) => !s.bot)); const bm = near(g.bombs.filter((b) => b.st === 2 && b.t < 8.5)); if (bm && Math.hypot(bm.x - B.x, bm.z - B.z) < 5) return bm; const c = S.filter((s) => s.q > 0).sort((a, b) => (b.q + (b.bot ? -2 : 0)) - (a.q + (a.bot ? -2 : 0)))[0]; return c || null; };
  A.tick = (dt) => {
    if (g.n !== lastDay && g.mode === 'play') { lastDay = g.n; t0 = g.t; } A.think -= dt; re -= dt; if (re <= 0) { re = lag; const cur = g.world.stations.find((s) => tgt === s && s.q > 0 && g.boss.working); if (!cur || g.pcOff || rnd() < 0.1) tgt = goal(); }
    if (g.skip === false && rnd() < 0.05) g.skip = true; if (A.think > 0) return; const click = (e, k) => { A.think = k ?? 0.6; e.click(); return true; };
    if (q('.brief')) { const m = q('.ask .btn'); if (m) return click(m); const c = [...document.querySelectorAll('.chip')].find((x) => (rnd() < acc ? x.dataset.ok === '1' : !x.disabled)); return c && click(c); }
    if (q('.opts')) { const l = document.querySelectorAll('.opt'); if (g.n === 4 && !A.freqTried) { A.freqTried = true; return click(l[1]); } return click(l[0]); }
    if (g.cardUI && g.cur && !g.verd) { if (A.seen !== g.cur) { A.seen = g.cur; A.think = o.read ?? 2.2; return; } const ok = rnd() < acc ? g.cur.c.ok : !g.cur.c.ok; return click(q(ok ? '.yes' : '.no'), 0.3); }
    if (q('.ver')) return click(q('.btn.main')); if (q('.res')) { const d = g.n; A.log.push({ ngay: d, sao: document.querySelectorAll('.st.on').length, uytin: Math.round(g.rep), bot: g.lv.bot, tay: g.lv.me, the: `${g.lv.ok}/${g.lv.ok + g.lv.bad}`, lo: g.lv.miss, combo: g.lv.combo, giay: Math.round(g.t - t0), dau: q('h2').textContent }); t0 = g.t; return click(q('.btn.main'), 1); }
    if (g.cards.length && !g.cardUI) return click(document.querySelector('.cardbtn'), 0.2); if (g.all >= 1 && (g.world.stations.reduce((a, s) => a + s.q, 0) > 7 || g.bossOn)) click(document.querySelector('.allbtn'), 0.4);
  };
  return A;
};
