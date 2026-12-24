episode({
  no: 6, slug: 'don-hang', star: 'tre', theme: 'light',
  title: 'Hỏi hàng, kiểm kho, lên đơn ngay trong chat', sub: 'Đối chiếu tồn kho, báo giá và ghi đơn vào Google Sheets',
  close: 'Khách hỏi xong **là có đơn**', next: 'Đặt lịch, nhắc lịch, không sót khách',
  cues: [
    ['h1', 'Khách hỏi còn hàng không. Sale chạy đi dò kho, quay lại thì khách lặn mất.'],
    ['b', 'Để bot tra kho, báo giá, lên đơn ngay trong khung chat.', 0.3],
    ['d1', 'Khách hỏi ba món một lượt. Bot mở file tồn kho, dò từng dòng.', 0.2],
    ['d2', 'Còn thì báo giá. Hết thì nói hết, rồi gợi ý món gần giống.', 0.2],
    ['d3', 'Khách chốt, bot cộng tiền, soạn sẵn dòng đơn cho Google Sheets.', 0.3],
    ['d4', 'Trước khi ghi, nó hỏi mình một câu. Bấm cho phép là đơn vô sổ.', 0.5],
    ['s1', 'Nói thiệt: VNBot chưa có kết nối sẵn với KiotViet hay Sapo.', 0.1],
    ['s2', 'Mình xuất tồn kho ra Excel, đưa bot đọc là được.', 0.2],
    ['o', 'Thử với mười mã bán chạy nhất trước đã. Vô vnbot.run nghen anh chị.'],
  ],
  build(T) {
    const ok = T.d4 + 2.7, cl = T.d3 + 0.15, sum = T.d3 + 1.7;
    const side = [SEC('BÁN HÀNG'), BOT('Sen', 'sen', 'Chăm sóc khách', '16:40', { on: 1, work: [T.d1 + 0.8, T.d1 + 3.2], d2: [ok + 0.8, 'Đã ghi đơn DH-0231'] }), BOT('Rằn', 'ran', 'Tìm khách sỉ', '15:10'), SEC('VẬN HÀNH'), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00')];
    const a = { t0: T.d1 - 0.4, t1: T.d3 + 0.05, bot: { s: 'Sen', shape: 'sen' }, side, items: [{ k: 'sys', t: 0, s: 'Hôm nay 16:40' }, { k: 'me', t: T.d1 + 0.25, s: 'Khách hỏi trà sen, trà lài với ấm gốm Bát Tràng còn không?' }, { k: 'tools', t: T.d1 + 0.8, dur: 1.4, list: [{ s: 'Mở Tồn kho.xlsx' }] },
      { k: 'card', t: T.d1 + 1.6, w: 600, rows: [{ k: 'tb', cols: [0.44, 0.24, 0.32], num: [1], head: ['Món', 'Giá', 'Tồn kho'], t0: T.d1 + 1.7, rows: [{ c: ['Trà sen', '160.000đ', 'Còn 24 hộp'], hl: T.d1 + 2 }, { c: ['Trà lài', '120.000đ', 'Còn 8 hộp'], t: T.d1 + 1.9, hl: T.d1 + 2.6 }, { c: ['Ấm gốm Bát Tràng', '350.000đ', 'Hết hàng'], t: T.d1 + 2.1, hl: T.d1 + 3.2, hl2: T.d3, bad: 1 }, { c: ['Ấm sứ trắng', '290.000đ', 'Còn 5 cái'], t: T.d1 + 2.3, hl: T.d2 + 2.4, hl2: T.d3 + 1 }] }] },
      { k: 'bot', t: T.d2 + 0.3, s: 'Trà sen 160.000đ, trà lài 120.000đ, còn đủ ạ. Ấm Bát Tràng **hết hàng**. Em gợi ý ấm sứ trắng 290.000đ, cùng dung tích, còn 5 cái.' }], cam: [{ t: T.d1 + 1.6, z: 1.08, x: 0.6, y: 0.65 }] };
    const L = [['Trà sen × 2', 320000], ['Trà lài × 1', 120000], ['Ấm sứ trắng × 1', 290000]];
    const b = { t0: T.d3 - 0.3, t1: T.s1 + 0.05, dir: -1, bot: { s: 'Sen', shape: 'sen' }, side, items: [{ k: 'sys', t: 0, s: 'Hôm nay 16:44' }, { k: 'me', t: cl, s: 'Khách chốt 2 trà sen, 1 trà lài, 1 ấm sứ. Giao Quận 7.' },
      { k: 'card', t: cl + 0.6, w: 440, rows: [...L.map(([s, v], i) => ({ k: 'li', ic: 'check', icc: 'ok', s, t0: cl + 0.75 + i * 0.3, r: { kind: 'txt', s: nf(v) + 'đ', c: 'ink' } })), { k: 'div' }, { k: 'fn', h: 48, d(x, y, w) { tx('Tổng', x, y + 22, 17, S.th.mut, 700); tx(nf(Math.round(count(0, 730, sum, 1.1)) * 1000) + 'đ', x + w, y + 22, 32, S.th.ink, 800, 'right'); } }] },
      { k: 'ask', t: T.d4 + 0.15, id: 'gs', logo: 'googlesheets', w: 460, title: 'Thêm dòng vào Đơn hàng 2026?', src: 'Google Sheets', detail: 'DH-0231 · 4 món · **730.000đ** · Quận 7' }, { k: 'sys', t: ok + 0.8, s: 'Đã thêm 1 dòng vào Google Sheets', ic: 'check', c: 'ok' }], cam: [{ t: T.d4, z: 1.1, x: 0.6, y: 0.75 }] };
    const w = { t0: T.s1 - 0.15, t1: T.o + 0.05 }, ph = { t0: 0.1, t1: hookEnd(T), skin: 'zalo', title: 'Trà Sen Tây Hồ', sub: 'Tin nhắn trên Zalo', clock: (t) => (t < 2.2 ? '16:20' : '16:52'), msgs: [{ t: 0.5, me: 1, s: 'Ấm gốm Bát Tràng còn không shop?' }, { t: 1.3, s: 'Chị đợi em xíu, em chạy ra kho coi' }, { t: 3, s: 'Dạ chị ơi còn hàng nha' }, { t: 3.8, s: 'Chị ơi?' }] };
    return {
      scenes: frame(T, () => { phone({ ...ph, x: pick(1390, 540), y: pick(495, 975), s: pick(1.18, 1.32), ry: pick(-0.34, -0.16), rx: 0.08, rz: 0.03 }); lead('Dò kho **32 phút**. Khách lặn mất.', 0.1, hookEnd(T), PAL.son); }, 'Dò kho mất khách', 'd1', [
        appScene(a, 'Tra tồn kho'), mark(T.d2, 'Báo giá và gợi ý'), appScene(b, 'Lên đơn'), mark(T.d4, 'Duyệt rồi mới ghi'),
        scene(w.t0, w.t1, () => {
          floatCard({ ...w, x: pick(560, 540), y: pick(440, 560), w: 400, s: pick(1.7, 1.85), ry: 0.16, rx: 0.06, rows: [{ k: 'h', s: 'Kết nối sẵn' }, { k: 'g', h: 6 }, tick('KiotViet', 'app', 'mut', { t0: T.s1 + 0.3, r: { kind: 'badge', s: 'Chưa có', c: 'warn' } }), tick('Sapo', 'app', 'mut', { t0: T.s1 + 0.6, r: { kind: 'badge', s: 'Chưa có', c: 'warn' } }), { k: 'li', logo: 'googlesheets', s: 'Google Sheets', t0: T.s1 + 0.9, r: { kind: 'badge', s: 'Có', c: 'ok' } }] });
          floatCard({ ...w, t0: T.s2 - 0.1, x: pick(1380, 540), y: pick(440, 1130), w: 400, s: pick(1.7, 1.85), ry: -0.16, rx: 0.06, seed: 2, edge: 'prim', rows: [{ k: 'h', s: 'Cách làm ngay' }, { k: 'g', h: 6 }, tick('Xuất tồn kho ra Excel', 'up', 'mut', { t0: T.s2 + 0.2 }), tick('Thả file vô khung chat', 'file', 'mut', { t0: T.s2 + 0.9 }), tick('Bot đọc rồi trả lời', 'check', 'ok', { t0: T.s2 + 1.6 })] });
          beside('Chưa nối thẳng, nhưng **vẫn làm được**', T.s1 + 1.4, T.s2 - 0.05);
        }, 'KiotViet và Sapo'),
      ]).map((s, i) => (i ? s : { ...s, src: [ph] })),
      cursor: [click(ok, 'gs:ok')],
      sfx: [{ t: T.b - 0.35, k: 'bump' }, ...Array.from({ length: 9 }, (_, i) => ({ t: sum + i * 0.09, k: 'count' })), { t: T.s2 - 0.1, k: 'card' }, { t: w.t0, k: 'swish' }, { t: T.o, k: 'ok' }],
    };
  },
});
