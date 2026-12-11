// SOLARA HEAT — procedural car radio.
// Every note here is synthesized live with the Web Audio API: no samples, no network.
//
// Three stations, each with its own generative "composer":
//   0 Solara FM 98.1  — synthwave / outrun
//   1 Rádio Maré 89.5 — bossa nova / lo-fi
//   2 Pulso 101.3     — tropical house
//
// Songs are generated from a seeded PRNG (key, progression, motifs, arrangement),
// played with a lookahead scheduler, and separated by a short station-ID jingle
// (and, occasionally, a pt-BR DJ line through speechSynthesis).

const LOOKAHEAD = 0.15; // seconds scheduled ahead of ctx.currentTime
const TICK_MS = 25;

const SCALES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
};

const STATIONS = [
  { name: 'Solara FM 98.1', freq: 98.1, genre: 'Synthwave', color: '#ff3fa4' },
  { name: 'Rádio Maré 89.5', freq: 89.5, genre: 'Bossa Nova / Lo-fi', color: '#3fd6c8' },
  { name: 'Pulso 101.3', freq: 101.3, genre: 'Tropical House', color: '#ffb627' },
];

// Per-station "car radio" voicing of the master chain.
const STATION_FX = [
  { lp: 8500, trim: 0.95, reverb: 0.55, crackle: 0 },
  { lp: 5600, trim: 0.6, reverb: 0.5, crackle: 0.05 },
  { lp: 11000, trim: 0.66, reverb: 0.35, crackle: 0 },
];

// Original, fictional DJ lines (pt-BR). Brands and places are invented for Porto Solara.
const DJ_LINES = [
  [
    'Você está ouvindo Solara FM, noventa e oito ponto um. O sol nunca se põe em Porto Solara.',
    'Solara FM. Trânsito pesado na Avenida Beira-Mar, mas com essa trilha, quem se importa?',
    'Oficina Neon: seu carro brilhando mais que o pôr do sol. Rua das Palmeiras, número oitenta e oito.',
    'Noventa e oito ponto um. Synthwave a noite inteira, direto do alto do Morro do Farol.',
    'Refrigerante Coco Bravo. Gelado, doce e um pouquinho perigoso. Coco Bravo, o sabor do verão.',
    'Previsão para Porto Solara: calor, neon e muita velocidade. Fique ligado na Solara FM.',
  ],
  [
    'Rádio Maré, oitenta e nove e meio. Relaxa, que a maré está boa.',
    'Boa noite, Porto Solara. Aqui é a Rádio Maré, a trilha sonora da sua orla.',
    'Café Brisa do Cais: o melhor cafezinho da cidade, servido com vista para o mar.',
    'Notícia da cidade: a feira de artesanato da Praia Dourada volta neste fim de semana.',
    'Rádio Maré. Música boa, devagarinho, como uma tarde de domingo.',
    'Pousada Concha Azul: acorde com o barulho das ondas. Diga que ouviu na Rádio Maré.',
  ],
  [
    'Pulso, cento e um ponto três! A batida que não para em Porto Solara!',
    'Hoje tem festa no Galpão Vinte e Dois, na zona portuária. Pulso cento e um ponto três apresenta.',
    'Energético Raio Tropical: para quem não sabe a hora de parar.',
    'Atenção, motoristas: a polícia está de olho na Via Expressa. Dirija com estilo, e com cuidado.',
    'Pulso. Cento e um ponto três. Aumenta o volume e abaixa os vidros!',
    'Academia Corpo de Verão: três meses pelo preço de dois. Só em Porto Solara.',
  ],
];

const OFF_NAME = 'Rádio Desligado';

// ---------------------------------------------------------------------------
// helpers

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Rng {
  constructor(seed) { this.f = mulberry32(seed); }
  next() { return this.f(); }
  range(a, b) { return a + (b - a) * this.f(); }
  int(a, b) { return a + Math.floor(this.f() * (b - a + 1)); }
  pick(arr) { return arr[Math.floor(this.f() * arr.length)]; }
  chance(p) { return this.f() < p; }
  weighted(items, weights) {
    let total = 0;
    for (let i = 0; i < weights.length; i++) total += weights[i];
    let r = this.f() * total;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }
}

function fold(m, lo, hi) {
  while (m < lo) m += 12;
  while (m >= hi) m -= 12;
  return m;
}

function degToMidi(song, deg, offset = 0) {
  const o = Math.floor(deg / 7);
  const i = deg - o * 7;
  return song.root + offset + song.scale[i] + 12 * o;
}

const CHORD_RELS = [-3, 0, 2, 4, 7, 9];

function nearestChordTone(rel, rng) {
  const near = CHORD_RELS.filter((c) => Math.abs(c - rel) <= 3);
  if (near.length) return rng.pick(near);
  let best = 0;
  for (const c of CHORD_RELS) if (Math.abs(c - rel) < Math.abs(best - rel)) best = c;
  return best;
}

// A 2-bar (32 sixteenth) motif. Pitches are stored relative to the current chord
// root (in scale degrees) so that the motif follows the harmony when repeated.
function genMotif(rng, cfg) {
  const notes = [];
  let pos = rng.chance(cfg.pickup || 0.25) ? 2 : 0;
  let rel = rng.pick([0, 2, 4]);
  while (pos < 31) {
    const d = rng.weighted(cfg.durs, cfg.weights);
    if (!rng.chance(cfg.rest) || notes.length === 0) {
      const strong = pos % 8 === 0;
      const medium = pos % 4 === 0;
      if (strong || (medium && rng.chance(0.6))) rel = nearestChordTone(rel, rng);
      else rel = clamp(rel + rng.pick([-1, 1, 1, -1, 2, -2]), -3, 9);
      notes.push({ s: pos, len: Math.min(d, 32 - pos), rel, vel: strong ? 1 : medium ? 0.85 : 0.72 });
    }
    pos += d;
  }
  return notes;
}

function varyMotif(motif, kind, rng) {
  if (kind === 0) return motif;
  const out = motif.map((n) => ({ s: n.s, len: n.len, rel: n.rel, vel: n.vel }));
  if (kind === 1) {
    // answer phrase: change the tail
    for (let i = Math.max(0, out.length - 2); i < out.length; i++) {
      const n = out[i];
      n.rel = n.s % 8 === 0 ? nearestChordTone(n.rel + rng.pick([-2, 2]), rng) : clamp(n.rel + rng.pick([-1, 1, 2]), -3, 9);
    }
    return out;
  }
  // cadence: resolve to the chord root, long note
  const kept = out.filter((n) => n.s < 24);
  if (kept.length) {
    const last = kept[kept.length - 1];
    last.len = Math.min(last.len, 24 - last.s);
  }
  kept.push({ s: 24, len: 8, rel: rng.pick([0, 0, 7]), vel: 1 });
  return kept;
}

function buildSections(defs) {
  const sections = [];
  let start = 0;
  for (const d of defs) {
    const layers = {};
    for (const l of d.layers.split(/\s+/)) if (l) layers[l] = true;
    sections.push({ name: d.name, bars: d.bars, start, prog: d.prog, motif: d.motif || 'A', layers });
    start += d.bars;
  }
  return { sections, bars: start };
}

// ---------------------------------------------------------------------------

