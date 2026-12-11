// Vehicle entity: arcade physics (bicycle model + lateral grip + drift),
// suspension-ish ground following with ramp launches, damage & destruction.
import * as THREE from 'three';
import { buildVehicleMesh, MODELS } from './VehicleModels.js';
import { groundH } from '../world/CityBuilder.js';
import { WATER_Y } from '../world/CityLayout.js';
import { clamp, damp, wrapAngle, lerp } from '../core/util.js';

const GRAV = 20;
let NEXT_ID = 1;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
const _o = {};

export class Vehicle {
  constructor(scene, type, color, upgrades = null) {
    this.id = NEXT_ID++;
    this.type = type;
    this.spec = MODELS[type];
    this.color = color;
    this.scene = scene;
    const m = buildVehicleMesh(type, color);
    Object.assign(this, { group: m.group, body: m.body, paintMat: m.paintMat, headMat: m.headMat, tailMat: m.tailMat, sirenMesh: m.siren, sirenMat: m.sirenMat, roofY: m.roofY });
    scene.add(this.group);
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0; this.yawRate = 0;
    this.pitch = 0; this.roll = 0; this.bodyY = 0;
    this.steerAngle = 0; this.wheelSpin = 0;
    this.onGround = true; this.prevG = 0; this.airTime = 0;
    this.input = { throttle: 0, steer: 0, handbrake: false };
    this.health = 1000; this.maxHealth = 1000;
    this.state = 'parked';     // parked | ai | physics | wreck
    this.driver = null;        // Human
    this.isPlayer = false;
    this.isPolice = type === 'police';
    this.sirenOn = false;
    this.lightsOn = false;
    this.braking = false;
    this.slip = 0;
    this.rpm = 0; this.gear = 1;
    this.fireT = 0;
    this.inWater = 0;
    this.locked = false;
    this.mass = this.spec.mass;
    this.upg = Object.assign({ engine: 0, handling: 0, armor: 0, nitro: 0 }, upgrades || {});
    this.nitro = 1;
    this.lastHitBy = null;
    this.radius = Math.hypot(this.spec.L, this.spec.W) / 2;
  }

