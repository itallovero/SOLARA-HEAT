// Shader-augmented PBR materials. All facades of the city are rendered with a
// single material that procedurally draws windows / storefronts / panels from
// per-vertex attributes, so a whole city chunk is ONE draw call.
import * as THREE from 'three';

export const U = {
  uTime: { value: 0 },
  uNight: { value: 0 },   // 0 day .. 1 night (window lights, neon)
  uWet: { value: 0 },     // 0 dry .. 1 soaked (rain)
};

const NOISE = /* glsl */`
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5;} return s; }
`;

export function createBuildingMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.0 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = U.uTime; sh.uniforms.uNight = U.uNight; sh.uniforms.uWet = U.uWet;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 aFacade; attribute vec2 aFuv;
        varying vec4 vFacade; varying vec2 vFuv; varying vec3 vWPos;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vFacade = aFacade; vFuv = aFuv; vWPos = (modelMatrix * vec4(position,1.0)).xyz;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uTime; uniform float uNight; uniform float uWet;
        varying vec4 vFacade; varying vec2 vFuv; varying vec3 vWPos;
        ${NOISE}
        // facade evaluation results
        float fWin; float fLit; vec3 fLitCol; float fGlass; float fFrame;
        void evalFacade(){
          fWin=0.0; fLit=0.0; fGlass=0.0; fFrame=0.0; fLitCol=vec3(1.0,0.8,0.5);
          float style = vFacade.x;
          if(style < -0.5 || style > 5.5) return;
          float floorH = floor(vFacade.y * 100.0 + 0.5) / 100.0; float bayW = floor(vFacade.z * 100.0 + 0.5) / 100.0; float seed = floor(vFacade.w * 997.0 + 0.5);
          vec2 cell = floor(vec2(vFuv.x / bayW, vFuv.y / floorH));
          vec2 lc = vec2(fract(vFuv.x / bayW), fract(vFuv.y / floorH));
          float ww = 0.6, wh = 0.55, wy = 0.25;
          if(style < 0.5){ ww = 0.9; wh = 0.82; wy = 0.09; }          // glass tower
          else if(style < 1.5){ ww = 0.62; wh = 0.55; wy = 0.22; }    // office
          else if(style < 2.5){ ww = 0.42; wh = 0.52; wy = 0.26; }    // shops/apartments
          else if(style < 3.5){ ww = 0.34; wh = 0.42; wy = 0.3; }     // house
          else if(style < 4.5){ ww = 0.8; wh = 0.18; wy = 0.72; }     // warehouse clerestory
          else { ww = 0.5; wh = 0.58; wy = 0.22; }                    // art deco hotel
          bool ground = vFuv.y < floorH * 1.25 && (style > 1.5 && style < 2.5 || style > 4.5);
          if(ground){ ww = 0.86; wh = 0.62; wy = 0.08; }
          if(style > 3.5 && style < 4.5 && cell.y > 0.5 && vFuv.y < floorH * 2.0){ ww = 0.0; }
          float mx = (1.0 - ww) * 0.5;
          float inX = step(mx, lc.x) * step(lc.x, 1.0 - mx);
          float inY = step(wy, lc.y) * step(lc.y, wy + wh);
          fWin = inX * inY;
          // frame outline just outside the opening
          float fx = step(mx - 0.035, lc.x) * step(lc.x, 1.0 - mx + 0.035);
          float fy = step(wy - 0.03 * (bayW/floorH), lc.y) * step(lc.y, wy + wh + 0.03 * (bayW/floorH));
          fFrame = fx * fy * (1.0 - fWin);
          // lit windows at night
          float r = h21(cell * 0.731 + vec2(seed * 0.1713, seed * 0.037));
          float r2 = h21(cell.yx * 0.519 + vec2(seed * 0.051, 9.2));
          float occupancy = mix(0.12, 0.42, uNight);
          if(ground) { occupancy = 0.7; }
          fLit = step(r, occupancy) * fWin;
          fLitCol = mix(vec3(1.0,0.72,0.42), vec3(0.75,0.88,1.0), step(0.7, r2));
          if(r2 > 0.93) fLitCol = vec3(1.0, 0.45, 0.75);
          if(ground) fLitCol = mix(vec3(0.75,0.55,0.35), vec3(0.35,0.6,0.62), step(0.6, r2));
          // inner variation: blinds / curtains / shop shelves
          fLitCol *= 0.65 + 0.35 * smoothstep(0.0, 0.6, lc.y - wy);
          if(ground){
            float shelf = step(0.75, fract((lc.y - wy) / wh * 4.0));
            float post = step(0.92, fract((lc.x - mx) / ww * 3.0));
            fLitCol *= (0.45 + 0.3 * r2) * (1.0 - 0.5 * max(shelf, post));
          }
          fGlass = fWin;
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        evalFacade();
        {
          float grime = fbm(vWPos.xz * 0.15 + vWPos.y * 0.05);
          float streak = fbm(vec2(vFuv.x * 0.8, vFuv.y * 0.04));
          if(vFacade.x > -1.5) diffuseColor.rgb *= 0.86 + 0.22 * grime - 0.1 * smoothstep(0.55, 0.9, streak);
          // corrugated metal ribs (containers, warehouses)
          if(vFacade.x > 5.5 || (vFacade.x > 3.5 && vFacade.x < 4.5)) diffuseColor.rgb *= 0.82 + 0.18 * smoothstep(0.3, 0.5, abs(fract(vFuv.x * 2.2) - 0.5) * 2.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.55, fFrame);
          vec3 glassCol = vFacade.x < 0.5 ? vec3(0.08, 0.16, 0.2) : vec3(0.05, 0.07, 0.09);
          diffuseColor.rgb = mix(diffuseColor.rgb, glassCol, fGlass);
        }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.08, fGlass);
        roughnessFactor *= 1.0 - 0.45 * uWet;`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, (vFacade.x < 0.5 ? 0.8 : 0.45) * (1.0 - fLit), fGlass);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if(vFacade.x < -1.5) {
          // neon / self-lit element: vertex colour is the light colour
          float flick = 0.92 + 0.08 * sin(uTime * 7.0 + vWPos.x * 0.3);
          totalEmissiveRadiance += vColor.rgb * mix(0.55, 2.6, uNight) * flick;
        } else {
          totalEmissiveRadiance += fLit * fLitCol * (0.03 + 0.85 * uNight);
        }`);
  };
  m.customProgramCacheKey = () => 'building-v1';
  return m;
}

