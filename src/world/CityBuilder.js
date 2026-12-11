// Builds the static 3D city of Porto Solara from CityLayout.
import * as THREE from 'three';
import { GeoBuilder, NEON } from './GeoBuilder.js';
import * as L from './CityLayout.js';
import { createBuildingMaterial, createRoadMaterial, createGroundMaterial, createFoliageMaterial, U } from './Materials.js';
import { makeSignTexture, makeBillboardTexture } from './Textures.js';
import { rng, clamp } from '../core/util.js';

const { N, P, ORIGIN, HALF_ROAD, SIDEWALK } = L;
const CHUNK = 100;

const PASTELS = ['#f4b6c2', '#f7d9a8', '#a8e6cf', '#dcedc1', '#ffd3b6', '#ffaaa5', '#b5d8f7', '#f9f3c9', '#e0c3fc', '#ffe5b4', '#c9e4de', '#fcd5ce'];
const CONCRETE = ['#bdb7ad', '#a7a49c', '#cfc8bb', '#9aa0a6', '#c2b8a3', '#8f8a80', '#d8d2c4'];
const GLASS_FRAMES = ['#6b7d8c', '#2f3e4a', '#9fb4c2', '#3c4c3e', '#8a7b6a', '#c9c9c9'];
const HOUSE = ['#f2e8cf', '#e9c46a', '#f4a261', '#e76f51', '#a3c4bc', '#bfd7ea', '#ffcad4', '#f6bd60', '#84a59d', '#f5cac3', '#d8e2dc'];
const ROOF = ['#7f3b2a', '#8c4a32', '#5b3a29', '#4a4e57', '#9c5b3b', '#6d2e1f'];
const NEONS = ['#ff2fd1', '#22e6ff', '#ffe14d', '#7dff5a', '#ff6a2f', '#b16cff', '#ff3b5c'];
const SHOP_NAMES = ['FARMÁCIA LUZ', 'PADARIA SOL', 'BAR DO MANÉ', 'AÇAÍ 24H', 'PIZZARIA NONNA', 'CAFÉ PRAIA', 'TATTOO', 'KARAOKÊ', 'CINE ESTRELA', 'SALÃO GLAMOUR', 'ÓTICA VISTA', 'MERCADINHO', 'SORVETES', 'LOTERIA', 'PASTELARIA', 'SUSHI MAR', 'ACADEMIA', 'LAN HOUSE', 'BOTECO', 'CHURRASCO', 'DISCOS', 'BRECHÓ'];

export class City {
  constructor(scene, textures) {
    this.scene = scene;
    this.T = textures;
    this.r = rng(2026);
    this.colliders = [];
    this.chunks = new Map();
    this.trees = [];       // {x,z,s,type}
    this.lamps = [];       // {x,z}
    this.parking = [];     // {x,z,rot}
    this.signs = [];       // sign materials for night boost
    this.dynamic = [];     // objects to update(dt)
    this.blinkers = [];
    this.reserved = [];    // circles that must stay free of buildings
    for (const k in L.POI) this.reserved.push([L.POI[k].x, L.POI[k].z, 6]);
    for (const p of L.PROPERTIES) this.reserved.push([p.x, p.z, 6]);
    for (const c of L.COLLECTIBLES) this.reserved.push([c.x, c.z, 4]);
    for (const r of L.RAMPS) this.reserved.push([r.x, r.z, 14]);
    for (const m of L.MISSION_SPOTS) this.reserved.push([m.x, m.z, m.r]);
    this.buildingMat = createBuildingMaterial();
  }

  chunk(x, z) {
    const cx = Math.floor((x + 1000) / CHUNK), cz = Math.floor((z + 1000) / CHUNK);
    const k = cx + ',' + cz;
    let gb = this.chunks.get(k);
    if (!gb) { gb = new GeoBuilder(); this.chunks.set(k, gb); }
    return gb;
  }
  isReserved(x0, z0, x1, z1, pad = 2) {
    for (const [x, z, r] of this.reserved) {
      if (x > x0 - r - pad && x < x1 + r + pad && z > z0 - r - pad && z < z1 + r + pad) return true;
    }
    return false;
  }
  addCollider(x0, y0, z0, x1, y1, z1, type = 'building') {
    this.colliders.push({ minX: Math.min(x0, x1), maxX: Math.max(x0, x1), minY: y0, maxY: y1, minZ: Math.min(z0, z1), maxZ: Math.max(z0, z1), type });
  }

  build(onProgress = () => {}) {
    this.buildGround();
    onProgress(0.15);
    this.buildRoads();
    onProgress(0.25);
    for (let bz = 0; bz < N; bz++) {
      for (let bx = 0; bx < N; bx++) this.buildBlock(bx, bz);
    }
    onProgress(0.55);
    this.buildStreetFurniture();
    this.buildCoast();
    this.buildLandmarks();
    this.buildHills();
    onProgress(0.7);
    this.buildTrees();
    this.buildLampPools();
    this.buildRamps();
    // finalize chunk meshes
    for (const [, gb] of this.chunks) {
      if (gb.count === 0) continue;
      const mesh = new THREE.Mesh(gb.build(), this.buildingMat);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      this.scene.add(mesh);
    }
    onProgress(0.8);
  }

