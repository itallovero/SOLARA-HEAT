// Procedural vehicle meshes: extruded side profiles with bevels, glass
// greenhouse, trims, light clusters. Geometry is cached per model type.
import * as THREE from 'three';

export const MODELS = {
  compact: { name: 'Fusca Turbo', L: 3.9, W: 1.75, wb: 2.4, track: 1.5, wheelR: 0.32, mass: 1000, power: 8.5, maxSpeed: 44, grip: 8.5, steer: 0.62, price: 0,
    body: [[-1.95, 0.35], [-1.95, 0.85], [-1.7, 0.95], [1.5, 0.92], [1.95, 0.78], [1.95, 0.35]],
    cabin: [[-1.6, 0.93], [-1.35, 1.42], [0.55, 1.45], [1.1, 0.93]] },
  sedan: { name: 'Corvo Sedan', L: 4.7, W: 1.85, wb: 2.8, track: 1.58, wheelR: 0.34, mass: 1400, power: 9, maxSpeed: 50, grip: 8, steer: 0.56,
    body: [[-2.35, 0.36], [-2.35, 0.9], [-2.1, 1.0], [1.3, 0.98], [2.3, 0.82], [2.35, 0.36]],
    cabin: [[-1.85, 1.0], [-1.25, 1.45], [0.45, 1.47], [1.2, 0.99]] },
  sports: { name: 'Raio GT', L: 4.5, W: 1.98, wb: 2.65, track: 1.68, wheelR: 0.35, mass: 1250, power: 14, maxSpeed: 68, grip: 10, steer: 0.55,
    body: [[-2.25, 0.3], [-2.25, 0.82], [-2.0, 0.88], [0.6, 0.84], [2.15, 0.66], [2.25, 0.3]],
    cabin: [[-1.55, 0.86], [-0.65, 1.18], [0.25, 1.2], [1.05, 0.8]] },
  muscle: { name: 'Bravo V8', L: 4.9, W: 1.98, wb: 2.9, track: 1.65, wheelR: 0.36, mass: 1550, power: 12.5, maxSpeed: 60, grip: 7.2, steer: 0.55,
    body: [[-2.45, 0.36], [-2.45, 0.95], [-2.2, 1.0], [0.3, 0.98], [2.35, 0.9], [2.45, 0.36]],
    cabin: [[-1.95, 0.99], [-1.15, 1.36], [0.05, 1.38], [0.75, 0.98]] },
  van: { name: 'Kombi Maré', L: 4.9, W: 2.0, wb: 2.9, track: 1.7, wheelR: 0.36, mass: 2000, power: 6.5, maxSpeed: 38, grip: 7, steer: 0.55,
    body: [[-2.45, 0.38], [-2.45, 1.2], [2.2, 1.2], [2.45, 0.95], [2.45, 0.38]],
    cabin: [[-2.4, 1.2], [-2.4, 2.05], [1.7, 2.05], [2.4, 1.2]] },
  pickup: { name: 'Tatu 4x4', L: 5.2, W: 2.0, wb: 3.1, track: 1.72, wheelR: 0.42, mass: 1900, power: 9, maxSpeed: 46, grip: 7.6, steer: 0.55,
    body: [[-2.6, 0.48], [-2.6, 1.1], [1.6, 1.1], [2.55, 0.98], [2.6, 0.48]],
    cabin: [[-0.55, 1.1], [-0.4, 1.8], [0.85, 1.82], [1.5, 1.1]] },
  taxi: { name: 'Táxi Solara', L: 4.7, W: 1.85, wb: 2.8, track: 1.58, wheelR: 0.34, mass: 1400, power: 9, maxSpeed: 50, grip: 8, steer: 0.56, base: 'sedan' },
  police: { name: 'Viatura 9ªDP', L: 4.7, W: 1.9, wb: 2.8, track: 1.6, wheelR: 0.35, mass: 1500, power: 13, maxSpeed: 60, grip: 9, steer: 0.56, base: 'sedan' },
};
export const TRAFFIC_TYPES = ['compact', 'compact', 'sedan', 'sedan', 'sedan', 'taxi', 'van', 'pickup', 'muscle', 'sports'];
export const CAR_COLORS = ['#c0392b', '#2980b9', '#ecf0f1', '#2c3e50', '#16a085', '#f39c12', '#8e44ad', '#7f8c8d', '#d35400', '#1abc9c', '#e84393', '#111111', '#f1c40f', '#6c5ce7', '#b2bec3', '#00cec9'];

const cache = {};
const shared = {
  glass: new THREE.MeshStandardMaterial({ color: 0x0b1620, roughness: 0.05, metalness: 0.9, envMapIntensity: 1.6 }),
  trim: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.6, side: THREE.DoubleSide }),
};

