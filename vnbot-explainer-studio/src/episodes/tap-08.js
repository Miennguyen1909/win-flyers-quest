episode({
  no: 8, slug: 'hop', star: 'aodai', theme: 'light',
  title: 'Họp xong là có việc, khỏi gõ biên bản', sub: 'Cho bot Aimie Nguyễn vào Google Meet, chép lời rồi giao việc',
  close: 'Có việc, có người, **có hạn**', next: 'Đánh thức khách cũ đang ngủ trong file Excel',
  cues: [
    ['h1', 'Họp một tiếng, gõ biên bản thêm một tiếng, mà việc thì không ai nhớ.'],
    ['b', 'Cho Aimie Nguyễn đi họp chung. Aimie là tên mình đặt cho bot.', 0.3],
    ['d1', 'Mở Cuộc họp, dán liên kết Google Meet, bấm Tham gia cuộc họp.', 0.4],
    ['d2', 'Xin phép mọi người ghi âm trước, rồi cho Aimie vô phòng.', 0.2],
    ['d3', 'Họp xong là có bản chép lời, ghi rõ ai nói câu nào.', 0.2],
    ['d4', 'Hỏi: mình chốt gì, ai làm, hạn khi nào? Aimie liệt kê từng việc.', 0.2],
    ['d5', 'Duyệt một cái, danh sách việc bay vô Slack của nhóm.', 0.5],
    ['s', 'Zoom, Microsoft Teams cũng được. Cần nối Recall.ai trước, bên đó tính phí riêng.', 0.1],
    ['o', 'Họp vậy mới đáng họp. Vô vnbot.run làm thử nghen anh chị.'],
  ],
  build(T) {
    const op = T.d1 + 0.6, jn = T.d1_ + 0.05, q = T.d4 + 2, ok = T.d5 + 2;
    const side = [SEC('ĐIỀU HÀNH'), BOT('Aimie Nguyễn', 'aodai', 'Đi họp, giao việc', '15:00', { on: 1 }), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00'), SEC('BÁN HÀNG'), BOT('Sen', 'sen', 'Chăm sóc khách', '14:40')], A = { s: 'Aimie Nguyễn', shape: 'aodai' };
    const a = { t0: T.d1 - 0.4, t1: T.d2 + 0.05, bot: A, side, head: ['video', 'phone', 'monitor'], items: [{ k: 'sys', t: 0, s: 'Hôm nay 14:58' }, { k: 'me', t: 0, s: '3 giờ họp Tết, em vô chép lời giùm anh nha.' }, { k: 'bot', t: 0, s: 'Dạ anh gửi em liên kết cuộc họp ạ.' }],
      modals: [{ t0: op + 0.1, t1: T.d2 + 0.5, w: 480, rows: [{ k: 'h', s: 'Cuộc họp', x: 1 }, { k: 'g', h: 10 }, { k: 'in', label: 'Liên kết cuộc họp', ph: 'https://', val: 'meet.google.com/tra-sen-tet', t: op + 0.7, cps: 30, ic: 'link' }, { k: 'g', h: 10 }, { k: 'btns', list: [{ s: 'Tham gia cuộc họp', id: 'jn', kind: 'prim', ic: 'video', w: 204, doneS: 'Đang tham gia' }] }, { k: 'g', h: 8 }, { k: 'p', s: 'Chỉ mời bot khi mọi người đã đồng ý ghi âm.', sz: 14 }] }] };
    const P4 = [['Lan', '#B4632F'], ['Minh', PAL.cham], ['Tú', PAL.son]], room = { t0: T.d2 - 0.25, t1: T.d3 + 0.1 }, inn = T.d2 + 2.3;
    const tile = (x, y, w, h, i) => { const talk = Math.floor(S.t / 1.3) % 3 === i && i < 3; box(x, y, w, h, 14, '#2A2D25', talk ? PAL.olive : null, 4); if (i < 3) { const [n, c] = P4[i], r = 42; if (talk) for (let k = 0; k < 3; k++) { const u = (S.t * 0.9 + k / 3) % 1; withAlpha((1 - u) * 0.4, () => { S.ctx.strokeStyle = PAL.leaf; S.ctx.lineWidth = 3; S.ctx.beginPath(); S.ctx.arc(x + w / 2, y + h / 2 - 8, r + u * 26, 0, 7); S.ctx.stroke(); }); } S.ctx.fillStyle = c; S.ctx.beginPath(); S.ctx.arc(x + w / 2, y + h / 2 - 8, r, 0, 7); S.ctx.fill(); tx(n[0], x + w / 2, y + h / 2 - 7, 36, '#fff', 700, 'center'); tx(n, x + 14, y + h - 18, 15, '#fff', 600); } else { const k = spring(S.t - inn, 1.8, 0.55); if (k <= 0) tx('Đang chờ được duyệt vào', x + w / 2, y + h / 2, 14.5, 'rgba(255,255,255,.7)', 600, 'center'); else { mascot('aodai', x + w / 2, y + h / 2 - 10, 100 * k, { shadow: false }); } tx('Aimie Nguyễn', x + 14, y + h - 18, 15, '#fff', 600); } };
    const b = { t0: T.d3 - 0.3, t1: T.d4 + 0.05, dir: -1, bot: A, side, head: ['video', 'phone', 'monitor'], items: [{ k: 'sys', t: 0, s: 'Hôm nay 16:02' }, { k: 'sys', t: T.d3 + 0.1, s: 'Bản chép lời đã sẵn sàng', ic: 'check', c: 'ok' }, { k: 'card', t: T.d3 + 0.45, w: 560, rows: [{ k: 'p', s: 'Bản chép lời', c: 'ink', w: 700, sz: 17 }, { k: 'g', h: 6 }, ...[['L', '#B4632F', 'Lan · 15:04', 'Hộp quà Tết phải có mẫu trước thứ Sáu.'], ['M', PAL.cham, 'Minh · 15:11', 'Em chốt giá in với xưởng ngày mai.'], ['T', PAL.son, 'Tú · 15:19', 'Chi nhánh 2 cần 300 hộp, em gửi danh sách.']].map(([v, c, s, d], i) => ({ k: 'li', av: v, c, s, d, dc: 'ink', t0: T.d3 + 0.7 + i * 0.5 }))] }] };
    const ask = 'Mình chốt gì, ai làm, hạn khi nào?';
    const c = { t0: T.d4 - 0.3, t1: T.s + 0.05, bot: A, side, head: ['video', 'phone', 'monitor'], items: [{ k: 'sys', t: 0, s: 'Hôm nay 16:05' }, { k: 'me', t: q, s: ask }, { k: 'card', t: q + 0.7, w: 520, rows: [{ k: 'li', ic: 'check', icc: 'ok', s: 'Mẫu hộp quà Tết', d: 'Lan', t0: q + 0.8, r: { kind: 'badge', s: 'Thứ Sáu', c: 'warn' } }, { k: 'li', ic: 'check', icc: 'ok', s: 'Chốt giá in với xưởng', d: 'Minh', t0: q + 1.2, r: { kind: 'badge', s: 'Ngày mai', c: 'bad' } }, { k: 'li', ic: 'check', icc: 'ok', s: 'Danh sách 300 hộp chi nhánh 2', d: 'Tú', t0: q + 1.6, r: { kind: 'badge', s: 'Thứ Hai', c: 'ok' } }] }, { k: 'ask', t: T.d5 + 0.1, id: 'sl', logo: 'slack', w: 470, title: 'Gửi tin vào #van-hanh?', src: 'Slack', detail: '3 việc sau họp Tết, kèm người làm và hạn' }, { k: 'sys', t: ok + 0.8, s: 'Đã gửi vào Slack', ic: 'check', c: 'ok' }],
      type: [{ t: T.d4 + 0.3, s: ask, send: q, cps: 24 }], cam: [{ t: T.d5, z: 1.08, x: 0.6, y: 0.75 }] };
    const w = { t0: T.s - 0.15, t1: T.o + 0.05 };
    return {
      scenes: frame(T, () => {
        leadCard({ t0: 0.25, t1: hookEnd(T), rows: [{ k: 'h', s: 'Biên bản họp.docx' }, { k: 'g', h: 8 }, tick('60 phút họp', 'users', 'mut', { t0: 0.5 }), tick('60 phút gõ biên bản', 'file', 'mut', { t0: 1.5 }), { k: 'div' }, { k: 'li', ic: 'x', icc: 'bad', s: 'Người làm: chưa rõ', t0: 2.7 }, { k: 'li', ic: 'x', icc: 'bad', s: 'Hạn: để coi lại', t0: 3.2 }] });
        lead('Họp xong **không ai nhớ việc**', 0.1, hookEnd(T), PAL.son);
      }, 'Họp xong quên việc', 'd1', [
        appScene(a, 'Mời Aimie vào họp'),
        scene(room.t0, room.t1, () => {
          card3d({ x: S.W / 2, y: pick(480, 830), s: pick(1.5, 1.72), rx: (1 - spring(S.t - room.t0, 1.2, 0.75)) * 0.5, ry: 0.0001 + (1 - spring(S.t - room.t0, 1.2, 0.75)) * -0.5, a: env(S.t, room.t0, room.t1, 0.35, 0.3), gloss: -3 }, pick(900, 560), pick(520, 700), () => {
            const W = pick(900, 560), H = pick(520, 700); shadow(0, 0, W, H, 20, 30, 0.4, 20); box(0, 0, W, H, 20, '#15170F', 'rgba(255,255,255,.14)'); tx('Họp Tết · Google Meet', 24, 29, 16, '#fff', 700); if (S.t > inn) { S.ctx.fillStyle = '#FF6463'; S.ctx.beginPath(); S.ctx.arc(W - 118, 29, 5 + Math.sin(S.t * 5) * 1.2, 0, 7); S.ctx.fill(); tx('Đang ghi', W - 104, 29.5, 14.5, 'rgba(255,255,255,.8)', 600); }
            const gx = 20, gy = 56, g = 14, tw = (W - gx * 2 - g) / 2, h = (H - gy - 20 - g) / 2; for (let i = 0; i < 4; i++) tile(gx + (i % 2) * (tw + g), gy + Math.floor(i / 2) * (h + g), tw, h, i);
          }); sample(room.t0, room.t1); note(S.t < inn ? 'Nhớ xin phép mọi người trước khi ghi âm' : 'Aimie Nguyễn đã vào phòng', S.t < inn ? T.d2 + 0.2 : inn, S.t < inn ? inn : room.t1, S.t < inn ? 'mic' : 'check', S.t < inn ? 'gold' : 'olive');
        }, 'Trong phòng họp'),
        appScene(b, 'Bản chép lời'), appScene(c, 'Hỏi việc, giao việc'), mark(T.d5, 'Gửi vào Slack'),
        scene(w.t0, w.t1, () => {
          floatCard({ ...w, x: pick(560, 540), y: pick(450, 560), w: 400, s: pick(1.7, 1.85), ry: 0.16, rx: 0.06, rows: [{ k: 'h', s: 'Bot vào họp được ở' }, { k: 'g', h: 6 }, ...['Google Meet', 'Zoom', 'Microsoft Teams'].map((s, i) => tick(s, 'video', 'mut', { t0: T.s + 0.1 + i * 0.35, r: { kind: 'badge', s: 'Được', c: 'ok' } }))] });
          floatCard({ ...w, t0: T.s + 1.9, x: pick(1380, 540), y: pick(450, 1130), w: 400, s: pick(1.7, 1.85), ry: -0.16, rx: 0.06, seed: 2, edge: 'warn', rows: [{ k: 'h', s: 'Cần làm trước' }, { k: 'g', h: 6 }, tick('Người quản trị nối Recall.ai', 'key', 'mut', { t0: T.s + 2.2 }), tick('Recall.ai tính phí riêng', 'warn', 'warn', { t0: T.s + 3 })] });
        }, 'Điều kiện'),
      ]),
      cursor: [click(op, 'head:video'), click(jn, 'jn'), click(q, 'send', { seg: 1 }), click(ok, 'sl:ok', { seg: 1 })],
      sfx: [{ t: 2.7, k: 'warn' }, { t: T.b - 0.35, k: 'bump' }, { t: room.t0, k: 'swish' }, { t: inn, k: 'ok' }, { t: w.t0, k: 'swish' }, { t: T.s + 1.9, k: 'card' }, { t: T.o, k: 'ok' }],
    };
  },
});
