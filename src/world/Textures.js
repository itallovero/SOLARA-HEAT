// Procedural canvas textures (no external image files needed).
import * as THREE from 'three';
import { rng } from '../core/util.js';

function canvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function toTex(c, { repeat = true, srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}
function noiseFill(ctx, w, h, base, amp, r, size = 1) {
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < (w * h) / (size * size) / 2; i++) {
    const v = (r() - 0.5) * amp;
    ctx.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
    ctx.fillRect(Math.floor(r() * w), Math.floor(r() * h), size, size);
  }
}

// Height canvas -> tangent-space normal map
function normalFromHeight(hc, strength = 2) {
  const w = hc.width, h = hc.height;
  const src = hc.getContext('2d').getImageData(0, 0, w, h).data;
  const [c, ctx] = canvas(w, h);
  const out = ctx.createImageData(w, h);
  const H = (x, y) => src[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
    const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
    const nx = -dx, ny = -dy, nz = 1;
    const l = Math.hypot(nx, ny, nz);
    const i = (y * w + x) * 4;
    out.data[i] = (nx / l * 0.5 + 0.5) * 255;
    out.data[i + 1] = (ny / l * 0.5 + 0.5) * 255;
    out.data[i + 2] = (nz / l * 0.5 + 0.5) * 255;
    out.data[i + 3] = 255;
  }
  ctx.putImageData(out, 0, 0);
  return toTex(c, { srgb: false });
}

