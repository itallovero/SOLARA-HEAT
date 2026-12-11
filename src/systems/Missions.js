// Story missions (async scripted), side jobs, collectibles, stunt jumps, drift scoring.
import * as THREE from 'three';
import { POI, COLLECTIBLES, PROPERTIES, RAMPS, roadCoord, N } from '../world/CityLayout.js';
import { groundH } from '../world/CityBuilder.js';
import { makePathDriver, steerToward } from '../vehicles/Traffic.js';
import { fmtMoney, clamp } from '../core/util.js';

class Abort extends Error {}

// ------------------------------------------------------------------ context
class MissionCtx {
  constructor(game, def) {
    this.g = game; this.def = def;
    this.waits = [];
    this.fails = [];
    this.handles = [];
    this.spawned = [];
    this.aborted = false;
    this.timerEnd = null;
  }
  check() {
    for (const w of [...this.waits]) {
      if (w.until && w.until()) { this.waits.splice(this.waits.indexOf(w), 1); w.res(); }
      else if (w.t !== undefined) { w.t -= this.dt; if (w.t <= 0) { this.waits.splice(this.waits.indexOf(w), 1); w.res(); } }
    }
    for (const f of this.fails) if (f.pred()) { this.fail(f.reason); return; }
    if (this.timerEnd !== null) {
      this.timeLeft -= this.dt;
      this.g.hud.timer(this.timeLeft, this.timerLabel);
      if (this.timeLeft <= 0) this.fail('O tempo acabou.');
    }
  }
  _guard() { if (this.aborted) throw new Abort(); }
  until(pred) { this._guard(); return new Promise((res, rej) => this.waits.push({ until: pred, res, rej })); }
  wait(t) { this._guard(); return new Promise((res, rej) => this.waits.push({ t, res, rej })); }
  failIf(pred, reason) { const f = { pred, reason }; this.fails.push(f); return () => this.fails.splice(this.fails.indexOf(f), 1); }
  timer(sec, label = 'Tempo') { this.timeLeft = sec; this.timerEnd = 1; this.timerLabel = label; }
  stopTimer() { this.timerEnd = null; this.g.hud.timer(null); }
  objective(text) { this.g.hud.objective(text); }
  async dialog(lines) { this._guard(); await this.g.hud.dialog(lines, this); this._guard(); }
  marker(x, z, opts = {}) { const m = this.g.markers.add(x, z, { blip: 'objective', color: '#ffd23f', ...opts }); this.handles.push(m); return m; }
  near(m, r = null, needVehicle = null) {
    const p = this.g.player;
    if (needVehicle === true && !p.vehicle) return false;
    if (needVehicle === false && p.vehicle) return false;
    const pos = p.position;
    return Math.hypot(pos.x - m.x, pos.z - m.z) < (r || m.radius + 0.8);
  }
  car(type, x, z, yaw, opts = {}) {
    const v = this.g.vehicles.create(type, opts.color, x, z, yaw, opts.state || 'parked');
    v.mission = true; v.persistent = true;
    if (opts.health) { v.health = v.maxHealth = opts.health; }
    if (opts.upg) Object.assign(v.upg, opts.upg);
    this.spawned.push({ v });
    return v;
  }
  enemy(x, z, opts = {}) {
    const p = this.g.peds.spawnHostile('gang', x, z, { state: 'guard', guard: { x, z }, mission: true, ...opts });
    if (p) { p.h.look.shirt = opts.shirt || '#6a040f'; this.g.humans.applyColors(p.h); this.spawned.push({ p }); }
    return p;
  }
  fail(reason) {
    if (this.aborted) return;
    this.aborted = true;
    this.failReason = reason;
    for (const w of this.waits) w.rej(new Abort());
    this.waits = [];
  }
  cleanup(keepCars = false) {
    for (const h of this.handles) h.remove();
    this.handles = [];
    this.stopTimer();
    for (const s of this.spawned) {
      if (s.v) { s.v.mission = false; s.v.persistent = false; if (!keepCars && !s.v.isPlayer && s.v.ai) { s.v.ai = null; } }
      if (s.p) { s.p.mission = false; }
    }
    this.g.hud.objective(null);
    this.g.missions.suppressPolice = false;
  }
}

