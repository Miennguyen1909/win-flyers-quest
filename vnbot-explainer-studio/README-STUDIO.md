# VNBot Video Studio

10 tập phim giải thích VNBot, mỗi tập 45 đến 60 giây, 60 khung hình mỗi giây, có bản ngang 16:9 và bản dọc 9:16.

## Mở Studio

Mở file `index.html` bằng Chrome hoặc Edge. Không cần cài gì, không cần mạng. Bấm một tập trong lưới là phát ngay.

Mỗi tập cũng là một file riêng, gửi đi hoặc mở độc lập đều được: `tap-01.html` tới `tap-10.html`.

<!-- BANG -->
| Tập | Tên | Dài | File |
|---|---|---|---|
| 01 | Đội trực AI cho shop của bạn | 52,2 giây | `tap-01.html` |
| 02 | Mỗi phòng ban một Không gian riêng | 50,8 giây | `tap-02.html` |
| 03 | Dạy bot thuộc bảng giá như nhân viên ruột | 48,4 giây | `tap-03.html` |
| 04 | Đưa Zalo vào VNBot: làm đúng, hiểu đúng | 50,6 giây | `tap-04.html` |
| 05 | Sếp duyệt một chạm, kẹt thì tiếp quản | 46,2 giây | `tap-05.html` |
| 06 | Hỏi hàng, kiểm kho, lên đơn ngay trong chat | 46,7 giây | `tap-06.html` |
| 07 | Đặt lịch, nhắc lịch, không sót khách | 45,4 giây | `tap-07.html` |
| 08 | Họp xong là có việc, khỏi gõ biên bản | 46,8 giây | `tap-08.html` |
| 09 | Đánh thức khách cũ đang ngủ trong file Excel | 49,7 giây | `tap-09.html` |
| 10 | Phân quyền, ngân sách, bảo mật | 48 giây | `tap-10.html` |
<!-- /BANG -->

## Nút trong trình phát

| Nút | Phím tắt | Việc |
|---|---|---|
| Phát, Tạm dừng | Space | Bấm thẳng vào hình cũng được |
| Xem lại | R | Về đầu và phát lại |
| Thanh thời gian | ← → | Tua 1 giây. Dấu phẩy và dấu chấm tua từng khung hình |
| 16:9, 9:16 | V | Đổi khung ngay, giữ nguyên thời điểm đang xem |
| Phụ đề | C | Bật, tắt |
| Âm thanh | M | Bật, tắt nhạc và hiệu ứng |
| Nền sáng | T | Đổi sáng, tối |
| Nạp lời thu | | Nghe thử file giọng khớp hình |
| Toàn màn hình | F | |
| Export Clean Video | | Quay lại cả tập, chỉ có hình, không dính nút |

## Lấy video

**Cách 1, dùng file có sẵn.** Thư mục `exports/` có 20 file MP4, tên dạng `vnbot-tap-01-16x9.mp4` và `vnbot-tap-01-9x16.mp4`. Đây là bản nét nhất và luôn đủ 60 khung mỗi giây.

**Cách 2, bấm Export Clean Video.** Trình duyệt quay theo thời gian thực, nên tập 50 giây mất 50 giây. Giữ tab mở trên màn hình. Chrome và Edge bản mới ra MP4, bản không hỗ trợ thì ra WebM. Máy yếu có thể rớt khung hình, khi đó dùng cách 1 hoặc 3.

**Cách 3, xuất lại bằng Node và FFmpeg.** Dùng khi đã đổi nội dung hoặc đã có giọng đọc.

```bash
npm install && npx playwright install chromium
node render.mjs                    # cả 10 tập, cả 2 khung
node render.mjs 03 --fmt=9x16      # chỉ tập 3 bản dọc
node render.mjs --cc=0             # bản không phụ đề
```

Chất lượng, khung hình và số tập chạy song song chỉnh trong `render.config.mjs`. Bộ này dùng FFmpeg, không dùng Remotion.

## Ghép giọng đọc

Video hiện có nhạc nền, hiệu ứng và phụ đề. **Chưa có giọng người đọc.** Lời đọc nằm ở cuối file này và trong `scripts-voiceover.md`, có giờ từng câu và bảng đọc cho giọng máy.

1. Thu cả tập thành một file dài bằng thời lượng tập.
2. Đặt vào `voiceover/tap-01.mp3` (nhận cả `.wav`, `.m4a`).
3. Chạy `node render.mjs 01`. Nhạc nền tự nhỏ xuống.