  // ------------------------------------------------------------------ ground
  buildGround() {
    const T = this.T;
    const sideMat = createGroundMaterial(T.sidewalk, { normalMap: T.sidewalkN, roughness: 0.9, wetFactor: 1 });
    const grassMat = createGroundMaterial(T.grass, { roughness: 1, wetFactor: 0.4 });
    const concMat = createGroundMaterial(T.concrete, { roughness: 0.92 });
    const calcMat = createGroundMaterial(T.calcadao, { roughness: 0.85 });
    this.mats = { sideMat, grassMat, concMat, calcMat };
    const slabs = [], grass = [], conc = [], calc = [];
    const H = 0.15;
    for (let bz = 0; bz < N; bz++) for (let bx = 0; bx < N; bx++) {
      const x0 = ORIGIN + bx * P + HALF_ROAD, x1 = ORIGIN + (bx + 1) * P - HALF_ROAD;
      const z0 = ORIGIN + bz * P + HALF_ROAD, z1 = ORIGIN + (bz + 1) * P - HALF_ROAD;
      slabs.push(slabGeo(x0, z0, x1, z1, H, 4));
      const d = L.districtAt(bx, bz);
      const ix0 = x0 + SIDEWALK, ix1 = x1 - SIDEWALK, iz0 = z0 + SIDEWALK, iz1 = z1 - SIDEWALK;
      const g = planeGeo(ix0, iz0, ix1, iz1, H + 0.012, d === 'L' ? 6 : 5);
      if (d === 'R' || d === 'P') grass.push(g); else if (d === 'L' || d === 'H') calc.push(g); else conc.push(g);
    }
    // beach promenade (calçadão) along the south and east coast
    calc.push(planeGeo(L.QUAY_X1, L.CITY_MAX + HALF_ROAD, L.CITY_MAX + 18, L.CITY_MAX + HALF_ROAD + 8, 0.15, 6));
    calc.push(planeGeo(L.CITY_MAX + HALF_ROAD, L.CITY_MIN - HALF_ROAD, L.CITY_MAX + HALF_ROAD + 8, L.CITY_MAX + HALF_ROAD, 0.15, 6));
    slabs.push(slabGeo(L.QUAY_X1, L.CITY_MAX + HALF_ROAD, L.CITY_MAX + 18, L.CITY_MAX + HALF_ROAD + 8, 0.149, 4));
    slabs.push(slabGeo(L.CITY_MAX + HALF_ROAD, L.CITY_MIN - HALF_ROAD - 8, L.CITY_MAX + HALF_ROAD + 8, L.CITY_MAX + HALF_ROAD, 0.149, 4));
    for (const m of [grassMat, concMat, calcMat]) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -4; }
    const add = (arr, mat) => {
      const m = new THREE.Mesh(mergeGeos(arr), mat);
      m.receiveShadow = true; m.matrixAutoUpdate = false; this.scene.add(m);
    };
    add(slabs, sideMat); add(grass, grassMat); add(conc, concMat); add(calc, calcMat);
  }

  // ------------------------------------------------------------------ roads
  buildRoads() {
    const pos = [], nor = [], uv = [], ar = [], ruv = [];
    const quad = (x0, z0, x1, z1, kind, len, alongZ) => {
      const y = 0.0;
      const p = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
      // uv: u across 0..16, v along 0..len
      const uvs = alongZ
        ? [[0, 0], [16, 0], [16, len], [0, len]]
        : [[0, 0], [0, len], [16, len], [16, 0]].map(([a, b]) => [16 - a, b]).map(([a, b], i) => [[16, 0], [16, len], [0, len], [0, 0]][i]);
      const idx = [0, 2, 1, 0, 3, 2];
      for (const i of idx) {
        pos.push(p[i][0], y, p[i][1]); nor.push(0, 1, 0);
        uv.push(p[i][0] / 8, p[i][1] / 8);
        ruv.push(uvs[i][0], uvs[i][1]); ar.push(kind, len);
      }
    };
    const lo = L.CITY_MIN, hi = L.CITY_MAX;
    for (let i = 0; i <= N; i++) {
      const c = L.roadCoord(i);
      for (let j = 0; j < N; j++) {
        const a = L.roadCoord(j) + HALF_ROAD, b = L.roadCoord(j + 1) - HALF_ROAD;
        quad(c - HALF_ROAD, a, c + HALF_ROAD, b, 0, b - a, true);   // N-S road
        quad(a, c - HALF_ROAD, b, c + HALF_ROAD, 0, b - a, false);  // E-W road
      }
      for (let j = 0; j <= N; j++) {
        const d = L.roadCoord(j);
        quad(c - HALF_ROAD, d - HALF_ROAD, c + HALF_ROAD, d + HALF_ROAD, 1, 16, true);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('aRuv', new THREE.Float32BufferAttribute(ruv, 2));
    g.setAttribute('aRoad', new THREE.Float32BufferAttribute(ar, 2));
    const m = new THREE.Mesh(g, createRoadMaterial());
    m.receiveShadow = true; m.matrixAutoUpdate = false;
    this.scene.add(m);
    void lo; void hi;
  }

  // ------------------------------------------------------------------ blocks
  buildBlock(bx, bz) {
    const d = L.districtAt(bx, bz);
    const [x0, x1] = L.blockInner(bx);
    const [z0, z1] = L.blockInner(bz);
    const r = rng(bx * 131 + bz * 977 + 7);
    switch (d) {
      case 'D': this.downtownBlock(x0, z0, x1, z1, r, bx, bz); break;
      case 'C': this.commercialBlock(x0, z0, x1, z1, r); break;
      case 'R': this.residentialBlock(x0, z0, x1, z1, r); break;
      case 'I': this.industrialBlock(x0, z0, x1, z1, r); break;
      case 'K': this.docksBlock(x0, z0, x1, z1, r, bz); break;
      case 'P': this.parkBlock(x0, z0, x1, z1, r); break;
      case 'H': this.hotelBlock(x0, z0, x1, z1, r); break;
      case 'L': this.plazaBlock(x0, z0, x1, z1, r); break;
    }
  }

  // generic building with tiers / parapet / rooftop clutter
  building(x0, z0, x1, z1, h, style, color, r, { floorH = 3.5, bay = 3.2, tiers = 1, crown = false, parapet = true, base = 0.15 } = {}) {
    if (this.isReserved(x0, z0, x1, z1)) return false;
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    const seed = r();
    const fac = [style, floorH, bay, seed];
    const roofCol = '#4b4b50';
    let cx0 = x0, cz0 = z0, cx1 = x1, cz1 = z1, y = base;
    const tierH = h / tiers;
    for (let t = 0; t < tiers; t++) {
      const top = t === tiers - 1 ? base + h : y + tierH * (t === 0 ? 1.15 : 0.95);
      gb.box(cx0, y, cz0, cx1, top, cz1, color, fac, { roofColor: roofCol });
      if (parapet) {
        const p = 0.35;
        gb.box(cx0, top, cz0, cx1, top + 0.9, cz0 + p, color, [-1, 3, 3, 0]);
        gb.box(cx0, top, cz1 - p, cx1, top + 0.9, cz1, color, [-1, 3, 3, 0]);
        gb.box(cx0, top, cz0, cx0 + p, top + 0.9, cz1, color, [-1, 3, 3, 0]);
        gb.box(cx1 - p, top, cz0, cx1, top + 0.9, cz1, color, [-1, 3, 3, 0]);
      }
      y = top;
      const sx = (cx1 - cx0) * (0.1 + r() * 0.1), sz = (cz1 - cz0) * (0.1 + r() * 0.1);
      cx0 += sx; cx1 -= sx; cz0 += sz; cz1 -= sz;
    }
    // rooftop details
    const rx0 = cx0, rx1 = cx1, rz0 = cz0, rz1 = cz1;
    const nAc = 1 + Math.floor(r() * 4);
    for (let i = 0; i < nAc; i++) {
      const ax = rx0 + 1.5 + r() * Math.max(0.1, rx1 - rx0 - 4), az = rz0 + 1.5 + r() * Math.max(0.1, rz1 - rz0 - 4);
      gb.box(ax, y, az, ax + 1.6 + r(), y + 1.2 + r() * 0.6, az + 1.4, '#9aa0a3');
    }
    if (r() < 0.45 && h > 12) { // water tank
      const tx = (rx0 + rx1) / 2 + (r() - 0.5) * (rx1 - rx0) * 0.4, tz = (rz0 + rz1) / 2;
      gb.cylinder(tx, y, tz, 1.5, 3.2, '#7a5c45', 10);
      gb.box(tx - 1.4, y - 0.01, tz - 1.4, tx + 1.4, y + 0.3, tz + 1.4, '#555');
    }
    if (crown) {
      const cxm = (rx0 + rx1) / 2, czm = (rz0 + rz1) / 2;
      const neon = NEONS[Math.floor(r() * NEONS.length)];
      gb.box(rx0 + 1, y, rz0 + 1, rx1 - 1, y + 0.35, rz1 - 1, neon, [NEON, 3, 3, 0], { top: true });
      const sh = 8 + r() * 20;
      gb.cylinder(cxm, y, czm, 0.4, sh, '#c8c8c8', 6);
      this.blinkers.push(new THREE.Vector3(cxm, y + sh + 0.4, czm));
    }
    this.addCollider(x0, 0, z0, x1, base + h + 1, z1);
    return true;
  }

  // storefront row building with awning + neon strip
  shop(x0, z0, x1, z1, h, faceDir, r, color) {
    const ok = this.building(x0, z0, x1, z1, h, 2, color, r, { floorH: 3.4, bay: 3.4 + r() * 0.8 });
    if (!ok) return;
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    const aw = PASTELS[Math.floor(r() * PASTELS.length)];
    const awCol = r() < 0.5 ? aw : ['#c0392b', '#16a085', '#2c3e50', '#d35400', '#8e44ad'][Math.floor(r() * 5)];
    const y = 3.7, depth = 1.8;
    // awning on the facing side
    if (faceDir === 'S') { gb.box(x0 + 0.5, y, z1, x1 - 0.5, y + 0.25, z1 + depth, awCol); }
    if (faceDir === 'N') { gb.box(x0 + 0.5, y, z0 - depth, x1 - 0.5, y + 0.25, z0, awCol); }
    if (faceDir === 'E') { gb.box(x1, y, z0 + 0.5, x1 + depth, y + 0.25, z1 - 0.5, awCol); }
    if (faceDir === 'W') { gb.box(x0 - depth, y, z0 + 0.5, x0, y + 0.25, z1 - 0.5, awCol); }
    // neon strip / sign
    const neon = NEONS[Math.floor(r() * NEONS.length)];
    if (r() < 0.55) {
      const sy = 4.3;
      if (faceDir === 'S') gb.box(x0 + 1.5, sy, z1, x1 - 1.5, sy + 0.14, z1 + 0.12, neon, [NEON, 3, 3, 0]);
      if (faceDir === 'N') gb.box(x0 + 1.5, sy, z0 - 0.12, x1 - 1.5, sy + 0.14, z0, neon, [NEON, 3, 3, 0]);
      if (faceDir === 'E') gb.box(x1, sy, z0 + 1.5, x1 + 0.12, sy + 0.14, z1 - 1.5, neon, [NEON, 3, 3, 0]);
      if (faceDir === 'W') gb.box(x0 - 0.12, sy, z0 + 1.5, x0, sy + 0.14, z1 - 1.5, neon, [NEON, 3, 3, 0]);
    }
    if (r() < 0.35) {
      const name = SHOP_NAMES[Math.floor(r() * SHOP_NAMES.length)];
      this.textSign(name, x0, z0, x1, z1, faceDir, 5.0, neon, Math.min(x1 - x0, z1 - z0, 9));
    }
  }

  textSign(text, x0, z0, x1, z1, face, y, color, maxW = 8, h = 1.3) {
    const tex = makeSignTexture(text, { fg: color });
    const w = Math.min(maxW, h * tex.userData.aspect);
    const hh = w / tex.userData.aspect;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    mat.userData.base = 1;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), mat);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    if (face === 'S') { m.position.set(cx, y, z1 + 0.25); }
    if (face === 'N') { m.position.set(cx, y, z0 - 0.25); m.rotation.y = Math.PI; }
    if (face === 'E') { m.position.set(x1 + 0.25, y, cz); m.rotation.y = Math.PI / 2; }
    if (face === 'W') { m.position.set(x0 - 0.25, y, cz); m.rotation.y = -Math.PI / 2; }
    m.renderOrder = 2;
    this.scene.add(m);
    this.signs.push(mat);
    return m;
  }

  // ------------- district generators
  downtownBlock(x0, z0, x1, z1, r, bx, bz) {
    if (bx === 5 && bz === 4) return this.torreSolara(x0, z0, x1, z1, r);
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, g = 3;
    const lots = [[x0, z0, mx - g, mz - g], [mx + g, z0, x1, mz - g], [x0, mz + g, mx - g, z1], [mx + g, mz + g, x1, z1]];
    if (r() < 0.4) { // one huge lot
      lots.length = 0; lots.push([x0 + 4, z0 + 4, x1 - 4, z1 - 4]);
    }
    for (const [a, b, c, d] of lots) {
      const w = c - a, dd = d - b;
      const inset = 1 + r() * 3;
      const style = r() < 0.6 ? 0 : 1;
      const color = style === 0 ? GLASS_FRAMES[Math.floor(r() * GLASS_FRAMES.length)] : CONCRETE[Math.floor(r() * CONCRETE.length)];
      const h = (lots.length === 1 ? 90 : 45) + r() * (lots.length === 1 ? 80 : 95);
      this.building(a + inset, b + inset, c - inset, d - inset, h, style, color, r, { floorH: 3.6 + r() * 0.6, bay: 2.6 + r() * 1.4, tiers: 1 + Math.floor(r() * 3), crown: r() < 0.6 });
      void w; void dd;
    }
    // plaza planters + benches around
    const gb = this.chunk(mx, mz);
    for (let i = 0; i < 4; i++) {
      const px = x0 + 3 + r() * (x1 - x0 - 6), pz = z0 + 2;
      if (!this.isReserved(px - 2, pz - 2, px + 2, pz + 2, 0)) {
        gb.box(px - 1.2, 0.15, pz - 1.2, px + 1.2, 0.8, pz + 1.2, '#8d8577');
        this.trees.push({ x: px, z: pz, s: 0.7, type: 'round' });
      }
    }
  }

  torreSolara(x0, z0, x1, z1, r) {
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    // podium
    gb.box(x0 + 6, 0.15, z0 + 6, x1 - 6, 14, z1 - 6, '#d9cfbf', [1, 4.6, 4, 0.3], { roofColor: '#5d6b5a' });
    this.addCollider(x0 + 6, 0, z0 + 6, x1 - 6, 14, z1 - 6);
    // tower with setbacks
    const H = [[34, 14, 120], [28, 120, 175], [21, 175, 215], [13, 215, 238]];
    for (const [hw, y0, y1] of H) {
      gb.box(cx - hw / 2, y0, cz - hw / 2, cx + hw / 2, y1, cz + hw / 2, '#1d3a4a', [0, 3.8, 2.4, 0.71], { roofColor: '#333' });
      gb.box(cx - hw / 2 - 0.4, y1 - 0.6, cz - hw / 2 - 0.4, cx + hw / 2 + 0.4, y1, cz + hw / 2 + 0.4, '#ffb347', [NEON, 3, 3, 0]);
    }
    this.addCollider(cx - 17, 0, cz - 17, cx + 17, 240, cz + 17);
    gb.cylinder(cx, 238, cz, 1.2, 30, '#d0d0d0', 8, [-1, 3, 3, 0], true, 0.25);
    this.blinkers.push(new THREE.Vector3(cx, 268.5, cz));
    // sun disc emblem facing south
    const disc = new THREE.CircleGeometry(9, 32);
    const m = new THREE.Matrix4().makeTranslation(cx, 196, cz + 14.05);
    gb.geometry(disc, m, '#ffb84a', [NEON, 3, 3, 0]);
    const m2 = new THREE.Matrix4().makeRotationY(Math.PI).premultiply(new THREE.Matrix4().makeTranslation(cx, 196, cz - 14.05));
    gb.geometry(disc, m2, '#ffb84a', [NEON, 3, 3, 0]);
    this.textSign('TORRE SOLARA', x0 + 6, z0 + 6, x1 - 6, z1 - 6, 'S', 11, '#ffd27a', 40, 4);
    void r;
  }

  commercialBlock(x0, z0, x1, z1, r) {
    const depth = 14 + r() * 6;
    // north & south rows
    const row = (a, b, fixed0, fixed1, face, alongX) => {
      let p = a;
      while (p < b - 6) {
        const w = Math.min(b - p, 9 + r() * 12);
        const h = 7 + r() * (r() < 0.2 ? 30 : 14);
        const color = r() < 0.65 ? PASTELS[Math.floor(r() * PASTELS.length)] : CONCRETE[Math.floor(r() * CONCRETE.length)];
        if (alongX) this.shop(p, fixed0, p + w - 0.3, fixed1, h, face, r, color);
        else this.shop(fixed0, p, fixed1, p + w - 0.3, h, face, r, color);
        p += w;
      }
    };
    row(x0, x1, z0, z0 + depth, 'N', true);
    row(x0, x1, z1 - depth, z1, 'S', true);
    row(z0 + depth + 1, z1 - depth - 1, x0, x0 + depth, 'W', false);
    row(z0 + depth + 1, z1 - depth - 1, x1 - depth, x1, 'E', false);
    // inner parking lot
    const ix0 = x0 + depth + 3, ix1 = x1 - depth - 3, iz0 = z0 + depth + 3, iz1 = z1 - depth - 3;
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    for (let x = ix0 + 2; x < ix1 - 2; x += 3.2) {
      gb.box(x, 0.18, iz0 + 2, x + 0.15, 0.2, iz0 + 7, '#e8e8e8');
      if (r() < 0.45) this.parking.push({ x: x + 1.6, z: iz0 + 4.5, rot: 0 });
    }
    // billboard on some blocks
    if (r() < 0.35) this.billboard((x0 + x1) / 2, z0 + depth / 2, 26 + r() * 12, r() < 0.5 ? 0 : Math.PI, Math.floor(r() * 1000));
  }

  residentialBlock(x0, z0, x1, z1, r) {
    if (r() < 0.25) { // apartment complex
      const color = PASTELS[Math.floor(r() * PASTELS.length)];
      this.building(x0 + 6, z0 + 6, x0 + 34, z1 - 6, 14 + r() * 12, 2, color, r, { floorH: 3.0, bay: 3.2 });
      this.building(x1 - 30, z0 + 8, x1 - 6, z0 + 36, 12 + r() * 10, 2, PASTELS[Math.floor(r() * PASTELS.length)], r, { floorH: 3.0, bay: 3.0 });
      for (let i = 0; i < 8; i++) this.trees.push({ x: x1 - 30 + r() * 24, z: z1 - 30 + r() * 24, s: 0.8 + r() * 0.5, type: 'round' });
      for (let i = 0; i < 4; i++) this.parking.push({ x: x1 - 26 + i * 3.4, z: z0 + 42, rot: 0 });
      return;
    }
    const nx = 3, nz = 3;
    const lw = (x1 - x0) / nx, ld = (z1 - z0) / nz;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      if (i === 1 && j === 1) { // block-centre backyard / pool
        const cx = x0 + lw * 1.5, cz = z0 + ld * 1.5;
        const gb = this.chunk(cx, cz);
        if (r() < 0.5) {
          gb.box(cx - 6, 0.15, cz - 4, cx + 6, 0.3, cz + 4, '#e7e2d6');
          gb.box(cx - 5, 0.3, cz - 3, cx + 5, 0.31, cz + 3, '#38c6e8', [NEON, 3, 3, 0]);
        }
        for (let k = 0; k < 3; k++) this.trees.push({ x: cx + (r() - 0.5) * 20, z: cz + (r() - 0.5) * 20, s: 0.9 + r() * 0.6, type: 'round' });
        continue;
      }
      const lx0 = x0 + i * lw, lz0 = z0 + j * ld;
      const hw = 8 + r() * 4, hd = 7 + r() * 3;
      const cx = lx0 + lw / 2 + (r() - 0.5) * 2, cz = lz0 + ld / 2 + (r() - 0.5) * 2;
      const hx0 = cx - hw / 2, hz0 = cz - hd / 2, hx1 = cx + hw / 2, hz1 = cz + hd / 2;
      if (this.isReserved(hx0, hz0, hx1, hz1)) continue;
      const floors = r() < 0.35 ? 2 : 1;
      const h = floors * 3.0;
      const gb = this.chunk(cx, cz);
      const col = HOUSE[Math.floor(r() * HOUSE.length)];
      gb.box(hx0, 0.15, hz0, hx1, 0.15 + h, hz1, col, [3, 3.0, 3.6, r()], { top: false });
      gb.box(hx0 - 0.3, 0.15 + h, hz0 - 0.3, hx1 + 0.3, 0.35 + h, hz1 + 0.3, '#f5f5f5');
      gb.gable(hx0 - 0.5, hz0 - 0.5, hx1 + 0.5, hz1 + 0.5, 0.35 + h, 2.2 + r(), ROOF[Math.floor(r() * ROOF.length)], hw > hd, col);
      // door toward the nearest street
      const faceS = j === nz - 1, faceN = j === 0;
      if (faceS) gb.box(cx - 0.6, 0.15, hz1, cx + 0.6, 2.3, hz1 + 0.08, '#5b3a29');
      else if (faceN) gb.box(cx - 0.6, 0.15, hz0 - 0.08, cx + 0.6, 2.3, hz0, '#5b3a29');
      this.addCollider(hx0, 0, hz0, hx1, h + 3, hz1);
      // low fence along the street side
      const fenceCol = r() < 0.5 ? '#f0f0f0' : '#7a6a58';
      if (faceS) gb.box(lx0 + 0.5, 0.15, lz0 + ld - 0.6, lx0 + lw - 4, 1.1, lz0 + ld - 0.45, fenceCol);
      if (faceN) gb.box(lx0 + 0.5, 0.15, lz0 + 0.45, lx0 + lw - 4, 1.1, lz0 + 0.6, fenceCol);
      if (r() < 0.8) this.trees.push({ x: lx0 + 2 + r() * (lw - 4), z: lz0 + (faceS ? 2.5 : ld - 2.5), s: 0.8 + r() * 0.6, type: r() < 0.2 ? 'palm' : 'round' });
      if (faceS && r() < 0.5) this.parking.push({ x: lx0 + lw - 2.5, z: hz1 + 4.5, rot: 0 });
      if (faceN && r() < 0.5) this.parking.push({ x: lx0 + lw - 2.5, z: hz0 - 4.5, rot: Math.PI });
    }
  }

  industrialBlock(x0, z0, x1, z1, r) {
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    const split = r() < 0.5;
    const lots = split ? [[x0 + 3, z0 + 4, x1 - 3, (z0 + z1) / 2 - 4], [x0 + 3, (z0 + z1) / 2 + 4, x1 - 3, z1 - 4]] : [[x0 + 6, z0 + 8, x1 - 6, z1 - 20]];
    for (const [a, b, c, d] of lots) {
      if (this.isReserved(a, b, c, d)) continue;
      const col = ['#8d99ae', '#a68a64', '#6c757d', '#b08968', '#7f8c8d', '#9c6644'][Math.floor(r() * 6)];
      const h = 9 + r() * 6;
      gb.box(a, 0.15, b, c, h, d, col, [4, 4.5, 6, r()], { top: false });
      const alongX = c - a > d - b;
      gb.gable(a - 0.4, b - 0.4, c + 0.4, d + 0.4, h, 2.5, '#5c6770', alongX, col);
      // roll-up doors
      for (let x = a + 4; x < c - 6; x += 9) gb.box(x, 0.15, d, x + 5, 5.2, d + 0.12, '#c9a227');
      this.addCollider(a, 0, b, c, h + 2.5, d);
      // chimney
      if (r() < 0.6) {
        gb.cylinder(a + 3, h, b + 3, 1, 12, '#8b3a3a', 10);
        this.smokeStacks = this.smokeStacks || [];
        this.smokeStacks.push(new THREE.Vector3(a + 3, h + 12.5, b + 3));
      }
    }
    // tanks + pallets in the yard
    if (!split) {
      for (let i = 0; i < 3; i++) {
        const tx = x0 + 10 + i * 9, tz = z1 - 10;
        if (this.isReserved(tx - 4, tz - 4, tx + 4, tz + 4)) continue;
        gb.cylinder(tx, 0.15, tz, 3.5, 8, '#d9d9d9', 14);
        this.addCollider(tx - 3.5, 0, tz - 3.5, tx + 3.5, 8, tz + 3.5, 'prop');
      }
      for (let i = 0; i < 3; i++) this.parking.push({ x: x1 - 20 + i * 4, z: z1 - 10, rot: 0 });
    }
    // chain fence
    gb.box(x0, 0.15, z0, x1, 2.0, z0 + 0.1, '#7d8a8f');
  }

  docksBlock(x0, z0, x1, z1, r, bz) {
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    // container stacks + one warehouse
    if (r() < 0.5 || bz < 8) {
      const a = x0 + 5, b = z0 + 5, c = x1 - 5, d = z0 + 35;
      if (!this.isReserved(a, b, c, d)) {
        const col = ['#5c677d', '#7d8597', '#8b5e34'][Math.floor(r() * 3)];
        gb.box(a, 0.15, b, c, 12, d, col, [4, 4.5, 6, r()], { top: false });
        gb.gable(a - 0.4, b - 0.4, c + 0.4, d + 0.4, 12, 2.5, '#4a5560', true, col);
        for (let x = a + 4; x < c - 6; x += 10) gb.box(x, 0.15, d, x + 6, 6, d + 0.12, '#b5651d');
        this.addCollider(a, 0, b, c, 14.5, d);
      }
    }
    this.containerYard(x0 + 5, z0 + 45, x1 - 5, z1 - 5, r);
  }

  containerYard(x0, z0, x1, z1, r) {
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    const cols = ['#c0392b', '#2471a3', '#1e8449', '#d68910', '#7d3c98', '#5d6d7e', '#a04000', '#117a65'];
    for (let x = x0; x < x1 - 12; x += 14) {
      for (let z = z0; z < z1 - 3; z += 7.5) {
        if (r() < 0.3) continue;
        if (this.isReserved(x, z, x + 12.2, z + 2.6)) continue;
        const stack = 1 + Math.floor(r() * 3);
        for (let s = 0; s < stack; s++) {
          const y = 0.15 + s * 2.6;
          gb.box(x, y, z, x + 12.2, y + 2.55, z + 2.45, cols[Math.floor(r() * cols.length)], [4, 2.6, 0.6, r()]);
        }
        this.addCollider(x, 0, z, x + 12.2, 0.15 + stack * 2.6, z + 2.45, 'prop');
      }
    }
  }

  parkBlock(x0, z0, x1, z1, r) {
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    // cross paths
    gb.box(cx - 2, 0.16, z0, cx + 2, 0.19, z1, '#d8c8a8');
    gb.box(x0, 0.16, cz - 2, x1, 0.19, cz + 2, '#d8c8a8');
    // pond
    if (!this.isReserved(cx + 8, cz + 8, cx + 30, cz + 30)) {
      const pond = new THREE.CircleGeometry(10, 28).rotateX(-Math.PI / 2);
      gb.geometry(pond, new THREE.Matrix4().makeTranslation(cx + 19, 0.2, cz + 19), '#2a7f9e');
      gb.cylinder(cx + 19, 0.15, cz + 19, 10.6, 0.25, '#9e9e9e', 28, [-1, 3, 3, 0], false);
    }
    // gazebo
    gb.cylinder(cx - 18, 0.15, cz - 18, 5, 0.4, '#e8e2d0', 8);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; gb.cylinder(cx - 18 + Math.cos(a) * 4.4, 0.5, cz - 18 + Math.sin(a) * 4.4, 0.18, 3, '#f5f5f5', 6, undefined, false); }
    gb.cylinder(cx - 18, 3.5, cz - 18, 5.4, 2.2, '#9b4d3a', 8, [-1, 3, 3, 0], true, 0.3);
    this.addCollider(cx - 22, 0, cz - 22, cx - 14, 5, cz - 14, 'prop');
    // benches
    for (let i = 0; i < 6; i++) {
      const bx = cx + (i < 3 ? -3.8 : 3.8), bz = z0 + 10 + (i % 3) * 25;
      this.bench(gb, bx, bz, i < 3 ? Math.PI / 2 : -Math.PI / 2);
    }
    for (let i = 0; i < 26; i++) {
      const tx = x0 + 3 + r() * (x1 - x0 - 6), tz = z0 + 3 + r() * (z1 - z0 - 6);
      if (Math.abs(tx - cx) < 4 || Math.abs(tz - cz) < 4) continue;
      if (Math.hypot(tx - cx - 19, tz - cz - 19) < 12) continue;
      if (Math.hypot(tx - cx + 18, tz - cz + 18) < 7) continue;
      this.trees.push({ x: tx, z: tz, s: 0.9 + r() * 0.8, type: r() < 0.3 ? 'palm' : r() < 0.5 ? 'pine' : 'round' });
    }
  }

  hotelBlock(x0, z0, x1, z1, r) {
    // tall art-deco hotels facing the sea (south)
    let p = x0;
    while (p < x1 - 10) {
      const w = Math.min(x1 - p, 18 + r() * 14);
      const d = 18 + r() * 10;
      const h = 14 + r() * 26;
      const col = PASTELS[Math.floor(r() * PASTELS.length)];
      const a = p + 1, c = p + w - 1, b = z1 - d, e = z1 - 1;
      if (this.building(a, b, c, e, h, 5, col, r, { floorH: 3.2, bay: 3.0, tiers: r() < 0.5 ? 2 : 1, parapet: true })) {
        const gb = this.chunk((a + c) / 2, (b + e) / 2);
        // vertical deco fins + neon trims
        const neon = NEONS[Math.floor(r() * NEONS.length)];
        gb.box((a + c) / 2 - 0.6, 0.15, e, (a + c) / 2 + 0.6, h + 2.5, e + 0.6, col);
        gb.box((a + c) / 2 - 0.15, 4, e + 0.6, (a + c) / 2 + 0.15, h + 2, e + 0.72, neon, [NEON, 3, 3, 0]);
        gb.box(a, 3.6, e, c, 3.75, e + 0.12, neon, [NEON, 3, 3, 0]);
        if (r() < 0.6) {
          const names = ['HOTEL FLAMINGO', 'PALACE MAR', 'HOTEL CORAL', 'BRISA INN', 'SOLAR DA ORLA', 'HOTEL ATLÂNTIDA', 'POUSADA LUA'];
          this.textSign(names[Math.floor(r() * names.length)], a, b, c, e, 'S', Math.min(h - 1.5, 12 + r() * 6), neon, (c - a) * 0.8, 2.2);
        }
        for (let k = 0; k < 2; k++) this.trees.push({ x: a + 3 + k * (c - a - 6), z: e + 4, s: 1 + r() * 0.3, type: 'palm' });
      }
      p += w;
    }
    // back row: smaller shops
    let q = x0;
    while (q < x1 - 8) {
      const w = 10 + r() * 10;
      this.shop(q, z0, Math.min(x1, q + w - 0.4), z0 + 14, 7 + r() * 8, 'N', r, PASTELS[Math.floor(r() * PASTELS.length)]);
      q += w;
    }
  }

  plazaBlock(x0, z0, x1, z1, r) {
    const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    // fountain
    gb.cylinder(cx, 0.15, cz, 9, 0.8, '#d6cfc2', 32);
    gb.cylinder(cx, 0.95, cz, 8.3, 0.02, '#3fa7c9', 32, [NEON, 3, 3, 0]);
    gb.cylinder(cx, 0.15, cz, 2, 3, '#cfc6b8', 16);
    this.addCollider(cx - 8.5, 0, cz - 8.5, cx + 8.5, 1, cz + 8.5, 'prop');
    // sun sculpture: ring + sphere raised on a column
    gb.cylinder(cx, 3, cz, 0.6, 6, '#b8860b', 10);
    const sun = new THREE.IcosahedronGeometry(2.6, 2);
    gb.geometry(sun, new THREE.Matrix4().makeTranslation(cx, 11, cz), '#ffb000', [NEON, 3, 3, 0]);
    const ring = new THREE.TorusGeometry(4.6, 0.35, 8, 40);
    gb.geometry(ring, new THREE.Matrix4().makeTranslation(cx, 11, cz), '#d4a017');
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      const ray = new THREE.ConeGeometry(0.45, 2.2, 6);
      const mm = new THREE.Matrix4().makeRotationZ(-a + Math.PI / 2);
      mm.setPosition(cx + Math.cos(a) * 6.2, 11 + Math.sin(a) * 6.2, cz);
      gb.geometry(ray, mm, '#e6a400');
    }
    // trees and benches in a ring
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      this.trees.push({ x: cx + Math.cos(a) * 26, z: cz + Math.sin(a) * 26, s: 1.1, type: i % 2 ? 'palm' : 'round' });
      this.bench(gb, cx + Math.cos(a + 0.26) * 20, cz + Math.sin(a + 0.26) * 20, -a + Math.PI / 2);
    }
    this.textSign('PRAÇA DO SOL', x0, z0, x1, z1, 'S', 0.9, '#ffd27a', 9, 0.9);
    void r;
  }

  bench(gb, x, z, rot) {
    const m = new THREE.Matrix4().makeRotationY(rot); m.setPosition(x, 0.15, z);
    const seat = new THREE.BoxGeometry(2, 0.1, 0.55).translate(0, 0.45, 0);
    const back = new THREE.BoxGeometry(2, 0.5, 0.08).translate(0, 0.75, -0.25);
    const leg1 = new THREE.BoxGeometry(0.08, 0.45, 0.5).translate(-0.85, 0.22, 0);
    const leg2 = new THREE.BoxGeometry(0.08, 0.45, 0.5).translate(0.85, 0.22, 0);
    gb.geometry(seat, m, '#8b5a2b'); gb.geometry(back, m, '#8b5a2b');
    gb.geometry(leg1, m, '#333'); gb.geometry(leg2, m, '#333');
    this.addCollider(x - 1, 0, z - 1, x + 1, 1, z + 1, 'prop');
  }

  billboard(x, z, y, rot, seed) {
    const gb = this.chunk(x, z);
    gb.cylinder(x - 4, 0, z, 0.35, y, '#666', 8);
    gb.cylinder(x + 4, 0, z, 0.35, y, '#666', 8);
    gb.box(x - 7.2, y - 0.2, z - 0.4, x + 7.2, y + 7.4, z + 0.4, '#2b2b2b');
    const mat = new THREE.MeshStandardMaterial({ map: makeBillboardTexture(seed), roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0.0 });
    mat.emissiveMap = mat.map;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), mat);
    m.position.set(x, y + 3.6, z + (rot === 0 ? 0.42 : -0.42));
    m.rotation.y = rot;
    this.scene.add(m);
    const m2 = m.clone(); m2.rotation.y = rot + Math.PI; m2.position.z = z + (rot === 0 ? -0.42 : 0.42);
    this.scene.add(m2);
    this.billboards = this.billboards || [];
    this.billboards.push(mat);
  }

  // ------------------------------------------------------------------ street furniture
  buildStreetFurniture() {
    const r = rng(99);
    // lamps along every block perimeter
    for (let bz = 0; bz < N; bz++) for (let bx = 0; bx < N; bx++) {
      const x0 = ORIGIN + bx * P + HALF_ROAD + 0.7, x1 = ORIGIN + (bx + 1) * P - HALF_ROAD - 0.7;
      const z0 = ORIGIN + bz * P + HALF_ROAD + 0.7, z1 = ORIGIN + (bz + 1) * P - HALF_ROAD - 0.7;
      for (let t = 14; t < P - 2 * HALF_ROAD - 10; t += 28) {
        this.lamp(x0 + t, z0, Math.PI); this.lamp(x0 + t + 14, z1, 0);
        this.lamp(x0, z0 + t + 14, -Math.PI / 2); this.lamp(x1, z0 + t, Math.PI / 2);
      }
      const d = L.districtAt(bx, bz);
      // sidewalk trees in residential / commercial
      if (d === 'R' || d === 'C' || d === 'H') {
        for (let t = 24; t < 80; t += 28) {
          const tp = d === 'H' ? 'palm' : 'round';
          this.trees.push({ x: x0 + t, z: z0 + 1.6, s: 0.7, type: tp });
          this.trees.push({ x: x0 + t - 10, z: z1 - 1.6, s: 0.7, type: tp });
        }
      }
      // hydrants, bins, bus stops
      const gb = this.chunk((x0 + x1) / 2, (z0 + z1) / 2);
      gb.cylinder(x0 + 8, 0.15, z0 + 0.4, 0.18, 0.75, '#d62828', 8);
      gb.cylinder(x1 - 6, 0.15, z1 - 0.4, 0.3, 0.95, '#2a9d8f', 8);
      if (r() < 0.25 && d !== 'P') {
        const sx = (x0 + x1) / 2;
        gb.box(sx - 2.5, 0.15, z1 - 1.8, sx + 2.5, 2.6, z1 - 1.7, '#9db4c0');
        gb.box(sx - 2.6, 2.6, z1 - 2.2, sx + 2.6, 2.75, z1 + 0.2, '#264653');
        gb.box(sx - 2, 0.15, z1 - 1.6, sx + 2, 0.6, z1 - 1.1, '#555');
        gb.box(sx + 2.0, 0.8, z1 - 1.69, sx + 2.4, 2.4, z1 - 1.62, '#ffd166', [NEON, 3, 3, 0]);
        this.addCollider(sx - 2.6, 0, z1 - 2.2, sx + 2.6, 2.8, z1 - 1.0, 'prop');
      }
    }
    // traffic lights at every interior intersection corner
    this.trafficLightPoles = [];
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
      const cx = L.roadCoord(i), cz = L.roadCoord(j);
      const o = HALF_ROAD + 0.6;
      const corners = [[cx + o, cz + o, 'NS'], [cx - o, cz - o, 'NS'], [cx - o, cz + o, 'EW'], [cx + o, cz - o, 'EW']];
      for (const [x, z, axis] of corners) {
        if (Math.abs(x) > L.CITY_MAX + 5 || Math.abs(z) > L.CITY_MAX + 5) continue;
        const gb = this.chunk(x, z);
        gb.cylinder(x, 0, z, 0.12, 4.2, '#2d3436', 6);
        gb.box(x - 0.25, 3.2, z - 0.25, x + 0.25, 4.4, z + 0.25, '#1e272e');
        this.trafficLightPoles.push({ x, z, axis, i, j });
        this.addCollider(x - 0.2, 0, z - 0.2, x + 0.2, 4.5, z + 0.2, 'prop');
      }
    }
  }

  lamp(x, z, rot) {
    const gb = this.chunk(x, z);
    gb.cylinder(x, 0.15, z, 0.11, 7.2, '#3d4448', 6, [-1, 3, 3, 0], false, 0.08);
    // arm toward the street
    const dx = Math.sin(rot) * 1.2, dz = Math.cos(rot) * 1.2;
    const ax = x + dx, az = z + dz;
    gb.box(Math.min(x, x + dx) - 0.06, 7.15, Math.min(z, z + dz) - 0.06, Math.max(x, x + dx) + 0.06, 7.3, Math.max(z, z + dz) + 0.06, '#3d4448');
    gb.box(ax - 0.35, 6.95, az - 0.22, ax + 0.35, 7.2, az + 0.22, '#2d3436');
    gb.box(ax - 0.28, 6.9, az - 0.16, ax + 0.28, 6.95, az + 0.16, '#ffe6a8', [NEON, 3, 3, 0]);
    this.lamps.push({ x: ax, z: az });
    this.addCollider(x - 0.15, 0, z - 0.15, x + 0.15, 7.3, z + 0.15, 'prop');
  }

  buildLampPools() {
    const geo = new THREE.PlaneGeometry(9, 9).rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ map: this.T.glow, color: 0xffc97a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const im = new THREE.InstancedMesh(geo, mat, this.lamps.length);
    const m = new THREE.Matrix4();
    this.lamps.forEach((l, i) => { m.makeTranslation(l.x, 0.2, l.z); im.setMatrixAt(i, m); });
    im.renderOrder = 1;
    this.scene.add(im);
    this.lampPoolMat = mat;
  }

  // ------------------------------------------------------------------ coast
  buildCoast() {
    const T = this.T;
    // sand beach: south and east, sloped
    const sandMat = createGroundMaterial(T.sand, { normalMap: T.sandN, roughness: 1, wetFactor: 0.3 });
    const seg = 2;
    const geo = new THREE.PlaneGeometry(1600, 1600, 220, 220).rotateX(-Math.PI / 2);
    const p = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const inCity = x > L.CITY_MIN - HALF_ROAD - 1 && x < L.CITY_MAX + HALF_ROAD + 1 && z > L.CITY_MIN - HALF_ROAD - 1 && z < L.CITY_MAX + HALF_ROAD + 1;
      p.setY(i, inCity ? -0.6 : terrainHeight(x, z) - 0.03);
      uv.setXY(i, x / 6, z / 6);
    }
    geo.computeVertexNormals();
    // vertex colours: sand near coast, grass on hills
    const col = [];
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = p.getY(i);
      const coastal = (z > L.CITY_MAX + 8 || x > L.CITY_MAX + 8);
      if (coastal) c.set(y < L.WATER_Y + 0.2 ? '#b89c6a' : '#fff');
      else c.set(y > 25 ? '#6d8a4e' : '#7ea35a');
      col.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    sandMat.vertexColors = true;
    const ground = new THREE.Mesh(geo, sandMat);
    ground.receiveShadow = true; ground.matrixAutoUpdate = false;
    this.scene.add(ground);
    void seg;
    // hills grass overlay uses separate material (grass tex) — handled via vertex colour tint on sand map;
    // build a grass-textured copy for the hill region only
    // quay wall at the docks
    const gb = this.chunk(-350, 530);
    gb.box(L.CITY_MIN - 60, -6, L.CITY_MAX + HALF_ROAD, L.QUAY_X1, 0.15, L.QUAY_Z, '#8a8780', [-1, 3, 3, 0]);
    for (let x = L.CITY_MIN - 50; x < L.QUAY_X1; x += 12) gb.box(x, 0.15, L.QUAY_Z - 0.8, x + 0.8, 0.8, L.QUAY_Z - 0.1, '#f1c40f');
    // gantry cranes
    for (let k = 0; k < 3; k++) this.crane(-470 + k * 95, L.QUAY_Z - 8, k);
    // container yard on the quay
    this.containerYard(-540, 512, -250, 526, rng(7));
    // the pier
    const pr = L.PIER;
    const pg = this.chunk(pr.x, 600);
    const woodMat = createGroundMaterial(T.wood, { roughness: 0.8 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(pr.w, 0.4, pr.z1 - pr.z0), woodMat);
    deck.position.set(pr.x, pr.h - 0.2, (pr.z0 + pr.z1) / 2);
    deck.geometry.attributes.uv.array.forEach((v, i, a) => { a[i] = v * (i % 2 ? 1 : 10); });
    deck.receiveShadow = true; deck.castShadow = true;
    this.scene.add(deck);
    // ramp up onto the pier
    for (let z = pr.z0 + 10; z < pr.z1; z += 6) {
      pg.cylinder(pr.x - pr.w / 2 + 0.4, -6, z, 0.3, pr.h + 5.6, '#5a4632', 6, undefined, false);
      pg.cylinder(pr.x + pr.w / 2 - 0.4, -6, z, 0.3, pr.h + 5.6, '#5a4632', 6, undefined, false);
    }
    // railings
    pg.box(pr.x - pr.w / 2, pr.h, pr.z0 + 12, pr.x - pr.w / 2 + 0.12, pr.h + 1.0, pr.z1, '#e8e8e8');
    pg.box(pr.x + pr.w / 2 - 0.12, pr.h, pr.z0 + 12, pr.x + pr.w / 2, pr.h + 1.0, pr.z1, '#e8e8e8');
    this.addCollider(pr.x - pr.w / 2 - 0.2, pr.h, pr.z0 + 12, pr.x - pr.w / 2 + 0.12, pr.h + 1.1, pr.z1, 'prop');
    this.addCollider(pr.x + pr.w / 2 - 0.12, pr.h, pr.z0 + 12, pr.x + pr.w / 2 + 0.2, pr.h + 1.1, pr.z1, 'prop');
    for (let z = pr.z0 + 14; z < pr.z1; z += 12) {
      pg.cylinder(pr.x - pr.w / 2 + 0.3, pr.h, z, 0.08, 3.4, '#333', 6);
      pg.box(pr.x - pr.w / 2 + 0.1, pr.h + 3.3, z - 0.15, pr.x - pr.w / 2 + 0.6, pr.h + 3.45, z + 0.15, '#ff7ad9', [NEON, 3, 3, 0]);
    }
    // lifeguard towers + kiosks along the beach
    const r = rng(55);
    for (let x = -150; x < 480; x += 85) {
      const z = 540;
      const g2 = this.chunk(x, z);
      for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g2.cylinder(x + ox * 1.1, terrainHeight(x, z), z + oz * 1.1, 0.1, 2.6, '#fff', 5, undefined, false);
      g2.box(x - 1.5, 2.4, z - 1.5, x + 1.5, 4.2, z + 1.5, r() < 0.5 ? '#ff6b35' : '#f7c59f');
      g2.gable(x - 1.8, z - 1.8, x + 1.8, z + 1.8, 4.2, 1, '#e63946', true);
      this.addCollider(x - 1.4, -1, z - 1.4, x + 1.4, 4.5, z + 1.4, 'prop');
      // beach umbrellas
      for (let k = 0; k < 4; k++) {
        const ux = x + 15 + r() * 40, uz = 520 + r() * 22;
        const uy = terrainHeight(ux, uz);
        g2.cylinder(ux, uy, uz, 0.05, 2.3, '#eee', 4, undefined, false);
        const cone = new THREE.ConeGeometry(1.6, 0.6, 10, 1, true);
        g2.geometry(cone, new THREE.Matrix4().makeTranslation(ux, uy + 2.45, uz), PASTELS[Math.floor(r() * PASTELS.length)]);
      }
    }
    for (let x = -100; x < 480; x += 60) this.trees.push({ x: x + 10, z: 520, s: 1.1, type: 'palm' });
    for (let z = -480; z < 480; z += 55) this.trees.push({ x: 522, z, s: 1.1, type: 'palm' });
  }

  crane(x, z, k) {
    const gb = this.chunk(x, z);
    const col = k % 2 ? '#e67e22' : '#c0392b';
    for (const ox of [-6, 6]) for (const oz of [-5, 5]) gb.box(x + ox - 0.5, 0.15, z + oz - 0.5, x + ox + 0.5, 32, z + oz + 0.5, col);
    gb.box(x - 7, 30, z - 6, x + 7, 32.5, z + 6, col);
    gb.box(x - 1, 31, z - 40, x + 1, 33.5, z + 28, col); // boom over the water
    gb.box(x - 2, 32.5, z - 3, x + 2, 36, z + 3, '#ecf0f1');
    gb.box(x - 0.05, 18, z + 20, x + 0.05, 31, z + 20.1, '#222');
    gb.box(x - 1.5, 16.5, z + 18.5, x + 1.5, 18, z + 21.5, '#f1c40f');
    for (const ox of [-6, 6]) this.addCollider(x + ox - 0.6, 0, z - 5.6, x + ox + 0.6, 32, z + 5.6, 'prop');
    this.blinkers.push(new THREE.Vector3(x, 36.5, z));
  }

  buildHills() {
    // radio tower on the NW hills + scattered pines
    const tx = -660, tz = -640, ty = terrainHeight(tx, tz);
    const gb = this.chunk(tx, tz);
    for (let i = 0; i < 4; i++) {
      const y0 = ty + i * 18, rr = 4 - i * 0.9;
      gb.cylinder(tx, y0, tz, rr, 18, '#d35400', 4, [-1, 3, 3, 0], false, rr - 0.9);
    }
    this.blinkers.push(new THREE.Vector3(tx, ty + 73, tz));
    const r = rng(31);
    for (let i = 0; i < 520; i++) {
      const a = r() * Math.PI * 2;
      let x = (r() - 0.5) * 1500, z = (r() - 0.5) * 1500;
      if (!(x < L.CITY_MIN - 20 || z < L.CITY_MIN - 20)) continue;
      if (z > L.CITY_MAX + 5) continue;
      if (this.isReserved(x - 2, z - 2, x + 2, z + 2)) continue;
      this.trees.push({ x, z, s: 1 + r() * 1.2, type: r() < 0.6 ? 'pine' : 'round', y: terrainHeight(x, z) });
      void a;
    }
    // lighthouse at the south-east point
    const lx = 640, lz = 640, ly = Math.max(terrainHeight(lx, lz), 0);
    const lg = this.chunk(lx, lz);
    lg.cylinder(lx, -3, lz, 9, 3.6, '#7f8c8d', 16);
    for (let i = 0; i < 6; i++) lg.cylinder(lx, ly + 0.6 + i * 4.5, lz, 3.4 - i * 0.25, 4.5, i % 2 ? '#c0392b' : '#f5f5f5', 14, [-1, 3, 3, 0], false, 3.4 - (i + 1) * 0.25);
    lg.cylinder(lx, ly + 27.6, lz, 2.2, 3, '#ffeaa7', 12, [NEON, 3, 3, 0]);
    lg.cylinder(lx, ly + 30.6, lz, 2.6, 1.6, '#2d3436', 12, [-1, 3, 3, 0], true, 0.4);
    this.addCollider(lx - 3.5, -5, lz - 3.5, lx + 3.5, ly + 32, lz + 3.5);
    // rotating beam
    const beamGeo = new THREE.ConeGeometry(6, 90, 24, 1, true).translate(0, -45, 0).rotateZ(Math.PI / 2);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfff1b8, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(lx, ly + 29, lz);
    this.scene.add(beam);
    this.lighthouseBeam = beam;
  }

  // ------------------------------------------------------------------ landmarks
  buildLandmarks() {
    // Ferris wheel "Roda Solar" at the end of the pier
    const pr = L.PIER;
    const wx = pr.x, wz = pr.z1 - 16, R = 22;
    const g = new THREE.Group();
    g.position.set(wx, pr.h + R + 4, wz);
    const mat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.4, metalness: 0.6 });
    const neonMat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xff4fd8, emissiveIntensity: 2 });
    const neonMat2 = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0x2ee6ff, emissiveIntensity: 2 });
    const wheel = new THREE.Group();
    for (const zz of [-1.4, 1.4]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.35, 8, 64), mat); rim.position.z = zz; wheel.add(rim);
      const neon = new THREE.Mesh(new THREE.TorusGeometry(R + 0.4, 0.12, 6, 96), zz > 0 ? neonMat : neonMat2); neon.position.z = zz; wheel.add(neon);
    }
    const spokes = 16;
    const cabins = [];
    const cabinCols = [0xff6b6b, 0xfeca57, 0x48dbfb, 0x1dd1a1, 0xff9ff3, 0x5f27cd];
    for (let i = 0; i < spokes; i++) {
      const a = i / spokes * Math.PI * 2;
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.25, R, 0.25), mat);
      sp.position.set(Math.cos(a) * R / 2, Math.sin(a) * R / 2, 0); sp.rotation.z = a - Math.PI / 2;
      wheel.add(sp);
      const cab = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 2, 8), new THREE.MeshStandardMaterial({ color: cabinCols[i % cabinCols.length], roughness: 0.5 }));
      cab.position.set(Math.cos(a) * R, Math.sin(a) * R - 1.5, 0);
      cab.castShadow = true;
      wheel.add(cab); cabins.push(cab);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 3.6, 16).rotateX(Math.PI / 2), mat);
    wheel.add(hub);
    g.add(wheel);
    // legs
    for (const zz of [-3.5, 3.5]) for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.6, R + 6, 0.6), mat);
      leg.position.set(s * 7, -(R + 4) / 2, zz); leg.rotation.z = s * 0.3;
      g.add(leg);
    }
    g.rotation.y = Math.PI / 2;
    this.scene.add(g);
    this.addCollider(wx - 4.5, pr.h, wz - 9, wx + 4.5, pr.h + 50, wz + 9);
    this.dynamic.push((dt) => {
      wheel.rotation.z += dt * 0.05;
      for (const c of cabins) c.rotation.z = -wheel.rotation.z;
      const k = 0.6 + U.uNight.value * 2.4;
      neonMat.emissiveIntensity = k; neonMat2.emissiveIntensity = k;
    });
    this.textSign('RODA SOLAR', wx - 5, pr.z0, wx + 5, pr.z0 + 10, 'S', 6.5, '#ff7ad9', 10, 1.6);
    // arch at the start of the pier
    const ag = this.chunk(wx, pr.z0);
    ag.box(wx - 5.5, 0.15, pr.z0 + 9, wx - 4.6, 8, pr.z0 + 10, '#f8f1e5');
    ag.box(wx + 4.6, 0.15, pr.z0 + 9, wx + 5.5, 8, pr.z0 + 10, '#f8f1e5');
    ag.box(wx - 5.5, 7.4, pr.z0 + 9, wx + 5.5, 8.4, pr.z0 + 10, '#f8f1e5');
  }

  // ------------------------------------------------------------------ trees (instanced)
  buildTrees() {
    const T = this.T;
    const groups = { round: [], palm: [], pine: [] };
    for (const t of this.trees) {
      if (this.insideCollider(t.x, t.z)) continue;
      groups[t.type].push(t);
    }
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4f3a, roughness: 0.95 });
    const leafMat = createFoliageMaterial(null, 0xffffff);
    leafMat.vertexColors = true;
    const mk = (geo, mat, list, fn) => {
      if (!list.length) return null;
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
      list.forEach((t, i) => {
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (t.x * 13.1 + t.z * 7.7) % 6.28);
        s.setScalar(t.s); p.set(t.x, t.y ?? (L.onRoad(t.x, t.z) ? 0 : groundH(t.x, t.z)), t.z);
        m.compose(p, q, s); im.setMatrixAt(i, m);
        if (fn) fn(im, i, t);
      });
      im.castShadow = true; im.receiveShadow = true;
      this.scene.add(im);
      return im;
    };
    // round tree
    const trunk = new THREE.CylinderGeometry(0.18, 0.3, 3.2, 6).translate(0, 1.6, 0);
    const canopy = blobGeo(2.4, 1, 0x4f8a3a, 0x7cb342).translate(0, 4.4, 0);
    mk(trunk, trunkMat, groups.round);
    const cm = mk(canopy, leafMat, groups.round);
    if (cm) { const c = new THREE.Color(); groups.round.forEach((t, i) => { c.setHSL(0.22 + ((t.x * 7) % 1) * 0.08, 0.45, 0.42 + ((t.z * 3) % 1) * 0.12); cm.setColorAt(i, c); }); }
    // pine
    const pineTr = new THREE.CylinderGeometry(0.15, 0.25, 2.5, 6).translate(0, 1.25, 0);
    const pine = mergeGeos([
      coneCol(2.6, 4, 0x2e5e3a).translate(0, 4, 0), coneCol(2.0, 3.4, 0x356b41).translate(0, 5.8, 0), coneCol(1.3, 2.8, 0x3d7a4a).translate(0, 7.4, 0)]);
    mk(pineTr, trunkMat, groups.pine);
    mk(pine, leafMat, groups.pine);
    // palm: curved trunk + fronds
    const palmTrunk = palmTrunkGeo();
    const fronds = palmFrondGeo();
    const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x8d6e53, roughness: 0.9 });
    mk(palmTrunk, palmTrunkMat, groups.palm);
    const fm = createFoliageMaterial(null, 0xffffff); fm.vertexColors = true; fm.side = THREE.DoubleSide;
    mk(fronds, fm, groups.palm);
    // tree trunks collide
    for (const t of [...groups.round, ...groups.palm, ...groups.pine]) {
      const r = 0.35 * t.s;
      this.addCollider(t.x - r, (t.y ?? 0) - 1, t.z - r, t.x + r, (t.y ?? 0) + 6, t.z + r, 'tree');
    }
  }
  insideCollider(x, z) {
    for (const c of this.colliders) if (x > c.minX - 0.5 && x < c.maxX + 0.5 && z > c.minZ - 0.5 && z < c.maxZ + 0.5 && c.type !== 'tree') return true;
    return false;
  }

  buildRamps() {
    for (const rp of L.RAMPS) {
      const gb = this.chunk(rp.x, rp.z);
      const y0 = groundH(rp.x - Math.sin(rp.rot) * rp.len / 2, rp.z - Math.cos(rp.rot) * rp.len / 2);
      // wedge in local frame: rises along +z local
      const w = rp.w / 2, l = rp.len / 2, h = rp.h;
      const geo = new THREE.BufferGeometry();
      const v = [
        -w, 0, -l, w, 0, -l, w, h, l, -w, 0, -l, w, h, l, -w, h, l, // slope
        -w, 0, l, w, 0, l, w, h, l, -w, 0, l, w, h, l, -w, h, l,  // back (fixed below)
      ];
      void v;
      const shape = new THREE.Shape();
      shape.moveTo(-l, 0); shape.lineTo(l, 0); shape.lineTo(l, h); shape.lineTo(-l, 0);
      const ex = new THREE.ExtrudeGeometry(shape, { depth: rp.w, bevelEnabled: false });
      ex.translate(0, 0, -w); ex.rotateY(-Math.PI / 2);
      const m = new THREE.Matrix4().makeRotationY(rp.rot); m.setPosition(rp.x, y0, rp.z);
      gb.geometry(ex, m, '#e0a526');
      // chevrons
      const stripe = new THREE.BoxGeometry(rp.w * 0.9, 0.05, 0.35);
      for (let k = 0; k < 3; k++) {
        const t = -l + (k + 1) * rp.len / 4;
        const sm = new THREE.Matrix4().makeRotationX(-Math.atan2(h, rp.len));
        sm.setPosition(0, (t + l) / rp.len * h + 0.04, t);
        sm.premultiply(m);
        gb.geometry(stripe, sm, '#222');
      }
      geo.dispose();
    }
  }

  update(dt, night) {
    for (const f of this.dynamic) f(dt);
    const k = 0.75 + night * 2.2;
    for (const m of this.signs) m.color.setScalar(k);
    if (this.billboards) for (const m of this.billboards) m.emissiveIntensity = night * 0.9;
    if (this.lampPoolMat) this.lampPoolMat.opacity = night * 0.55;
    if (this.lighthouseBeam) {
      this.lighthouseBeam.rotation.y += dt * 0.9;
      this.lighthouseBeam.material.opacity = night * 0.18;
    }
  }
}