// ------------------------------------------------------------------ story
export const STORY = [
  {
    id: 'm1', title: 'Volta pra Casa', giver: null, reward: 500,
    desc: 'Kai Duarte volta a Porto Solara depois de cinco anos longe.',
    async run(m) {
      const g = m.g;
      const car = g.garageCar || m.car('muscle', POI.garage.x + 4, POI.garage.z + 2, Math.PI / 2, { color: '#d62828' });
      car.owned = true;
      await m.dialog([
        { who: 'Kai', text: 'Cinco anos... Porto Solara continua com o mesmo cheiro de maresia e gasolina.' },
        { who: 'Kai', text: 'A Dona Ilha deixou o velho Bravo V8 na garagem. Hora de dar uma volta.' },
      ]);
      m.objective('Entre no <b>Bravo V8</b> na garagem.');
      const mk = m.marker(car.pos.x, car.pos.z, { color: '#4ade80', radius: 1.5, height: 3 });
      m.failIf(() => car.state === 'wreck', 'O Bravo V8 foi destruído.');
      await m.until(() => g.player.vehicle === car);
      mk.remove();
      g.hud.hint('W/S acelera e freia · A/D vira · ESPAÇO freio de mão · R troca a rádio', 7);
      m.objective('Dirija até o <b>Bar Maré Alta</b>, na orla.');
      const bar = m.marker(POI.bar.x, POI.bar.z, { color: '#f472b6', radius: 3 });
      await m.until(() => m.near(bar, 5));
      bar.remove();
      m.objective('Pare o carro e desça (F).');
      await m.until(() => !g.player.vehicle);
      await m.dialog([
        { who: 'Dona Ilha', text: 'Olha só quem o vento trouxe de volta! Kai Duarte, em carne e osso.' },
        { who: 'Kai', text: 'Saudade da senhora, Dona Ilha. E da sua moqueca.' },
        { who: 'Dona Ilha', text: 'A moqueca vai ter que esperar. Os Corvos tomaram o porto e agora querem a orla inteira.' },
        { who: 'Dona Ilha', text: 'O Vítor Corvo cobra "proteção" de todo comerciante. Quem não paga... some.' },
        { who: 'Kai', text: 'Então vamos fazer barulho. Do jeito antigo.' },
        { who: 'Dona Ilha', text: 'Descanse no esconderijo. Quando estiver pronto, volte aqui. Tenho trabalho pra você.' },
      ]);
    },
  },
  {
    id: 'm2', title: 'Entrega Quente', giver: 'bar', reward: 1500,
    desc: 'Uma encomenda que não pode cair nas mãos dos Corvos.',
    async run(m) {
      const g = m.g;
      await m.dialog([
        { who: 'Dona Ilha', text: 'Um amigo da Solara Express guardou uma maleta pra mim. Documentos que podem quebrar os Corvos.' },
        { who: 'Dona Ilha', text: 'Busque e leve até o Píer da Roda Solar. O contato não espera mais de dois minutos.' },
      ]);
      m.objective('Busque a maleta na <b>Solara Express</b>.');
      const pick = m.marker(POI.courier.x, POI.courier.z, { color: '#facc15', icon: '📦' });
      await m.until(() => m.near(pick, 4));
      pick.remove();
      g.audio.playUI('pickup');
      g.player.human.hasBag = true;
      m.objective('Leve a maleta ao <b>Píer da Roda Solar</b>!');
      const drop = m.marker(150, 560, { color: '#facc15', y: 1.6 });
      m.timer(140, 'Entrega');
      // gang interceptors
      const thugCar = m.car('sedan', -100, 300, 0, { color: '#111', state: 'physics' });
      g.vehicles.addDriver(thugCar, { shirt: '#6a040f' });
      thugCar.ai = makeChaser(g, 22);
      await m.until(() => m.near(drop, 5));
      m.stopTimer();
      drop.remove();
      g.player.human.hasBag = false;
      await m.dialog([
        { who: 'Contato', text: 'Pontual. A Dona Ilha escolheu bem.' },
        { who: 'Contato', text: 'Leve isto como agradecimento. Uma P9 limpa. Vai precisar.' },
      ]);
      g.player.giveWeapon('pistol', 48);
      g.hud.hint('Botão direito mira · Botão esquerdo atira · R recarrega · Roda do mouse troca de arma', 7);
    },
  },
  {
    id: 'm3', title: 'Ferro-Velho', giver: 'bar', reward: 3000,
    desc: 'Roubar o carro de corrida do braço direito dos Corvos.',
    async run(m) {
      const g = m.g;
      await m.dialog([
        { who: 'Dona Ilha', text: 'O Raio GT do Tonhão, braço direito do Vítor, está no cais do Porto Ferro.' },
        { who: 'Dona Ilha', text: 'Roube o carro e leve até a Oficina Neon. Sem o Raio, o Tonhão não corre no sábado.' },
        { who: 'Dona Ilha', text: 'E cuidado: os Corvos têm amigos fardados.' },
      ]);
      const car = m.car('sports', -430, 516, Math.PI / 2, { color: '#7b2cbf' });
      m.objective('Vá até o <b>cais do Porto Ferro</b> e roube o <b>Raio GT</b>.');
      const mk = m.marker(car.pos.x, car.pos.z, { color: '#ef4444', radius: 1.5, height: 3 });
      const guards = [[-420, 510], [-442, 522], [-410, 524], [-450, 508]].map(([x, z]) => m.enemy(x, z));
      m.failIf(() => car.state === 'wreck', 'O Raio GT foi destruído.');
      await m.until(() => g.player.vehicle === car);
      mk.remove();
      g.hud.notify('Os Corvos chamaram a polícia!', 3);
      g.police.setWanted(2);
      m.objective('Despiste a <b>polícia</b>.');
      await m.until(() => g.police.wanted === 0);
      m.objective('Leve o Raio GT até a <b>Oficina Neon</b>.');
      const of = m.marker(POI.oficina.x, POI.oficina.z - 8, { color: '#22d3ee', radius: 3 });
      m.failIf(() => g.player.vehicle !== car && g.player.position.distanceTo(car.pos) > 60, 'Você abandonou o Raio GT.');
      await m.until(() => m.near(of, 5) && g.player.vehicle === car && car.speed < 3);
      of.remove();
      void guards;
      await m.dialog([
        { who: 'Mecânica Jade', text: 'Uau, o Raio do Tonhão! Vou desmontar até o último parafuso.' },
        { who: 'Jade', text: 'Agora a oficina é sua também, Kai. Pintura e upgrades com desconto de amigo.' },
      ]);
      g.player.exitVehicle();
      car.locked = true;
      g.unlocks.discount = true;
    },
  },
  {
    id: 'm4', title: 'Corrida da Orla', giver: 'raceStart', reward: 5000, needVehicle: true,
    desc: 'Vencer o racha clandestino e humilhar os pilotos dos Corvos.',
    async run(m) {
      const g = m.g;
      await m.dialog([
        { who: 'Locutora Zezé', text: 'Senhoras e senhores, o Racha da Orla! Uma volta completa pela cidade!' },
        { who: 'Locutora Zezé', text: 'Os pilotos dos Corvos estão prontos. E temos um forasteiro... boa sorte, querido!' },
      ]);
      await runRace(m, { laps: 1, opponents: 3, prize: 0 });
    },
  },
  {
    id: 'm5', title: 'Bico de Corvo', giver: 'bar', reward: 6000,
    desc: 'Invadir o galpão dos Corvos e roubar o livro-caixa.',
    async run(m) {
      const g = m.g;
      await m.dialog([
        { who: 'Dona Ilha', text: 'Os papéis que você entregou apontam para um galpão na Vila Ferrugem.' },
        { who: 'Dona Ilha', text: 'Lá está o livro-caixa do Vítor. Com ele, a cidade inteira vai saber quem paga quem.' },
        { who: 'Kai', text: 'E os Corvos de guarda?' },
        { who: 'Dona Ilha', text: 'Isso é com você. Passe no Arsenal Tropical se precisar de algo mais pesado.' },
      ]);
      const cx = -350, cz = -55;
      m.objective('Vá até o <b>galpão dos Corvos</b> na Vila Ferrugem.');
      const area = m.marker(cx, cz, { color: '#ef4444', radius: 6, height: 4 });
      const enemies = [];
      const pts = [[-362, -60], [-340, -48], [-330, -66], [-370, -40], [-355, -75], [-345, -30], [-320, -45]];
      for (const [x, z] of pts) { const e = m.enemy(x, z, { health: 70, accuracy: 0.22, weapon: Math.random() < 0.4 ? 'smg' : 'pistol' }); if (e) { e.alertRadius = 30; enemies.push(e); } }
      await m.until(() => m.near(area, 45));
      area.remove();
      m.objective(`Elimine os <b>Corvos</b> (${enemies.length} restantes).`);
      await m.until(() => {
        const left = enemies.filter((e) => !e.dead).length;
        m.objective(`Elimine os <b>Corvos</b> (${left} restantes).`);
        return left === 0;
      });
      m.objective('Pegue o <b>livro-caixa</b>.');
      const led = m.marker(cx, cz, { color: '#facc15', radius: 1.2, height: 3, icon: '📒' });
      await m.until(() => m.near(led, 2.5));
      led.remove();
      g.audio.playUI('pickup');
      g.player.armor = 100;
      g.hud.notify('Colete à prova de balas encontrado (+100 de colete)', 3);
      m.objective('Leve o livro-caixa ao <b>Bar Maré Alta</b>.');
      const bar = m.marker(POI.bar.x, POI.bar.z, { color: '#f472b6', radius: 3 });
      await m.until(() => m.near(bar, 5));
      await m.dialog([
        { who: 'Dona Ilha', text: 'Está tudo aqui... vereadores, delegados, até o dono do jornal.' },
        { who: 'Dona Ilha', text: 'O Vítor vai fugir da cidade esta noite. Precisamos estar prontos.' },
      ]);
    },
  },
  {
    id: 'm6', title: 'Maré Alta', giver: 'bar', reward: 15000,
    desc: 'O confronto final com Vítor Corvo.',
    async run(m) {
      const g = m.g;
      await m.dialog([
        { who: 'Dona Ilha', text: 'É agora, Kai. O Vítor saiu do porto num carro blindado, indo para a estrada da serra.' },
        { who: 'Dona Ilha', text: 'Se ele cruzar a serra, some para sempre. Pare aquele carro.' },
        { who: 'Kai', text: 'Pela orla. Pela senhora. Por Porto Solara.' },
      ]);
      if (!g.player.vehicle) {
        m.objective('Pegue um <b>carro</b>.');
        await m.until(() => !!g.player.vehicle);
      }
      const pp = g.player.position;
      const sx = clamp(pp.x + 220 * Math.sign(-pp.x || 1), -480, 480);
      const ln = g.vehicles.roads.nearestLane(sx, clamp(pp.z, -480, 480));
      const boss = m.car('muscle', ln.x, ln.z, Math.atan2(...[[1, 0], [0, 1], [-1, 0], [0, -1]][ln.d]), { color: '#0b0b0b', state: 'physics', health: 2600, upg: { armor: 3, engine: 2 } });
      g.vehicles.addDriver(boss, { shirt: '#f1faee', pants: '#111', hair: '#e5e5e5' });
      boss.ai = makeFleer(g, 25);
      boss.bossCar = true;
      const escorts = [];
      for (let k = 0; k < 2; k++) {
        const dv = [[1, 0], [0, 1], [-1, 0], [0, -1]][ln.d];
        const e = m.car('sedan', ln.x - dv[0] * (12 + k * 9), ln.z - dv[1] * (12 + k * 9), Math.atan2(dv[0], dv[1]), { color: '#2b2d42', state: 'physics' });
        g.vehicles.addDriver(e, { shirt: '#6a040f' });
        e.ai = makeChaser(g, 24); e.shooter = true;
        escorts.push(e);
      }
      m.objective('Destrua o <b>carro blindado de Vítor Corvo</b>!');
      g.hud.bossBar(boss, 'VÍTOR CORVO');
      m.failIf(() => boss.state !== 'wreck' && boss.pos.distanceTo(g.player.position) > 420, 'Vítor Corvo escapou.');
      await m.until(() => boss.state === 'wreck' || boss.health <= 0);
      g.hud.bossBar(null);
      g.hud.notify('Vítor Corvo foi detido pela própria sorte.', 3);
      g.police.setWanted(3);
      m.objective('Despiste a <b>polícia</b>.');
      await m.until(() => g.police.wanted === 0);
      m.objective('Volte ao <b>Bar Maré Alta</b>.');
      const bar = m.marker(POI.bar.x, POI.bar.z, { color: '#f472b6', radius: 3 });
      await m.until(() => m.near(bar, 5));
      await m.dialog([
        { who: 'Dona Ilha', text: 'O jornal da manhã já está nas ruas: "CORVOS DEPENADOS". Você conseguiu, menino.' },
        { who: 'Kai', text: 'A cidade é de quem vive nela, Dona Ilha.' },
        { who: 'Dona Ilha', text: 'Porto Solara é sua agora. Aproveite: a maré tá alta e o sol nunca se põe por aqui.' },
      ]);
      g.unlocks.ending = true;
    },
  },
];

