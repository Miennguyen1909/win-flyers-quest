// Sân khấu: renderer, hậu kỳ, đèn, bầu trời, máy quay và tự hạ chất lượng khi máy yếu.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { N8AOPass } from 'n8ao';
import { damp, lerp, clamp, ease } from './util.js';

const C = (h) => new THREE.Color(h);
/** Bảng ánh sáng theo thời điểm trong ngày. */
export const MOODS = {
  dawn: { sun: '#ffcf96', si: 3.3, pos: [-15, 13, 9], top: '#5aa6dc', mid: '#bfe3ee', hor: '#ffdcb0', water: '#2f7f86', hemi: ['#d9efff', '#8f9a6a', 0.75], fog: '#e3e2cf', exp: 1.0, night: 0, cloud: 0.55, bloom: 0.28 },
  noon: { sun: '#fff1d6', si: 3.6, pos: [-9, 19, 9], top: '#3f97dd', mid: '#a5dcf0', hor: '#eef6e6', water: '#2a8a90', hemi: ['#dff3ff', '#94a56d', 0.8], fog: '#d9ece6', exp: 0.98, night: 0, cloud: 0.5, bloom: 0.24 },
  dusk: { sun: '#ff9d5c', si: 3.5, pos: [15, 9, 7], top: '#4a5fa8', mid: '#f0a58c', hor: '#ffc27a', water: '#4a5f86', hemi: ['#ffd9c9', '#8d7a5c', 0.8], fog: '#f0b798', exp: 1.03, night: 0.55, cloud: 0.7, bloom: 0.36 },
  night: { sun: '#a9c2ff', si: 1.9, pos: [-10, 17, 6], top: '#101d49', mid: '#2b4684', hor: '#5877ab', water: '#152f5e', hemi: ['#8fabff', '#5c5a68', 0.95], fog: '#34508a', exp: 1.18, night: 1, cloud: 0.35, bloom: 0.5 },
  storm: { sun: '#c4b2ff', si: 2.1, pos: [-9, 17, 10], top: '#221c40', mid: '#51406f', hor: '#8d5b78', water: '#2b2a55', hemi: ['#c4b5ff', '#66546a', 1.0], fog: '#5d4870', exp: 1.15, night: 0.8, cloud: 1, bloom: 0.46 },
  gold: { sun: '#ffb066', si: 3.9, pos: [13, 8, -12], top: '#3d6cb5', mid: '#ffc08e', hor: '#ffdf97', water: '#5a7391', hemi: ['#ffe4cd', '#a18b62', 1.15], fog: '#ffcf9f', exp: 1.05, night: 0.75, cloud: 0.75, bloom: 0.42 },
};

const SKY = {
  uniforms: { top: { value: C('#5aa6dc') }, mid: { value: C('#bfe3ee') }, hor: { value: C('#ffdcb0') }, sunC: { value: C('#ffcf96') }, sunD: { value: new THREE.Vector3(0, 1, 0) }, t: { value: 0 }, night: { value: 0 }, cloud: { value: 0.5 }, flash: { value: 0 } },
  vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;uniform vec3 top,mid,hor,sunC,sunD;uniform float t,night,cloud,flash;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.12,.75,y));
  float s=max(dot(v,sunD),0.);c+=sunC*(pow(s,8.)*.22+pow(s,90.)*.5)*(1.-night*.45);c+=sunC*smoothstep(.9988,.9993,s)*6.*(1.-night*.6);
  if(v.y>0.01){vec2 p=v.xz/(v.y+.18);float k=fb(p*1.15+vec2(t*.012,0.));float m=smoothstep(.62-cloud*.24,.86,k)*smoothstep(.01,.16,v.y);vec3 cc=mix(mid*1.05,vec3(1.),.45)*(1.-night*.55)+sunC*pow(s,3.)*.35;c=mix(c,cc,m*.85);
  vec2 g=floor(p*62.);float st=step(.9925,h(g))*step(length(fract(p*62.)-.5),.32);c+=st*night*(1.-m)*(.6+.4*sin(t*2.+h(g+3.)*40.))*1.4;}
  c+=flash*vec3(.8,.75,1.);gl_FragColor=vec4(c,1.);}`,
};
// Chỉnh màu cuối: tối nhẹ bốn góc, tăng sắc, lệch màu khi rung mạnh.
const GRADE = {
  uniforms: { tDiffuse: { value: null }, sat: { value: 1.1 }, vig: { value: 0.26 }, ab: { value: 0 }, red: { value: 0 }, asp: { value: 1 } },
  vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform float sat,vig,ab,red;void main(){vec2 q=u-.5;vec4 c=texture2D(tDiffuse,u);if(ab>.0005){c.r=texture2D(tDiffuse,u+q*ab).r;c.b=texture2D(tDiffuse,u-q*ab).b;}
  float l=dot(c.rgb,vec3(.299,.587,.114));c.rgb=mix(vec3(l),c.rgb,sat);float v=smoothstep(.32,.86,length(q));c.rgb*=1.-v*vig;c.rgb=mix(c.rgb,vec3(.78,.12,.1),v*red*.6);gl_FragColor=c;}`,
};

