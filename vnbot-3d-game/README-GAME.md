# Sếp Về Sớm

Game 3D nhập vai chạy trên trình duyệt. Người chơi vào vai chủ doanh nghiệp, trưởng phòng hoặc nhân viên, đi lại trong văn phòng, rồi tự tay dùng một bản mô phỏng ứng dụng VNBot để làm 38 nhiệm vụ. Chơi trên máy tính, máy tính bảng và điện thoại.

## Chơi ngay

Bấm đúp vào `index.html`. Toàn bộ game nằm trong một file này (khoảng 1,4 MB). Không cần cài gì, không cần mạng.

| | Máy tính | Điện thoại |
|---|---|---|
| Đi | Phím mũi tên, WASD, hoặc giữ chuột | Kéo ngón tay |
| Lướt | Phím cách | Nút Lướt, hoặc chạm hai lần |
| Mở thẻ duyệt | Phím E, hoặc bấm nút | Bấm nút Chờ duyệt |
| Cho phép / Từ chối | Phím 1 / 2 | Bấm nút |
| Gọi cả đội | Phím Q | Bấm @everyone |
| Tạm dừng, tắt tiếng | Esc, M | Hai nút góc trên |

## Hai cách chơi

- **Nhập vai** (phần chính): 6 vai, 38 nhiệm vụ, tiến độ và số sao lưu riêng từng vai.
- **Ca trực** (chơi nhanh): bản đầu tiên, 5 ngày ở tiệm trà, khoảng 7 đến 9 phút.

Ngoài ra có **Dùng tự do**: mở thẳng ứng dụng mô phỏng, không nhiệm vụ, không chấm điểm.

## Nhập vai

| Vai | Nhân vật | Nhiệm vụ | Học được gì |
|---|---|---|---|
| Chủ doanh nghiệp | Sếp Hà | 12 | Lập Không gian và bot đầu tiên, Chỉ dẫn, quy trình, Phê duyệt, Kho bot, trang số liệu, mời trưởng phòng, xử lý sự cố, chặn lừa đảo, họp |
| Trưởng phòng | Thu, Marketing | 10 | Sơ đồ đội bot, Trí nhớ chung, trang đề xuất, Kỹ năng, Bảng việc, Lịch, Bộ sưu tập, nhóm bot, sửa Chỉ dẫn mâu thuẫn |
| Chăm sóc khách | Ngân | 4 | Phân loại tin, duyệt câu trả lời, kỹ năng trả lời khách, trang khiếu nại |
| Nội dung | Tú | 4 | Tách một chuyện thành nhiều bài, kịch bản, nhóm viết và soát, kho ý tưởng |
| Kinh doanh | Khải | 4 | Tìm khách sỉ, báo giá, theo dõi lời hứa, trang gửi khách |
| Kế toán và Kho | Phúc | 4 | Đối chiếu kho, hoá đơn, cảnh báo sắp hết hàng, khoá sổ |

**Vòng chơi.** Đi trong văn phòng tới người đang cần, nghe chuyện, ngồi vào máy, làm việc trên ứng dụng, nhận sao và một điều ghi vào Sổ tay. Bot tạo trong nhiệm vụ sẽ xuất hiện trong văn phòng.

**Giúp người mới.** Nhiệm vụ đầu của mỗi vai luôn chỉ chỗ bấm. Từ nhiệm vụ hai, nút "Chỉ chỗ bấm" tính vào điểm. Lời giao việc và chỉ dẫn có thể ghép từ thẻ gợi ý, trong đó có thẻ sai kèm lời giải thích, hoặc tự gõ.

**Chấm điểm.** Tối đa ba sao, trừ theo số lần làm sai và số lần nhờ chỉ chỗ. Có 7 năng lực trong Hồ sơ. Xong một vai thì nhận giấy chứng nhận tải về được.

### Ứng dụng mô phỏng giống và khác thật ở đâu

Bố cục, tên nút, tên mục và thứ tự thao tác dựng theo app.vnbot.run và mã nguồn bản 0.7.0 (tháng 12/2026). Khác biệt:

- Bot trả lời theo kịch bản, không có AI thật. Dùng tự do thì bot nói rõ mình chỉ mô phỏng.
- Không nối ứng dụng thật, không gửi thư, không gọi mạng.
- Tên mô hình AI rút gọn. Danh sách ứng dụng kết nối và mẫu trong Kho bot chỉ là một phần.
- Không có phần thanh toán, quản trị máy chủ, điều khiển máy tính từ xa.
- Khi VNBot đổi giao diện, phần này phải sửa tay theo.
- Công ty Trà Sen Việt, nhân vật, số liệu và email đều hư cấu. Email dùng đuôi `.vidu`, không tồn tại.

