// GPU-instanced articulated humans with procedural animation.
// Every body part is one InstancedMesh shared by all characters (≈12 draw calls
// for the whole population, player included).
import * as THREE from 'three';
import { clamp, lerp } from '../core/util.js';

const SKIN = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac', '#a66b3c', '#5c3a21', '#d9a066'];
const SHIRTS = ['#e63946', '#f1faee', '#457b9d', '#1d3557', '#2a9d8f', '#e9c46a', '#f4a261', '#ffffff', '#222222', '#9b5de5', '#f15bb5', '#00bbf9', '#00f5d4', '#fee440', '#6a994e', '#bc4749', '#ff8fab'];
const PANTS = ['#264653', '#1d3557', '#3d405b', '#222', '#6b705c', '#a5a58d', '#e9edc9', '#283618', '#4a4e69', '#c9ada7'];
const HAIR = ['#1b1b1b', '#3b2416', '#6b4226', '#a0522d', '#d4a373', '#2b2b2b', '#e5e5e5', '#7a1f1f'];

function vc(geo, hex = '#ffffff') {
  const c = new THREE.Color(hex);
  const n = geo.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return geo;
}
function merge(geos) {
  const parts = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  let n = 0; for (const g of parts) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
  let o = 0;
  for (const g of parts) {
    pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.color) col.set(g.attributes.color.array, o * 3); else col.fill(1, o * 3, (o + g.attributes.position.count) * 3);
    o += g.attributes.position.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
// limb: rounded capsule hanging down from the joint (pivot at y=0)
function limb(r0, r1, len) {
  const g = new THREE.CylinderGeometry(r0, r1, len, 7, 1, true).translate(0, -len / 2, 0);
  const cap = new THREE.SphereGeometry(r1, 7, 4).translate(0, -len, 0);
  const top = new THREE.SphereGeometry(r0, 7, 4);
  return merge([vc(g), vc(cap), vc(top)]);
}

function buildGeometries() {
  const G = {};
  // torso: tapered, slightly rounded box from y=0 (waist) to 0.56 (shoulders)
  {
    const g = new THREE.BoxGeometry(1, 1, 1, 3, 4, 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i) + 0.5, z = p.getZ(i);
      const w = lerp(0.33, 0.44, Math.pow(y, 0.8)) - (y > 0.9 ? (y - 0.9) * 0.6 : 0);
      const d = lerp(0.2, 0.24, y);
      // round the corners
      const rx = x * w, rz = z * d;
      const k = 1 - 0.18 * Math.abs(x * z * 4);
      p.setXYZ(i, rx * k, y * 0.56, rz * k + (y > 0.5 ? 0.012 : 0));
    }
    g.computeVertexNormals();
    // collar
    const collar = new THREE.CylinderGeometry(0.07, 0.09, 0.06, 8).translate(0, 0.56, 0);
    G.torso = merge([vc(g), vc(collar, '#dddddd')]);
  }
  G.pelvis = merge([vc(new THREE.BoxGeometry(0.33, 0.18, 0.21).translate(0, 0.02, 0))]);
  // head with eyes, nose, ears; pivot at neck base
  {
    const neck = new THREE.CylinderGeometry(0.05, 0.055, 0.09, 8).translate(0, 0.04, 0);
    const skull = new THREE.SphereGeometry(0.115, 14, 10);
    const p = skull.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      p.setXYZ(i, p.getX(i) * (y < 0 ? 0.88 : 1), y * 1.12, p.getZ(i) * (y < -0.03 ? 0.95 : 1.02));
    }
    skull.computeVertexNormals();
    skull.translate(0, 0.2, 0.0);
    const eyeL = new THREE.SphereGeometry(0.018, 6, 4).translate(-0.042, 0.215, 0.1);
    const eyeR = new THREE.SphereGeometry(0.018, 6, 4).translate(0.042, 0.215, 0.1);
    const nose = new THREE.ConeGeometry(0.018, 0.04, 5).rotateX(Math.PI / 2).translate(0, 0.19, 0.12);
    const mouth = new THREE.BoxGeometry(0.05, 0.008, 0.01).translate(0, 0.152, 0.106);
    const earL = new THREE.SphereGeometry(0.025, 6, 4).scale(0.5, 1, 0.8).translate(-0.112, 0.2, 0);
    const earR = new THREE.SphereGeometry(0.025, 6, 4).scale(0.5, 1, 0.8).translate(0.112, 0.2, 0);
    G.head = merge([vc(neck), vc(skull), vc(eyeL, '#111111'), vc(eyeR, '#111111'), vc(nose, '#f0f0f0'), vc(mouth, '#7a3b3b'), vc(earL), vc(earR)]);
  }
  // hair styles (pivot = neck base, matching head)
  {
    const cap = new THREE.SphereGeometry(0.124, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42).scale(1.02, 1.0, 1.06).translate(0, 0.228, -0.012);
    // back of the head is covered lower than the forehead
    const backHair = new THREE.SphereGeometry(0.126, 10, 6, Math.PI * 1.1, Math.PI * 0.8, Math.PI * 0.25, Math.PI * 0.45).translate(0, 0.21, -0.012);
    G.hairShort = merge([vc(cap), vc(backHair)]);
    const cap2 = cap.clone();
    const back = new THREE.CylinderGeometry(0.11, 0.09, 0.26, 10, 1, true, Math.PI * 0.6, Math.PI * 1.8).translate(0, 0.12, -0.02);
    const tail = new THREE.SphereGeometry(0.05, 6, 6).scale(1, 2.2, 1).translate(0, 0.08, -0.12);
    G.hairLong = merge([vc(cap2), vc(backHair.clone()), vc(back), vc(tail)]);
    const hat = new THREE.CylinderGeometry(0.13, 0.125, 0.08, 12).translate(0, 0.3, 0);
    const brim = new THREE.BoxGeometry(0.2, 0.015, 0.12).translate(0, 0.27, 0.12);
    const badge = new THREE.BoxGeometry(0.04, 0.035, 0.01).translate(0, 0.31, 0.127);
    G.hat = merge([vc(hat), vc(brim, '#111111'), vc(badge, '#ffd700')]);
  }
  G.upperArm = limb(0.058, 0.05, 0.28);
  G.foreArm = limb(0.048, 0.04, 0.25);
  G.hand = merge([vc(new THREE.BoxGeometry(0.07, 0.1, 0.04).translate(0, -0.05, 0)), vc(new THREE.BoxGeometry(0.025, 0.05, 0.03).translate(0.04, -0.03, 0.015))]);
  G.thigh = limb(0.085, 0.065, 0.43);
  G.shin = limb(0.062, 0.05, 0.42);
  G.shoe = merge([vc(new THREE.BoxGeometry(0.1, 0.07, 0.24).translate(0, -0.035, 0.05))]);
  G.gun = merge([
    vc(new THREE.BoxGeometry(0.04, 0.06, 0.2).translate(0, -0.08, 0.08), '#2b2b2b'),
    vc(new THREE.BoxGeometry(0.035, 0.1, 0.04).translate(0, -0.12, 0.0), '#1a1a1a'),
  ]);
  G.bag = merge([vc(new THREE.BoxGeometry(0.28, 0.32, 0.12).translate(0, 0.3, -0.18))]);
  return G;
}