  get L() { return this.spec.L; }
  get W() { return this.spec.W; }
  get speed() { return Math.hypot(this.vel.x, this.vel.z); }
  get forwardSpeed() { return this.vel.x * Math.sin(this.yaw) + this.vel.z * Math.cos(this.yaw); }
  forward(out = new THREE.Vector3()) { return out.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)); }

  place(x, z, yaw) {
    this.pos.set(x, groundH(x, z), z);
    this.prevG = this.pos.y;
    this.yaw = yaw; this.vel.set(0, 0, 0); this.yawRate = 0;
    this.syncMesh();
  }

  // Kinematic placement for path-following traffic
  setKinematic(x, z, yaw, speed, dt) {
    const g = groundH(x, z);
    const vx = (x - this.pos.x) / Math.max(dt, 1e-3), vz = (z - this.pos.z) / Math.max(dt, 1e-3);
    this.vel.set(vx, 0, vz);
    const dyaw = wrapAngle(yaw - this.yaw);
    this.yawRate = dyaw / Math.max(dt, 1e-3);
    this.pos.set(x, g, z); this.yaw = yaw;
    this.steerAngle = damp(this.steerAngle, clamp(this.yawRate * 0.4, -0.5, 0.5), 8, dt);
    this.wheelSpin += speed * dt / this.spec.wheelR;
    this.roll = damp(this.roll, -this.yawRate * speed * 0.004, 5, dt);
  }

  stats() {
    const u = this.upg;
    return {
      power: this.spec.power * (1 + u.engine * 0.14),
      maxSpeed: this.spec.maxSpeed * (1 + u.engine * 0.07),
      grip: this.spec.grip * (1 + u.handling * 0.12),
      steer: this.spec.steer,
      armor: 1 + u.armor * 0.35,
    };
  }

  updatePhysics(dt, world, fx) {
    const S = this.stats();
    const inp = this.input;
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    const fX = sy, fZ = cy, rX = -cy, rZ = sy;
    let vF = this.vel.x * fX + this.vel.z * fZ;
    let vR = this.vel.x * rX + this.vel.z * rZ;
    const wrecked = this.state === 'wreck' || this.health <= 0;
    const thr = wrecked || this.inWater > 0.5 ? 0 : inp.throttle;
    const hb = inp.handbrake;
    this.braking = false;

    if (this.onGround) {
      let acc = 0;
      if (thr > 0) {
        if (vF < -0.5) { acc = 16 * thr; this.braking = true; }
        else acc = S.power * thr * Math.max(0.06, 1 - Math.pow(Math.max(0, vF) / S.maxSpeed, 2));
      } else if (thr < 0) {
        if (vF > 0.5) { acc = 18 * thr; this.braking = true; }
        else acc = vF > -12 ? S.power * 0.55 * thr : 0;
      }
      // nitro
      if (inp.nitro && this.upg.nitro > 0 && this.nitro > 0 && thr > 0) {
        acc += 14; this.nitro = Math.max(0, this.nitro - dt * 0.35);
        if (fx && Math.random() < 0.6) { const b = this.localToWorld(0, 0.45, -this.L / 2 - 0.2); fx.emit('fire', b.x, b.y, b.z, 1, 0.1, [-sy * 6, 0.2, -cy * 6]); }
      } else this.nitro = Math.min(1, this.nitro + dt * 0.05);
      vF += acc * dt;
      if (hb) { vF -= Math.sign(vF) * Math.min(Math.abs(vF), 9 * dt); this.braking = true; }
      // drag & rolling resistance
      vF -= vF * (0.06 + 0.001 * Math.abs(vF)) * dt * (thr === 0 ? 3 : 1);
      if (Math.abs(vF) < 0.05 && thr === 0) vF = 0;

      // steering
      const sf = 1 / (1 + Math.abs(vF) * 0.018);
      const maxSteer = S.steer * sf;
      this.steerAngle = damp(this.steerAngle, inp.steer * maxSteer, 10, dt);
      const wb = this.spec.wb;
      let target = vF * Math.tan(this.steerAngle) / wb;
      const grip = hb ? 1.1 : S.grip * (1 - 0.3 * clamp((Math.abs(vR) - 4) / 8, 0, 1));
      // tyre grip limits the achievable yaw rate (lateral acceleration ~1.3-1.6 g)
      const aMax = S.grip * (hb ? 3.0 : 2.0);
      const wMax = aMax / Math.max(4, Math.abs(vF));
      target = clamp(target, -wMax, wMax);
      if (hb) target *= 1.45;
      this.yawRate = damp(this.yawRate, target, hb ? 4 : 9, dt);
      // counter-steer recovery
      vR *= Math.exp(-grip * dt);
      // drift scrub
      if (Math.abs(vR) > 2) vF -= Math.sign(vF) * Math.abs(vR) * 0.15 * dt;
    } else {
      this.yawRate *= Math.exp(-0.4 * dt);
      this.steerAngle = damp(this.steerAngle, inp.steer * 0.3, 5, dt);
    }
    if (this.inWater > 0) { vF *= Math.exp(-2.5 * dt); vR *= Math.exp(-2.5 * dt); this.yawRate *= Math.exp(-2 * dt); }

    this.vel.x = fX * vF + rX * vR;
    this.vel.z = fZ * vF + rZ * vR;
    this.yaw = wrapAngle(this.yaw + this.yawRate * dt);
    this.slip = this.onGround ? clamp((Math.abs(vR) - 1.5) / 6, 0, 1) : 0;
    if (this.onGround && this.braking && Math.abs(vF) > 8 && thr !== 0) this.slip = Math.max(this.slip, 0.5);

    // integrate
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;

    // vertical
    const g = groundH(this.pos.x, this.pos.z);
    const fwdG = groundH(this.pos.x + fX * this.L * 0.4, this.pos.z + fZ * this.L * 0.4);
    const backG = groundH(this.pos.x - fX * this.L * 0.4, this.pos.z - fZ * this.L * 0.4);
    if (this.onGround) {
      if (g < this.pos.y - 0.25 && this.vel.y > 2) {
        this.onGround = false; this.airTime = 0;
      } else {
        const vy = (g - this.prevG) / Math.max(dt, 1e-3);
        this.vel.y = g > this.prevG + 0.2 ? 0 : clamp(vy, -10, 14); // curbs don't launch
        this.pos.y = g;
        this.pitch = damp(this.pitch, -Math.atan2(fwdG - backG, this.L * 0.8) + (thr > 0 && vF < S.maxSpeed * 0.6 ? -0.025 : this.braking ? 0.04 : 0), 8, dt);
      }
    }
    if (!this.onGround) {
      this.airTime += dt;
      this.vel.y -= GRAV * dt;
      this.pos.y += this.vel.y * dt;
      this.pitch = damp(this.pitch, 0.15, 0.8, dt);
      if (this.pos.y <= g) {
        const impact = -this.vel.y;
        this.pos.y = g; this.onGround = true;
        this.landed = { impact, air: this.airTime };
        if (impact > 9) this.damage((impact - 9) * 12, null);
        this.vel.y = 0;
      }
    }
    this.prevG = this.onGround ? this.pos.y : g;

    // water
    if (g < WATER_Y - 0.6 && this.pos.y < WATER_Y + 0.3) {
      if (this.inWater === 0 && fx) fx.burst('splash', this.pos, 30, 6);
      this.inWater += dt;
      this.pos.y = Math.max(g, WATER_Y - 0.4 - Math.min(this.inWater, 3) * 0.6);
      this.vel.y = 0; this.onGround = true;
      if (this.inWater > 3 && this.state !== 'wreck') { this.state = 'wreck'; this.health = 0; this.fireT = 0; this.paintMat.color.multiplyScalar(0.4); } // sunk
    }

    // body roll from lateral acceleration
    const lat = this.yawRate * vF;
    this.roll = damp(this.roll, clamp(-lat * 0.012, -0.12, 0.12), 6, dt);
    this.wheelSpin += vF * dt / this.spec.wheelR;

    // static collisions (3 circles along the body)
    this.collideStatic(world, fx);

    // engine sim for audio
    const sp = Math.abs(vF);
    const gears = [0, 9, 17, 26, 36, 48, 99];
    let gear = 1; while (gear < 6 && sp > gears[gear]) gear++;
    const lo = gears[gear - 1], hi = gears[gear];
    const target = clamp(0.2 + 0.8 * (sp - lo) / (hi - lo), 0.15, 1) * (thr !== 0 || sp > 1 ? 1 : 0.25);
    if (gear !== this.gear) this.gear = gear;
    this.rpm = damp(this.rpm, Math.max(target, Math.abs(thr) * 0.3), 6, dt);
  }

  collideStatic(world, fx) {
    const r = this.W * 0.5;
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    const offs = [-(this.L / 2 - r), 0, this.L / 2 - r];
    let px = 0, pz = 0, n = 0, torque = 0;
    for (const o of offs) {
      const cx = this.pos.x + sy * o, cz = this.pos.z + cy * o;
      world.resolveCircle(cx, cz, r, this.pos.y, this.pos.y + 1.4, _o);
      if (_o.hit) {
        const dx = _o.x - cx, dz = _o.z - cz;
        px += dx; pz += dz; n++;
        torque += (sy * dz - cy * dx) * o;
      }
    }
    if (!n) return false;
    this.pos.x += px / n * 1.02; this.pos.z += pz / n * 1.02;
    const l = Math.hypot(px, pz) || 1;
    const nx = px / l, nz = pz / l;
    const vn = this.vel.x * nx + this.vel.z * nz;
    if (vn < 0) {
      const e = 0.25;
      this.vel.x -= (1 + e) * vn * nx; this.vel.z -= (1 + e) * vn * nz;
      this.vel.x *= 0.92; this.vel.z *= 0.92;
      const impact = -vn;
      this.yawRate += torque * 0.08 * Math.min(impact, 20) / 10;
      if (impact > 3.5) {
        this.damage(impact * impact * 0.8, null);
        this.lastImpact = { speed: impact, x: this.pos.x - nx * r, y: this.pos.y + 0.6, z: this.pos.z - nz * r };
        if (fx && impact > 6) fx.burst('spark', this.lastImpact, Math.min(30, impact * 2) | 0, 5);
      }
    }
    return true;
  }

  damage(amount, attacker) {
    if (this.state === 'wreck') return;
    const S = this.stats();
    this.health -= amount / S.armor;
    if (attacker) this.lastHitBy = attacker;
    const k = clamp(this.health / this.maxHealth, 0, 1);
    this.paintMat.color.set(this.isPolice ? '#14213d' : this.type === 'taxi' ? '#f6c90e' : this.color).multiplyScalar(0.35 + 0.65 * k);
    if (this.health <= 0 && this.fireT === 0) this.fireT = 0.001;
  }

  localToWorld(x, y, z, out = new THREE.Vector3()) {
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    return out.set(this.pos.x + cy * x + sy * z, this.pos.y + y, this.pos.z - sy * x + cy * z);
  }

  // Effects / visuals per frame. Returns true when it just exploded.
  updateEffects(dt, fx, night) {
    let exploded = false;
    if (fx) {
      const hk = this.health / this.maxHealth;
      if (hk < 0.4 && this.state !== 'wreck' && Math.random() < dt * (hk < 0.2 ? 18 : 8)) {
        const p = this.localToWorld(0, 1.0, this.L / 2 - 0.8);
        fx.emit(hk < 0.2 ? 'dark' : 'smoke', p.x, p.y, p.z, 1, 0.4, [this.vel.x * 0.3, 1.5, this.vel.z * 0.3]);
      }
      if (this.fireT > 0 && this.state !== 'wreck') {
        this.fireT += dt;
        if (Math.random() < dt * 30) { const p = this.localToWorld((Math.random() - 0.5) * this.W, 1.0, this.L / 2 - 0.9); fx.emit('fire', p.x, p.y, p.z, 1, 0.5, [0, 2.5, 0]); }
        if (this.fireT > 3.5) { this.explode(fx); exploded = true; }
      }
      if (this.state === 'wreck' && Math.random() < dt * 6) {
        const p = this.localToWorld(0, 1.1, 0); fx.emit('dark', p.x, p.y, p.z, 1, 0.5, [0, 2, 0]);
      }
      if (this.slip > 0.25 && this.onGround && Math.random() < dt * 40 * this.slip) {
        const p = this.localToWorld((Math.random() < 0.5 ? -1 : 1) * this.W * 0.45, 0.2, -this.spec.wb / 2);
        fx.emit('tire', p.x, p.y, p.z, 1, 0.4, [0, 0.6, 0]);
      }
    }
    // lights
    const head = this.lightsOn || night > 0.5 ? 2.6 : 0.6;
    this.headMat.color.setScalar(this.state === 'wreck' ? 0.05 : head);
    this.tailMat.color.setScalar(this.state === 'wreck' ? 0.05 : this.braking ? 3.5 : night > 0.5 ? 1.4 : 0.6);
    if (this.sirenMat) {
      if (this.sirenOn) {
        const t = performance.now() * 0.012;
        const k = Math.sin(t) > 0 ? 1 : 0;
        this.sirenMesh.material.color.setRGB(k ? 4 : 0.3, 0.3, k ? 0.3 : 4);
      } else this.sirenMat.color.setScalar(0.5);
    }
    return exploded;
  }

  explode(fx) {
    this.state = 'wreck';
    this.health = 0;
    this.fireT = 0;
    this.paintMat.color.set('#1a1a1a');
    this.paintMat.roughness = 0.95; this.paintMat.metalness = 0.1;
    this.vel.y = 7; this.onGround = false;
    this.yawRate += (Math.random() - 0.5) * 3;
    this.justExploded = true;
    if (fx) {
      const p = this.localToWorld(0, 1, 0);
      fx.burst('fire', p, 60, 9);
      fx.burst('dark', p, 30, 4);
      fx.burst('spark', p, 50, 14);
    }
  }

  syncMesh(dt = 0, wheels = null) {
    this.bodyY = dt ? damp(this.bodyY, this.pos.y, 18, dt) : this.pos.y;
    if (Math.abs(this.bodyY - this.pos.y) > 1) this.bodyY = this.pos.y;
    this.group.position.set(this.pos.x, this.bodyY, this.pos.z);
    this.group.rotation.set(0, this.yaw, 0);
    this.body.rotation.set(this.pitch, 0, this.roll);
    if (wheels) {
      const sp = this.spec;
      const r = sp.wheelR;
      for (let i = 0; i < 4; i++) {
        const front = i < 2, side = i % 2 ? 1 : -1;
        const lz = (front ? 1 : -1) * sp.wb / 2, lx = side * (this.W / 2 - 0.15);
        // wheel local transform (yaw incl. steer), position honouring body pitch/roll approx
        const ly = r;
        const wp = this.localToWorld(lx, 0, lz, _v);
        wp.y = this.bodyY + ly + (this.state === 'wreck' ? -0.12 : 0);
        _e.set(this.wheelSpin, this.yaw + (front ? this.steerAngle : 0), 0, 'YXZ');
        _q.setFromEuler(_e);
        _s.set(0.27, r, r);
        _m.compose(wp, _q, _s);
        wheels.push(_m);
      }
    }
  }

  dispose() {
    this.scene.remove(this.group);
    this.paintMat.dispose(); this.headMat.dispose(); this.tailMat.dispose();
    if (this.sirenMat) this.sirenMat.dispose();
  }
}

export function lerpAngle(a, b, t) { return a + wrapAngle(b - a) * t; }
export { lerp };
