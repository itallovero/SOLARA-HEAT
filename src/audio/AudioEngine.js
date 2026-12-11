// SOLARA HEAT — audio engine.
// 100% synthesized with the Web Audio API (no samples, no network).
//
// Graph:
//   sfx bus  -> sfxDuck  ─┐
//   music bus-> musicDuck ├─> master -> limiter -> destination
//   amb bus  -> ambLP -> ambDuck ─┤
//   ui bus  ──────────────┘
//   radio -> radioIn (on/off fader) -> music bus
//
// Every public method is a safe no-op before init() or when Web Audio is unavailable.

import { Radio } from './Radio.js';

const VOICE_CAP = 24; // one-shot sfx + ui voices
const AMB_CAP = 10; // ambient one-shots (birds, traffic, thunder...)
const MAX_SIRENS = 4;
const TAU_FAST = 0.03;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
const rand = (a, b) => a + Math.random() * (b - a);

// ---------------------------------------------------------------------------
// Player-vehicle engine voicings
// w: oscillator waveforms, r: frequency ratios (osc1, osc2), lv: levels (osc1, osc2, sub)
// drive: waveshaper amount, lp0/lp1: lowpass at idle/full throttle, am: firing-lope depth,
// amR: lope rate relative to base freq, noise: intake/clatter noise level, nf: its band.
const ENGINE_PROFILES = {
  compact: { idle: 36, top: 160, w: ['sawtooth', 'square'], r: [1, 1.006], lv: [0.45, 0.3, 0.25], drive: 2.2, lp0: 650, lp1: 3200, q: 2, am: 0.25, amR: 0.5, noise: 0.12, nf: 2400, vol: 0.2 },
  sedan: { idle: 31, top: 138, w: ['sawtooth', 'square'], r: [1, 0.995], lv: [0.45, 0.3, 0.35], drive: 2.6, lp0: 560, lp1: 2800, q: 1.6, am: 0.22, amR: 0.5, noise: 0.08, nf: 1800, vol: 0.2 },
  taxi: { idle: 33, top: 142, w: ['sawtooth', 'square'], r: [1, 1.004], lv: [0.45, 0.32, 0.3], drive: 2.4, lp0: 600, lp1: 3000, q: 1.6, am: 0.2, amR: 0.5, noise: 0.1, nf: 2000, vol: 0.2 },
  police: { idle: 29, top: 150, w: ['sawtooth', 'square'], r: [1, 1.008], lv: [0.5, 0.35, 0.45], drive: 3.6, lp0: 520, lp1: 3400, q: 2.2, am: 0.35, amR: 0.5, noise: 0.08, nf: 1600, vol: 0.22 },
  sports: { idle: 48, top: 280, w: ['sawtooth', 'sawtooth'], r: [1, 2.004], lv: [0.42, 0.26, 0.18], drive: 3, lp0: 1000, lp1: 6500, q: 3, am: 0.12, amR: 1, noise: 0.1, nf: 3600, vol: 0.19 },
  muscle: { idle: 23, top: 118, w: ['sawtooth', 'square'], r: [1, 1.012], lv: [0.55, 0.4, 0.65], drive: 5, lp0: 360, lp1: 2200, q: 2.6, am: 0.6, amR: 0.5, noise: 0.06, nf: 900, vol: 0.24 },
  pickup: { idle: 26, top: 122, w: ['sawtooth', 'square'], r: [1, 1.01], lv: [0.5, 0.35, 0.5], drive: 4, lp0: 420, lp1: 2400, q: 2, am: 0.45, amR: 0.5, noise: 0.12, nf: 1200, vol: 0.22 },
  van: { idle: 22, top: 88, w: ['square', 'sawtooth'], r: [1, 1.5], lv: [0.42, 0.24, 0.42], drive: 3.4, lp0: 450, lp1: 1800, q: 1.2, am: 0.42, amR: 1, noise: 0.34, nf: 1400, vol: 0.2 },
  bus: { idle: 17, top: 66, w: ['square', 'sawtooth'], r: [1, 1.5], lv: [0.45, 0.25, 0.5], drive: 3.8, lp0: 380, lp1: 1500, q: 1.1, am: 0.5, amR: 1, noise: 0.45, nf: 1100, vol: 0.22 },
  bike: { idle: 54, top: 330, w: ['square', 'square'], r: [1, 1.013], lv: [0.38, 0.34, 0.1], drive: 4, lp0: 1400, lp1: 7000, q: 2, am: 0.35, amR: 1, noise: 0.15, nf: 4000, vol: 0.16 },
};
const POPPY = { sports: 1, muscle: 1, police: 1, bike: 1, pickup: 0.5 };

// Ambient character per area type (0..1 each)
const AREAS = {
  downtown: { hum: 1.0, traffic: 1.0, surf: 0, gulls: 0, birds: 0.12, crickets: 0.2, industrial: 0, horns: 1 },
  commercial: { hum: 0.8, traffic: 0.8, surf: 0, gulls: 0.05, birds: 0.3, crickets: 0.35, industrial: 0, horns: 0.6 },
  residential: { hum: 0.45, traffic: 0.35, surf: 0, gulls: 0, birds: 1, crickets: 0.9, industrial: 0, horns: 0.15 },
  industrial: { hum: 0.75, traffic: 0.4, surf: 0, gulls: 0.15, birds: 0.08, crickets: 0.35, industrial: 1, horns: 0.25 },
  beach: { hum: 0.15, traffic: 0.1, surf: 1, gulls: 1, birds: 0.15, crickets: 0.55, industrial: 0, horns: 0 },
  park: { hum: 0.25, traffic: 0.15, surf: 0, gulls: 0.1, birds: 1, crickets: 1, industrial: 0, horns: 0 },
};
const AREA_KEYS = ['hum', 'traffic', 'surf', 'gulls', 'birds', 'crickets', 'industrial', 'horns'];

const RAIN_AMT = { clear: 0, cloudy: 0, fog: 0, rain: 0.6, storm: 1 };
const WEATHER_WIND = { clear: 0.0, cloudy: 0.02, fog: 0.035, rain: 0.05, storm: 0.14 };

function setPannerPos(p, x, y, z) {
  if (p.positionX) {
    p.positionX.value = x;
    p.positionY.value = y;
    p.positionZ.value = z;
  } else if (p.setPosition) {
    p.setPosition(x, y, z);
  }
}

function makeDriveCurve(k) {
  const n = 1024;
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    c[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
  }
  return c;
}

// daylight 0..1 from hours
function dayFactor(h) {
  h = ((h % 24) + 24) % 24;
  if (h >= 6.5 && h <= 18.5) return 1;
  if (h > 5.5 && h < 6.5) return h - 5.5;
  if (h > 18.5 && h < 19.5) return 19.5 - h;
  return 0;
}

// ---------------------------------------------------------------------------
// One-shot voice: owns its nodes, disposes them when done, can be killed (voice stealing).

class OneShot {
  constructor(eng, dest, pool) {
    this.e = eng;
    this.ctx = eng.ctx;
    this.t = this.ctx.currentTime + 0.004;
    this.nodes = [];
    this.srcs = [];
    this.maxEnd = this.t + 0.05;
    this.dead = false;
    this.pool = pool;
    this.timer = null;
    this.out = this.ctx.createGain();
    this.out.connect(dest);
    this.nodes.push(this.out);
  }

  _reg(n) {
    this.nodes.push(n);
    return n;
  }

