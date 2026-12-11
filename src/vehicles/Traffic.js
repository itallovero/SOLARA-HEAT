// Vehicle manager: traffic (kinematic lane following with lights & following
// distance), parked cars, physics vehicles, car-car collisions, AI drivers.
import * as THREE from 'three';
import { Vehicle } from './Vehicle.js';
import { WheelRenderer, TRAFFIC_TYPES, CAR_COLORS } from './VehicleModels.js';
import { Roads, DIRS } from './Roads.js';
import { Human } from '../actors/Humans.js';
import { clamp, wrapAngle, pick, damp } from '../core/util.js';
import { N, roadCoord } from '../world/CityLayout.js';

const _v = new THREE.Vector3();

export class VehicleManager {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.roads = new Roads();
    this.list = [];
    this.wheels = new WheelRenderer(this.scene, 520);
    this.trafficTarget = 26;
    this.parkedTarget = 22;
    this.spawnTimer = 0;
    this.lightTimer = 0;
    this.buildTrafficLights();
  }

  buildTrafficLights() {
    const poles = this.game.city.trafficLightPoles;
    const g = new THREE.BoxGeometry(0.26, 0.26, 0.26);
    const m = new THREE.MeshBasicMaterial({ toneMapped: false });
    this.tl = new THREE.InstancedMesh(g, m, poles.length * 2);
    const mm = new THREE.Matrix4();
    poles.forEach((p, k) => {
      mm.makeTranslation(p.x, 3.9, p.z); this.tl.setMatrixAt(k * 2, mm);
      mm.makeTranslation(p.x, 3.6, p.z); this.tl.setMatrixAt(k * 2 + 1, mm);
      this.tl.setColorAt(k * 2, new THREE.Color(1, 0, 0)); this.tl.setColorAt(k * 2 + 1, new THREE.Color(0, 1, 0));
    });
    this.scene.add(this.tl);
  }
  updateLights() {
    const poles = this.game.city.trafficLightPoles;
    const c = new THREE.Color();
    poles.forEach((p, k) => {
      if (p.i < 0 || p.j < 0 || p.i > N || p.j > N) return;
      const st = this.roads.light(p.i, p.j, p.axis === 'NS' ? 1 : 0);
      this.tl.setColorAt(k * 2, c.setRGB(st === 'R' ? 4 : st === 'Y' ? 4 : 0.08, st === 'Y' ? 2.6 : 0.03, 0.02));
      this.tl.setColorAt(k * 2 + 1, c.setRGB(0.02, st === 'G' ? 4 : 0.08, st === 'G' ? 1.6 : 0.04));
    });
    this.tl.instanceColor.needsUpdate = true;
  }

  // ------------------------------------------------------------ creation
  create(type, color, x, z, yaw, state = 'parked') {
    const v = new Vehicle(this.scene, type, color || pick(CAR_COLORS));
    v.place(x, z, yaw);
    v.state = state;
    if (this.game.renderer && !this.shadowCars) v.group.traverse((o) => { if (o.isMesh) o.castShadow = this.game.settings.data.shadows > 1; });
    this.list.push(v);
    return v;
  }
  remove(v) {
    const i = this.list.indexOf(v);
    if (i >= 0) this.list.splice(i, 1);
    if (v.driver && v.driver !== this.game.player.human) { this.game.humans.remove(v.driver); v.driver = null; }
    for (const p of v.passengers || []) this.game.humans.remove(p);
    v.dispose();
  }

  populate(px, pz) {
    for (let i = 0; i < this.trafficTarget * this.game.settings.data.density; i++) this.spawnTraffic(px, pz, 25);
    for (let i = 0; i < this.parkedTarget * this.game.settings.data.density; i++) this.spawnParked(px, pz, 10);
  }
  spawnTraffic(px, pz, minD = 70) {
    const R = this.roads;
    for (let tries = 0; tries < 6; tries++) {
      const i = Math.floor(Math.random() * (N + 1)), j = Math.floor(Math.random() * (N + 1)), d = Math.floor(Math.random() * 4);
      const [fx, fz] = DIRS[d];
      if (!R.valid(i + fx, j + fz)) continue;
      const nd = R.nextDir(i + fx, j + fz, d);
      const path = R.buildPath(i, j, d, nd);
      const t = Math.random() * 0.8;
      const a = path.pts[0], b = path.pts[1];
      const x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t;
      const dist = Math.hypot(x - px, z - pz);
      if (dist < minD || dist > 230) continue;
      if (minD > 30 && this.isVisible(x, z) && dist < 140) continue;
      if (this.list.some((o) => Math.abs(o.pos.x - x) < 9 && Math.abs(o.pos.z - z) < 9)) continue;
      const type = pick(TRAFFIC_TYPES);
      const v = this.create(type, null, x, z, Math.atan2(fx, fz), 'ai');
      v.path = path; v.pi = 1; v.cruise = 10 + Math.random() * 5; v.aiSpeed = v.cruise * 0.7;
      this.addDriver(v);
      return v;
    }
    return null;
  }
  addDriver(v, look = {}) {
    const h = new Human(look);
    h.mode = 'drive';
    if (this.game.humans.add(h)) { v.driver = h; h.vehicle = v; }
    return h;
  }
  spawnParked(px, pz, minD = 40) {
    const spots = this.game.city.parking.concat(this.roads.parkSpots);
    for (let tries = 0; tries < 8; tries++) {
      const s = spots[Math.floor(Math.random() * spots.length)];
      const d = Math.hypot(s.x - px, s.z - pz);
      if (d < minD || d > 170) continue;
      if (minD > 20 && this.isVisible(s.x, s.z) && d < 110) continue;
      if (this.list.some((o) => Math.abs(o.pos.x - s.x) < 5 && Math.abs(o.pos.z - s.z) < 5)) continue;
      const v = this.create(pick(TRAFFIC_TYPES.filter((t) => t !== 'taxi')), null, s.x, s.z, s.yaw ?? s.rot ?? 0, 'parked');
      v.parkedSpawn = true;
      return v;
    }
    return null;
  }
  isVisible(x, z) {
    const cam = this.game.camera;
    _v.set(x - cam.position.x, 0, z - cam.position.z).normalize();
    const f = new THREE.Vector3(); cam.getWorldDirection(f); f.y = 0; f.normalize();
    return _v.dot(f) > 0.45;
  }

  // ------------------------------------------------------------ per-frame
  update(dt) {
    const game = this.game;
    const focus = game.player.position;
    this.roads.update(dt);
    this.lightTimer -= dt;
    if (this.lightTimer < 0) { this.lightTimer = 0.25; this.updateLights(); }

    // population management
    this.spawnTimer -= dt;
    if (this.spawnTimer < 0) {
      this.spawnTimer = 0.4;
      const traffic = this.list.filter((v) => v.state === 'ai' && !v.mission).length;
      const parked = this.list.filter((v) => v.parkedSpawn).length;
      const dens = game.settings.data.density;
      if (traffic < this.trafficTarget * dens) this.spawnTraffic(focus.x, focus.z);
      if (parked < this.parkedTarget * dens) this.spawnParked(focus.x, focus.z);
      // despawn far vehicles that nobody cares about
      for (const v of [...this.list]) {
        if (v.isPlayer || v.mission || v === game.player.lastVehicle || v.persistent) continue;
        const d = Math.hypot(v.pos.x - focus.x, v.pos.z - focus.z);
        if (d > 280 || (v.state === 'wreck' && d > 120)) this.remove(v);
      }
    }

    const fx = game.fx, world = game.world, night = game.env.night;
    for (const v of this.list) {
      if (v.state === 'ai') this.updateTraffic(v, dt);
      else if (v.state === 'physics' || v.state === 'wreck') {
        if (v.ai) v.ai(v, dt);
        else if (!v.isPlayer) { v.input.throttle = 0; v.input.steer = 0; v.input.handbrake = v.speed < 4; }
        if (v.state === 'wreck') { v.input.throttle = 0; v.input.handbrake = true; }
        v.updatePhysics(dt, world, fx);
      } else if (v.state === 'parked') {
        v.vel.set(0, 0, 0);
      }
      if (v.updateEffects(dt, fx, night)) game.onVehicleExploded(v);
    }
    this.collideVehicles(dt);
    // drivers + wheels
    this.wheels.begin();
    for (const v of this.list) {
      v.syncMesh(dt, this.wheels);
      if (v.driver) this.seat(v, v.driver, 0);
      if (v.passengers) v.passengers.forEach((p, k) => this.seat(v, p, k + 1));
      if (v.isPolice) game.audio.setSiren(v.id, v.sirenOn && v.state !== 'wreck' ? v.pos : null);
    }
    this.wheels.end();
  }

  seat(v, h, idx) {
    const sx = idx === 0 ? 0.38 : -0.38, sz = idx < 2 ? -0.15 : -1.0;
    v.localToWorld(sx, 0, sz, h.pos);
    h.pos.y = v.bodyY + (v.spec.wheelR - 0.1);
    h.yaw = v.yaw;
    h.mode = 'drive';
    h.speed = 0;
    h.steer = v.steerAngle * 2;
    h.visible = true;
  }

  updateTraffic(v, dt) {
    const R = this.roads, game = this.game;
    const p = v.path;
    if (!p) { v.state = 'parked'; return; }
    // target speed
    let target = v.cruise;
    const cur = p.pts[v.pi];
    const prev = p.pts[v.pi - 1];
    if (cur.kind === 'turn' && p.nd !== p.d) target = Math.min(target, 7);
    // traffic light
    if (cur.kind === 'stop') {
      const dStop = Math.hypot(cur.x - v.pos.x, cur.z - v.pos.z);
      const st = R.light(p.bi, p.bj, p.axis);
      if (st !== 'G' && !(st === 'Y' && dStop < 9)) {
        target = Math.min(target, Math.max(0, Math.sqrt(Math.max(0, dStop - 1.5) * 2 * 5)));
        if (dStop < 1.8) target = 0;
      } else if (p.nd !== p.d) target = Math.min(target, 4 + dStop * 0.35);
    }
    // following distance / obstacles in front
    const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw);
    let blocker = null, gap = 99;
    const check = (x, z, w, who) => {
      const dx = x - v.pos.x, dz = z - v.pos.z;
      const ahead = dx * fx + dz * fz;
      if (ahead < 0 || ahead > 26) return;
      const lat = Math.abs(dx * fz - dz * fx);
      if (lat > w) return;
      if (ahead < gap) { gap = ahead; blocker = who; }
    };
    for (const o of this.list) if (o !== v) check(o.pos.x, o.pos.z, 2.2, o);
    const pl = game.player;
    if (!pl.vehicle && pl.human.downT < 0.5) check(pl.position.x, pl.position.z, 1.8, 'player');
    for (const ped of game.peds.list) if (ped.onRoad) check(ped.h.pos.x, ped.h.pos.z, 1.6, 'ped');
    if (blocker) {
      const safe = Math.max(0, (gap - v.L * 0.5 - 4.5) * 1.1);
      target = Math.min(target, safe);
      if ((blocker === 'player' || (blocker.isPlayer)) && gap < 14 && v.speedNow < 1) {
        v.honkT = (v.honkT || 0) + dt;
        if (v.honkT > 1.8) { v.honkT = -2 - Math.random() * 4; game.audio.playAt('horn', v.pos, { volume: 0.6 }); }
      }
    }
    // integrate kinematic speed
    v.speedNow = v.speedNow ?? v.aiSpeed;
    const acc = target > v.speedNow ? 3 : 9;
    v.speedNow += clamp(target - v.speedNow, -acc * dt, acc * dt);
    v.braking = target < v.speedNow - 0.5 || v.speedNow < 0.3;
    // advance along polyline
    let move = v.speedNow * dt;
    let x = v.pos.x, z = v.pos.z;
    let guard = 0;
    while (move > 0 && guard++ < 10) {
      const t = p.pts[v.pi];
      const dx = t.x - x, dz = t.z - z, d = Math.hypot(dx, dz);
      if (d <= move) {
        x = t.x; z = t.z; move -= d;
        v.pi++;
        if (v.pi >= p.pts.length) {
          const ni = p.bi, nj = p.bj, nd = p.nd;
          const [fx2, fz2] = DIRS[nd];
          v.path = R.buildPath(ni, nj, nd, R.valid(ni + fx2, nj + fz2) ? R.nextDir(ni + fx2, nj + fz2, nd) : (nd + 2) % 4);
          v.pi = 1;
          // path starts at laneStart which equals the end of the turn
          break;
        }
      } else { x += dx / d * move; z += dz / d * move; move = 0; }
    }
    const tp = v.path.pts[Math.min(v.pi, v.path.pts.length - 1)];
    const yaw = Math.atan2(tp.x - x, tp.z - z);
    const ny = Math.abs(wrapAngle(yaw - v.yaw)) > 0.0001 && v.speedNow > 0.05 ? v.yaw + wrapAngle(yaw - v.yaw) * Math.min(1, dt * 8) : v.yaw;
    v.setKinematic(x, z, ny, v.speedNow, dt);
    void prev;
  }

  // switch a traffic car to physics (after collision / carjack)
  disturb(v) {
    if (v.state !== 'ai') return;
    v.state = 'physics';
    v.disturbed = true;
    const dr = v.driver;
    v.ai = (veh, dt) => {
      veh.input.throttle = 0; veh.input.handbrake = true; veh.input.steer = 0;
      veh.calmT = (veh.calmT || 0) + dt;
      if (veh.calmT > 3 + Math.random() && veh.driver === dr && dr && veh.health > 300) {
        // drive off with a path follower
        const ln = this.roads.nearestLane(veh.pos.x, veh.pos.z);
        if (ln && ln.dist < 12) {
          const path = this.roads.buildPath(ln.i, ln.j, ln.d, this.roads.nextDir(ln.i + DIRS[ln.d][0], ln.j + DIRS[ln.d][1], ln.d));
          veh.ai = makePathDriver(this, path, 16);
        } else veh.calmT = -2;
      }
    };
  }

  collideVehicles(dt) {
    const L = this.list;
    for (let a = 0; a < L.length; a++) {
      const A = L[a];
      for (let b = a + 1; b < L.length; b++) {
        const B = L[b];
        const dx = B.pos.x - A.pos.x, dz = B.pos.z - A.pos.z;
        const rr = A.radius + B.radius;
        if (dx * dx + dz * dz > rr * rr) continue;
        if (Math.abs(A.pos.y - B.pos.y) > 1.5) continue;
        this.resolvePair(A, B, dt);
      }
    }
  }
  resolvePair(A, B) {
    // 3 circles per car
    const circ = (v) => {
      const r = v.W * 0.5, sy = Math.sin(v.yaw), cy = Math.cos(v.yaw);
      return [-(v.L / 2 - r), 0, v.L / 2 - r].map((o) => [v.pos.x + sy * o, v.pos.z + cy * o, r]);
    };
    const ca = circ(A), cb = circ(B);
    let nx = 0, nz = 0, pen = 0, cnt = 0, px = 0, pz = 0;
    for (const [ax, az, ar] of ca) for (const [bx, bz, br] of cb) {
      const dx = bx - ax, dz = bz - az, d = Math.hypot(dx, dz), m = ar + br;
      if (d < m && d > 1e-4) { nx += dx / d; nz += dz / d; pen = Math.max(pen, m - d); cnt++; px += (ax + bx) / 2; pz += (az + bz) / 2; }
    }
    if (!cnt) return;
    const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    const mA = A.state === 'parked' || A.state === 'ai' ? A.mass * 1.4 : A.mass;
    const mB = B.state === 'parked' || B.state === 'ai' ? B.mass * 1.4 : B.mass;
    const rvx = B.vel.x - A.vel.x, rvz = B.vel.z - A.vel.z;
    const vn = rvx * nx + rvz * nz;
    const impact = Math.max(0, -vn);
    // wake up passive cars when hit hard enough
    if (impact > 1.5) {
      for (const V of [A, B]) {
        if (V.state === 'ai') this.disturb(V);
        else if (V.state === 'parked') { V.state = 'physics'; V.input.handbrake = true; }
      }
    }
    const wA = (A.state === 'parked' || A.state === 'ai') ? 0.2 : mB / (mA + mB);
    const wB = (B.state === 'parked' || B.state === 'ai') ? 0.2 : mA / (mA + mB);
    const s = (wA + wB) || 1;
    A.pos.x -= nx * pen * wA / s; A.pos.z -= nz * pen * wA / s;
    B.pos.x += nx * pen * wB / s; B.pos.z += nz * pen * wB / s;
    if (vn < 0) {
      const e = 0.3;
      const j = -(1 + e) * vn / (1 / mA + 1 / mB);
      A.vel.x -= j * nx / mA; A.vel.z -= j * nz / mA;
      B.vel.x += j * nx / mB; B.vel.z += j * nz / mB;
      // spin
      A.yawRate += (Math.random() - 0.5) * impact * 0.05;
      B.yawRate += (Math.random() - 0.5) * impact * 0.05;
      if (impact > 3) {
        const dmg = impact * impact * 0.9;
        A.damage(dmg * mB / (mA + mB) * 2, B.isPlayer ? 'player' : null);
        B.damage(dmg * mA / (mA + mB) * 2, A.isPlayer ? 'player' : null);
        const pt = { x: px / cnt, y: (A.pos.y + B.pos.y) / 2 + 0.6, z: pz / cnt };
        if (impact > 5) this.game.fx.burst('spark', pt, Math.min(40, impact * 2.5) | 0, 6);
        this.game.audio.playAt(impact > 8 ? 'impact_car' : 'impact_light', pt, { volume: clamp(impact / 20, 0.2, 1) });
        this.game.onVehicleCollision(A, B, impact);
      }
    }
  }

  nearestEnterable(pos, maxD = 4.5) {
    let best = null, bd = maxD;
    for (const v of this.list) {
      if (v.state === 'wreck' || v.isPlayer) continue;
      const d = v.pos.distanceTo(pos) - v.W * 0.5;
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }
  clearAll() { for (const v of [...this.list]) if (!v.isPlayer && !v.persistent) this.remove(v); }
}

