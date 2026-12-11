// Player controller (on foot + driving) and third-person camera rig.
import * as THREE from 'three';
import { Human } from './Humans.js';
import { groundH } from '../world/CityBuilder.js';
import { WATER_Y, WORLD_LIMIT } from '../world/CityLayout.js';
import { clamp, damp, dampAngle, wrapAngle, lerp } from '../core/util.js';

export const WEAPONS = {
  fists: { name: 'Punhos', slot: 0, dmg: 14, rate: 0.45, range: 1.7, melee: true, icon: '✊' },
  pistol: { name: 'Pistola P9', slot: 1, dmg: 30, rate: 0.26, mag: 12, spread: 0.012, range: 140, icon: '🔫', sound: 'gunshot_pistol', price: 60 },
  smg: { name: 'SMG Vespa', slot: 2, dmg: 17, rate: 0.085, mag: 30, spread: 0.035, range: 110, icon: '🔫', sound: 'gunshot_smg', auto: true, price: 120 },
  shotgun: { name: 'Escopeta Trovão', slot: 3, dmg: 13, pellets: 8, rate: 0.85, mag: 6, spread: 0.09, range: 45, icon: '🔫', sound: 'gunshot_shotgun', price: 150 },
};
export const WEAPON_ORDER = ['fists', 'pistol', 'smg', 'shotgun'];

const _v = new THREE.Vector3(), _v2 = new THREE.Vector3();

export class Player {
  constructor(game) {
    this.game = game;
    this.human = new Human({ skin: '#b5774a', shirt: '#ff6b35', pants: '#1d3557', shoes: '#f5f5f5', hair: '#111111', hairStyle: 'short', sleeves: false, height: 1.0, girth: 1.0 });
    game.humans.add(this.human);
    this.vel = new THREE.Vector3();
    this.onGround = true;
    this.health = 100; this.maxHealth = 100;
    this.armor = 0;
    this.stamina = 1;
    this.state = 'foot';
    this.vehicle = null; this.lastVehicle = null;
    this.weapons = { fists: { ammo: Infinity, clip: Infinity } };
    this.weapon = 'fists';
    this.fireT = 0; this.reloadT = 0;
    this.aiming = false;
    this.swimming = false;
    this.enterT = 0;
    this.deadT = 0;
    this.invuln = 0;
    this.lastDamageFrom = null;
    this.cam = new CameraRig(game.camera, game);
  }
  get position() { return this.vehicle ? this.vehicle.pos : this.human.pos; }
  get inVehicle() { return !!this.vehicle; }

  spawn(x, z, yaw = 0) {
    this.human.pos.set(x, groundH(x, z), z);
    this.human.yaw = yaw; this.human.visible = true; this.human.downT = 0;
    this.vel.set(0, 0, 0);
    this.state = 'foot'; this.vehicle = null;
    this.health = this.maxHealth;
    this.cam.yaw = yaw + Math.PI; this.cam.pitch = 0.25;
    this.cam.snap = true;
  }

  giveWeapon(id, ammo) {
    const W = WEAPONS[id];
    if (!this.weapons[id]) this.weapons[id] = { ammo: 0, clip: 0 };
    const w = this.weapons[id];
    w.ammo += ammo;
    if (w.clip === 0) { const t = Math.min(W.mag, w.ammo); w.clip = t; w.ammo -= t; }
  }
  cycleWeapon(dir) {
    const owned = WEAPON_ORDER.filter((k) => this.weapons[k]);
    let i = owned.indexOf(this.weapon);
    i = (i + dir + owned.length) % owned.length;
    this.weapon = owned[i];
    this.game.audio.playUI('click');
  }

  damage(amount, from = null) {
    if (this.state === 'dead' || this.invuln > 0 || this.game.cheats?.god) return;
    if (this.vehicle) { amount *= 0.35; }
    if (this.armor > 0) { const a = Math.min(this.armor, amount * 0.7); this.armor -= a; amount -= a; }
    this.health -= amount;
    this.lastDamageFrom = from;
    this.game.hud.flashDamage(amount);
    this.cam.shake = Math.max(this.cam.shake, Math.min(0.6, amount / 40));
    if (this.health <= 0) { this.health = 0; this.game.onPlayerDeath(); }
  }