## Tư duy thiết kế của Ca trực

**Ý tưởng.** Chủ tiệm không mua "AI". Họ mua việc được về nhà sớm. Vì vậy game không mở đầu bằng tính năng mà mở đầu bằng cảm giác quá tải: thứ Hai, một mình lo bốn quầy việc, tan làm lúc 23:40. Đến thứ Sáu, cùng bốn quầy đó, sếp chèo thuyền về trước hoàng hôn.

**Vòng chơi.** Việc rơi xuống bốn quầy. Sếp chạy tới làm tay, hoặc giao cho bot. Bot làm nhanh và đều, nhưng việc nào gửi ra ngoài thì bot dừng lại xin duyệt. Người chơi học đúng một điều: bot làm phần lặp lại, mình giữ phần quyết định.

**Mỗi ngày dạy một ý, bằng hành động chứ không bằng chữ:**

| Ngày | Người chơi làm gì | Tính năng thật của VNBot |
|---|---|---|
| Thứ Hai | Tự làm hết và bị quá tải. Chief rơi xuống, chọn bộ não cho Chief | Nối gói ChatGPT, gói Claude hoặc khóa API |
| Thứ Ba | Ghép bản mô tả công việc 5 phần, nhặt 4 trang Trí nhớ, duyệt thẻ đầu tiên | Chỉ dẫn, Trí nhớ, Phê duyệt |
| Thứ Tư | Dắt Sen tới một quầy, làm mẫu 3 bước rồi lưu lại | Mỗi bot một việc, Kỹ năng |
| Thứ Năm | Đặt lịch chạy, giữ máy tính luôn bật | Quy trình, hạn mức, máy phải bật thì lịch mới chạy |
| Thứ Sáu | Đánh quái mây Lệnh Giả: từ chối thẻ giả, xé bùa, gọi cả đội | Lệnh giả trong email và bình luận, @everyone trong nhóm |
| Giờ vàng | Chơi mãi, ghi kỷ lục | Mọi thứ cùng lúc |

**Thưởng.** Xu, chuỗi liên tiếp (nhân đôi từ 15, nhân ba từ 40), thanh @everyone, sao cuối ngày, và khu vườn mọc thêm đồ sau mỗi ngày.

**Phạt.** Mất uy tín. Duyệt nhầm bị trừ nặng nhất (18, lệnh giả 24), lỡ việc trừ 8, để thẻ hết hạn trừ 4. Uy tín về 0 thì chơi lại ngày đó, lần sau việc rơi chậm hơn một chút để không ai bị kẹt.

**Thẻ duyệt là câu đố thật.** Có 30 thẻ. Muốn trả lời đúng phải đối chiếu với Trí nhớ: giá sai, giờ sai, thiếu một số 0, giọng cộc lốc, đòi mã OTP. Sau mỗi thẻ có một câu giải thích.

**Màu và hình.** Tiệm trà trên hồ sen, mái ngói, gạch bông, đèn lồng, núi đá vôi. Bốn linh vật dựng 3D theo đúng bộ hình của VNBot (Nón, Sen, Bánh chưng, Khăn rằn), chất liệu nỉ như ảnh trên vnbot.run.

## Những gì game cố ý không nói

Nội dung đối chiếu với mã nguồn VNBot và https://vnbot.run/help/ (bản 0.7.0, tháng 12/2026).

- Không nói VNBot đã có Zalo chính thức, VNBot Cloud, KiotViet hay Sapo.
- Không nói bot chạy 24/7 trên máy cá nhân. Màn thứ Năm cho thấy điều ngược lại.
- Không hứa con số hiệu quả. Bảng tổng kết ghi rõ đó là số liệu trong trò chơi.

**Chỗ đơn giản hóa cho dễ chơi:**

- "Tiệm Trà Sen", giá 180.000đ và mọi khách hàng đều là hư cấu.
- Thẻ quá hạn sau 20 đến 24 giây. Trong VNBot, thẻ từ việc chạy nền hết hạn sau 30 phút.
- Khi bot đang chờ duyệt, thẻ trong game chỉ có hai nút. VNBot còn có "Luôn cho phép".
- Kỹ năng làm bot nhanh hơn. Ngoài đời, lợi ích chính là làm đúng và đều.
- Mức phạt, xu, sao, @everyone đánh trùm là luật chơi, không phải tính năng.

