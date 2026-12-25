episode({
  no: 2, slug: 'khong-gian-rieng', star: 'aodai', theme: 'light',
  title: 'Mỗi phòng ban một Không gian riêng', sub: 'Tách bot, trò chuyện, trí nhớ và kết nối theo từng phòng ban',
  close: 'Nhà nào **ở nhà nấy**', next: 'Dạy bot thuộc bảng giá như nhân viên ruột',
  cues: [
    ['h1', 'Kế toán đọc nhầm chat của sale. Chi nhánh này thấy số của chi nhánh kia.'],
    ['h2', 'Dữ liệu dồn một chỗ, sớm muộn gì cũng có chuyện.', 0.2],
    ['b', 'Trong VNBot, mỗi phòng ban có một Không gian riêng.', 0.3],
    ['d1', 'Bấm dấu cộng trên thanh bên, chọn Không gian riêng mới.', 0.2],
    ['d2', 'Đặt tên Bán hàng, bấm Tạo không gian. Vậy là xong.', 0.5],
    ['d4', 'Bot, trò chuyện, trí nhớ, kết nối ứng dụng: nhà nào ở nhà nấy.', 0.3],
    ['d5', 'Thêm nhân viên thì vô mục Thành viên, sao chép link mời rồi gửi qua.', 0.3],
    ['d6', 'Link dùng một lần, hết hạn sau bảy ngày. Họ chỉ thấy đúng Không gian đó.', 0.2],
    ['s', 'Nhớ bật Điều khiển từ xa trước khi mời, vì dữ liệu nằm trên máy mình.', 0.2],
    ['o', 'Dọn nhà cho gọn, rồi mới tuyển bot. Vô vnbot.run làm thử liền nghen anh chị.'],
  ],
  build(T) {
    const plus = T.d1 + 1, neu = T.d1 + 2.5, mk = T.d2 + 2.4, inv = T.d5 + 1.75, cp = T.d5 + 3.2, tog = T.s + 1.3;
    const a = { t0: T.d1 - 0.4, t1: T.d4 + 0.1, bot: { s: 'Chưng', shape: 'chung' }, list: [[0, T.d4 + 1]],
      side: [SEC('CÁ NHÂN'), BOT('Chưng', 'chung', 'Việc của sếp', '09:12', { on: 1 }), BOT('Áo Dài', 'aodai', 'Viết bài', 'Hôm qua'), { k: 'sec', s: 'KHÔNG GIAN RIÊNG', t: mk + 0.35 }, { k: 'space', s: 'Bán hàng', t: mk + 0.45 }],
      items: [{ k: 'sys', t: 0, s: 'Hôm nay 09:12' }, { k: 'me', t: 0, s: 'Chưng ơi, tách riêng bán hàng với kế toán giùm anh.' }, { k: 'bot', t: 0, s: 'Dạ anh tạo cho mỗi phòng ban một Không gian riêng. Bot, trò chuyện và trí nhớ của bên này không lọt qua bên kia ạ.' }],
      menus: [{ t0: plus + 0.05, t1: neu + 0.15, items: MENU }],
      modals: [{ t0: neu + 0.25, t1: mk + 0.35, w: 430, rows: [{ k: 'h', s: 'Không gian mới', x: 1 }, { k: 'g', h: 10 }, { k: 'in', label: 'Tên', ph: 'Hỗ trợ khách hàng', val: 'Bán hàng', t: T.d2 + 0.35, cps: 9 }, { k: 'g', h: 12 }, { k: 'btns', al: 'r', list: [{ s: 'Huỷ', id: 'x1' }, { s: 'Tạo không gian', id: 'mk', kind: 'prim' }] }] }],
      cam: [{ t: T.d2 - 0.1, z: 1.14, x: 0.5, y: 0.5 }, { t: mk + 0.3, z: 1, d: 0.6 }] };
    const b = { t0: T.d5 - 0.35, t1: T.o + 0.05, dir: -1, bot: { s: 'Sen', shape: 'sen' },
      side: [SEC('BÁN HÀNG', { lock: 1 }), BOT('Sen', 'sen', 'Chăm sóc khách', '09:20', { on: 1 }), BOT('Rằn', 'ran', 'Tìm khách sỉ', '08:40')],
      items: [{ k: 'sys', t: 0, s: 'Hôm nay 09:20' }, { k: 'bot', t: 0, s: 'Dạ em là Sen, trực ở Không gian Bán hàng. Anh chị cần gì cứ nhắn em ạ.' }],
      modals: [
        { t0: T.d5 + 0.15, t1: T.s - 0.1, w: 470, rows: [{ k: 'h', s: 'Thành viên', x: 1 }, { k: 'g', h: 8 }, { k: 'li', av: 'B', c: PAL.olive, s: 'Bạn', r: { kind: 'txt', s: 'Chủ sở hữu' } }, { k: 'li', av: 'L', c: '#B4632F', s: 'Lan', r: { kind: 'txt', s: 'Quản trị viên' } }, { k: 'li', av: 'M', c: PAL.cham, s: 'Mai', from: T.d6 + 2, t0: T.d6 + 2, r: { kind: 'txt', s: 'Thành viên' } }, { k: 'g', h: 8 }, { k: 'btns', list: [{ s: 'Mời', id: 'inv', kind: 'prim', ic: 'plus' }] }, { k: 'g', h: 8, from: inv + 0.1 }, { k: 'li', ic: 'chat', s: 'Mời qua email', id: 'i1', from: inv + 0.1, until: cp + 0.4, t0: inv + 0.1 }, { k: 'li', ic: 'link', s: 'Sao chép link mời', id: 'cp', from: inv + 0.1, until: cp + 0.4, t0: inv + 0.18 }, { k: 'li', ic: 'check', icc: 'ok', s: 'Đã sao chép link mời', from: cp + 0.4, t0: cp + 0.4 }] },
        { t0: T.s + 0.1, t1: T.o + 0.5, w: 470, rows: [{ k: 'h', s: 'Điều khiển từ xa', x: 1 }, { k: 'g', h: 4 }, { k: 'p', s: 'Kết nối từ xa', c: 'ink', w: 700, sz: 15 }, { k: 'g', h: 6 }, { k: 'li', ic: 'monitor', s: 'may-cua-shop', d: 'Ngoại tuyến', until: tog + 0.7, r: { kind: 'tog', id: 'tog', on: () => flip('tog') } }, { k: 'li', ic: 'monitor', s: 'may-cua-shop', d: 'Sẵn sàng', dc: 'ok', from: tog + 0.7, r: { kind: 'tog', id: 'tog', on: () => flip('tog') } }, { k: 'g', h: 4 }, { k: 'p', s: 'Bật và giữ máy này trực tuyến để mời thành viên vào Space.' }] },
      ], cam: [{ t: T.d5 + 0.3, z: 1.03, x: 0.5, y: 0.5 }] };
    const hc = { t0: 0.35, t1: hookEnd(T) };
    const box3 = [['Bán hàng', 'sen', 'Sen, Rằn', ['Trò chuyện riêng', 'Trí nhớ riêng', 'Zalo, Google Sheets']], ['Kế toán', 'chung', 'Chưng', ['Trò chuyện riêng', 'Trí nhớ riêng', 'Google Drive']], ['Chi nhánh 2', 'aodai', 'Áo Dài', ['Trò chuyện riêng', 'Trí nhớ riêng', 'Gmail, Google Calendar']]];
    return {
      scenes: [
        scene(0, hookEnd(T), () => {
          leadCard({ ...hc, edge: S.t > T.h2 ? 'bad' : undefined, rz: 0.03 + (S.t > T.h2 ? Math.sin(S.t * 30) * 0.01 * (1 - prog(S.t, T.h2, T.h2 + 0.7)) : 0), rows: [{ k: 'h', s: 'Nhóm chung công ty' }, { k: 'g', h: 8 }, { k: 'li', av: 'L', c: '#B4632F', s: 'Lan · Sale', d: 'Khách sỉ xin giảm 12%', t0: 0.5 }, { k: 'li', av: 'M', c: PAL.cham, s: 'Minh · Kế toán', d: 'Bảng lương tháng 12.xlsx', t0: 1.6 }, { k: 'li', av: 'T', c: PAL.son, s: 'Tú · Chi nhánh 2', d: 'Doanh thu hôm nay 42 triệu', t0: 2.5 }, { k: 'div' }, { k: 'li', ic: 'warn', icc: 'bad', s: 'Ai trong nhóm cũng thấy hết', t0: 3.4 }] });
          lead('Kế toán đọc nhầm **chat của sale**', 0.1, T.h1_ + 0.1, PAL.son); lead('Dồn một chỗ, **sớm muộn cũng có chuyện**', T.h2, hookEnd(T), PAL.son, pick(98, 82));
        }, 'Dữ liệu lẫn lộn'),
        scene(T.b - 0.35, T.d1 - 0.2, () => bump(EP(), T.b - 0.35, T.d1 - 0.2), 'Không gian riêng'),
        { ...scene(a.t0, a.t1, () => app(a), 'Tạo Không gian'), src: [a] },
        scene(T.d4 + 0.02, T.d5 + 0.1, () => {
          box3.forEach(([n, m, d, l], i) => floatCard({ t0: T.d4 + 0.02 + i * 0.16, t1: T.d5 + 0.1, x: pick(370 + i * 590, 540), y: pick(480, 352 + i * 430), w: pick(330, 480), s: pick(1.55, 1.62), ry: pick([0.22, 0, -0.22][i], [0.08, -0.08, 0.08][i]), rx: 0.05, seed: i, rows: [{ k: 'li', mas: m, s: n, d, r: { kind: 'badge', s: 'Riêng', c: 'ok' } }, { k: 'div' }, ...l.map((s, j) => ({ k: 'li', ic: ['chat', 'brain', 'app'][j], s, t0: T.d4 + 0.5 + i * 0.16 + j * 0.2 }))] }));
        }, 'Nhà nào ở nhà nấy'),
        { ...scene(b.t0, b.t1, () => { app(b); note('Link dùng 1 lần, hết hạn sau 7 ngày', T.d6 + 0.2, T.d6_ - 0.1, 'link'); }, 'Mời nhân viên'), src: [b] },
        scene(T.o - 0.05, T.end + 1, () => outro(EP(), T.o - 0.05), 'Kết'),
      ],
      cursor: [click(plus, 'plus'), click(neu, 'm3'), click(mk, 'mk'), click(inv, 'inv'), click(cp, 'cp'), click(tog, 'tog')],
      sfx: [{ t: T.h2 + 0.1, k: 'warn' }, { t: T.b - 0.35, k: 'bump' }, { t: mk + 0.4, k: 'ok' }, { t: T.d4 + 0.05, k: 'swish' }, { t: cp + 0.4, k: 'ok' }, { t: T.o, k: 'ok' }],
    };
  },
});
