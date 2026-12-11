// Main game orchestrator: renderer, post-processing, systems, loop, save/load.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { Input } from './Input.js';
import { Settings, SaveGame } from './Settings.js';
import { makeTextures } from '../world/Textures.js';
import { City, groundH } from '../world/CityBuilder.js';
import { CollisionWorld } from '../world/Collision.js';
import { Environment } from '../world/Environment.js';
import { U } from '../world/Materials.js';
import { POI, WATER_Y, areaTypeAt } from '../world/CityLayout.js';
import { HumanSystem } from '../actors/Humans.js';
import { Player } from '../actors/Player.js';
import { Peds } from '../actors/Peds.js';
import { VehicleManager } from '../vehicles/Traffic.js';
import { Particles } from '../systems/Particles.js';
import { Combat } from '../systems/Combat.js';
import { Police } from '../systems/Police.js';
import { Markers } from '../systems/Markers.js';
import { Missions, Activities, STORY } from '../systems/Missions.js';
import { AudioEngine } from '../audio/AudioEngine.js';
import { HUD } from '../ui/HUD.js';
import { fmtMoney, clamp } from './util.js';

const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uNight: { value: 0 }, uVig: { value: 0.32 }, uSat: { value: 1.12 }, uGrain: { value: 0.018 }, uDamage: { value: 0 }, uAberr: { value: 0.0012 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uNight; uniform float uVig; uniform float uSat; uniform float uGrain; uniform float uDamage; uniform float uAberr;
    varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 d = vUv - 0.5;
      float r2 = dot(d,d);
      vec2 off = d * uAberr * (1.0 + r2 * 6.0);
      vec3 c;
      c.r = texture2D(tDiffuse, vUv + off).r;
      c.g = texture2D(tDiffuse, vUv).g;
      c.b = texture2D(tDiffuse, vUv - off).b;
      // grade: warm highlights, teal shadows (stronger at night: neon noir)
      float l = dot(c, vec3(0.299,0.587,0.114));
      vec3 shadowTint = mix(vec3(0.96,1.0,1.06), vec3(0.85,0.95,1.18), uNight);
      vec3 hiTint = mix(vec3(1.06,1.0,0.92), vec3(1.08,0.95,1.05), uNight);
      c *= mix(shadowTint, hiTint, smoothstep(0.1, 0.8, l));
      c = mix(vec3(l), c, uSat);
      c = (c - 0.5) * 1.05 + 0.5;
      // damage desaturation + red edge
      c = mix(c, vec3(l) * vec3(1.0,0.4,0.4), uDamage * smoothstep(0.1, 0.5, r2) );
      c *= 1.0 - uVig * smoothstep(0.15, 0.75, r2 * 1.6);
      c += (h(vUv * 800.0 + uTime) - 0.5) * uGrain;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};

export class Game {
  constructor(canvas, onProgress = () => {}) {
    this.canvas = canvas;
    this.onProgress = onProgress;
    this.settings = new Settings();
    this.input = new Input(canvas);
    this.audio = new AudioEngine();
    this.stats = { playTime: 0, missions: 0, kills: 0, distance: 0, cars: 0, maxWanted: 0, busted: 0, wasted: 0 };
    this.unlocks = {};
    this.news = { items: ['Bem-vindo a Porto Solara: sol, mar e muita confusão.'], push: (t) => { this.news.items.unshift(t); this.news.items.length = Math.min(this.news.items.length, 12); this.ui?.newsTicker(); } };
    this.economy = {
      money: 800,
      add: (n) => { this.economy.money += n; },
      spend: (n) => { if (this.economy.money < n) return false; this.economy.money -= n; return true; },
    };
    this.paused = true;
    this.started = false;
    this.cutscene = false;
    this.fps = 60; this.fpsAcc = 0; this.fpsN = 0;
    this.timeScale = 1;
    this.lastDay = null;
  }

