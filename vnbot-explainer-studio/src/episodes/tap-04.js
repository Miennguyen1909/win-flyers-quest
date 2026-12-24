episode({
  no: 4, slug: 'zalo', star: 'suong', theme: 'light',
  title: 'Đưa Zalo vào VNBot: làm đúng, hiểu đúng', sub: 'Kết nối Zalo qua plugin cộng đồng và các giới hạn cần biết',
  close: 'Hiểu đúng rồi **hãy bật**', next: 'Sếp duyệt một chạm, kẹt thì tiếp quản',
  cues: [
    ['h1', 'Khách Việt nhắn Zalo suốt ngày, mà bạn sale thì chỉ có hai tay.'],
    ['b', 'Đưa Zalo vô VNBot được không? Được, nhưng phải hiểu cho đúng.', 0.3],
    ['d1', 'Bấm Kết nối ứng dụng, qua Các tiện ích mở rộng, tìm Zalo.', 0.2],
    ['d2', 'Xem trước coi nó xin quyền gì. Ưng thì bấm Kết nối.', 0.3],
    ['d3', 'Khách nhắn tới, bot mở file tồn kho, soạn nháp. Mình bấm Gửi là khách nhận.', 0.6],
    ['s1', 'Nói thẳng nghen: plugin này của cộng đồng, còn thử nghiệm, chưa phải kết nối Zalo OA.', 0.1],
    ['s2', 'Xài tài khoản thử trước, đọc kỹ điều khoản Zalo, kẻo bị hạn chế.', 0.1],
    ['s3', 'Muốn chắc hơn thì có Telegram, Slack, WhatsApp trong mục Nhắn tin.', 0.1],
    ['o', 'Kẹt chỗ nào, vô nhóm Zalo cộng đồng VNBot hỏi, có người chỉ liền.'],
  ],
  build(T) {
    const ap = T.d1 + 0.85, tb = T.d1 + 2.35, pv = T.d2 + 0.4, cn = T.d2_ - 0.25, send = T.d3 + 4.2;
    const side = [SEC('BÁN HÀNG'), BOT('Sen', 'sen', 'Chăm sóc khách', '14:02', { on: 1, work: [T.d3 + 0.9, T.d3 + 2.1], d2: [send + 0.7, 'Đã gửi báo giá'] }), BOT('Rằn', 'ran', 'Tìm khách sỉ', 'Hôm qua'), SEC('VẬN HÀNH'), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00')];
    const gone = pv + 0.35;
    const o = { t0: T.d1 - 0.4, t1: T.d3 + 0.05, bot: { s: 'Sen', shape: 'sen' }, side, list: [[0, T.d3 + 1]], items: [{ k: 'sys', t: 0, s: 'Hôm nay 14:00' }],
      modals: [{ t0: ap + 0.1, t1: T.d3 + 0.4, w: 480, rows: [
        { k: 'h', s: 'Tích hợp', x: 1, until: gone }, { k: 'g', h: 8, until: gone }, { k: 'tabs', list: ['Ứng dụng', 'Các tiện ích mở rộng'], ids: ['t0', 'tb'], on: (t) => (t > tb ? 1 : 0), until: gone },
        { k: 'in', ph: 'Tìm kiếm', ic: 'search', until: gone, val: 'Zalo', t: tb + 0.3, cps: 9 }, { k: 'g', h: 8, until: gone },
        { k: 'li', logo: 'googlesheets', s: 'Google Sheets', d: 'Đọc và ghi bảng tính', until: tb + 0.1, r: { s: 'Thêm' } }, { k: 'li', logo: 'gmail', s: 'Gmail', d: 'Đọc và gửi thư', until: tb + 0.1, r: { s: 'Thêm' } }, { k: 'li', logo: 'slack', s: 'Slack', d: 'Nhắn tin trong nhóm', until: tb + 0.1, r: { s: 'Thêm' } },
        { k: 'li', logo: 'zalo', s: 'Zalo (cộng đồng)', d: 'Thử nghiệm, chạy trên máy của bạn', from: tb + 0.5, t0: tb + 0.5, until: gone, r: { s: 'Xem trước', id: 'pv', kind: 'sec' } },
        { k: 'li', logo: 'zalo', s: 'Zalo (cộng đồng)', d: 'Thử nghiệm, chạy trên máy của bạn', from: gone }, { k: 'div', from: gone },
        tick('Đọc tin nhắn tới', 'chat', 'mut', { from: gone, t0: gone + 0.1 }), tick('Gửi tin: hỏi mình trước', 'shield', 'ok', { from: gone, t0: gone + 0.25 }), tick('Tài khoản có thể bị Zalo hạn chế', 'warn', 'warn', { from: gone, t0: gone + 0.4 }),
        { k: 'g', h: 10, from: gone }, { k: 'btns', from: gone, al: 'r', list: [{ s: 'Huỷ', id: 'x1' }, { s: 'Kết nối', id: 'cn', kind: 'prim', doneS: 'Đã kết nối' }] } ] }] };
    const ask = 'Shop ơi trà sen với trà lài còn hàng không? Lấy 2 sen 1 lài nha.', rep = 'Dạ còn đủ ạ. 2 trà sen 320.000đ, 1 trà lài 120.000đ, tổng 440.000đ, miễn phí ship. Chị cho em xin địa chỉ nha!';
    const c = { t0: T.d3 - 0.3, t1: T.s1 + 0.05, dir: -1, bot: { s: 'Sen', shape: 'sen' }, side, items: [{ k: 'sys', t: 0, s: 'Hôm nay 14:02' }, { k: 'ext', t: T.d3 + 0.35, logo: 'zalo', who: 'Khách · Zalo', s: ask }, { k: 'tools', t: T.d3 + 0.85, dur: 1.2, list: [{ s: 'Mở Tồn kho.xlsx' }, { s: 'Dò trà sen, trà lài', ic: 'search' }] }, { k: 'draft', t: T.d3 + 2.2, id: 'dr', logo: 'zalo', src: 'Zalo', to: 'Khách · Zalo', s: rep, w: 480 }, { k: 'sys', t: send + 0.75, s: 'Đã gửi cho khách trên Zalo', ic: 'check', c: 'ok' }], cam: [{ t: T.d3 + 2.2, z: 1.1, x: 0.6, y: 0.7 }] };
    const ph = { t0: 0.1, t1: hookEnd(T), skin: 'zalo', title: 'Trà Sen Tây Hồ', sub: 'Tin nhắn trên Zalo', clock: '14:02', msgs: [{ t: 0.5, me: 1, s: 'Shop ơi còn trà sen không?' }, { t: 1.2, me: 1, s: 'Ship Cần Thơ bao nhiêu?' }, { t: 1.9, me: 1, s: 'Có hộp quà không shop?' }, { t: 2.6, me: 1, s: 'Alo shop ơi' }, { t: 3.3, me: 1, s: 'Shop bán không vậy?' }] };
    const w1 = { t0: T.s1 - 0.15, t1: T.s3 + 0.05 }, w2 = { t0: T.s3 - 0.1, t1: T.o + 0.05 };
    return {
      scenes: frame(T, () => {
        phone({ ...ph, x: pick(1390, 540), y: pick(495, 975), s: pick(1.18, 1.32), ry: pick(-0.34, -0.16), rx: 0.08, rz: 0.03 });
        lead('**47 tin** đang chờ. Sale có hai tay.', 0.1, hookEnd(T), '#0068FF');
      }, 'Tin Zalo dồn dập', 'd1', [
        appScene(o, 'Kết nối Zalo', () => note('Làm theo hướng dẫn trong nhóm cộng đồng VNBot', T.d1 + 2.2, T.d2 - 0.05, 'users')), appScene(c, 'Trả lời khách'),
        scene(w1.t0, w1.t1, () => {
          midCard({ ...w1, x: pick(540, 540), y: pick(450, 560), w: 400, s: pick(1.7, 1.9), ry: 0.14, rows: [{ k: 'li', logo: 'zalo', s: 'Plugin Zalo cộng đồng' }, { k: 'div' }, tick('Nhận tin, soạn nháp, gửi sau khi duyệt', 'check', 'ok', { t0: T.s1 + 0.6 }), tick('Đang thử nghiệm', 'warn', 'warn', { t0: T.s1 + 1.6 }), tick('Chưa phải kết nối Zalo OA', 'x', 'bad', { t0: T.s1 + 3 })] });
          midCard({ ...w1, t0: T.s2 - 0.1, x: pick(1380, 540), y: pick(450, 1150), w: 400, s: pick(1.7, 1.9), ry: -0.14, edge: 'warn', seed: 3, rows: [{ k: 'h', s: 'Trước khi bật' }, { k: 'g', h: 6 }, tick('Dùng tài khoản thử', 'users', 'mut', { t0: T.s2 + 0.2 }), tick('Đọc điều khoản của Zalo', 'file', 'mut', { t0: T.s2 + 1.2 }), tick('Luôn để chế độ Hỏi', 'shield', 'mut', { t0: T.s2 + 2.2 })] });
          beside('Chưa phải kết nối **Zalo OA**', T.s1 + 1.2, T.s2 - 0.05, PAL.son);
        }, 'Giới hạn cần biết'),
        scene(w2.t0, w2.t1, () => {
          midCard({ ...w2, y: pick(445, 860), w: 500, rows: [{ k: 'h', s: 'Nhắn tin' }, { k: 'g', h: 6 }, ...[['telegram', 'Telegram'], ['slack', 'Slack'], ['whatsapp', 'WhatsApp']].map(([l, s], i) => ({ k: 'li', logo: l, s, t0: T.s3 + 0.35 + i * 0.4, r: { s: 'Kết nối', kind: 'sec' } }))] });
          note('Hiện ra khi máy chủ đã được cấu hình', T.s3 + 1.6, T.s3_ + 0.1, 'gear', 'gold');
        }, 'Kênh có sẵn'),
      ]).map((s, i) => (i ? s : { ...s, src: [ph] })),
      cursor: [click(ap, 'apps'), click(tb, 'tb'), click(pv, 'pv'), click(cn, 'cn'), click(send, 'dr:ok', { seg: 1 })],
      sfx: [{ t: T.b - 0.35, k: 'bump' }, { t: cn + 0.1, k: 'ok' }, { t: T.s1 + 3, k: 'warn' }, { t: T.s2 - 0.1, k: 'card' }, { t: T.s3 - 0.1, k: 'swish' }, { t: T.o, k: 'ok' }],
    };
  },
});