function makeChaser(g, speed) {
  return (v, dt) => {
    const t = g.player.position;
    const d = v.pos.distanceTo(t);
    steerToward(v, t.x, t.z, d < 10 ? 10 : speed, dt, true);
    if (v.shooter && d < 25) {
      v.shootT = (v.shootT || 0) - dt;
      if (v.shootT < 0) { v.shootT = 1.4; g.combat.npcShoot({ h: { pos: v.pos.clone(), yaw: v.yaw, punch: 0 }, kind: 'gang', accuracy: 0.25, weapon: 'smg' }, t, d); }
    }
  };
}
function makeFleer(g, speed) {
  let wp = null;
  return (v, dt) => {
    const p = g.player.position;
    if (!wp || Math.hypot(wp.x - v.pos.x, wp.z - v.pos.z) < 12) {
      // choose next intersection that leads away from the player
      const [i, j] = g.vehicles.roads.nearestNode(v.pos.x, v.pos.z);
      let best = null, bd = -1;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const ni = i + di, nj = j + dj;
        if (ni < 0 || nj < 0 || ni > N || nj > N) continue;
        const x = roadCoord(ni), z = roadCoord(nj);
        const score = Math.hypot(x - p.x, z - p.z) + Math.random() * 60;
        if (score > bd) { bd = score; best = { x, z }; }
      }
      wp = best;
    }
    steerToward(v, wp.x, wp.z, speed, dt, true);
  };
}

