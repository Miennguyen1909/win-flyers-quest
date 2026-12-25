// Bot trả lời khi người chơi nhắn ngoài kịch bản. Đây là mô phỏng: chỉ dạy cách giao việc, không giả vờ biết điều nó không biết.
import { norm, uid } from './app.js';
const has = (t, re) => re.test(t);
export function chat(a, id, text) {
  const t = norm(text), b = a.bot(id), S = a.S; if (!b) return; let who; if (b.bots) { const m = b.bots.filter((x) => t.includes('@' + norm(x.name))); if (!m.length && !t.includes('@mọi người')) return a.reply(id, ['Tin này chưa gọi tên ai. Bấm **@tên bot** để đúng người nhận việc nhé.'], 600, { who: b.mem[0] }); who = (m[0] || b.bots[0]).id; }
  const sp = a.space(b.space) || {}, R = (sp.appr || S.appr).mode, out = [], src = has(t, /nguồn|lấy từ|dùng|theo|trong |dựa/), app = has(t, /gmail|thư|email|mail/) ? 'gmail' : has(t, /sheet|bảng tính|sổ/) ? 'googlesheets' : has(t, /lịch|calendar/) ? 'googlecalendar' : null;
  if (has(t, /mật khẩu|password|api key|khoá api/)) out.push('Anh/chị đừng dán mật khẩu hay khoá vào đây nhé. Cất trong **Cài đặt → Kho bảo mật** rồi em dùng từ đó.');
  else if (has(t, /^(chào|hi|hello|alo|xin chào)/) && t.length < 30) out.push(`Chào anh/chị! Em là **${b.name}**. Anh/chị cần kết quả gì, lấy từ nguồn nào ạ?`);
  else if (has(t, /cảm ơn|thanks|tốt lắm|giỏi/)) out.push('Dạ em cảm ơn. Có gì cần nữa anh/chị cứ nhắn.');
  else if (has(t, /giảm cân|chữa bệnh|trị bệnh|hết mất ngủ/)) out.push('Em không viết lời hứa chữa bệnh được ạ. Em có thể tả hương, vị và lúc nên uống.');
  else if (has(t, /gửi|đăng|xoá|xóa|chuyển tiền|thanh toán/)) { if (R === 'Không bao giờ hỏi') out.push({ done: 'Đã làm xong, không hỏi', sub: 'Chế độ đang là “Không bao giờ hỏi”' }, 'Em làm luôn rồi ạ. Nếu anh/chị muốn em hỏi trước khi gửi, đổi chế độ Phê duyệt sang **Hỏi** nhé.'); else out.push({ apr: 'Thực hiện thao tác này?', det: text.slice(0, 300), id: uid('f') }); }
  else if (app && !S.apps[app]) out.push(`Em chưa được kết nối ứng dụng cần cho việc này. Anh/chị vào **Kết nối ứng dụng** ở góc dưới thanh bên, cấp quyền **Chỉ đọc** là đủ ạ.`);
  else if (has(t, /trang|báo cáo|dashboard|bảng số/) && has(t, /dựng|làm|tạo|viết|lập/)) { const p = { id: uid('p'), title: 'Trang nháp của ' + (who ? a.bot(who).name : b.name), sub: 'Dữ liệu ví dụ trong game', blocks: [{ kpi: [['128', 'Việc đã xong'], ['9', 'Chờ duyệt'], ['3', 'Đang kẹt']] }, { h: 'Theo ngày', bars: [['Thứ Hai', 60, '24'], ['Thứ Ba', 82, '33'], ['Thứ Tư', 100, '40'], ['Thứ Năm', 78, '31']] }, { h: 'Yêu cầu gốc', t: text.slice(0, 400) }], share: 'me', comments: [] }; S.pages.push(p); out.push('Em dựng trang rồi ạ. Số trong trang là **ví dụ**, vì game không nối vào dữ liệu thật.', { page: p.id }); }
  else if (text.length < 25) out.push('Em cần rõ hơn một chút ạ: **kết quả** cần có, **nguồn** lấy ở đâu, **điều cần tránh**, và **thứ bàn giao**.');
  else if (!src) out.push('Em nhận việc rồi ạ. Trước khi làm, cho em hỏi: em lấy thông tin từ **nguồn nào**, và có gì em **không được làm** không?');
  else out.push({ steps: ['Đọc yêu cầu', b.instr ? 'Theo Chỉ dẫn của bot' : 'Bot chưa có Chỉ dẫn', 'Soạn kết quả'] }, `Lời giao việc này đủ rõ rồi ạ: có kết quả, có nguồn. ${b.instr ? '' : 'Anh/chị thêm **Chỉ dẫn** cho em thì lần sau khỏi dặn lại.'}\nTrong game em chỉ mô phỏng cách làm; trên VNBot thật, em sẽ trả kết quả thật ở đây.`);
  a.reply(id, out, 1100, { who });
}
export function run(a, d) { const b = d.bot; d.r.runs.unshift({ t: a.clock, d: 'Chạy tay', ok: true }); a.reply(b, [`**${d.r.name}** (chạy thử)\nEm đã đi hết các bước trong chỉ dẫn. Kết quả thật sẽ hiện ở đây khi dùng VNBot.`], 1200, { st: 'Đang chạy quy trình…' }); }
