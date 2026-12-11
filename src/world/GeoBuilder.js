// Accumulates triangles with the attributes the building shader expects.
import * as THREE from 'three';

const _c = new THREE.Color();
const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _m3 = new THREE.Matrix3();

export const ROOF = -1, PLAIN = -1, NEON = -2;

export class GeoBuilder {
  constructor() {
    this.pos = []; this.nor = []; this.col = []; this.fac = []; this.fuv = [];
  }
  get count() { return this.pos.length / 3; }

  _vert(x, y, z, nx, ny, nz, r, g, b, f, u, v) {
    this.pos.push(x, y, z); this.nor.push(nx, ny, nz); this.col.push(r, g, b);
    this.fac.push(f[0], f[1], f[2], f[3]); this.fuv.push(u, v);
  }
  // quad from 4 corners (counter-clockwise seen from the front) + uvs
  quad(a, b, c, d, n, color, f, ua, ub, uc, ud) {
    _c.set(color);
    const { r, g, b: bl } = _c;
    const V = (p, uv) => this._vert(p[0], p[1], p[2], n[0], n[1], n[2], r, g, bl, f, uv[0], uv[1]);
    V(a, ua); V(b, ub); V(c, uc);
    V(a, ua); V(c, uc); V(d, ud);
  }
  tri(a, b, c, color, f = [-1, 3, 3, 0]) {
    _c.set(color);
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    _n.set(ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]).normalize();
    for (const p of [a, b, c]) this._vert(p[0], p[1], p[2], _n.x, _n.y, _n.z, _c.r, _c.g, _c.b, f, p[0] + p[2], p[1]);
  }

  // Axis-aligned box. facade applied to the 4 sides; roof uses roofColor (plain).
  box(x0, y0, z0, x1, y1, z1, color, facade = [-1, 3, 3, 0], { roofColor = null, bottom = false, top = true, sideFacade = null } = {}) {
    const f = facade;
    // +z face (south)
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], color, f, [x0, y0], [x1, y0], [x1, y1], [x0, y1]);
    // -z face
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], color, f, [-x1, y0], [-x0, y0], [-x0, y1], [-x1, y1]);
    // +x face
    const fs = sideFacade || f;
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], color, fs, [-z1, y0], [-z0, y0], [-z0, y1], [-z1, y1]);
    // -x face
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], color, fs, [z0, y0], [z1, y0], [z1, y1], [z0, y1]);
    if (top) this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], roofColor ?? color, [-1, 3, 3, 0], [x0, z1], [x1, z1], [x1, z0], [x0, z0]);
    if (bottom) this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], color, [-1, 3, 3, 0], [0, 0], [1, 0], [1, 1], [0, 1]);
  }
  // centred box helper
  cbox(cx, y0, cz, w, h, d, color, facade, opts) {
    this.box(cx - w / 2, y0, cz - d / 2, cx + w / 2, y0 + h, cz + d / 2, color, facade, opts);
  }

  // Gable roof spanning a rectangle, ridge along X (alongX) or Z
  gable(x0, z0, x1, z1, y, rise, color, alongX = true, gableColor = null) {
    const f = [-1, 3, 3, 0];
    const gc = gableColor ?? color;
    if (alongX) {
      const zm = (z0 + z1) / 2;
      this.tri([x0, y, z1], [x1, y, z1], [x1, y + rise, zm], color, f);
      this.tri([x0, y, z1], [x1, y + rise, zm], [x0, y + rise, zm], color, f);
      this.tri([x1, y, z0], [x0, y, z0], [x0, y + rise, zm], color, f);
      this.tri([x1, y, z0], [x0, y + rise, zm], [x1, y + rise, zm], color, f);
      this.tri([x0, y, z0], [x0, y, z1], [x0, y + rise, zm], gc, f);
      this.tri([x1, y, z1], [x1, y, z0], [x1, y + rise, zm], gc, f);
    } else {
      const xm = (x0 + x1) / 2;
      this.tri([x1, y, z1], [x1, y, z0], [xm, y + rise, z0], color, f);
      this.tri([x1, y, z1], [xm, y + rise, z0], [xm, y + rise, z1], color, f);
      this.tri([x0, y, z0], [x0, y, z1], [xm, y + rise, z1], color, f);
      this.tri([x0, y, z0], [xm, y + rise, z1], [xm, y + rise, z0], color, f);
      this.tri([x0, y, z1], [x1, y, z1], [xm, y + rise, z1], gc, f);
      this.tri([x1, y, z0], [x0, y, z0], [xm, y + rise, z0], gc, f);
    }
  }

  cylinder(cx, y0, cz, r, h, color, seg = 10, facade = [-1, 3, 3, 0], cap = true, r2 = r) {
    _c.set(color);
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2, a1 = ((i + 1) / seg) * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      const u0 = a0 * r, u1 = a1 * r;
      const p = (c, s, rr, y) => [cx + c * rr, y, cz + s * rr];
      const A = p(c0, s0, r, y0), B = p(c1, s1, r, y0), C = p(c1, s1, r2, y0 + h), D = p(c0, s0, r2, y0 + h);
      const nm = [(c0 + c1) / 2, 0, (s0 + s1) / 2];
      // winding: outward
      this.quad(A, D, C, B, nm, color, facade, [u0, y0], [u0, y0 + h], [u1, y0 + h], [u1, y0]);
      if (cap) this.tri([cx, y0 + h, cz], C, D, color);
    }
  }

  // Merge an arbitrary THREE geometry transformed by matrix
  geometry(geo, matrix, color, facade = [-1, 3, 3, 0]) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position, n = g.attributes.normal;
    _m3.getNormalMatrix(matrix);
    _c.set(color);
    for (let i = 0; i < p.count; i++) {
      _v.fromBufferAttribute(p, i).applyMatrix4(matrix);
      _n.fromBufferAttribute(n, i).applyMatrix3(_m3).normalize();
      this._vert(_v.x, _v.y, _v.z, _n.x, _n.y, _n.z, _c.r, _c.g, _c.b, facade, _v.x + _v.z, _v.y);
    }
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('aFacade', new THREE.Float32BufferAttribute(this.fac, 4));
    g.setAttribute('aFuv', new THREE.Float32BufferAttribute(this.fuv, 2));
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}