// ------------------------------------------------------------------ race
const RACE_ROUTE = [[100, 500], [-100, 500], [-200, 500], [-200, 300], [-200, 100], [0, 100], [200, 100], [400, 100], [400, 300], [400, 500], [300, 500]];
export async function runRace(m, { opponents = 3 }) {
  const g = m.g;
  const pv = g.player.vehicle;
  // grid: player at (330,503) facing west
  const yaw = -Math.PI / 2;
  pv.place(345, 503, yaw);
  const racers = [];
  const types = ['sports', 'muscle', 'sports'];
  for (let k = 0; k < opponents; k++) {
    const r = m.car(types[k % 3], 345 + (k + 1) * 8 * (k % 2 ? 1 : 1), k % 2 ? 503 : 497, yaw, { color: ['#7b2cbf', '#0b0b0b', '#ff006e'][k % 3], state: 'physics', upg: { engine: 1 + (k % 2), handling: 1 } });
    g.vehicles.addDriver(r, { shirt: '#6a040f' });
    r.cp = 0; r.racer = true;
    racers.push(r);
  }
  const all = [pv, ...racers];
  for (const v of all) { v.input.handbrake = true; v.frozen = true; }
  g.player.frozen = true;
  for (const n of ['3', '2', '1']) { g.hud.big(n, 0.8); g.audio.playUI('checkpoint'); await m.wait(1); }
  g.hud.big('VAI!', 1); g.audio.playUI('mission_start');
  g.player.frozen = false;
  for (const r of racers) {
    r.frozen = false;
    r.ai = (v, dt) => {
      const c = RACE_ROUTE[Math.min(v.cp, RACE_ROUTE.length - 1)];
      const d = Math.hypot(c[0] - v.pos.x, c[1] - v.pos.z);
      if (d < 14) v.cp++;
      const nx = RACE_ROUTE[Math.min(v.cp + 1, RACE_ROUTE.length - 1)];
      const turn = Math.abs(Math.atan2(nx[0] - c[0], nx[1] - c[1]) - Math.atan2(c[0] - v.pos.x, c[1] - v.pos.z));
      const slow = d < 40 && turn > 0.6 && turn < 5.6 ? 15 : 40;
      // rubber band
      const lead = v.cp - playerCp;
      const sp = slow * (lead > 1 ? 0.85 : lead < -1 ? 1.15 : 1);
      if (v.cp >= RACE_ROUTE.length) { v.input.throttle = 0; v.input.handbrake = true; return; }
      steerToward(v, c[0], c[1], sp, dt, true);
    };
  }
  pv.frozen = false;
  let playerCp = 0;
  let cpMarker = null;
  const placeCp = () => {
    if (cpMarker) cpMarker.remove();
    const c = RACE_ROUTE[playerCp];
    cpMarker = m.marker(c[0], c[1], { color: playerCp === RACE_ROUTE.length - 1 ? '#ffffff' : '#a78bfa', radius: 7, height: 12 });
  };
  placeCp();
  const t0 = performance.now();
  m.failIf(() => !g.player.vehicle, 'Você saiu do carro durante a corrida.');
  let finished = false;
  while (!finished) {
    await m.until(() => {
      const pos = g.player.position;
      const c = RACE_ROUTE[playerCp];
      const pos2 = 1 + racers.filter((r) => r.cp > playerCp || (r.cp === playerCp && Math.hypot(c[0] - r.pos.x, c[1] - r.pos.z) < Math.hypot(c[0] - pos.x, c[1] - pos.z))).length;
      m.objective(`Corrida: checkpoint <b>${playerCp + 1}/${RACE_ROUTE.length}</b> · Posição <b>${pos2}º</b>`);
      return Math.hypot(c[0] - pos.x, c[1] - pos.z) < 12;
    });
    g.audio.playUI('checkpoint');
    playerCp++;
    if (playerCp >= RACE_ROUTE.length) finished = true; else placeCp();
  }
  cpMarker.remove();
  const place = 1 + racers.filter((r) => r.cp >= RACE_ROUTE.length).length;
  const time = (performance.now() - t0) / 1000;
  for (const r of racers) r.ai = null;
  g.stats.bestRace = Math.min(g.stats.bestRace || 9999, time);
  if (place > 1) m.fail(`Você chegou em ${place}º lugar.`);
  m._guard();
  g.hud.notify(`1º lugar! Tempo: ${time.toFixed(1)}s`, 4);
}