function extrudeProfile(pts, width, bevel = 0.07, arches = null) {
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  if (arches) {
    // bottom edge runs from the front-bottom point back to the rear, cutting wheel arches
    const by = pts[0][1];
    const { wb, r } = arches;
    for (const cx of [wb / 2, -wb / 2]) {
      shape.lineTo(cx + r, by);
      shape.lineTo(cx + r, arches.cy);
      shape.absarc(cx, arches.cy, r, 0, Math.PI, false);
      shape.lineTo(cx - r, by);
    }
  }
  shape.closePath();
  const depth = Math.max(0.05, width - bevel * 2);
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 4 });
  g.translate(0, 0, -depth / 2);
  g.rotateY(-Math.PI / 2); // shape x (length) -> +z forward
  return g;
}
function vcol(g, hex) {
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
function mergeAll(list) {
  const parts = list.map((g) => (g.index ? g.toNonIndexed() : g));
  for (const g of parts) { if (g.attributes.uv) g.deleteAttribute('uv'); if (!g.attributes.color) vcol(g, '#ffffff'); }
  let n = 0; for (const g of parts) n += g.attributes.position.count;
  const P = new Float32Array(n * 3), Nn = new Float32Array(n * 3), C = new Float32Array(n * 3);
  let o = 0;
  for (const g of parts) {
    P.set(g.attributes.position.array, o * 3); Nn.set(g.attributes.normal.array, o * 3); C.set(g.attributes.color.array, o * 3);
    o += g.attributes.position.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3));
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  return g;
}

function buildType(type) {
  const spec = MODELS[type];
  const base = MODELS[spec.base || type];
  const W = spec.W, L = spec.L;
  const body = extrudeProfile(base.body, W, 0.06, { wb: spec.wb, r: spec.wheelR + 0.07, cy: spec.wheelR });
  // shave the wheel arches visually with dark arch boxes merged into trim
  const cabin = extrudeProfile(base.cabin, W * 0.86, 0.06);
  // roof plate in paint colour on top of the cabin
  const roofY = Math.max(...base.cabin.map((p) => p[1]));
  const roofXs = base.cabin.filter((p) => p[1] > roofY - 0.05).map((p) => p[0]);
  const roofLen = Math.max(0.3, Math.max(...roofXs) - Math.min(...roofXs));
  const roof = new THREE.BoxGeometry(W * 0.84, 0.06, roofLen + 0.1).translate(0, roofY + 0.02, (Math.max(...roofXs) + Math.min(...roofXs)) / 2);
  const paint = mergeAll([body, roof]);

  const trim = [];
  const zF = L / 2, zR = -L / 2;
  const yB = base.body[0][1];
  // bumpers
  trim.push(vcol(new THREE.BoxGeometry(W * 0.98, 0.18, 0.16).translate(0, yB + 0.08, zF - 0.02), '#2b2b2b'));
  trim.push(vcol(new THREE.BoxGeometry(W * 0.98, 0.18, 0.16).translate(0, yB + 0.08, zR + 0.02), '#2b2b2b'));
  // grille
  trim.push(vcol(new THREE.BoxGeometry(W * 0.5, 0.16, 0.05).translate(0, yB + 0.3, zF + 0.03), '#151515'));
  // side skirts
  trim.push(vcol(new THREE.BoxGeometry(W + 0.02, 0.1, Math.max(0.4, spec.wb - spec.wheelR * 2 - 0.3)).translate(0, yB + 0.03, 0), '#222'));
  // dark wheel-well liners
  for (const z of [spec.wb / 2, -spec.wb / 2]) {
    const well = new THREE.CylinderGeometry(spec.wheelR + 0.06, spec.wheelR + 0.06, W - 0.1, 14, 1, true, 0, Math.PI).rotateZ(Math.PI / 2);
    trim.push(vcol(well.translate(0, spec.wheelR, z), '#0a0a0a'));
  }
  // mirrors + door handles
  const cabFront = base.cabin[base.cabin.length - 1][0];
  for (const s of [-1, 1]) {
    trim.push(vcol(new THREE.BoxGeometry(0.18, 0.1, 0.12).translate(s * (W / 2 + 0.06), base.cabin[0][1] + 0.12, cabFront - 0.1), '#222'));
    trim.push(vcol(new THREE.BoxGeometry(0.02, 0.03, 0.14).translate(s * (W / 2 + 0.01), base.cabin[0][1] - 0.12, 0.1), '#bbb'));
  }
  // license plates
  trim.push(vcol(new THREE.BoxGeometry(0.5, 0.12, 0.02).translate(0, yB + 0.32, zR - 0.05), '#f5f5dc'));
  if (type === 'pickup') {
    // open bed walls
    trim.push(vcol(new THREE.BoxGeometry(W * 0.9, 0.05, 2.0).translate(0, 1.08, -1.5), '#1a1a1a'));
  }
  if (type === 'taxi') {
    trim.push(vcol(new THREE.BoxGeometry(0.55, 0.2, 0.25).translate(0, roofY + 0.15, 0), '#ffd000'));
  }
  if (type === 'police') {
    trim.push(vcol(new THREE.BoxGeometry(W * 0.86, 0.04, roofLen + 0.06).translate(0, roofY + 0.055, (Math.max(...roofXs) + Math.min(...roofXs)) / 2), '#f5f5f5'));
    trim.push(vcol(new THREE.BoxGeometry(1.2, 0.1, 0.3).translate(0, roofY + 0.12, 0), '#222'));
    trim.push(vcol(new THREE.BoxGeometry(W + 0.01, 0.22, 1.6).translate(0, 0.72, 0.1), '#f5f5f5'));
  }
  const trimGeo = mergeAll(trim);
  // lights (separate groups so they can glow independently)
  const yL = base.body[0][1] + (base.body[1][1] - base.body[0][1]) * 0.7;
  const head = mergeAll([
    vcol(new THREE.BoxGeometry(0.34, 0.13, 0.06).translate(W / 2 - 0.3, yL, zF + 0.02), '#fff6d8'),
    vcol(new THREE.BoxGeometry(0.34, 0.13, 0.06).translate(-W / 2 + 0.3, yL, zF + 0.02), '#fff6d8'),
  ]);
  const tail = mergeAll([
    vcol(new THREE.BoxGeometry(0.4, 0.12, 0.06).translate(W / 2 - 0.3, yL, zR - 0.02), '#ff1a1a'),
    vcol(new THREE.BoxGeometry(0.4, 0.12, 0.06).translate(-W / 2 + 0.3, yL, zR - 0.02), '#ff1a1a'),
  ]);
  let siren = null;
  if (type === 'police') {
    siren = mergeAll([
      vcol(new THREE.BoxGeometry(0.5, 0.1, 0.26).translate(-0.3, roofY + 0.2, 0), '#ff2020'),
      vcol(new THREE.BoxGeometry(0.5, 0.1, 0.26).translate(0.3, roofY + 0.2, 0), '#2050ff'),
    ]);
  }
  const res = { paint, cabin, trim: trimGeo, head, tail, siren, roofY };
  for (const k in res) if (res[k] && res[k].computeBoundingSphere) res[k].computeBoundingSphere();
  return res;
}