## Nhúng lên vnbot.run

Chép `index.html` lên máy chủ, ví dụ thành `/game/index.html`, rồi dùng một trong hai cách.

**Cách 1, nên dùng: trang riêng.** Đặt nút "Chơi thử" dẫn tới `https://vnbot.run/game/`.

**Cách 2: nhúng trong trang.**

```html
<iframe src="/game/" title="Sếp Về Sớm" allow="autoplay; fullscreen"
        style="width:100%;height:min(86vh,820px);border:0;border-radius:24px" loading="lazy"></iframe>
```

Lưu ý:

- Trên điện thoại nên mở trang riêng. Khung nhúng nhỏ làm khó thao tác kéo.
- Nếu trang có Content-Security-Policy, trang game cần cho phép `script-src 'unsafe-inline'`, `style-src 'unsafe-inline'`, `font-src data:`, `img-src data:`.
- Tiến độ lưu trong trình duyệt người chơi (khóa `vnbot-game.v1` và `vnbot-game.rpg.v1`). Game không gửi dữ liệu đi đâu. Muốn đo lượt bấm nút cuối game, thêm mã đo của website vào hàm `summary` trong `src/ui/hud.js`.

## Sửa game

```bash
npm install
npm run build      # gộp src/ thành index.html
npm test           # kiểm tra thao tác, tự chơi hết Ca trực và 38 nhiệm vụ
```

| Muốn sửa | Mở file |
|---|---|
| Nhiệm vụ của Sếp, Trưởng phòng, Nhân viên | `src/rpg/chu.js`, `truong.js`, `nhanvien.js` |
| Các loại mục tiêu và cách chấm | `src/rpg/goals.js` |
| Luật chơi, sao, Sổ tay, chứng nhận | `src/rpg/rpg.js`, `rpg.css` |
| Văn phòng 3D và nhân vật | `src/rpg/hub.js` |
| Giao diện ứng dụng mô phỏng | `src/app/app.js`, `screens.js`, `app.css` |
| Bot trả lời ngoài kịch bản | `src/app/brain.js` |
| Ca trực: nội dung thẻ duyệt, Trí nhớ, Chỉ dẫn | `src/game/cards.js` |
| Độ khó, lời thoại, kịch bản từng ngày | `src/game/game.js` (`DAYS`, `day1` đến `day6`) |
| Chữ và nút ở màn hình đầu, bảng tổng kết | `src/ui/hud.js` |
| Màu, cỡ chữ, bố cục | `src/ui/style.css` |
| Cảnh vật | `src/world/world.js`, `src/world/kit.js` |
| Linh vật, nhân vật sếp, quái mây | `src/actors/` |
| Ánh sáng, máy quay, hậu kỳ | `src/core/stage.js` (`MOODS`) |
| Nhạc và âm thanh | `src/core/audio.js` |

Ba mức đồ hoạ: Đẹp nhất, Vừa, Nhẹ. Game tự hạ mức khi máy chậm (dưới khoảng 43 khung hình một giây), và người chơi tự đổi được trong bảng tạm dừng. Thêm `?q=0`, `?q=1`, `?q=2` vào địa chỉ để ép một mức.

Kiểm tra phần nhập vai: `tests/rpg.mjs` (tự bấm nút thật để làm hết 38 nhiệm vụ, thêm `mobile` để thử khổ điện thoại), `tests/rpgui.mjs` (đi bộ, phím tắt, chọn sai, bỏ dở, tải lại), `tests/rpgshots.mjs` (chụp cảnh).

Kiểm tra Ca trực: `tests/smoke.mjs` (thao tác), `tests/play.mjs` (chơi tự động), `tests/balance.sh` (cân độ khó với người chơi giỏi, vừa, ẩu), `tests/shots.mjs` (chụp cảnh). Các bài này cần Playwright.

## Giấy phép

three.js (MIT), N8AO (CC0), biểu tượng Lucide (ISC), phông Be Vietnam Pro (OFL, xem `src/assets/OFL.txt`). Logo và linh vật VNBot thuộc chủ dự án VNBot. Mọi mô hình 3D và âm thanh còn lại do mã nguồn này tự tạo.