// ------------------------------------------------------------------ manager
export class Missions {
  constructor(game) {
    this.game = game;
    this.done = new Set();
    this.active = null;
    this.giverMarkers = [];
    this.suppressPolice = false;
    this.job = null;
  }
  get nextStory() { return STORY.find((s) => !this.done.has(s.id)) || null; }

  refreshGivers() {
    for (const m of this.giverMarkers) m.remove();
    this.giverMarkers = [];
    if (this.active) return;
    const next = this.nextStory;
    if (next && next.giver) {
      const p = POI[next.giver];
      const mk = this.game.markers.add(p.x, p.z, { color: '#ffd23f', radius: 2.4, height: 9, blip: 'mission', icon: next.giver === 'raceStart' ? '🏁' : 'M', label: next.title });
      mk.mission = next;
      this.giverMarkers.push(mk);
    }
    // side job marker
    if (this.done.has('m1')) {
      const c = POI.courier;
      const mk = this.game.markers.add(c.x, c.z + 4, { color: '#facc15', radius: 1.8, height: 5, blip: 'job', icon: '$', label: 'Entregas' });
      mk.job = 'courier';
      this.giverMarkers.push(mk);
      if (this.done.has('m4')) {
        const r = POI.raceStart;
        const mk2 = this.game.markers.add(r.x - 30, r.z, { color: '#a78bfa', radius: 2.6, height: 7, blip: 'job', icon: '🏁', label: 'Racha (repetir)' });
        mk2.job = 'race';
        this.giverMarkers.push(mk2);
      }
    }
  }

