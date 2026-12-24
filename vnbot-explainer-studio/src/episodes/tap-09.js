episode({
  no: 9, slug: 'khach-cu', star: 'longden', theme: 'dark',
  title: 'Đánh thức khách cũ đang ngủ trong file Excel', sub: 'Lọc khách lâu chưa mua, soạn tin riêng và hẹn chạy mỗi tuần',
  close: 'Hỏi thăm trước, **bán hàng sau**', next: 'Phân quyền, ngân sách, bảo mật',
  cues: [
    ['h1', 'Khách mới thì tốn tiền quảng cáo. Khách cũ thì nằm im trong file Excel.'],
    ['b', 'Sao mình không hỏi thăm người đã từng mua?', 0.3],
    ['d1', 'Đưa bot file khách hàng, biểu nó lọc ai hai tháng rồi chưa quay lại.', 0.2],
    ['d2', 'Một ngàn hai trăm bốn mươi tám khách, lọc còn tám mươi sáu người.', 0.2],
    ['d3', 'Rồi bot viết riêng cho từng người. Chị Lan mê trà sen thì nhắc trà sen.', 0.2],
    ['d4', 'Mình duyệt xong bot gửi qua Gmail. Thứ Hai nào cũng tự lọc lại.', 0.5],
    ['s1', 'Nói thẳng: VNBot không có nút gửi hàng loạt lên Zalo OA.', 0.1],
    ['s2', 'Muốn gửi ở đó thì đem danh sách qua công cụ của Zalo, và chỉ nhắn người đã đồng ý.', 0.1],
    ['o', 'Khách cũ không khó, chỉ là lâu rồi chưa ai hỏi thăm. Vô vnbot.run nghen anh chị.'],
  ],
  build(T) {
    const send = T.d1 + 3.4, ok = T.d4 + 1.7, cn = T.d2 + 0.6, tg = T.d4 + 3.6;
    const side = [SEC('BÁN HÀNG'), BOT('Lồng Đèn', 'longden', 'Hỏi thăm khách cũ', '09:30', { on: 1, work: [send + 0.2, T.d2 + 0.5] }), BOT('Sen', 'sen', 'Chăm sóc khách', '09:12'), SEC('VẬN HÀNH'), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00')], B = { s: 'Lồng Đèn', shape: 'longden' };
    const ask = 'Lọc khách 2 tháng rồi chưa mua lại giùm anh.';
    const a = { t0: T.d1 - 0.4, t1: T.d2 + 0.1, bot: B, side, items: [{ k: 'sys', t: 0, s: 'Hôm nay 09:30' }, { k: 'file', t: T.d1 + 0.35, files: [{ s: 'Khách hàng 2026.xlsx' }] }, { k: 'me', t: send, s: ask }, { k: 'tools', t: send + 0.2, dur: 1.3, list: [{ s: 'Đọc Khách hàng 2026.xlsx' }, { s: 'So ngày mua gần nhất', ic: 'clock' }] }], type: [{ t: T.d1 + 1, s: ask, send, cps: 24 }] };
    const num = { t0: T.d2 - 0.2, t1: T.d3 + 0.1 };
    const mails = [['Chị Lan', 'mê trà sen', 'Chị Lan ơi, trà sen mẻ mới vừa ướp xong. Em để dành chị 2 hộp nha?'], ['Anh Phúc', 'mua quà biếu', 'Anh Phúc ơi, năm nay có hộp quà Tết mới, khắc tên được luôn ạ.'], ['Cô Hạnh', 'uống trà lài', 'Cô Hạnh ơi, trà lài cô hay uống đang có lại rồi ạ.']];
    const b = { t0: T.d3 - 0.3, t1: T.s1 + 0.05, dir: -1, bot: B, side, items: [{ k: 'sys', t: 0, s: 'Hôm nay 09:33' }, { k: 'card', t: T.d3 + 0.2, w: 560, rows: [{ k: 'p', s: '86 tin nháp, mỗi người một tin', c: 'ink', w: 700, sz: 17 }, { k: 'g', h: 6 }, ...mails.map(([n, d, s], i) => ({ k: 'fn', h: 68, t0: T.d3 + 0.45 + i * 0.75, d(x, y, w) { S.ctx.fillStyle = S.th.line; S.ctx.fillRect(x, y, w, 1); const q = tx(n, x, y + 18, 15.5, S.th.ink, 700); tx(d, x + q + 10, y + 18.5, 13.5, S.th.mut, 500); para(s, x, y + 30, 14, S.th.mut, 400, w, 1.35); } }))] },
      { k: 'ask', t: T.d4 + 0.05, id: 'gm', logo: 'gmail', w: 470, title: 'Gửi 86 thư?', src: 'Gmail', detail: 'Chỉ gửi khách đã đồng ý nhận thư' }, { k: 'sys', t: ok + 0.8, s: 'Đã cho phép một lần', ic: 'check', c: 'ok' }],
      panels: [{ t0: ok + 1, t1: T.s1 + 2, title: 'Quy trình', rows: [{ k: 'p', s: 'Hỏi thăm khách cũ', c: 'ink', w: 700, sz: 17 }, { k: 'g', h: 6 }, { k: 'li', ic: 'clock', s: 'Mỗi thứ Hai', r: { kind: 'txt', s: '08:30', c: 'ink' } }, { k: 'li', ic: 'check', s: 'Đang hoạt động', r: { kind: 'tog', id: 'tg', on: () => flip('tg') } }, { k: 'div' }, { k: 'p', s: 'Lọc khách 2 tháng chưa mua, soạn tin, đưa mình duyệt.' }] }] };
    const w = { t0: T.s1 - 0.15, t1: T.o + 0.05 };
    return {
      scenes: frame(T, () => {
        leadCard({ t0: 0.25, t1: hookEnd(T), rows: [{ k: 'h', s: 'Khách hàng 2026.xlsx' }, { k: 'g', h: 8 }, { k: 'tb', cols: [0.5, 0.5], head: ['Tên', 'Mua gần nhất'], t0: 0.4, rows: [['Chị Lan', '12/09/2026'], ['Anh Phúc', '03/10/2026'], ['Cô Hạnh', '28/08/2026'], ['Chị Trâm', '15/07/2026']].map((c, i) => ({ c, t: 0.5 + i * 0.25, hl: 2.4 + i * 0.3, hl2: 99, bad: 1 })) }] });
        lead('Khách cũ **đang ngủ** trong Excel', 0.1, hookEnd(T), '#FF8A80');
      }, 'Khách cũ nằm im', 'd1', [
        appScene(a, 'Đưa file, giao việc'),
        scene(num.t0, num.t1, () => {
          const v = count(1248, 86, cn + 1, 1.7), x = S.W / 2; withAlpha(env(S.t, num.t0, num.t1), () => {
            const N = 24, g = pick(52, 38), R = pick(4, 5), C = pick(24, 19), x0 = x - ((C - 1) * g) / 2, y0 = pick(640, 960); for (let i = 0; i < R * C; i++) { const keep = seeded(i * 3 + 5) < 0.09, k = keep ? 1 : 1 - E.io((S.t - cn - 1 - seeded(i) * 1.1) / 0.5), px = x0 + (i % C) * g, py = y0 + Math.floor(i / C) * g; withAlpha(Math.max(0.1, k), () => { S.ctx.fillStyle = keep && S.t > cn + 1.8 ? S.th.hot : 'rgba(245,241,232,.5)'; S.ctx.beginPath(); S.ctx.arc(px, py, pick(15, 12) * (keep ? 1 + 0.25 * prog(S.t, cn + 1.8, cn + 2.3) : 0.55 + 0.45 * k), 0, 7); S.ctx.fill(); }); } void N;
            tx(nf(v), x, pick(310, 520), pick(290, 300), S.th.hot, 800, 'center'); });
          kinetic(S.t < cn + 1.2 ? 'khách trong file' : 'khách **2 tháng** chưa quay lại', { t0: S.t < cn + 1.2 ? num.t0 + 0.2 : cn + 1.2, t1: S.t < cn + 1.2 ? cn + 1.25 : num.t1, x, y: pick(500, 745), size: pick(62, 62), max: pick(1200, 900) }); sample(num.t0, num.t1);
        }, 'Lọc 1.248 còn 86'),
        appScene(b, 'Mỗi người một tin'), mark(T.d4, 'Duyệt và hẹn mỗi thứ Hai'),
        scene(w.t0, w.t1, () => {
          floatCard({ ...w, x: pick(560, 540), y: pick(450, 560), w: 410, s: pick(1.7, 1.85), ry: 0.16, rx: 0.06, rows: [{ k: 'h', s: 'Gửi hàng loạt' }, { k: 'g', h: 6 }, { k: 'li', logo: 'gmail', s: 'Gmail', d: 'Sau khi mình duyệt', r: { kind: 'badge', s: 'Được', c: 'ok' } }, { k: 'li', logo: 'zalo', s: 'Zalo OA', d: 'Dùng công cụ của Zalo', t0: T.s1 + 0.9, r: { kind: 'badge', s: 'Không có', c: 'bad' } }] });
          floatCard({ ...w, t0: T.s2 - 0.1, x: pick(1380, 540), y: pick(450, 1130), w: 410, s: pick(1.7, 1.85), ry: -0.16, rx: 0.06, seed: 2, edge: 'prim', rows: [{ k: 'h', s: 'Muốn gửi qua Zalo OA' }, { k: 'g', h: 6 }, tick('Lấy danh sách 86 khách', 'file', 'mut', { t0: T.s2 + 0.3 }), tick('Gửi bằng công cụ của Zalo', 'up', 'mut', { t0: T.s2 + 1.5 }), tick('Chỉ nhắn người đã đồng ý', 'shield', 'ok', { t0: T.s2 + 2.8 })] });
          beside('Không có nút **gửi hàng loạt** lên Zalo OA', T.s1 + 1.2, T.s2 - 0.05, '#FF8A80');
        }, 'Giới hạn với Zalo OA'),
      ]),
      cursor: [click(send, 'send'), click(ok, 'gm:ok', { seg: 1 }), click(tg, 'tg')],
      sfx: [{ t: 2.4, k: 'warn' }, { t: T.b - 0.35, k: 'bump' }, { t: num.t0, k: 'swish' }, ...Array.from({ length: 14 }, (_, i) => ({ t: cn + 1 + i * 0.09, k: 'count' })), { t: cn + 2.4, k: 'ok' }, { t: tg + 0.1, k: 'ok' }, { t: w.t0, k: 'swish' }, { t: T.s2 - 0.1, k: 'card' }, { t: T.o, k: 'ok' }],
    };
  },
});