  osc(type, f, t0, t1) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(1, f), t0);
    o.start(t0);
    o.stop(t1);
    if (t1 > this.maxEnd) this.maxEnd = t1;
    this.srcs.push(o);
    return this._reg(o);
  }

  noise(buf, t0, t1, rate = 1) {
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.playbackRate.value = rate;
    s.start(t0, Math.random() * Math.max(0, buf.duration - 0.5));
    s.stop(t1);
    if (t1 > this.maxEnd) this.maxEnd = t1;
    this.srcs.push(s);
    return this._reg(s);
  }

  filter(type, f, q = 0.7) {
    const b = this.ctx.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    return this._reg(b);
  }

  gain(v = 0) {
    const g = this.ctx.createGain();
    g.gain.value = v;
    return this._reg(g);
  }

  shaper(k) {
    const w = this.ctx.createWaveShaper();
    w.curve = this.e._curve(k);
    return this._reg(w);
  }

  // attack -> hold -> exponential-ish decay (time constant tau). Returns end time.
  env(param, t0, a, peak, tau, hold = 0) {
    param.setValueAtTime(0, t0);
    param.linearRampToValueAtTime(peak, t0 + a);
    if (hold > 0) param.setValueAtTime(peak, t0 + a + hold);
    param.setTargetAtTime(0, t0 + a + hold, tau);
    return t0 + a + hold + tau * 7;
  }

  // oscillator through an envelope
  tone(type, f, t0, peak, a, hold, tau, dest, f2, glide, detune) {
    const end = t0 + a + hold + tau * 7;
    const o = this.osc(type, f, t0, end);
    if (detune) o.detune.value = detune;
    if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(1, f2), t0 + (glide || a + hold + tau * 2));
    const g = this.gain(0);
    this.env(g.gain, t0, a, peak, tau, hold);
    o.connect(g);
    g.connect(dest || this.out);
    return o;
  }

  // filtered noise burst. filt: [type, f, q, f2?, glide?]
  burst(buf, t0, peak, a, hold, tau, filt, dest, rate = 1) {
    const end = t0 + a + hold + tau * 7;
    const n = this.noise(buf, t0, end, rate);
    let last = n;
    if (filt) {
      const f = this.filter(filt[0], filt[1], filt[2] || 0.7);
      if (filt[3]) {
        f.frequency.setValueAtTime(filt[1], t0);
        f.frequency.exponentialRampToValueAtTime(Math.max(20, filt[3]), t0 + (filt[4] || a + hold + tau * 2));
      }
      n.connect(f);
      last = f;
    }
    const g = this.gain(0);
    this.env(g.gain, t0, a, peak, tau, hold);
    last.connect(g);
    g.connect(dest || this.out);
    return g;
  }

  // reroute output through a 3D panner (plus air-absorption lowpass for far sounds)
  spatial(pos, dist, ref, maxD, model) {
    const ctx = this.ctx;
    const p = ctx.createPanner();
    p.panningModel = model || 'equalpower';
    p.distanceModel = 'inverse';
    p.refDistance = ref;
    p.maxDistance = maxD;
    p.rolloffFactor = 1;
    setPannerPos(p, num(pos.x, 0), num(pos.y, 0), num(pos.z, 0));
    this._reg(p);
    const dest = this.e.sfx;
    this.out.disconnect();
    if (dist > 35) {
      const lp = this.filter('lowpass', clamp(18000 * Math.pow(35 / dist, 0.9), 1200, 18000), 0.5);
      this.out.connect(lp);
      lp.connect(p);
    } else {
      this.out.connect(p);
    }
    p.connect(dest);
  }

  kill() {
    if (this.dead) return;
    const now = this.ctx.currentTime;
    try {
      this.out.gain.cancelScheduledValues(now);
      this.out.gain.setValueAtTime(this.out.gain.value, now);
      this.out.gain.setTargetAtTime(0, now, 0.012);
    } catch (e) { /* ignore */ }
    for (const s of this.srcs) {
      try { s.stop(now + 0.08); } catch (e) { /* ignore */ }
    }
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.dispose(), 150);
  }

  dispose() {
    if (this.dead) return;
    this.dead = true;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    for (const n of this.nodes) {
      try { n.disconnect(); } catch (e) { /* ignore */ }
    }
    this.nodes.length = 0;
    this.srcs.length = 0;
    const i = this.pool.indexOf(this);
    if (i >= 0) this.pool.splice(i, 1);
  }
}

