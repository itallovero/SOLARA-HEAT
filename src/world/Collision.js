// Static collision world: AABBs in a uniform spatial hash.
const CELL = 16;

export class CollisionWorld {
  constructor(colliders) {
    this.list = colliders;
    this.grid = new Map();
    this.stamp = 0;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      c._s = 0;
      const x0 = Math.floor(c.minX / CELL), x1 = Math.floor(c.maxX / CELL);
      const z0 = Math.floor(c.minZ / CELL), z1 = Math.floor(c.maxZ / CELL);
      for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
        const k = x * 73856093 ^ z * 19349663;
        let arr = this.grid.get(k);
        if (!arr) { arr = []; this.grid.set(k, arr); }
        arr.push(c);
      }
    }
  }
  _cell(x, z) { return this.grid.get(x * 73856093 ^ z * 19349663); }

  // Iterate colliders overlapping a 2D box (deduplicated)
  query(minX, minZ, maxX, maxZ, cb) {
    const s = ++this.stamp;
    const x0 = Math.floor(minX / CELL), x1 = Math.floor(maxX / CELL);
    const z0 = Math.floor(minZ / CELL), z1 = Math.floor(maxZ / CELL);
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
      const arr = this._cell(x, z);
      if (!arr) continue;
      for (const c of arr) {
        if (c._s === s) continue;
        c._s = s;
        if (c.maxX < minX || c.minX > maxX || c.maxZ < minZ || c.minZ > maxZ) continue;
        if (cb(c) === false) return;
      }
    }
  }

  // Push a vertical cylinder out of every overlapping box. Returns {x,z,hit,nx,nz}
  resolveCircle(x, z, r, y0, y1, out = {}) {
    let hit = false, nx = 0, nz = 0;
    for (let iter = 0; iter < 2; iter++) {
      this.query(x - r, z - r, x + r, z + r, (c) => {
        if (c.maxY < y0 + 0.35 || c.minY > y1) return; // step over low things
        const cx = Math.max(c.minX, Math.min(x, c.maxX));
        const cz = Math.max(c.minZ, Math.min(z, c.maxZ));
        let dx = x - cx, dz = z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) return;
        hit = true;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          const push = r - d;
          dx /= d; dz /= d;
          x += dx * push; z += dz * push; nx += dx; nz += dz;
        } else {
          // centre inside the box: push out along the smallest axis
          const l = x - c.minX, rr = c.maxX - x, t = z - c.minZ, b = c.maxZ - z;
          const m = Math.min(l, rr, t, b);
          if (m === l) { x = c.minX - r; nx -= 1; } else if (m === rr) { x = c.maxX + r; nx += 1; }
          else if (m === t) { z = c.minZ - r; nz -= 1; } else { z = c.maxZ + r; nz += 1; }
        }
      });
    }
    const l = Math.hypot(nx, nz) || 1;
    out.x = x; out.z = z; out.hit = hit; out.nx = nx / l; out.nz = nz / l;
    return out;
  }

  // highest collider top under (x,z) that is below y+step (for standing on containers etc.)
  supportHeight(x, z, r, y, step = 0.6) {
    let best = -Infinity;
    this.query(x - r, z - r, x + r, z + r, (c) => {
      if (c.maxY <= y + step && c.maxY > best && x > c.minX - r * 0.5 && x < c.maxX + r * 0.5 && z > c.minZ - r * 0.5 && z < c.maxZ + r * 0.5) best = c.maxY;
    });
    return best;
  }

  // Ray vs boxes (3D). Returns distance or Infinity. Marches through the grid.
  raycast(ox, oy, oz, dx, dy, dz, maxD, filter = null) {
    let best = maxD;
    let hitC = null;
    const step = CELL * 0.5;
    const s = ++this.stamp;
    for (let t = 0; t <= maxD + step; t += step) {
      if (t > best) break;
      const px = ox + dx * t, pz = oz + dz * t;
      const cx = Math.floor(px / CELL), cz = Math.floor(pz / CELL);
      for (let ix = cx - 1; ix <= cx + 1; ix++) for (let iz = cz - 1; iz <= cz + 1; iz++) {
        const arr = this._cell(ix, iz);
        if (!arr) continue;
        for (const c of arr) {
          if (c._s === s) continue;
          c._s = s;
          if (filter && !filter(c)) continue;
          const d = rayBox(ox, oy, oz, dx, dy, dz, c);
          if (d >= 0 && d < best) { best = d; hitC = c; }
        }
      }
    }
    this.lastHit = hitC;
    return hitC ? best : Infinity;
  }
  lineOfSight(ax, ay, az, bx, by, bz) {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const d = Math.hypot(dx, dy, dz);
    if (d < 0.01) return true;
    return this.raycast(ax, ay, az, dx / d, dy / d, dz / d, d, (c) => c.type === 'building') === Infinity;
  }
}

export function rayBox(ox, oy, oz, dx, dy, dz, c) {
  let tmin = -Infinity, tmax = Infinity;
  const ax = [[ox, dx, c.minX, c.maxX], [oy, dy, c.minY, c.maxY], [oz, dz, c.minZ, c.maxZ]];
  for (const [o, d, mn, mx] of ax) {
    if (Math.abs(d) < 1e-9) { if (o < mn || o > mx) return -1; continue; }
    let t1 = (mn - o) / d, t2 = (mx - o) / d;
    if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; }
    if (t1 > tmin) tmin = t1;
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return -1;
  }
  if (tmax < 0) return -1;
  return tmin >= 0 ? tmin : 0;
}
