// World beacons (mission markers, checkpoints, pickups) + data for minimap blips.
import * as THREE from 'three';
import { groundH } from '../world/CityBuilder.js';

const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 24, 1, true).translate(0, 0.5, 0);
const ringGeo = new THREE.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2);
const discGeo = new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2);

function beamMaterial(color) {
  return new THREE.ShaderMaterial({
    uniforms: { uCol: { value: new THREE.Color(color) }, uT: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 uCol; uniform float uT; varying vec2 vUv; void main(){ float a = pow(1.0 - vUv.y, 2.2) * (0.55 + 0.15 * sin(uT * 4.0 + vUv.y * 12.0)); gl_FragColor = vec4(uCol * 1.6, a); }',
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
  });
}

export class Markers {
  constructor(scene) {
    this.scene = scene;
    this.list = new Set();
    this.t = 0;
  }
  add(x, z, { color = '#ffd23f', radius = 2.2, height = 7, blip = null, label = '', kind = 'beacon', y = null, icon = null } = {}) {
    const g = new THREE.Group();
    const gy = y ?? groundH(x, z);
    g.position.set(x, gy + 0.05, z);
    const mat = beamMaterial(color);
    const beam = new THREE.Mesh(beamGeo, mat);
    beam.scale.set(radius, height, radius);
    beam.renderOrder = 4;
    g.add(beam);
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(2), transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.scale.setScalar(radius); ring.position.y = 0.06;
    g.add(ring);
    const disc = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18, depthWrite: false, toneMapped: false }));
    disc.scale.setScalar(radius); disc.position.y = 0.05;
    g.add(disc);
    let iconMesh = null;
    if (icon) {
      iconMesh = makeIcon(icon, color);
      iconMesh.position.y = 2.2;
      g.add(iconMesh);
    }
    this.scene.add(g);
    const m = { x, z, y: gy, group: g, mat, ring, radius, color, blip, label, kind, iconMesh, visible: true,
      remove: () => { this.scene.remove(g); this.list.delete(m); mat.dispose(); ringMat.dispose(); },
      setVisible: (v) => { g.visible = v; m.visible = v; } };
    this.list.add(m);
    return m;
  }
  update(dt) {
    this.t += dt;
    for (const m of this.list) {
      m.mat.uniforms.uT.value = this.t;
      const s = 1 + Math.sin(this.t * 3) * 0.06;
      m.ring.scale.setScalar(m.radius * s);
      if (m.iconMesh) { m.iconMesh.rotation.y += dt * 1.6; m.iconMesh.position.y = 2.2 + Math.sin(this.t * 2.4) * 0.25; }
    }
  }
}

const iconCache = {};
function makeIcon(text, color) {
  const key = text + color;
  if (!iconCache[key]) {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.arc(64, 64, 58, 0, 7); ctx.fill();
    ctx.lineWidth = 8; ctx.strokeStyle = color; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '900 64px "Trebuchet MS", Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 64, 68);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    iconCache[key] = t;
  }
  const mat = new THREE.MeshBasicMaterial({ map: iconCache[key], transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), mat);
  m.renderOrder = 5;
  return m;
}
