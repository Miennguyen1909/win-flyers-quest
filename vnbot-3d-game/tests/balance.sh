#!/bin/sh
# Cân độ khó: người chơi giỏi, trung bình, ẩu
cd "$(dirname "$0")/.." || exit 1
for a in "0.98 0.2" "0.85 0.45" "0.65 0.8"; do echo "== đúng/trễ: $a"; node tests/play.mjs $a 1 | grep -E 'ngay|kết thúc' | cut -c1-200; done
