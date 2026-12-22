# Win's Flyers Quest – ghi chú bàn giao cho người code tiếp

File này dành cho người (hoặc Claude) làm tiếp dự án. Đọc hết trước khi sửa code.

## 1. Mục tiêu

Gia sư tiếng Anh dạng trò chơi cho bé Win (lớp 5, khoảng 10–11 tuổi), ôn thi **Cambridge A2 Flyers**. Bé vừa chơi vừa luyện, không làm bài tập khô khan. Sau này có thể cho nhiều bé cùng dùng.

- Người dùng chính: bé Win. Phụ huynh xem báo cáo.
- Thiết bị: máy tính (Chrome) là chính, có thêm iPad (Safari).
- Link chạy thật: https://miennguyen1909.github.io/win-flyers-quest/ (GitHub Pages, tự cập nhật khoảng 1–2 phút sau khi push lên `main`).
- Bản cũ trên claude.ai (artifact) **đã ngừng cập nhật**. Bản trong kho này là bản chính.

## 2. Ràng buộc bắt buộc

1. **Không dùng đề thi thật.** Mọi câu hỏi, hội thoại, tranh và câu mẫu đều tự soạn theo *dạng bài* của Cambridge. Không bao giờ nói đây là đề thật. Không chép câu hỏi từ Sample Papers hay sách có bản quyền.
2. **Ngôn ngữ cho bé:** tiếng Anh đơn giản, đúng phạm vi từ vựng và ngữ pháp Starters/Movers/Flyers. Giải thích và mẹo bằng tiếng Việt, ngắn gọn, qua nhân vật **Cô Dương**. Nhân vật nói tiếng Anh là **Teacher Alex**.
3. **Mỗi lần chỉ hỏi một câu.** Mỗi buổi khoảng 15–20 phút.
4. **Không lưu mật khẩu hay thông tin tài khoản.** Không có đăng nhập.
5. **Không chấm phát âm** khi chưa thật sự làm được. Hiện bé tự đánh giá phần Nói, và game ghi rõ điều đó.
6. Dữ liệu của bé (tiến độ, ghi âm) **chỉ nằm trong trình duyệt**, không gửi đi đâu. Kho đang để public nên tuyệt đối không commit dữ liệu cá nhân.
7. Kiểm tra phát âm dùng nhận giọng nói của trình duyệt, nên giọng bé được gửi tới Google, Microsoft hoặc Apple. Phụ huynh **đã đồng ý** (ngày 09/12/2026), với điều kiện tính năng **tắt sẵn** và chỉ bật bằng công tắc trong 🗣️ Voice (khóa `winFlyersQuest.pron`). Không được tự bật hay lưu bản ghi giọng. Mọi dịch vụ mới gửi giọng hoặc dữ liệu của bé ra ngoài (ví dụ Azure Pronunciation Assessment) đều phải hỏi lại phụ huynh.

## 3. Cấu trúc code

Web tĩnh thuần, không có build, không có thư viện ngoài (chỉ dùng Google Fonts, riêng bản thử câu cá 3D dùng Three.js để sẵn trong `vendor/`). Các file JS dùng chung biến toàn cục và **phải nạp đúng thứ tự** trong `index.html`:

