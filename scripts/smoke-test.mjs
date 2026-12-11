// Automated smoke test: boots the production build in headless Chromium, starts a
// new game, drives around, and records console errors + screenshots.
// Usage: npm run build && node scripts/smoke-test.mjs [outDir]
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const OUT = resolve(process.argv[2] || 'docs/screenshots');
const DIST = resolve('dist');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };

const server = createServer(async (req, res) => {
  try {
    const p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    const file = p.endsWith('/') ? join(p, 'index.html') : p;
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
}).listen(4321);

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
const results = [];
const step = async (name, fn) => {
  const t = Date.now();
  try { await fn(); results.push(`PASS ${name} (${Date.now() - t} ms)`); }
  catch (e) { results.push(`FAIL ${name}: ${e.message}`); }
};
const shot = (n) => page.screenshot({ path: join(OUT, n + '.jpg'), type: 'jpeg', quality: 86 });
const ev = (f, a) => page.evaluate(f, a);
// Software-GL (SwiftShader) renders only a few frames per second, so gameplay is
// advanced deterministically with game.simulate() while the key is held down.
const hold = async (key, ms) => { await page.keyboard.down(key); await ev((s) => window.__game.simulate(s), ms / 1000); await page.keyboard.up(key); };
const sim = (s) => ev((x) => window.__game.simulate(x), s);

await step('load + menu', async () => {
  await page.goto('http://localhost:4321/', { waitUntil: 'load' });
  await page.waitForSelector('#menu:not(.hidden)', { timeout: 180000 });
  await page.waitForTimeout(2500);
  await shot('01-menu');
});
await step('new game', async () => {
  await page.click('#btn-new');
  await page.waitForTimeout(4000);
  const ok = await ev(() => window.__game.started && !window.__game.paused);
  if (!ok) throw new Error('game not started');
  await shot('02-intro-dialog');
});
await step('dialog skip + walk', async () => {
  for (let i = 0; i < 40 && await ev(() => window.__game.cutscene); i++) { await page.keyboard.press('Enter'); await page.waitForTimeout(250); }
  const before = await ev(() => window.__game.player.position.clone());
  await hold('KeyW', 1500);
  const after = await ev(() => window.__game.player.position.clone());
  const d = Math.hypot(after.x - before.x, after.z - before.z);
  results.push(`  walked ${d.toFixed(2)} m`);
  if (d < 1) throw new Error('player did not move');
  await shot('03-on-foot');
});
await step('enter vehicle + drive', async () => {
  await ev(() => { const g = window.__game; const v = g.garageCar; g.player.human.pos.set(v.pos.x + 2.5, v.pos.y, v.pos.z); });
  await page.waitForTimeout(300);
  await page.keyboard.down('KeyF'); await sim(0.05); await page.keyboard.up('KeyF');
  await sim(1);
  const inCar = await ev(() => !!window.__game.player.vehicle);
  if (!inCar) throw new Error('could not enter vehicle');
  await hold('KeyW', 2500);
  const sp = await ev(() => window.__game.player.vehicle.speed);
  results.push(`  speed after 2.5s throttle: ${(sp * 3.6).toFixed(0)} km/h`);
  if (sp < 3) throw new Error('vehicle did not accelerate');
  await shot('04-driving');
});
await step('traffic + peds populated', async () => {
  await sim(8);
  const n = await ev(() => ({ cars: window.__game.vehicles.list.length, peds: window.__game.peds.list.length, ai: window.__game.vehicles.list.filter((v) => v.state === 'ai').length }));
  results.push(`  vehicles=${n.cars} (ai traffic=${n.ai}) peds=${n.peds}`);
  if (n.ai < 3 || n.peds < 3) throw new Error('world not populated');
});
await step('wanted level + police spawn', async () => {
  await ev(() => window.__game.police.setWanted(2));
  await sim(12);
  await page.waitForTimeout(1500);
  const n = await ev(() => ({ w: window.__game.police.wanted, cars: window.__game.police.cars.length }));
  results.push(`  wanted=${n.w} police cars=${n.cars}`);
  if (n.cars < 1) throw new Error('no police responded');
  await shot('05-police');
  await ev(() => window.__game.police.clear());
});
await step('night + rain visuals', async () => {
  await ev(() => { const g = window.__game; g.env.hour = 21.5; g.env.setWeather('rain'); g.env.cur.rain = 0.8; g.env.wet = 0.8; });
  await page.waitForTimeout(2500);
  await shot('06-night-rain');
  await ev(() => { const g = window.__game; g.env.hour = 18.2; g.env.setWeather('clear'); g.env.cur.rain = 0; g.env.wet = 0; });
});
await step('save + reload + continue', async () => {
  await ev(() => { window.__game.economy.money = 12345; window.__game.missions.done.add('m1'); window.__game.save(); });
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#menu:not(.hidden)', { timeout: 180000 });
  const can = await ev(() => !document.getElementById('btn-continue').disabled);
  if (!can) throw new Error('continue disabled after save');
  await page.click('#btn-continue');
  await page.waitForTimeout(2500);
  const money = await ev(() => window.__game.economy.money);
  results.push(`  money after reload: ${money}`);
  if (money !== 12345) throw new Error('save data not restored');
  await shot('07-after-reload');
});
await step('performance sample', async () => {
  await page.waitForTimeout(4000);
  const s = await ev(() => { const g = window.__game; g.renderer.info.reset(); g.renderer.render(g.scene, g.camera); return { fps: g.fps, calls: g.renderer.info.render.calls, tris: g.renderer.info.render.triangles }; });
  results.push(`  headless software-GL (SwiftShader, no GPU) fps=${s.fps.toFixed(1)} main-pass drawCalls=${s.calls} triangles=${s.tris}`);
});

console.log(results.join('\n'));
console.log('\nConsole errors/warnings (' + errors.length + '):\n' + errors.slice(0, 40).join('\n'));
await browser.close();
server.close();
