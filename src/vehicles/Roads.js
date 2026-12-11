// Road graph (grid intersections), lane geometry and traffic-light phases.
import * as THREE from 'three';
import { N, roadCoord, HALF_ROAD, LANE_OFF, PARK_OFF } from '../world/CityLayout.js';
import { rng } from '../core/util.js';

export const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // E S W N
const STOP = HALF_ROAD + 4.8;

export class Roads {
  constructor() {
    this.time = 0;
    this.offsets = [];
    const r = rng(5);
    for (let i = 0; i <= N; i++) { this.offsets[i] = []; for (let j = 0; j <= N; j++) this.offsets[i][j] = r() * 32; }
    this.parkSpots = [];
    for (let i = 0; i <= N; i++) for (let j = 0; j < N; j++) {
      for (let s = roadCoord(j) + 20; s < roadCoord(j + 1) - 20; s += 7) {
        if (r() < 0.22) this.parkSpots.push({ x: roadCoord(i) + PARK_OFF, z: s, yaw: 0 });
        if (r() < 0.22) this.parkSpots.push({ x: roadCoord(i) - PARK_OFF, z: s, yaw: Math.PI });
        if (r() < 0.22) this.parkSpots.push({ x: s, z: roadCoord(i) - PARK_OFF, yaw: Math.PI / 2 });
        if (r() < 0.22) this.parkSpots.push({ x: s, z: roadCoord(i) + PARK_OFF, yaw: -Math.PI / 2 });
      }
    }
  }
  valid(i, j) { return i >= 0 && j >= 0 && i <= N && j <= N; }
  node(i, j) { return new THREE.Vector2(roadCoord(i), roadCoord(j)); }

  // light state for travel axis at node: 'G','Y','R'. axis 0 = x (E/W), 1 = z (N/S)
  light(i, j, axis) {
    const t = (this.time + this.offsets[i][j]) % 32;
    if (axis === 1) return t < 13 ? 'G' : t < 16 ? 'Y' : 'R';
    return t < 16 ? 'R' : t < 29 ? 'G' : t < 32 ? 'Y' : 'R';
  }
  update(dt) { this.time += dt; }

  laneStart(i, j, d) {
    const [fx, fz] = DIRS[d], rx = -fz, rz = fx;
    return new THREE.Vector2(roadCoord(i) + fx * STOP + rx * LANE_OFF, roadCoord(j) + fz * STOP + rz * LANE_OFF);
  }
  laneEnd(i, j, d) { // (i,j) = start node; end is at next node
    const [fx, fz] = DIRS[d], rx = -fz, rz = fx;
    const bi = i + fx, bj = j + fz;
    return new THREE.Vector2(roadCoord(bi) - fx * STOP + rx * LANE_OFF, roadCoord(bj) - fz * STOP + rz * LANE_OFF);
  }
  // choose next direction at node (no U-turns, stay in grid)
  nextDir(i, j, d, r = Math.random) {
    const opts = [];
    for (let k = 0; k < 4; k++) {
      if (k === (d + 2) % 4) continue;
      const [fx, fz] = DIRS[k];
      if (!this.valid(i + fx, j + fz)) continue;
      opts.push(k);
      if (k === d) opts.push(k, k); // prefer straight
    }
    if (!opts.length) return (d + 2) % 4;
    return opts[Math.floor(r() * opts.length)];
  }
  // build polyline from lane start along edge, then the turn into the next edge
  buildPath(i, j, d, nd) {
    const pts = [];
    const s = this.laneStart(i, j, d), e = this.laneEnd(i, j, d);
    pts.push({ x: s.x, z: s.y, kind: 'lane' });
    pts.push({ x: e.x, z: e.y, kind: 'stop' });
    const [fx, fz] = DIRS[d];
    const bi = i + fx, bj = j + fz;
    const s2 = this.laneStart(bi, bj, nd);
    // control point
    let cx, cz;
    if (nd === d) { cx = (e.x + s2.x) / 2; cz = (e.y + s2.y) / 2; }
    else {
      const [f2x, f2z] = DIRS[nd];
      const r1x = -fz, r1z = fx, r2x = -f2z, r2z = f2x;
      cx = roadCoord(bi) + (r1x + r2x) * LANE_OFF; cz = roadCoord(bj) + (r1z + r2z) * LANE_OFF;
    }
    const n = nd === d ? 2 : 7;
    for (let k = 1; k <= n; k++) {
      const t = k / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      pts.push({ x: a * e.x + b * cx + c * s2.x, z: a * e.y + b * cz + c * s2.y, kind: 'turn' });
    }
    return { pts, i, j, d, nd, bi, bj, axis: d % 2 === 0 ? 0 : 1 };
  }

  // nearest lane (edge & direction) to a world position; returns {i,j,d,t}
  nearestLane(x, z) {
    let best = null, bd = Infinity;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) for (let d = 0; d < 4; d++) {
      const [fx, fz] = DIRS[d];
      if (!this.valid(i + fx, j + fz)) continue;
      const s = this.laneStart(i, j, d), e = this.laneEnd(i, j, d);
      const ex = e.x - s.x, ez = e.y - s.y, l2 = ex * ex + ez * ez;
      const t = Math.max(0, Math.min(1, ((x - s.x) * ex + (z - s.y) * ez) / l2));
      const px = s.x + ex * t, pz = s.y + ez * t;
      const dd = (px - x) ** 2 + (pz - z) ** 2;
      if (dd < bd) { bd = dd; best = { i, j, d, t, x: px, z: pz, dist: Math.sqrt(dd) }; }
    }
    return best;
  }
  nearestNode(x, z) {
    const i = Math.max(0, Math.min(N, Math.round((x - roadCoord(0)) / 100)));
    const j = Math.max(0, Math.min(N, Math.round((z - roadCoord(0)) / 100)));
    return [i, j];
  }
  // BFS path of nodes on the grid (4-neighbour)
  routeNodes(a, b) {
    const [ai, aj] = a, [bi, bj] = b;
    const path = [[ai, aj]];
    let i = ai, j = aj;
    // Manhattan route alternating to look natural
    let guard = 0;
    while ((i !== bi || j !== bj) && guard++ < 40) {
      const di = Math.sign(bi - i), dj = Math.sign(bj - j);
      if (di && (Math.abs(bi - i) >= Math.abs(bj - j) || !dj)) i += di; else j += dj;
      path.push([i, j]);
    }
    return path;
  }
}
