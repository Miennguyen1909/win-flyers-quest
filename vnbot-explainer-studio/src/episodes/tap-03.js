episode({
  mascots: ['non', 'chung', 'aodai', 'ran', 'suong', 'longden', 'tre'].map((s) => [s, BODY.sen]),
  no: 3, slug: 'day-bot', star: 'sen', theme: 'dark',
  title: 'Dạy bot thuộc bảng giá như nhân viên ruột', sub: 'Tạo bot, đưa tài liệu, dặn quy tắc và sửa Trí nhớ',
  close: 'Dạy một lần, **bot nhớ giùm mình**', next: 'Đưa Zalo vào VNBot: làm đúng, hiểu đúng',
  cues: [
    ['h1', 'Kèm một bạn sale cả tháng mới thuộc bảng giá. Vừa thuộc xong thì nghỉ.'],
    ['b', 'Dạy bot thì dạy một lần. Nó nhớ, rồi ở lại với mình.', 0.3],
    ['d1', 'Bấm dấu cộng, chọn Bot mới, đặt tên là Sen, bấm Tạo.', 0.5],
    ['d3', 'Thả bảng giá, chính sách đổi trả, câu hỏi hay gặp vô khung chat.', 0.1],
    ['d5', 'Dặn thêm: cái gì không có trong file thì nói để em hỏi lại, đừng đoán.', 0.3],
    ['d4', 'Bot ghi vô Trí nhớ. Sai chỗ nào, mình mở ra sửa chỗ đó.', 0.4],
    ['d6', 'Giờ thử liền: bốn hộp trà sen, giao qua Campuchia, hết bao nhiêu?', 0.3],
    ['d7', 'Biết thì trả lời, chưa chắc thì hỏi lại sếp. Vậy mới là nhân viên ruột.', 0.3],
    ['o', 'Bắt đầu với ba file thôi: bảng giá, chính sách, câu hỏi hay gặp. Vô vnbot.run nghen anh chị.'],
  ],
  build(T) {
    const plus = T.d1 + 0.7, neu = T.d1 + 1.7, sh = T.d1 + 2.45, mk = T.d1_ + 0.1, send = T.d5 + 4.2, ed = T.d4 + 1.75, sv = T.d4 + 3.6, q = T.d6 + 2.9;
    const born = mk + 0.35, isSen = (t) => t > sh;
    const a = { t0: T.d1 - 0.4, t1: T.d3 + 0.1, bot: { s: 'Chưng', shape: 'chung' }, list: [[0, T.d3 + 1]], side: [SEC('BÁN HÀNG'), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00', { on: 1 }), BOT('Sen', 'sen', 'Bot mới', 'Bây giờ', { t: born })],
      items: [{ k: 'sys', t: 0, s: 'Hôm nay 07:00' }, { k: 'bot', t: 0, s: 'Dạ báo cáo sáng nay em gửi rồi ạ. Anh chị cần thêm bạn trực khách thì tạo bot mới nha.' }],
      menus: [{ t0: plus + 0.05, t1: neu + 0.15, items: MENU }],
      modals: [{ t0: neu + 0.15, t1: mk + 0.4, w: 440, rows: [{ k: 'h', s: 'Bot mới', al: 'c' }, { k: 'mas', sz: 96, shape: (t) => (isSen(t) ? 'sen' : 'non'), color: () => BODY.sen, hop: (t) => (isSen(t) ? Math.max(0, Math.sin((t - sh) * 9)) * Math.max(0, 1 - (t - sh) * 1.2) : 0) }, { k: 'g', h: 4 }, { k: 'in', ph: 'Đặt tên cho bot', val: 'Sen', t: sh + 0.35, cps: 8 }, { k: 'g', h: 8 }, { k: 'looks', list: ['non', 'chung', 'aodai', 'ran', 'sen', 'suong', 'longden', 'tre'], color: BODY.sen, ids: ['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7'], on: (t) => (isSen(t) ? 4 : 0) }, { k: 'g', h: 6 }, { k: 'pal', list: ['#FFFFFF', '#8B5CF6', '#10B981', '#F97316', '#06B6D4', '#3B82F6', '#EAB308', '#8D6E63', '#EF4444', '#EC4899', '#64748B'] }, { k: 'btns', al: 'r', left: 'Nhập bot có sẵn', list: [{ s: 'Huỷ', id: 'x1' }, { s: 'Tạo', id: 'mk', kind: 'prim', w: 78 }] }] }] };
    const rule = 'Học mấy file này nghen. Không có trong file thì nói “để em hỏi lại”, đừng đoán.';
    const b = { t0: T.d3 - 0.3, t1: T.o + 0.05, dir: -1, bot: { s: 'Sen', shape: 'sen' }, side: [SEC('BÁN HÀNG'), BOT('Sen', 'sen', 'Chăm sóc khách', '09:05', { on: 1 }), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00')],
      items: [{ k: 'sys', t: 0, s: 'Hôm nay 09:05' }, { k: 'file', t: T.d3 + 0.4, files: [{ s: 'Bảng giá 2026.xlsx' }, { s: 'Chính sách đổi trả.docx', c: '#2B6CD4' }, { s: 'Câu hỏi hay gặp.docx', c: '#2B6CD4' }] }, { k: 'me', t: send, s: rule }, { k: 'tools', t: send + 0.25, dur: 0.9, list: [{ s: 'Đọc 3 tệp đính kèm' }, { s: 'Lưu ghi chú vào trí nhớ', ic: 'brain' }] }, { k: 'bot', t: T.d4 + 0.35, s: 'Dạ em ghi nhớ rồi ạ. Câu nào không có trong file, em sẽ hỏi lại anh chị.' },
        { k: 'me', t: q, s: '4 hộp trà sen, giao Campuchia thì hết bao nhiêu?' }, { k: 'tools', t: q + 0.3, dur: 0.9, list: [{ s: 'Tra Bảng giá 2026.xlsx', ic: 'search' }, { s: 'Tìm phí giao nước ngoài', ic: 'search' }] },
        { k: 'card', t: T.d7 + 0.05, w: 500, rows: [{ k: 'li', ic: 'check', icc: 'ok', s: '4 hộp trà sen: 610.000đ', d: 'Combo 3 hộp 450.000đ + 1 hộp 160.000đ' }, { k: 'div' }, { k: 'li', ic: 'warn', icc: 'warn', s: 'Phí giao Campuchia: chưa có trong file', d: 'Để em hỏi lại anh chị rồi báo khách ạ', t0: T.d7 + 1 }] }],
      type: [{ t: T.d5 + 0.25, s: rule, send, cps: 24 }, { t: T.d6 + 0.25, s: '4 hộp trà sen, giao Campuchia thì hết bao nhiêu?', send: q, cps: 21 }],
      panels: [{ t0: T.d4 + 0.15, t1: T.d6 - 0.05, title: 'Trí nhớ', rows: [{ k: 'p', s: 'Combo 3 hộp trà sen 450.000đ, lẻ 160.000đ', c: 'ink', w: 600, t0: T.d4 + 0.5 }, { k: 'div' }, { k: 'p', s: 'Đổi trả trong 7 ngày, còn nguyên hộp', c: 'ink', w: 600, t0: T.d4 + 0.7 }, { k: 'div' }, { k: 'li', s: 'Miễn phí ship từ 500.000đ', id: 'ed', t0: T.d4 + 0.9, until: ed + 0.2 }, { k: 'in', val: 'Miễn phí ship từ 400.000đ', lines: 2, t: ed + 0.2, cps: 26, from: ed + 0.2 }, { k: 'g', h: 8, from: ed + 0.2 }, { k: 'btns', from: ed + 0.2, list: [{ s: 'Lưu', id: 'sv', kind: 'prim', doneS: 'Đã lưu' }] }, { k: 'div' }, { k: 'p', s: 'Không có trong file thì hỏi lại, không đoán', c: 'ink', w: 600, t0: T.d4 + 1.1 }] }],
      cam: [{ t: T.d7 - 0.1, z: 1.12, x: 0.6, y: 0.75 }] };
    return {
      scenes: [
        scene(0, hookEnd(T), () => {
          leadCard({ t0: 0.35, t1: hookEnd(T), rows: [{ k: 'h', s: 'Nhân viên mới' }, { k: 'g', h: 8 }, tick('Tuần 1: học bảng giá', 'clock', 'mut', { t0: 0.45 }), tick('Tuần 2: vẫn báo nhầm giá', 'warn', 'warn', { t0: 1.4 }), tick('Tuần 4: thuộc hết rồi', 'check', 'ok', { t0: 2.2 }), { k: 'div' }, { k: 'li', ic: 'x', icc: 'bad', s: 'Tuần 5: em xin nghỉ', t0: 3.6, on: () => env(S.t, 3.6, 99) }] });
          lead('Vừa thuộc bảng giá **thì nghỉ**', 0.1, hookEnd(T), PAL.sen);
        }, 'Dạy người, người nghỉ'),
        scene(T.b - 0.35, T.d1 - 0.2, () => bump(EP(), T.b - 0.35, T.d1 - 0.2), 'Dạy bot một lần'),
        { ...scene(a.t0, a.t1, () => app(a), 'Tạo bot mới'), src: [a] },
        { ...scene(b.t0, b.t1, () => app(b), 'Dạy bằng tài liệu'), src: [b] }, mark(T.d4, 'Sửa Trí nhớ'), mark(T.d6, 'Thử câu khó'),
        scene(T.o - 0.05, T.end + 1, () => outro(EP(), T.o - 0.05), 'Kết'),
      ],
      cursor: [click(plus, 'plus'), click(neu, 'm1'), click(sh, 'a4'), click(mk, 'mk'), click(send, 'send', { seg: 1 }), click(ed, 'ed'), click(sv, 'sv'), click(q, 'send')],
      sfx: [{ t: 3.6, k: 'warn' }, { t: T.b - 0.35, k: 'bump' }, { t: born, k: 'ok' }, { t: sv + 0.1, k: 'ok' }, { t: T.o, k: 'ok' }],
    };
  },
});
