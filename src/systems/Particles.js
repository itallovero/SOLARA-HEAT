// Pooled GPU point-sprite particles (smoke, fire, sparks, dust, splash, confetti).
import * as THREE from 'three';

const MAX = 4000;
const TYPES = {
  smoke: { life: 2.6, size: [1.2, 4.5], color: [0.35, 0.35, 0.37], alpha: 0.45, grav: -1.2, drag: 0.6, additive: false },
  dark: { life: 3.0, size: [1.5, 6], color: [0.08, 0.08, 0.09], alpha: 0.6, grav: -1.8, drag: 0.5, additive: false },
  fire: { life: 0.7, size: [1.2, 0.3], color: [1.0, 0.55, 0.15], alpha: 0.9, grav: -4, drag: 1.2, additive: true },
  spark: { life: 0.45, size: [0.18, 0.05], color: [1.0, 0.85, 0.4], alpha: 1, grav: 12, drag: 0.2, additive: true },
  dust: { life: 1.0, size: [0.6, 2.2], color: [0.6, 0.55, 0.48], alpha: 0.35, grav: -0.3, drag: 1.5, additive: false },
  tire: { life: 1.6, size: [0.8, 3.0], color: [0.85, 0.85, 0.88], alpha: 0.3, grav: -0.6, drag: 1.0, additive: false },
  splash: { life: 0.9, size: [0.4, 1.4], color: [0.8, 0.9, 1.0], alpha: 0.6, grav: 9, drag: 0.4, additive: false },
  flash: { life: 0.06, size: [0.9, 0.5], color: [1.0, 0.8, 0.4], alpha: 1, grav: 0, drag: 0, additive: true },
  confetti: { life: 2.5, size: [0.25, 0.25], color: [1, 1, 1], alpha: 1, grav: 3, drag: 0.8, additive: true },
  sparkle: { life: 0.9, size: [0.5, 0.05], color: [1.0, 0.85, 0.3], alpha: 1, grav: -1, drag: 1, additive: true },
};

class Pool {
  constructor(scene, tex, additive) {
    this.pos = new Float32Array(MAX * 3);
    this.col = new Float32Array(MAX * 4);
    this.size = new Float32Array(MAX);
    this.p = [];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aCol', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo = g;
    const m = new THREE.ShaderMaterial({
      uniforms: { uTex: { value: tex }, uScale: { value: 600 }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } },
      vertexShader: `attribute vec4 aCol; attribute float aSize; uniform float uScale; varying vec4 vCol; varying float vFogDepth;
        void main(){ vCol = aCol; vec4 mv = modelViewMatrix * vec4(position,1.0); vFogDepth = -mv.z; gl_PointSize = aSize * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D uTex; varying vec4 vCol; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying float vFogDepth;
        void main(){ vec4 t = texture2D(uTex, gl_PointCoord); float f = smoothstep(fogNear, fogFar, vFogDepth);
          gl_FragColor = vec4(mix(vCol.rgb, fogColor, f * ${additive ? '0.0' : '1.0'}), t.a * vCol.a * (1.0 - f * ${additive ? '1.0' : '0.0'})); }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mat = m;
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 6 : 5;
    scene.add(this.points);
  }
}

export class Particles {
  constructor(scene, textures) {
    this.normal = new Pool(scene, textures.smoke, false);
    this.add = new Pool(scene, textures.glow, true);
    this.scene = scene;
  }
  emit(type, x, y, z, n = 1, spread = 0.5, vel = null, color = null) {
    const T = TYPES[type];
    const pool = T.additive ? this.add : this.normal;
    for (let i = 0; i < n; i++) {
      if (pool.p.length >= MAX) pool.p.shift();
      const v = vel ? [vel[0] + (Math.random() - 0.5) * spread * 2, vel[1] + (Math.random() - 0.5) * spread * 2, vel[2] + (Math.random() - 0.5) * spread * 2]
        : [(Math.random() - 0.5) * spread * 2, Math.random() * spread * 2, (Math.random() - 0.5) * spread * 2];
      const c = color ? (typeof color === 'function' ? color() : color) : T.color;
      pool.p.push({ x: x + (Math.random() - 0.5) * spread * 0.3, y, z: z + (Math.random() - 0.5) * spread * 0.3, vx: v[0], vy: v[1], vz: v[2], t: 0, life: T.life * (0.7 + Math.random() * 0.6), T, c });
    }
  }
  burst(type, pos, n, speed, color) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, e = Math.random() * Math.PI - Math.PI / 4;
      const s = speed * (0.4 + Math.random() * 0.6);
      this.emit(type, pos.x, pos.y, pos.z, 1, 0.1, [Math.cos(a) * Math.cos(e) * s, Math.sin(e) * s + speed * 0.3, Math.sin(a) * Math.cos(e) * s], color);
    }
  }
  update(dt, fog) {
    for (const pool of [this.normal, this.add]) {
      const arr = pool.p;
      let w = 0;
      for (let i = 0; i < arr.length; i++) {
        const p = arr[i];
        p.t += dt;
        if (p.t >= p.life) continue;
        const T = p.T;
        const dr = Math.exp(-T.drag * dt);
        p.vx *= dr; p.vz *= dr; p.vy = p.vy * dr - T.grav * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        if (p.y < 0.05 && T.grav > 0) { p.y = 0.05; p.vy *= -0.3; }
        const k = p.t / p.life;
        pool.pos[w * 3] = p.x; pool.pos[w * 3 + 1] = p.y; pool.pos[w * 3 + 2] = p.z;
        const fade = T.additive ? (1 - k) : Math.min(1, k * 6) * (1 - k);
        pool.col[w * 4] = p.c[0]; pool.col[w * 4 + 1] = p.c[1]; pool.col[w * 4 + 2] = p.c[2]; pool.col[w * 4 + 3] = T.alpha * fade;
        pool.size[w] = T.size[0] + (T.size[1] - T.size[0]) * k;
        arr[w++] = p;
      }
      arr.length = w;
      pool.geo.setDrawRange(0, w);
      pool.geo.attributes.position.needsUpdate = true;
      pool.geo.attributes.aCol.needsUpdate = true;
      pool.geo.attributes.aSize.needsUpdate = true;
      if (fog) { pool.mat.uniforms.fogColor.value.copy(fog.color); pool.mat.uniforms.fogNear.value = fog.near; pool.mat.uniforms.fogFar.value = fog.far; }
    }
  }
  setScale(h) { this.normal.mat.uniforms.uScale.value = h * 0.9; this.add.mat.uniforms.uScale.value = h * 0.9; }
}
