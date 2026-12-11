// Fictional wanted-level system: witnesses, escalating response, pursuit, evasion, arrest.
import * as THREE from 'three';
import { makePursuitDriver } from '../vehicles/Traffic.js';
import { DIRS } from '../vehicles/Roads.js';
import { N } from '../world/CityLayout.js';

const CRIMES = {
  shots: { stars: 1, needWitness: true, label: 'Disparos em via pública' },
  carjack: { stars: 1, needWitness: true, label: 'Roubo de veículo' },
  stealCar: { stars: 1, needWitness: false, label: 'Alarme de veículo' },
  assault: { stars: 1, needWitness: true, label: 'Agressão' },
  hitPed: { stars: 1, needWitness: true, label: 'Atropelamento' },
  kill: { stars: 2, needWitness: true, label: 'Pessoa derrubada' },
  assaultCop: { stars: 2, needWitness: false, label: 'Ataque a policial' },
  hitCop: { stars: 1, needWitness: false, label: 'Colisão com viatura' },
  killCop: { stars: 3, needWitness: false, label: 'Policial abatido' },
  stealCop: { stars: 2, needWitness: false, label: 'Roubo de viatura' },
  explosion: { stars: 2, needWitness: true, label: 'Explosão' },
  mission: { stars: 0, needWitness: false, label: '' },
};

export class Police {
  constructor(game) {
    this.game = game;
    this.wanted = 0;
    this.heat = 0;            // fractional progress
    this.lastSeen = new THREE.Vector3();
    this.unseenT = 0;
    this.seen = false;
    this.cars = [];
    this.cops = [];
    this.spawnT = 0;
    this.bustT = 0;
    this.flashT = 0;
    this.searchRadius = 0;
    this.maxWanted = 5;
  }

  reportCrime(type, pos, force = false) {
    const g = this.game, c = CRIMES[type];
    if (!c || g.cheats?.noPolice) return;
    if (g.missions?.suppressPolice) return;
    let witnessed = force || !c.needWitness;
    if (!witnessed) {
      const civ = g.peds.witnesses(pos, 32);
      const copNear = this.copsSee(pos, 60);
      witnessed = civ > 0 || copNear;
      if (!witnessed) return;
      if (!copNear && Math.random() > 0.75) return; // some witnesses don't call
    }
    if (type === 'shots' && this.wanted >= 1) { this.heat += 0.04; this.bump(); return; }
    const target = Math.max(this.wanted, Math.min(this.maxWanted, (this.wanted >= c.stars ? this.wanted + (c.stars >= 2 ? 0.5 : 0.25) : c.stars)));
    this.heat = Math.max(this.heat, target);
    this.bump();
    this.lastSeen.copy(pos);
    this.unseenT = 0;
    if (c.label && this.wanted > 0) g.hud.crime(c.label);
  }
  bump() {
    const nw = Math.min(this.maxWanted, Math.floor(this.heat + 1e-6));
    if (nw > this.wanted) {
      this.wanted = nw;
      this.game.audio.playUI('wanted_up');
      this.game.hud.wantedFlash();
      this.game.stats.maxWanted = Math.max(this.game.stats.maxWanted || 0, nw);
      this.game.news.push(`Polícia de Porto Solara em alerta: suspeito com nível ${nw} de procurado.`);
    }
  }
  setWanted(n) { this.wanted = n; this.heat = n; this.unseenT = 0; this.lastSeen.copy(this.game.player.position); }
  clear(msg = null) {
    if (this.wanted > 0 && msg) this.game.hud.notify(msg, 3);
    if (this.wanted > 0) this.game.audio.playUI('wanted_down');
    this.wanted = 0; this.heat = 0;
    for (const v of this.cars) { v.sirenOn = false; v.ai = null; v.input.throttle = 0; v.input.handbrake = true; v.persistent = false; v.mission = false; }
    this.cars = [];
    for (const p of this.cops) { if (p.state === 'combat') this.game.peds.toWalk(p); }
    this.game.audio.stopAllSirens();
  }

  copsSee(pos, range) {
    const g = this.game;
    for (const p of this.cops) {
      if (p.state === 'dead' || p.dead) continue;
      const d = p.h.pos.distanceTo(pos);
      if (d < range && g.world.lineOfSight(p.h.pos.x, p.h.pos.y + 1.6, p.h.pos.z, pos.x, pos.y + 1.2, pos.z)) return true;
    }
    for (const v of this.cars) {
      if (v.state === 'wreck' || !v.driver) continue;
      const d = v.pos.distanceTo(pos);
      if (d < range && g.world.lineOfSight(v.pos.x, v.pos.y + 1.4, v.pos.z, pos.x, pos.y + 1.2, pos.z)) return true;
    }
    return false;
  }

