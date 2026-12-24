// Cấu hình xuất video (dùng với render.mjs).
export default {
  formats: ['16x9', '9x16'], // 1920×1080 và 1080×1920, luôn 60 khung/giây
  jobs: 4, // số tập xuất song song, máy yếu thì để 1
  crf: 20, // 18 nét hơn và nặng hơn, 24 nhẹ hơn
  preset: 'veryfast', // tốc độ nén của x264
  jpeg: 0.95, // chất lượng khung trung gian
  duck: 0.5, // âm lượng nhạc và hiệu ứng khi có lời thu
};
