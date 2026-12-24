episode({
  no: 10, slug: 'phan-quyen', star: 'non', starColor: '#E9BE4B', theme: 'light',
  title: 'Phân quyền, ngân sách, bảo mật', sub: 'Ai được vào, tốn bao nhiêu, dữ liệu nằm ở đâu',
  close: 'Kiểm soát được **mới giao việc lớn**', next: '',
  cues: [
    ['h1', 'Trước khi giao việc lớn cho bot, sếp nào cũng hỏi ba câu.'],
    ['h2', 'Ai được vô? Tốn bao nhiêu? Dữ liệu nằm ở đâu?', 0.1],
    ['b', 'Tập cuối, mình trả lời từng câu một.', 0.3],
    ['d1', 'Câu một: chia vai Chủ sở hữu, Quản trị viên, Thành viên. Ai nghỉ thì gỡ ra.', 0.5],
    ['d3', 'Câu hai: vô Mức sử dụng, coi bot nào tốn bao nhiêu token, bao nhiêu tiền.', 0.1],
    ['d4', 'Rồi đặt giới hạn chi tiêu bên nhà cung cấp mô hình cho chắc.', 0.1],
    ['d5', 'Câu ba: dữ liệu nằm trên máy mình. Phần đang xử lý thì đi qua mô hình AI mình chọn.', 0.2],
    ['d6', 'Mật khẩu cất trong Kho bảo mật. Công cụ nào không ưng thì bấm Chặn.', 0.4],
    ['o', 'Kiểm soát được thì mới dám giao việc lớn. Vô vnbot.run bắt đầu nghen anh chị.'],
  ],
  build(T) {
    const rm = T.d1 + 4.1, cf = T.d1_ + 0.05, bk = T.d6 + 3.1;
    const side = [SEC('BÁN HÀNG', { lock: 1 }), BOT('Sen', 'sen', 'Chăm sóc khách', '17:05', { on: 1 }), BOT('Rằn', 'ran', 'Tìm khách sỉ', '16:20'), SEC('VẬN HÀNH'), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00')], bg = [{ k: 'sys', t: 0, s: 'Hôm nay 17:05' }, { k: 'bot', t: 0, s: 'Dạ hôm nay em đã trả lời 46 khách, 3 việc đang chờ duyệt ạ.' }], B = { s: 'Sen', shape: 'sen' };
    const a = { t0: T.d1 - 0.4, t1: T.d3 + 0.05, bot: B, side, items: bg, modals: [{ t0: T.d1 + 0.2, t1: T.d3 + 0.5, w: 490, rows: [{ k: 'h', s: 'Thành viên', x: 1, until: rm + 0.35 }, { k: 'g', h: 8, until: rm + 0.35 }, { k: 'li', av: 'B', c: PAL.olive, s: 'Bạn', t0: T.d1 + 0.6, until: rm + 0.35, r: { kind: 'badge', s: 'Chủ sở hữu', c: 'ok' } }, { k: 'li', av: 'L', c: '#B4632F', s: 'Lan', t0: T.d1 + 1.3, until: rm + 0.35, r: { kind: 'badge', s: 'Quản trị viên', c: 'work' } }, { k: 'li', av: 'M', c: PAL.cham, s: 'Mai', t0: T.d1 + 2, until: rm + 0.35, r: { kind: 'badge', s: 'Thành viên', c: 'mut' } }, { k: 'li', av: 'K', c: PAL.son, s: 'Khoa', d: 'Nghỉ việc hôm nay', t0: T.d1 + 2.3, until: rm + 0.35, r: { s: 'Gỡ bỏ', id: 'rm', kind: 'danger' } },
      { k: 'h', s: 'Xóa Khoa?', from: rm + 0.35 }, { k: 'g', h: 8, from: rm + 0.35 }, { k: 'btns', al: 'r', from: rm + 0.35, list: [{ s: 'Huỷ', kind: 'sec' }, { s: 'Gỡ bỏ', id: 'cf', kind: 'prim', doneS: 'Đã gỡ' }] }] }] };
    const t3 = T.d3 + 0.6;
    const kpi = { k: 'fn', h: 84, d(x, y, w) { [['Lần chạy', nf(count(0, 1284, t3))], ['Token', nf(count(0, 3.6, t3) * 1e6)], ['Chi phí mô hình', '$' + count(0, 7.42, t3).toFixed(2).replace('.', ',')]].forEach(([l, v], i) => { const bw = (w - 20) / 3, bx = x + i * (bw + 10); box(bx, y, bw, 74, 12, S.th.soft); tx(l, bx + 13, y + 20, 13.5, S.th.mut, 600, 'left', bw - 20); tx(v, bx + 13, y + 50, pick(23, 19), S.th.ink, 800, 'left', bw - 18); }); } };
    const b = { t0: T.d3 - 0.3, t1: T.d5 + 0.05, dir: -1, bot: B, side, items: bg, modals: [{ t0: T.d3 + 0.15, t1: T.d5 + 0.5, w: 560, rows: [{ k: 'h', s: 'Mức sử dụng', x: 1 }, { k: 'g', h: 8 }, { k: 'tabs', list: ['Hôm nay', '7 ngày', '30 ngày'], on: () => 2 }, kpi, { k: 'g', h: 4 }, { k: 'bar', s: 'Sen', val: 0.62, t0: T.d3 + 1.6, r: '$4,60' }, { k: 'bar', s: 'Rằn', val: 0.27, t0: T.d3 + 1.8, r: '$2,00', c: PAL.cham }, { k: 'bar', s: 'Chưng', val: 0.11, t0: T.d3 + 2, r: '$0,82', c: PAL.gold }] }] };
    const w = { t0: T.d5 - 0.15, t1: T.d6 + 0.1 };
    const c = { t0: T.d6 - 0.3, t1: T.o + 0.05, bot: B, side, items: bg, modals: [{ t0: T.d6 + 0.05, t1: T.o + 0.5, w: 490, rows: [{ k: 'h', s: 'Kho bảo mật', x: 1, until: T.d6 + 2 }, { k: 'g', h: 8, until: T.d6 + 2 }, { k: 'in', ph: 'Tìm trong Kho bảo mật', ic: 'search', until: T.d6 + 2 }, { k: 'g', h: 8, until: T.d6 + 2 }, { k: 'li', ic: 'key', s: 'Khóa API mô hình', until: T.d6 + 2, r: { kind: 'txt', s: '••••••••' } }, { k: 'li', ic: 'lock', s: 'Cổng nhà cung cấp', until: T.d6 + 2, r: { kind: 'txt', s: '••••••••' } },
      { k: 'h', s: 'Quyền công cụ', x: 1, from: T.d6 + 2 }, { k: 'g', h: 8, from: T.d6 + 2 }, { k: 'li', logo: 'gmail', s: 'Đọc thư', from: T.d6 + 2, r: { kind: 'badge', s: 'Cho phép', c: 'ok' } }, { k: 'li', logo: 'gmail', s: 'Gửi thư', from: T.d6 + 2, r: { kind: 'badge', s: 'Hỏi', c: 'warn' } }, { k: 'li', logo: 'gmail', s: 'Xóa thư', from: T.d6 + 2, until: bk + 0.25, r: { s: 'Chặn', id: 'bk', kind: 'out' } }, { k: 'li', logo: 'gmail', s: 'Xóa thư', from: bk + 0.25, r: { kind: 'badge', s: 'Đã chặn', c: 'bad' } }] }] };
    const Q = [['users', 'Ai được vô?', 0], ['key', 'Tốn bao nhiêu?', 1.05], ['lock', 'Dữ liệu ở đâu?', 2.1]];
    return {
      scenes: frame(T, () => {
        lead('Sếp nào cũng hỏi **3 câu**', 0.1, T.h2 + 0.05); if (S.t > T.h2 - 0.1) lead('Trả lời được **mới dám giao**', T.h2 + 0.1, hookEnd(T));
        Q.forEach(([ic, s, d], i) => floatCard({ t0: Math.min(0.5 + i * 0.35, 9), t1: hookEnd(T), x: pick(1390, 540), y: pick(215 + i * 260, 640 + i * 290), w: 380, s: pick(1.75, 2), ry: pick(-0.26, -0.1), rx: 0.06, seed: i, edge: S.t > T.h2 + d && S.t < T.h2 + d + 1.05 ? 'prim' : undefined, rows: [{ k: 'li', ic, icc: 'prim', s: S.t > T.h2 + d ? s : 'Câu ' + (i + 1), r: { kind: 'txt', s: S.t > T.h2 + d ? '' : '?' } }] }));
      }, 'Ba câu hỏi của sếp', 'd1', [
        appScene(a, 'Ai được vào', () => note('Đăng nhập riêng của Khoa ở đây cũng bị xóa', rm + 0.45, T.d3 - 0.1, 'key')), appScene(b, 'Tốn bao nhiêu', () => note('Đặt thêm giới hạn chi tiêu ở nhà cung cấp mô hình', T.d4 + 0.2, T.d4_ + 0.2, 'warn', 'gold')),
        scene(w.t0, w.t1, () => {
          floatCard({ ...w, x: pick(560, 540), y: pick(440, 540), w: 400, s: pick(1.7, 1.8), ry: 0.16, rx: 0.06, edge: 'prim', rows: [{ k: 'li', ic: 'monitor', s: 'Máy của bạn', d: 'Lưu ở đây' }, { k: 'div' }, tick('Trò chuyện, trí nhớ', 'brain', 'mut', { t0: T.d5 + 0.8 }), tick('Tệp và lịch sử chạy', 'file', 'mut', { t0: T.d5 + 1.2 })] });
          const k = E.io((S.t - T.d5 - 2.4) / 0.6), A = pick([905, 440], [540, 745]), D = pick([1035, 440], [540, 885]); if (k > 0) withAlpha(env(S.t, w.t0, w.t1), () => { S.ctx.strokeStyle = PAL.olive; S.ctx.lineWidth = 7; S.ctx.lineCap = 'round'; S.ctx.setLineDash([2, 18]); S.ctx.lineDashOffset = -S.t * 40; S.ctx.beginPath(); S.ctx.moveTo(A[0], A[1]); S.ctx.lineTo(lerp(A[0], D[0], k), lerp(A[1], D[1], k)); S.ctx.stroke(); S.ctx.setLineDash([]); });
          floatCard({ ...w, t0: T.d5 + 2.4, x: pick(1380, 540), y: pick(440, 1100), w: 400, s: pick(1.7, 1.8), ry: -0.16, rx: 0.06, seed: 2, rows: [{ k: 'li', ic: 'spark', s: 'Mô hình AI bạn chọn', d: 'Chỉ nội dung đang xử lý đi qua' }, { k: 'div' }, { k: 'li', logo: 'claude', s: 'Claude', t0: T.d5 + 2.9 }, { k: 'li', logo: 'openai', s: 'OpenAI', t0: T.d5 + 3.2 }, { k: 'li', logo: 'googlegemini', s: 'Gemini', t0: T.d5 + 3.5 }] });
        }, 'Dữ liệu nằm ở đâu'),
        appScene(c, 'Kho bảo mật và Chặn', () => note('Có Nhật ký hoạt động để coi lại', bk + 0.7, T.o - 0.1, 'file')),
      ]),
      cursor: [click(rm, 'rm'), click(cf, 'cf'), click(bk, 'bk', { seg: 1 })],
      sfx: [...Q.map(([, , d]) => ({ t: T.h2 + d, k: 'pop' })), { t: T.b - 0.35, k: 'bump' }, { t: cf + 0.1, k: 'ok' }, ...Array.from({ length: 9 }, (_, i) => ({ t: t3 + i * 0.09, k: 'count' })), { t: w.t0, k: 'swish' }, { t: T.d5 + 2.4, k: 'card' }, { t: bk + 0.25, k: 'warn' }, { t: T.o, k: 'ok' }],
    };
  },
});