  spawnCar() {
    const g = this.game, pp = g.player.position, R = g.vehicles.roads;
    for (let t = 0; t < 10; t++) {
      const i = Math.floor(Math.random() * (N + 1)), j = Math.floor(Math.random() * (N + 1)), d = Math.floor(Math.random() * 4);
      const [fx, fz] = DIRS[d];
      if (!R.valid(i + fx, j + fz)) continue;
      const s = R.laneStart(i, j, d);
      const dist = Math.hypot(s.x - pp.x, s.y - pp.z);
      if (dist < 70 || dist > 160) continue;
      if (g.vehicles.list.some((o) => Math.abs(o.pos.x - s.x) < 7 && Math.abs(o.pos.z - s.y) < 7)) continue;
      const v = g.vehicles.create('police', '#14213d', s.x, s.y, Math.atan2(fx, fz), 'physics');
      g.vehicles.addDriver(v, { shirt: '#1d3557', pants: '#14213d', hat: true, hatColor: '#14213d', sleeves: true });
      v.sirenOn = true; v.persistent = true; v.copCar = true;
      v.ai = makePursuitDriver(g.vehicles, () => {
        if (this.wanted === 0) return null;
        const pl = g.player;
        if (this.seen) return { x: pl.position.x, z: pl.position.z, y: pl.position.y, vx: pl.vehicle ? pl.vehicle.vel.x : 0, vz: pl.vehicle ? pl.vehicle.vel.z : 0 };
        return { x: this.lastSeen.x, z: this.lastSeen.z, y: 0 };
      }, { speed: 26 + this.wanted * 3, ram: this.wanted >= 2 });
      v.upg.engine = Math.min(4, this.wanted - 1);
      this.cars.push(v);
      return v;
    }
    return null;
  }

  update(dt) {
    const g = this.game, pl = g.player;
    this.cars = this.cars.filter((v) => g.vehicles.list.includes(v));
    this.cops = g.peds.list.filter((p) => p.kind === 'cop');
    this.flashT += dt;
    if (this.wanted === 0) {
      // let leftover police cars drive away / despawn
      for (const v of g.vehicles.list) if (v.copCar && !v.isPlayer) { v.persistent = false; }
      return;
    }
    const pp = pl.position;
    // visibility
    this.seen = this.copsSee(pp, 75 + this.wanted * 10);
    if (this.seen) { this.lastSeen.copy(pp); this.unseenT = 0; }
    else this.unseenT += dt;
    this.searchRadius = 70 + this.wanted * 25;
    const outside = pp.distanceTo(this.lastSeen) > this.searchRadius * 0.6;
    const evadeTime = 6 + this.wanted * 3.5;
    if (!this.seen && (this.unseenT > evadeTime && outside || this.unseenT > evadeTime * 2.2)) {
      this.clear('Você despistou a polícia.');
      g.stats.evasions = (g.stats.evasions || 0) + 1;
      g.onWantedCleared?.();
      return;
    }
    // spawn response
    this.spawnT -= dt;
    if (this.spawnT < 0) {
      this.spawnT = 3.5 - this.wanted * 0.4;
      const alive = this.cars.filter((v) => v.state !== 'wreck' && v.driver).length;
      const want = [0, 1, 2, 3, 4, 6][this.wanted];
      if (alive < want) this.spawnCar();
      const footWant = [0, 2, 3, 4, 5, 6][this.wanted];
      const foot = this.cops.filter((p) => !p.dead).length;
      if (foot < footWant && !pl.vehicle && Math.random() < 0.5) {
        const a = Math.random() * Math.PI * 2, r = 55 + Math.random() * 30;
        const x = pp.x + Math.cos(a) * r, z = pp.z + Math.sin(a) * r;
        if (!g.world.lineOfSight(x, 1.5, z, pp.x, pp.y + 1.5, pp.z) || r > 70) g.peds.spawnHostile('cop', x, z, { accuracy: 0.22 + this.wanted * 0.05 });
      }
    }
    // cops leave cars near an on-foot player
    for (const v of this.cars) {
      if (!v.driver || v.state === 'wreck') continue;
      const d = v.pos.distanceTo(pp);
      if (!pl.vehicle && d < 18 && v.speed < 4) {
        const dr = v.driver; v.driver = null; g.humans.remove(dr);
        v.ai = null; v.input.throttle = 0; v.input.handbrake = true;
        for (let k = 0; k < 2; k++) { const s = v.localToWorld((k ? -1 : 1) * (v.W / 2 + 0.8), 0, 0); g.peds.spawnHostile('cop', s.x, s.z, { accuracy: 0.25 + this.wanted * 0.05 }); }
      }
      // shooting from cars at 3+ stars
      if (this.wanted >= 3 && d < 28 && this.seen) {
        v.shootT = (v.shootT || 0) - dt;
        if (v.shootT < 0) { v.shootT = 1.2; g.combat.npcShoot({ h: { pos: v.pos.clone().setY(v.pos.y + 0.2), yaw: v.yaw, punch: 0 }, kind: 'cop', accuracy: 0.25, weapon: 'smg' }, pp, d); }
      }
    }
    // busted
    if (!pl.vehicle && pl.state === 'foot') {
      const near = this.cops.some((p) => !p.dead && p.state === 'combat' && p.h.pos.distanceTo(pp) < 2.5);
      const still = Math.hypot(pl.vel.x, pl.vel.z) < 1.5 && !pl.aiming;
      if (near && still && this.wanted <= 3) { this.bustT += dt; if (this.bustT > 1.6) { this.bustT = 0; g.onBusted(); } }
      else this.bustT = Math.max(0, this.bustT - dt);
    } else if (pl.vehicle && pl.vehicle.speed < 0.8 && this.wanted <= 2) {
      const near = this.cops.some((p) => !p.dead && p.h.pos.distanceTo(pp) < 3.2);
      if (near) { this.bustT += dt; if (this.bustT > 2.5) { this.bustT = 0; g.onBusted(); } }
    }
  }
}