  update(dt) {
    const g = this.game, inp = g.input;
    this.invuln = Math.max(0, this.invuln - dt);
    if (this.state === 'dead' || this.state === 'busted') {
      this.deadT += dt;
      this.human.downT = Math.min(1, this.human.downT + dt * 2.5);
      this.human.speed = 0;
      if (this.vehicle) this.exitVehicle(true);
      this.cam.update(dt, this, inp.consumeMouse());
      return;
    }
    const mouse = inp.consumeMouse();
    if (this.vehicle) this.updateDriving(dt, inp);
    else if (this.state === 'entering') this.updateEntering(dt);
    else this.updateFoot(dt, inp, mouse);
    this.cam.update(dt, this, mouse);
  }

  // ------------------------------------------------------------------ on foot
  updateFoot(dt, inp, mouse) {
    const g = this.game, h = this.human;
    // movement relative to camera
    let mx = 0, mz = 0;
    if (inp.any('KeyW', 'ArrowUp')) mz += 1;
    if (inp.any('KeyS', 'ArrowDown')) mz -= 1;
    if (inp.any('KeyA', 'ArrowLeft')) mx += 1;
    if (inp.any('KeyD', 'ArrowRight')) mx -= 1;
    const len = Math.hypot(mx, mz);
    const camYaw = this.cam.yaw + Math.PI; // direction camera looks at
    const fwdX = Math.sin(camYaw), fwdZ = Math.cos(camYaw);
    const rightX = -fwdZ, rightZ = fwdX; // character-right of camera forward
    let dx = 0, dz = 0;
    if (len > 0) { dx = (fwdX * mz - rightX * mx) / len; dz = (fwdZ * mz - rightZ * mx) / len; }
    this.aiming = inp.mouse.right && !this.swimming;
    const sprint = inp.down('ShiftLeft') && len > 0 && !this.aiming && this.stamina > 0.05;
    const walk = inp.down('AltLeft') || inp.down('KeyC');
    let speed = this.swimming ? 2.2 : this.aiming ? 2.4 : sprint ? 7.4 : walk ? 1.7 : 4.6;
    if (sprint) this.stamina = Math.max(0, this.stamina - dt * 0.12); else this.stamina = Math.min(1, this.stamina + dt * 0.2);
    const ctrl = this.onGround || this.swimming ? 12 : 2.5;
    this.vel.x = damp(this.vel.x, dx * speed, ctrl, dt);
    this.vel.z = damp(this.vel.z, dz * speed, ctrl, dt);
    // facing
    if (this.aiming || (this.weapon !== 'fists' && inp.mouse.left)) h.yaw = dampAngle(h.yaw, camYaw, 20, dt);
    else if (len > 0) h.yaw = dampAngle(h.yaw, Math.atan2(dx, dz), 12, dt);
    // jump
    if (inp.hit('Space') && this.onGround && !this.swimming) { this.vel.y = 6.2; this.onGround = false; g.audio.playAt('whoosh', h.pos, { volume: 0.2 }); }
    // gravity
    this.vel.y -= 18 * dt;
    h.pos.x += this.vel.x * dt; h.pos.z += this.vel.z * dt; h.pos.y += this.vel.y * dt;
    // world bounds
    h.pos.x = clamp(h.pos.x, -WORLD_LIMIT, WORLD_LIMIT); h.pos.z = clamp(h.pos.z, -WORLD_LIMIT, WORLD_LIMIT);
    // collisions
    const o = g.world.resolveCircle(h.pos.x, h.pos.z, 0.35, h.pos.y, h.pos.y + 1.7, {});
    h.pos.x = o.x; h.pos.z = o.z;
    g.vehicles.list.forEach((v) => pushOutOfVehicle(h.pos, 0.35, v));
    // ground
    let gy = groundH(h.pos.x, h.pos.z);
    const sup = g.world.supportHeight(h.pos.x, h.pos.z, 0.3, h.pos.y, 0.55);
    if (sup > gy) gy = sup;
    for (const v of g.vehicles.list) { // stand on car roofs
      const top = vehicleTopAt(v, h.pos.x, h.pos.z);
      if (top !== null && top <= h.pos.y + 0.5 && top > gy) gy = top;
    }
    const wasAir = !this.onGround;
    if (h.pos.y <= gy) {
      if (wasAir && this.vel.y < -14) this.damage((-this.vel.y - 14) * 6, 'fall');
      if (wasAir && this.vel.y < -4) g.audio.playAt('jump_land', h.pos, { volume: 0.4 });
      h.pos.y = gy; this.vel.y = 0; this.onGround = true;
    } else if (h.pos.y > gy + 0.3) this.onGround = false;
    else if (this.vel.y <= 0) { h.pos.y = gy; this.vel.y = 0; this.onGround = true; }
    // swimming
    const deep = gy < WATER_Y - 1.2;
    if (deep && h.pos.y < WATER_Y - 0.6) {
      if (!this.swimming) { g.fx.burst('splash', h.pos, 20, 4); g.audio.playAt('splash', h.pos); }
      this.swimming = true; h.pos.y = WATER_Y - 0.65; this.vel.y = 0; this.onGround = false;
    } else if (!deep) this.swimming = false;

    // animation
    const hs = Math.hypot(this.vel.x, this.vel.z);
    h.speed = hs;
    h.mode = this.swimming ? 'swim' : !this.onGround ? (this.vel.y > 0 ? 'jump' : 'fall') : hs > 0.3 ? (hs > 5.6 ? 'run' : 'walk') : 'idle';
    h.aim = damp(h.aim, this.aiming && this.weapon !== 'fists' ? 1 : 0, 14, dt);
    h.aimPitch = clamp(-(this.cam.pitch - 0.15), -0.8, 0.8);
    h.hasGun = this.weapon !== 'fists';
    if (h.punch > 0) h.punch = Math.max(0, h.punch + dt * 3.2 > 1 ? 0 : h.punch + dt * 3.2);
    // footsteps
    if (this.onGround && hs > 1 && !this.swimming) {
      this.stepT = (this.stepT || 0) - dt * hs;
      if (this.stepT < 0) { this.stepT = 2.2; g.audio.playAt('footstep', h.pos, { volume: 0.25 + hs * 0.03 }); }
    }

    // weapons
    if (mouse.wheel) this.cycleWeapon(mouse.wheel > 0 ? 1 : -1);
    for (let k = 0; k < 4; k++) if (inp.hit('Digit' + (k + 1)) && this.weapons[WEAPON_ORDER[k]]) { this.weapon = WEAPON_ORDER[k]; g.audio.playUI('click'); }
    this.fireT -= dt;
    const W = WEAPONS[this.weapon], ws = this.weapons[this.weapon];
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) { const t = Math.min(W.mag - ws.clip, ws.ammo); ws.clip += t; ws.ammo -= t; }
    } else if (inp.hit('KeyR') && !W.melee && ws.clip < W.mag && ws.ammo > 0) { this.reloadT = 1.2; g.audio.playAt('reload', h.pos); }
    const wantFire = W.auto ? inp.mouse.left : inp.mouse.leftPressed;
    if (wantFire && this.fireT <= 0 && this.reloadT <= 0 && !this.swimming && g.input.locked) {
      if (W.melee) {
        this.fireT = W.rate; h.punch = 0.01;
        g.combat.melee(this, h);
      } else if (ws.clip > 0) {
        this.fireT = W.rate; ws.clip--;
        g.combat.playerShoot(this, W);
        if (ws.clip === 0 && ws.ammo > 0) { this.reloadT = 1.2; g.audio.playAt('reload', h.pos); }
      } else { this.fireT = 0.3; g.audio.playAt('empty_click', h.pos); if (ws.ammo > 0) this.reloadT = 1.2; }
    }

    // pointing a gun at people scares them
    if (this.aiming && this.weapon !== 'fists') {
      this.aimScareT = (this.aimScareT || 0) - dt;
      if (this.aimScareT < 0) { this.aimScareT = 0.3; const d = new THREE.Vector3(); g.camera.getWorldDirection(d); g.peds.aimedAt(h.pos, d); }
    }
    // talk to pedestrians
    if (inp.hit('KeyE') && !g.missions.active && !g.hud._prompt) g.peds.talk(this);
    // enter vehicle
    if (inp.hit('KeyF') || inp.hit('Enter')) {
      const v = g.vehicles.nearestEnterable(h.pos, 3.2);
      if (v && !v.locked) this.beginEnter(v);
      else if (v && v.locked) g.hud.notify('Veículo trancado.');
    }
  }

  beginEnter(v) {
    this.state = 'entering';
    this.enterT = 0;
    this.enterTarget = v;
    this.enterFrom = this.human.pos.clone();
    const door = v.localToWorld(v.W / 2 + 0.6, 0, 0.1);
    this.enterDoor = door;
    this.game.audio.playAt('door', v.pos, { volume: 0.6 });
  }
  updateEntering(dt) {
    const h = this.human, v = this.enterTarget;
    this.enterT += dt;
    const t = clamp(this.enterT / 0.45, 0, 1);
    const door = v.localToWorld(v.W / 2 + 0.6, 0, 0.1);
    h.pos.lerpVectors(this.enterFrom, door, t);
    h.pos.y = groundH(h.pos.x, h.pos.z);
    h.yaw = dampAngle(h.yaw, v.yaw - Math.PI / 2, 10, dt);
    h.mode = 'walk'; h.speed = 2;
    if (t >= 1 || v.state === 'wreck') {
      if (v.state === 'wreck') { this.state = 'foot'; return; }
      this.enterVehicle(v);
    }
  }
  enterVehicle(v) {
    const g = this.game;
    if (v.driver && v.driver !== this.human) {
      const npc = v.driver; v.driver = null;
      g.peds.ejectDriver(npc, v);
      g.police.reportCrime(v.isPolice ? 'stealCop' : 'carjack', v.pos);
    } else if (v.state === 'parked' && !v.owned && !v.mission) {
      if (Math.random() < 0.35 && !v.alarmDone) { v.alarmDone = true; g.police.reportCrime('stealCar', v.pos); g.hud.notify('Alarme disparado!'); g.audio.playAt('horn', v.pos, { volume: 0.7 }); }
    }
    if (v.state === 'ai') g.vehicles.disturb(v);
    v.state = 'physics';
    v.ai = null;
    v.isPlayer = true;
    v.driver = this.human;
    v.parkedSpawn = false;
    this.vehicle = v;
    this.lastVehicle = v;
    this.state = 'vehicle';
    this.human.mode = 'drive';
    this.cam.yaw = v.yaw + Math.PI; this.cam.idleT = 9;
    g.audio.setRadioOn(true);
    g.hud.notify(v.spec.name, 1.6);
    if (g.audio.stationName) g.hud.radio(g.audio.stationName);
    g.onEnterVehicle(v);
  }
  exitVehicle(force = false) {
    const v = this.vehicle;
    if (!v) return;
    const g = this.game, h = this.human;
    const fast = v.speed > 9 && !force;
    v.isPlayer = false; v.driver = null;
    v.input.throttle = 0; v.input.steer = 0; v.input.handbrake = !fast;
    this.vehicle = null;
    this.state = force && (this.state === 'dead' || this.state === 'busted') ? this.state : 'foot';
    // door side, find a free spot
    let p = v.localToWorld(v.W / 2 + 0.7, 0, 0);
    const o = g.world.resolveCircle(p.x, p.z, 0.4, p.y, p.y + 1.6, {});
    if (o.hit) p = v.localToWorld(-v.W / 2 - 0.7, 0, 0);
    h.pos.set(p.x, groundH(p.x, p.z), p.z);
    h.yaw = v.yaw;
    h.mode = 'idle';
    this.vel.set(v.vel.x * (fast ? 0.6 : 0), 0, v.vel.z * (fast ? 0.6 : 0));
    if (fast) { this.damage(Math.min(40, v.speed * 1.5), 'bail'); h.downT = 0.8; this.recoverT = 1.2; }
    g.audio.setRadioOn(false);
    g.audio.playAt('door', v.pos, { volume: 0.5 });
    this.cam.yaw = h.yaw + Math.PI;
    g.onExitVehicle(v);
  }

  // ------------------------------------------------------------------ driving
  updateDriving(dt, inp) {
    const v = this.vehicle, g = this.game;
    let thr = 0, st = 0;
    if (inp.any('KeyW', 'ArrowUp')) thr += 1;
    if (inp.any('KeyS', 'ArrowDown')) thr -= 1;
    if (inp.any('KeyA', 'ArrowLeft')) st += 1;
    if (inp.any('KeyD', 'ArrowRight')) st -= 1;
    v.input.throttle = thr;
    v.input.steer = st;
    v.input.handbrake = inp.down('Space');
    v.input.nitro = inp.down('ShiftLeft');
    if (inp.hit('KeyH')) g.audio.playAt('horn', v.pos, { volume: 0.8 });
    if (v.isPolice && inp.hit('KeyG')) v.sirenOn = !v.sirenOn;
    if (inp.hit('KeyR')) { const n = g.audio.nextStation(); g.hud.radio(n); }
    if (inp.hit('KeyQ')) { const n = g.audio.prevStation(); g.hud.radio(n); }
    if ((inp.hit('KeyF') || inp.hit('Enter')) && this.state === 'vehicle') { this.exitVehicle(); return; }
    // keep driver human seated
    this.human.steer = v.steerAngle * 2;
    if (v.landed) {
      if (v.landed.air > 0.6) g.onStuntLanding(v, v.landed.air);
      if (v.landed.impact > 7) this.cam.shake = Math.min(0.5, v.landed.impact / 30);
      v.landed = null;
    }
    if (v.lastImpact) { this.cam.shake = Math.max(this.cam.shake, Math.min(0.7, v.lastImpact.speed / 25)); if (v.lastImpact.speed > 6) g.audio.playAt(v.lastImpact.speed > 12 ? 'impact_car' : 'impact_light', v.lastImpact, { volume: clamp(v.lastImpact.speed / 25, 0.2, 1) }); v.lastImpact = null; }
    if (v.state === 'wreck' && v.justExploded) { v.justExploded = false; }
    if (v.inWater > 1.5) { this.exitVehicle(true); this.state = 'foot'; }
  }
}

