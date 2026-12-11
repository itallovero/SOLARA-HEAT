// Sky dome, sun/moon lighting, day-night cycle, weather, rain, fog & env map.
import * as THREE from 'three';
import { U } from './Materials.js';
import { clamp, lerp, smooth } from '../core/util.js';

const SKY_VS = /* glsl */`
varying vec3 vDir;
void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`;
const SKY_FS = /* glsl */`
uniform vec3 uSunDir; uniform vec3 uMoonDir; uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uGround;
uniform vec3 uSunCol; uniform float uNightK; uniform float uCloud; uniform float uTime; uniform float uFlash; uniform float uEnv;
varying vec3 vDir;
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<5;i++){ s+=a*vn(p); p*=2.07; a*=0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float e = d.y;
  vec3 col = mix(uHorizon, uTop, pow(clamp(e,0.0,1.0), 0.55));
  col = mix(col, uGround, smoothstep(0.0, -0.12, e));
  // sun
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(sd, 900.0) * 30.0 + pow(sd, 18.0) * 0.45 + pow(sd, 3.0) * 0.12) * (1.0 - uCloud * 0.7);
  // moon
  float md = max(dot(d, uMoonDir), 0.0);
  col += vec3(0.85,0.9,1.0) * (smoothstep(0.9993, 0.9996, md) * 1.6 + pow(md, 60.0) * 0.15) * uNightK;
  // stars (3D hashed cells -> round dots)
  if(e > 0.02 && uEnv < 0.5){
    vec3 sp = d * 420.0;
    vec3 c = floor(sp);
    float r = fract(sin(dot(c, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    if(r > 0.9975){
      float s = smoothstep(0.42, 0.0, length(fract(sp) - 0.5));
      float tw = 0.65 + 0.35 * sin(uTime * 2.0 + r * 900.0);
      col += vec3(s * tw * (0.6 + 2.0 * (r - 0.9975) / 0.0025)) * uNightK * uNightK * smoothstep(0.02, 0.3, e) * (1.0 - uCloud);
    }
  }
  // clouds (planar projection)
  if(e > 0.01){
    vec2 uv = d.xz / (e + 0.12) * 1.4 + vec2(uTime * 0.004, uTime * 0.0015);
    float n = uEnv > 0.5 ? vn(uv * 0.9) * 0.6 + 0.25 : fbm(uv);
    float cover = mix(0.62, 0.28, uCloud);
    float c = smoothstep(cover, cover + 0.25, n) * smoothstep(0.03, 0.22, e);
    vec3 cloudLit = mix(uHorizon * 1.1 + uSunCol * 0.25, vec3(0.95), 0.4) * (1.0 - 0.55 * uCloud);
    cloudLit = mix(cloudLit, vec3(0.05,0.06,0.1), uNightK * 0.85);
    cloudLit += uSunCol * pow(sd, 6.0) * 0.6 * (1.0 - uNightK);
    col = mix(col, cloudLit, c * 0.92);
  }
  col += vec3(0.7,0.75,1.0) * uFlash;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// Key colours for times of day: [hour, top, horizon, sunCol, sunI, hemiSky, hemiGround, hemiI, fog]
const KEYS = [
  [0, '#030614', '#0b1430', '#6f86c8', 0.0, '#2a3a6a', '#0b0b14', 0.2, '#0a1124'],
  [5, '#0a1030', '#2a2a55', '#ff9a5a', 0.0, '#3a4a7a', '#151520', 0.24, '#1c2142'],
  [6.3, '#3b5ba5', '#ff9e6b', '#ffb070', 1.2, '#8aa0d0', '#5a4a40', 0.6, '#e8a088'],
  [8, '#3f7fd6', '#a9d4f5', '#fff0d8', 2.3, '#bcd8ff', '#6b6048', 0.85, '#bcd3ea'],
  [12, '#2c6fd4', '#a6d2f7', '#fffaf0', 2.6, '#c8e0ff', '#70664e', 0.95, '#bfd7ee'],
  [16, '#3576cf', '#b5d6f2', '#fff0d0', 2.4, '#c0d8f8', '#6e624a', 0.9, '#c4d6e8'],
  [18, '#4a5fa8', '#ff8a5c', '#ff8a48', 1.6, '#c09cb8', '#5b4434', 0.7, '#f0a080'],
  [19.2, '#1d2050', '#c0507a', '#ff5a3a', 0.25, '#6a5a90', '#2a2030', 0.5, '#7a4a6a'],
  [20.5, '#060a22', '#1b1d48', '#7f8fd0', 0.0, '#2e3c70', '#0c0c16', 0.22, '#141838'],
  [24, '#030614', '#0b1430', '#6f86c8', 0.0, '#2a3a6a', '#0b0b14', 0.2, '#0a1124'],
];
const tmpA = new THREE.Color(), tmpB = new THREE.Color();
function sampleKeys(h) {
  let i = 0;
  while (i < KEYS.length - 2 && KEYS[i + 1][0] <= h) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = smooth(clamp((h - a[0]) / (b[0] - a[0]), 0, 1));
  const c = (k) => tmpA.set(a[k]).lerp(tmpB.set(b[k]), t).clone();
  return { top: c(1), horizon: c(2), sun: c(3), sunI: lerp(a[4], b[4], t), hemiSky: c(5), hemiGround: c(6), hemiI: lerp(a[7], b[7], t), fog: c(8) };
}

export const WEATHERS = ['clear', 'clear', 'cloudy', 'clear', 'rain', 'cloudy', 'storm', 'fog'];
const WPARAM = {
  clear: { cloud: 0.05, rain: 0, fog: 0, dark: 0 },
  cloudy: { cloud: 0.6, rain: 0, fog: 0.15, dark: 0.25 },
  rain: { cloud: 0.85, rain: 0.7, fog: 0.4, dark: 0.45 },
  storm: { cloud: 1.0, rain: 1.0, fog: 0.5, dark: 0.6 },
  fog: { cloud: 0.5, rain: 0, fog: 1.0, dark: 0.3 },
};

export class Environment {
  constructor(renderer, scene, camera) {
    this.renderer = renderer; this.scene = scene; this.camera = camera;
    this.hour = 17.2;          // game starts late afternoon -> sunset soon
    this.daySpeed = 1 / 60;    // game hours per real second (24 min day)
    this.weather = 'clear';
    this.nextWeatherIn = 240;
    this.cur = { cloud: 0.05, rain: 0, fog: 0, dark: 0 };
    this.wet = 0;
    this.flash = 0; this.nextFlash = 5;
    this.onThunder = null;

    this.skyUniforms = {
      uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uMoonDir: { value: new THREE.Vector3(0, 1, 0) },
      uTop: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uGround: { value: new THREE.Color('#2a2a2a') },
      uSunCol: { value: new THREE.Color() }, uNightK: { value: 0 }, uCloud: { value: 0 }, uTime: U.uTime, uFlash: { value: 0 }, uEnv: { value: 0 },
    };
    const skyMat = new THREE.ShaderMaterial({ vertexShader: SKY_VS, fragmentShader: SKY_FS, uniforms: this.skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 32, 16), skyMat);
    this.sky.renderOrder = -10; this.sky.frustumCulled = false;
    scene.add(this.sky);

    // env-map sky scene
    this.envScene = new THREE.Scene();
    const envMat = skyMat.clone(); envMat.uniforms = { ...this.skyUniforms, uEnv: { value: 1 } };
    this.envSky = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), envMat);
    this.envScene.add(this.envSky);
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envTimer = 0;

    this.sun = new THREE.DirectionalLight(0xffffff, 2.5);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -70; sc.right = 70; sc.top = 70; sc.bottom = -70; sc.near = 1; sc.far = 500;
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.04;
    scene.add(this.sun); scene.add(this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xbcd8ff, 0x6b6048, 0.8);
    scene.add(this.hemi);
    scene.fog = new THREE.Fog(0xbfd7ee, 120, 1100);

    this.buildRain();
    this.update(0, new THREE.Vector3());
    this.updateEnvMap();
  }

  setShadowQuality(q) {
    const size = q === 0 ? 0 : q === 1 ? 1024 : q === 2 ? 2048 : 4096;
    this.sun.castShadow = size > 0;
    if (size) {
      this.sun.shadow.mapSize.set(size, size);
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    }
  }

  buildRain() {
    const COUNT = 9000;
    const pos = new Float32Array(COUNT * 2 * 3), end = new Float32Array(COUNT * 2);
    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * 70, y = Math.random() * 40, z = (Math.random() - 0.5) * 70;
      for (let k = 0; k < 2; k++) { pos.set([x, y, z], (i * 2 + k) * 3); end[i * 2 + k] = k; }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    this.rainU = { uTime: U.uTime, uCam: { value: new THREE.Vector3() }, uAmt: { value: 0 }, uWind: { value: new THREE.Vector2(2, 1) }, uCol: { value: new THREE.Color(0.7, 0.75, 0.85) } };
    const m = new THREE.ShaderMaterial({
      uniforms: this.rainU, transparent: true, depthWrite: false,
      vertexShader: `attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; uniform float uAmt; varying float vA;
        void main(){
          vec3 p = position;
          float sp = 28.0;
          p.y = mod(p.y - uTime * sp, 40.0);
          p.x += uWind.x * (40.0 - p.y) * 0.05; p.z += uWind.y * (40.0 - p.y) * 0.05;
          vec3 w = vec3(uCam.x + mod(p.x - uCam.x + 35.0, 70.0) - 35.0, uCam.y - 14.0 + p.y, uCam.z + mod(p.z - uCam.z + 35.0, 70.0) - 35.0);
          w += aEnd * vec3(uWind.x, sp, uWind.y) * 0.035;
          float keep = step(fract(position.x * 13.37 + position.z * 7.1), uAmt);
          vA = keep * (0.25 + 0.35 * aEnd);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }`,
      fragmentShader: `uniform vec3 uCol; varying float vA; void main(){ if(vA < 0.01) discard; gl_FragColor = vec4(uCol, vA); }`,
    });
    this.rain = new THREE.LineSegments(g, m);
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.scene.add(this.rain);
  }

  setWeather(w) { if (WPARAM[w]) { this.weather = w; this.nextWeatherIn = 300 + Math.random() * 400; } }

  get night() { return U.uNight.value; }
  get isNight() { return U.uNight.value > 0.5; }
  timeString() {
    const h = Math.floor(this.hour), m = Math.floor((this.hour - h) * 60);
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  update(dt, focus) {
    this.hour = (this.hour + dt * this.daySpeed) % 24;
    this.nextWeatherIn -= dt;
    if (this.nextWeatherIn < 0) this.setWeather(WEATHERS[Math.floor(Math.random() * WEATHERS.length)]);
    const tgt = WPARAM[this.weather];
    const k = 1 - Math.exp(-dt * 0.15);
    for (const key in this.cur) this.cur[key] += (tgt[key] - this.cur[key]) * k;
    this.wet = clamp(this.wet + (this.cur.rain > 0.2 ? dt * 0.03 : -dt * 0.008), 0, 1);
    U.uWet.value = this.wet;

    // sun position
    const a = ((this.hour - 6) / 12) * Math.PI;
    const sunDir = new THREE.Vector3(Math.cos(a) * 0.85, Math.sin(a), 0.35 - Math.cos(a) * 0.1).normalize();
    // keep a low sunset/sunrise angle nicer
    const moonDir = sunDir.clone().multiplyScalar(-1); moonDir.y = Math.abs(moonDir.y) * 0.8 + 0.2; moonDir.normalize();
    const s = sampleKeys(this.hour);
    const dark = this.cur.dark;
    const nightK = smooth(clamp((-sunDir.y + 0.08) / 0.25, 0, 1));
    U.uNight.value = clamp(nightK + dark * 0.35, 0, 1);

    const su = this.skyUniforms;
    su.uSunDir.value.copy(sunDir); su.uMoonDir.value.copy(moonDir);
    const grey = new THREE.Color(0.45, 0.48, 0.52).multiplyScalar(1 - nightK * 0.85);
    su.uTop.value.copy(s.top).lerp(grey, dark * 0.8);
    su.uHorizon.value.copy(s.horizon).lerp(grey.clone().multiplyScalar(1.15), dark * 0.8);
    su.uSunCol.value.copy(s.sun);
    su.uNightK.value = nightK; su.uCloud.value = this.cur.cloud;
    su.uGround.value.copy(s.fog).multiplyScalar(0.5);

    // lightning
    this.flash = Math.max(0, this.flash - dt * 4);
    if (this.weather === 'storm') {
      this.nextFlash -= dt;
      if (this.nextFlash < 0) {
        this.flash = 1; this.nextFlash = 4 + Math.random() * 12;
        if (this.onThunder) setTimeout(() => this.onThunder(), 300 + Math.random() * 1500);
      }
    }
    su.uFlash.value = this.flash * 0.6;

    // lights
    const useMoon = sunDir.y < 0.02;
    const ldir = useMoon ? moonDir : sunDir;
    const sunI = useMoon ? 0.28 * nightK : s.sunI * (1 - dark * 0.75);
    this.sun.intensity = sunI + this.flash * 2;
    this.sun.color.copy(useMoon ? new THREE.Color('#9fb2ff') : s.sun);
    this.hemi.color.copy(s.hemiSky).lerp(grey, dark * 0.5);
    this.hemi.groundColor.copy(s.hemiGround);
    this.hemi.intensity = s.hemiI * (1 - dark * 0.3) + this.flash;

    // shadows follow focus with texel snapping
    const dist = 200;
    const sx = Math.round(focus.x / 2) * 2, sz = Math.round(focus.z / 2) * 2;
    this.sun.target.position.set(sx, 0, sz);
    this.sun.position.set(sx + ldir.x * dist, Math.max(ldir.y, 0.15) * dist, sz + ldir.z * dist);

    // fog
    const fogCol = s.fog.clone().lerp(grey.clone().multiplyScalar(1.1), dark * 0.7);
    this.scene.fog.color.copy(fogCol);
    const fogK = this.cur.fog;
    this.scene.fog.near = lerp(140, 15, fogK);
    this.scene.fog.far = lerp(1300, 220, fogK);
    this.renderer.toneMappingExposure = lerp(0.95, 1.15, nightK);

    // rain
    this.rain.visible = this.cur.rain > 0.02;
    this.rainU.uAmt.value = this.cur.rain;
    this.rainU.uCam.value.copy(this.camera.position);
    this.rainU.uCol.value.setScalar(lerp(0.75, 0.35, nightK));

    this.sky.position.copy(this.camera.position);

    this.envTimer -= dt;
    if (this.envTimer < 0) { this.envTimer = 4; this.updateEnvMap(); }
  }

  updateEnvMap() {
    const old = this.envRT;
    this.envRT = this.pmrem.fromScene(this.envScene, 0, 0.1, 200);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = lerp(0.9, 0.22, U.uNight.value);
    if (old) old.dispose();
  }
}