| Thứ tự | File | Nội dung |
|---|---|---|
| 1 | `index.html` (script trong trang) | CSS, hồ sơ người chơi (`PROFILES`, `ME`, `PLAYER`), bản đồ, 5 màn chơi (`LEVELS`), màn tiến độ, các hàm dùng chung: `$`, `el`, `shuffle`, `pick`, `say`, `sayBtn`, `addSay`, `feedback`, `award`, `show`, `save`, `persist`, giọng đọc (`VOICE`, `slow`, `canSpeak`) |
| 2 | `speak.js` | Luyện nói Part 1–4 (`SPEAK_TESTS`), ghi âm bằng MediaRecorder, dictation (chỉ có trên claude.ai, ở đây sẽ là `null`) |
| 3 | `words.js` | 489 từ Flyers (`WORD_DATA`), chủ đề chính thức (`OFFICIAL_TOPICS`), ôn ngắt quãng (Leitner), báo cáo phụ huynh (`reportText`), các hàm `today`, `logDay` |
| 4 | `listen.js` | Luyện nghe Part 1–5 (`LISTEN_TESTS`: Test A, Test B), hội thoại nhiều giọng (`playScript`). Chữ cái và thứ tự đáp án được xáo lại mỗi lần làm (`relabel`), nên `data-orig` giữ chữ cái gốc cho bài kiểm tra. Nút nghe (`audioBox`) có Tạm dừng / Nghe tiếp / ⏮ Back theo từng câu: tạm dừng thì nhớ câu đang đọc, nghe tiếp thì đọc lại từ đầu câu đó (không dùng `speechSynthesis.pause()` vì không chạy với một số giọng online) |
| 5 | `read.js` | Đọc và Viết (`READ_TESTS`: Test A, Test B), mỗi bộ đủ Part 1–7. Làm từng câu một, báo đúng sai và giải thích ngay. Part 7 bé viết tay, game chỉ chép sẵn lời nhắn (đề bài và mô tả tranh) để bé dán vào Project "Cô Dương" trong ứng dụng Claude; game không gửi gì đi. Hướng dẫn tạo Project: `docs/co-duong-project.md` |
| 7 | `voice.js` | Bảng chọn giọng (giọng tốt nhất được chấm bằng `vScore`, giọng đã chọn lưu ở `winFlyersQuest.voice`, dùng chung cho cả máy) và kiểm tra phát âm mức 1 (`pronCheck`, `pronScore`). `pronCheck` được gọi dưới câu mẫu ở phần Nói, các màn chơi và thẻ từ mới |
| 8 | `mission.js` | Nhiệm vụ hôm nay (`planMission`, `taskDone`): mỗi ngày 3 việc (Word Power, 1 chủ đề ngữ pháp yếu nhất hoặc chưa làm, 1 phần Đọc–Viết/Nghe/Nói xoay vòng, Đọc–Viết 3 trên 5 ngày). Việc tính là xong khi nhật ký có bản ghi của hôm nay. Chuỗi ngày học (`missionStreak`) hiện ở 🔥 trên thanh trên cùng. Bọc lại `renderMap`, nên phải nạp cuối cùng |
| 7b | `fishing.js` | Trò câu cá (giải trí): 5 vùng (`F_PLACES`, 30 loài), 5 cần câu (`F_RODS`, mỗi cần mở một vùng), tiền may mắn (`F_MONEY`, 15% mỗi lần câu, 28% khi có mồi may mắn), chợ cá, sách cá. Tiền chỉ là tiền trong game. Trả lời đúng một câu từ vựng được 3 mồi may mắn; câu hỏi này không tính vào lịch ôn từ hay nhiệm vụ. Hình vẽ bằng canvas (`drawCatch`, `fBoat`). `fsave()` luôn trả về cùng một object. Âm thanh (`FSND`) tạo bằng Web Audio, không có file; chỉ kêu sau lần chạm đầu tiên, tắt bằng nút 🔊 (`fish.mute`). Nạp trước `mission.js` |
| 7c | `fishing3d.js` | Bản thử hình 3D của trò câu cá, **chỉ bật khi địa chỉ có `?3d`** (hoặc `window.FISH3D=true`). Phong cách tranh minh họa chibi: màu đào, xanh rêu, xanh đậm (`PAL`), viền nâu mảnh (`edge`), ánh sáng mềm (`toon`), cảnh nền là 3 lớp tranh vẽ bằng canvas (`layer`, bộ cọ `B`), mặt nhân vật vẽ bằng canvas (`face`: open, blink, joy). Khi bật 3D, `drawCatch` cũng vẽ cá theo kiểu này (`cute`). Phong cách tham khảo từ một ảnh stock của phụ huynh: không chép hay đưa ảnh đó vào kho. Chỉ thay phần hình: `fDraw()` gọi `FISH_3D_VIEW.draw()`, luật chơi và dữ liệu vẫn ở `fishing.js`. Không có WebGL thì tự về 2D. Máy chậm thì tự giảm độ nét. Mở được 3D thì mới tải `vendor/three.min.js` (Three.js r188, giấy phép MIT, khoảng 150 KB khi nén, chỉ gồm các phần đang dùng: cần thêm phần mới thì phải đóng gói lại bằng esbuild). Kiểm tra bằng hàm `fishing3d` trong `smoke.js` |
| 6 | `grammar.js` | Ngữ pháp (`GRAMMAR`): 10 chủ đề gom từ danh sách ngữ pháp Flyers, mỗi chủ đề có lời giải thích, ví dụ và 6 câu. Dùng lại `rDots`, `rFeedback` của `read.js`, nên phải nạp sau `read.js` |