  start(def) {
    const g = this.game;
    if (this.active) return;
    for (const m of this.giverMarkers) m.remove();
    this.giverMarkers = [];
    const ctx = new MissionCtx(g, def);
    this.active = ctx;
    g.hud.missionStart(def.title, def.desc);
    g.audio.playUI('mission_start');
    def.run(ctx).then(() => this.finish(ctx, true)).catch((e) => {
      if (!(e instanceof Abort)) console.error(e);
      this.finish(ctx, false);
    });
  }
  finish(ctx, ok) {
    const g = this.game;
    if (this.active !== ctx) return;
    ctx.cleanup();
    this.active = null;
    g.hud.dialogClose();
    g.player.frozen = false;
    if (ok && !ctx.aborted) {
      if (ctx.def.id) this.done.add(ctx.def.id);
      const reward = ctx.reward ?? ctx.def.reward;
      g.economy.add(reward);
      g.hud.missionPassed(ctx.def.title, reward);
      g.audio.playUI('mission_pass');
      g.stats.missions = this.done.size;
      g.news.push(`Fontes da orla comentam: "${ctx.def.title}" mexeu com os Corvos.`);
      if (ctx.def.id === 'm6') setTimeout(() => g.ui.showEnding(), 4500);
      g.save();
    } else {
      g.hud.missionFailed(ctx.def.title, ctx.failReason || 'Missão cancelada.');
      g.audio.playUI('mission_fail');
    }
    setTimeout(() => this.refreshGivers(), 600);
  }
  cancel(reason) { if (this.active) this.active.fail(reason); }