## Chỗ khác với đề bài ban đầu

Đề bài yêu cầu màn hình phải đúng với sản phẩm thật. Khi đối chiếu với mã nguồn VNBot ngày 24/12/2026, một số tính năng trong đề bài chưa có. Phim nói theo cái đang có thật.

| Tập | Đề bài | Sản phẩm hiện tại | Phim nói gì |
|---|---|---|---|
| 1 | Trực 24/7 | Bản cài máy chỉ chạy khi máy mở. Muốn 24/7 phải đặt lên máy chủ. VNBot Cloud ghi "Sắp ra mắt" | Nói rõ cả hai cách |
| 4 | Kết nối Zalo OA | Không có kết nối Zalo OA. Zalo cá nhân nối qua cầu nối cộng đồng `zca-js`, thử nghiệm, tài khoản có thể bị hạn chế hoặc khóa | Đúng 3 bước ở `vnbot.run/help`: nhắn bot, bot gửi mã QR, quét bằng Zalo. Kèm rủi ro và kênh có sẵn khác |
| 5 | Duyệt một chạm trên Zalo | Duyệt trong ứng dụng VNBot, không duyệt trên Zalo | Thẻ "Cho phép một lần" và "Từ chối" thật |
| 5 | Bot tự nhận câu khó và chuyển cho người | Người bấm "Tiếp quản" khi bot cần | Làm theo nút thật |
| 6 | Tồn kho KiotViet, Sapo | Không có kết nối nào với KiotViet hay Sapo | Dùng Google Sheets và file xuất từ KiotViet, Sapo |
| 7 | Hệ thống đặt lịch | Không có bộ đặt lịch riêng | Google Calendar kết hợp Quy trình chạy theo giờ |
| 8 | Aimie Nguyễn | Không phải bot có sẵn | Nói rõ Aimie là tên mình đặt. Cần Recall.ai, tính phí riêng |
| 9 | Broadcast 2.000 tin Zalo miễn phí | Không có | Lọc khách, soạn tin riêng, duyệt rồi gửi Gmail |
| 10 | Ngân sách token | Có trang "Mức sử dụng". Ngân sách tháng theo thành viên chỉ tính cho tín dụng VNBot, không chặn được tiền khóa API riêng | Xem mức dùng, đặt trần ở nhà cung cấp mô hình |

Nếu sản phẩm có thêm các tính năng này, sửa lời trong `src/episodes/tap-XX.js` rồi chạy `node tools/assets.mjs`.

### Chỗ mô phỏng có rút gọn

- **Tập 3:** hộp "Bot mới" vẽ theo mã nguồn mới nhất (8 hình, không có thẻ "Cổ điển"). Ảnh trong trang trợ giúp là bản cũ hơn, có 5 hình và thẻ "Cổ điển".
- **Tập 2 và 5:** trang Cài đặt thật chiếm cả cửa sổ, có danh mục bên trái. Phim chỉ vẽ phần đang nói tới, đặt trong hộp nhỏ.
- **Tập 4:** mã QR là hình minh họa, quét không ra gì. Hình màn hình quét trên điện thoại là vẽ minh họa, không chép giao diện Zalo thật.
- **Tập 7:** bấm "Thêm điều kiện kích hoạt" rồi hiện luôn lịch hằng ngày, bỏ qua bước chọn trong danh sách.
- Tên khách, giá, số đơn và doanh thu là dữ liệu mẫu. Các cảnh ứng dụng có nhãn "Mô phỏng · dữ liệu mẫu".
- Màn hình vẽ lại từ mã nguồn, không phải quay màn hình ứng dụng thật. Nên có một người dùng VNBot xem lại cả 10 tập trước khi đăng.

### Chỗ trang web nên sửa

Trang giới thiệu có hình bot tự trả lời khách trên Telegram. Trong mã nguồn, người lạ nhắn tới thì bot mặc định không trả lời. Nên sửa hình hoặc ghi thêm điều kiện, tránh khách hiểu nhầm.

Đọc trang thật ngày 25/12/2026, có thêm ba chỗ chưa khớp nhau:

- **Zalo:** trang chủ nói nối "qua plugin", trang trợ giúp nói "chưa có tích hợp chính thức" và hướng dẫn nhắn bot rồi quét QR. Nên thống nhất một cách nói và ghi rủi ro khóa tài khoản ngay ở trang chủ.
- **Cuộc họp:** trang trợ giúp ghi nút "Tham gia bằng liên kết", ứng dụng ghi "Tham gia cuộc họp".
- **Ảnh hộp "Bot mới"** trong trang trợ giúp là bản cũ, nên chụp lại.

