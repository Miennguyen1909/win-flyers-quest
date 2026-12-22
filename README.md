# Win's Flyers Quest

Trò chơi ôn thi Cambridge A2 Flyers cho trẻ lớp 5: 5 màn phiêu lưu, luyện nghe Part 1–5, luyện đọc và viết Part 1–7 (Part 7 viết tay, gửi Cô Dương chữa), 10 chủ đề ngữ pháp Flyers, luyện nói Part 1–4 (có ghi âm và nghe lại), ôn 489 từ vựng chính thức theo lịch ngắt quãng, và báo cáo cho phụ huynh.

## Mở game

Sau khi bật GitHub Pages: `https://miennguyen1909.github.io/win-flyers-quest/`

Nên dùng Chrome trên máy tính, hoặc Safari trên iPad.

## Dữ liệu

- Tiến độ, điểm và bản ghi âm chỉ lưu trong trình duyệt của máy đang dùng, không gửi lên GitHub hay máy chủ nào.
- Mỗi máy và mỗi trình duyệt có tiến độ riêng.
- Xóa dữ liệu trình duyệt sẽ làm mất tiến độ.

## Nguồn nội dung

- Từ vựng và chủ đề lấy từ danh sách chính thức của Cambridge (Starters, Movers and Flyers word lists, 2025).
- Dạng bài nghe, nói, đọc và viết theo Cambridge Handbook for Teachers (2024).
- Nghĩa tiếng Việt, câu ví dụ, câu hỏi, tranh và câu mẫu là nội dung tự soạn để luyện tập, không phải đề thi thật.

## Cấu trúc

| File | Nội dung |
|---|---|
| `index.html` | Bản đồ, 5 màn chơi, màn tiến độ |
| `speak.js` | Luyện nói Part 1–4 |
| `words.js` | Ôn từ vựng ngắt quãng và báo cáo phụ huynh |
| `listen.js` | Luyện nghe Part 1–5 |
| `read.js` | Luyện đọc và viết Part 1–7 |
| `grammar.js` | 10 chủ đề ngữ pháp Flyers |
| `voice.js` | Chọn giọng đọc và kiểm tra phát âm |
| `fishing.js` | Trò câu cá: 5 vùng, 30 loài, chợ cá, cửa hàng cần câu |
| `fishing3d.js`, `vendor/three.min.js` | Bản thử câu cá 3D (thêm `?3d` vào địa chỉ), dùng thư viện Three.js (MIT) |
| `mission.js` | Nhiệm vụ hôm nay và chuỗi ngày học |
| `docs/co-duong-project.md` | Cách tạo Project "Cô Dương" trong ứng dụng Claude để chữa bài viết |
| `tests/smoke.js` | Kiểm tra tự động: `node tests/smoke.js` |
| `CLAUDE.md` | Ghi chú bàn giao cho người code tiếp |