- Thêm màn hình mới: thêm `<section id="screen-xxx">`, thêm `'xxx'` vào mảng trong hàm `show()`, và thêm nút trên bản đồ.
- `words.js` "bọc" lại hai hàm `endLevel` và `openProgress` để ghi nhật ký và thêm nút báo cáo.

### Dữ liệu lưu (localStorage)

- Khóa `winFlyersQuest.profiles`: danh sách bé `{list:[{id,name,av}], current}`. Nếu chưa có, mặc định chỉ có Win (`id: 'win'`).
- Tiến độ của **Win** nằm ở khóa gốc `winFlyersQuest.v1`. Bé khác dùng khóa `winFlyersQuest.v1.p.<id>`. Đổi bé thì trang tải lại. Hồ sơ Win không xóa được. Khóa của mỗi bé chứa: `best` (điểm từng màn), `badges`, `speak`, `speakLog`, `words` (`{b: hộp 1–5, due, r: số lần đúng, x: số lần sai}`), `newDay`, `days` (nhật ký theo ngày: `w` từ vựng, `l` màn chơi, `li` phần nghe, `r` phần đọc, `g` ngữ pháp, `p` kiểm tra phát âm), `listenLog`, `readLog`, `grammarLog`, `pronLog`, `pronMiss` (từ máy hay nghe chưa rõ), `mission` (`{d, tasks}`: kế hoạch của hôm nay), `missionDays` (các ngày đã xong nhiệm vụ), `fish` (câu cá: `coins`, `rods`, `rod`, `place`, `bag` tối đa 20 con, `book` số con đã câu, `big` cân nặng lớn nhất, `lucky`, `mute` tắt tiếng), `readType` (Part 1 và Part 3 phần Đọc: `true`/không có = gõ đáp án, `false` = bấm chọn).
- Khóa `<khóa của bé>.slow`: lựa chọn giọng chậm.
- Luôn dùng `PLAYER` khi cần tên bé, không ghi cứng "Win".
- **Không đổi tên khóa hay xóa trường cũ**, nếu không bé sẽ mất tiến độ. Trường mới thì thêm vào, kèm giá trị mặc định.

### Ôn từ ngắt quãng

- Mỗi ngày tối đa 8 từ mới và 15 từ cần ôn.
- Trả lời đúng thì từ lên hộp: hộp 2, 3, 4, 5 được hỏi lại sau 1, 3, 7, 14 ngày.
- Trả lời sai thì về hộp 1, hỏi lại ngay trong buổi và vào ngày mai.
- "Đã học" nghĩa là hộp ≥ 2. "Nhớ chắc" nghĩa là hộp ≥ 4.

## 4. Nguồn tài liệu chính thức đã dùng

- *Starters, Movers and Flyers word lists* (2025): danh sách A–Z và bảng chủ đề (trang 38–43). Đã kiểm tra: `WORD_DATA` phủ đủ 100% từ cấp Flyers, không tính 16 tên riêng.
- *Handbook for Teachers* (2024): dạng bài Nói (trang 73–76), Nghe (trang 57–62), Đọc và Viết (trang 63–72), danh sách ngữ pháp Flyers (trang 77).
- *A2 Flyers FAQs* và poster *Can Do statements*: đưa vào báo cáo phụ huynh.
- Nghĩa tiếng Việt, câu ví dụ và cách xếp 4 nhóm "không thuộc chủ đề" là nội dung tự soạn, nên cần người lớn rà lại.

## 5. Cách kiểm tra trước khi push