export class Stage {
  constructor(canvas, forced) {
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }));
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog('#e3e2cf', 42, 215);
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.4, 420);
    this.mobile = matchMedia('(pointer:coarse)').matches || Math.min(innerWidth, innerHeight) < 520;
    this.forced = forced != null; this.q = this.forced ? forced : this.mobile ? 1 : 2;
    this.lights(); this.sky(); this.compose(); this.setMood('dawn', 0);
    this.look = new THREE.Vector3(0, 1, 0); this.eye = new THREE.Vector3(0, 12, 22); this.shake = 0; this.follow = new THREE.Vector3(); this.zoom = 1; this.zoomTo = 1; this.orbit = 0; this.shot = null; this.t = 0; this.ft = 16; this.slowT = 0; this.fastT = 0; this.punch = 0; this.redTo = 0;
    this.resize(); addEventListener('resize', () => this.resize());
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; this.onLost && this.onLost(); });
  }
  lights() {
    const s = (this.sun = new THREE.DirectionalLight('#fff', 3)); s.castShadow = true; const c = s.shadow.camera; c.left = -17; c.right = 17; c.top = 17; c.bottom = -17; c.near = 2; c.far = 60; s.shadow.bias = -0.0004; s.shadow.normalBias = 0.035; s.shadow.radius = 5; s.shadow.mapSize.setScalar(this.q === 2 ? 2048 : 1024);
    this.hemi = new THREE.HemisphereLight('#fff', '#888', 0.8); this.rim = new THREE.DirectionalLight('#ffe7c4', 0.5); this.rim.position.set(6, 8, -16); this.scene.add(s, s.target, this.hemi, this.rim);
    this.bolt = new THREE.PointLight('#cdbcff', 0, 60, 1.2); this.bolt.position.set(0, 12, -8); this.scene.add(this.bolt);
  }
  sky() {
    this.skyM = new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.clone(SKY.uniforms), vertexShader: SKY.vertexShader, fragmentShader: SKY.fragmentShader, side: THREE.BackSide, depthWrite: false, fog: false });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(300, 40, 24), this.skyM); this.dome.frustumCulled = false; this.scene.add(this.dome);
    this.pm = new THREE.PMREMGenerator(this.renderer); this.envS = new THREE.Scene(); this.envS.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), this.skyM));
    const g = new THREE.Mesh(new THREE.CircleGeometry(49, 24), (this.envG = new THREE.MeshBasicMaterial({ color: '#7f8a5e' }))); g.rotation.x = -Math.PI / 2; g.position.y = -1; this.envS.add(g);
  }
  bakeEnv() { const o = this.env; this.env = this.pm.fromScene(this.envS, 0.03, 0.1, 100); this.scene.environment = this.env.texture; if (o) o.dispose(); }
  compose() {
    const r = this.renderer, q = this.q; if (this.composer) { this.composer.passes.forEach((p) => p.dispose && p.dispose()); this.composer.dispose(); }
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q === 0 ? 4 : 0 }); const c = (this.composer = new EffectComposer(r, rt)); this.ao = null;
    if (q > 0) { const a = (this.ao = new N8AOPass(this.scene, this.camera, 4, 4)); Object.assign(a.configuration, { aoRadius: 1.5, distanceFalloff: 0.9, intensity: 2.7, gammaCorrection: false, halfRes: q < 2, depthAwareUpsampling: true }); a.configuration.color = C('#1a1130'); a.setQualityMode(q === 2 ? 'Medium' : 'Performance'); c.addPass(a); } else c.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.6, 0.98); c.addPass(this.bloom); c.addPass(new OutputPass()); this.grade = new ShaderPass(GRADE); c.addPass(this.grade); if (q > 0) c.addPass(new SMAAPass(4, 4));
  }
  setQuality(q) { q = clamp(q, 0, 2); if (q === this.q) return; this.q = q; this.sun.shadow.mapSize.setScalar(q === 2 ? 2048 : 1024); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } this.compose(); this.resize(); this.onQuality && this.onQuality(q); }
  resize() {
    const w = innerWidth, h = innerHeight; this.w = w; this.h = h; const cap = [1, 1.4, 1.75][this.q], px = Math.min(devicePixelRatio || 1, cap); this.renderer.setPixelRatio(px); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(px); this.composer.setSize(w, h);
    this.camera.aspect = w / h; this.portrait = w / h < 0.85; this.camera.fov = this.portrait ? 46 : w / h < 1.4 ? 41 : 36; this.camera.updateProjectionMatrix(); this.onResize && this.onResize(w * px, h * px);
  }
  setMood(name, sec = 2.5) {
    const m = MOODS[name]; this.moodName = name; const P = (o) => ({ sun: C(o.sun), si: o.si, pos: new THREE.Vector3(...o.pos), top: C(o.top), mid: C(o.mid), hor: C(o.hor), water: C(o.water), h0: C(o.hemi[0]), h1: C(o.hemi[1]), hi: o.hemi[2], fog: C(o.fog), exp: o.exp, night: o.night, cloud: o.cloud, bloom: o.bloom });
    const to = P(m); if (!this.cur) this.cur = P(m); const from = {}; for (const k in this.cur) from[k] = this.cur[k].clone ? this.cur[k].clone() : this.cur[k]; this.blend = { from, to, t: 0, d: sec, baked: 0 }; if (!sec) { this.applyMood(1); this.blend = null; this.bakeEnv(); }
  }
  applyMood(k) {
    const { from: a, to: b } = this.blend, c = this.cur; for (const i in c) { if (c[i].isColor) c[i].lerpColors(a[i], b[i], k); else if (c[i].isVector3) c[i].lerpVectors(a[i], b[i], k); else c[i] = lerp(a[i], b[i], k); }
    const u = this.skyM.uniforms; u.top.value.copy(c.top); u.mid.value.copy(c.mid); u.hor.value.copy(c.hor); u.sunC.value.copy(c.sun); u.sunD.value.copy(c.pos).normalize(); u.night.value = c.night; u.cloud.value = c.cloud;
    this.sun.color.copy(c.sun); this.sun.intensity = c.si; this.hemi.color.copy(c.h0); this.hemi.groundColor.copy(c.h1); this.hemi.intensity = c.hi; this.scene.fog.color.copy(c.fog); this.renderer.toneMappingExposure = c.exp; this.bloom.strength = c.bloom; this.envG.color.copy(c.h1).multiplyScalar(0.8); this.scene.environmentIntensity = 0.62;
  }
  /** Cảnh điện ảnh: bay từ góc hiện tại đến (eye, look) trong d giây. */
  fly(eye, look, d = 2, fov) { this.shot = { e0: this.eye.clone(), l0: this.look.clone(), e1: new THREE.Vector3(...eye), l1: new THREE.Vector3(...look), t: 0, d, drift: 0 }; void fov; }
  release() { this.shot = null; }
  flash(v = 1) { this.fl = v; }
  update(dt, target, vel) {
    this.t += dt; const u = this.skyM.uniforms; u.t.value = this.t;
    if (this.blend) { const b = this.blend; b.t += dt; const k = clamp(b.t / b.d); this.applyMood(ease.io(k)); if (k > (b.baked + 1) / 4) { b.baked++; this.bakeEnv(); } if (k >= 1) { this.blend = null; this.bakeEnv(); } }
    this.fl = Math.max(0, (this.fl || 0) - dt * 2.6); u.flash.value = this.fl * 0.5; this.bolt.intensity = this.fl * 260;
    const p = this.sun.position; p.copy(this.cur.pos).multiplyScalar(1.4); this.zoom = damp(this.zoom, this.zoomTo, 2.4, dt); this.punch = damp(this.punch, 0, 5, dt);
    if (this.shot) { const s = this.shot; s.t += dt; const k = ease.io(s.t / s.d), a = s.t * 0.06; this.eye.lerpVectors(s.e0, s.e1, k); this.look.lerpVectors(s.l0, s.l1, k); if (s.t > s.d * 0.6) { const w = (s.t - s.d * 0.6) * 0.045, x = this.eye.x - this.look.x, z = this.eye.z - this.look.z; void a; const c = Math.cos(w), n = Math.sin(w); this.eye.x = this.look.x + x * c - z * n; this.eye.z = this.look.z + x * n + z * c; } }
    else if (target) {
      const v = vel || { x: 0, z: 0 }; this.follow.x = damp(this.follow.x, target.x + v.x * 0.28, 4.5, dt); this.follow.z = damp(this.follow.z, target.z + v.z * 0.22, 4.5, dt); this.follow.y = 0.6;
      const P = this.portrait, D = (P ? 20.5 : 19.2) * this.zoom, el = (P ? 0.92 : 0.74) - (this.low || 0), sway = Math.sin(this.t * 0.17) * 0.05 + this.orbit, H = this.hub, fx = this.follow.x * (H ? 1 : P ? 0.92 : 0.24), fz = this.follow.z * (H ? 1 : P ? 0.85 : 0.4) + (P ? 0.4 : 0.2);
      const E = new THREE.Vector3(fx + Math.sin(sway) * D * Math.cos(el), Math.sin(el) * D, fz + Math.cos(sway) * D * Math.cos(el)); const k = 1 - Math.exp(-5.5 * dt); this.eye.lerp(E, k); this.look.lerp(new THREE.Vector3(fx, 0.5 + (this.low || 0) * 8, fz), k);
    }
    this.shake = damp(this.shake, 0, 5, dt); const sh = this.shake, T = this.t * 34; this.camera.position.copy(this.eye); this.camera.position.x += Math.sin(T) * sh * 0.32; this.camera.position.y += Math.sin(T * 1.31 + 2) * sh * 0.3; this.camera.lookAt(this.look); this.camera.rotateZ(Math.sin(T * 0.8) * sh * 0.012); const f = this.camera.fov, nf = (this.portrait ? 46 : this.camera.aspect < 1.4 ? 41 : 36) * (1 - this.punch * 0.12); if (Math.abs(nf - f) > 0.01) { this.camera.fov = nf; this.camera.updateProjectionMatrix(); }
    this.dome.position.set(this.camera.position.x, 0, this.camera.position.z); const g = this.grade.uniforms; g.ab.value = Math.min(0.012, sh * 0.006); g.red.value = damp(g.red.value, this.redTo, 4, dt);
  }
  render(realMs) {
    if (this.lost) return; this.composer.render();
    if (!this.forced && realMs) { realMs = Math.min(250, realMs); this.ft = lerp(this.ft, realMs, 0.05); if (this.ft > 23) { this.slowT += realMs; this.fastT = 0; } else this.slowT = Math.max(0, this.slowT - realMs * 2); if (this.slowT > 2200 && this.q > 0) { this.slowT = 0; this.ft = 16; this.setQuality(this.q - 1); } else if (this.slowT > 2600 && this.q === 0 && this.renderer.getPixelRatio() > 0.72) { this.slowT = 0; this.ft = 16; const p = this.renderer.getPixelRatio() * 0.85; this.renderer.setPixelRatio(p); this.renderer.setSize(this.w, this.h, false); this.composer.setPixelRatio(p); } }
  }
  project(v, out) { const p = _v.copy(v).project(this.camera); out.x = (p.x * 0.5 + 0.5) * this.w; out.y = (-p.y * 0.5 + 0.5) * this.h; out.behind = p.z > 1; return out; }
  /** Điểm trên mặt sân dưới con trỏ. */
  ground(x, y) { _r.setFromCamera({ x: (x / this.w) * 2 - 1, y: -(y / this.h) * 2 + 1 }, this.camera); return _r.ray.intersectPlane(_p, _g); }
}
const _v = new THREE.Vector3(), _r = new THREE.Raycaster(), _p = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), _g = new THREE.Vector3();