export function makeTextures() {
  const r = rng(42);
  const T = {};

  // Sidewalk tiles
  {
    const [c, ctx] = canvas(256);
    const [hc, hctx] = canvas(256);
    noiseFill(ctx, 256, 256, '#a9a39a', 0.12, r, 2);
    hctx.fillStyle = '#fff'; hctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const tint = 0.9 + r() * 0.15;
      ctx.fillStyle = `rgba(${170 * tint | 0},${163 * tint | 0},${152 * tint | 0},0.5)`;
      ctx.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
    }
    ctx.strokeStyle = 'rgba(60,55,50,0.7)'; ctx.lineWidth = 2;
    hctx.strokeStyle = '#555'; hctx.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(256, i * 64); ctx.stroke();
      hctx.beginPath(); hctx.moveTo(i * 64, 0); hctx.lineTo(i * 64, 256); hctx.stroke();
      hctx.beginPath(); hctx.moveTo(0, i * 64); hctx.lineTo(256, i * 64); hctx.stroke();
    }
    for (let i = 0; i < 30; i++) { // stains
      ctx.fillStyle = `rgba(40,35,30,${r() * 0.12})`;
      ctx.beginPath(); ctx.arc(r() * 256, r() * 256, 4 + r() * 18, 0, 7); ctx.fill();
    }
    T.sidewalk = toTex(c); T.sidewalkN = normalFromHeight(hc, 3);
  }
  // Portuguese-style wave pavement (calçadão) for the beach promenade
  {
    const [c, ctx] = canvas(256);
    ctx.fillStyle = '#eee8dc'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#2b2b2b';
    for (let band = -1; band < 3; band++) {
      ctx.beginPath();
      for (let x = 0; x <= 256; x += 4) {
        const y = band * 128 + 64 + Math.sin((x / 256) * Math.PI * 2) * 40;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      for (let x = 256; x >= 0; x -= 4) {
        const y = band * 128 + 64 + 34 + Math.sin((x / 256) * Math.PI * 2) * 40;
        ctx.lineTo(x, y);
      }
      ctx.fill();
    }
    for (let i = 0; i < 3000; i++) { // mosaic stones
      ctx.fillStyle = `rgba(0,0,0,${r() * 0.15})`;
      ctx.fillRect(r() * 256, r() * 256, 3, 3);
    }
    T.calcadao = toTex(c);
  }
  // Grass
  {
    const [c, ctx] = canvas(256);
    noiseFill(ctx, 256, 256, '#4d7a35', 0.18, r, 2);
    for (let i = 0; i < 2500; i++) {
      const g = 90 + r() * 70;
      ctx.strokeStyle = `rgba(${g * 0.55 | 0},${g | 0},${g * 0.35 | 0},0.6)`;
      const x = r() * 256, y = r() * 256;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 3, y - 3 - r() * 4); ctx.stroke();
    }
    for (let i = 0; i < 20; i++) {
      ctx.fillStyle = `rgba(120,110,40,${r() * 0.15})`;
      ctx.beginPath(); ctx.arc(r() * 256, r() * 256, 8 + r() * 30, 0, 7); ctx.fill();
    }
    T.grass = toTex(c);
  }
  // Sand
  {
    const [c, ctx] = canvas(256);
    const [hc, hctx] = canvas(256);
    noiseFill(ctx, 256, 256, '#e6cf9c', 0.12, r, 1);
    noiseFill(hctx, 256, 256, '#808080', 0.5, r, 2);
    for (let i = 0; i < 12; i++) { // ripples
      hctx.strokeStyle = 'rgba(255,255,255,0.25)'; hctx.lineWidth = 3;
      hctx.beginPath();
      const y0 = r() * 256;
      for (let x = 0; x <= 256; x += 8) hctx.lineTo(x, y0 + Math.sin(x * 0.05 + i) * 6);
      hctx.stroke();
    }
    T.sand = toTex(c); T.sandN = normalFromHeight(hc, 1.5);
  }
  // Concrete (lots, quay, plaza)
  {
    const [c, ctx] = canvas(256);
    noiseFill(ctx, 256, 256, '#8f8d88', 0.14, r, 2);
    ctx.strokeStyle = 'rgba(50,50,50,0.35)'; ctx.lineWidth = 1.5;
    for (let i = 0; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(256, i * 128); ctx.stroke();
    }
    for (let i = 0; i < 25; i++) {
      ctx.fillStyle = `rgba(30,30,30,${r() * 0.1})`;
      ctx.beginPath(); ctx.arc(r() * 256, r() * 256, 5 + r() * 25, 0, 7); ctx.fill();
    }
    T.concrete = toTex(c);
  }
  // Wood planks (pier)
  {
    const [c, ctx] = canvas(256);
    for (let i = 0; i < 8; i++) {
      const t = 0.8 + r() * 0.3;
      ctx.fillStyle = `rgb(${130 * t | 0},${92 * t | 0},${60 * t | 0})`;
      ctx.fillRect(0, i * 32, 256, 30);
      for (let k = 0; k < 40; k++) {
        ctx.fillStyle = `rgba(60,35,20,${r() * 0.3})`;
        ctx.fillRect(r() * 256, i * 32 + r() * 30, 20 + r() * 50, 1);
      }
      ctx.fillStyle = '#2a1c12'; ctx.fillRect(0, i * 32 + 30, 256, 2);
    }
    T.wood = toTex(c);
  }
  // Water normal map
  {
    const S = 256;
    const [hc, hctx] = canvas(S);
    const img = hctx.createImageData(S, S);
    const waves = [];
    for (let i = 0; i < 14; i++) waves.push([r() * 6.28, 1 + Math.floor(r() * 6), Math.floor(r() * 6) - 3, r() * 6.28, 0.3 + r() * 0.7]);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      let v = 0;
      for (const [, fx, fy, ph, a] of waves) v += Math.sin((x / S) * 6.283 * fx + (y / S) * 6.283 * fy + ph) * a;
      const g = 128 + v * 14;
      const i = (y * S + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = g; img.data[i + 3] = 255;
    }
    hctx.putImageData(img, 0, 0);
    T.waterN = normalFromHeight(hc, 4);
  }
  // Radial glow (lamp pools, headlight cones, particles)
  {
    const [c, ctx] = canvas(128);
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    T.glow = toTex(c, { repeat: false });
  }
  // Soft smoke puff
  {
    const [c, ctx] = canvas(128);
    for (let i = 0; i < 18; i++) {
      const x = 64 + (r() - 0.5) * 50, y = 64 + (r() - 0.5) * 50, rad = 18 + r() * 26;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    }
    T.smoke = toTex(c, { repeat: false });
  }
  // Tyre tread / rubber + rim
  {
    const [c, ctx] = canvas(64);
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#2a2a2a';
    for (let i = 0; i < 8; i++) ctx.fillRect(0, i * 8, 64, 3);
    T.tyre = toTex(c);
  }
  // Leaf blob (alpha cutout) for tree canopies
  {
    const [c, ctx] = canvas(128);
    ctx.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 260; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * 56;
      const x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d;
      const t = 0.6 + r() * 0.5;
      ctx.fillStyle = `rgb(${255 * t | 0},${255 * t | 0},${255 * t | 0})`;
      ctx.beginPath(); ctx.ellipse(x, y, 5 + r() * 4, 2.5 + r() * 2, r() * 3, 0, 7); ctx.fill();
    }
    T.leaves = toTex(c, { repeat: false });
  }
  return T;
}