  update(dt) {
    const g = this.game;
    if (this.active) { this.active.dt = dt; this.active.check(); }
    else {
      // prompt near giver
      const pp = g.player.position;
      let prompt = null;
      for (const m of this.giverMarkers) {
        if (Math.hypot(pp.x - m.x, pp.z - m.z) < m.radius + 1.5) {
          if (m.mission) {
            if (m.mission.needVehicle && !g.player.vehicle) prompt = `Precisa de um carro para <b>${m.mission.title}</b>`;
            else { prompt = `Pressione <b>E</b> para iniciar <b>${m.mission.title}</b>`; if (g.input.hit('KeyE')) this.start(m.mission); }
          } else if (m.job === 'courier') {
            prompt = 'Pressione <b>E</b> para fazer <b>entregas</b> (Solara Express)';
            if (g.input.hit('KeyE')) this.start(courierJob());
          } else if (m.job === 'race') {
            if (!g.player.vehicle) prompt = 'Precisa de um carro para o <b>Racha</b>';
            else { prompt = 'Pressione <b>E</b> para o <b>Racha da Orla</b> (prêmio $2.500)'; if (g.input.hit('KeyE')) this.start(raceJob()); }
          }
        }
      }
      g.hud.prompt(prompt);
    }
  }
}

function courierJob() {
  return {
    id: null, title: 'Solara Express', reward: 0, desc: 'Entregas rápidas pela cidade. Três pacotes, sem atrasos!',
    async run(m) {
      const g = m.g;
      let total = 0;
      for (let k = 0; k < 3; k++) {
        const pp = g.player.position;
        let x, z;
        for (let t = 0; t < 30; t++) {
          const bx = Math.floor(Math.random() * N), bz = Math.floor(Math.random() * N);
          x = roadCoord(bx) + 50 + (Math.random() - 0.5) * 60; z = roadCoord(bz) + 10;
          const d = Math.hypot(x - pp.x, z - pp.z);
          if (d > 180 && d < 600) break;
        }
        const d = Math.hypot(x - pp.x, z - pp.z);
        const mk = m.marker(x, z, { color: '#facc15', icon: '📦' });
        m.objective(`Entregue o pacote <b>${k + 1}/3</b> (${Math.round(d)} m).`);
        m.timer(Math.round(d / 11 + 25), 'Entrega');
        await m.until(() => m.near(mk, 4));
        mk.remove();
        const pay = Math.round(200 + d * 1.1 + m.timeLeft * 8);
        total += pay;
        g.economy.add(pay); g.audio.playUI('money');
        g.hud.notify(`Pacote entregue: +${fmtMoney(pay)}`, 2);
        m.stopTimer();
      }
      m.reward = 500;
      g.stats.deliveries = (g.stats.deliveries || 0) + 3;
      void total;
    },
  };
}
function raceJob() {
  return {
    id: null, title: 'Racha da Orla', reward: 2500, desc: 'Uma volta pela cidade contra os pilotos da orla.',
    async run(m) { await runRace(m, { opponents: 3 }); },
  };
}

