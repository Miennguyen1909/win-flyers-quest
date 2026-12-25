episode({
  no: 5, slug: 'duyet-tiep-quan', star: 'ran', theme: 'dark',
  title: 'Sếp duyệt một chạm, kẹt thì tiếp quản', sub: 'Chế độ Hỏi, thẻ duyệt, duyệt trên điện thoại và nút Tiếp quản',
  close: 'Bot làm, **sếp chốt**', next: 'Hỏi hàng, kiểm kho, lên đơn ngay trong chat',
  cues: [
    ['h1', 'Sợ nhất là bot hứa bậy với khách: giảm năm chục phần trăm cho vui.'],
    ['b', 'Nên trong VNBot, bot làm, còn sếp chốt.', 0.3],
    ['d1', 'Vô Cài đặt, mục Phê duyệt, để chế độ Hỏi.', 0.1],
    ['d2', 'Từ đó, trước khi gửi, chi tiền hay sửa dữ liệu, bot dừng lại xin phép.', 0.2],
    ['d3', 'Đúng thì Cho phép một lần. Sai thì Từ chối. Quen rồi thì cho phép luôn.', 0.2],
    ['d4', 'Đang ngồi cà phê vẫn duyệt được trên điện thoại.', 0.3],
    ['d5', 'Gặp trang bắt đăng nhập, bot báo Cần bạn. Mình bấm Tiếp quản, xong thì trả lại.', 0.3],
    ['s', 'Việc chạy nền mà ba mươi phút không ai duyệt thì bot không làm. Vậy mới yên tâm.', 0.2],
    ['o', 'Giao việc cho bot, giữ quyền chốt cho mình. Vô vnbot.run nghen anh chị.'],
  ],
  build(T) {
    const ch = T.d1 + 2.5, no = T.d3 + 2.1, ok = T.d4 + 2, tk = T.d5 + 2.9, dn = T.d5 + 4.6;
    const side = [SEC('BÁN HÀNG'), BOT('Sen', 'sen', 'Chăm sóc khách', '10:21', { on: 1 }), BOT('Rằn', 'ran', 'Tìm khách sỉ', '09:40'), SEC('VẬN HÀNH'), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00')];
    const a = { t0: T.d1 - 0.4, t1: T.d4 + 0.05, bot: { s: 'Sen', shape: 'sen' }, side,
      items: [{ k: 'sys', t: 0, s: 'Hôm nay 10:21' }, { k: 'me', t: 0, s: 'Khách sỉ chị Hoa xin giảm giá, em trả lời giùm anh.' },
        { k: 'tools', t: T.d2 + 0.2, dur: 1.1, list: [{ s: 'Đọc bảng giá sỉ 2026.xlsx' }, { s: 'Soạn thư trả lời', ic: 'chat' }] },
        { k: 'ask', t: T.d2 + 1.7, id: 'aa', logo: 'gmail', menu: 1, w: 500, title: 'Gửi thư cho chị Hoa?', src: 'Gmail', detail: '“Dạ bên em giảm **50%** cho đơn sỉ đầu tiên của chị ạ.”' },
        { k: 'bot', t: no + 1, s: 'Dạ em không gửi. Anh muốn giảm bao nhiêu phần trăm để em soạn lại ạ?' }],
      modals: [{ t0: T.d1 + 0.25, t1: T.d2 + 0.05, w: 540, rows: [{ k: 'h', s: 'Phê duyệt', x: 1 }, { k: 'g', h: 8 }, { k: 'seg', s: 'Chế độ', list: ['Không bao giờ hỏi', 'Tự động', 'Hỏi'], ids: ['m0', 'm1', 'mo'], on: (t) => (t >= ch ? 2 : 1), d: ['Chỉ hỏi trước khi mua hàng và lần đầu dùng máy của bạn. Chỉ áp dụng quy tắc Chặn.', 'Mô hình tự duyệt thao tác thường lệ, còn lại sẽ hỏi bạn.', 'Hỏi trước khi gửi, chi tiền hoặc thay đổi trong ứng dụng của bạn.'] }, { k: 'div' }, { k: 'li', s: 'Quy tắc', r: { s: 'Thêm quy tắc', kind: 'sec' } }] }],
      cam: [{ t: T.d2 + 1.6, z: 1.12, x: 0.6, y: 0.75 }] };
    const m = { t0: T.d4 - 0.25, t1: T.d5 + 0.05, clock: '15:08', bot: { s: 'Sen', shape: 'sen' }, items: [{ k: 'sys', t: 0, s: 'Hôm nay 15:08' }, { k: 'bot', t: 0, s: 'Em soạn lại rồi ạ, giảm 8% theo bảng giá sỉ.' }, { k: 'ask', t: T.d4 + 0.3, id: 'mm', logo: 'gmail', title: 'Gửi thư cho chị Hoa?', src: 'Gmail', detail: '“Dạ đơn sỉ từ 50 hộp bên em giảm **8%** chị nha.”' }, { k: 'bot', t: ok + 0.9, s: 'Dạ em gửi thư cho chị Hoa rồi ạ.' }] };
    const login = (x, y, w) => { const c = S.ctx, k = S.t; tx('Cổng nhà cung cấp', x + w / 2, y + 22, 14, '#20240F', 700, 'center'); const f = (yy, s) => { c.fillStyle = '#fff'; c.fillRect(x + w / 2 - 95, yy, 190, 25); c.strokeStyle = '#B9B29B'; c.lineWidth = 1; c.strokeRect(x + w / 2 - 95, yy, 190, 25); tx(s, x + w / 2 - 86, yy + 13, 12, '#4b4f3a', 500); }; f(y + 38, k > tk + 0.5 ? 'shop@tra-sen' : 'Tên đăng nhập'); f(y + 69, k > tk + 1 ? '••••••••••' : 'Mật khẩu'); };
    const b = { t0: T.d5 - 0.35, t1: T.s + 0.05, dir: -1, bot: { s: 'Rằn', shape: 'ran' }, side: side.map((r) => (r.s === 'Rằn' ? { ...r, on: 1 } : { ...r, on: 0 })), items: [{ k: 'sys', t: 0, s: 'Hôm nay 15:20' }, { k: 'tools', t: T.d5 - 0.1, dur: 0.9, list: [{ s: 'Mở trang đặt bao bì', ic: 'monitor' }] },
      { k: 'card', t: T.d5 + 1.3, w: 460, edge: 'warn', rows: [{ k: 'li', ic: 'monitor', s: 'Máy', r: { kind: 'badge', s: 'Cần bạn', c: 'warn', at: dn + 0.3, s2: 'Xong', c2: 'ok' } }, { k: 'p', s: 'Trang này bắt đăng nhập. Anh chị đăng nhập giùm em nha.', c: 'ink' }, { k: 'g', h: 8 }, { k: 'screen', h: 152, draw: login }, { k: 'g', h: 12 }, { k: 'btns', until: tk + 0.35, list: [{ s: 'Tiếp quản', id: 'tk', kind: 'prim' }, { s: 'Bỏ qua', id: 'bq', kind: 'out' }] }, { k: 'btns', from: tk + 0.35, list: [{ s: 'Xong rồi', id: 'dn', kind: 'prim' }] }] }],
      cam: [{ t: T.d5 + 1.4, z: 1.06, x: 0.55, y: 0.6 }] };
    const ph = { t0: 0.1, t1: hookEnd(T), skin: 'telegram', title: 'Trà Sen Tây Hồ', sub: 'bot tự trả lời', clock: '20:14', msgs: [{ t: 0.5, me: 1, s: 'Shop bớt chút được không?' }, { t: 1.9, s: 'Dạ em giảm 50% luôn nha chị!' }, { t: 3, me: 1, s: 'Ủa thiệt hả? Lấy 30 hộp!' }] };
    const w = { t0: T.s - 0.1, t1: T.o + 0.05 }, left = (t) => Math.max(0, 1800 * (1 - prog(t, T.s + 0.3, T.s + 2.9))), dead = T.s + 2.9;
    return {
      scenes: frame(T, () => {
        phone({ ...ph, x: pick(1390, 540), y: pick(495, 975), s: pick(1.18, 1.32), ry: pick(-0.34, -0.16), rx: 0.08, rz: 0.03 });
        lead('Bot hứa bậy: **giảm 50%**', 0.1, hookEnd(T), '#FF8A80', pick(122, 92));
      }, 'Nỗi sợ bot hứa bậy', 'd1', [
        appScene(a, 'Chế độ Hỏi và thẻ duyệt'), mark(T.d3, 'Cho phép hay Từ chối'),
        { ...scene(m.t0, m.t1, () => { mobile({ ...m, x: pick(1330, 540), y: pick(480, 930), s: pick(1.22, 1.5), ry: pick(-0.22, -0.1), rx: 0.06 }); if (!S.P) lead('Duyệt **ngay trên điện thoại**', m.t0, m.t1 - 0.1); note('Cần bật Điều khiển từ xa trước', T.d4 + 1.1, T.d4_ + 0.3, 'link', 'gold'); }, 'Duyệt trên điện thoại'), src: [m] },
        appScene(b, 'Tiếp quản'),
        scene(w.t0, w.t1, () => midCard({ ...w, w: 500, edge: S.t > dead ? 'bad' : 'prim', rows: [{ k: 'li', logo: 'gmail', s: 'Gửi báo giá tuần?', d: 'Gmail · Quy trình chạy nền' }, { k: 'fn', h: 88, d(x, y, ww) { const l = left(S.t); tx(`${String(Math.floor(l / 60)).padStart(2, '0')}:${String(Math.floor(l % 60)).padStart(2, '0')}`, x + ww / 2, y + 42, 66, S.t > dead ? S.th.bad : S.th.ink, 800, 'center'); } }, { k: 'btns', al: 'c', until: dead, list: [{ s: 'Cho phép một lần', kind: 'prim' }, { s: 'Từ chối', kind: 'out' }] }, { k: 'p', from: dead, t0: dead, s: 'Yêu cầu phê duyệt đã hết hạn. Thao tác chưa được thực hiện.', c: 'ink', w: 600, sz: 16 }] }), 'Hết 30 phút thì thôi'),
      ]).map((s, i) => (i ? s : { ...s, src: [ph] })),
      cursor: [click(ch, 'mo'), click(no, 'aa:no', { seg: 1 }), click(ok, 'mm:ok', { seg: 1 }), click(tk, 'tk', { seg: 1 }), click(dn, 'dn')],
      sfx: [{ t: 2, k: 'warn' }, { t: T.b - 0.35, k: 'bump' }, { t: ch + 0.1, k: 'ok' }, { t: dn + 0.3, k: 'ok' }, { t: w.t0, k: 'swish' }, { t: dead, k: 'warn' }, { t: T.o, k: 'ok' }],
    };
  },
});