// circle vs vehicle (3 circles) push-out, returns true if contact
export function pushOutOfVehicle(p, r, v) {
  const dx0 = p.x - v.pos.x, dz0 = p.z - v.pos.z;
  if (dx0 * dx0 + dz0 * dz0 > (v.radius + r + 0.5) ** 2) return false;
  if (p.y > v.pos.y + v.roofY + 0.2) return false;
  // to local
  const sy = Math.sin(v.yaw), cy = Math.cos(v.yaw);
  const lx = dx0 * cy - dz0 * sy, lz = dx0 * sy + dz0 * cy;
  const hx = v.W / 2 + r, hz = v.L / 2 + r;
  if (Math.abs(lx) >= hx || Math.abs(lz) >= hz) return false;
  const px = hx - Math.abs(lx), pz = hz - Math.abs(lz);
  let nlx = 0, nlz = 0;
  if (px < pz) nlx = Math.sign(lx) * px; else nlz = Math.sign(lz) * pz;
  // back to world
  p.x += nlx * cy + nlz * sy;
  p.z += -nlx * sy + nlz * cy;
  return true;
}
export function vehicleTopAt(v, x, z) {
  const dx = x - v.pos.x, dz = z - v.pos.z;
  const sy = Math.sin(v.yaw), cy = Math.cos(v.yaw);
  const lx = dx * cy - dz * sy, lz = dx * sy + dz * cy;
  if (Math.abs(lx) < v.W / 2 && Math.abs(lz) < v.L / 2) return v.pos.y + v.roofY + 0.05;
  return null;
}

