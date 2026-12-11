// Automated playthrough of the full story using a test "autopilot" that
// teleports to objectives (gameplay itself is exercised by the simulation).
// Usage: npm run build && node scripts/mission-test.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const DIST = resolve('dist');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer(async (req, res) => {
  try {
    const p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    const file = p.endsWith('/') ? join(p, 'index.html') : p;
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' }); res.end(await readFile(file));
  } catch { res.writeHead(404); res.end(); }
}).listen(4322);

// low settings to keep software rendering fast
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.addInitScript(() => localStorage.setItem('solara-heat-settings-v1', JSON.stringify({ quality: 'low', renderScale: 0.5, shadows: 0, bloom: false, post: false, density: 0.6, drawDistance: 500 })));
await page.goto('http://localhost:4322/');
await page.waitForSelector('#menu:not(.hidden)', { timeout: 180000 });
await page.click('#btn-new');
await page.waitForTimeout(2500);

// autopilot step executed inside the page
const pilot = () => page.evaluate(() => {
  const g = window.__game, pl = g.player;
  if (g.hud.dialogState) { g.hud.dialogState.skip = true; return 'dialog'; }
  const m = g.missions.active;
  if (!m) return 'idle';
  const id = m.def.id;
  // kill hostiles when needed
  const obj = document.getElementById('objective').textContent;
  if (/Elimine/.test(obj)) for (const p of g.peds.list) if (p.kind === 'gang' && !p.dead) { pl.human.pos.set(p.h.pos.x + 3, p.h.pos.y, p.h.pos.z); g.peds.damage(p, 999, 'player'); return 'kill'; }
  if (/Despiste/.test(obj)) { g.police.clear('test'); return 'clear-police'; }
  if (/blindado/.test(obj)) { const b = g.vehicles.list.find((v) => v.bossCar); if (b) { b.damage(99999, 'player'); } return 'boss'; }
  if (/Pegue um/.test(obj) || (/Entre no|roube o/i.test(obj))) {
    const v = id === 'm1' ? g.garageCar : g.vehicles.list.find((x) => x.mission && x.type === 'sports' && !x.driver) || g.vehicles.list.find((x) => x.state === 'parked');
    if (v && !pl.vehicle) { pl.human.pos.set(v.pos.x + 2, v.pos.y, v.pos.z); pl.enterVehicle(v); }
    return 'enter';
  }
  if (/Pare o carro/.test(obj)) { if (pl.vehicle) { pl.vehicle.vel.set(0, 0, 0); pl.exitVehicle(); } return 'exit'; }
  const mk = [...g.markers.list].find((k) => k.blip === 'objective' && k.visible);
  if (mk) {
    if (pl.vehicle) { pl.vehicle.place(mk.x, mk.z, pl.vehicle.yaw); pl.vehicle.vel.set(0, 0, 0); }
    else { pl.human.pos.set(mk.x, mk.y, mk.z); }
    return 'goto ' + Math.round(mk.x) + ',' + Math.round(mk.z);
  }
  return 'wait';
});
const results = [];
const STORY = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'];
for (const id of STORY) {
  // start mission (m1 auto-starts)
  if (id !== 'm1') {
    await page.evaluate((id) => {
      const g = window.__game;
      const giver = g.missions.giverMarkers.find((m) => m.mission && m.mission.id === id);
      if (!giver) throw new Error('no giver for ' + id);
      if (giver.mission.needVehicle && !g.player.vehicle) { const v = g.garageCar; g.player.enterVehicle(v); }
      if (g.player.vehicle) g.player.vehicle.place(giver.x, giver.z, -Math.PI / 2); else g.player.human.pos.set(giver.x, giver.y, giver.z);
      g.player.health = 100;
      g.missions.start(giver.mission);
    }, id);
  }
  const t0 = Date.now();
  let last = '', status = 'timeout';
  while (Date.now() - t0 < 240000) {
    const s = await pilot();
    if (s !== last) { last = s; }
    await page.evaluate(() => { window.__game.player.health = 100; window.__game.simulate(0.4); });
    await page.waitForTimeout(60);
    const done = await page.evaluate((id) => window.__game.missions.done.has(id), id);
    if (done) { status = 'PASS'; break; }
    const failed = await page.evaluate(() => document.getElementById('mresult').className.includes('fail') && document.getElementById('mresult').classList.contains('show') ? document.getElementById('mresult').textContent : null);
    if (failed) { status = 'FAIL: ' + failed; break; }
  }
  if (status !== 'PASS') results.push('  debug: ' + JSON.stringify(await page.evaluate(() => { const g = window.__game; return { obj: document.getElementById('objective').textContent, pos: g.player.position.toArray().map(Math.round), inVeh: !!g.player.vehicle, cut: g.cutscene, frozen: g.player.frozen, waits: g.missions.active && g.missions.active.waits.length, pstate: g.player.state }; })));
  results.push(`${status === 'PASS' ? 'PASS' : 'FAIL'} ${id} (${((Date.now() - t0) / 1000).toFixed(0)} s) ${status === 'PASS' ? '' : status + ' last=' + last}`);
  await page.waitForTimeout(1500);
  if (status !== 'PASS') break;
}
const money = await page.evaluate(() => window.__game.economy.money);
console.log(results.join('\n'));
console.log('money at end:', money);
console.log('page errors:', errors.length ? errors.join('\n') : 'none');
await browser.close();
server.close();