const _m = new THREE.Matrix4(), _r = new THREE.Matrix4(), _t = new THREE.Matrix4();
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

function local(x, y, z, rx, ry, rz, out = new THREE.Matrix4()) {
  _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e); _p.set(x, y, z);
  return out.compose(_p, _q, _s);
}

export class Human {
  constructor(look = {}) {
    this.pos = new THREE.Vector3();
    this.yaw = 0;
    this.visible = true;
    this.mode = 'idle';   // idle|walk|run|jump|fall|drive|down|swim|sit
    this.speed = 0;       // m/s (drives gait)
    this.phase = Math.random() * 10;
    this.aim = 0;         // 0..1 weapon raised
    this.aimPitch = 0;
    this.punch = 0;       // 0..1 punch progress
    this.downT = 0;       // knock-down blend
    this.downDir = 1;
    this.lean = 0;
    this.wave = 0;        // arm wave / talk gesture
    this.hasGun = false;
    this.hasBag = false;
    this.steer = 0;
    this.look = Object.assign(Human.randomLook(), look);
    this.dirty = true;
    this.mats = {};
  }
  static randomLook() {
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    return {
      skin: pick(SKIN), shirt: pick(SHIRTS), pants: pick(PANTS), shoes: pick(['#111', '#f5f5f5', '#6b4226', '#333', '#c0392b']),
      hair: pick(HAIR), hairStyle: Math.random() < 0.45 ? 'long' : Math.random() < 0.85 ? 'short' : 'none', hat: false,
      sleeves: Math.random() < 0.4, height: 0.94 + Math.random() * 0.12, girth: 0.92 + Math.random() * 0.2,
    };
  }
}

