// Pure-data description of Porto Solara: road grid, districts, points of interest.
// Everything geometric is derived from these constants so gameplay systems
// (traffic, peds, missions, minimap) share the exact same map.

export const N = 10;            // blocks per axis
export const P = 100;           // road pitch (m)
export const ORIGIN = -500;     // coordinate of road 0
export const ROAD_W = 16;       // asphalt width
export const HALF_ROAD = ROAD_W / 2;
export const SIDEWALK = 3.5;
export const LANE_OFF = 3.0;    // traffic lane offset from road centre
export const PARK_OFF = 6.4;    // parked-car lane offset
export const CITY_MIN = ORIGIN;
export const CITY_MAX = ORIGIN + N * P; // 500
export const WORLD_LIMIT = 760;
export const WATER_Y = -0.55;

export const roadCoord = (i) => ORIGIN + i * P;
export const blockCenter = (b) => ORIGIN + b * P + P / 2;
export const blockInner = (b) => [ORIGIN + b * P + HALF_ROAD + SIDEWALK, ORIGIN + (b + 1) * P - HALF_ROAD - SIDEWALK];

// District map, rows = bz (north -> south), cols = bx (west -> east)
// R residential  C commercial  D downtown  I industrial  K docks
// P park  H beach-front hotels  L landmark plaza
const MAP = [
  'RRRRPRRRRR',
  'RRRCCCRRPR',
  'IRCCCCCRRR',
  'IICDDDCCRR',
  'IICDLDDCRC',
  'IICDDDDCCC',
  'IICCDDCCPC',
  'KKCCCCCCCH',
  'KKKCPCHHHH',
  'KKKHHHHHHH',
];
export const DISTRICT_NAMES = {
  R: 'Jardim Aurora', C: 'Centro Velho', D: 'Distrito Solar', I: 'Vila Ferrugem',
  K: 'Porto Ferro', P: 'Parque das Palmas', H: 'Orla Dourada', L: 'Praça do Sol',
};
export const DISTRICT_AREA = { R: 'residential', C: 'commercial', D: 'downtown', I: 'industrial', K: 'industrial', P: 'park', H: 'beach', L: 'downtown' };

export function districtAt(bx, bz) {
  if (bx < 0 || bz < 0 || bx >= N || bz >= N) return null;
  return MAP[bz][bx];
}
export function blockOf(x, z) {
  return [Math.floor((x - ORIGIN) / P), Math.floor((z - ORIGIN) / P)];
}
export function districtNameAt(x, z) {
  if (z > CITY_MAX + 6) return x < -200 ? 'Cais do Porto Ferro' : 'Praia Dourada';
  if (x > CITY_MAX + 6) return 'Costa do Farol';
  if (x < CITY_MIN - 6 || z < CITY_MIN - 6) return 'Serra Verde';
  const [bx, bz] = blockOf(x, z);
  const d = districtAt(Math.min(N - 1, Math.max(0, bx)), Math.min(N - 1, Math.max(0, bz)));
  return DISTRICT_NAMES[d] || 'Porto Solara';
}
export function areaTypeAt(x, z) {
  if (z > CITY_MAX + 6 || x > CITY_MAX + 6) return 'beach';
  if (x < CITY_MIN - 6 || z < CITY_MIN - 6) return 'park';
  const [bx, bz] = blockOf(x, z);
  const d = districtAt(Math.min(N - 1, Math.max(0, bx)), Math.min(N - 1, Math.max(0, bz)));
  return DISTRICT_AREA[d] || 'commercial';
}

// Is (x,z) on asphalt?
export function onRoad(x, z) {
  const fx = ((x - ORIGIN) % P + P) % P;
  const fz = ((z - ORIGIN) % P + P) % P;
  const inX = fx < HALF_ROAD || fx > P - HALF_ROAD;
  const inZ = fz < HALF_ROAD || fz > P - HALF_ROAD;
  const inside = x > CITY_MIN - HALF_ROAD && x < CITY_MAX + HALF_ROAD && z > CITY_MIN - HALF_ROAD && z < CITY_MAX + HALF_ROAD;
  return inside && (inX || inZ);
}
export function nearestRoadIndex(v) {
  return Math.max(0, Math.min(N, Math.round((v - ORIGIN) / P)));
}