export class Radio {
  constructor(ctx, destination) {
    this.ctx = ctx || null;
    this.destination = destination || null;
    this.stations = STATIONS.map((s) => ({ ...s }));
    this.index = 0;
    this.active = false;
    this.voiceEnabled = true;
    this.voiceVolume = 0.5;

    this._song = null;
    this._songCount = 0;
    this._songsSinceVoice = 0;
    this._nextVoiceIn = 2;
    this._timer = null;
    this._offAt = 0;
    this._seedBase = (Math.random() * 0x7fffffff) >>> 0;
    this._speaking = false;
    this._voiceTimer = null;
    this._lastLine = [-1, -1, -1];
    this._crackleSrc = null;
    this._ok = false;

    if (this.ctx) {
      try {
        this._build();
        this._ok = true;
      } catch (e) {
        console.warn('[Radio] init failed, radio disabled:', e);
        this._ok = false;
      }
    }
  }

  get stationName() {
    return this.index >= 0 && this.stations[this.index] ? this.stations[this.index].name : OFF_NAME;
  }

  get station() {
    return this.index >= 0 ? this.stations[this.index] : null;
  }

  // ---------------------------------------------------------------- graph

  _build() {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;

    // shared noise (1s white) and vinyl crackle (4s sparse clicks)
    this.noiseBuf = ctx.createBuffer(1, sr, sr);
    const nd = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

    this.crackleBuf = ctx.createBuffer(1, sr * 4, sr);
    const cd = this.crackleBuf.getChannelData(0);
    for (let i = 0; i < cd.length; i++) cd[i] = (Math.random() * 2 - 1) * 0.015;
    const pops = 4 * 14;
    for (let k = 0; k < pops; k++) {
      const p = Math.floor(Math.random() * (cd.length - 200));
      const amp = 0.2 + Math.random() * 0.8;
      const len = 4 + Math.floor(Math.random() * 40);
      for (let j = 0; j < len; j++) cd[p + j] += (Math.random() * 2 - 1) * amp * Math.pow(1 - j / len, 2);
    }

    // master chain: mix -> hp -> lp -> comp -> stationGain -> duck -> out -> destination
    this.out = ctx.createGain();
    this.out.gain.value = 1;
    if (this.destination) this.out.connect(this.destination);

    this.duck = ctx.createGain();
    this.duck.connect(this.out);
    this.stationGain = ctx.createGain();
    this.stationGain.gain.value = 0;
    this.stationGain.connect(this.duck);

    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -20;
    this.comp.knee.value = 12;
    this.comp.ratio.value = 3.5;
    this.comp.attack.value = 0.008;
    this.comp.release.value = 0.22;
    this.comp.connect(this.stationGain);

    this.lp = ctx.createBiquadFilter();
    this.lp.type = 'lowpass';
    this.lp.frequency.value = 9000;
    this.lp.Q.value = 0.5;
    this.lp.connect(this.comp);

    this.hp = ctx.createBiquadFilter();
    this.hp.type = 'highpass';
    this.hp.frequency.value = 45;
    this.hp.Q.value = 0.7;
    this.hp.connect(this.lp);

    this.mix = ctx.createGain();
    this.mix.gain.value = 0.8;
    this.mix.connect(this.hp);

    // side-chain "pump" bus (pads / bass ducked by the kick)
    this.pump = ctx.createGain();
    this.pump.connect(this.mix);

    // shared light reverb
    this.revSend = ctx.createGain();
    this.conv = ctx.createConvolver();
    this.conv.buffer = this._makeImpulse(1.7, 2.6);
    this.revReturn = ctx.createGain();
    this.revReturn.gain.value = 0.55;
    this.revSend.connect(this.conv);
    this.conv.connect(this.revReturn);
    this.revReturn.connect(this.mix);

    // tempo delay (dotted 8th)
    this.dlySend = ctx.createGain();
    this.delay = ctx.createDelay(2);
    this.delay.delayTime.value = 0.4;
    this.dlyFilter = ctx.createBiquadFilter();
    this.dlyFilter.type = 'lowpass';
    this.dlyFilter.frequency.value = 2600;
    this.dlyFb = ctx.createGain();
    this.dlyFb.gain.value = 0.33;
    this.dlyReturn = ctx.createGain();
    this.dlyReturn.gain.value = 0.35;
    this.dlySend.connect(this.delay);
    this.delay.connect(this.dlyFilter);
    this.dlyFilter.connect(this.dlyFb);
    this.dlyFb.connect(this.delay);
    this.dlyFilter.connect(this.dlyReturn);
    this.dlyReturn.connect(this.mix);

    // slow tape "wow" LFO (lo-fi station), routed to oscillator detune
    this.wow = ctx.createOscillator();
    this.wow.frequency.value = 0.55;
    this.wowGain = ctx.createGain();
    this.wowGain.gain.value = 0;
    this.wow.connect(this.wowGain);
    this.wow.start();

    // tuning static goes after the station fader
    this.staticBus = ctx.createGain();
    this.staticBus.connect(this.duck);
  }

