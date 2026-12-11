// Pedestrians: sidewalk navigation, crossing, idling/chatting, panic & flee,
// knock-downs, plus hostile brains (police officers, gang members).
import * as THREE from 'three';
import { Human } from './Humans.js';
import { pushOutOfVehicle } from './Player.js';
import { groundH } from '../world/CityBuilder.js';
import { N, roadCoord, HALF_ROAD, onRoad, areaTypeAt } from '../world/CityLayout.js';
import { clamp, dampAngle, pick, wrapAngle } from '../core/util.js';

const OFF = HALF_ROAD + 1.7; // sidewalk centre line offset from road centre
const _v = new THREE.Vector3();

export class Ped {
  constructor(h, kind = 'civ') {
    this.h = h; this.kind = kind;
    this.state = 'walk';    // walk | idle | flee | down | dead | combat | cross | wander
    this.health = kind === 'cop' ? 90 : kind === 'gang' ? 80 : 50;
    this.speed = 1.2 + Math.random() * 0.5;
    this.timer = 0;
    this.vel = new THREE.Vector3();
    this.onRoad = false;
    this.aggro = Math.random() < 0.12;
    this.fireT = Math.random();
    this.lostT = 0;
  }
}

export class Peds {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.target = 64;
    this.spawnT = 0;
  }

  // sidewalk loop corner k of block (bx,bz): 0 NW, 1 NE, 2 SE, 3 SW
  corner(bx, bz, k) {
    const x0 = roadCoord(bx) + OFF, x1 = roadCoord(bx + 1) - OFF, z0 = roadCoord(bz) + OFF, z1 = roadCoord(bz + 1) - OFF;
    return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]][k];
  }

  spawnCiv(px, pz, minD = 32, maxD = 115) {
    for (let t = 0; t < 8; t++) {
      const bx = Math.floor(Math.random() * N), bz = Math.floor(Math.random() * N);
      const k = Math.floor(Math.random() * 4);
      const a = this.corner(bx, bz, k), b = this.corner(bx, bz, (k + 1) % 4);
      const u = Math.random();
      const x = a[0] + (b[0] - a[0]) * u, z = a[1] + (b[1] - a[1]) * u;
      const d = Math.hypot(x - px, z - pz);
      if (d < minD || d > maxD) continue;
      if (minD > 10 && this.game.vehicles.isVisible(x, z) && d < 70) continue;
      const area = areaTypeAt(x, z);
      const look = {};
      if (area === 'beach' && Math.random() < 0.5) { look.shorts = true; look.sleeves = false; }
      if (area === 'downtown' && Math.random() < 0.5) { look.shirt = pick(['#222', '#2b2d42', '#f1faee', '#457b9d']); look.pants = pick(['#222', '#2b2d42']); look.sleeves = true; }
      const h = new Human(look);
      if (!this.game.humans.add(h)) return null;
      h.pos.set(x, groundH(x, z), z);
      const p = new Ped(h, 'civ');
      p.bx = bx; p.bz = bz; p.k = (k + 1) % 4; p.dir = 1;
      if (Math.random() < 0.5) { p.dir = -1; p.k = k; }
      this.list.push(p);
      return p;
    }
    return null;
  }

  spawnHostile(kind, x, z, opts = {}) {
    const look = kind === 'cop'
      ? { shirt: '#1d3557', pants: '#14213d', shoes: '#111', hat: true, hatColor: '#14213d', sleeves: true }
      : { shirt: opts.shirt || '#6a040f', pants: '#111', shoes: '#111', hairStyle: 'short', sleeves: Math.random() < 0.5, hair: '#111' };
    const h = new Human(look);
    if (!this.game.humans.add(h)) return null;
    h.pos.set(x, groundH(x, z), z);
    h.hasGun = true;
    const p = new Ped(h, kind);
    p.state = opts.state || 'combat';
    p.weapon = opts.weapon || (kind === 'cop' ? 'pistol' : 'pistol');
    p.accuracy = opts.accuracy ?? (kind === 'cop' ? 0.33 : 0.25);
    p.guard = opts.guard || null;
    p.mission = opts.mission || false;
    if (opts.health) p.health = opts.health;
    this.list.push(p);
    return p;
  }

  remove(p) {
    const i = this.list.indexOf(p);
    if (i >= 0) this.list.splice(i, 1);
    this.game.humans.remove(p.h);
  }

  ejectDriver(h, v) {
    // Human pulled out of a vehicle -> becomes a fleeing ped
    const p = new Ped(h, 'civ');
    const door = v.localToWorld(v.W / 2 + 0.9, 0, 0);
    h.pos.set(door.x, groundH(door.x, door.z), door.z);
    h.mode = 'idle'; h.vehicle = null;
    p.state = 'down'; p.timer = 1.2; h.downT = 1; h.downDir = 1;
    p.after = 'flee'; p.threat = v.pos.clone();
    this.list.push(p);
  }

  // global events
  panic(pos, radius, severity = 1) {
    for (const p of this.list) {
      if (p.kind !== 'civ' || p.state === 'down' || p.state === 'dead') continue;
      const d = p.h.pos.distanceTo(pos);
      if (d < radius) {
        if (p.aggro && severity < 2 && d < 8) { p.state = 'fight'; continue; }
        p.state = 'flee'; p.threat = pos.clone(); p.timer = 7 + Math.random() * 6;
        if (Math.random() < 0.3) p.h.wave = 1;
      }
    }
  }
  witnesses(pos, radius) {
    let n = 0;
    for (const p of this.list) if (p.kind === 'civ' && p.state !== 'dead' && p.h.pos.distanceTo(pos) < radius) n++;
    return n;
  }

  damage(p, amount, from, dir) {
    if (p.state === 'dead') return;
    p.health -= amount;
    if (from === 'player') {
      p.hitByPlayer = true;
      if (p.kind === 'civ') this.game.police.reportCrime(p.health <= 0 ? 'kill' : 'assault', p.h.pos);
      if (p.kind === 'cop') this.game.police.reportCrime(p.health <= 0 ? 'killCop' : 'assaultCop', p.h.pos);
      if (p.kind === 'gang' || p.kind === 'cop') p.state = p.state === 'down' ? 'down' : 'combat';
    }
    if (p.health <= 0) {
      p.state = 'down'; p.dead = true; p.timer = 25;
      p.h.downDir = 1;
      if (dir) { p.vel.set(dir.x * 3, 0, dir.z * 3); }
      if (from === 'player') this.game.onPedKilled(p);
    } else if (p.kind === 'civ') {
      if (p.aggro && from === 'player') p.state = 'fight';
      else { p.state = 'flee'; p.threat = this.game.player.position.clone(); p.timer = 10; }
    }
  }

  knockDown(p, vel, dmg, from) {
    if (p.state === 'dead') return;
    p.state = 'down'; p.timer = 2.5 + Math.random();
    p.vel.set(vel.x * 0.7, Math.min(6, 2 + Math.hypot(vel.x, vel.z) * 0.25), vel.z * 0.7);
    p.h.downDir = 1;
    p.h.yaw = Math.atan2(-vel.x, -vel.z);
    p.after = p.kind === 'civ' ? 'flee' : 'combat';
    p.threat = p.h.pos.clone().sub(vel);
    this.damage(p, dmg, from, vel.clone().normalize());
    this.game.audio.playAt('punch', p.h.pos, { volume: 0.8 });
  }

  update(dt) {
    const g = this.game;
    const focus = g.player.position;
    // population
    this.spawnT -= dt;
    if (this.spawnT < 0) {
      this.spawnT = 0.3;
      const civs = this.list.filter((p) => p.kind === 'civ').length;
      const night = g.env.night;
      const want = this.target * g.settings.data.density * (night > 0.6 ? 0.6 : 1);
      if (civs < want) { this.spawnCiv(focus.x, focus.z); if (civs < want * 0.5) this.spawnCiv(focus.x, focus.z); }
      for (const p of [...this.list]) {
        const d = p.h.pos.distanceTo(focus);
        if ((d > 150 && !p.mission) || (p.dead && p.timer <= 0 && d > 30)) this.remove(p);
      }
    }
    const vehicles = g.vehicles.list;
    for (const p of this.list) {
      const h = p.h;
      if (h.vehicle) continue;
      // vehicle impacts
      if (p.state !== 'dead') {
        for (const v of vehicles) {
          const sp = v.speed;
          const dx = h.pos.x - v.pos.x, dz = h.pos.z - v.pos.z;
          if (dx * dx + dz * dz > (v.radius + 1) ** 2) continue;
          const touched = pushOutOfVehicle(h.pos, 0.35, v);
          if (touched && sp > 3.5 && p.state !== 'down') {
            this.knockDown(p, v.vel, sp * 6, v.isPlayer ? 'player' : null);
            if (v.isPlayer) g.onPlayerHitPed(p, sp);
          } else if (touched && p.state === 'walk' && v.isPlayer && sp < 1) {
            // bumped by a slow car: annoyed
            if (Math.random() < 0.02) { p.state = 'flee'; p.threat = v.pos.clone(); p.timer = 3; }
          }
        }
      }
      this.brain(p, dt);
      // separation from player
      if (!g.player.vehicle && p.state !== 'down') {
        const pp = g.player.human.pos;
        const dx = h.pos.x - pp.x, dz = h.pos.z - pp.z, d = Math.hypot(dx, dz);
        if (d < 0.65 && d > 0.001) { h.pos.x += dx / d * (0.65 - d); h.pos.z += dz / d * (0.65 - d); }
      }
      // world collision + ground
      if (p.state !== 'dead') {
        const o = g.world.resolveCircle(h.pos.x, h.pos.z, 0.3, h.pos.y, h.pos.y + 1.7, {});
        h.pos.x = o.x; h.pos.z = o.z;
        if (o.hit && (p.state === 'flee' || p.state === 'wander')) { p.fleeYaw = (p.fleeYaw || 0) + (Math.random() < 0.5 ? 1.4 : -1.4); }
      }
      const gy = groundH(h.pos.x, h.pos.z);
      if (p.state === 'down' && p.vel.y !== 0) {
        p.vel.y -= 18 * dt; h.pos.y += p.vel.y * dt;
        if (h.pos.y <= gy) { h.pos.y = gy; p.vel.y = 0; }
      } else h.pos.y = gy;
      p.onRoad = onRoad(h.pos.x, h.pos.z);
    }
  }

  brain(p, dt) {
    const h = p.h, g = this.game;
    p.timer -= dt;
    switch (p.state) {
      case 'walk': this.walk(p, dt); break;
      case 'idle':
        h.mode = 'idle'; h.speed = 0;
        if (p.timer < 0) { p.state = 'walk'; h.wave = 0; }
        break;
      case 'flee': {
        const t = p.threat || g.player.position;
        let ang = Math.atan2(h.pos.x - t.x, h.pos.z - t.z) + (p.fleeYaw || 0);
        h.yaw = dampAngle(h.yaw, ang, 6, dt);
        const sp = 5.6;
        h.pos.x += Math.sin(h.yaw) * sp * dt; h.pos.z += Math.cos(h.yaw) * sp * dt;
        h.mode = 'run'; h.speed = sp;
        if (p.timer < 0) { p.state = 'wander'; p.timer = 20; p.fleeYaw = 0; h.wave = 0; }
        break;
      }
      case 'wander': {
        // walk back toward nearest sidewalk loop and resume
        const bx = clamp(Math.floor((h.pos.x - roadCoord(0)) / 100), 0, N - 1), bz = clamp(Math.floor((h.pos.z - roadCoord(0)) / 100), 0, N - 1);
        let best = 0, bd = Infinity;
        for (let k = 0; k < 4; k++) { const c = this.corner(bx, bz, k); const d = Math.hypot(c[0] - h.pos.x, c[1] - h.pos.z); if (d < bd) { bd = d; best = k; } }
        p.bx = bx; p.bz = bz; p.k = best; p.dir = Math.random() < 0.5 ? 1 : -1;
        p.state = 'walk';
        break;
      }
      case 'down': {
        h.downT = Math.min(1, h.downT + dt * 4);
        h.mode = 'idle'; h.speed = 0;
        p.vel.x *= Math.exp(-4 * dt); p.vel.z *= Math.exp(-4 * dt);
        h.pos.x += p.vel.x * dt; h.pos.z += p.vel.z * dt;
        if (p.dead) { if (p.timer < 0) h.visible = false; break; }
        if (p.timer < 0) {
          h.downT = Math.max(0, h.downT - dt * 3);
          if (h.downT <= 0) { p.state = p.after || 'walk'; p.timer = 8; if (p.state === 'flee') p.threat = p.threat || g.player.position.clone(); }
        }
        break;
      }
      case 'fight': this.fight(p, dt); break;
      case 'combat': this.combat(p, dt); break;
      case 'guard': this.guard(p, dt); break;
    }
    if (p.state !== 'down') h.downT = Math.max(0, h.downT - dt * 3);
    if (h.punch > 0) h.punch = h.punch + dt * 3 > 1 ? 0 : h.punch + dt * 3;
  }

  walk(p, dt) {
    const h = p.h;
    const c = this.corner(p.bx, p.bz, p.k);
    const dx = c[0] - h.pos.x, dz = c[1] - h.pos.z, d = Math.hypot(dx, dz);
    if (d < 0.8) {
      // at a corner: continue around, or cross the street to the neighbour block
      if (Math.random() < 0.35) {
        const k = p.k;
        // crossing direction depends on which corner we're at and the walking direction
        const opts = [];
        const cx = [[-1, 0], [1, 0], [1, 0], [-1, 0]][k], cz = [[0, -1], [0, -1], [0, 1], [0, 1]][k];
        if (p.bx + cx[0] >= 0 && p.bx + cx[0] < N) opts.push([cx[0], 0]);
        if (p.bz + cz[1] >= 0 && p.bz + cz[1] < N) opts.push([0, cz[1]]);
        if (opts.length) {
          const [ox, oz] = opts[Math.floor(Math.random() * opts.length)];
          // mirror corner index across the street
          const map = ox ? [1, 0, 3, 2] : [3, 2, 1, 0];
          p.bx += ox; p.bz += oz; p.k = map[k];
          p.state = 'walk';
          return;
        }
      }
      p.k = (p.k + (p.dir > 0 ? 1 : 3)) % 4;
      if (Math.random() < 0.12) { p.state = 'idle'; p.timer = 2 + Math.random() * 5; if (Math.random() < 0.5) p.h.wave = 1; }
      return;
    }
    const yaw = Math.atan2(dx, dz);
    h.yaw = dampAngle(h.yaw, yaw, 8, dt);
    const sp = p.onRoad ? p.speed * 1.6 : p.speed;
    // slow down if someone is right in front
    h.pos.x += Math.sin(h.yaw) * sp * dt; h.pos.z += Math.cos(h.yaw) * sp * dt;
    h.mode = 'walk'; h.speed = sp;
  }

  // civilian fist fight with the player
  fight(p, dt) {
    const h = p.h, g = this.game, pl = g.player;
    if (pl.vehicle || pl.state === 'dead') { p.state = 'walk'; return; }
    const t = pl.human.pos;
    const d = h.pos.distanceTo(t);
    h.yaw = dampAngle(h.yaw, Math.atan2(t.x - h.pos.x, t.z - h.pos.z), 8, dt);
    if (d > 1.3) { const sp = 4.5; h.pos.x += Math.sin(h.yaw) * sp * dt; h.pos.z += Math.cos(h.yaw) * sp * dt; h.mode = 'run'; h.speed = sp; }
    else {
      h.mode = 'idle'; h.speed = 0;
      p.fireT -= dt;
      if (p.fireT < 0) { p.fireT = 0.9 + Math.random() * 0.5; h.punch = 0.01; setTimeout(() => { if (h.pos.distanceTo(pl.human.pos) < 1.6 && p.state === 'fight') { pl.damage(6, 'ped'); g.audio.playAt('punch', h.pos); } }, 150); }
    }
    if (d > 30) p.state = 'walk';
  }

  guard(p, dt) {
    // stand near guard point until player comes close / shoots
    const h = p.h, g = this.game;
    const pp = g.player.position;
    h.mode = 'idle'; h.speed = 0; h.aim = Math.max(0, h.aim - dt * 3);
    if (p.guard) {
      const dx = p.guard.x - h.pos.x, dz = p.guard.z - h.pos.z;
      if (Math.hypot(dx, dz) > 1) { h.yaw = dampAngle(h.yaw, Math.atan2(dx, dz), 6, dt); h.pos.x += Math.sin(h.yaw) * 1.4 * dt; h.pos.z += Math.cos(h.yaw) * 1.4 * dt; h.mode = 'walk'; h.speed = 1.4; }
    }
    if (h.pos.distanceTo(pp) < (p.alertRadius || 22) || p.hitByPlayer) p.state = 'combat';
  }

  // armed hostile (cop or gang)
  combat(p, dt) {
    const h = p.h, g = this.game, pl = g.player;
    if (p.kind === 'cop' && g.police.wanted === 0) { p.state = 'walk'; h.hasGun = false; h.aim = 0; this.toWalk(p); return; }
    if (pl.state === 'dead') { h.aim = Math.max(0, h.aim - dt * 3); h.mode = 'idle'; h.speed = 0; return; }
    const t = pl.position;
    const dx = t.x - h.pos.x, dz = t.z - h.pos.z, d = Math.hypot(dx, dz);
    const yaw = Math.atan2(dx, dz);
    h.yaw = dampAngle(h.yaw, yaw, 8, dt);
    const los = d < 70 && g.world.lineOfSight(h.pos.x, h.pos.y + 1.5, h.pos.z, t.x, t.y + 1.2, t.z);
    const wantRange = p.kind === 'cop' && !pl.vehicle && g.police.wanted <= 1 ? 2.2 : 14;
    if (!los || d > wantRange) {
      const sp = d > 25 ? 5.8 : 3.6;
      h.pos.x += Math.sin(h.yaw) * sp * dt; h.pos.z += Math.cos(h.yaw) * sp * dt;
      h.mode = 'run'; h.speed = sp; h.aim = Math.max(0, h.aim - dt * 4);
    } else {
      h.mode = 'idle'; h.speed = 0;
      h.aim = Math.min(1, h.aim + dt * 4);
      h.aimPitch = clamp(Math.atan2(t.y - h.pos.y, d) * 0.5, -0.5, 0.5);
    }
    // cops at 1 star try to arrest instead of shooting
    const shoots = p.kind !== 'cop' || g.police.wanted >= 2 || pl.vehicle;
    p.fireT -= dt;
    if (shoots && los && d < 55 && h.aim > 0.8 && p.fireT < 0) {
      p.fireT = 0.45 + Math.random() * 0.8;
      g.combat.npcShoot(p, t, d);
    }
    if (p.kind === 'cop' && !shoots) h.hasGun = false; else h.hasGun = true;
  }
  toWalk(p) {
    const h = p.h;
    p.bx = clamp(Math.floor((h.pos.x - roadCoord(0)) / 100), 0, N - 1); p.bz = clamp(Math.floor((h.pos.z - roadCoord(0)) / 100), 0, N - 1);
    p.k = 0; p.dir = 1; p.state = 'wander';
  }

  // nearest ped to a ray (for shooting); returns {ped, t}
  raycast(ox, oy, oz, dx, dy, dz, maxD) {
    let best = null, bt = maxD;
    for (const p of this.list) {
      if (p.state === 'dead' || p.h.vehicle || !p.h.visible) continue;
      const lying = p.h.downT > 0.5;
      const t = rayCapsule(ox, oy, oz, dx, dy, dz, p.h.pos, lying ? 0.4 : 1.75, lying ? 0.55 : 0.38);
      if (t >= 0 && t < bt) { bt = t; best = p; }
    }
    return best ? { ped: best, t: bt } : null;
  }
}