// Docks quay: south of the docks district, concrete apron until the water.
export const QUAY_X1 = -200; // docks extend west of this
export const QUAY_Z = 540;   // quay edge (water beyond)
export const PIER = { x: 150, z0: 506, z1: 660, w: 10, h: 1.6 };

// --- Points of interest -----------------------------------------------------
// pos = where the interaction marker sits; all on sidewalks / lots.
export const POI = {
  safehouse:   { name: 'Esconderijo — Jardim Aurora', x: -262, z: -310, blip: 'house', color: '#4ade80' },
  garage:      { name: 'Garagem do Esconderijo', x: -232, z: -310, blip: 'garage', color: '#4ade80' },
  bar:         { name: 'Bar Maré Alta', x: 130, z: 490, blip: 'M', color: '#f472b6' },
  oficina:     { name: 'Oficina Neon', x: -150, z: 210, blip: 'spray', color: '#22d3ee' },
  hospital:    { name: 'Hospital Santa Luz', x: 250, z: -190, blip: 'H', color: '#f87171' },
  police:      { name: 'Delegacia 9ª DP', x: -250, z: 10, blip: 'P', color: '#60a5fa' },
  arsenal:     { name: 'Arsenal Tropical', x: 350, z: 10, blip: 'gun', color: '#fb923c' },
  courier:     { name: 'Solara Express (Entregas)', x: 50, z: -290, blip: '$', color: '#facc15' },
  raceStart:   { name: 'Corrida da Orla', x: 300, z: 500, blip: 'flag', color: '#a78bfa' },
};

// Properties the player can buy for passive income
export const PROPERTIES = [
  { id: 'lanchonete', name: 'Lanchonete Coco Bravo', x: -50, z: 210, price: 9000, income: 450 },
  { id: 'lavajato', name: 'Lava-Jato Espuma', x: -350, z: -210, price: 16000, income: 800 },
  { id: 'boate', name: 'Boate Eclipse', x: 250, z: 110, price: 32000, income: 1700 },
  { id: 'hotel', name: 'Hotel Flamingo Rosa', x: 450, z: 390, price: 60000, income: 3200 },
];

// Hidden collectibles: "Selos do Sol"
export const COLLECTIBLES = [
  [-480, -480], [-150, -462], [52, -412], [338, -488], [478, -338], [-462, -250],
  [-50, -150], [150, -40], [262, -262], [-338, 38], [450, 50], [-150, 150],
  [62, 262], [338, 238], [-450, 450], [-262, 530], [150, 652], [420, 560],
  [585, 300], [-580, -100], [-50, 40], [262, 150], [-250, -50], [560, 560],
].map(([x, z], i) => ({ id: i, x, z }));

// Stunt ramps: wedge rising along (sin rot, cos rot)
export const RAMPS = [
  { x: 200, z: 530, rot: Math.PI / 2, len: 10, w: 6, h: 2.8 },
  { x: -300, z: 522, rot: -Math.PI / 2, len: 10, w: 6, h: 2.8 },
  { x: -50, z: 350, rot: Math.PI, len: 9, w: 5, h: 2.4 },
  { x: 350, z: -350, rot: Math.PI / 2, len: 10, w: 5, h: 2.6 },
  { x: -450, z: 50, rot: 0, len: 9, w: 5, h: 2.3 },
  { x: -580, z: 200, rot: Math.PI, len: 10, w: 6, h: 3.0 },
];

// Areas used by scripted missions: kept free of buildings by the city generator.
export const MISSION_SPOTS = [
  { x: -350, z: -55, r: 22 },   // Corvos hangout (Bico de Corvo)
  { x: -430, z: 516, r: 14 },   // Raio GT on the docks (Ferro-Velho)
  { x: 150, z: 560, r: 6 },     // pier drop-off
  { x: -150, z: 202, r: 8 },    // Oficina Neon forecourt
];