// Roads: uv.x = metres across (0..16), uv.y = metres along. aRoad.x = kind (0 segment, 1 intersection), aRoad.y = length
export function createRoadMaterial(tex) {
  const m = new THREE.MeshStandardMaterial({ color: 0x4b4d53, roughness: 0.92, metalness: 0.0 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWet = U.uWet; sh.uniforms.uTime = U.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec2 aRoad; attribute vec2 aRuv; varying vec2 vRoad; varying vec2 vRuv; varying vec3 vWPos2;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vRoad = aRoad; vRuv = aRuv; vWPos2 = (modelMatrix * vec4(position,1.0)).xyz;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uWet; uniform float uTime; varying vec2 vRoad; varying vec2 vRuv; varying vec3 vWPos2;
        ${NOISE}
        float paint; vec3 paintCol; float puddle;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          paint = 0.0; paintCol = vec3(0.92);
          float u = vRuv.x, v = vRuv.y, len = vRoad.y;
          float n = fbm(vWPos2.xz * 0.35);
          float patches = smoothstep(0.55, 0.62, fbm(vWPos2.xz * 0.04 + 7.0));
          diffuseColor.rgb *= 0.78 + 0.35 * n;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.7, patches * 0.6);
          // tyre tracks darker along lanes
          float track = exp(-pow((abs(u - 8.0) - 3.0) / 0.9, 2.0));
          diffuseColor.rgb *= 1.0 - 0.12 * track;
          if(vRoad.x < 0.5) {
            // centre double yellow
            float dy = abs(u - 8.0);
            float yl = step(0.1, dy) * step(dy, 0.28);
            if(yl > 0.0) { paint = 1.0; paintCol = vec3(0.95, 0.72, 0.12); }
            // parking lane dividers (dashed)
            float d1 = abs(abs(u - 8.0) - 4.6);
            float dash = step(fract(v / 9.0), 0.4);
            if(d1 < 0.1 && dash > 0.5 && v > 6.0 && v < len - 6.0) { paint = 1.0; paintCol = vec3(0.9); }
            // edge lines
            if(abs(u - 0.45) < 0.1 || abs(u - 15.55) < 0.1) { paint = 1.0; paintCol = vec3(0.85); }
            // zebra crossings at ends
            float zc = (v < 4.2) ? 1.0 : ((v > len - 4.2) ? 1.0 : 0.0);
            if(zc > 0.5 && step(0.5, fract(u / 1.2)) > 0.5 && u > 0.8 && u < 15.2) { paint = 1.0; paintCol = vec3(0.93); }
            // stop lines
            if((abs(v - 4.8) < 0.22 && u > 8.0) || (abs(v - (len - 4.8)) < 0.22 && u < 8.0)) { paint = 1.0; paintCol = vec3(0.93); }
          }
          float wear = smoothstep(0.35, 0.75, fbm(vWPos2.xz * 1.7));
          diffuseColor.rgb = mix(diffuseColor.rgb, paintCol, paint * (0.95 - 0.55 * wear));
          puddle = smoothstep(0.5, 0.62, fbm(vWPos2.xz * 0.12 + 3.0)) * uWet;
          diffuseColor.rgb *= 1.0 - 0.35 * uWet;
        }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.55, paint);
        roughnessFactor = mix(roughnessFactor, 0.28, uWet);
        roughnessFactor = mix(roughnessFactor, 0.02, puddle);`);
  };
  m.customProgramCacheKey = () => 'road-v1';
  return m;
}

// Ground material with world-space UV scale (map repeats every `scale` metres) and wetness
export function createGroundMaterial(map, { scale = 4, color = 0xffffff, normalMap = null, roughness = 0.95, wetFactor = 1 } = {}) {
  const m = new THREE.MeshStandardMaterial({ map, color, roughness, normalMap });
  if (normalMap) m.normalScale = new THREE.Vector2(0.6, 0.6);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWet = U.uWet;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uWet;')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.3, uWet * ${wetFactor.toFixed(2)});`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        diffuseColor.rgb *= 1.0 - 0.3 * uWet * ${wetFactor.toFixed(2)};`);
  };
  m.customProgramCacheKey = () => 'ground-' + wetFactor;
  m.userData.uvScale = scale;
  return m;
}

// Foliage with wind sway (works with InstancedMesh)
export function createFoliageMaterial(alphaMap, color = 0xffffff) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.8, alphaMap: alphaMap || null, alphaTest: alphaMap ? 0.4 : 0, side: alphaMap ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = U.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          vec3 ip = vec3(0.0);
          #ifdef USE_INSTANCING
            ip = instanceMatrix[3].xyz;
          #endif
          float sway = sin(uTime * 1.3 + ip.x * 0.21 + ip.z * 0.17) * 0.5 + sin(uTime * 2.7 + ip.x) * 0.15;
          float k = max(0.0, position.y) * 0.035;
          transformed.x += sway * k;
          transformed.z += sway * k * 0.6;
        }`);
  };
  m.customProgramCacheKey = () => 'foliage-' + !!alphaMap;
  return m;
}
