episode({
  no: 4, slug: 'zalo', star: 'suong', theme: 'light',
  title: 'Đưa Zalo vào VNBot: làm đúng, hiểu đúng', sub: 'Nối Zalo cá nhân qua cầu nối cộng đồng và các giới hạn cần biết',
  close: 'Hiểu đúng rồi **hãy bật**', next: 'Sếp duyệt một chạm, kẹt thì tiếp quản',
  cues: [
    ['h1', 'Khách Việt nhắn Zalo suốt ngày, mà bạn sale thì chỉ có hai tay.'],
    ['b', 'Đưa Zalo vô VNBot được không? Được, nhưng phải hiểu cho đúng.', 0.3],
    ['d1', 'Nhắn bot một câu: kết nối Zalo cá nhân qua cầu nối zca.', 0.5],
    ['d2', 'Bot gửi mã QR. Mở Zalo trên điện thoại ra, quét một cái để đăng nhập.', 0.5],
    ['d3', 'Khách nhắn tới, bot mở file tồn kho, soạn nháp. Mình bấm Gửi là khách nhận.', 0.6],
    ['s1', 'Nói thẳng nghen: cầu nối này của cộng đồng, còn thử nghiệm, chưa phải kết nối Zalo OA.', 0.1],
    ['s2', 'Xài tài khoản Zalo phụ, đừng lấy số đang bán hàng, kẻo bị khóa.', 0.1],
    ['s3', 'Muốn chắc hơn thì có Telegram, Slack, WhatsApp trong mục Nhắn tin.', 0.1],
    ['o', 'Kẹt chỗ nào, vô nhóm Zalo cộng đồng VNBot hỏi, có người chỉ liền.'],
  ],
  build(T) {
    const go = T.d1_ + 0.15, qr = T.d2 + 0.55, cn = T.d2_ - 0.2, send = T.d3 + 4.2;
    const side = [SEC('BÁN HÀNG'), BOT('Sen', 'sen', 'Chăm sóc khách', '14:02', { on: 1, work: [T.d3 + 0.9, T.d3 + 2.1], d2: [send + 0.7, 'Đã gửi báo giá'] }), BOT('Rằn', 'ran', 'Tìm khách sỉ', 'Hôm qua'), SEC('VẬN HÀNH'), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00')];
    const msg = 'Kết nối Zalo cá nhân qua cầu nối zalo bridge zca (github.com/RFS-ADRENO/zca-js).';
    /** Mã QR minh họa: ô ngẫu nhiên, máy quét không đọc được. */
    const qrArt = (x, y, w) => { const c = S.ctx, n = 25, u = w / n; box(x - 10, y - 10, w + 20, w + 20, 12, '#fff', '#D9DCE2', 1.2); c.fillStyle = '#111'; const eye = (i, j) => (i < 8 && j < 8) || (i > 16 && j < 8) || (i < 8 && j > 16) || (i > 9 && i < 15 && j > 9 && j < 15); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!eye(i, j) && seeded(i * 31 + j * 7 + 5) > 0.52) c.fillRect(x + i * u, y + j * u, u + 0.4, u + 0.4); for (const [i, j] of [[0, 0], [18, 0], [0, 18]]) { c.fillStyle = '#111'; c.fillRect(x + i * u, y + j * u, u * 7, u * 7); c.fillStyle = '#fff'; c.fillRect(x + (i + 1) * u, y + (j + 1) * u, u * 5, u * 5); c.fillStyle = '#111'; c.fillRect(x + (i + 2) * u, y + (j + 2) * u, u * 3, u * 3); } badge('zalo', x + w / 2, y + w / 2, u * 5.6); };
    const o = { t0: T.d1 - 0.4, t1: T.d3 + 0.05, bot: { s: 'Sen', shape: 'sen' }, side, type: [{ t: T.d1 + 0.3, s: msg, send: go, cps: 25 }],
      items: [{ k: 'sys', t: 0, s: 'Hôm nay 14:00' }, { k: 'me', t: go, s: msg }, { k: 'tools', t: go + 0.2, dur: 0.75, list: [{ s: 'Cài cầu nối zca-js', ic: 'monitor' }] },
        { k: 'card', t: qr, w: 330, rows: [{ k: 'p', s: 'Mở Zalo trên điện thoại rồi quét mã này để đăng nhập ạ.', c: 'ink', w: 600, sz: 15.5 }, { k: 'g', h: 16 }, { k: 'fn', h: 172, d(x, y, w) { qrArt(S.P ? x + 12 : x + w / 2 - 78, y, 156); } }] },
        { k: 'sys', t: cn + 0.35, s: 'Đã đăng nhập Zalo', ic: 'check', c: 'ok' }] };
    const scan = { t0: T.d2 + 1.55, t1: T.d3 + 0.05, skin: 'zalo', title: 'Quét mã QR', clock: '14:01', msgs: [], screen(x, y, w, h) {
      const c = S.ctx, m = 190, qx = x + (w - m) / 2, qy = y + 130, k = clamp((S.t - scan.t0 - 0.3) / 0.6), ok = S.t >= cn; c.fillStyle = '#1B1E24'; c.fillRect(x, y, w, h);
      withAlpha(k, () => qrArt(qx, qy, m)); c.strokeStyle = ok ? '#2FBF71' : '#3D8BFF'; c.lineWidth = 6; c.lineCap = 'round'; const g = 30, l = 40, X0 = qx - g, X1 = qx + m + g, Y0 = qy - g, Y1 = qy + m + g; for (const [a, b, dx, dy] of [[X0, Y0, 1, 1], [X1, Y0, -1, 1], [X0, Y1, 1, -1], [X1, Y1, -1, -1]]) { c.beginPath(); c.moveTo(a + dx * l, b); c.lineTo(a, b); c.lineTo(a, b + dy * l); c.stroke(); }
      if (!ok) { const v = Y0 + (Y1 - Y0) * (0.5 + 0.5 * Math.sin(S.t * 4)); c.fillStyle = 'rgba(61,139,255,.85)'; c.fillRect(X0 + 8, v, X1 - X0 - 16, 4); }
      tx(ok ? 'Đã quét' : 'Đưa mã vào khung', x + w / 2, Y1 + 52, 19, '#fff', 700, 'center'); } };
    const ask = 'Shop ơi trà sen với trà lài còn hàng không? Lấy 2 sen 1 lài nha.', rep = 'Dạ còn đủ ạ. 2 trà sen 320.000đ, 1 trà lài 120.000đ, tổng 440.000đ, miễn phí ship. Chị cho em xin địa chỉ nha!';
    const c = { t0: T.d3 - 0.3, t1: T.s1 + 0.05, dir: -1, bot: { s: 'Sen', shape: 'sen' }, side, items: [{ k: 'sys', t: 0, s: 'Hôm nay 14:02' }, { k: 'ext', t: T.d3 + 0.35, logo: 'zalo', who: 'Khách · Zalo', s: ask }, { k: 'tools', t: T.d3 + 0.85, dur: 1.2, list: [{ s: 'Mở Tồn kho.xlsx' }, { s: 'Dò trà sen, trà lài', ic: 'search' }] }, { k: 'draft', t: T.d3 + 2.2, id: 'dr', logo: 'zalo', src: 'Zalo', to: 'Khách · Zalo', s: rep, w: 480 }, { k: 'bot', t: send + 0.85, s: 'Dạ em gửi cho khách rồi ạ.' }], cam: [{ t: T.d3 + 2.2, z: 1.1, x: 0.6, y: 0.7 }] };
    const ph = { t0: 0.1, t1: hookEnd(T), skin: 'zalo', title: 'Trà Sen Tây Hồ', sub: 'Tin nhắn trên Zalo', clock: '14:02', msgs: [{ t: 0.5, me: 1, s: 'Shop ơi còn trà sen không?' }, { t: 1.2, me: 1, s: 'Ship Cần Thơ bao nhiêu?' }, { t: 1.9, me: 1, s: 'Có hộp quà không shop?' }, { t: 2.6, me: 1, s: 'Alo shop ơi' }, { t: 3.3, me: 1, s: 'Shop bán không vậy?' }] };
    const w1 = { t0: T.s1 - 0.15, t1: T.s3 + 0.05 }, w2 = { t0: T.s3 - 0.1, t1: T.o + 0.05 };
    return {
      scenes: frame(T, () => {
        phone({ ...ph, x: pick(1390, 540), y: pick(495, 975), s: pick(1.18, 1.32), ry: pick(-0.34, -0.16), rx: 0.08, rz: 0.03 });
        lead('**47 tin** đang chờ. Sale có hai tay.', 0.1, hookEnd(T), '#0068FF');
      }, 'Tin Zalo dồn dập', 'd1', [
        appScene(o, 'Kết nối Zalo', () => { phone({ ...scan, x: pick(1530, 850), y: pick(530, 1060), s: pick(1.06, 1), ry: -0.2, rx: 0.05, rz: 0.02 }); }), appScene(c, 'Trả lời khách'),
        scene(w1.t0, w1.t1, () => {
          midCard({ ...w1, x: pick(540, 540), y: pick(450, 560), w: 400, s: pick(1.7, 1.9), ry: 0.14, rows: [{ k: 'li', logo: 'zalo', s: 'Cầu nối Zalo cộng đồng' }, { k: 'div' }, tick('Nhận tin, soạn nháp, gửi sau khi duyệt', 'check', 'ok', { t0: T.s1 + 0.6 }), tick('Đang thử nghiệm', 'warn', 'warn', { t0: T.s1 + 1.6 }), tick('Chưa phải kết nối Zalo OA', 'x', 'bad', { t0: T.s1 + 3 })] });
          midCard({ ...w1, t0: T.s2 - 0.1, x: pick(1380, 540), y: pick(450, 1150), w: 400, s: pick(1.7, 1.9), ry: -0.14, edge: 'warn', seed: 3, rows: [{ k: 'h', s: 'Trước khi bật' }, { k: 'g', h: 6 }, tick('Dùng tài khoản Zalo phụ', 'users', 'mut', { t0: T.s2 + 0.2 }), tick('Không gửi cookie, mã OTP cho ai', 'key', 'mut', { t0: T.s2 + 1.2 }), tick('Luôn để chế độ Hỏi', 'shield', 'mut', { t0: T.s2 + 2.2 })] });
          note('Hướng dẫn đủ ở vnbot.run/help, mục Zalo', T.s2 + 0.6, T.s2_ + 0.1, 'link');
          beside('Chưa phải kết nối **Zalo OA**', T.s1 + 1.2, T.s2 - 0.05, PAL.son);
        }, 'Giới hạn cần biết'),
        scene(w2.t0, w2.t1, () => {
          midCard({ ...w2, y: pick(445, 860), w: 500, rows: [{ k: 'h', s: 'Nhắn tin' }, { k: 'g', h: 6 }, ...[['telegram', 'Telegram'], ['slack', 'Slack'], ['whatsapp', 'WhatsApp']].map(([l, s], i) => ({ k: 'li', logo: l, s, t0: T.s3 + 0.35 + i * 0.4, r: { s: 'Kết nối', kind: 'sec' } }))] });
          note('Hiện ra khi máy chủ đã được cấu hình', T.s3 + 1.6, T.s3_ + 0.1, 'gear', 'gold');
        }, 'Kênh có sẵn'),
      ]).map((s, i) => (i ? s : { ...s, src: [ph] })),
      cursor: [click(go, 'send'), click(send, 'dr:ok', { seg: 1 })],
      sfx: [{ t: T.b - 0.35, k: 'bump' }, { t: cn + 0.1, k: 'ok' }, { t: T.s1 + 3, k: 'warn' }, { t: T.s2 - 0.1, k: 'card' }, { t: T.s3 - 0.1, k: 'swish' }, { t: T.o, k: 'ok' }],
    };
  },
});