// ---------------------------------------------------------------- camera
export class CameraRig {
  constructor(camera, game) {
    this.camera = camera; this.game = game;
    this.yaw = Math.PI; this.pitch = 0.25;
    this.dist = 4.5;
    this.pos = new THREE.Vector3();
    this.target = new THREE.Vector3();
    this.shake = 0;
    this.idleT = 0;
    this.snap = true;
    this.fov = 70;
    this.lookBack = false;
    this.mode = 'normal';
  }
  update(dt, pl, mouse) {
    const cam = this.camera;
    const v = pl.vehicle;
    const sens = 0.0024;
    this.yaw -= mouse.dx * sens;
    this.pitch = clamp(this.pitch + mouse.dy * sens, -0.6, 1.25);
    if (Math.abs(mouse.dx) + Math.abs(mouse.dy) > 0.5) this.idleT = 0; else this.idleT += dt;
    let tgt, dist, height, fov = 68;
    if (v) {
      tgt = _v.set(v.pos.x, v.bodyY + 1.3 + v.spec.L * 0.05, v.pos.z);
      dist = 4.6 + v.spec.L * 0.75;
      // auto-follow behind the car
      const speed = v.speed;
      const behind = v.yaw + Math.PI + (this.game.input.down('KeyC') ? Math.PI : 0);
      if (this.idleT > 1.2 && speed > 2) {
        const moveYaw = speed > 3 ? Math.atan2(v.vel.x, v.vel.z) + Math.PI : behind;
        const blendYaw = v.forwardSpeed < -2 ? behind : moveYaw * 0.35 + 0 + behind * 0.65 + wrapAngle(moveYaw - behind) * 0 ;
        this.yaw = dampAngle(this.yaw, v.forwardSpeed < -2 ? behind : behind + wrapAngle(moveYaw - behind) * 0.45, 3.2, dt);
        this.pitch = damp(this.pitch, 0.2, 2, dt);
        void blendYaw;
      }
      if (this.game.input.hit('KeyC')) this.yaw = behind;
      fov = 68 + clamp(speed / 50, 0, 1) * 16;
      height = 0;
    } else {
      const h = pl.human;
      const aim = pl.aiming;
      tgt = _v.set(h.pos.x, h.pos.y + (h.mode === 'swim' ? 0.6 : 1.55), h.pos.z);
      dist = aim ? 2.1 : 4.4;
      if (aim) {
        // over-the-shoulder offset (to character's right)
        const camYaw = this.yaw + Math.PI;
        tgt.x += -Math.cos(camYaw) * 0.55; tgt.z += Math.sin(camYaw) * 0.55;
        fov = 52;
      }
      if (pl.state === 'dead' || pl.state === 'busted') { dist = 6; this.yaw += dt * 0.3; this.pitch = damp(this.pitch, 0.6, 1, dt); }
      height = 0;
    }
    this.fov = damp(this.fov, fov, 5, dt);
    if (Math.abs(cam.fov - this.fov) > 0.05) { cam.fov = this.fov; cam.updateProjectionMatrix(); }
    this.target.copy(tgt);
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const want = _v2.set(tgt.x + Math.sin(this.yaw) * cp * dist, tgt.y + sp * dist + height, tgt.z + Math.cos(this.yaw) * cp * dist);
    // collision with world
    const dx = want.x - tgt.x, dy = want.y - tgt.y, dz = want.z - tgt.z;
    const L = Math.hypot(dx, dy, dz);
    const hit = this.game.world.raycast(tgt.x, tgt.y, tgt.z, dx / L, dy / L, dz / L, L, (c) => c.type === 'building' || c.type === 'prop');
    let d = L;
    if (hit < L) d = Math.max(0.6, hit - 0.35);
    this.curDist = this.snap ? d : (d < (this.curDist || d) ? d : damp(this.curDist || d, d, 4, dt));
    const k = this.curDist / L;
    want.set(tgt.x + dx * k, tgt.y + dy * k, tgt.z + dz * k);
    const gmin = groundH(want.x, want.z) + 0.3;
    if (want.y < gmin) want.y = gmin;
    if (this.snap) { this.pos.copy(want); this.snap = false; }
    else this.pos.lerp(want, 1 - Math.exp(-(v ? 14 : 22) * dt));
    cam.position.copy(this.pos);
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 1.6);
      const s = this.shake * this.shake * 0.6;
      cam.position.x += (Math.random() - 0.5) * s; cam.position.y += (Math.random() - 0.5) * s; cam.position.z += (Math.random() - 0.5) * s;
    }
    cam.lookAt(tgt);
  }
}
export { lerp };