// ---------------------------------------------------------------------------

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this._ready = false;
    this._initPromise = null;
    this._vol = { master: 0.85, sfx: 0.85, music: 0.5, ambient: 0.6 };
    this._paused = false;
    this._radioOn = false;
    this._stationIndex = 0;
    this._radioOffTimer = null;
    this._lp = { x: 0, y: 0, z: 0 };
    this._lf = { x: 0, y: 0, z: -1 };
    this._voices = [];
    this._ambVoices = [];
    this._sirens = new Map();
    this._curves = new Map();
    this._gestureHandler = null;
    this.radio = new Radio(null, null); // inert stub until init()

    // continuous-sound state
    this._eng = null;
    this._kind = null;
    this._gear = null;
    this._lastThrottle = 0;
    this._inVehicle = false;
    this._tireJitter = 0;
    this._prof = {};
    for (const k of AREA_KEYS) this._prof[k] = AREAS.residential[k];
  }

  get ready() {
    return !!(this._ready && this.ctx && this.ctx.state !== 'closed');
  }

  // ======================================================================= init

  async init() {
    if (this._initPromise) return this._initPromise;
    this._initPromise = (async () => {
      try {
        const AC = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;
        if (!AC) return false;
        let ctx;
        try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { ctx = new AC(); }
        this.ctx = ctx;
        this._buildBuffers();
        this._buildGraph();
        this._buildLoops();
        const voiceEnabled = this.radio ? this.radio.voiceEnabled : true;
        this.radio = new Radio(ctx, this._radioIn);
        this.radio.setVoiceEnabled(voiceEnabled);
        this.radio.setStation(this._stationIndex);
        this._ready = true;
        this._applyVolumes(true);
        this._applyListener();
        if (this._radioOn) this.setRadioOn(true);
        if (this._paused) this.setPaused(true);
        await this._resume();
        this._installGestureResume();
        return true;
      } catch (e) {
        console.warn('[AudioEngine] init failed; audio disabled', e);
        this._ready = false;
        this._initPromise = null;
        return false;
      }
    })();
    return this._initPromise;
  }

  async _resume() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'suspended') return;
    try {
      await Promise.race([
        ctx.resume().catch(() => {}),
        new Promise((r) => setTimeout(r, 300)),
      ]);
    } catch (e) { /* ignore */ }
  }

  _installGestureResume() {
    if (typeof window === 'undefined' || this._gestureHandler) return;
    const h = () => {
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    };
    this._gestureHandler = h;
    try {
      window.addEventListener('pointerdown', h, true);
      window.addEventListener('keydown', h, true);
      window.addEventListener('touchend', h, true);
    } catch (e) { /* ignore */ }
  }

  _buildBuffers() {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    const len = sr * 3;
    const mk = () => ctx.createBuffer(1, len, sr);
    this.white = mk();
    this.pink = mk();
    this.brown = mk();
    const w = this.white.getChannelData(0);
    const p = this.pink.getChannelData(0);
    const b = this.brown.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
    for (let i = 0; i < len; i++) {
      const x = Math.random() * 2 - 1;
      w[i] = x;
      // Paul Kellet pink filter
      b0 = 0.99886 * b0 + x * 0.0555179;
      b1 = 0.99332 * b1 + x * 0.0750759;
      b2 = 0.969 * b2 + x * 0.153852;
      b3 = 0.8665 * b3 + x * 0.3104856;
      b4 = 0.55 * b4 + x * 0.5329522;
      b5 = -0.7616 * b5 - x * 0.016898;
      p[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + x * 0.5362) * 0.11;
      b6 = x * 0.115926;
      last = (last + 0.02 * x) / 1.02;
      b[i] = last * 3.5;
    }
    // crossfade the loop seam to avoid a click
    const fade = Math.floor(sr * 0.05);
    for (const d of [w, p, b]) {
      for (let i = 0; i < fade; i++) {
        const k = i / fade;
        d[i] = d[i] * k + d[len - fade + i] * (1 - k);
      }
    }
    // rain droplets: sparse filtered ticks
    this.drops = ctx.createBuffer(1, sr * 4, sr);
    const dd = this.drops.getChannelData(0);
    const count = 4 * 55;
    for (let k = 0; k < count; k++) {
      const pos = Math.floor(Math.random() * (dd.length - 600));
      const amp = 0.15 + Math.random() * 0.85;
      const f = 0.08 + Math.random() * 0.25; // ring frequency (cycles/sample)
      const L = 80 + Math.floor(Math.random() * 400);
      for (let j = 0; j < L; j++) dd[pos + j] += Math.sin(j * f * Math.PI) * amp * Math.exp(-j / (L * 0.25));
    }
  }

  _buildGraph() {
    const ctx = this.ctx;
    const G = (v = 1) => { const g = ctx.createGain(); g.gain.value = v; return g; };

    this.limiter = ctx.createDynamicsCompressor();
    this.limiter.threshold.value = -6;
    this.limiter.knee.value = 4;
    this.limiter.ratio.value = 16;
    this.limiter.attack.value = 0.002;
    this.limiter.release.value = 0.2;
    this.limiter.connect(ctx.destination);

    this.master = G(this._vol.master);
    this.master.connect(this.limiter);

    this.sfx = G(this._vol.sfx);
    this.sfxDuck = G(1);
    this.sfx.connect(this.sfxDuck);
    this.sfxDuck.connect(this.master);

    this.music = G(this._vol.music);
    this.musicDuck = G(1);
    this.music.connect(this.musicDuck);
    this.musicDuck.connect(this.master);
    this._radioIn = G(0);
    this._radioIn.connect(this.music);

    this.ambient = G(this._vol.ambient);
    this.ambLP = ctx.createBiquadFilter();
    this.ambLP.type = 'lowpass';
    this.ambLP.frequency.value = 18000;
    this.ambLP.Q.value = 0.5;
    this.ambDuck = G(1);
    this.ambient.connect(this.ambLP);
    this.ambLP.connect(this.ambDuck);
    this.ambDuck.connect(this.master);

    this.ui = G(0.8);
    this.ui.connect(this.master);
  }

  _loopSrc(buf) {
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.start(0, Math.random() * (buf.duration - 0.1));
    return s;
  }

  _buildLoops() {
    const ctx = this.ctx;
    const G = (v = 0) => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const F = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const O = (type, f) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.start(); return o; };

    const white = this._loopSrc(this.white);
    const pink = this._loopSrc(this.pink);
    const brown = this._loopSrc(this.brown);
    const drops = this._loopSrc(this.drops);
    this._loopSources = [white, pink, brown, drops];

    // ---------------- player engine
    const e = {};
    e.o1 = O('sawtooth', 30);
    e.o2 = O('square', 30);
    e.o3 = O('sine', 15);
    e.g1 = G(0.45); e.g2 = G(0.3); e.g3 = G(0.3);
    e.mix = G(1);
    e.am = G(1);
    e.amLfo = O('sine', 15);
    e.amDepth = G(0);
    e.nBP = F('bandpass', 1800, 1.2);
    e.nG = G(0);
    e.shaper = ctx.createWaveShaper();
    e.shaper.oversample = '2x';
    e.lp = F('lowpass', 800, 2);
    e.shift = G(1);
    e.out = G(0);
    e.o1.connect(e.g1); e.o2.connect(e.g2); e.o3.connect(e.g3);
    e.g1.connect(e.mix); e.g2.connect(e.mix); e.g3.connect(e.mix);
    white.connect(e.nBP); e.nBP.connect(e.nG); e.nG.connect(e.mix);
    e.mix.connect(e.am);
    e.amLfo.connect(e.amDepth); e.amDepth.connect(e.am.gain);
    e.am.connect(e.shaper); e.shaper.connect(e.lp); e.lp.connect(e.shift); e.shift.connect(e.out);
    e.out.connect(this.sfx);
    this._eng = e;
    this._applyKind('sedan');

    // ---------------- tire squeal (two narrow bands of white noise = tonal screech)
    this.tireBP1 = F('bandpass', 1500, 9);
    this.tireBP2 = F('bandpass', 2300, 12);
    this.tireG = G(0);
    white.connect(this.tireBP1); white.connect(this.tireBP2);
    this.tireBP1.connect(this.tireG); this.tireBP2.connect(this.tireG);
    this.tireG.connect(this.sfx);

    // ---------------- road rumble (in vehicle)
    this.roadLP = F('lowpass', 260, 0.8);
    this.roadG = G(0);
    brown.connect(this.roadLP); this.roadLP.connect(this.roadG); this.roadG.connect(this.sfx);

    // ---------------- wind (motion -> sfx, weather -> ambient)
    this.windBP = F('bandpass', 400, 0.6);
    this.windMotionG = G(0);
    this.windWeatherG = G(0);
    pink.connect(this.windBP);
    this.windBP.connect(this.windMotionG); this.windMotionG.connect(this.sfx);
    this.windBP.connect(this.windWeatherG); this.windWeatherG.connect(this.ambient);

    // ---------------- city hum + industrial drone
    this.humLP = F('lowpass', 170, 0.7);
    this.humG = G(0);
    brown.connect(this.humLP); this.humLP.connect(this.humG); this.humG.connect(this.ambient);
    this.indO1 = O('sawtooth', 49);
    this.indO2 = O('sawtooth', 98.6);
    this.indLP = F('lowpass', 220, 1);
    this.indG = G(0);
    this.indO1.connect(this.indLP); this.indO2.connect(this.indLP); this.indLP.connect(this.indG); this.indG.connect(this.ambient);

    // ---------------- surf: lowpassed + hissy band, swelling with two slow LFOs
    this.surfLP = F('lowpass', 550, 0.6);
    this.surfBP = F('bandpass', 2600, 0.5);
    this.surfBPG = G(0.35);
    this.surfMod = G(0.45);
    this.surfL1 = O('sine', 0.085);
    this.surfL2 = O('sine', 0.131);
    this.surfL1G = G(0.3); this.surfL2G = G(0.2);
    this.surfL1.connect(this.surfL1G); this.surfL1G.connect(this.surfMod.gain);
    this.surfL2.connect(this.surfL2G); this.surfL2G.connect(this.surfMod.gain);
    this.surfG = G(0);
    pink.connect(this.surfLP); pink.connect(this.surfBP);
    this.surfLP.connect(this.surfMod); this.surfBP.connect(this.surfBPG); this.surfBPG.connect(this.surfMod);
    this.surfMod.connect(this.surfG); this.surfG.connect(this.ambient);

    // ---------------- rain: hiss + body + droplets
    this.rainHP = F('highpass', 1800, 0.5);
    this.rainLP = F('lowpass', 9000, 0.5);
    this.rainG = G(0);
    white.connect(this.rainHP); this.rainHP.connect(this.rainLP); this.rainLP.connect(this.rainG); this.rainG.connect(this.ambient);
    this.rainBodyLP = F('lowpass', 1100, 0.5);
    this.rainBodyG = G(0);
    pink.connect(this.rainBodyLP); this.rainBodyLP.connect(this.rainBodyG); this.rainBodyG.connect(this.ambient);
    this.dropsHP = F('highpass', 900, 0.5);
    this.dropsG = G(0);
    drops.connect(this.dropsHP); this.dropsHP.connect(this.dropsG); this.dropsG.connect(this.ambient);

    // ---------------- crickets: carrier, fast pulse AM, slow chirp-gate AM
    this.crickG = G(0);
    this._crickets = [];
    for (const [f, fast, slow] of [[4350, 31, 1.7], [4820, 27, 2.3]]) {
      const car = O('sine', f);
      const a1 = G(0.5), a2 = G(0.5);
      const l1 = O('square', fast), l1g = G(0.5);
      const l2 = O('square', slow), l2g = G(0.5);
      l1.connect(l1g); l1g.connect(a1.gain);
      l2.connect(l2g); l2g.connect(a2.gain);
      car.connect(a1); a1.connect(a2); a2.connect(this.crickG);
      this._crickets.push(car, l1, l2);
    }
    this.crickG.connect(this.ambient);
  }

  _curve(k) {
    const key = Math.round(k * 10);
    let c = this._curves.get(key);
    if (!c) {
      c = makeDriveCurve(k);
      this._curves.set(key, c);
    }
    return c;
  }

  _applyKind(kind) {
    const P = ENGINE_PROFILES[kind] || ENGINE_PROFILES.sedan;
    this._kind = kind;
    this._P = P;
    const e = this._eng;
    if (!e) return;
    const now = this.ctx.currentTime;
    try {
      e.o1.type = P.w[0];
      e.o2.type = P.w[1];
      e.shaper.curve = this._curve(P.drive);
      e.lp.Q.setTargetAtTime(P.q, now, 0.05);
      e.g1.gain.setTargetAtTime(P.lv[0], now, 0.05);
      e.g2.gain.setTargetAtTime(P.lv[1], now, 0.05);
      e.g3.gain.setTargetAtTime(P.lv[2], now, 0.05);
      e.am.gain.setTargetAtTime(1 - P.am / 2, now, 0.05);
      e.amDepth.gain.setTargetAtTime(P.am / 2, now, 0.05);
      e.nBP.frequency.setTargetAtTime(P.nf, now, 0.05);
    } catch (err) { /* ignore */ }
  }

  // ======================================================================= volumes / pause / listener

  setVolumes(v) {
    if (!v || typeof v !== 'object') return;
    for (const k of ['master', 'sfx', 'music', 'ambient']) {
      if (typeof v[k] === 'number' && isFinite(v[k])) this._vol[k] = clamp01(v[k]);
    }
    this._applyVolumes(false);
  }

  _applyVolumes(immediate) {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    const set = (g, val) => {
      if (immediate) g.gain.value = val;
      else g.gain.setTargetAtTime(val, now, 0.05);
    };
    // gentle perceptual curve
    const c = (x) => x * x * 0.6 + x * 0.4;
    set(this.master, c(this._vol.master));
    set(this.sfx, c(this._vol.sfx));
    set(this.music, c(this._vol.music));
    set(this.ambient, c(this._vol.ambient));
    try { this.radio.setVoiceVolume(clamp01(this._vol.master * this._vol.music * 1.4)); } catch (e) { /* ignore */ }
  }

  setPaused(paused) {
    this._paused = !!paused;
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    const target = this._paused ? 0.0001 : 1;
    const tau = this._paused ? 0.06 : 0.15;
    for (const g of [this.sfxDuck, this.musicDuck, this.ambDuck]) {
      g.gain.cancelScheduledValues(now);
      g.gain.setTargetAtTime(target, now, tau);
    }
    // continuous params were driven by _set(); forget their cached targets
    for (const prm of [this._eng.out.gain, this.tireG.gain, this.roadG.gain, this.windMotionG.gain]) prm._lv = undefined;
    if (this._paused) {
      this._eng.out.gain.setTargetAtTime(0, now, 0.05);
      this.tireG.gain.setTargetAtTime(0, now, 0.05);
      this.roadG.gain.setTargetAtTime(0, now, 0.05);
      this.windMotionG.gain.setTargetAtTime(0, now, 0.05);
      this.radio.stopVoice();
      this.radio.setActive(false);
    } else {
      if (this._radioOn && this._stationIndex >= 0) this.radio.setActive(true);
    }
  }

  setListener(pos, forward) {
    if (pos) {
      this._lp.x = num(pos.x, this._lp.x);
      this._lp.y = num(pos.y, this._lp.y);
      this._lp.z = num(pos.z, this._lp.z);
    }
    if (forward) {
      let fx = num(forward.x, 0), fy = num(forward.y, 0), fz = num(forward.z, -1);
      const l = Math.hypot(fx, fy, fz);
      if (l > 1e-6) {
        fx /= l; fy /= l; fz /= l;
        this._lf.x = fx; this._lf.y = fy; this._lf.z = fz;
      }
    }
    this._applyListener();
  }

  _applyListener() {
    if (!this.ready) return;
    const L = this.ctx.listener;
    const p = this._lp, f = this._lf;
    try {
      if (L.positionX) {
        L.positionX.value = p.x; L.positionY.value = p.y; L.positionZ.value = p.z;
        L.forwardX.value = f.x; L.forwardY.value = f.y; L.forwardZ.value = f.z;
        L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0;
      } else {
        if (L.setPosition) L.setPosition(p.x, p.y, p.z);
        if (L.setOrientation) L.setOrientation(f.x, f.y, f.z, 0, 1, 0);
      }
    } catch (e) { /* ignore */ }
  }

  _dist(pos) {
    const dx = num(pos.x, 0) - this._lp.x;
    const dy = num(pos.y, 0) - this._lp.y;
    const dz = num(pos.z, 0) - this._lp.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  _canPlay() {
    return this.ready && this.ctx.state === 'running';
  }

  // ======================================================================= per-frame update

  update(dt, s) {
    if (!this.ready || this.ctx.state !== 'running') return;
    try {
      dt = clamp(num(dt, 0.016), 0, 0.1);
      s = s || {};
      const now = this.ctx.currentTime;
      this._updateSirens(dt, now);
      this.radio.update();
      if (this._paused) return;
      this._updateVehicle(dt, s, now);
      this._updateAmbient(dt, s, now);
    } catch (e) {
      if (!this._warned) {
        this._warned = true;
        console.warn('[AudioEngine] update error', e);
      }
    }
  }

  _set(param, v, now, tau) {
    // skip redundant automation events
    if (param._lv !== undefined && Math.abs(param._lv - v) < Math.max(1e-4, Math.abs(v) * 0.004)) return;
    param._lv = v;
    param.setTargetAtTime(v, now, tau);
  }

  _updateVehicle(dt, s, now) {
    const e = this._eng;
    const inV = !!s.inVehicle;
    const kind = typeof s.vehicleKind === 'string' ? s.vehicleKind : 'sedan';
    if (inV && kind !== this._kind) this._applyKind(kind);
    const P = this._P;
    const rpm = clamp01(num(s.rpm, 0));
    const thr = clamp01(num(s.throttle, 0));
    const speed = Math.abs(num(s.speed, 0));
    const slip = clamp01(num(s.slip, 0));
    const gear = num(s.gear, 1);

    // engine pitch
    const f = P.idle + (P.top - P.idle) * rpm;
    this._set(e.o1.frequency, f * P.r[0], now, 0.05);
    this._set(e.o2.frequency, f * P.r[1], now, 0.05);
    this._set(e.o3.frequency, f * 0.5, now, 0.05);
    this._set(e.amLfo.frequency, f * P.amR, now, 0.05);
    this._set(e.lp.frequency, P.lp0 + (P.lp1 - P.lp0) * (0.35 * rpm + 0.65 * thr), now, 0.06);
    this._set(e.nG.gain, P.noise * (0.3 + 0.7 * thr), now, 0.08);
    const eg = inV ? P.vol * (0.5 + 0.5 * thr) * (0.85 + 0.25 * rpm) : 0;
    this._set(e.out.gain, eg, now, inV ? 0.08 : 0.35);

    // gear-shift dip
    if (inV && this._inVehicle && this._gear !== null && gear !== this._gear && gear > 0 && thr > 0.2) {
      e.shift.gain.cancelScheduledValues(now);
      e.shift.gain.setTargetAtTime(0.3, now, 0.015);
      e.shift.gain.setTargetAtTime(1, now + 0.1, 0.07);
    }
    // overrun pops when lifting off at high revs
    if (inV && POPPY[kind] && this._lastThrottle > 0.6 && thr < 0.15 && rpm > 0.45 && Math.random() < POPPY[kind]) {
      this._pops(now, kind === 'bike' ? 3 : 5);
    }
    this._gear = gear;
    this._lastThrottle = thr;
    this._inVehicle = inV;

    // tires
    this._tireJitter += (Math.random() - 0.5) * 0.4;
    this._tireJitter *= 0.9;
    const tg = inV ? slip * clamp01(speed / 8) * 0.55 : 0;
    this._set(this.tireG.gain, tg, now, tg > 0.01 ? 0.04 : 0.08);
    if (tg > 0.001) {
      const c = 1350 + slip * 500 + this._tireJitter * 300;
      this.tireBP1.frequency.setTargetAtTime(c, now, 0.03);
      this.tireBP2.frequency.setTargetAtTime(c * 1.58, now, 0.03);
    }

    // road rumble and wind
    this._set(this.roadG.gain, inV ? clamp01(speed / 40) * 0.22 : 0, now, 0.15);
    const w = clamp01(speed / 55);
    this._set(this.windMotionG.gain, w * w * (inV ? 0.16 : 0.3), now, 0.2);
    this._set(this.windBP.frequency, 300 + speed * 22, now, 0.2);
  }

  _pops(now, n) {
    if (!this._canPlay()) return;
    const v = this._voice(this.sfx, this._voices);
    let t = v.t + 0.03;
    for (let i = 0; i < n; i++) {
      t += rand(0.03, 0.11);
      v.burst(this.white, t, rand(0.12, 0.3), 0.001, 0.003, rand(0.008, 0.02), ['lowpass', rand(700, 1500), 1]);
      v.tone('sine', rand(70, 110), t, 0.15, 0.001, 0, 0.015);
    }
    this._finish(v);
  }

  _updateAmbient(dt, s, now) {
    const area = AREAS[s.areaType] || AREAS.residential;
    const k = 1 - Math.exp(-dt / 1.2);
    const P = this._prof;
    for (const key of AREA_KEYS) P[key] += (area[key] - P[key]) * k;

    const hour = num(s.timeOfDay, 12);
    const day = dayFactor(hour);
    const night = 1 - day;
    const weather = s.weather || 'clear';
    const rain = RAIN_AMT[weather] || 0;
    const cloudy = weather === 'cloudy' || weather === 'fog' ? 0.6 : 1;
    const inV = !!s.inVehicle;

    this._set(this.ambLP.frequency, inV ? 1800 : 18000, now, 0.3);

    // beds
    this._set(this.humG.gain, P.hum * (0.55 + 0.45 * day) * 0.32, now, 0.8);
    this._set(this.indG.gain, P.industrial * 0.035, now, 0.8);
    this._set(this.surfG.gain, P.surf * 0.45, now, 0.8);
    this._set(this.crickG.gain, P.crickets * night * (1 - rain) * 0.022, now, 1.2);
    this._set(this.rainG.gain, rain * 0.16, now, 1.0);
    this._set(this.rainBodyG.gain, rain * 0.22, now, 1.0);
    this._set(this.dropsG.gain, rain * (inV ? 0.5 : 0.28), now, 1.0);
    this._set(this.rainLP.frequency, inV ? 3200 : 9000, now, 0.3);
    this._set(this.windWeatherG.gain, WEATHER_WIND[weather] || 0, now, 1.5);

    // ambient one-shots (Poisson spawning)
    const chance = (rate) => Math.random() < rate * dt;
    if (chance(P.traffic * (0.25 + 0.15 * day))) this._ambTraffic();
    if (chance(P.horns * 0.03 * (0.5 + 0.5 * day))) this._ambHorn();
    if (chance(P.gulls * day * (1 - rain) * 0.14)) this._ambGull();
    if (chance(P.birds * day * (1 - rain * 0.9) * cloudy * 0.4)) this._ambBird();
    if (chance(P.industrial * 0.1)) this._ambClank();
    if (weather === 'storm' && chance(1 / 16)) this._ambThunder();
  }

  // ======================================================================= voices

  _voice(dest, pool) {
    return new OneShot(this, dest, pool || this._voices);
  }

  _finish(v) {
    const pool = v.pool;
    pool.push(v);
    const cap = pool === this._ambVoices ? AMB_CAP : VOICE_CAP;
    while (pool.length > cap) {
      const old = pool.shift();
      old.kill();
    }
    const ms = Math.max(50, (v.maxEnd - this.ctx.currentTime + 0.25) * 1000);
    v.timer = setTimeout(() => v.dispose(), ms);
    return v;
  }

  _brass(v, f, t, hold, peak, lpMax = 2600, glideTo = 0, dest) {
    const tau = 0.12;
    const end = t + 0.03 + hold + tau * 7;
    const lp = v.filter('lowpass', 300, 2);
    lp.frequency.setValueAtTime(300, t);
    lp.frequency.linearRampToValueAtTime(lpMax, t + 0.06);
    lp.frequency.setTargetAtTime(lpMax * 0.55, t + 0.07, 0.25);
    const g = v.gain(0);
    v.env(g.gain, t, 0.03, peak, tau, hold);
    lp.connect(g);
    g.connect(dest || v.out);
    const parts = [['sawtooth', 1, -8, 0.5], ['sawtooth', 1, 8, 0.5], ['square', 0.5, 0, 0.25]];
    for (const [type, ratio, det, lvl] of parts) {
      const o = v.osc(type, f * ratio, t, end);
      o.detune.value = det;
      if (glideTo) {
        o.frequency.setValueAtTime(f * ratio, t + 0.15);
        o.frequency.exponentialRampToValueAtTime(glideTo * ratio, t + hold + 0.2);
      }
      const og = v.gain(lvl);
      o.connect(og);
      og.connect(lp);
    }
  }

  // ======================================================================= UI

  playUI(name) {
    if (!this._canPlay()) return;
    try {
      const v = this._voice(this.ui, this._voices);
      const t = v.t;
      switch (name) {
        case 'hover':
          v.tone('sine', 1500, t, 0.045, 0.002, 0, 0.012);
          break;
        case 'click':
          v.tone('triangle', 950, t, 0.12, 0.001, 0, 0.018, null, 650, 0.03);
          v.burst(this.white, t, 0.05, 0.001, 0, 0.004, ['highpass', 4000]);
          break;
        case 'confirm':
          v.tone('triangle', 783.99, t, 0.12, 0.003, 0.03, 0.05);
          v.tone('triangle', 1174.66, t + 0.075, 0.12, 0.003, 0.05, 0.08);
          v.tone('sine', 2349.3, t + 0.075, 0.03, 0.003, 0.02, 0.06);
          break;
        case 'back':
          v.tone('triangle', 1174.66, t, 0.1, 0.003, 0.03, 0.05);
          v.tone('triangle', 783.99, t + 0.075, 0.1, 0.003, 0.04, 0.07);
          break;
        case 'money': {
          v.burst(this.white, t, 0.12, 0.002, 0.01, 0.025, ['highpass', 5000]);
          v.tone('sine', 140, t, 0.15, 0.002, 0, 0.03, null, 70, 0.05);
          for (const [f, dt] of [[2637, 0.06], [3520, 0.13]]) {
            const car = v.tone('sine', f, t + dt, 0.07, 0.002, 0, 0.14);
            const mod = v.osc('sine', f * 1.41, t + dt, t + dt + 1);
            const mg = v.gain(f * 0.6);
            mg.gain.setTargetAtTime(0, t + dt, 0.08);
            mod.connect(mg);
            mg.connect(car.frequency);
          }
          for (let i = 0; i < 6; i++) v.tone('sine', rand(3800, 6500), t + 0.16 + i * rand(0.025, 0.05), 0.02, 0.001, 0, 0.03);
          break;
        }
        case 'mission_start': {
          v.tone('sine', 70, t, 0.35, 0.005, 0.05, 0.3, null, 38, 0.5);
          v.burst(this.pink, t, 0.12, 0.45, 0, 0.08, ['bandpass', 300, 1.2, 3000, 0.45]);
          const notes = [293.66, 349.23, 440];
          notes.forEach((f, i) => this._brass(v, f, t + 0.12 + i * 0.11, 0.04, 0.07, 3000));
          this._brass(v, 220, t + 0.5, 0.45, 0.05, 1800);
          this._brass(v, 329.63, t + 0.5, 0.45, 0.045, 1800);
          break;
        }
        case 'mission_pass': {
          const arp = [523.25, 659.25, 783.99, 1046.5];
          arp.forEach((f, i) => this._brass(v, f, t + i * 0.11, 0.06, 0.075, 3400));
          const tc = t + 0.47;
          for (const f of [261.63, 329.63, 392, 523.25, 659.25]) this._brass(v, f, tc, 1.0, 0.05, 2800);
          v.tone('sawtooth', 130.81, tc, 0.08, 0.02, 1.0, 0.15);
          v.tone('sine', 130.81, tc, 0.18, 0.01, 1.0, 0.2);
          v.tone('sine', 120, tc, 0.4, 0.002, 0, 0.09, null, 45, 0.15);
          v.burst(this.white, tc, 0.09, 0.002, 0, 0.45, ['highpass', 6000]);
          [2093, 2637, 3136, 4186, 3136, 4186].forEach((f, i) => v.tone('sine', f, tc + 0.08 + i * 0.07, 0.025, 0.002, 0, 0.06));
          break;
        }
        case 'mission_fail': {
          const notes = [392, 311.13, 261.63];
          notes.forEach((f, i) => this._brass(v, f, t + i * 0.22, 0.12, 0.07, 1600));
          const tc = t + 0.7;
          for (const f of [130.81, 155.56, 196, 261.63]) this._brass(v, f, tc, 0.9, 0.05, 1300, f * 0.94);
          v.tone('sine', 65, tc, 0.3, 0.005, 0.4, 0.3, null, 40, 1.2);
          break;
        }
        case 'checkpoint': {
          const lp = v.filter('lowpass', 4500, 0.7);
          lp.connect(v.out);
          v.tone('square', 1318.5, t, 0.06, 0.002, 0.04, 0.05, lp);
          v.tone('square', 1975.5, t + 0.08, 0.06, 0.002, 0.06, 0.1, lp);
          v.tone('sine', 2637, t + 0.08, 0.04, 0.002, 0.06, 0.12);
          break;
        }
        case 'pickup':
          [880, 1108.73, 1318.51].forEach((f, i) => v.tone('triangle', f, t + i * 0.05, 0.12, 0.002, 0.01, 0.05));
          v.tone('sine', 2637, t + 0.1, 0.03, 0.002, 0, 0.08);
          break;
        case 'wanted_up': {
          const lp = v.filter('lowpass', 2200, 1);
          lp.connect(v.out);
          v.tone('sawtooth', 440, t, 0.07, 0.003, 0.08, 0.05, lp);
          v.tone('sawtooth', 466.16, t, 0.07, 0.003, 0.08, 0.05, lp);
          v.tone('sawtooth', 587.33, t + 0.15, 0.07, 0.003, 0.12, 0.08, lp);
          v.tone('sawtooth', 622.25, t + 0.15, 0.07, 0.003, 0.12, 0.08, lp);
          v.tone('sine', 90, t, 0.3, 0.002, 0, 0.08, null, 45, 0.15);
          break;
        }
        case 'wanted_down':
          v.tone('sine', 880, t, 0.1, 0.005, 0.05, 0.06, null, 698.46, 0.1);
          v.tone('sine', 659.25, t + 0.14, 0.1, 0.005, 0.08, 0.1, null, 523.25, 0.18);
          break;
        case 'phone': {
          const lp = v.filter('lowpass', 3200, 0.7);
          lp.connect(v.out);
          for (const start of [0, 0.5]) {
            const t0 = t + start;
            const o = v.osc('square', 1320, t0, t0 + 0.42);
            for (let i = 0; i < 9; i++) o.frequency.setValueAtTime(i & 1 ? 1660 : 1320, t0 + i * 0.04);
            const g = v.gain(0);
            v.env(g.gain, t0, 0.005, 0.06, 0.02, 0.34);
            o.connect(g);
            g.connect(lp);
          }
          break;
        }
        case 'error': {
          const lp = v.filter('lowpass', 1200, 1);
          lp.connect(v.out);
          v.tone('square', 155, t, 0.1, 0.003, 0.07, 0.02, lp);
          v.tone('square', 147, t + 0.13, 0.1, 0.003, 0.1, 0.03, lp);
          break;
        }
        case 'typewriter':
          v.burst(this.white, t, 0.14, 0.001, 0, 0.005, ['bandpass', rand(3000, 4200), 2]);
          v.tone('square', rand(900, 1300), t, 0.02, 0.001, 0, 0.004);
          break;
        case 'stunt': {
          v.burst(this.pink, t, 0.3, 0.12, 0, 0.08, ['bandpass', 300, 1.2, 2400, 0.16]);
          const tc = t + 0.14;
          for (const f of [523.25, 659.25, 783.99, 1046.5]) this._brass(v, f, tc, 0.22, 0.05, 3200);
          [1568, 2093, 2637, 3136].forEach((f, i) => v.tone('sine', f, tc + 0.05 + i * 0.05, 0.03, 0.002, 0, 0.05));
          break;
        }
        default:
          v.tone('sine', 1000, t, 0.04, 0.002, 0, 0.015);
      }
      this._finish(v);
    } catch (e) {
      console.warn('[AudioEngine] playUI error', name, e);
    }
  }

  // ======================================================================= positional one-shots

  playAt(name, pos, opts = {}) {
    if (!this._canPlay()) return;
    try {
      opts = opts || {};
      const p = clamp(num(opts.pitch, 1), 0.25, 4);
      const vol = clamp01(num(opts.volume, 1));
      if (vol <= 0.001) return;
      const big = name === 'explosion';
      const loud = big || name.startsWith('gunshot') || name === 'impact_car' || name === 'horn';
      const ref = big ? 18 : loud ? 8 : 5;
      const maxD = big ? 600 : loud ? 400 : 300;
      let d = 0;
      if (pos) {
        d = this._dist(pos);
        if (d > maxD) return;
        // cheap culling of faint, far sounds
        if (!loud && d > 80) return;
      }
      const v = this._voice(this.sfx, this._voices);
      if (pos) v.spatial(pos, d, ref, maxD, loud ? 'HRTF' : 'equalpower');
      v.out.gain.value = vol;
      const t = v.t;
      const W = this.white, B = this.brown, K = this.pink;
      switch (name) {
        case 'gunshot_pistol': {
          const sh = v.shaper(3);
          sh.connect(v.out);
          v.burst(W, t, 0.8, 0.0008, 0.004, 0.02, ['highpass', 1400 * p], sh);
          v.burst(W, t, 0.65, 0.001, 0.008, 0.045, ['lowpass', 4000 * p, 0.8, 700, 0.12], sh);
          v.tone('sine', 170 * p, t, 0.8, 0.001, 0.004, 0.04, sh, 50, 0.08);
          v.burst(W, t + 0.02, 0.12, 0.01, 0, 0.18, ['lowpass', 900 * p], v.out);
          break;
        }
        case 'gunshot_smg': {
          const sh = v.shaper(2.5);
          sh.connect(v.out);
          v.burst(W, t, 0.6, 0.0008, 0.003, 0.014, ['highpass', 1800 * p], sh);
          v.burst(W, t, 0.5, 0.001, 0.004, 0.03, ['lowpass', 5000 * p, 0.8, 900, 0.08], sh);
          v.tone('sine', 220 * p, t, 0.55, 0.001, 0.003, 0.025, sh, 70, 0.05);
          v.burst(W, t + 0.015, 0.08, 0.008, 0, 0.09, ['lowpass', 1200 * p], v.out);
          break;
        }
        case 'gunshot_shotgun': {
          const sh = v.shaper(4);
          sh.connect(v.out);
          v.burst(W, t, 0.9, 0.001, 0.006, 0.03, ['highpass', 900 * p], sh);
          v.burst(W, t, 0.85, 0.001, 0.02, 0.1, ['lowpass', 2500 * p, 0.8, 300, 0.25], sh);
          v.tone('sine', 120 * p, t, 1, 0.001, 0.01, 0.09, sh, 38, 0.18);
          v.burst(B, t + 0.03, 0.3, 0.02, 0, 0.35, ['lowpass', 700 * p], v.out);
          break;
        }
        case 'punch':
          v.tone('sine', 140 * p * rand(0.9, 1.1), t, 0.7, 0.001, 0, 0.045, null, 55, 0.08);
          v.burst(W, t, 0.4, 0.001, 0, 0.018, ['lowpass', 1600 * p]);
          break;
        case 'impact_car': {
          const sh = v.shaper(2.5);
          sh.connect(v.out);
          v.tone('sine', 85 * p, t, 0.9, 0.002, 0.01, 0.12, sh, 32, 0.25);
          v.burst(W, t, 0.6, 0.002, 0.01, 0.08, ['bandpass', 900 * p, 0.7, 400, 0.3], sh);
          const mlp = v.filter('lowpass', 3500, 0.7);
          mlp.connect(v.out);
          for (const f of [233, 347, 529, 811, 1187]) v.tone(Math.random() < 0.5 ? 'square' : 'triangle', f * p * rand(0.92, 1.08), t + rand(0, 0.02), 0.05, 0.001, 0, rand(0.06, 0.2), mlp);
          // crunch: random-stepped gain on highpassed noise
          const n = v.noise(W, t, t + 0.45, 1);
          const hp = v.filter('highpass', 1500, 0.7);
          const cg = v.gain(0);
          let tt = t;
          cg.gain.setValueAtTime(0, tt);
          while (tt < t + 0.35) {
            tt += rand(0.006, 0.025);
            cg.gain.setValueAtTime(Math.random() * 0.35 * (1 - (tt - t) / 0.4), tt);
          }
          cg.gain.setTargetAtTime(0, tt, 0.01);
          n.connect(hp); hp.connect(cg); cg.connect(v.out);
          if (vol > 0.7) for (let i = 0; i < 5; i++) v.tone('sine', rand(3000, 7000), t + rand(0.02, 0.25), 0.04, 0.001, 0, 0.04);
          break;
        }
        case 'impact_light':
          v.tone('sine', 120 * p, t, 0.55, 0.002, 0, 0.05, null, 60, 0.1);
          v.burst(W, t, 0.3, 0.001, 0, 0.03, ['bandpass', 1200 * p, 0.8]);
          v.tone('triangle', 420 * p * rand(0.9, 1.1), t, 0.05, 0.001, 0, 0.06);
          v.tone('triangle', 690 * p * rand(0.9, 1.1), t, 0.04, 0.001, 0, 0.05);
          break;
        case 'explosion': {
          const sh = v.shaper(3);
          sh.connect(v.out);
          v.tone('sine', 75 * p, t, 1, 0.003, 0.05, 0.45, sh, 26, 0.7);
          v.burst(B, t, 1, 0.005, 0.1, 0.55, ['lowpass', 1200 * p, 0.7, 110, 1.4], sh, 0.6);
          v.burst(W, t, 0.7, 0.001, 0.01, 0.05, ['highpass', 700]);
          v.burst(K, t + 0.05, 0.35, 0.05, 0.2, 0.6, ['lowpass', 500], v.out, 0.7);
          // debris crackle tail
          const n = v.noise(W, t + 0.15, t + 2.6, 1);
          const hp = v.filter('highpass', 2200, 0.7);
          const cg = v.gain(0);
          let tt = t + 0.15;
          cg.gain.setValueAtTime(0, tt);
          while (tt < t + 2.3) {
            const age = (tt - t) / 2.3;
            tt += rand(0.008, 0.02 + age * 0.12);
            cg.gain.setValueAtTime(Math.random() < 0.6 ? Math.random() * 0.25 * (1 - age) : 0, tt);
          }
          cg.gain.setTargetAtTime(0, tt, 0.02);
          n.connect(hp); hp.connect(cg); cg.connect(v.out);
          break;
        }
        case 'footstep': {
          const pp = p * rand(0.85, 1.15);
          v.burst(W, t, rand(0.22, 0.34), 0.002, 0, rand(0.018, 0.03), ['lowpass', rand(600, 1300) * pp, 1]);
          v.tone('sine', rand(80, 110) * pp, t, 0.22, 0.002, 0, 0.02, null, 50, 0.04);
          break;
        }
        case 'glass':
          v.burst(W, t, 0.45, 0.001, 0.01, 0.06, ['highpass', 4000 * p]);
          for (let i = 0; i < 9; i++) v.tone('sine', rand(2500, 7500) * p, t + rand(0, 0.3), rand(0.05, 0.12), 0.001, 0, rand(0.03, 0.1));
          v.burst(W, t + 0.05, 0.12, 0.02, 0.1, 0.1, ['bandpass', 6000 * p, 1.5]);
          break;
        case 'horn': {
          const lp = v.filter('lowpass', 2200, 2);
          const sh = v.shaper(2);
          lp.connect(sh); sh.connect(v.out);
          v.tone('sawtooth', 392 * p, t, 0.17, 0.01, 0.38, 0.025, lp);
          v.tone('sawtooth', 494 * p, t, 0.15, 0.01, 0.38, 0.025, lp);
          v.tone('square', 392 * p, t, 0.05, 0.01, 0.38, 0.025, lp, null, 0, 6);
          break;
        }
        case 'door':
          v.tone('sine', 105 * p, t, 0.7, 0.002, 0, 0.05, null, 52, 0.1);
          v.burst(W, t, 0.45, 0.001, 0.005, 0.035, ['lowpass', 900 * p]);
          v.burst(W, t + 0.03, 0.35, 0.001, 0, 0.007, ['bandpass', 3400 * p, 3]);
          v.tone('triangle', 610 * p, t + 0.03, 0.04, 0.001, 0, 0.05);
          break;
        case 'jump_land':
          v.tone('sine', 90 * p, t, 0.55, 0.002, 0, 0.06, null, 45, 0.1);
          v.burst(W, t, 0.35, 0.002, 0.01, 0.05, ['lowpass', 1300 * p]);
          v.burst(W, t + 0.01, 0.1, 0.005, 0.02, 0.04, ['highpass', 3000]);
          break;
        case 'splash':
          v.burst(W, t, 0.6, 0.005, 0.05, 0.22, ['bandpass', 2200 * p, 0.8, 380, 0.6]);
          v.burst(B, t, 0.4, 0.005, 0.02, 0.12, ['lowpass', 500]);
          for (let i = 0; i < 6; i++) {
            const f = rand(400, 1200) * p;
            v.tone('sine', f, t + rand(0.05, 0.65), 0.06, 0.002, 0, 0.025, null, f * 1.8, 0.05);
          }
          break;
        case 'reload':
          v.burst(W, t, 0.45, 0.001, 0, 0.007, ['bandpass', 3000 * p, 4]);
          v.tone('square', 1800 * p, t, 0.06, 0.001, 0, 0.004);
          v.burst(W, t + 0.08, 0.14, 0.02, 0.08, 0.04, ['bandpass', 1500 * p, 2, 2600, 0.15]);
          v.burst(W, t + 0.32, 0.55, 0.001, 0, 0.009, ['bandpass', 2500 * p, 3]);
          v.tone('sine', 300 * p, t + 0.32, 0.2, 0.001, 0, 0.02, null, 150, 0.04);
          break;
        case 'empty_click':
          v.burst(W, t, 0.4, 0.001, 0, 0.004, ['bandpass', 4000 * p, 5]);
          v.tone('square', 2500 * p, t, 0.06, 0.001, 0, 0.003);
          break;
        case 'coin':
          v.tone('triangle', 1567.98 * p, t, 0.16, 0.002, 0.03, 0.06);
          v.tone('triangle', 2093 * p, t + 0.07, 0.16, 0.002, 0.05, 0.12);
          v.tone('sine', 4186 * p, t + 0.07, 0.04, 0.002, 0, 0.08);
          break;
        case 'whoosh': {
          const n = v.noise(K, t, t + 0.6, 1);
          const bp = v.filter('bandpass', 300, 1.2);
          bp.frequency.setValueAtTime(300 * p, t);
          bp.frequency.exponentialRampToValueAtTime(1800 * p, t + 0.15);
          bp.frequency.exponentialRampToValueAtTime(500 * p, t + 0.4);
          const g = v.gain(0);
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(0.5, t + 0.15);
          g.gain.setTargetAtTime(0, t + 0.16, 0.08);
          n.connect(bp); bp.connect(g); g.connect(v.out);
          break;
        }
        default:
          v.tone('sine', 400 * p, t, 0.2, 0.002, 0, 0.03);
      }
      this._finish(v);
    } catch (e) {
      console.warn('[AudioEngine] playAt error', name, e);
    }
  }

  // ======================================================================= ambient one-shots

  _ambVoice(pan) {
    const v = this._voice(this.ambient, this._ambVoices);
    if (this.ctx.createStereoPanner) {
      const sp = this.ctx.createStereoPanner();
      sp.pan.value = clamp(pan, -1, 1);
      v.nodes.push(sp);
      v.out.disconnect();
      v.out.connect(sp);
      sp.connect(this.ambient);
      v.panner = sp;
    }
    return v;
  }

  _ambTraffic() {
    const dir = Math.random() < 0.5 ? -1 : 1;
    const v = this._ambVoice(-dir * 0.9);
    const t = v.t;
    const dur = rand(1.8, 3.4);
    const mid = t + dur * rand(0.4, 0.6);
    const peak = rand(0.06, 0.15);
    if (v.panner) {
      v.panner.pan.setValueAtTime(-dir * 0.9, t);
      v.panner.pan.linearRampToValueAtTime(dir * 0.9, t + dur);
    }
    const n = v.noise(this.pink, t, t + dur + 0.1, 1);
    const bp = v.filter('bandpass', 250, 0.7);
    bp.frequency.setValueAtTime(250, t);
    bp.frequency.linearRampToValueAtTime(rand(600, 900), mid);
    bp.frequency.linearRampToValueAtTime(280, t + dur);
    const g = v.gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, mid);
    g.gain.linearRampToValueAtTime(0, t + dur);
    n.connect(bp); bp.connect(g); g.connect(v.out);
    const f = rand(55, 95);
    const o = v.osc('sawtooth', f * 1.05, t, t + dur + 0.1);
    o.frequency.setValueAtTime(f * 1.05, mid - 0.2);
    o.frequency.linearRampToValueAtTime(f * 0.93, mid + 0.2);
    const lp = v.filter('lowpass', 280, 1);
    const og = v.gain(0);
    og.gain.setValueAtTime(0, t);
    og.gain.linearRampToValueAtTime(peak * 0.5, mid);
    og.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(lp); lp.connect(og); og.connect(v.out);
    this._finish(v);
  }

  _ambHorn() {
    const v = this._ambVoice(rand(-0.9, 0.9));
    const t = v.t;
    const lp = v.filter('lowpass', 1100, 1);
    lp.connect(v.out);
    const f = rand(330, 470);
    const hold = Math.random() < 0.4 ? 0.12 : rand(0.25, 0.6);
    v.tone('sawtooth', f, t, 0.035, 0.01, hold, 0.03, lp);
    v.tone('sawtooth', f * 1.26, t, 0.03, 0.01, hold, 0.03, lp);
    if (hold < 0.2) {
      v.tone('sawtooth', f, t + 0.2, 0.035, 0.01, hold, 0.03, lp);
      v.tone('sawtooth', f * 1.26, t + 0.2, 0.03, 0.01, hold, 0.03, lp);
    }
    this._finish(v);
  }

  _ambGull() {
    const v = this._ambVoice(rand(-0.8, 0.8));
    const bp = v.filter('bandpass', 1700, 1.5);
    bp.connect(v.out);
    let t = v.t;
    const calls = Math.floor(rand(2, 5));
    const base = rand(0.85, 1.15);
    const o = v.osc('triangle', 900 * base, t, t + calls * 0.4 + 0.5);
    const g = v.gain(0);
    o.connect(g); g.connect(bp);
    for (let i = 0; i < calls; i++) {
      const fall = 1 - i * 0.06;
      o.frequency.setValueAtTime(900 * base * fall, t);
      o.frequency.exponentialRampToValueAtTime(1750 * base * fall, t + 0.06);
      o.frequency.exponentialRampToValueAtTime(1150 * base * fall, t + 0.28);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.04);
      g.gain.setTargetAtTime(0, t + 0.18, 0.05);
      t += rand(0.3, 0.42);
    }
    this._finish(v);
  }

  _ambBird() {
    const v = this._ambVoice(rand(-0.9, 0.9));
    let t = v.t;
    const syl = Math.floor(rand(3, 9));
    const o = v.osc('sine', 3000, t, t + syl * 0.12 + 0.3);
    const g = v.gain(0);
    o.connect(g); g.connect(v.out);
    const f0 = rand(2400, 4200);
    const up = Math.random() < 0.5;
    for (let i = 0; i < syl; i++) {
      const len = rand(0.04, 0.08);
      const a = f0 * rand(0.9, 1.1);
      const b = up ? a * rand(1.2, 1.6) : a * rand(0.6, 0.85);
      o.frequency.setValueAtTime(a, t);
      o.frequency.exponentialRampToValueAtTime(b, t + len);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.03, t + 0.008);
      g.gain.setTargetAtTime(0, t + len * 0.7, 0.01);
      t += len + rand(0.02, 0.06);
    }
    this._finish(v);
  }

  _ambClank() {
    const v = this._ambVoice(rand(-0.9, 0.9));
    const t = v.t;
    const lp = v.filter('lowpass', 2500, 0.7);
    lp.connect(v.out);
    for (const f of [rand(280, 340), rand(470, 560), rand(780, 920)]) v.tone('triangle', f, t, 0.03, 0.001, 0, rand(0.08, 0.25), lp);
    v.burst(this.white, t, 0.05, 0.001, 0, 0.015, ['highpass', 2000], lp);
    this._finish(v);
  }

  _ambThunder() {
    const v = this._ambVoice(rand(-0.6, 0.6));
    const close = Math.random() < 0.35;
    const t = v.t + (close ? 0 : rand(0.2, 1.5));
    const dur = rand(3.5, 6);
    if (close) v.burst(this.white, t, 0.3, 0.002, 0.02, 0.08, ['highpass', 1500]);
    const n = v.noise(this.brown, t, t + dur + 0.5, rand(0.5, 0.8));
    const lp = v.filter('lowpass', close ? 900 : 500, 0.8);
    lp.frequency.setValueAtTime(close ? 900 : 500, t);
    lp.frequency.exponentialRampToValueAtTime(90, t + dur);
    const sh = v.shaper(2);
    const g = v.gain(0);
    const peak = close ? 0.7 : 0.4;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + (close ? 0.03 : 0.4));
    let tt = t + 0.4;
    while (tt < t + dur * 0.7) {
      g.gain.linearRampToValueAtTime(peak * rand(0.35, 1) * (1 - (tt - t) / dur), tt);
      tt += rand(0.2, 0.6);
    }
    g.gain.setTargetAtTime(0, tt, dur * 0.15);
    n.connect(lp); lp.connect(sh); sh.connect(g); g.connect(v.out);
    this._finish(v);
  }

  // ======================================================================= sirens

  setSiren(id, pos) {
    if (!this.ready) return;
    try {
      const ex = this._sirens.get(id);
      if (!pos) {
        if (ex) this._removeSiren(id, ex);
        return;
      }
      let s = ex;
      if (!s) {
        if (this._sirens.size >= MAX_SIRENS) return;
        s = this._createSiren();
        this._sirens.set(id, s);
      }
      setPannerPos(s.panner, num(pos.x, 0), num(pos.y, 0), num(pos.z, 0));
    } catch (e) {
      console.warn('[AudioEngine] setSiren error', e);
    }
  }

  stopAllSirens() {
    for (const [id, s] of this._sirens) this._removeSiren(id, s);
  }

  _createSiren() {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const base = rand(920, 1000);
    const o1 = ctx.createOscillator();
    o1.type = 'square';
    o1.frequency.value = base;
    const o2 = ctx.createOscillator();
    o2.type = 'sawtooth';
    o2.frequency.value = base;
    o2.detune.value = 18;
    const lfo = ctx.createOscillator();
    lfo.type = 'triangle';
    lfo.frequency.value = 0.22;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 360;
    lfo.connect(lfoG);
    lfoG.connect(o1.frequency);
    lfoG.connect(o2.frequency);
    const g1 = ctx.createGain(); g1.gain.value = 0.5;
    const g2 = ctx.createGain(); g2.gain.value = 0.35;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1400;
    bp.Q.value = 0.7;
    const out = ctx.createGain();
    out.gain.value = 0;
    out.gain.setTargetAtTime(0.2, now, 0.08);
    const panner = ctx.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'inverse';
    panner.refDistance = 12;
    panner.maxDistance = 400;
    panner.rolloffFactor = 1;
    o1.connect(g1); o2.connect(g2);
    g1.connect(bp); g2.connect(bp);
    bp.connect(out); out.connect(panner); panner.connect(this.sfx);
    o1.start(); o2.start(); lfo.start();
    return {
      o1, o2, lfo, lfoG, out, panner,
      nodes: [o1, o2, lfo, lfoG, g1, g2, bp, out, panner],
      mode: 0,
      timer: rand(3, 6),
      base,
    };
  }

  _removeSiren(id, s) {
    this._sirens.delete(id);
    try {
      const now = this.ctx.currentTime;
      s.out.gain.cancelScheduledValues(now);
      s.out.gain.setTargetAtTime(0, now, 0.05);
      for (const o of [s.o1, s.o2, s.lfo]) { try { o.stop(now + 0.35); } catch (e) { /* ignore */ } }
      setTimeout(() => {
        for (const n of s.nodes) { try { n.disconnect(); } catch (e) { /* ignore */ } }
      }, 500);
    } catch (e) { /* ignore */ }
  }

  _updateSirens(dt, now) {
    if (!this._sirens.size) return;
    for (const s of this._sirens.values()) {
      s.timer -= dt;
      if (s.timer <= 0) {
        s.mode = s.mode ? 0 : 1;
        s.timer = s.mode ? rand(2.5, 4) : rand(4, 7);
        // 0 = wail (slow sweep), 1 = yelp (fast sweep)
        s.lfo.frequency.setTargetAtTime(s.mode ? 3.3 : 0.22, now, 0.04);
        s.lfoG.gain.setTargetAtTime(s.mode ? 320 : 360, now, 0.04);
      }
    }
  }

  // ======================================================================= radio

  setRadioOn(on) {
    this._radioOn = !!on;
    if (!this.ready) return;
    try {
      const now = this.ctx.currentTime;
      const g = this._radioIn.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(this._radioOn ? 1 : 0, now + 0.5);
      if (this._radioOffTimer) {
        clearTimeout(this._radioOffTimer);
        this._radioOffTimer = null;
      }
      if (this._radioOn) {
        if (!this._paused) this.radio.setActive(true);
      } else {
        this.radio.stopVoice();
        this._radioOffTimer = setTimeout(() => {
          this._radioOffTimer = null;
          if (!this._radioOn) this.radio.setActive(false);
        }, 600);
      }
    } catch (e) {
      console.warn('[AudioEngine] setRadioOn error', e);
    }
  }

  nextStation() {
    const n = this.radio.stations.length;
    const i = this._stationIndex;
    return this._tune(i < 0 ? 0 : i + 1 >= n ? -1 : i + 1);
  }

  prevStation() {
    const n = this.radio.stations.length;
    const i = this._stationIndex;
    return this._tune(i < 0 ? n - 1 : i - 1);
  }

  setStation(i) {
    return this._tune(i);
  }

  _tune(i) {
    this._stationIndex = i;
    try {
      this.radio.setStation(i);
      if (this.ready && i >= 0 && this._radioOn && !this._paused) this.radio.setActive(true);
    } catch (e) {
      console.warn('[AudioEngine] station error', e);
    }
    return this.stationName;
  }

  get stationName() {
    return this.radio ? this.radio.stationName : 'Rádio Desligado';
  }

  get stationIndex() {
    return this._stationIndex;
  }

  setVoiceEnabled(on) {
    try { this.radio.setVoiceEnabled(on); } catch (e) { /* ignore */ }
  }

  // ======================================================================= teardown

  dispose() {
    try {
      this.stopAllSirens();
      this.radio.dispose();
      for (const v of this._voices.slice()) v.dispose();
      for (const v of this._ambVoices.slice()) v.dispose();
      if (this._gestureHandler && typeof window !== 'undefined') {
        window.removeEventListener('pointerdown', this._gestureHandler, true);
        window.removeEventListener('keydown', this._gestureHandler, true);
        window.removeEventListener('touchend', this._gestureHandler, true);
      }
      if (this.ctx) this.ctx.close();
    } catch (e) { /* ignore */ }
    this._ready = false;
  }
}

export default AudioEngine;