export class HumanSystem {
  constructor(scene, capacity = 160) {
    this.cap = capacity;
    this.humans = [];
    const G = buildGeometries();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.0 });
    const mk = (geo, n) => {
      const im = new THREE.InstancedMesh(geo, mat, n);
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
      for (let i = 0; i < n; i++) { im.setMatrixAt(i, ZERO); im.setColorAt(i, new THREE.Color(1, 1, 1)); }
      im.count = 0;
      scene.add(im);
      return im;
    };
    this.parts = {
      torso: mk(G.torso, capacity), pelvis: mk(G.pelvis, capacity), head: mk(G.head, capacity),
      hairShort: mk(G.hairShort, capacity), hairLong: mk(G.hairLong, capacity), hat: mk(G.hat, capacity),
      upperArm: mk(G.upperArm, capacity * 2), foreArm: mk(G.foreArm, capacity * 2), hand: mk(G.hand, capacity * 2),
      thigh: mk(G.thigh, capacity * 2), shin: mk(G.shin, capacity * 2), shoe: mk(G.shoe, capacity * 2),
      gun: mk(G.gun, capacity), bag: mk(G.bag, capacity),
    };
    this.free = [];
    for (let i = capacity - 1; i >= 0; i--) this.free.push(i);
    this.col = new THREE.Color();
    this.mats = Array.from({ length: 16 }, () => new THREE.Matrix4());
  }

  add(h) {
    if (!this.free.length) return null;
    // always use the lowest free slot so instance counts stay compact
    let bi = 0;
    for (let i = 1; i < this.free.length; i++) if (this.free[i] < this.free[bi]) bi = i;
    h.slot = this.free.splice(bi, 1)[0];
    this.humans.push(h);
    this.applyColors(h);
    return h;
  }
  remove(h) {
    if (h.slot == null) return;
    const i = this.humans.indexOf(h);
    if (i >= 0) this.humans.splice(i, 1);
    this.hide(h.slot);
    this.free.push(h.slot);
    h.slot = null;
  }
  hide(s) {
    for (const k of ['torso', 'pelvis', 'head', 'hairShort', 'hairLong', 'hat', 'gun', 'bag']) this.parts[k].setMatrixAt(s, ZERO);
    for (const k of ['upperArm', 'foreArm', 'hand', 'thigh', 'shin', 'shoe']) { this.parts[k].setMatrixAt(s * 2, ZERO); this.parts[k].setMatrixAt(s * 2 + 1, ZERO); }
  }
  applyColors(h) {
    const s = h.slot, L = h.look, P = this.parts, c = this.col;
    P.torso.setColorAt(s, c.set(L.shirt));
    P.pelvis.setColorAt(s, c.set(L.pants));
    P.head.setColorAt(s, c.set(L.skin));
    P.hairShort.setColorAt(s, c.set(L.hair));
    P.hairLong.setColorAt(s, c.set(L.hair));
    P.hat.setColorAt(s, c.set(L.hatColor || '#1d3557'));
    P.gun.setColorAt(s, c.set('#ffffff'));
    P.bag.setColorAt(s, c.set(L.bagColor || '#6b4226'));
    for (let k = 0; k < 2; k++) {
      P.upperArm.setColorAt(s * 2 + k, c.set(L.shirt));
      P.foreArm.setColorAt(s * 2 + k, c.set(L.sleeves ? L.shirt : L.skin));
      P.hand.setColorAt(s * 2 + k, c.set(L.skin));
      P.thigh.setColorAt(s * 2 + k, c.set(L.pants));
      P.shin.setColorAt(s * 2 + k, c.set(L.shorts ? L.skin : L.pants));
      P.shoe.setColorAt(s * 2 + k, c.set(L.shoes));
    }
    for (const k in P) if (P[k].instanceColor) P[k].instanceColor.needsUpdate = true;
  }

  update(dt, camPos) {
    const P = this.parts;
    for (const h of this.humans) {
      const s = h.slot;
      if (!h.visible || (camPos && h.pos.distanceToSquared(camPos) > 220 * 220)) { this.hide(s); continue; }
      this.pose(h, dt);
    }
    let maxSlot = -1;
    for (const h of this.humans) if (h.slot > maxSlot) maxSlot = h.slot;
    const n = maxSlot + 1;
    for (const k in P) {
      const im = P[k];
      im.count = im.instanceMatrix.count > this.cap ? n * 2 : n;
      im.instanceMatrix.needsUpdate = true;
    }
  }

  pose(h, dt) {
    const P = this.parts, s = h.slot, L = h.look;
    const sc = L.height;
    // gait parameters
    const sp = h.speed;
    const moving = (h.mode === 'walk' || h.mode === 'run') && sp > 0.15;
    const runK = clamp((sp - 2.2) / 3.5, 0, 1);
    if (moving) h.phase += dt * (sp * (runK > 0.5 ? 1.55 : 2.1) / sc + 1.0);
    else h.phase += dt * 1.2;
    const ph = h.phase;
    const amp = moving ? lerp(0.45, 0.95, runK) : 0;
    const sw = Math.sin(ph);
    const sw2 = Math.sin(ph + Math.PI);
    const breathe = Math.sin(h.phase * 1.1) * 0.012;

    let hipY = 0.92, pelvisPitch = 0, torsoPitch = 0, torsoYaw = 0, torsoRoll = 0, bob = 0;
    let lThigh = 0, rThigh = 0, lKnee = 0.05, rKnee = 0.05, lFoot = 0, rFoot = 0, legSpread = 0;
    let lSh = 0.05, rSh = 0.05, lElb = -0.15, rElb = -0.15, lAbd = 0.12, rAbd = 0.12, lArmYaw = 0, rArmYaw = 0;
    let headPitch = 0;
    let rootPitch = 0, rootRoll = 0, rootY = 0;

    if (moving) {
      lThigh = sw * amp; rThigh = sw2 * amp;
      lKnee = 0.1 + Math.max(0, -Math.cos(ph)) * amp * 1.6;
      rKnee = 0.1 + Math.max(0, Math.cos(ph)) * amp * 1.6;
      lFoot = -lThigh * 0.3; rFoot = -rThigh * 0.3;
      lSh = sw2 * amp * 0.9; rSh = sw * amp * 0.9;
      lElb = -0.2 - runK * 1.2; rElb = -0.2 - runK * 1.2;
      bob = Math.abs(Math.cos(ph)) * 0.05 * amp;
      torsoPitch = 0.05 + runK * 0.22 + h.lean;
      torsoYaw = sw * 0.12 * amp;
    } else if (h.mode === 'idle') {
      lSh = 0.04 + breathe; rSh = 0.04 - breathe;
      torsoPitch = breathe;
      if (h.wave > 0) { rSh = 0.6 + Math.sin(h.phase * 6) * 0.25 * h.wave; rElb = -1.2; rAbd = 0.3; headPitch = 0.05; }
    }
    if (h.mode === 'jump' || h.mode === 'fall') {
      lThigh = 0.6; rThigh = -0.1; lKnee = 1.1; rKnee = 0.4;
      lSh = -0.4; rSh = 0.5; lAbd = 0.7; rAbd = 0.6; lElb = -0.6; rElb = -0.6;
    }
    if (h.mode === 'drive' || h.mode === 'sit') {
      hipY = 0.5; lThigh = rThigh = 1.45; lKnee = rKnee = 1.45; legSpread = 0.08;
      if (h.mode === 'drive') {
        lSh = rSh = 1.0; lElb = rElb = -0.5; lAbd = rAbd = -0.05;
        lArmYaw = h.steer * 0.3; rArmYaw = h.steer * 0.3;
        lSh += h.steer * 0.25; rSh -= h.steer * 0.25;
      } else { lSh = rSh = 0.25; lElb = rElb = -0.9; }
      torsoPitch = -0.12;
    }
    if (h.mode === 'swim') {
      rootPitch = 1.3; rootY = -0.75;
      lSh = Math.sin(ph * 1.5) * 2.4; rSh = Math.sin(ph * 1.5 + Math.PI) * 2.4; lElb = rElb = -0.3;
      lThigh = Math.sin(ph * 3) * 0.3; rThigh = -lThigh;
      h.phase += dt * 1.2;
    }
    // weapon aim / punch override arms
    if (h.aim > 0.01) {
      const a = h.aim;
      rSh = lerp(rSh, 1.45 + h.aimPitch, a); rElb = lerp(rElb, -0.05, a); rAbd = lerp(rAbd, 0.05, a); rArmYaw = lerp(rArmYaw, -0.12, a);
      if (h.hasGun) { lSh = lerp(lSh, 1.3 + h.aimPitch, a); lElb = lerp(lElb, -0.45, a); lAbd = lerp(lAbd, -0.35, a); lArmYaw = lerp(lArmYaw, 0.45, a); }
      torsoYaw = lerp(torsoYaw, 0.15, a);
    }
    if (h.punch > 0) {
      const p = Math.sin(h.punch * Math.PI);
      rSh = lerp(rSh, 1.55, p); rElb = lerp(-1.6, 0, p); torsoYaw -= p * 0.45; rArmYaw = -0.2;
      lSh = 0.9; lElb = -1.9;
    }
    // knocked down: blend toward lying on the back
    if (h.downT > 0) {
      const d = h.downT;
      rootPitch = lerp(rootPitch, -Math.PI / 2 * h.downDir, d);
      rootY = lerp(rootY, 0.12, d);
      lSh = lerp(lSh, 2.2, d); rSh = lerp(rSh, 1.0, d); lAbd = lerp(lAbd, 0.9, d); rAbd = lerp(rAbd, 0.5, d);
      lThigh = lerp(lThigh, 0.1, d); rThigh = lerp(rThigh, 0.35, d); lKnee = lerp(lKnee, 0.2, d); rKnee = lerp(rKnee, 0.6, d);
      headPitch = lerp(headPitch, -0.3, d);
      rootRoll = d * 0.2;
    }

    const M = this.mats;
    // root
    _e.set(rootPitch, h.yaw, rootRoll, 'YXZ'); _q.setFromEuler(_e);
    _p.set(h.pos.x, h.pos.y + rootY, h.pos.z);
    const g = L.girth;
    M[0].compose(_p, _q, _s.set(sc * g, sc, sc * g)); _s.set(1, 1, 1);
    const root = M[0];
    // pelvis
    local(0, hipY + bob, 0, pelvisPitch, torsoYaw * -0.4, 0, _t);
    M[1].multiplyMatrices(root, _t);
    P.pelvis.setMatrixAt(s, M[1]);
    // torso
    local(0, 0.08, 0, torsoPitch, torsoYaw, torsoRoll, _t);
    M[2].multiplyMatrices(M[1], _t);
    P.torso.setMatrixAt(s, M[2]);
    // head
    local(0, 0.56, 0.0, headPitch - torsoPitch * 0.5, -torsoYaw * 0.6, 0, _t);
    M[3].multiplyMatrices(M[2], _t);
    P.head.setMatrixAt(s, M[3]);
    P.hairShort.setMatrixAt(s, !L.hat && L.hairStyle === 'short' ? M[3] : ZERO);
    P.hairLong.setMatrixAt(s, !L.hat && L.hairStyle === 'long' ? M[3] : ZERO);
    P.hat.setMatrixAt(s, L.hat ? M[3] : ZERO);
    P.bag.setMatrixAt(s, h.hasBag ? M[2] : ZERO);
    // arms (side -1 = left (+x local is left when facing +z?) -> we use x>0 = left)
    for (let k = 0; k < 2; k++) {
      const side = k === 0 ? 1 : -1;
      const sh = k === 0 ? lSh : rSh, elb = k === 0 ? lElb : rElb, abd = k === 0 ? lAbd : rAbd, ay = k === 0 ? lArmYaw : rArmYaw;
      local(side * 0.215, 0.5, 0, -sh, ay * side, side * abd, _t);
      M[4].multiplyMatrices(M[2], _t);
      P.upperArm.setMatrixAt(s * 2 + k, M[4]);
      local(0, -0.28, 0, elb, 0, 0, _t);
      M[5].multiplyMatrices(M[4], _t);
      P.foreArm.setMatrixAt(s * 2 + k, M[5]);
      local(0, -0.25, 0, 0, 0, 0, _t);
      M[6].multiplyMatrices(M[5], _t);
      P.hand.setMatrixAt(s * 2 + k, M[6]);
      if (k === 1) P.gun.setMatrixAt(s, h.hasGun && h.mode !== 'drive' && h.downT < 0.1 ? M[6] : ZERO);
    }
    // legs
    for (let k = 0; k < 2; k++) {
      const side = k === 0 ? 1 : -1;
      const th = k === 0 ? lThigh : rThigh, kn = k === 0 ? lKnee : rKnee, ft = k === 0 ? lFoot : rFoot;
      local(side * (0.095 + legSpread), 0, 0, -th, 0, side * 0.03, _t);
      M[7].multiplyMatrices(M[1], _t);
      P.thigh.setMatrixAt(s * 2 + k, M[7]);
      local(0, -0.43, 0, kn, 0, 0, _t);
      M[8].multiplyMatrices(M[7], _t);
      P.shin.setMatrixAt(s * 2 + k, M[8]);
      local(0, -0.43, 0, ft, 0, 0, _t);
      M[9].multiplyMatrices(M[8], _t);
      P.shoe.setMatrixAt(s * 2 + k, M[9]);
    }
  }
}

export { SKIN, SHIRTS, PANTS, HAIR };