## Nguồn đối chiếu

- Mã nguồn VNBot, bản ngày 24/12/2026, gồm các nhãn tiếng Việt trong giao diện.
- Trang đang chạy `vnbot.run` (ghi phiên bản 0.7.0), đọc ngày 25/12/2026: trang chủ, `/help/`, `/help/cuoc-hop/`, `/bang-gia/`, `/doanh-nghiep/`, `/kho-bot/`, `/plugins/`. Đã so chữ và ảnh chụp trong trang trợ giúp với phim.
- Khi ảnh trên trang và mã nguồn khác nhau, phim theo mã nguồn.
- **Chưa kiểm tra:** chưa cài và bấm thử ứng dụng thật, và chưa thử nối một tài khoản Zalo thật.

## Sửa nội dung

| Muốn sửa | File |
|---|---|
| Lời đọc, hình, mốc giờ một tập | `src/episodes/tap-XX.js` |
| Kiểu app, thẻ duyệt, điện thoại | `src/ui.js` |
| Nhạc và hiệu ứng | `src/audio.js` |
| Trang Studio | `src/hub.html` |

Sửa xong chạy `node tools/assets.mjs` để dựng lại các trang, phụ đề, ảnh bìa và kịch bản. Sau đó chạy `node tests/check.mjs` để kiểm tra. Mọi dòng phải là `PASS`.

Phông Be Vietnam Pro dùng theo giấy phép OFL (`src/assets/OFL.txt`). Nhạc và hiệu ứng tạo bằng mã, không lấy mẫu có bản quyền.

## Toàn bộ lời đọc

<!-- LOI-DOC -->
### Tập 01: Đội trực AI cho shop của bạn

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Mười một giờ đêm, khách nhắn hỏi giá. Cả shop ngủ hết rồi. |
| 5.0 | Sáng mở máy trả lời thì người ta mua chỗ khác mất tiêu. |
| 9.3 | Đây là VNBot: đội bot AI trực tin nhắn, làm việc bằng tiếng Việt. |
| 14.9 | Khách nhắn tới, bé Sen tự mở bảng giá, tra luôn phí ship. |
| 19.4 | Rồi soạn sẵn câu trả lời, đúng giá, đúng chính sách của mình. |
| 24.1 | Anh chị liếc qua, bấm Gửi. Khách nhận được liền. |
| 28.2 | Bảy giờ sáng, bé Chưng gom doanh thu, đơn mới, báo cáo gọn lỏn. |
| 33.2 | Có sẵn hai mươi hai mẫu bot tiếng Việt, khỏi mò từ đầu. |
| 37.5 | Cài trên máy thì bot làm khi máy mở. Muốn trực xuyên đêm, đặt VNBot lên máy chủ riêng. |
| 44.1 | Tải miễn phí tại vnbot.run, giao việc đầu tiên ngay tối nay nghen anh chị. |

### Tập 02: Mỗi phòng ban một Không gian riêng

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Kế toán đọc nhầm chat của sale. Chi nhánh này thấy số của chi nhánh kia. |
| 5.8 | Dữ liệu dồn một chỗ, sớm muộn gì cũng có chuyện. |
| 9.7 | Trong VNBot, mỗi phòng ban có một Không gian riêng. |
| 13.9 | Bấm dấu cộng trên thanh bên, chọn Không gian riêng mới. |
| 17.9 | Đặt tên Bán hàng, bấm Tạo không gian. Vậy là xong. |
| 22.1 | Bot, trò chuyện, trí nhớ, kết nối ứng dụng: nhà nào ở nhà nấy. |
| 26.9 | Thêm nhân viên thì vô mục Thành viên, sao chép link mời rồi gửi qua. |
| 31.9 | Link dùng một lần, hết hạn sau bảy ngày. Họ chỉ thấy đúng Không gian đó. |
| 37.2 | Nhớ bật Điều khiển từ xa trước khi mời, vì dữ liệu nằm trên máy mình. |
| 42.5 | Dọn nhà cho gọn, rồi mới tuyển bot. Vô vnbot.run làm thử liền nghen anh chị. |

