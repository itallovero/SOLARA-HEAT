// Hitscan weapons, melee, tracers, impacts (non-graphic: sparks & dust only).
import * as THREE from 'three';
import { WEAPONS } from '../actors/Player.js';
import { rayBox } from '../world/Collision.js';

const _o = new THREE.Vector3(), _d = new THREE.Vector3(), _t = new THREE.Vector3();

export class Combat {
  constructor(game) {
    this.game = game;
    // tracer pool
    this.tracers = [];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6 * 64), 3));
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(6 * 64), 3));
    this.tracerGeo = geo;
    this.tracerMesh = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    this.tracerMesh.frustumCulled = false;
    game.scene.add(this.tracerMesh);
    this.flash = new THREE.PointLight(0xffb050, 0, 12, 2);
    game.scene.add(this.flash);
    this.flashT = 0;
  }

  addTracer(a, b, col = [3, 2.2, 1]) {
    this.tracers.push({ a: a.clone(), b: b.clone(), t: 0.07, col });
    if (this.tracers.length > 64) this.tracers.shift();
  }

  // Raycast against peds, vehicles, world. Returns nearest hit.
  trace(o, d, maxD, ignoreHuman = null, ignoreVehicle = null) {
    const g = this.game;
    let best = { t: maxD, type: null };
    const w = g.world.raycast(o.x, o.y, o.z, d.x, d.y, d.z, maxD);
    if (w < best.t) best = { t: w, type: 'world' };
    // ground plane
    if (d.y < 0) { const tg = (o.y - 0.0) / -d.y; if (tg < best.t) best = { t: tg, type: 'ground' }; }
    const ph = g.peds.raycast(o.x, o.y, o.z, d.x, d.y, d.z, best.t);
    if (ph && ph.ped.h !== ignoreHuman) best = { t: ph.t, type: 'ped', ped: ph.ped };
    // player as a target (for NPC shots)
    if (ignoreHuman !== g.player.human && !g.player.vehicle) {
      const ph2 = g.peds.constructor.rayCapsule ? null : null; void ph2;
    }
    for (const v of g.vehicles.list) {
      if (v === ignoreVehicle) continue;
      const dx = v.pos.x - o.x, dz = v.pos.z - o.z;
      const along = dx * d.x + dz * d.z;
      if (along < -5 || along > best.t + 5) continue;
      // ray to vehicle local space
      const sy = Math.sin(v.yaw), cy = Math.cos(v.yaw);
      const rx = o.x - v.pos.x, rz = o.z - v.pos.z;
      const lox = rx * cy - rz * sy, loz = rx * sy + rz * cy;
      const ldx = d.x * cy - d.z * sy, ldz = d.x * sy + d.z * cy;
      const t = rayBox(lox, o.y - v.pos.y, loz, ldx, d.y, ldz, { minX: -v.W / 2, maxX: v.W / 2, minY: 0.25, maxY: v.roofY + 0.05, minZ: -v.L / 2, maxZ: v.L / 2 });
      if (t >= 0 && t < best.t) best = { t, type: 'vehicle', vehicle: v };
    }
    best.point = o.clone().addScaledVector(d, best.t);
    return best;
  }

  playerShoot(pl, W) {
    const g = this.game, cam = g.camera;
    // aim ray from camera centre
    cam.getWorldDirection(_d);
    _o.copy(cam.position);
    const aimHit = this.trace(_o, _d, 200, pl.human, null);
    const target = aimHit.point;
    // muzzle position (right hand area)
    const h = pl.human;
    const muzzle = new THREE.Vector3(h.pos.x - Math.cos(h.yaw) * 0.25 + Math.sin(h.yaw) * 0.6, h.pos.y + 1.4, h.pos.z + Math.sin(h.yaw) * 0.25 + Math.cos(h.yaw) * 0.6);
    const pellets = W.pellets || 1;
    for (let i = 0; i < pellets; i++) {
      const dir = _t.copy(target).sub(muzzle).normalize();
      const sp = W.spread * (pl.aiming ? 0.6 : 1.4);
      dir.x += (Math.random() - 0.5) * sp * 2; dir.y += (Math.random() - 0.5) * sp * 2; dir.z += (Math.random() - 0.5) * sp * 2;
      dir.normalize();
      const hit = this.trace(muzzle, dir, W.range, pl.human, pl.vehicle);
      this.applyHit(hit, W.dmg, 'player', dir);
      this.addTracer(muzzle, hit.point);
    }
    g.fx.emit('flash', muzzle.x, muzzle.y, muzzle.z, 1, 0.01, [0, 0, 0]);
    this.flash.position.copy(muzzle); this.flash.intensity = 30; this.flashT = 0.05;
    g.audio.playAt(W.sound, muzzle, { volume: 0.9 });
    g.peds.panic(h.pos, 45, 1);
    g.police.reportCrime('shots', h.pos);
    pl.cam.shake = Math.max(pl.cam.shake, W.pellets ? 0.35 : 0.12);
  }

  applyHit(hit, dmg, from, dir) {
    const g = this.game;
    const p = hit.point;
    if (hit.type === 'ped') {
      g.peds.damage(hit.ped, dmg, from, dir);
      hit.ped.h.yaw += (Math.random() - 0.5) * 0.4;
      g.fx.emit('dust', p.x, p.y, p.z, 3, 0.3);
      if (from === 'player') g.hud.hitmarker(hit.ped.health <= 0);
    } else if (hit.type === 'vehicle') {
      hit.vehicle.damage(dmg * 1.6, from);
      g.fx.burst('spark', p, 6, 4);
      if (from === 'player' && hit.vehicle.isPolice) g.police.reportCrime('assaultCop', p);
      if (from === 'player' && hit.vehicle.state === 'ai') g.vehicles.disturb(hit.vehicle);
    } else if (hit.type === 'world' || hit.type === 'ground') {
      g.fx.burst('spark', p, 3, 3);
      g.fx.emit('dust', p.x, p.y, p.z, 2, 0.3);
    }
  }

  melee(pl, h) {
    const g = this.game;
    g.audio.playAt('whoosh', h.pos, { volume: 0.4 });
    setTimeout(() => {
      const fx = Math.sin(h.yaw), fz = Math.cos(h.yaw);
      let best = null, bd = 1.9;
      for (const p of g.peds.list) {
        if (p.state === 'dead') continue;
        const dx = p.h.pos.x - h.pos.x, dz = p.h.pos.z - h.pos.z;
        const d = Math.hypot(dx, dz);
        if (d < bd && (dx * fx + dz * fz) / (d || 1) > 0.4) { bd = d; best = p; }
      }
      if (best) {
        g.audio.playAt('punch', best.h.pos, { volume: 0.9 });
        const dir = new THREE.Vector3(fx, 0, fz);
        g.peds.damage(best, WEAPONS.fists.dmg, 'player', dir);
        if (best.state !== 'down' && Math.random() < 0.35) g.peds.knockDown(best, dir.multiplyScalar(3), 0, 'player');
        best.h.pos.x += fx * 0.4; best.h.pos.z += fz * 0.4;
        g.hud.hitmarker(best.health <= 0);
      }
    }, 140);
  }

  npcShoot(p, target, dist) {
    const g = this.game, h = p.h;
    const muzzle = new THREE.Vector3(h.pos.x + Math.sin(h.yaw) * 0.6, h.pos.y + 1.4, h.pos.z + Math.cos(h.yaw) * 0.6);
    const aimY = (target.y || 0) + 1.1;
    const dir = new THREE.Vector3(target.x - muzzle.x, aimY - muzzle.y, target.z - muzzle.z).normalize();
    const pl = g.player;
    // accuracy falls with distance and player speed
    const moving = pl.vehicle ? pl.vehicle.speed : Math.hypot(pl.vel.x, pl.vel.z);
    const chance = p.accuracy * (1 - Math.min(0.7, dist / 80)) * (1 - Math.min(0.6, moving / 30));
    const hitPlayer = Math.random() < chance;
    if (!hitPlayer) { dir.x += (Math.random() - 0.5) * 0.12; dir.y += (Math.random() - 0.5) * 0.06; dir.z += (Math.random() - 0.5) * 0.12; dir.normalize(); }
    let end;
    if (hitPlayer) {
      end = new THREE.Vector3(target.x, aimY, target.z);
      if (pl.vehicle) { pl.vehicle.damage(18, 'npc'); g.fx.burst('spark', end, 4, 3); }
      else pl.damage(p.kind === 'cop' ? 7 : 8, p.kind);
    } else {
      const hit = this.trace(muzzle, dir, 80, h, null);
      end = hit.point;
      if (hit.type === 'ped' && hit.ped !== p) this.applyHit(hit, 20, p.kind, dir);
      else if (hit.type !== 'ped') this.applyHit(hit, 20, p.kind, dir);
    }
    this.addTracer(muzzle, end, [2.2, 1.6, 1.0]);
    g.fx.emit('flash', muzzle.x, muzzle.y, muzzle.z, 1, 0.01, [0, 0, 0]);
    g.audio.playAt(p.weapon === 'smg' ? 'gunshot_smg' : 'gunshot_pistol', muzzle, { volume: 0.7 });
    h.punch = 0;
  }

  explosion(pos, radius = 9, dmg = 120, from = null) {
    const g = this.game;
    g.audio.playAt('explosion', pos, { volume: 1 });
    g.peds.panic(pos, 70, 2);
    for (const p of g.peds.list) {
      const d = p.h.pos.distanceTo(pos);
      if (d < radius) {
        const dir = p.h.pos.clone().sub(pos).setY(0).normalize();
        g.peds.knockDown(p, dir.multiplyScalar(14 * (1 - d / radius)), dmg * (1 - d / radius), from);
      }
    }
    for (const v of g.vehicles.list) {
      const d = v.pos.distanceTo(pos);
      if (d < radius && d > 0.5) {
        const k = 1 - d / radius;
        v.damage(dmg * 4 * k, from);
        const dir = v.pos.clone().sub(pos).setY(0).normalize();
        if (v.state === 'ai') g.vehicles.disturb(v);
        if (v.state === 'parked') v.state = 'physics';
        v.vel.addScaledVector(dir, 10 * k); v.vel.y += 6 * k; v.onGround = false;
      }
    }
    const pl = g.player;
    const d = pl.position.distanceTo(pos);
    if (d < radius * 1.3) pl.damage(dmg * 0.6 * (1 - d / (radius * 1.3)), 'explosion');
    pl.cam.shake = Math.max(pl.cam.shake, Math.max(0, 1 - d / 60));
    // brief light
    this.flash.position.copy(pos); this.flash.position.y += 2; this.flash.intensity = 400; this.flash.distance = 40; this.flashT = 0.25;
  }

  update(dt) {
    const pos = this.tracerGeo.attributes.position.array, col = this.tracerGeo.attributes.color.array;
    let n = 0;
    this.tracers = this.tracers.filter((t) => (t.t -= dt) > 0);
    for (const t of this.tracers) {
      const k = t.t / 0.07;
      pos.set([t.a.x, t.a.y, t.a.z, t.b.x, t.b.y, t.b.z], n * 6);
      col.set([t.col[0] * k * 0.3, t.col[1] * k * 0.3, t.col[2] * k * 0.3, t.col[0] * k, t.col[1] * k, t.col[2] * k], n * 6);
      n++;
    }
    this.tracerGeo.setDrawRange(0, n * 2);
    this.tracerGeo.attributes.position.needsUpdate = true; this.tracerGeo.attributes.color.needsUpdate = true;
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) { this.flash.intensity = 0; this.flash.distance = 12; } }
  }
}
