episode({
  no: 7, slug: 'dat-lich', star: 'suong', theme: 'dark',
  title: 'Đặt lịch, nhắc lịch, không sót khách', sub: 'Giữ chỗ trên Google Calendar và Quy trình nhắc khách mỗi chiều',
  close: 'Ghế có khách, **thợ có việc**', next: 'Họp xong là có việc, khỏi gõ biên bản',
  cues: [
    ['h1', 'Khách đặt lịch rồi quên. Một ngày hai ghế trống, cuối tháng mất cả chục triệu.'],
    ['b', 'Để bot giữ lịch, nhắc khách giùm, mình khỏi phải canh từng người.', 0.3],
    ['d1', 'Nối Google Calendar vô. Khách xin chiều thứ Bảy, bot dò giờ trống.', 0.2],
    ['d2', 'Ba giờ còn chỗ. Bot hỏi: thêm sự kiện lịch? Mình bấm cho phép.', 0.5],
    ['d3', 'Rồi tạo Quy trình: năm giờ chiều mỗi ngày, soạn tin nhắc khách ngày mai.', 0.6],
    ['d4', 'Khách xin dời giờ thì bot tìm chỗ trống khác, hỏi mình xong mới đổi lịch.', 0.2],
    ['s', 'Nhớ là máy chạy VNBot phải đang mở. Máy tắt thì quy trình không chạy đúng giờ.', 0.2],
    ['o', 'Bớt một ghế trống mỗi ngày là thấy khác liền. Vô vnbot.run nghen anh chị.'],
  ],
  build(T) {
    const ok = T.d2 + 3.1, tr = T.d3 + 3.4, sv = T.d3_ + 0.1, q = T.d4 + 0.2;
    const side = [SEC('TIỆM NAIL'), BOT('Sương', 'suong', 'Giữ lịch khách', '13:10', { on: 1, work: [T.d1 + 0.9, T.d2 - 0.1] }), BOT('Sen', 'sen', 'Chăm sóc khách', '11:32'), SEC('VẬN HÀNH'), BOT('Chưng', 'chung', 'Báo cáo mỗi sáng', '07:00')];
    const grid = (slots, h) => ({ k: 'fn', h, d(x, y, w) { const n = slots.length, rh = h / n; slots.forEach((s, i) => { const yy = y + i * rh, k = spring(S.t - (s.t ?? 0), 2.2, 0.6); tx(s.h, x, yy + rh / 2, 15, S.th.mut, 600); S.ctx.fillStyle = S.th.line; S.ctx.fillRect(x + 62, yy, w - 62, 1); if (s.s && k > 0) { const bad = s.bad !== undefined && S.t > s.bad; at(x + 66, yy + 4, 1, () => withAlpha(k, () => { const ww = (w - 66) * Math.min(1, k); box(0, 0, ww, rh - 8, 9, bad ? S.th.bad : s.c || PAL.olive); tx(bad ? s.b2 : s.s, 14, (rh - 8) / 2, 15.5, bad ? '#fff' : '#12160A', 700, 'left', w - 90); })); } }); } });
    const a = { t0: T.d1 - 0.4, t1: T.d3 + 0.05, bot: { s: 'Sương', shape: 'suong' }, side, items: [{ k: 'sys', t: 0, s: 'Hôm nay 13:10' }, { k: 'me', t: T.d1 + 0.35, s: 'Chị Mai xin chiều thứ Bảy, làm nail 90 phút. Còn giờ nào em?' }, { k: 'tools', t: T.d1 + 0.95, dur: 1.5, list: [{ s: 'Đọc Google Calendar · Thứ Bảy 26/12', ic: 'cal' }, { s: 'Dò khoảng trống 90 phút', ic: 'search' }] }, { k: 'bot', t: T.d1 + 2.9, s: 'Dạ chiều thứ Bảy còn trống **15:00 đến 16:30** ạ.' },
      { k: 'ask', t: T.d2 + 0.6, id: 'cal', logo: 'googlecalendar', w: 470, title: 'Thêm sự kiện lịch?', src: 'Google Calendar', detail: 'Nail · Chị Mai · **Thứ Bảy 26/12, 15:00–16:30**' }, { k: 'sys', t: ok + 0.8, s: 'Đã thêm vào Google Calendar', ic: 'check', c: 'ok' }], cam: [{ t: T.d2 + 0.4, z: 1.1, x: 0.6, y: 0.7 }] };
    const b = { t0: T.d3 - 0.3, t1: T.s + 0.05, dir: -1, bot: { s: 'Sương', shape: 'suong' }, side, items: [{ k: 'sys', t: 0, s: 'Hôm nay 13:20' }, { k: 'bot', t: 0, s: 'Đã giữ chỗ chị Mai, 15:00 thứ Bảy.' }, { k: 'me', t: q, s: 'Chị Mai xin dời qua Chủ nhật.' }, { k: 'tools', t: q + 0.35, dur: 0.9, list: [{ s: 'Đọc Google Calendar · Chủ nhật 27/12', ic: 'cal' }] }, { k: 'bot', t: q + 1.4, s: '10:00 Chủ nhật còn trống. Em dời lịch qua giờ đó nha?' }, { k: 'ask', t: q + 2.4, id: 'mv', logo: 'googlecalendar', w: 460, title: 'Cập nhật sự kiện lịch?', src: 'Google Calendar', detail: 'Chị Mai: Thứ Bảy 15:00 → **Chủ nhật 10:00**' }],
      panels: [{ t0: T.d3 + 0.15, t1: T.d4 - 0.15, title: 'Quy trình', back: 1, rows: [{ k: 'fn', h: 46, d(x, y, w) { toggle(x, y + 5, 1); tx('Đang hoạt động', x + 50, y + 17, 14.5, S.th.ink, 500); button(x + w - 88, y, 34, { s: 'Chạy ngay', sz: 13.5, w: 88 }); } }, { k: 'in', label: 'Tên', val: 'Nhắc lịch ngày mai', t: T.d3 + 0.45, cps: 26 }, { k: 'g', h: 4 }, { k: 'in', label: 'Chỉ dẫn', lines: 4, val: 'Đọc lịch ngày mai. Soạn tin nhắc từng khách, ghi rõ giờ hẹn. Đưa mình duyệt rồi mới gửi.', t: T.d3 + 1.3, cps: 46 }, { k: 'g', h: 6 }, { k: 'p', s: 'Khi nào chạy', w: 600, sz: 14 }, { k: 'g', h: 6 }, { k: 'fn', h: 92, from: tr + 0.3, t0: tr + 0.3, d(x, y, w) { const th = S.th; box(x, y, w, 84, 12, null, th.line, 1.4); icon('clock', x + 20, y + 21, 17, th.mut); tx('Theo lịch', x + 36, y + 21.5, 15.5, th.ink, 600); icon('x', x + w - 18, y + 21, 14, th.mut); box(x + 12, y + 41, 104, 32, 9, null, th.field, 1.2); tx('Hằng ngày', x + 22, y + 57.5, 14, th.ink, 600); icon('down', x + 104, y + 57, 13, th.mut); tx('lúc', x + 126, y + 57.5, 14, th.mut, 500); box(x + 152, y + 41, 70, 32, 9, null, th.field, 1.2); tx('17:00', x + 187, y + 57.5, 14, th.ink, 600, 'center'); } }, { k: 'btns', list: [{ s: 'Thêm điều kiện kích hoạt', id: 'tr', ic: 'plus', sz: 14 }] }, { k: 'g', h: 8 }, { k: 'btns', list: [{ s: 'Lưu', id: 'sv', kind: 'prim', doneS: 'Đã lưu' }] }] }] };
    const w = { t0: T.s - 0.15, t1: T.o + 0.05 };
    return {
      scenes: frame(T, () => {
        leadCard({ t0: 0.25, t1: hookEnd(T), y: pick(465, 965), rows: [{ k: 'h', s: 'Lịch hôm nay' }, { k: 'g', h: 8 }, grid([{ h: '9:00', s: 'Chị Thảo', t: 0.4 }, { h: '10:30', s: 'Chị Ngân', bad: 1.7, b2: 'Khách quên, ghế trống', t: 0.5 }, { h: '13:00', s: 'Chị Mai', t: 0.6 }, { h: '14:30', s: 'Cô Hạnh', bad: 2.4, b2: 'Khách quên, ghế trống', t: 0.7 }, { h: '16:00', s: 'Chị Vy', t: 0.8 }], 262)] });
        lead('Mất **' + nf(Math.round(count(0, 104, 2.6, 2.2)) * 100000) + 'đ** mỗi tháng', 2.4, hookEnd(T), '#FF8A80', pick(98, 84)); lead('Khách đặt lịch **rồi quên**', 0.1, 2.35, '#FF8A80');
        note('Ví dụ: 2 ghế × 200.000đ × 26 ngày', 3, T.b - 0.4, 'cal', 'gold');
      }, 'Ghế trống', 'd1', [
        appScene(a, 'Dò giờ và giữ chỗ'), appScene(b, 'Quy trình nhắc lịch'), mark(T.d4, 'Khách dời giờ'),
        scene(w.t0, w.t1, () => {
          floatCard({ ...w, x: pick(560, 540), y: pick(455, 560), w: 400, s: pick(1.7, 1.85), ry: 0.16, rx: 0.06, edge: 'prim', rows: [{ k: 'li', ic: 'monitor', s: 'Máy đang mở', r: { kind: 'badge', s: 'Đang hoạt động', c: 'ok' } }, { k: 'div' }, tick('17:00 Nhắc lịch ngày mai', 'check', 'ok', { t0: T.s + 0.4 }), tick('Soạn 6 tin, chờ duyệt', 'chat', 'mut', { t0: T.s + 0.8 })] });
          floatCard({ ...w, t0: T.s + 1.1, x: pick(1380, 540), y: pick(455, 1100), w: 400, s: pick(1.7, 1.85), ry: -0.16, rx: 0.06, seed: 2, rows: [{ k: 'li', ic: 'moon', s: 'Máy tắt hoặc ngủ', r: { kind: 'badge', s: 'Trễ giờ', c: 'warn' } }, { k: 'div' }, tick('Quy trình không chạy đúng giờ', 'warn', 'warn', { t0: T.s + 1.5 }), tick('Cần 24/7 thì đặt lên máy chủ', 'home', 'mut', { t0: T.s + 2 })] });
        }, 'Máy phải đang mở'),
      ]),
      cursor: [click(ok, 'cal:ok'), click(tr, 'tr', { seg: 1 }), click(sv, 'sv', { seg: 1 })],
      sfx: [{ t: 1.7, k: 'warn' }, { t: 2.4, k: 'warn' }, { t: T.b - 0.35, k: 'bump' }, { t: sv + 0.1, k: 'ok' }, { t: w.t0, k: 'swish' }, { t: T.s + 1.1, k: 'card' }, { t: T.o, k: 'ok' }],
    };
  },
});