  async init() {
    const S = this.settings.data;
    const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) * S.renderScale * 0.75);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.3, 2600);
    this.camera.position.set(0, 50, 100);
    await this.tick('Gerando texturas procedurais…', 0.05);
    this.textures = makeTextures();
    await this.tick('Construindo Porto Solara…', 0.1);
    this.city = new City(this.scene, this.textures);
    this.city.build((p) => this.onProgress(p * 0.7, 'Construindo Porto Solara…'));
    await this.tick('Calculando colisões…', 0.72);
    this.world = new CollisionWorld(this.city.colliders);
    await this.tick('Acendendo o céu…', 0.76);
    this.env = new Environment(renderer, this.scene, this.camera);
    this.env.onThunder = () => this.audio.playAt?.('explosion', this.camera.position.clone().add(new THREE.Vector3(200, 100, 0)), { volume: 0.5, pitch: 0.4 });
    this.buildWater();
    await this.tick('Povoando as ruas…', 0.82);
    this.fx = new Particles(this.scene, this.textures);
    this.humans = new HumanSystem(this.scene, 170);
    this.markers = new Markers(this.scene);
    this.player = new Player(this);
    this.vehicles = new VehicleManager(this);
    this.peds = new Peds(this);
    this.combat = new Combat(this);
    this.police = new Police(this);
    this.missions = new Missions(this);
    this.activities = new Activities(this);
    this.hud = new HUD(this);
    await this.tick('Pós-processamento…', 0.9);
    this.setupPost();
    this.headlight = new THREE.SpotLight(0xfff1d6, 0, 55, 0.5, 0.6, 1.4);
    this.headlight.castShadow = false;
    this.scene.add(this.headlight, this.headlight.target);
    // a few real point lights recycled across the nearest street lamps at night
    this.lampLights = [];
    for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xffc27a, 0, 22, 1.6); this.scene.add(l); this.lampLights.push(l); }
    this.lampTimer = 0;
    window.addEventListener('resize', () => this.resize());
    this.applySettings();
    // warm-up: compile shaders
    await this.tick('Compilando shaders…', 0.95);
    this.player.spawn(POI.safehouse.x, POI.safehouse.z - 4, Math.PI);
    this.renderer.compile(this.scene, this.camera);
    this.onProgress(1, 'Pronto');
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }
  tick(msg, p) { this.onProgress(p, msg); return new Promise((r) => setTimeout(r, 16)); }

  buildWater() {
    const geo = new THREE.PlaneGeometry(4000, 4000, 1, 1).rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color: 0x0e5a78, roughness: 0.08, metalness: 0.15, normalMap: this.textures.waterN, transparent: true, opacity: 0.88 });
    mat.normalScale.set(0.5, 0.5);
    this.textures.waterN.repeat.set(220, 220);
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = U.uTime;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace('#include <normal_fragment_maps>', `
          vec3 mapN = texture2D( normalMap, vNormalMapUv + vec2(uTime*0.004, uTime*0.0027) ).xyz * 2.0 - 1.0;
          vec3 mapN2 = texture2D( normalMap, vNormalMapUv * 0.37 - vec2(uTime*0.0021, -uTime*0.0035) ).xyz * 2.0 - 1.0;
          mapN = normalize(mapN + mapN2);
          mapN.xy *= normalScale;
          normal = normalize( tbn * mapN );`);
    };
    const water = new THREE.Mesh(geo, mat);
    water.position.y = WATER_Y;
    water.receiveShadow = true;
    this.scene.add(water);
    this.water = water;
  }

  setupPost() {
    const r = this.renderer;
    const size = r.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(r, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.55, 0.5, 0.85);
    this.composer.addPass(this.bloom);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());
  }

  applySettings() {
    const S = this.settings.data;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * S.renderScale * (this.dynScale ?? 1));
    this.renderer.shadowMap.enabled = S.shadows > 0;
    this.env.setShadowQuality(S.shadows);
    this.scene.traverse((o) => { if (o.material && o.isMesh) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach((m) => (m.needsUpdate = true)); } });
    this.bloom.enabled = S.bloom;
    this.grade.enabled = S.post;
    this.camera.far = S.drawDistance + 600;
    this.camera.updateProjectionMatrix();
    this.envFarBase = S.drawDistance;
    this.input.sensitivity = S.sensitivity;
    this.input.invertY = S.invertY;
    this.audio.setVolumes({ master: S.master, sfx: S.sfx, music: S.music, ambient: S.ambient });
    this.audio.setVoiceEnabled?.(S.djVoice);
    this.resize();
  }
  // Dynamic resolution: keeps the frame rate near 60 FPS on weaker GPUs
  autoResolution() {
    const S = this.settings.data;
    if (!S.autoRes || this.paused || !this.started) return;
    const base = Math.min(window.devicePixelRatio, 1.5) * S.renderScale;
    this.dynScale = this.dynScale ?? 1;
    this.fpsHist = (this.fpsHist || []).concat(this.fps).slice(-4);
    if (this.fpsHist.length < 4) return;
    const avg = this.fpsHist.reduce((a, b) => a + b, 0) / 4;
    let ns = this.dynScale;
    if (avg < 45 && ns > 0.55) ns = Math.max(0.55, ns - 0.1);
    else if (avg > 58 && ns < 1) ns = Math.min(1, ns + 0.05);
    if (ns !== this.dynScale) {
      this.dynScale = ns; this.fpsHist = [];
      this.renderer.setPixelRatio(base * ns);
      this.resize();
    }
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    if (this.composer) {
      this.composer.setPixelRatio(this.renderer.getPixelRatio());
      this.composer.setSize(w, h);
    }
    this.fx?.setScale(h * this.renderer.getPixelRatio());
  }

  // ------------------------------------------------------------------ flow
  newGame() {
    SaveGame.clear();
    this.economy.money = 800;
    this.missions.done.clear();
    this.activities.found.clear(); this.activities.owned.clear(); this.activities.jumps.clear();
    this.unlocks = {};
    this.player.weapons = { fists: { ammo: Infinity, clip: Infinity } }; this.player.weapon = 'fists';
    this.player.armor = 0;
    this.env.hour = 17.2;
    this.player.spawn(POI.safehouse.x, POI.safehouse.z - 4, Math.PI);
    this.spawnGarageCar();
    this.started = true;
    this.populateWorld();
    this.activities.init();
    this.missions.refreshGivers();
    setTimeout(() => this.missions.start(STORY[0]), 1200);
  }
  continueGame() {
    const s = SaveGame.load();
    if (!s) return this.newGame();
    this.economy.money = s.money;
    this.missions.done = new Set(s.done || []);
    this.activities.found = new Set(s.found || []);
    this.activities.owned = new Set(s.owned || []);
    this.activities.jumps = new Set(s.jumps || []);
    this.unlocks = s.unlocks || {};
    this.stats = Object.assign(this.stats, s.stats || {});
    this.player.weapons = s.weapons || { fists: {} };
    for (const k in this.player.weapons) { if (k === 'fists') this.player.weapons[k] = { ammo: Infinity, clip: Infinity }; }
    this.player.armor = s.armor || 0;
    this.env.hour = s.hour ?? 10;
    this.garage = s.garage || null;
    this.player.spawn(POI.safehouse.x, POI.safehouse.z - 4, Math.PI);
    this.spawnGarageCar();
    this.started = true;
    this.populateWorld();
    this.activities.init();
    this.missions.refreshGivers();
    this.hud.notify('Jogo carregado.', 2);
    if (!this.missions.done.has('m1')) setTimeout(() => this.missions.start(STORY[0]), 1200);
  }
  save() {
    const pw = {};
    for (const k in this.player.weapons) if (k !== 'fists') pw[k] = { ...this.player.weapons[k] };
    const ok = SaveGame.write({
      v: 1, money: this.economy.money, done: [...this.missions.done], found: [...this.activities.found], owned: [...this.activities.owned], jumps: [...this.activities.jumps],
      unlocks: this.unlocks, stats: this.stats, weapons: pw, armor: this.player.armor, hour: this.env.hour, garage: this.garage || null, time: Date.now(),
    });
    if (ok) this.hud.notify('💾 Jogo salvo', 1.5);
  }
  spawnGarageCar() {
    if (this.garageCar && this.vehicles.list.includes(this.garageCar)) this.vehicles.remove(this.garageCar);
    const gcfg = this.garage || { type: 'muscle', color: '#d62828', upg: {} };
    const v = this.vehicles.create(gcfg.type, gcfg.color, POI.garage.x + 4, POI.garage.z + 2, Math.PI / 2, 'parked');
    Object.assign(v.upg, gcfg.upg || {});
    v.owned = true; v.persistent = true;
    this.garageCar = v;
    if (this.unlocks.goldCar && !this.goldCar) {
      const gc = this.vehicles.create('sports', '#d4af37', POI.garage.x + 4, POI.garage.z + 9, Math.PI / 2, 'parked');
      gc.paintMat.metalness = 1; gc.paintMat.roughness = 0.15; gc.owned = true; gc.persistent = true; gc.upg.engine = 3; gc.upg.handling = 2; gc.upg.nitro = 1;
      this.goldCar = gc;
    }
  }

  populateWorld() {
    const p = this.player.position;
    this.vehicles.populate(p.x, p.z);
    this.peds.populate(p.x, p.z, Math.round(this.peds.target * this.settings.data.density * 0.7));
  }

  setPaused(p) {
    this.paused = p;
    this.audio.setPaused(p);
    this.input.enabled = !p;
    if (p) this.input.exitLock();
  }

  // ------------------------------------------------------------------ events
  onVehicleExploded(v) {
    this.combat.explosion(v.localToWorld(0, 1, 0), 9, 110, v.lastHitBy === 'player' ? 'player' : null);
    if (v.lastHitBy === 'player' || v.isPlayer) this.police.reportCrime('explosion', v.pos);
    if (v.isPolice && v.lastHitBy === 'player') this.police.reportCrime('killCop', v.pos);
    if (v.driver && !v.isPlayer) { const d = v.driver; v.driver = null; this.humans.remove(d); }
    if (v.isPlayer) this.player.damage(999, 'explosion');
    this.news.push(`Explosão de veículo assusta moradores em ${areaName(v.pos)}.`);
  }
  onVehicleCollision(a, b, impact) {
    const pv = this.player.vehicle;
    if (!pv || (a !== pv && b !== pv)) return;
    const other = a === pv ? b : a;
    if (other.isPolice && impact > 4) this.police.reportCrime('hitCop', other.pos);
  }
  onPlayerHitPed(p, speed) {
    if (p.kind === 'civ') this.police.reportCrime('hitPed', p.h.pos);
    if (p.kind === 'cop') this.police.reportCrime('assaultCop', p.h.pos);
    this.peds.panic(p.h.pos, 25, 1);
    void speed;
  }
  onPedKilled(p) {
    this.stats.kills = (this.stats.kills || 0) + 1;
    // non-graphic: sometimes they drop cash
    if (Math.random() < 0.5) { const n = 10 + Math.floor(Math.random() * 40); this.economy.add(n); }
    if (p.kind === 'gang' && Math.random() < 0.6) { this.player.giveWeapon(Math.random() < 0.5 ? 'pistol' : 'smg', 12); }
  }
  onEnterVehicle(v) { if (!v.counted) { v.counted = true; this.stats.cars = (this.stats.cars || 0) + 1; } }
  onExitVehicle() {}
  onStuntLanding(v, air) { if (air > 0.9) this.activities.stunt(v, air); }
  onPlayerDeath() {
    if (this.player.state === 'dead') return;
    this.player.state = 'dead'; this.player.deadT = 0;
    this.stats.wasted = (this.stats.wasted || 0) + 1;
    this.missions.cancel('Você apagou.');
    this.ui.overlay('APAGOU', 'Hospital Santa Luz cobrou $' + Math.min(1000, Math.floor(this.economy.money * 0.1)) + ' pelo atendimento.');
    setTimeout(() => this.respawn('hospital'), 4200);
  }
  onBusted() {
    if (this.player.state !== 'foot' && this.player.state !== 'vehicle') return;
    if (this.player.vehicle) this.player.exitVehicle(true);
    this.player.state = 'busted'; this.player.deadT = 0;
    this.stats.busted = (this.stats.busted || 0) + 1;
    this.missions.cancel('Você foi detido.');
    this.ui.overlay('DETIDO', 'A fiança custou $' + Math.min(1500, Math.floor(this.economy.money * 0.1)) + '. Suas armas foram apreendidas.');
    setTimeout(() => this.respawn('police'), 4200);
  }
  respawn(where) {
    const fee = Math.min(where === 'police' ? 1500 : 1000, Math.floor(this.economy.money * 0.1));
    this.economy.money -= fee;
    if (where === 'police') this.player.weapons = { fists: { ammo: Infinity, clip: Infinity } };
    if (where === 'police') this.player.weapon = 'fists';
    this.police.clear();
    const p = POI[where];
    this.player.spawn(p.x, p.z + (where === 'hospital' ? 6 : -6), 0);
    this.player.human.downT = 0;
    this.player.invuln = 3;
    this.populateWorld();
    this.env.hour = (this.env.hour + 6) % 24;
    this.ui.overlay(null);
  }
  onWantedCleared() { this.economy.add(0); }

  // ------------------------------------------------------------------ loop
  loop() {
    requestAnimationFrame(this.loop);
    const now = performance.now();
    const real = this.lastNow ? (now - this.lastNow) / 1000 : 0.016;
    this.lastNow = now;
    let dt = Math.min(real, 0.05);
    this.fpsAcc += real; this.fpsN++;
    if (this.fpsAcc > 0.5) { this.fps = this.fpsN / this.fpsAcc; this.fpsAcc = 0; this.fpsN = 0; this.autoResolution(); }
    if (!this.paused && this.started) {
      dt *= this.timeScale;
      this.update(dt);
    } else if (this.menuCam) {
      this.menuCam(dt);
      U.uTime.value += dt;
      this.env.update(dt * 0.4, this.camera.position);
      this.city.update(dt, U.uNight.value);
      this.vehicles.update(dt * 0.0001 + 0.0);
    }
    this.render(dt);
    this.input.endFrame();
  }

  // Headless/automated testing helper: advance simulation without rendering
  simulate(seconds, step = 1 / 30) {
    const n = Math.round(seconds / step);
    for (let i = 0; i < n; i++) { this.update(step); this.input.endFrame(); }
  }

  update(dt) {
    U.uTime.value += dt;
    this.stats.playTime += dt;
    const pl = this.player;
    if (!this.cutscene && !pl.frozen) pl.update(dt);
    else {
      pl.input = null;
      if (pl.vehicle) { pl.vehicle.input.throttle = 0; pl.vehicle.input.steer = 0; pl.vehicle.input.handbrake = true; }
      else { pl.human.mode = 'idle'; pl.human.speed = 0; }
      pl.cam.update(dt, pl, this.input.consumeMouse());
    }
    if (pl.recoverT > 0) { pl.recoverT -= dt; pl.human.downT = clamp(pl.recoverT, 0, 1); }
    const prev = pl.lastPos || pl.position.clone();
    this.stats.distance += Math.min(5, prev.distanceTo(pl.position));
    pl.lastPos = pl.position.clone();

    this.env.update(dt, pl.position);
    // daily income when the clock passes 08:00
    if (this.lastHour !== undefined && this.lastHour < 8 && this.env.hour >= 8 && this.env.hour < 9) this.activities.dailyIncome();
    this.lastHour = this.env.hour;

    this.city.update(dt, U.uNight.value);
    this.vehicles.update(dt);
    this.peds.update(dt);
    this.police.update(dt);
    this.combat.update(dt);
    this.missions.update(dt);
    this.activities.update(dt);
    this.markers.update(dt);
    this.fx.update(dt, this.scene.fog);
    this.humans.update(dt, this.camera.position);
    this.updateLights(dt);
    this.updateShopsAndPOIs();
    this.updateAudio(dt);
    this.hud.update(dt);
    this.ui.update(dt);
  }

  updateLights(dt) {
    const night = U.uNight.value;
    const v = this.player.vehicle;
    if (v && night > 0.3 && v.state !== 'wreck') {
      this.headlight.intensity = 45 * night;
      const p = v.localToWorld(0, 0.8, v.L / 2);
      this.headlight.position.copy(p);
      this.headlight.target.position.copy(v.localToWorld(0, -1.5, v.L / 2 + 18));
    } else this.headlight.intensity = 0;
    this.lampTimer -= dt;
    if (this.lampTimer < 0) {
      this.lampTimer = 0.5;
      const p = this.player.position;
      const near = this.city.lamps.map((l) => ({ l, d: (l.x - p.x) ** 2 + (l.z - p.z) ** 2 })).sort((a, b) => a.d - b.d).slice(0, this.lampLights.length);
      near.forEach((n, i) => { this.lampLights[i].position.set(n.l.x, 6.6, n.l.z); });
    }
    for (const l of this.lampLights) l.intensity = night * 60;
    // water follows weather tint
    this.water.material.roughness = 0.08 + this.env.cur.rain * 0.2;
  }

  updateShopsAndPOIs() {
    const pl = this.player, p = pl.position;
    if (this.missions.active || pl.state === 'dead') return;
    const near = (q, r = 3) => Math.hypot(p.x - q.x, p.z - q.z) < r;
    let prompt = null;
    if (!pl.vehicle && near(POI.safehouse)) {
      prompt = 'Pressione <b>E</b> para entrar no <b>esconderijo</b> (salvar / dormir)';
      if (this.input.hit('KeyE')) this.ui.openSafehouse();
    } else if (pl.vehicle && near(POI.garage, 6) && pl.vehicle.state !== 'wreck') {
      prompt = 'Pressione <b>E</b> para guardar este carro na <b>garagem</b>';
      if (this.input.hit('KeyE')) {
        const v = pl.vehicle;
        this.garage = { type: v.type === 'police' ? 'sedan' : v.type, color: v.color, upg: { ...v.upg } };
        pl.exitVehicle();
        if (this.garageCar && this.garageCar !== v && this.vehicles.list.includes(this.garageCar)) this.vehicles.remove(this.garageCar);
        v.owned = true; v.persistent = true; this.garageCar = v;
        v.health = v.maxHealth; v.damage(0);
        this.save();
      }
    } else if (!pl.vehicle && near(POI.arsenal)) {
      prompt = 'Pressione <b>E</b> para entrar no <b>Arsenal Tropical</b>';
      if (this.input.hit('KeyE')) this.ui.openArsenal();
    } else if (pl.vehicle && near(POI.oficina, 7)) {
      prompt = 'Pressione <b>E</b> para entrar na <b>Oficina Neon</b> (pintura, reparo, upgrades)';
      if (this.input.hit('KeyE')) this.ui.openOficina(pl.vehicle);
    } else if (!pl.vehicle && near(POI.hospital) && pl.health < pl.maxHealth) {
      prompt = 'Pressione <b>E</b> para tratamento (<b>$200</b>)';
      if (this.input.hit('KeyE')) { if (this.economy.spend(200)) { pl.health = pl.maxHealth; this.audio.playUI('confirm'); } else this.audio.playUI('error'); }
    }
    if (prompt) this.hud.prompt(prompt);
    else if (!this.missions.giverMarkers.some((m) => near(m, m.radius + 1.5)) && !this.activities.propMarkers.some((m) => near(m, 2.6))) this.hud.prompt(null);
  }

  updateAudio(dt) {
    const pl = this.player, v = pl.vehicle;
    const cam = this.camera;
    const f = new THREE.Vector3(); cam.getWorldDirection(f);
    this.audio.setListener(cam.position, f);
    this.audio.update(dt, {
      inVehicle: !!v, vehicleKind: v ? v.type : 'sedan', rpm: v ? v.rpm : 0, throttle: v ? Math.abs(v.input.throttle) : 0,
      speed: v ? v.speed : 0, slip: v ? v.slip : 0, gear: v ? v.gear : 1,
      timeOfDay: this.env.hour, weather: this.env.weather, areaType: areaTypeAt(pl.position.x, pl.position.z),
      wanted: this.police.wanted, playerRunning: !v && pl.human.mode === 'run',
    });
  }

  render(dt) {
    if (!this.renderer) return;
    this.grade.uniforms.uTime.value = U.uTime.value % 100;
    this.grade.uniforms.uNight.value = U.uNight.value;
    const pl = this.player;
    this.grade.uniforms.uDamage.value = pl && pl.state !== 'dead' ? clamp((40 - pl.health) / 40, 0, 1) * 0.6 : pl?.state === 'dead' ? 0.9 : 0;
    this.bloom.strength = 0.22 + U.uNight.value * 0.6;
    this.bloom.threshold = U.uNight.value > 0.5 ? 0.75 : 0.98;
    this.renderer.info.autoReset = false;
    this.renderer.info.reset();
    if (this.settings.data.post || this.settings.data.bloom) this.composer.render(dt);
    else this.renderer.render(this.scene, this.camera);
  }
}

function areaName(pos) { return pos ? `(${Math.round(pos.x)}, ${Math.round(pos.z)})` : ''; }
export { fmtMoney, groundH };