// ---------------------------------------------------------------- AI drivers
// Generic steering toward a point with desired speed (pure pursuit + stuck recovery)
export function steerToward(v, tx, tz, desired, dt, aggressive = false) {
  const dx = tx - v.pos.x, dz = tz - v.pos.z;
  const ang = wrapAngle(Math.atan2(dx, dz) - v.yaw);
  const fs = v.forwardSpeed;
  v.stuckT = v.stuckT || 0; v.reverseT = v.reverseT || 0;
  if (v.reverseT > 0) {
    v.reverseT -= dt;
    v.input.throttle = -1; v.input.steer = -Math.sign(ang) || 1; v.input.handbrake = false;
    return;
  }
  // slow down for sharp turns so the tyre grip limit isn't exceeded
  if (Math.abs(ang) > 0.25) desired = Math.min(desired, Math.max(7, 30 - Math.abs(ang) * 20));
  let steer = clamp(ang * 2.2, -1, 1);
  if (fs < -1) steer = -steer;
  let thr;
  const err = desired - fs;
  thr = clamp(err * 0.4, -1, 1);
  if (Math.abs(ang) > 1.2 && fs > 8) thr = Math.min(thr, -0.5);
  if (Math.abs(ang) > 2.4 && !aggressive) thr = -0.6;
  v.input.throttle = thr; v.input.steer = steer;
  v.input.handbrake = aggressive && Math.abs(ang) > 0.9 && fs > 14;
  // stuck detection
  if (thr > 0.3 && v.speed < 1.2) v.stuckT += dt; else v.stuckT = Math.max(0, v.stuckT - dt);
  if (v.stuckT > 1.4) { v.stuckT = 0; v.reverseT = 1.1 + Math.random() * 0.6; }
}