// Text / neon sign texture: returns texture sized to text
export function makeSignTexture(text, { fg = '#ff4fd8', bg = 'rgba(0,0,0,0)', font = '900 88px "Trebuchet MS", sans-serif', glow = true, h = 128, pad = 30 } = {}) {
  const [m, mctx] = canvas(16, 16);
  mctx.font = font;
  const w = Math.min(2048, Math.ceil(mctx.measureText(text).width + pad * 2));
  const [c, ctx] = canvas(w, h);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (glow) { ctx.shadowColor = fg; ctx.shadowBlur = 18; }
  ctx.fillStyle = fg;
  ctx.fillText(text, w / 2, h / 2 + 4);
  ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = font.replace(/(\d+)px/, (s, n) => `${Math.round(n * 0.98)}px`);
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillText(text, w / 2, h / 2 + 2);
  const t = toTex(c, { repeat: false });
  t.userData = { aspect: w / h };
  return t;
}

// Billboard advert art for fictional brands
export function makeBillboardTexture(seed) {
  const r = rng(seed * 977 + 3);
  const W = 512, H = 256;
  const [c, ctx] = canvas(W, H);
  const ads = [
    { t: 'COCO BRAVO', s: 'o refri da maré', c1: '#ff7a18', c2: '#af002d', fg: '#fff7d6' },
    { t: 'NEON MOTORS', s: 'acelere a noite', c1: '#0f0c29', c2: '#ff00cc', fg: '#00f7ff' },
    { t: 'AÇAÍ SUPREMO', s: 'roxo é o novo ouro', c1: '#41295a', c2: '#2f0743', fg: '#f9d423' },
    { t: 'SOLARA BANK', s: 'seu dinheiro ao sol', c1: '#11998e', c2: '#38ef7d', fg: '#ffffff' },
    { t: 'PULSO 101.3', s: 'a batida da cidade', c1: '#1a2a6c', c2: '#b21f1f', fg: '#fdbb2d' },
    { t: 'HAVAÍ-NÃO', s: 'chinelos que não fogem', c1: '#f7971e', c2: '#ffd200', fg: '#1d1d1d' },
    { t: 'TORRE SOLARA', s: 'alugue o céu', c1: '#232526', c2: '#414345', fg: '#ffcf70' },
    { t: 'PASTEL DO ZÉ', s: 'desde 1987 na orla', c1: '#e52d27', c2: '#b31217', fg: '#fff3b0' },
  ];
  const ad = ads[seed % ads.length];
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, ad.c1); g.addColorStop(1, ad.c2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // decorative sun / stripes
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = ad.fg;
  ctx.beginPath(); ctx.arc(W * 0.82, H * 0.5, 90, 0, 7); ctx.fill();
  for (let i = 0; i < 6; i++) ctx.fillRect(W * 0.62, H * 0.5 + i * 14 - 10, W * 0.4, 6);
  ctx.globalAlpha = 1;
  ctx.fillStyle = ad.fg;
  ctx.font = '900 64px "Trebuchet MS", Arial, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(ad.t, 28, H * 0.42);
  ctx.font = 'italic 600 30px Georgia, serif';
  ctx.fillText(ad.s, 32, H * 0.72);
  ctx.strokeStyle = ad.fg; ctx.lineWidth = 8; ctx.strokeRect(6, 6, W - 12, H - 12);
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = `rgba(0,0,0,${r() * 0.08})`;
    ctx.fillRect(r() * W, r() * H, 2, 2);
  }
  return toTex(c, { repeat: false });
}