// ---------------------------------------------------------------- helpers
export function terrainHeight(x, z) {
  // coast
  const dS = z - (L.CITY_MAX + HALF_ROAD + 8), dE = x - (L.CITY_MAX + HALF_ROAD + 8);
  let h = 0.0;
  if (dS > 0 || dE > 0) {
    if (x < L.QUAY_X1 && z > L.CITY_MAX) {
      h = z < L.QUAY_Z ? 0.15 : -6;
    } else {
      const d = Math.max(dS, dE);
      h = d < 4 ? 0.12 : 0.12 - (d - 4) * 0.028;
      h = Math.max(h, -7);
    }
    return h;
  }
  // hills west & north
  const dW = (L.CITY_MIN - HALF_ROAD - 10) - x, dN = (L.CITY_MIN - HALF_ROAD - 10) - z;
  const d = Math.max(dW, dN);
  if (d > 0) {
    const n = Math.sin(x * 0.011) * Math.cos(z * 0.013) * 0.5 + Math.sin(x * 0.027 + z * 0.019) * 0.3 + 0.6;
    h = Math.pow(clamp(d / 140, 0, 1), 1.6) * (30 + n * 45);
  }
  return h;
}

// gameplay ground height (sidewalk curb, pier, ramps)
export function groundH(x, z) {
  // pier
  const pr = L.PIER;
  if (Math.abs(x - pr.x) < pr.w / 2 && z > pr.z0 && z < pr.z1) {
    const t = clamp((z - pr.z0) / 10, 0, 1);
    return Math.max(terrainHeight(x, z), 0.15 + (pr.h - 0.15) * t);
  }
  let h;
  if (x > L.CITY_MIN - HALF_ROAD && x < L.CITY_MAX + HALF_ROAD && z > L.CITY_MIN - HALF_ROAD && z < L.CITY_MAX + HALF_ROAD) {
    h = L.onRoad(x, z) ? 0 : 0.15;
  } else {
    h = terrainHeight(x, z);
    // promenade strips
    if ((z > L.CITY_MAX + HALF_ROAD && z < L.CITY_MAX + HALF_ROAD + 8 && x < L.CITY_MAX + 18) || (x > L.CITY_MAX + HALF_ROAD && x < L.CITY_MAX + HALF_ROAD + 8 && z < L.CITY_MAX + HALF_ROAD)) h = 0.15;
  }
  // ramps
  for (const rp of L.RAMPS) {
    const dx = x - rp.x, dz = z - rp.z;
    const s = Math.sin(rp.rot), c = Math.cos(rp.rot);
    const lz = dx * s + dz * c;      // along
    const lx = dx * c - dz * s;      // across
    if (Math.abs(lx) < rp.w / 2 && Math.abs(lz) < rp.len / 2) {
      const base = terrainHeightAt(rp);
      h = Math.max(h, base + (lz + rp.len / 2) / rp.len * rp.h);
    }
  }
  return h;
}
function terrainHeightAt(rp) {
  const bx = rp.x - Math.sin(rp.rot) * rp.len / 2, bz = rp.z - Math.cos(rp.rot) * rp.len / 2;
  const inCity = bx > L.CITY_MIN - HALF_ROAD && bx < L.CITY_MAX + HALF_ROAD && bz > L.CITY_MIN - HALF_ROAD && bz < L.CITY_MAX + HALF_ROAD;
  return inCity ? (L.onRoad(bx, bz) ? 0 : 0.15) : terrainHeight(bx, bz);
}