export function makePathDriver(mgr, path, speed) {
  let p = path, pi = 1;
  return (v, dt) => {
    let t = p.pts[pi];
    if (Math.hypot(t.x - v.pos.x, t.z - v.pos.z) < 5) {
      pi++;
      if (pi >= p.pts.length) {
        const R = mgr.roads; const [fx, fz] = DIRS[p.nd];
        p = R.buildPath(p.bi, p.bj, p.nd, R.valid(p.bi + fx, p.bj + fz) ? R.nextDir(p.bi + fx, p.bj + fz, p.nd) : (p.nd + 2) % 4);
        pi = 1;
      }
      t = p.pts[pi];
    }
    const slow = t.kind === 'turn' ? 8 : speed;
    steerToward(v, t.x, t.z, slow, dt);
  };
}

// Pursuit: route over the road grid toward target, ram when close
export function makePursuitDriver(mgr, getTarget, opts = {}) {
  let route = [], ri = 0, replan = 0;
  const speed = opts.speed || 30;
  return (v, dt) => {
    const tgt = getTarget();
    if (!tgt) { v.input.throttle = 0; v.input.handbrake = true; return; }
    const d = Math.hypot(tgt.x - v.pos.x, tgt.z - v.pos.z);
    replan -= dt;
    const los = d < 60 && mgr.game.world.lineOfSight(v.pos.x, v.pos.y + 1, v.pos.z, tgt.x, (tgt.y || 0) + 1, tgt.z);
    if (los || d < 30) {
      // lead the target slightly
      const lead = opts.ram === false ? 0 : 0.4;
      const tx = tgt.x + (tgt.vx || 0) * lead, tz = tgt.z + (tgt.vz || 0) * lead;
      const want = opts.ram === false && d < 14 ? 0 : clamp(d * 0.9, 6, speed);
      steerToward(v, tx, tz, want, dt, true);
      return;
    }
    if (replan < 0 || ri >= route.length) {
      replan = 2;
      const R = mgr.roads;
      const nodes = R.routeNodes(R.nearestNode(v.pos.x, v.pos.z), R.nearestNode(tgt.x, tgt.z));
      route = nodes.map(([i, j]) => ({ x: roadCoord(i), z: roadCoord(j) }));
      route.push({ x: tgt.x, z: tgt.z });
      ri = 0;
      // skip nodes behind us
      while (ri < route.length - 1 && Math.hypot(route[ri].x - v.pos.x, route[ri].z - v.pos.z) < 14) ri++;
    }
    const w = route[ri];
    if (Math.hypot(w.x - v.pos.x, w.z - v.pos.z) < 10) ri++;
    const ww = route[Math.min(ri, route.length - 1)];
    // offset to the right lane a bit
    steerToward(v, ww.x, ww.z, speed, dt, true);
  };
}
export { damp };