  _makeImpulse(seconds, decay) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lpState = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const n = Math.random() * 2 - 1;
        // darken progressively: one-pole lowpass whose coefficient falls with time
        const k = 0.9 - 0.75 * t;
        lpState += k * (n - lpState);
        d[i] = lpState * Math.pow(1 - t, decay) * (i < 0.01 * ctx.sampleRate ? i / (0.01 * ctx.sampleRate) : 1);
      }
    }
    return buf;
  }

  // ---------------------------------------------------------------- public API

  setStation(i) {
    const n = this.stations.length;
    let idx = typeof i === 'number' && isFinite(i) ? Math.floor(i) : -1;
    if (idx >= n || idx < -1) idx = -1;
    const changed = idx !== this.index;
    this.index = idx;
    if (!this._ok) return this.stationName;
    try {
      this.stopVoice();
      this._stopCrackle();
      const now = this.ctx.currentTime;
      if (this.active) this._playStatic(now, idx < 0 ? 0.12 : 0.3);
      const g = this.stationGain.gain;
      g.cancelScheduledValues(now);
      g.setTargetAtTime(0, now, 0.02);
      if (idx < 0) {
        this._song = null;
        this._stopScheduler();
        return this.stationName;
      }
      if (changed || !this._song) this._song = null;
      this._applyStationFx(idx);
      if (this.active) {
        this._ensureSong(true);
        this._nextTime = now + 0.32;
        g.setTargetAtTime(STATION_FX[idx].trim, now + 0.3, 0.05);
        this._startCrackle();
        this._startScheduler();
      }
    } catch (e) {
      console.warn('[Radio] setStation error', e);
    }
    return this.stationName;
  }

  setActive(on) {
    on = !!on;
    if (!this._ok) {
      this.active = on;
      return;
    }
    if (on === this.active) {
      if (on) this._startScheduler();
      return;
    }
    this.active = on;
    try {
      const now = this.ctx.currentTime;
      if (!on) {
        this._offAt = now;
        this._stopScheduler();
        this.stopVoice();
        this._stopCrackle();
        this.stationGain.gain.cancelScheduledValues(now);
        this.stationGain.gain.setTargetAtTime(0, now, 0.05);
        return;
      }
      if (this.index < 0) return;
      // Live radio: the station kept playing while we were away.
      if (this._song && this._offAt > 0) {
        const elapsed = Math.max(0, now - this._offAt);
        this._advance(Math.floor(elapsed / this._song.stepDur));
      }
      this._applyStationFx(this.index);
      this._ensureSong(true);
      this._nextTime = now + 0.06;
      this.stationGain.gain.cancelScheduledValues(now);
      this.stationGain.gain.setTargetAtTime(STATION_FX[this.index].trim, now, 0.08);
      this._startCrackle();
      this._startScheduler();
    } catch (e) {
      console.warn('[Radio] setActive error', e);
    }
  }

  update() {
    if (!this._ok || !this.active || this.index < 0) return;
    this._tick();
  }

  setVoiceEnabled(on) {
    this.voiceEnabled = !!on;
    if (!this.voiceEnabled) this.stopVoice();
  }

  setVoiceVolume(v) {
    this.voiceVolume = clamp(Number(v) || 0, 0, 1);
  }

  stopVoice() {
    if (this._voiceTimer) {
      clearTimeout(this._voiceTimer);
      this._voiceTimer = null;
    }
    if (this._speaking) {
      this._speaking = false;
      try {
        if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
      } catch (e) { /* ignore */ }
    }
    this._unduck();
  }

  dispose() {
    this.setActive(false);
    try { this.wow.stop(); } catch (e) { /* ignore */ }
    try { this.out.disconnect(); } catch (e) { /* ignore */ }
    this._ok = false;
  }

  // ---------------------------------------------------------------- scheduler

  _startScheduler() {
    if (this._timer || !this._ok) return;
    this._timer = setInterval(() => {
      try { this._tick(); } catch (e) { console.warn('[Radio] tick error', e); this._stopScheduler(); }
    }, TICK_MS);
  }

  _stopScheduler() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }

  _tick() {
    if (!this.active || this.index < 0 || !this._song) return;
    const ctx = this.ctx;
    if (ctx.state !== 'running') return;
    const now = ctx.currentTime;
    // Recover from throttled timers (background tab): never burst-play missed notes.
    if (this._nextTime < now - 0.1) this._nextTime = now + 0.05;
    let guard = 0;
    while (this._nextTime < now + LOOKAHEAD && guard++ < 64) {
      this._playStep(this._nextTime);
      if (!this._song) return;
      this._nextTime += this._song.stepDur;
    }
  }

  _ensureSong(randomStart) {
    if (this._song && this._song.station === this.index) return;
    this._newSong(randomStart);
  }

  _newSong(randomStart = false) {
    const st = this.index;
    if (st < 0) return;
    this._songCount++;
    const seed = (this._seedBase + this._songCount * 104729 + st * 7919 + Math.floor(Math.random() * 1000)) >>> 0;
    const rng = new Rng(seed);
    const song = st === 0 ? this._makeSynthwave(rng) : st === 1 ? this._makeBossa(rng) : this._makeHouse(rng);
    song.station = st;
    song.stepDur = 60 / song.bpm / 4;
    song.songSteps = song.bars * 16;
    song.gapSteps = Math.ceil(3.2 / song.stepDur);
    song.totalSteps = song.songSteps + song.gapSteps;
    song.secByBar = [];
    for (const sec of song.sections) for (let b = 0; b < sec.bars; b++) song.secByBar.push(sec);
    song.lead = this._buildLead(song, rng);
    song.pos = 0;
    if (randomStart) {
      // tune in somewhere in the first half of a song, on a bar line
      song.pos = rng.int(0, Math.floor(song.bars / 2)) * 16;
    }
    this._song = song;
    try { this.delay.delayTime.setValueAtTime(song.stepDur * 3, this.ctx.currentTime); } catch (e) { /* ignore */ }
  }

  _advance(steps) {
    const song = this._song;
    if (!song || steps <= 0) return;
    song.pos += steps;
    if (song.pos >= song.totalSteps) {
      this._song = null;
      this._newSong(true);
    }
  }

  _playStep(t) {
    const song = this._song;
    const pos = song.pos;
    if (pos < song.songSteps) {
      const bar = pos >> 4;
      const s = pos & 15;
      const sec = song.secByBar[bar];
      const barInSec = bar - sec.start;
      const tt = s & 1 ? t + song.swing * song.stepDur : t;
      if (song.station === 0) this._swStep(song, sec, bar, s, tt, barInSec);
      else if (song.station === 1) this._bnStep(song, sec, bar, s, tt, barInSec);
      else this._thStep(song, sec, bar, s, tt, barInSec);
    } else if (pos === song.songSteps) {
      this._jingle(song.station, t + 0.25);
      this._maybeDJ();
    }
    song.pos++;
    if (song.pos >= song.totalSteps) this._newSong(false);
  }

  _chordAt(sec, barInSec, s) {
    const c = sec.prog[barInSec % sec.prog.length];
    return c.length > 1 && s >= 8 ? c[1] : c[0];
  }

  _buildLead(song, rng) {
    const map = new Map();
    const motifs = { A: song.motifA, B: song.motifB };
    for (const sec of song.sections) {
      if (!sec.layers.lead) continue;
      const base = motifs[sec.motif] || song.motifA;
      for (let b = 0; b + 1 < sec.bars; b += 2) {
        const rep = (b / 2) % 4;
        const kind = rep === 1 ? 1 : rep === 3 ? 2 : 0;
        const m = varyMotif(base, kind, rng);
        for (const n of m) {
          const barInSec = b + (n.s >> 4);
          const chord = this._chordAt(sec, barInSec, n.s & 15);
          const midi = fold(degToMidi(song, chord + n.rel, 12), song.leadLo, song.leadHi);
          map.set((sec.start + b) * 16 + n.s, { midi, len: n.len, vel: n.vel });
        }
      }
    }
    return map;
  }

  _applyStationFx(idx) {
    const fx = STATION_FX[idx];
    if (!fx) return;
    const now = this.ctx.currentTime;
    this.lp.frequency.setTargetAtTime(fx.lp, now, 0.05);
    this.revReturn.gain.setTargetAtTime(fx.reverb, now, 0.05);
    this.wowGain.gain.setTargetAtTime(idx === 1 ? 9 : 0, now, 0.1);
  }

  _startCrackle() {
    if (this._crackleSrc || this.index < 0) return;
    const lvl = STATION_FX[this.index].crackle;
    if (!lvl) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.crackleBuf;
    src.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1200;
    const g = ctx.createGain();
    g.gain.value = 0;
    g.gain.setTargetAtTime(lvl, ctx.currentTime, 0.3);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.mix);
    src.start();
    this._crackleSrc = { src, nodes: [src, hp, g], g };
  }

  _stopCrackle() {
    const c = this._crackleSrc;
    if (!c) return;
    this._crackleSrc = null;
    try {
      const now = this.ctx.currentTime;
      c.g.gain.setTargetAtTime(0, now, 0.03);
      c.src.stop(now + 0.2);
      c.src.onended = () => c.nodes.forEach((n) => { try { n.disconnect(); } catch (e) { /* ignore */ } });
    } catch (e) { /* ignore */ }
  }

  // ---------------------------------------------------------------- node helpers

  _osc(type, freq, t, end) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.start(t);
    o.stop(end);
    return o;
  }

  _noise(t, end, rate = 1) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noiseBuf;
    s.loop = true;
    s.playbackRate.value = rate;
    s.start(t, Math.random() * 0.9);
    s.stop(end);
    return s;
  }

  _filter(type, f, q = 0.7) {
    const b = this.ctx.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    return b;
  }

  _gain(v = 0) {
    const g = this.ctx.createGain();
    g.gain.value = v;
    return g;
  }

  // dispose all nodes when the (last-stopping) source ends
  _done(src, nodes, wowTargets) {
    src.onended = () => {
      for (const n of nodes) { try { n.disconnect(); } catch (e) { /* ignore */ } }
      if (wowTargets) for (const p of wowTargets) { try { this.wowGain.disconnect(p); } catch (e) { /* ignore */ } }
    };
  }

  _send(node, rev, dly) {
    if (rev > 0) {
      const g = this._gain(rev);
      node.connect(g);
      g.connect(this.revSend);
      return g;
    }
    if (dly > 0) {
      const g = this._gain(dly);
      node.connect(g);
      g.connect(this.dlySend);
      return g;
    }
    return null;
  }

  _sends(node, rev, dly, list) {
    if (rev > 0) { const g = this._send(node, rev, 0); list.push(g); }
    if (dly > 0) { const g = this._send(node, 0, dly); list.push(g); }
  }

  _pumpAt(t, depth = 0.25) {
    const g = this.pump.gain;
    g.setTargetAtTime(depth, t, 0.004);
    g.setTargetAtTime(1, t + 0.035, 0.09);
  }

  // ---------------------------------------------------------------- shared drums

  _kick(t, f0, f1, vel, decay, dest) {
    const o = this._osc('sine', f0, t, t + decay * 6 + 0.05);
    o.frequency.exponentialRampToValueAtTime(f1, t + 0.11);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.003);
    g.gain.setTargetAtTime(0, t + 0.02, decay);
    o.connect(g);
    g.connect(dest || this.mix);
    this._done(o, [o, g]);
  }

  _hat(t, vel, decay, hpFreq = 7500) {
    const end = t + decay * 6 + 0.02;
    const n = this._noise(t, end, 1);
    const hp = this._filter('highpass', hpFreq, 0.8);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel * 0.16, t + 0.002);
    g.gain.setTargetAtTime(0, t + 0.003, decay);
    n.connect(hp);
    hp.connect(g);
    g.connect(this.mix);
    this._done(n, [n, hp, g]);
  }

  _crash(t, vel = 1) {
    const end = t + 1.8;
    const n = this._noise(t, end, 1);
    const hp = this._filter('highpass', 5200, 0.5);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.09 * vel, t + 0.004);
    g.gain.setTargetAtTime(0, t + 0.01, 0.38);
    n.connect(hp);
    hp.connect(g);
    g.connect(this.mix);
    const nodes = [n, hp, g];
    this._sends(g, 0.4, 0, nodes);
    this._done(n, nodes);
  }

  // ================================================================ SYNTHWAVE

  _makeSynthwave(rng) {
    const scale = rng.chance(0.8) ? SCALES.minor : SCALES.dorian;
    const pc = rng.pick([9, 4, 2, 7, 0, 5, 11, 6]);
    const progs = [
      [[0], [5], [2], [6]],
      [[0], [5], [3], [4]],
      [[0], [3], [5], [6]],
      [[5], [6], [0], [0]],
      [[0], [6], [5], [6]],
      [[0], [2], [5], [6]],
      [[3], [4], [0], [0]],
      [[0], [5], [6], [4]],
    ];
    const pA = rng.pick(progs);
    let pB = rng.pick(progs);
    if (pB === pA) pB = progs[(progs.indexOf(pA) + 3) % progs.length];
    const { sections, bars } = buildSections([
      { name: 'intro', bars: 4, prog: pA, layers: 'pad arpF hat' },
      { name: 'A', bars: 8, prog: pA, layers: 'kick snare hat bass pad lead', motif: 'A' },
      { name: 'B', bars: 8, prog: pB, layers: 'kick snare hat openHat bass pad arp lead', motif: 'B' },
      { name: 'A', bars: 8, prog: pA, layers: 'kick snare hat openHat bass pad arp lead', motif: 'A' },
      { name: 'outro', bars: 4, prog: pA, layers: 'pad bass hat arpF final' },
    ]);
    const motifCfg = { durs: [2, 4, 3, 6, 1], weights: [5, 3, 2, 1, 1], rest: 0.22 };
    return {
      bpm: rng.int(100, 110),
      swing: 0,
      scale,
      root: 48 + pc,
      sections,
      bars,
      add7: rng.chance(0.5),
      bassStyle: rng.int(0, 2),
      arpPat: rng.pick([[0, 1, 2, 3, 2, 1, 0, 1], [0, 2, 1, 3, 0, 2, 1, 3], [0, 1, 2, 1, 3, 2, 1, 2]]),
      kickVar: rng.chance(0.5),
      motifA: genMotif(rng, motifCfg),
      motifB: genMotif(rng, { durs: [2, 1, 4, 3], weights: [5, 2, 2, 2], rest: 0.18, pickup: 0.5 }),
      leadLo: 62,
      leadHi: 86,
    };
  }

  _swStep(song, sec, bar, s, t, barInSec) {
    const L = sec.layers;
    const chord = this._chordAt(sec, barInSec, s);
    const lastBar = barInSec === sec.bars - 1;
    const sd = song.stepDur;
    const isFill = L.snare && lastBar && sec.name !== 'outro' && s >= 12;

    if (L.kick && barInSec === 0 && s === 0) this._crash(t, 1);
    if (L.kick && (s === 0 || s === 8 || (song.kickVar && s === 10 && (bar & 1)))) {
      this._kick(t, 140, 42, 0.95, 0.1);
      this._pumpAt(t, 0.22);
    }
    if (isFill) {
      this._swTom(t, [220, 180, 150, 120][s - 12]);
    } else if (L.snare && (s === 4 || s === 12)) {
      this._swSnare(t, 1);
    }
    if (L.hat && (s & 1) === 0 && !(sec.name === 'intro' && barInSec === 0)) {
      const open = L.openHat && (s === 6 || s === 14);
      this._hat(t, s % 4 === 2 ? 0.75 : 0.45, open ? 0.09 : 0.022, 7800);
    }

    const prog = sec.prog[barInSec % sec.prog.length];
    if (L.pad && (s === 0 || (s === 8 && prog.length > 1))) {
      const final = L.final && lastBar;
      const durBars = prog.length > 1 ? 0.5 : 1;
      const dur = final ? sd * 16 * 3 : sd * 16 * durBars;
      const degs = [chord, chord + 2, chord + 4];
      if (song.add7) degs.push(chord + 6);
      const midis = degs.map((d) => fold(degToMidi(song, d, 12), 53, 74));
      this._swPad(t, midis, dur);
    }

    if (L.bass && !(L.final && lastBar && s > 0)) {
      const root = fold(degToMidi(song, chord, -12), 31, 46);
      if (song.bassStyle === 0 && (s & 1) === 0) {
        this._swBass(t, root + (s % 4 === 2 ? 12 : 0), sd * 1.6, s % 4 === 0 ? 1 : 0.8);
      } else if (song.bassStyle === 1) {
        // gallop: x.xx
        const m = s % 4;
        if (m !== 1) this._swBass(t, root, sd * (m === 0 ? 1.7 : 0.85), m === 0 ? 1 : 0.75);
      } else if (song.bassStyle === 2 && (s & 1) === 0) {
        const fifth = fold(degToMidi(song, chord + 4, -12), 31, 50);
        const seq = [root, root + 12, fifth, root + 12];
        this._swBass(t, seq[(s >> 1) % 4], sd * 1.6, s % 4 === 0 ? 1 : 0.8);
      }
    }

    if (L.arp || L.arpF) {
      const tones = [chord, chord + 2, chord + 4, chord + 7];
      const d = tones[song.arpPat[s % 8]];
      const midi = fold(degToMidi(song, d, 12), 57, 82);
      const open = L.arp ? 0.6 + 0.4 * Math.sin((song.pos / 64) * Math.PI) : 0.12 + 0.25 * (barInSec / sec.bars);
      this._swArp(t, midi, s % 4 === 0 ? 1 : 0.7, open);
    }

    if (L.lead) {
      const n = song.lead.get(song.pos);
      if (n) this._swLead(t, n.midi, n.len * sd, n.vel);
    }
  }

  _swSnare(t, vel) {
    const end = t + 0.26;
    const n = this._noise(t, end, 1);
    const hp = this._filter('highpass', 700, 0.7);
    const lp = this._filter('lowpass', 7000, 0.5);
    const g = this._gain(0);
    // gated: loud sustain, then a hard (but click-free) cut
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.5 * vel, t + 0.002);
    g.gain.setTargetAtTime(0.22 * vel, t + 0.01, 0.05);
    g.gain.setTargetAtTime(0, t + 0.17, 0.012);
    n.connect(hp);
    hp.connect(lp);
    lp.connect(g);
    g.connect(this.mix);

    const o = this._osc('triangle', 210, t, end);
    o.frequency.exponentialRampToValueAtTime(150, t + 0.06);
    const og = this._gain(0);
    og.gain.setValueAtTime(0, t);
    og.gain.linearRampToValueAtTime(0.35 * vel, t + 0.002);
    og.gain.setTargetAtTime(0, t + 0.005, 0.035);
    o.connect(og);
    og.connect(this.mix);
    const nodes = [n, hp, lp, g, o, og];
    this._sends(g, 0.9, 0, nodes);
    this._done(n, nodes);
  }

  _swTom(t, f) {
    const end = t + 0.5;
    const o = this._osc('sine', f, t, end);
    o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.25);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.55, t + 0.003);
    g.gain.setTargetAtTime(0, t + 0.01, 0.09);
    o.connect(g);
    g.connect(this.mix);
    const nodes = [o, g];
    this._sends(g, 0.5, 0, nodes);
    this._done(o, nodes);
  }

  _swPad(t, midis, dur) {
    const end = t + dur + 1.2;
    const lp = this._filter('lowpass', 700, 1.2);
    lp.frequency.setValueAtTime(700, t);
    lp.frequency.linearRampToValueAtTime(2000, t + Math.min(dur * 0.6, 2));
    lp.frequency.setTargetAtTime(900, t + dur * 0.6, dur * 0.3);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 0.35);
    g.gain.setValueAtTime(1, t + dur);
    g.gain.setTargetAtTime(0, t + dur, 0.25);
    lp.connect(g);
    g.connect(this.pump);
    const nodes = [lp, g];
    let last = null;
    for (const m of midis) {
      const f = mtof(m);
      for (const det of [-9, 8]) {
        const o = this._osc('sawtooth', f, t, end);
        o.detune.value = det;
        const og = this._gain(0.032);
        o.connect(og);
        og.connect(lp);
        nodes.push(o, og);
        last = o;
      }
    }
    this._sends(g, 0.45, 0, nodes);
    if (last) this._done(last, nodes);
  }

  _swBass(t, midi, dur, vel) {
    const end = t + dur + 0.3;
    const f = mtof(midi);
    const o1 = this._osc('sawtooth', f, t, end);
    const o2 = this._osc('square', f * 0.5, t, end);
    const lp = this._filter('lowpass', 2000, 5);
    lp.frequency.setValueAtTime(2200 * vel, t);
    lp.frequency.setTargetAtTime(260, t + 0.005, 0.07);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.24 * vel, t + 0.004);
    g.gain.setTargetAtTime(0.16 * vel, t + 0.01, 0.1);
    g.gain.setTargetAtTime(0, t + dur, 0.03);
    const sub = this._gain(0.5);
    o1.connect(lp);
    o2.connect(sub);
    sub.connect(lp);
    lp.connect(g);
    g.connect(this.mix);
    this._done(o1, [o1, o2, sub, lp, g]);
  }

  _swArp(t, midi, vel, open) {
    const end = t + 0.45;
    const o = this._osc('square', mtof(midi), t, end);
    const lp = this._filter('lowpass', 600 + open * 3200, 3);
    lp.frequency.setTargetAtTime(400, t + 0.01, 0.06);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.055 * vel, t + 0.003);
    g.gain.setTargetAtTime(0, t + 0.01, 0.06);
    o.connect(lp);
    lp.connect(g);
    g.connect(this.mix);
    const nodes = [o, lp, g];
    this._sends(g, 0, 0.5, nodes);
    this._done(o, nodes);
  }

  _swLead(t, midi, dur, vel) {
    const end = t + dur + 0.6;
    const f = mtof(midi);
    const o1 = this._osc('sawtooth', f, t, end);
    const o2 = this._osc('square', f, t, end);
    o2.detune.value = 7;
    const vib = this._osc('sine', 5.6, t, end);
    const vg = this._gain(0);
    vg.gain.setValueAtTime(0, t);
    vg.gain.linearRampToValueAtTime(0, t + 0.18);
    vg.gain.linearRampToValueAtTime(f * 0.007, t + 0.45);
    vib.connect(vg);
    vg.connect(o1.frequency);
    vg.connect(o2.frequency);
    const lp = this._filter('lowpass', 1400, 1.5);
    lp.frequency.setValueAtTime(1400, t);
    lp.frequency.linearRampToValueAtTime(3600, t + 0.04);
    lp.frequency.setTargetAtTime(2400, t + 0.05, 0.2);
    const g = this._gain(0);
    const peak = 0.085 * vel;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.015);
    g.gain.setTargetAtTime(peak * 0.75, t + 0.02, 0.15);
    g.gain.setValueAtTime(peak * 0.75, t + Math.max(0.03, dur - 0.02));
    g.gain.setTargetAtTime(0, t + Math.max(0.03, dur - 0.02), 0.1);
    const mixg = this._gain(0.5);
    o1.connect(mixg);
    o2.connect(mixg);
    mixg.connect(lp);
    lp.connect(g);
    g.connect(this.mix);
    const nodes = [o1, o2, vib, vg, mixg, lp, g];
    this._sends(g, 0.3, 0.4, nodes);
    this._done(o1, nodes);
  }

  // ================================================================ BOSSA / LO-FI

  _makeBossa(rng) {
    const dorian = rng.chance(0.25);
    const scale = dorian ? SCALES.dorian : SCALES.major;
    const pc = rng.pick([5, 7, 2, 0, 10, 3, 9]);
    const majorProgs = [
      [[1], [4], [0], [0]],
      [[0], [5], [1], [4]],
      [[2], [5], [1], [4]],
      [[0], [3], [2, 5], [1, 4]],
      [[3], [2], [1], [4]],
      [[0], [1], [2], [1, 4]],
    ];
    const dorianProgs = [
      [[0], [3], [0], [3]],
      [[0], [0], [6], [6]],
      [[0], [3], [6], [4]],
    ];
    const progs = dorian ? dorianProgs : majorProgs;
    const pA = rng.pick(progs);
    let pB = rng.pick(progs);
    if (pB === pA) pB = progs[(progs.indexOf(pA) + 1) % progs.length];
    const { sections, bars } = buildSections([
      { name: 'intro', bars: 2, prog: pA, layers: 'ep shaker' },
      { name: 'A', bars: 8, prog: pA, layers: 'ep shaker rim kick bass lead', motif: 'A' },
      { name: 'B', bars: 8, prog: pB, layers: 'ep shaker rim kick walk lead', motif: 'B' },
      { name: 'A', bars: 8, prog: pA, layers: 'ep shaker rim kick bass lead', motif: 'A' },
      { name: 'outro', bars: 2, prog: [[0]], layers: 'ep shaker bass final' },
    ]);
    const motifCfg = { durs: [2, 3, 4, 6, 8], weights: [4, 4, 3, 2, 1], rest: 0.25, pickup: 0.4 };
    return {
      bpm: rng.int(80, 90),
      swing: rng.range(0.12, 0.22),
      scale,
      root: 48 + pc,
      sections,
      bars,
      comp: rng.pick([
        [[0, 3, 6, 10, 13], [2, 6, 10, 12]],
        [[0, 6, 10], [3, 6, 12]],
        [[0, 3, 8, 11], [2, 6, 10, 14]],
      ]),
      motifA: genMotif(rng, motifCfg),
      motifB: genMotif(rng, { durs: [2, 3, 4, 6], weights: [3, 3, 3, 2], rest: 0.3, pickup: 0.6 }),
      leadLo: 64,
      leadHi: 84,
    };
  }

  _bnStep(song, sec, bar, s, t, barInSec) {
    const L = sec.layers;
    const sd = song.stepDur;
    const chord = this._chordAt(sec, barInSec, s);
    const lastBar = barInSec === sec.bars - 1;
    const finalChord = L.final && lastBar;

    if (L.shaker && !(finalChord && s > 4)) {
      const accent = s % 4 === 0 ? 0.9 : s % 4 === 2 ? 0.6 : 0.4;
      this._bnShaker(t, accent);
    }
    if (L.kick && (s === 0 || s === 8 || (s === 6 && (bar & 1)))) this._kick(t, 95, 48, s === 6 ? 0.35 : 0.55, 0.07);
    if (L.rim) {
      const pat = (bar & 1) === 0 ? [0, 3, 6, 10, 13] : [3, 6, 10, 12];
      if (pat.indexOf(s) >= 0) this._bnRim(t, s === 0 ? 1 : 0.8);
    }

    // e-piano comping with rootless 7th/9th voicings
    if (L.ep) {
      const pat = song.comp[bar & 1];
      const hit = finalChord ? s === 0 : pat.indexOf(s) >= 0;
      if (hit) {
        const degs = [chord + 2, chord + 4, chord + 6, chord + 8];
        const midis = degs.map((d) => fold(degToMidi(song, d, 12), 52, 72)).sort((a, b) => a - b);
        const len = finalChord ? sd * 16 * 2 : s === 0 || s === 8 ? sd * 5 : sd * 2.5;
        this._bnChord(t, midis, len, s === 0 ? 0.9 : 0.7);
      }
    }

    const root = fold(degToMidi(song, chord, -12), 36, 50);
    const fifth = degToMidi(song, chord + 4, -12);
    const fifthM = fifth - root > 7 ? fifth - 12 : fifth;
    if (L.bass) {
      if (finalChord) {
        if (s === 0) this._bnBass(t, root, sd * 16, 1);
      } else if (s === 0) this._bnBass(t, root, sd * 5.5, 1);
      else if (s === 6) this._bnBass(t, fifthM, sd * 1.8, 0.75);
      else if (s === 8) this._bnBass(t, fifthM, sd * 5.5, 0.9);
      else if (s === 14) this._bnBass(t, root, sd * 1.8, 0.7);
    } else if (L.walk && s % 4 === 0) {
      // walking bass: root, chord tone, fifth, chromatic approach to next root
      let m;
      if (s === 0) m = root;
      else if (s === 4) m = fold(degToMidi(song, chord + 2, -12), root, root + 12);
      else if (s === 8) m = fifthM < root ? fifthM + 12 : fifthM;
      else {
        const nextChord = this._chordAt(sec, (barInSec + 1) % sec.bars, 0);
        const nextRoot = fold(degToMidi(song, nextChord, -12), 36, 50);
        m = nextRoot + ((bar & 1) ? 1 : -1);
      }
      this._bnBass(t, m, sd * 3.6, s === 0 ? 1 : 0.8);
    }

    if (L.lead) {
      const n = song.lead.get(song.pos);
      if (n) this._bnLead(t, n.midi, n.len * sd, n.vel);
    }
  }

  _bnShaker(t, vel) {
    const end = t + 0.12;
    const n = this._noise(t, end, 1);
    const bp = this._filter('bandpass', 7800, 1.2);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.07 * vel, t + 0.012);
    g.gain.setTargetAtTime(0, t + 0.014, 0.018);
    n.connect(bp);
    bp.connect(g);
    g.connect(this.mix);
    this._done(n, [n, bp, g]);
  }

  _bnRim(t, vel) {
    const end = t + 0.1;
    const n = this._noise(t, end, 1);
    const bp = this._filter('bandpass', 2100, 4);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.35 * vel, t + 0.001);
    g.gain.setTargetAtTime(0, t + 0.002, 0.012);
    const o = this._osc('triangle', 820, t, end);
    const og = this._gain(0);
    og.gain.setValueAtTime(0, t);
    og.gain.linearRampToValueAtTime(0.18 * vel, t + 0.001);
    og.gain.setTargetAtTime(0, t + 0.002, 0.01);
    n.connect(bp);
    bp.connect(g);
    g.connect(this.mix);
    o.connect(og);
    og.connect(this.mix);
    const nodes = [n, bp, g, o, og];
    this._sends(g, 0.35, 0, nodes);
    this._done(n, nodes);
  }

  // FM electric piano voice (carrier + modulator at 1:1 with decaying index, plus a soft "tine")
  _bnChord(t, midis, dur, vel) {
    const end = t + dur + 0.8;
    const bus = this._gain(0);
    bus.gain.setValueAtTime(0, t);
    bus.gain.linearRampToValueAtTime(1, t + 0.006);
    bus.gain.setTargetAtTime(0.55, t + 0.01, 0.35);
    bus.gain.setTargetAtTime(0, t + dur, 0.12);
    const lp = this._filter('lowpass', 3800, 0.5);
    bus.connect(lp);
    lp.connect(this.mix);
    const nodes = [bus, lp];
    const wowTargets = [];
    let last = null;
    for (let i = 0; i < midis.length; i++) {
      const f = mtof(midis[i]);
      const st = t + i * 0.006; // tiny strum
      const car = this._osc('sine', f, st, end);
      const mod = this._osc('sine', f, st, end);
      const mg = this._gain(0);
      mg.gain.setValueAtTime(f * 1.6 * vel, st);
      mg.gain.setTargetAtTime(f * 0.15, st + 0.005, 0.18);
      mod.connect(mg);
      mg.connect(car.frequency);
      const tine = this._osc('sine', f * 4.02, st, end);
      const tg = this._gain(0);
      tg.gain.setValueAtTime(0.012 * vel, st);
      tg.gain.setTargetAtTime(0, st + 0.003, 0.05);
      tine.connect(tg);
      tg.connect(bus);
      const cg = this._gain(0.06 * vel);
      car.connect(cg);
      cg.connect(bus);
      this.wowGain.connect(car.detune);
      wowTargets.push(car.detune);
      nodes.push(car, mod, mg, tine, tg, cg);
      last = car;
    }
    this._sends(lp, 0.3, 0, nodes);
    if (last) this._done(last, nodes, wowTargets);
  }

  _bnBass(t, midi, dur, vel) {
    const end = t + dur + 0.4;
    const f = mtof(midi);
    const o = this._osc('sine', f, t, end);
    const o2 = this._osc('triangle', f, t, end);
    const g2 = this._gain(0.35);
    const lp = this._filter('lowpass', 650, 0.7);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.42 * vel, t + 0.008);
    g.gain.setTargetAtTime(0.26 * vel, t + 0.02, 0.25);
    g.gain.setTargetAtTime(0, t + dur, 0.05);
    o.connect(lp);
    o2.connect(g2);
    g2.connect(lp);
    lp.connect(g);
    g.connect(this.mix);
    this._done(o, [o, o2, g2, lp, g]);
  }

  _bnLead(t, midi, dur, vel) {
    // soft, breathy flute/vibes hybrid
    const end = t + dur + 0.7;
    const f = mtof(midi);
    const o = this._osc('sine', f, t, end);
    const o2 = this._osc('triangle', f * 2, t, end);
    const g2 = this._gain(0.12);
    const vib = this._osc('sine', 4.8, t, end);
    const vg = this._gain(0);
    vg.gain.setValueAtTime(0, t + 0.2);
    vg.gain.linearRampToValueAtTime(f * 0.006, t + 0.5);
    vib.connect(vg);
    vg.connect(o.frequency);
    vg.connect(o2.frequency);
    const br = this._noise(t, end, 1);
    const brf = this._filter('bandpass', f * 2, 2);
    const brg = this._gain(0);
    brg.gain.setValueAtTime(0, t);
    brg.gain.linearRampToValueAtTime(0.03 * vel, t + 0.03);
    brg.gain.setTargetAtTime(0.006 * vel, t + 0.05, 0.1);
    br.connect(brf);
    brf.connect(brg);
    const g = this._gain(0);
    const peak = 0.13 * vel;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.05);
    g.gain.setTargetAtTime(peak * 0.7, t + 0.06, 0.3);
    g.gain.setValueAtTime(peak * 0.7, t + Math.max(0.07, dur - 0.03));
    g.gain.setTargetAtTime(0, t + Math.max(0.07, dur - 0.03), 0.12);
    brg.gain.setTargetAtTime(0, t + Math.max(0.07, dur - 0.03), 0.05);
    o.connect(g);
    o2.connect(g2);
    g2.connect(g);
    brg.connect(this.mix);
    g.connect(this.mix);
    this.wowGain.connect(o.detune);
    const nodes = [o, o2, g2, vib, vg, br, brf, brg, g];
    this._sends(g, 0.45, 0.15, nodes);
    this._done(o, nodes, [o.detune]);
  }

  // ================================================================ TROPICAL HOUSE

  _makeHouse(rng) {
    const minor = rng.chance(0.55);
    const scale = minor ? SCALES.minor : SCALES.major;
    const pc = rng.pick([0, 2, 5, 7, 9, 10, 4]);
    const progs = minor
      ? [[[0], [5], [2], [6]], [[0], [3], [5], [4]], [[5], [3], [0], [6]], [[0], [6], [5], [6]]]
      : [[[5], [3], [0], [4]], [[0], [4], [5], [3]], [[3], [4], [5], [5]], [[0], [5], [3], [4]]];
    const pA = rng.pick(progs);
    let pB = rng.pick(progs);
    if (pB === pA) pB = progs[(progs.indexOf(pA) + 1) % progs.length];
    const { sections, bars } = buildSections([
      { name: 'intro', bars: 8, prog: pA, layers: 'kick hat bassI' },
      { name: 'A', bars: 8, prog: pA, layers: 'kick hat ohat clap bass pad lead', motif: 'A' },
      { name: 'break', bars: 4, prog: pB, layers: 'pad lead riser', motif: 'B' },
      { name: 'drop', bars: 8, prog: pB, layers: 'kick hat ohat clap bass pad lead', motif: 'B' },
      { name: 'outro', bars: 4, prog: pA, layers: 'kick hat ohat final' },
    ]);
    return {
      bpm: rng.int(120, 124),
      swing: rng.range(0, 0.08),
      scale,
      root: 48 + pc,
      sections,
      bars,
      bassPat: rng.pick([[0, 12, 0], [0, 0, 12], [12, 0, 7], [0, 7, 12]]),
      motifA: genMotif(rng, { durs: [1, 2, 2, 3], weights: [3, 4, 2, 3], rest: 0.35 }),
      motifB: genMotif(rng, { durs: [1, 2, 3, 4], weights: [2, 4, 3, 1], rest: 0.3, pickup: 0.5 }),
      leadLo: 67,
      leadHi: 91,
    };
  }

  _thStep(song, sec, bar, s, t, barInSec) {
    const L = sec.layers;
    const sd = song.stepDur;
    const chord = this._chordAt(sec, barInSec, s);
    const lastBar = barInSec === sec.bars - 1;

    if (L.kick && s % 4 === 0) {
      if (barInSec === 0 && s === 0 && sec.name !== 'intro') this._crash(t, 0.9);
      const fadeOut = L.final ? 1 - barInSec / sec.bars : 1;
      this._kick(t, 165, 46, 0.95 * fadeOut, 0.11);
      this._pumpAt(t, 0.15);
    }
    if (L.hat) {
      const open = (L.ohat || (sec.name === 'intro' && barInSec >= 4)) && s % 4 === 2;
      if (open) this._hat(t, 0.8, 0.06, 7000);
      else if (s & 1) this._hat(t, 0.35, 0.015, 9000);
    }
    if (L.clap && (s === 4 || s === 12)) this._thClap(t);

    const root = fold(degToMidi(song, chord, -12), 33, 47);
    if ((L.bass || (L.bassI && barInSec >= 4)) && s % 4 !== 0) {
      const off = song.bassPat[(s % 4) - 1];
      this._thBass(t, root + off, sd * 0.85, s % 4 === 2 ? 1 : 0.8);
    }

    if (L.pad && (s === 0 || s === 8)) {
      const degs = [chord, chord + 2, chord + 4, chord + 6];
      const midis = degs.map((d) => fold(degToMidi(song, d, 12), 55, 76));
      // offbeat-ish chord stabs on the "and" of 1 and 3
      this._thStab(t + sd * 2, midis, sd * 1.5);
      if (s === 0) this._thPad(t, midis, sd * 16);
    }

    if (L.riser && lastBar && s === 0) this._thRiser(t, sd * 16);

    if (L.lead) {
      const n = song.lead.get(song.pos);
      if (n) this._thPluck(t, n.midi, n.vel);
    }
  }

  _thClap(t) {
    const end = t + 0.35;
    const n = this._noise(t, end, 1);
    const bp = this._filter('bandpass', 1500, 1.1);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    for (let i = 0; i < 3; i++) {
      const tt = t + i * 0.011;
      g.gain.setValueAtTime(0.0, tt);
      g.gain.linearRampToValueAtTime(0.42, tt + 0.001);
      g.gain.setTargetAtTime(0.05, tt + 0.002, 0.004);
    }
    g.gain.setValueAtTime(0.4, t + 0.034);
    g.gain.setTargetAtTime(0, t + 0.035, 0.05);
    n.connect(bp);
    bp.connect(g);
    g.connect(this.mix);
    const nodes = [n, bp, g];
    this._sends(g, 0.5, 0, nodes);
    this._done(n, nodes);
  }

  _thBass(t, midi, dur, vel) {
    const end = t + dur + 0.15;
    const f = mtof(midi);
    const o = this._osc('sine', f, t, end);
    const o2 = this._osc('sawtooth', f, t, end);
    const lp = this._filter('lowpass', 700, 2);
    lp.frequency.setValueAtTime(900, t);
    lp.frequency.setTargetAtTime(350, t + 0.005, 0.05);
    const g2 = this._gain(0.25);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.3 * vel, t + 0.004);
    g.gain.setTargetAtTime(0.2 * vel, t + 0.01, 0.06);
    g.gain.setTargetAtTime(0, t + dur, 0.02);
    o.connect(g);
    o2.connect(g2);
    g2.connect(lp);
    lp.connect(g);
    g.connect(this.pump);
    this._done(o, [o, o2, lp, g2, g]);
  }

  _thPad(t, midis, dur) {
    const end = t + dur + 0.8;
    const lp = this._filter('lowpass', 1300, 0.7);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 0.12);
    g.gain.setValueAtTime(1, t + dur);
    g.gain.setTargetAtTime(0, t + dur, 0.15);
    lp.connect(g);
    g.connect(this.pump);
    const nodes = [lp, g];
    let last = null;
    for (const m of midis) {
      const o = this._osc('triangle', mtof(m), t, end);
      o.detune.value = (Math.random() - 0.5) * 10;
      const og = this._gain(0.035);
      o.connect(og);
      og.connect(lp);
      nodes.push(o, og);
      last = o;
    }
    this._sends(g, 0.4, 0, nodes);
    if (last) this._done(last, nodes);
  }

  _thStab(t, midis, dur) {
    const end = t + dur + 0.3;
    const lp = this._filter('lowpass', 2600, 1);
    lp.frequency.setTargetAtTime(900, t + 0.01, 0.06);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 0.004);
    g.gain.setTargetAtTime(0, t + 0.01, 0.07);
    lp.connect(g);
    g.connect(this.pump);
    const nodes = [lp, g];
    let last = null;
    for (const m of midis) {
      const o = this._osc('square', mtof(m), t, end);
      const og = this._gain(0.018);
      o.connect(og);
      og.connect(lp);
      nodes.push(o, og);
      last = o;
    }
    this._sends(g, 0, 0.35, nodes);
    if (last) this._done(last, nodes);
  }

  // marimba-ish FM pluck: sine carrier, 4:1 modulator with very fast index decay
  _thPluck(t, midi, vel) {
    const end = t + 0.9;
    const f = mtof(midi);
    const car = this._osc('sine', f, t, end);
    const mod = this._osc('sine', f * 4, t, end);
    const mg = this._gain(0);
    mg.gain.setValueAtTime(f * 2.2, t);
    mg.gain.setTargetAtTime(0, t + 0.002, 0.018);
    mod.connect(mg);
    mg.connect(car.frequency);
    const body = this._osc('triangle', f, t, end);
    const bg = this._gain(0);
    bg.gain.setValueAtTime(0.05 * vel, t);
    bg.gain.setTargetAtTime(0, t + 0.002, 0.05);
    body.connect(bg);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.16 * vel, t + 0.002);
    g.gain.setTargetAtTime(0, t + 0.004, 0.11);
    car.connect(g);
    bg.connect(g);
    g.connect(this.mix);
    const nodes = [car, mod, mg, body, bg, g];
    this._sends(g, 0.3, 0.45, nodes);
    this._done(car, nodes);
  }

  _thRiser(t, dur) {
    const end = t + dur + 0.1;
    const n = this._noise(t, end, 1);
    const bp = this._filter('bandpass', 400, 2.5);
    bp.frequency.setValueAtTime(400, t);
    bp.frequency.exponentialRampToValueAtTime(7000, t + dur);
    const g = this._gain(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.12, t + dur * 0.95);
    g.gain.linearRampToValueAtTime(0, t + dur);
    n.connect(bp);
    bp.connect(g);
    g.connect(this.mix);
    const nodes = [n, bp, g];
    this._sends(g, 0.4, 0, nodes);
    this._done(n, nodes);
  }

  // ================================================================ jingles, static, DJ

  _jingle(st, t) {
    try {
      if (st === 0) {
        const notes = [57, 60, 64, 69, 67];
        notes.forEach((m, i) => this._swLead(t + i * 0.15, m + 12, i === 4 ? 1.0 : 0.13, 0.9));
        this._swPad(t + 0.6, [57, 60, 64, 67], 1.6);
        this._kick(t + 0.6, 140, 42, 0.8, 0.1);
        this._swSnare(t + 0.6, 0.8);
      } else if (st === 1) {
        const notes = [65, 69, 72, 76];
        notes.forEach((m, i) => this._bnChord(t + i * 0.2, [m], 0.4, 0.8));
        this._bnChord(t + 0.85, [64, 67, 69, 72], 1.6, 0.8);
        this._bnBass(t + 0.85, 41, 1.4, 0.9);
      } else {
        const notes = [72, 76, 79, 84, 79];
        notes.forEach((m, i) => this._thPluck(t + i * 0.12, m, 1));
        this._kick(t + 0.6, 165, 46, 0.9, 0.11);
        this._crash(t + 0.6, 0.7);
        this._thStab(t + 0.6, [60, 64, 67, 71], 0.3);
      }
    } catch (e) { /* ignore */ }
  }

  _playStatic(t, dur) {
    try {
      const end = t + dur + 0.1;
      const n = this._noise(t, end, 0.7 + Math.random() * 0.6);
      const bp = this._filter('bandpass', 1500, 1.4);
      bp.frequency.setValueAtTime(800 + Math.random() * 800, t);
      bp.frequency.linearRampToValueAtTime(2600 + Math.random() * 1500, t + dur * 0.5);
      bp.frequency.linearRampToValueAtTime(1200, t + dur);
      const g = this._gain(0);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.02);
      g.gain.setValueAtTime(0.2, t + dur - 0.05);
      g.gain.linearRampToValueAtTime(0, t + dur);
      n.connect(bp);
      bp.connect(g);
      g.connect(this.staticBus);
      // heterodyne whistle
      const o = this._osc('sine', 2800, t, end);
      o.frequency.exponentialRampToValueAtTime(900 + Math.random() * 500, t + dur);
      const og = this._gain(0);
      og.gain.setValueAtTime(0, t);
      og.gain.linearRampToValueAtTime(0.025, t + 0.05);
      og.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(og);
      og.connect(this.staticBus);
      this._done(n, [n, bp, g, o, og]);
    } catch (e) { /* ignore */ }
  }

  _maybeDJ() {
    this._songsSinceVoice++;
    if (!this.voiceEnabled || this._songsSinceVoice < this._nextVoiceIn) return;
    this._songsSinceVoice = 0;
    this._nextVoiceIn = Math.random() < 0.5 ? 2 : 3;
    if (this._voiceTimer) clearTimeout(this._voiceTimer);
    this._voiceTimer = setTimeout(() => {
      this._voiceTimer = null;
      this._speak();
    }, 1500);
  }

  _speak() {
    if (!this.active || !this.voiceEnabled || this.index < 0 || this.voiceVolume <= 0.01) return;
    try {
      if (typeof window === 'undefined' || !window.speechSynthesis || typeof window.SpeechSynthesisUtterance === 'undefined') return;
      const ss = window.speechSynthesis;
      if (ss.speaking || ss.pending) return;
      const st = this.index;
      const lines = DJ_LINES[st];
      let li = Math.floor(Math.random() * lines.length);
      if (li === this._lastLine[st]) li = (li + 1) % lines.length;
      this._lastLine[st] = li;
      const u = new window.SpeechSynthesisUtterance(lines[li]);
      u.lang = 'pt-BR';
      try {
        const voices = ss.getVoices() || [];
        const v = voices.find((x) => /pt[-_]BR/i.test(x.lang)) || voices.find((x) => /^pt/i.test(x.lang));
        if (v) u.voice = v;
      } catch (e) { /* ignore */ }
      u.rate = st === 2 ? 1.12 : st === 1 ? 0.95 : 1.03;
      u.pitch = st === 2 ? 1.1 : st === 1 ? 0.92 : 1.0;
      u.volume = clamp(this.voiceVolume, 0, 1);
      const myStation = st;
      u.onstart = () => {
        if (!this._speaking || this.index !== myStation || !this.active) return;
        this._duckMusic();
      };
      const end = () => {
        this._speaking = false;
        this._unduck();
      };
      u.onend = end;
      u.onerror = end;
      this._speaking = true;
      ss.speak(u);
    } catch (e) {
      this._speaking = false;
      this._unduck();
    }
  }

  _duckMusic() {
    if (!this._ok) return;
    try { this.duck.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.15); } catch (e) { /* ignore */ }
  }

  _unduck() {
    if (!this._ok) return;
    try { this.duck.gain.setTargetAtTime(1, this.ctx.currentTime, 0.3); } catch (e) { /* ignore */ }
  }
}

export const RADIO_OFF_NAME = OFF_NAME;
export default Radio;