### Tập 03: Dạy bot thuộc bảng giá như nhân viên ruột

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Kèm một bạn sale cả tháng mới thuộc bảng giá. Vừa thuộc xong thì nghỉ. |
| 5.5 | Dạy bot thì dạy một lần. Nó nhớ, rồi ở lại với mình. |
| 10.0 | Bấm dấu cộng, chọn Bot mới, đặt tên là Sen, bấm Tạo. |
| 14.5 | Thả bảng giá, chính sách đổi trả, câu hỏi hay gặp vô khung chat. |
| 19.1 | Dặn thêm: cái gì không có trong file thì nói để em hỏi lại, đừng đoán. |
| 24.4 | Bot ghi vô Trí nhớ. Sai chỗ nào, mình mở ra sửa chỗ đó. |
| 29.4 | Giờ thử liền: bốn hộp trà sen, giao qua Campuchia, hết bao nhiêu? |
| 33.9 | Biết thì trả lời, chưa chắc thì hỏi lại sếp. Vậy mới là nhân viên ruột. |
| 39.3 | Bắt đầu với ba file thôi: bảng giá, chính sách, câu hỏi hay gặp. Vô vnbot.run nghen anh chị. |

### Tập 04: Đưa Zalo vào VNBot: làm đúng, hiểu đúng

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Khách Việt nhắn Zalo suốt ngày, mà bạn sale thì chỉ có hai tay. |
| 5.5 | Đưa Zalo vô VNBot được không? Được, nhưng phải hiểu cho đúng. |
| 10.6 | Nhắn bot một câu: kết nối Zalo cá nhân qua cầu nối zca. |
| 15.6 | Bot gửi mã QR. Mở Zalo trên điện thoại ra, quét một cái để đăng nhập. |
| 21.4 | Khách nhắn tới, bot mở file tồn kho, soạn nháp. Mình bấm Gửi là khách nhận. |
| 27.1 | Nói thẳng nghen: cầu nối này của cộng đồng, còn thử nghiệm, chưa phải kết nối Zalo OA. |
| 33.3 | Xài tài khoản Zalo phụ, đừng lấy số đang bán hàng, kẻo bị khóa. |
| 38.2 | Muốn chắc hơn thì có Telegram, Slack, WhatsApp trong mục Nhắn tin. |
| 43.1 | Kẹt chỗ nào, vô nhóm Zalo cộng đồng VNBot hỏi, có người chỉ liền. |

### Tập 05: Sếp duyệt một chạm, kẹt thì tiếp quản

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Sợ nhất là bot hứa bậy với khách: giảm năm chục phần trăm cho vui. |
| 5.5 | Nên trong VNBot, bot làm, còn sếp chốt. |
| 9.2 | Vô Cài đặt, mục Phê duyệt, để chế độ Hỏi. |
| 12.8 | Từ đó, trước khi gửi, chi tiền hay sửa dữ liệu, bot dừng lại xin phép. |
| 18.0 | Đúng thì Cho phép một lần. Sai thì Từ chối. Quen rồi thì cho phép luôn. |
| 23.3 | Đang ngồi cà phê vẫn duyệt được trên điện thoại. |
| 27.0 | Gặp trang bắt đăng nhập, bot báo Cần bạn. Mình bấm Tiếp quản, xong thì trả lại. |
| 32.6 | Việc chạy nền mà ba mươi phút không ai duyệt thì bot không làm. Vậy mới yên tâm. |
| 38.5 | Giao việc cho bot, giữ quyền chốt cho mình. Vô vnbot.run nghen anh chị. |

### Tập 06: Hỏi hàng, kiểm kho, lên đơn ngay trong chat

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Khách hỏi còn hàng không. Sale chạy đi dò kho, quay lại thì khách lặn mất. |
| 5.8 | Để bot tra kho, báo giá, lên đơn ngay trong khung chat. |
| 10.1 | Khách hỏi ba món một lượt. Bot mở file tồn kho, dò từng dòng. |
| 14.8 | Còn thì báo giá. Hết thì nói hết, rồi gợi ý món gần giống. |
| 19.4 | Khách chốt, bot cộng tiền, soạn sẵn dòng đơn cho Google Sheets. |
| 24.0 | Trước khi ghi, nó hỏi mình một câu. Bấm cho phép là đơn vô sổ. |
| 29.3 | Nói thiệt: VNBot chưa có kết nối sẵn với KiotViet hay Sapo. |
| 34.8 | Mình xuất tồn kho ra Excel, đưa bot đọc là được. |
| 39.0 | Thử với mười mã bán chạy nhất trước đã. Vô vnbot.run nghen anh chị. |