export function getGeometry(type) {
  if (!cache[type]) cache[type] = buildType(type);
  return cache[type];
}

export function buildVehicleMesh(type, color) {
  const G = getGeometry(type);
  const spec = MODELS[type];
  const group = new THREE.Group();
  const paintMat = new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.55, envMapIntensity: 1.2 });
  if (type === 'police') paintMat.color.set('#14213d');
  if (type === 'taxi') paintMat.color.set('#f6c90e');
  const body = new THREE.Group();
  const paint = new THREE.Mesh(G.paint, paintMat);
  const cabin = new THREE.Mesh(G.cabin, shared.glass);
  const trim = new THREE.Mesh(G.trim, shared.trim);
  const headMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const tailMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const head = new THREE.Mesh(G.head, headMat);
  const tail = new THREE.Mesh(G.tail, tailMat);
  for (const m of [paint, cabin, trim]) { m.castShadow = true; m.receiveShadow = true; }
  body.add(paint, cabin, trim, head, tail);
  let siren = null, sirenMat = null;
  if (G.siren) { sirenMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); siren = new THREE.Mesh(G.siren, sirenMat); body.add(siren); }
  group.add(body);
  return { group, body, paintMat, headMat, tailMat, siren, sirenMat, spec, roofY: G.roofY };
}

// Shared instanced wheels for every vehicle
export class WheelRenderer {
  constructor(scene, capacity = 400) {
    const tire = new THREE.CylinderGeometry(1, 1, 1, 18, 1).rotateZ(Math.PI / 2);
    const tread = vcol(tire, '#1c1c1c');
    const rim = vcol(new THREE.CylinderGeometry(0.62, 0.62, 1.04, 12).rotateZ(Math.PI / 2), '#c9ccd1');
    const hub = vcol(new THREE.BoxGeometry(1.08, 0.18, 1.1), '#8a8d91');
    const hub2 = vcol(new THREE.BoxGeometry(1.08, 1.1, 0.18), '#8a8d91');
    const g = mergeAll([tread, rim, hub, hub2]);
    this.mesh = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.4 }), capacity);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.castShadow = true; this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.n = 0;
    scene.add(this.mesh);
  }
  begin() { this.n = 0; }
  push(m) { if (this.n < this.mesh.instanceMatrix.count) this.mesh.setMatrixAt(this.n++, m); }
  end() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = true; }
}
