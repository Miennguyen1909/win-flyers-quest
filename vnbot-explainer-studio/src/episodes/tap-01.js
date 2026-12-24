episode({
  no: 1, slug: 'toan-canh', star: 'sen', theme: 'dark',
  title: 'Đội trực AI cho shop của bạn', sub: 'Khách nhắn đêm, có bot đọc tin và soạn sẵn câu trả lời',
  close: 'Khách nhắn giờ nào **cũng có người trực**', next: 'Mỗi phòng ban một Không gian riêng',
  cues: [
    ['h1', 'Mười một giờ đêm, khách nhắn hỏi giá. Cả shop ngủ hết rồi.'],
    ['h2', 'Sáng mở máy trả lời thì người ta mua chỗ khác mất tiêu.', 0.1],
    ['b', 'Đây là VNBot: đội bot AI trực tin nhắn, làm việc bằng tiếng Việt.', 0.3],
    ['d1', 'Khách nhắn tới, bé Sen tự mở bảng giá, tra luôn phí ship.', 0.2],
    ['d2', 'Rồi soạn sẵn câu trả lời, đúng giá, đúng chính sách của mình.', 0.4],
    ['d3', 'Anh chị liếc qua, bấm Gửi. Khách nhận được liền.', 0.7],
    ['d4', 'Bảy giờ sáng, bé Chưng gom doanh thu, đơn mới, báo cáo gọn lỏn.', 0.5],
    ['s1', 'Có sẵn hai mươi hai mẫu bot tiếng Việt, khỏi mò từ đầu.', 0.1],
    ['s2', 'Cài trên máy thì bot làm khi máy mở. Muốn trực xuyên đêm, đặt VNBot lên máy chủ riêng.', 0.2],
    ['o', 'Tải miễn phí tại vnbot.run, giao việc đầu tiên ngay tối nay nghen anh chị.'],
  ],
  build(T) {
    const hook = { t0: 0.1, t1: T.h1_ + 0.15 }, late = T.h2;
    const side = [
      { k: 'sec', s: 'BÁN HÀNG' },
      { k: 'bot', s: 'Sen', shape: 'sen', d: 'Chăm sóc khách', time: '23:47', on: (t) => (t < T.d4 - 0.1 ? 1 : 0), work: [T.d1 + 0.9, T.d2 - 0.1], d2: [T.d3 + 1.9, 'Đã gửi báo giá trà sen'] },
      { k: 'bot', s: 'Rằn', shape: 'ran', d: 'Tìm khách sỉ', time: 'Hôm qua' },
      { k: 'sec', s: 'NỘI DUNG' },
      { k: 'bot', s: 'Áo Dài', shape: 'aodai', d: 'Bài ra mắt đã xếp lịch', time: 'Thứ Hai' },
      { k: 'sec', s: 'VẬN HÀNH' },
      { k: 'bot', s: 'Chưng', id: 'chung', shape: 'chung', d: 'Báo cáo mỗi sáng', time: '07:00', on: (t) => (t >= T.d4 - 0.1 ? 1 : 0) },
    ];
    const send = T.d3 + 1.35;
    const sen = { t0: T.d1 - 0.35, t1: T.d4 + 0.1, side, bot: { s: 'Sen', shape: 'sen' }, items: [
      { k: 'sys', t: 0, s: 'Hôm nay 23:47' },
      { k: 'ext', t: T.d1 + 0.25, logo: 'zalo', who: 'Khách · Zalo', s: 'Shop ơi, combo 3 hộp trà sen giá bao nhiêu? Ship về Đà Nẵng mất mấy ngày?' },
      { k: 'tools', t: T.d1 + 1, dur: T.d2 - T.d1 - 1.1, list: [{ s: 'Đọc bảng giá · Bảng giá 2026.xlsx' }, { s: 'Tra phí ship · Đà Nẵng', ic: 'search' }] },
      { k: 'draft', t: T.d2 + 0.15, id: 'dr', logo: 'zalo', src: 'Zalo', to: 'Khách · Zalo', s: 'Dạ combo 3 hộp trà sen là **450.000đ**, đang miễn phí ship. Về Đà Nẵng mất 2–3 ngày ạ. Chị cho em xin địa chỉ để lên đơn nha!', w: 470 },
      { k: 'sys', t: send + 0.75, s: 'Đã gửi cho khách trên Zalo', ic: 'check', c: 'ok' },
    ], cam: [{ t: T.d2, z: 1.16, x: 0.55, y: 0.9 }, { t: send + 0.9, z: 1, d: 0.8 }] };
    const chung = { t0: T.d4 - 0.15, t1: T.s1 + 0.1, dir: -1, side, bot: { s: 'Chưng', shape: 'chung' }, items: [
      { k: 'sys', t: 0, s: 'Hôm nay 07:00' },
      { k: 'tools', t: T.d4 + 0.3, dur: 1.5, list: [{ s: 'Lịch chạy · 07:00 mỗi sáng', ic: 'clock' }, { s: 'Đọc Google Sheets · Doanh thu tháng 12' }, { s: 'Đọc Gmail · 14 đơn mới', ic: 'chat' }] },
      { k: 'card', t: T.d4 + 1.95, w: 470, rows: [
        { k: 'p', s: 'Báo cáo sáng nay', c: 'mut', w: 700, sz: 14.5 }, { k: 'g', h: 4 },
        { k: 'fn', h: 52, d(x, y) { tx(count(0, 18.4, T.d4 + 2).toFixed(1).replace('.', ',') + ' triệu', x, y + 24, 40, S.th.ink, 800); const w = mw('18,4 triệu', 40, 800); box(x + w + 16, y + 9, 74, 30, 15, S.th.sel); tx('+' + Math.round(count(0, 12, T.d4 + 2)) + '%', x + w + 53, y + 24.5, 16, S.th.ok, 700, 'center'); } },
        { k: 'fn', h: 64, d(x, y, w) { const v = [9, 11, 10, 14, 12, 16.4, 18.4]; v.forEach((q, i) => { const k = spring(S.t - T.d4 - 2.1 - i * 0.07, 2, 0.7), bw = (w - 60) / 7, h = q * 3 * k; box(x + i * (bw + 10), y + 58 - h, bw, h, 5, i === 6 ? S.th.prim : S.th.soft); }); } },
        { k: 'div' }, { k: 'p', s: '**14 đơn mới**, 2 đơn cần gọi xác nhận', c: 'ink' }, { k: 'p', s: 'Combo trà sen bán chạy nhất tuần', c: 'ink' } ] },
    ] };
    const L = { bot: ['Bản tin buổi sáng', 'Phân loại hộp thư', 'Tìm khách hàng tiềm năng', 'Theo dõi cam kết với khách', 'Điều phối phỏng vấn', 'Bản tin ngành'], sh: ['ran', 'suong', 'longden', 'tre', 'aodai', 'non'] };
    const ph1 = { t0: 0.15, t1: hookEnd(T), skin: 'zalo', title: 'Trà Sen Tây Hồ', sub: 'Tin nhắn trên Zalo', clock: (t) => (t < late ? '23:47' : '08:15'), msgs: [{ t: 0.75, me: 1, s: 'Shop ơi, combo 3 hộp trà sen giá bao nhiêu?' }, { t: 1.9, me: 1, s: 'Ship về Đà Nẵng mất mấy ngày ạ?' }, { t: 3.1, me: 1, s: 'Shop còn đó không?' }, { t: late + 1.1, s: 'Dạ em chào chị, chị cần gì ạ?' }, { t: late + 2.1, me: 1, s: 'Thôi em, chị mua chỗ khác rồi' }] };
    const local = (a, b) => ({ t0: a, t1: b });
    return {
      scenes: [
        { ...scene(0, hookEnd(T), () => {
          phone({ ...ph1, x: pick(1390, 540), y: pick(505, 975), s: pick(1.2, 1.34), ry: pick(-0.34, -0.16), rx: 0.08, rz: 0.03 });
          kinetic('**23:47** khách hỏi giá. Shop đã ngủ.', { ...hook, x: pick(130, 540), y: pick(450, 300), size: pick(112, 88), max: pick(820, 930), align: pick('left', 'center') });
          kinetic('8 giờ sáng trả lời: **khách mua chỗ khác.**', { t0: late, t1: hookEnd(T), x: pick(130, 540), y: pick(450, 300), size: pick(108, 82), max: pick(820, 930), align: pick('left', 'center'), hot: PAL.sen });
        }, 'Mất khách ban đêm'), src: [ph1] },
        scene(T.b - 0.35, T.d1 - 0.2, () => bump(EP(), T.b - 0.35, T.d1 - 0.2), 'Đội trực AI'),
        { ...scene(sen.t0, sen.t1, () => { app(sen); note('Zalo qua tiện ích cộng đồng, xem tập 04', T.d1 + 1.1, T.d2 - 0.1, 'app'); }, 'Sen trả lời khách'), src: [sen] },
        { ...scene(chung.t0, chung.t1, () => app(chung), 'Báo cáo sáng'), src: [chung] },
        scene(T.s1 - 0.2, T.s2 + 0.15, () => {
          const w = local(T.s1 + 0.08, T.s2 + 0.15); L.bot.forEach((n, i) => floatCard({ ...w, t0: w.t0 + i * 0.09, x: pick(1100 + (i % 2) * 480, 292 + (i % 2) * 496), y: pick(260 + Math.floor(i / 2) * 220, 880 + Math.floor(i / 2) * 200), w: 336, s: pick(1.38, 1.42), ry: -0.2, rx: 0.1, seed: i, rows: [{ k: 'li', mas: L.sh[i], s: n }] }));
          const n = Math.round(count(0, 22, T.s1, 1.1)); withAlpha(env(S.t, w.t0, w.t1), () => { tx(n, pick(440, 540), pick(400, 420), pick(330, 340), S.th.hot, 800, 'center'); }); kinetic('mẫu bot tiếng Việt, miễn phí trong **Kho bot**', { ...w, x: pick(440, 540), y: pick(650, 660), size: pick(54, 56), max: pick(640, 900) });
        }, '22 mẫu bot'),
        scene(T.s2 - 0.15, T.o + 0.05, () => {
          const a = T.s2 - 0.15, b = T.o + 0.05, m = a + 1.9; const col = (i) => pick(570 + i * 780, 540), row = (i) => pick(500, 530 + i * 590);
          floatCard({ t0: a, t1: b, x: col(0), y: row(0), w: 380, s: pick(1.85, 2.05), ry: 0.16, rx: 0.06, rows: [{ k: 'li', ic: 'monitor', s: 'Máy của bạn', d: 'Windows, macOS, Linux' }, { k: 'div' }, { k: 'li', ic: 'check', icc: 'ok', s: 'Miễn phí' }, { k: 'li', ic: 'clock', s: 'Bot làm khi máy bạn bật' }] });
          floatCard({ t0: m, t1: b, x: col(1), y: row(1), w: 380, s: pick(1.85, 2.05), ry: -0.16, rx: 0.06, seed: 2, edge: 'prim', rows: [{ k: 'li', ic: 'home', s: 'Máy chủ của bạn', d: 'Docker trên VPS Linux' }, { k: 'div' }, { k: 'li', ic: 'moon', s: 'Chạy cả khi tắt máy cá nhân' }, { k: 'li', ic: 'lock', s: 'Dữ liệu ở nơi bạn chọn' }] });
        }, 'Chạy ở đâu'),
        scene(T.o - 0.05, T.end + 1, () => outro(EP(), T.o - 0.05), 'Tải VNBot'),
      ],
      cursor: [click(send, 'dr:ok')],
      sfx: [{ t: T.b - 0.35, k: 'bump' }, { t: T.o, k: 'ok' }],
    };
  },
});