### Tập 07: Đặt lịch, nhắc lịch, không sót khách

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Khách đặt lịch rồi quên. Một ngày hai ghế trống, cuối tháng mất cả chục triệu. |
| 5.8 | Để bot giữ lịch, nhắc khách giùm, mình khỏi phải canh từng người. |
| 10.3 | Nối Google Calendar vô. Khách xin chiều thứ Bảy, bot dò giờ trống. |
| 15.6 | Ba giờ còn chỗ. Bot hỏi: thêm sự kiện lịch? Mình bấm cho phép. |
| 20.6 | Rồi tạo Quy trình: năm giờ chiều mỗi ngày, soạn tin nhắc khách ngày mai. |
| 25.9 | Khách xin dời giờ thì bot tìm chỗ trống khác, hỏi mình xong mới đổi lịch. |
| 31.2 | Nhớ là máy chạy VNBot phải đang mở. Máy tắt thì quy trình không chạy đúng giờ. |
| 37.3 | Bớt một ghế trống mỗi ngày là thấy khác liền. Vô vnbot.run nghen anh chị. |

### Tập 08: Họp xong là có việc, khỏi gõ biên bản

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Họp một tiếng, gõ biên bản thêm một tiếng, mà việc thì không ai nhớ. |
| 5.5 | Cho Aimie Nguyễn đi họp chung. Aimie là tên mình đặt cho bot. |
| 10.6 | Mở Cuộc họp, dán liên kết Google Meet, bấm Tham gia cuộc họp. |
| 15.4 | Xin phép mọi người ghi âm trước, rồi cho Aimie vô phòng. |
| 19.9 | Họp xong là có bản chép lời, ghi rõ ai nói câu nào. |
| 24.4 | Hỏi: mình chốt gì, ai làm, hạn khi nào? Aimie liệt kê từng việc. |
| 29.4 | Duyệt một cái, danh sách việc bay vô Slack của nhóm. |
| 33.5 | Zoom, Microsoft Teams cũng được. Cần nối Recall.ai trước, bên đó tính phí riêng. |
| 39.5 | Họp vậy mới đáng họp. Vô vnbot.run làm thử nghen anh chị. |

### Tập 09: Đánh thức khách cũ đang ngủ trong file Excel

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Khách mới thì tốn tiền quảng cáo. Khách cũ thì nằm im trong file Excel. |
| 5.8 | Sao mình không hỏi thăm người đã từng mua? |
| 9.2 | Đưa bot file khách hàng, biểu nó lọc ai hai tháng rồi chưa quay lại. |
| 14.2 | Một ngàn hai trăm bốn mươi tám khách, lọc còn tám mươi sáu người. |
| 18.9 | Rồi bot viết riêng cho từng người. Chị Lan mê trà sen thì nhắc trà sen. |
| 24.1 | Mình duyệt xong bot gửi qua Gmail. Thứ Hai nào cũng tự lọc lại. |
| 29.4 | Nói thẳng: VNBot không có nút gửi hàng loạt lên Zalo OA. |
| 34.6 | Muốn gửi ở đó thì đem danh sách qua công cụ của Zalo, và chỉ nhắn người đã đồng ý. |
| 41.1 | Khách cũ không khó, chỉ là lâu rồi chưa ai hỏi thăm. Vô vnbot.run nghen anh chị. |

### Tập 10: Phân quyền, ngân sách, bảo mật

| Từ giây | Lời đọc |
|---|---|
| 0.7 | Trước khi giao việc lớn cho bot, sếp nào cũng hỏi ba câu. |
| 5.0 | Ai được vô? Tốn bao nhiêu? Dữ liệu nằm ở đâu? |
| 8.8 | Tập cuối, mình trả lời từng câu một. |
| 11.9 | Câu một: chia vai Chủ sở hữu, Quản trị viên, Thành viên. Ai nghỉ thì gỡ ra. |
| 17.8 | Câu hai: vô Mức sử dụng, coi bot nào tốn bao nhiêu token, bao nhiêu tiền. |
| 23.3 | Rồi đặt giới hạn chi tiêu bên nhà cung cấp mô hình cho chắc. |
| 27.9 | Câu ba: dữ liệu nằm trên máy mình. Phần đang xử lý thì đi qua mô hình AI mình chọn. |
| 34.5 | Mật khẩu cất trong Kho bảo mật. Công cụ nào không ưng thì bấm Chặn. |
| 39.6 | Kiểm soát được thì mới dám giao việc lớn. Vô vnbot.run bắt đầu nghen anh chị. |
<!-- /LOI-DOC -->