// ------------------------------------------------------------------ open-world activities
export class Activities {
  constructor(game) {
    this.game = game;
    this.found = new Set();
    this.jumps = new Set();
    this.owned = new Set();
    this.drift = 0; this.driftHold = 0; this.driftMul = 1;
    // collectibles: golden suns
    const geo = new THREE.IcosahedronGeometry(0.45, 1);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffb000, emissive: 0xff9000, emissiveIntensity: 1.6, metalness: 0.8, roughness: 0.2 });
    this.sunMesh = new THREE.InstancedMesh(geo, mat, COLLECTIBLES.length);
    this.sunMesh.frustumCulled = false;
    game.scene.add(this.sunMesh);
    this.t = 0;
    this.propMarkers = [];
  }
  init() {
    for (const m of this.propMarkers) m.remove();
    this.propMarkers = PROPERTIES.map((p) => {
      const owned = this.owned.has(p.id);
      const mk = this.game.markers.add(p.x, p.z, { color: owned ? '#4ade80' : '#38bdf8', radius: 1.4, height: 3, blip: owned ? null : 'property', icon: owned ? '★' : '$', label: p.name });
      mk.prop = p;
      return mk;
    });
  }
  update(dt) {
    const g = this.game, pp = g.player.position;
    this.t += dt;
    // collectibles
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
    COLLECTIBLES.forEach((c, i) => {
      const got = this.found.has(c.id);
      if (!got && Math.hypot(pp.x - c.x, pp.z - c.z) < 2.4 && Math.abs(pp.y - groundH(c.x, c.z)) < 3) {
        this.found.add(c.id); got || 0;
        g.economy.add(250);
        g.audio.playUI('pickup');
        g.fx.burst('sparkle', new THREE.Vector3(c.x, groundH(c.x, c.z) + 1, c.z), 40, 4);
        g.hud.notify(`Selo do Sol ${this.found.size}/${COLLECTIBLES.length} (+$250)`, 3);
        if (this.found.size === 12) { g.hud.notify('12 Selos! Raio GT dourado liberado na garagem.', 5); g.unlocks.goldCar = true; }
        if (this.found.size === COLLECTIBLES.length) { g.hud.notify('Todos os Selos do Sol! +$25.000', 6); g.economy.add(25000); }
        g.save();
      }
      q.setFromAxisAngle(v.set(0, 1, 0), this.t * 2 + i);
      s.setScalar(this.found.has(c.id) ? 0 : 1);
      m.compose(v.set(c.x, groundH(c.x, c.z) + 1.1 + Math.sin(this.t * 2 + i) * 0.2, c.z), q, s);
      this.sunMesh.setMatrixAt(i, m);
    });
    this.sunMesh.instanceMatrix.needsUpdate = true;
    // properties
    let prompt = null;
    for (const mk of this.propMarkers) {
      const p = mk.prop;
      if (Math.hypot(pp.x - p.x, pp.z - p.z) < 2.6 && !g.player.vehicle) {
        if (this.owned.has(p.id)) prompt = `<b>${p.name}</b> é sua. Rende ${fmtMoney(p.income)} por dia.`;
        else {
          prompt = `Pressione <b>E</b> para comprar <b>${p.name}</b> por ${fmtMoney(p.price)} (rende ${fmtMoney(p.income)}/dia)`;
          if (g.input.hit('KeyE')) {
            if (g.economy.spend(p.price)) { this.owned.add(p.id); g.hud.notify(`Propriedade adquirida: ${p.name}`, 3); g.audio.playUI('money'); this.init(); g.save(); }
            else { g.hud.notify('Dinheiro insuficiente.'); g.audio.playUI('error'); }
          }
        }
      }
    }
    if (prompt && !g.missions.active) g.hud.prompt(prompt);
    // stunt jump detection & drift
    const pv = g.player.vehicle;
    if (pv) {
      if (!pv.onGround) {
        pv.maxAir = Math.max(pv.maxAir || 0, pv.airTime);
        if (pv.airStart === undefined) pv.airStart = pv.pos.clone();
      } else if (pv.airStart !== undefined) {
        pv.airStart = undefined; pv.maxAir = 0;
      }
      // drift scoring
      if (pv.slip > 0.45 && pv.speed > 11 && pv.onGround) {
        this.drift += dt * pv.speed * pv.slip * 6 * this.driftMul;
        this.driftMul = Math.min(5, this.driftMul + dt * 0.25);
        this.driftHold = 1.2;
        if (this.drift > 40) g.hud.drift(Math.floor(this.drift), this.driftMul);
      } else if (this.drift > 0) {
        this.driftHold -= dt;
        if (this.driftHold <= 0 || pv.lastImpact) {
          if (this.driftHold <= 0 && this.drift > 120) {
            const cash = Math.floor(this.drift / 8);
            g.economy.add(cash); g.audio.playUI('money');
            g.hud.notify(`Drift ${Math.floor(this.drift)} pts: +${fmtMoney(cash)}`, 2);
            g.stats.bestDrift = Math.max(g.stats.bestDrift || 0, Math.floor(this.drift));
          }
          this.drift = 0; this.driftMul = 1; g.hud.drift(0);
        }
      }
    } else if (this.drift) { this.drift = 0; g.hud.drift(0); }
  }
  stunt(v, air) {
    const g = this.game;
    // which ramp?
    let id = -1;
    RAMPS.forEach((r, i) => { if (v.airStart && Math.hypot(v.airStart.x - r.x, v.airStart.z - r.z) < 30) id = i; });
    const dist = v.airStart ? Math.hypot(v.pos.x - v.airStart.x, v.pos.z - v.airStart.z) : 0;
    let bonus = Math.round(air * 120 + dist * 4);
    let title = 'SALTO';
    if (id >= 0 && !this.jumps.has(id)) { this.jumps.add(id); bonus += 500; title = `SALTO ÚNICO ${this.jumps.size}/${RAMPS.length}`; }
    g.economy.add(bonus);
    g.hud.stunt(title, air, dist, bonus);
    g.audio.playUI('stunt');
    g.stats.longestJump = Math.max(g.stats.longestJump || 0, Math.round(dist));
  }
  dailyIncome() {
    let total = 0;
    for (const p of PROPERTIES) if (this.owned.has(p.id)) total += p.income;
    if (total) { this.game.economy.add(total); this.game.hud.notify(`Renda das propriedades: +${fmtMoney(total)}`, 4); this.game.audio.playUI('money'); }
  }
}
