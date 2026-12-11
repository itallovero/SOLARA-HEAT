// Automated systems test: shooting, melee, wanted level, vehicle explosion,
// arrest + respawn, death + respawn, sinking car + swimming, shop/pause panels,
// talking to pedestrians. Usage: npm run build && node scripts/systems-test.mjs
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
}).listen(4323);
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
const errs=[]; page.on('pageerror', (e) => errs.push(e.message + ' ' + e.stack));
page.on('console', (m) => { if (m.type()==='error') errs.push(m.text()); });
await page.addInitScript(() => localStorage.setItem('solara-heat-settings-v1', JSON.stringify({ quality: 'low', renderScale: 0.5, shadows: 0, bloom: false, post: false, density: 0.8, drawDistance: 500 })));
await page.goto('http://localhost:4323/');
await page.waitForSelector('#menu:not(.hidden)', { timeout: 180000 });
await page.click('#btn-new');
await page.waitForTimeout(1500);
const r = await page.evaluate(async () => {
  const g = window.__game, pl = g.player, out = {};
  g.missions.cancel('t'); g.simulate(0.5);
  pl.human.pos.set(-150, 0.15, -190); g.populateWorld(); g.simulate(1);
  // shoot nearest ped
  pl.giveWeapon('pistol', 30); pl.weapon = 'pistol';
  const ped = g.peds.list.find(p => p.kind==='civ');
  ped.h.pos.set(pl.human.pos.x, ped.h.pos.y, pl.human.pos.z + 8); ped.state='idle'; ped.timer=99;
  g.camera.position.set(pl.human.pos.x, 1.6, pl.human.pos.z - 3); g.camera.lookAt(ped.h.pos.x, 1.1, ped.h.pos.z);
  const h0 = ped.health;
  for (let i=0;i<4;i++) g.combat.playerShoot(pl, { ...{dmg:30, spread:0, range:140, sound:'gunshot_pistol'} });
  out.pedHealth = [h0, ped.health, ped.state]; out.wanted = g.police.wanted;
  g.simulate(1);
  // melee
  const p2 = g.peds.list.find(p => p.kind==='civ' && p!==ped && !p.dead); p2.h.pos.set(pl.human.pos.x, 0.15, pl.human.pos.z+1); pl.human.yaw=0; g.combat.melee(pl, pl.human);
  await new Promise(r=>setTimeout(r,300)); out.melee = [p2.health, p2.state];
  // explode a car
  const car = g.vehicles.list.find(v=>v.state==='ai' || v.state==='parked');
  car.damage(5000, 'player'); for (let i=0;i<150;i++) g.simulate(0.034);
  out.car = [car.state, car.health];
  // police + bust
  g.police.setWanted(1); pl.weapon='fists';
  const cop = g.peds.spawnHostile('cop', pl.human.pos.x+1.5, pl.human.pos.z);
  for (let i=0;i<60;i++) { pl.vel.set(0,0,0); g.simulate(0.05); if (pl.state==='busted') break; }
  out.busted = pl.state;
  await new Promise(r=>setTimeout(r,4600));
  out.afterBust = [pl.state, g.police.wanted, Math.round(pl.position.x), Math.round(pl.position.z)];
  // death
  pl.damage(500, 'test'); out.dead = pl.state;
  await new Promise(r=>setTimeout(r,4600)); g.simulate(0.5);
  out.afterDeath = [pl.state, pl.health];
  // drown car
  const v = g.garageCar; pl.human.pos.set(v.pos.x+2,0.15,v.pos.z); pl.enterVehicle(v); v.place(300, 600, 0); for (let i=0;i<120;i++) g.simulate(0.05);
  out.water = [v.state, !!pl.vehicle, pl.swimming];
  // shops/panels open/close
  g.ui.openArsenal(); g.ui.closePanel(); g.ui.openOficina(g.garageCar); g.ui.closePanel(); g.ui.openSafehouse(); g.ui.closePanel(); g.ui.openPause('stats'); g.ui.openPause('missions'); g.ui.openPause('settings'); g.ui.openPause('map'); g.ui.closePanel();
  out.panels = 'ok';
  pl.human.pos.set(-150,0.15,-190); g.populateWorld(); g.simulate(1); const q = g.peds.list.find(p=>p.kind==='civ'&&p.state==='walk'); q.h.pos.set(pl.human.pos.x+1, q.h.pos.y, pl.human.pos.z); g.police.clear(); out.talk = g.peds.talk(pl); out.talkState = q.state;
  return out;
});
console.log(JSON.stringify(r)); console.log('errors:', errs.length ? errs.join('\n') : 'none');
await browser.close();
server.close();