```bash
node tests/smoke.js
```

Bài kiểm tra mở game trên localhost với micro giả lập, đi qua tất cả màn hình, làm đúng 25/25 câu Nghe của từng bộ đề (đáp án nằm trong `KEYS`), làm đúng toàn bộ câu Đọc Part 1–6 của Test A và Test B, thử chế độ gõ đáp án (nhắc thiếu "a/an", sai chính tả), thử nút chép lời nhắn Part 7, làm đúng cả 60 câu ngữ pháp, kiểm tra báo cáo, kiểm tra Nhiệm vụ hôm nay và chuỗi ngày, rồi thêm, chuyển và xóa một hồ sơ bé khác để chắc chắn tiến độ của Win không đổi. Phần câu cá (hàm `fishing`) chạy song song trong cửa sổ riêng. Khi thêm một bộ đề Nghe, nhớ thêm đáp án của bộ đó vào `KEYS`. Khi thêm một bộ đề Đọc, thêm một khối kiểm tra giống khối "Test B". Mọi dòng phải là `PASS`. Khi thêm tính năng, bổ sung bước kiểm tra tương ứng vào file này.

Môi trường cloud không mở được `*.github.io`, nên sau khi push hãy nhờ phụ huynh kiểm tra trên máy thật, nhất là iPad.

## 6. Hạn chế đã biết

- Giọng đọc là giọng có sẵn của trình duyệt. Hay nhất là giọng "Natural" trong Microsoft Edge hoặc giọng "Google UK English" trong Chrome. Phụ huynh đang cân nhắc thu sẵn file âm thanh bằng giọng AI Anh-Anh (khoảng 36.000 ký tự cho toàn bộ nội dung hiện tại).
- Kiểm tra phát âm mức 1 chỉ cho biết máy có nhận ra từng từ không, chưa chấm từng âm. Mức 2 (Azure Pronunciation Assessment) cần máy chủ nhỏ để giữ khóa API, chưa làm.
- Ghi âm: phụ huynh đã xác nhận chạy được trên GitHub Pages, nhưng chưa rõ đã thử trên iPad (Safari) chưa.
- Mỗi máy và mỗi trình duyệt có tiến độ riêng, chưa đồng bộ.
- Part 7 (viết truyện) do AI trong ứng dụng Claude chữa, có thể đọc nhầm chữ viết tay. Phụ huynh nên xem cùng bé. Hướng dẫn cho AI nằm trong `docs/co-duong-project.md`: nếu sửa cách chữa bài, sửa file đó và nhắc phụ huynh dán lại vào Project.

## 7. Việc nên làm tiếp (theo thứ tự ưu tiên)

1. **Từ vựng Starters và Movers** để ôn nền (đề Flyers dùng cả từ của hai cấp này).
2. **Thêm bộ đề** cho Nghe, Nói, Đọc và Viết (Test C trở đi) để bé không thuộc lòng đáp án.
3. **(Để sau, phụ huynh đã đồng ý hướng đi) Giọng AI thu sẵn:** làm bản thử khoảng 10 câu bằng Gemini TTS và Azure để phụ huynh nghe so sánh, rồi tạo file âm thanh cho toàn bộ nội dung. Khóa API nhập qua ô bảo mật, không bao giờ để trong game hay trong kho. Game phát file có sẵn, câu chưa có file thì dùng giọng trình duyệt.
4. **(Để sau) Chấm phát âm mức 2** bằng Azure Pronunciation Assessment, cần máy chủ nhỏ giữ khóa API và cần hỏi lại phụ huynh (xem ràng buộc 7).
5. Đồng bộ tiến độ giữa các máy: cần máy chủ. Phải hỏi phụ huynh trước, vì dữ liệu của trẻ em sẽ rời khỏi máy.

## 8. Quy ước

- Không dùng emoji thuộc Unicode 14 trở lên, vì máy cũ sẽ hiện ô vuông.
- Chữ hiển thị trên giao diện luôn gán bằng `textContent`, không dùng `innerHTML`.
- Commit message viết bằng tiếng Anh, ngắn, nói rõ thay đổi gì.
