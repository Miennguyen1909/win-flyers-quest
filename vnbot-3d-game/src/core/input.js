// Bàn phím, chuột (giữ để đi về phía con trỏ) và cần điều khiển nổi trên màn hình cảm ứng.
export class Input {
  constructor(el, stick, knob) {
    this.x = 0; this.y = 0; this.keys = new Set(); this.dash = false; this.act = false; this.mouse = null; this.touch = null; this.enabled = true; this.stick = stick; this.knob = knob;
    const map = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' };
    addEventListener('keydown', (e) => { if (map[e.code]) { this.keys.add(map[e.code]); if (this.enabled) e.preventDefault(); } if (e.code === 'Space' && !e.repeat && this.enabled) { this.dash = true; e.preventDefault(); } });
    addEventListener('keyup', (e) => { if (map[e.code]) this.keys.delete(map[e.code]); });
    addEventListener('blur', () => { this.keys.clear(); this.mouse = null; this.endTouch(); });
    let lastTap = 0;
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') { this.mouse = { x: e.clientX, y: e.clientY }; return; }
      if (this.touch) return; const n = performance.now(); if (n - lastTap < 280) this.dash = true; lastTap = n;
      this.touch = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 }; stick.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; stick.classList.add('on'); knob.style.transform = '';
    });
    addEventListener('pointermove', (e) => {
      if (this.mouse && e.pointerType === 'mouse') { this.mouse.x = e.clientX; this.mouse.y = e.clientY; }
      const t = this.touch; if (t && e.pointerId === t.id) { let dx = e.clientX - t.x0, dy = e.clientY - t.y0; const m = Math.hypot(dx, dy), R = 52; if (m > R) { dx *= R / m; dy *= R / m; } t.x = dx / R; t.y = dy / R; knob.style.transform = `translate(${dx}px,${dy}px)`; }
    });
    const up = (e) => { if (e.pointerType === 'mouse') this.mouse = null; if (this.touch && e.pointerId === this.touch.id) this.endTouch(); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up); el.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  endTouch() { this.touch = null; this.stick.classList.remove('on'); }
  /** Trả về hướng đi trên mặt sân. toGround đổi điểm chuột thành hướng so với nhân vật. */
  read(toGround) {
    let x = 0, y = 0; const k = this.keys; if (k.has('l')) x--; if (k.has('r')) x++; if (k.has('u')) y--; if (k.has('d')) y++;
    if (!x && !y && this.touch) { x = this.touch.x; y = this.touch.y; }
    if (!x && !y && this.mouse) { const g = toGround(this.mouse.x, this.mouse.y); if (g) { const m = Math.hypot(g.x, g.z); if (m > 0.35) { const s = Math.min(1, m / 1.6); x = (g.x / m) * s; y = (g.z / m) * s; } } }
    const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } if (m < 0.12) x = y = 0; if (!this.enabled) x = y = 0; this.x = x; this.y = y; const d = this.dash && this.enabled; this.dash = false; return { x, y, dash: d };
  }
}
