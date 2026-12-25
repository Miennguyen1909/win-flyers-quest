import { Stage } from './core/stage.js';
import { World } from './world/world.js';
import { FX } from './world/fx.js';
import { Sound } from './core/audio.js';
import { Input } from './core/input.js';
import { HUD, $ } from './ui/hud.js';
import { Game } from './game/game.js';

async function boot() {
  const q = new URLSearchParams(location.search), test = q.has('test'), lv = q.get('q');
  try { await Promise.race([Promise.all([400, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px "Be Vietnam Pro"`, 'Tiệm Trà Sen ấẫữợ'))), new Promise((r) => setTimeout(r, 2500))]); } catch { /* dùng phông hệ thống */ }
  let stage; try { stage = new Stage($('gl'), lv == null ? null : +lv); } catch (e) { $('boot').querySelector('p').textContent = 'Trình duyệt này chưa bật đồ hoạ 3D (WebGL). Mở bằng Chrome, Edge hoặc Safari mới nhé.'; console.warn(e); return; }
  const sound = new Sound(), input = new Input($('gl'), $('stick'), $('knob')), fx = new FX(stage.scene, sound), world = new World(stage), hud = new HUD($('ui')), game = new Game(stage, world, fx, hud, input, sound);
  stage.onResize = (w, h) => { fx.m.uniforms.h.value = h * 1.25; }; stage.resize(); stage.onLost = () => hud.say('Đồ hoạ bị ngắt. Tải lại trang giúp em nhé!', 'non', 'Chief', false);
  game.title(); window.__game = game; stage.renderer.compile(stage.scene, stage.camera); const loop = { last: 0 };
  const frame = (t) => { requestAnimationFrame(frame); const ms = loop.last ? t - loop.last : 16; loop.last = t; game.step(Math.min(0.05, ms / 1000)); stage.render(ms); };
  document.addEventListener('visibilitychange', () => { sound.suspend(document.hidden || game.paused); if (document.hidden && game.mode === 'play') game.pause(true); loop.last = 0; });
  if (test) { game.sim = async (s, dt = 1 / 30) => { for (let i = 0; i < s / dt; i++) { game.step(dt); for (let k = 0; k < 8; k++) await null; } }; game.sim(0.1).then(() => { stage.render(0); window.__ready = true; }); } else requestAnimationFrame(frame);
  $('boot').classList.add('off'); setTimeout(() => $('boot').remove(), 900);
}
boot();