// ray vs vertical capsule (segment from base to base+height)
export function rayCapsule(ox, oy, oz, dx, dy, dz, base, height, r) {
  // sample-based closest approach (cheap and robust enough for gameplay)
  const cx = base.x - ox, cz = base.z - oz;
  const tc = cx * dx + cz * dz; // along ray in xz
  const hlen = Math.hypot(dx, dz) || 1e-6;
  const t = tc / (hlen * hlen);
  if (t < 0) return -1;
  const px = ox + dx * t, pz = oz + dz * t, py = oy + dy * t;
  const dist = Math.hypot(px - base.x, pz - base.z);
  if (dist > r) return -1;
  if (py < base.y - 0.1 || py > base.y + height + 0.1) return -1;
  return t;
}
export { wrapAngle, _v };

// Fill the streets around a point immediately (used when a game starts / player respawns)
Peds.prototype.populate = function (px, pz, n) {
  for (let i = 0; i < n; i++) this.spawnCiv(px, pz, 8, 110);
};

const GREET = {
  day: ['E aí, tudo certo?', 'Dia lindo pra praia, né?', 'Viu o preço do açaí? Absurdo!', 'Cuidado com os Corvos por aqui.', 'Tô atrasado pro trabalho!', 'Bom dia, meu rei!', 'Já ouviu a Pulso 101.3? Só pedrada.'],
  night: ['Tá tarde pra andar sozinho…', 'Bora pra Boate Eclipse?', 'Essa cidade não dorme.', 'Boa noite, vizinho.', 'Viu as luzes da Roda Solar?'],
  wanted: ['Sai de perto de mim!', 'Não quero confusão!', 'A polícia tá te procurando, hein?'],
};
// Talk to a nearby pedestrian (E). Returns true if someone answered.
Peds.prototype.talk = function (player) {
  const pp = player.human.pos;
  let best = null, bd = 2.6;
  for (const p of this.list) {
    if (p.kind !== 'civ' || (p.state !== 'walk' && p.state !== 'idle')) continue;
    const d = p.h.pos.distanceTo(pp);
    if (d < bd) { bd = d; best = p; }
  }
  if (!best) return false;
  const g = this.game;
  best.state = 'idle'; best.timer = 4;
  best.h.yaw = Math.atan2(pp.x - best.h.pos.x, pp.z - best.h.pos.z);
  best.h.wave = 1;
  const pool = g.police.wanted > 0 ? GREET.wanted : g.env.isNight ? GREET.night : GREET.day;
  g.hud.notify(`<b>Pedestre:</b> “${pool[Math.floor(Math.random() * pool.length)]}”`, 3);
  if (g.police.wanted > 0) { best.state = 'flee'; best.threat = pp.clone(); best.timer = 6; }
  return true;
};
// Pedestrians react when the player points a gun at them
Peds.prototype.aimedAt = function (origin, dir) {
  for (const p of this.list) {
    if (p.kind !== 'civ' || p.state === 'down' || p.state === 'flee' || p.dead) continue;
    const dx = p.h.pos.x - origin.x, dz = p.h.pos.z - origin.z;
    const d = Math.hypot(dx, dz);
    if (d > 25 || d < 0.5) continue;
    if ((dx * dir.x + dz * dir.z) / d > 0.97) {
      p.state = 'flee'; p.threat = origin.clone(); p.timer = 8; p.h.wave = 1;
    }
  }
};