function slabGeo(x0, z0, x1, z1, h, uvScale) {
  const g = new THREE.BoxGeometry(x1 - x0, h, z1 - z0);
  g.translate((x0 + x1) / 2, h / 2, (z0 + z1) / 2);
  const p = g.attributes.position, uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const ny = n.getY(i);
    if (Math.abs(ny) > 0.5) uv.setXY(i, p.getX(i) / uvScale, p.getZ(i) / uvScale);
    else uv.setXY(i, (p.getX(i) + p.getZ(i)) / uvScale, p.getY(i) / uvScale);
  }
  return g;
}
function planeGeo(x0, z0, x1, z1, y, uvScale) {
  const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2);
  g.translate((x0 + x1) / 2, y, (z0 + z1) / 2);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / uvScale, p.getZ(i) / uvScale);
  return g;
}
export function mergeGeos(list) {
  // minimal merge (position, normal, uv, color if present) for non-indexed/indexed geos
  const out = { position: [], normal: [], uv: [], color: [] };
  const hasColor = list.every((g) => g.attributes.color);
  const append = (dst, src) => { for (let i = 0; i < src.length; i++) dst.push(src[i]); };
  for (let g of list) {
    if (g.index) g = g.toNonIndexed();
    const a = g.attributes;
    append(out.position, a.position.array);
    append(out.normal, a.normal.array);
    if (a.uv) append(out.uv, a.uv.array); else for (let i = 0; i < a.position.count * 2; i++) out.uv.push(0);
    if (hasColor) append(out.color, a.color.array);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(out.position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(out.normal, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(out.uv, 2));
  if (hasColor) g.setAttribute('color', new THREE.Float32BufferAttribute(out.color, 3));
  g.computeBoundingSphere();
  return g;
}
function colorize(g, hexA, hexB = hexA) {
  const p = g.attributes.position;
  const ca = new THREE.Color(hexA), cb = new THREE.Color(hexB), c = new THREE.Color();
  const col = [];
  for (let i = 0; i < p.count; i++) {
    const t = (Math.sin(p.getX(i) * 3.1 + p.getY(i) * 2.3 + p.getZ(i) * 4.7) + 1) / 2;
    c.copy(ca).lerp(cb, t); col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}
function blobGeo(r, detail, ca, cb) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = 1 + 0.18 * Math.sin(x * 2.1 + y * 1.3) * Math.cos(z * 1.7);
    p.setXYZ(i, x * n * 1.1, y * n * 0.85, z * n * 1.1);
  }
  g.computeVertexNormals();
  const merged = mergeGeos([colorize(g, ca, cb),
    colorize(new THREE.IcosahedronGeometry(r * 0.7, 0).translate(r * 0.6, -0.3, r * 0.2), ca, cb),
    colorize(new THREE.IcosahedronGeometry(r * 0.65, 0).translate(-r * 0.55, -0.2, -r * 0.35), ca, cb)]);
  return merged;
}
function coneCol(r, h, col) { return colorize(new THREE.ConeGeometry(r, h, 8), col, new THREE.Color(col).multiplyScalar(1.2).getHex()); }
function palmTrunkGeo() {
  const pts = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector3(Math.sin(t * 1.2) * 1.2, t * 8, 0)); }
  const curve = new THREE.CatmullRomCurve3(pts);
  const g = new THREE.TubeGeometry(curve, 10, 0.22, 6, false);
  return g;
}
function palmFrondGeo() {
  const list = [];
  const top = new THREE.Vector3(Math.sin(1.2) * 1.2, 8, 0);
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2;
    const f = new THREE.PlaneGeometry(0.9, 4.2, 1, 6);
    const p = f.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const y = p.getY(k) + 2.1; // 0..4.2 along frond
      const t = y / 4.2;
      p.setXYZ(k, p.getX(k) * (1 - t * 0.7), -t * t * 1.8, y);
    }
    f.rotateY(a); f.translate(top.x, top.y, top.z);
    list.push(colorize(f, 0x3f8f3a, 0x6fbf4a));
  }
  const g = mergeGeos(list);
  g.computeVertexNormals();
  return g;
}
