// In-game HUD: minimap, health/armor, money, wanted stars, weapon, speedometer,
// objectives, notifications, dialog subtitles, mission screens.
import { fmtMoney, clamp } from '../core/util.js';
import { N, roadCoord, HALF_ROAD, districtAt, POI, CITY_MIN, CITY_MAX, PIER, QUAY_X1, districtNameAt } from '../world/CityLayout.js';
import { WEAPONS } from '../actors/Player.js';

const $ = (id) => document.getElementById(id);
const DCOL = { R: '#2f4a33', C: '#4a4541', D: '#3b3f4a', I: '#4a4033', K: '#3d4148', P: '#2c5a2e', H: '#5a5045', L: '#5c5240' };

export class HUD {
  constructor(game) {
    this.game = game;
    this.root = $('hud');
    this.mm = $('minimap'); this.mctx = this.mm.getContext('2d');
    this.notes = [];
    this.moneyShown = 0;
    this.mapCanvas = this.renderMapImage(1024);
    this.promptEl = $('prompt');
    this.dialogState = null;
    window.addEventListener('keydown', (e) => {
      if (this.dialogState && (e.code === 'Space' || e.code === 'Enter')) this.dialogState.skip = true;
    });
  }
  show(v) { this.root.style.display = v ? 'block' : 'none'; }

  // Pre-render the city map (used by minimap & full map)
  renderMapImage(S) {
    const c = document.createElement('canvas'); c.width = c.height = S;
    const ctx = c.getContext('2d');
    const W = 1500, o = -750; // world span
    const k = S / W;
    const X = (x) => (x - o) * k, Z = (z) => (z - o) * k;
    // sea
    ctx.fillStyle = '#1b4f72'; ctx.fillRect(0, 0, S, S);
    // land (hills + city)
    ctx.fillStyle = '#3b5d36'; ctx.fillRect(0, 0, X(CITY_MAX + 16), Z(CITY_MAX + 16));
    // beach
    ctx.fillStyle = '#d8c58e';
    ctx.fillRect(X(QUAY_X1), Z(CITY_MAX + 8), X(560) - X(QUAY_X1), Z(560) - Z(CITY_MAX + 8));
    ctx.fillRect(X(CITY_MAX + 8), 0, X(560) - X(CITY_MAX + 8), Z(560));
    ctx.fillStyle = '#6b6b6b'; ctx.fillRect(X(CITY_MIN - 60), Z(CITY_MAX + 8), X(QUAY_X1) - X(CITY_MIN - 60), Z(540) - Z(CITY_MAX + 8));
    // blocks
    for (let bz = 0; bz < N; bz++) for (let bx = 0; bx < N; bx++) {
      ctx.fillStyle = DCOL[districtAt(bx, bz)] || '#444';
      ctx.fillRect(X(roadCoord(bx) + HALF_ROAD), Z(roadCoord(bz) + HALF_ROAD), (100 - HALF_ROAD * 2) * k, (100 - HALF_ROAD * 2) * k);
    }
    // roads
    ctx.fillStyle = '#d9d9d9';
    for (let i = 0; i <= N; i++) {
      ctx.fillRect(X(roadCoord(i) - HALF_ROAD), Z(CITY_MIN - HALF_ROAD), HALF_ROAD * 2 * k, (CITY_MAX - CITY_MIN + HALF_ROAD * 2) * k);
      ctx.fillRect(X(CITY_MIN - HALF_ROAD), Z(roadCoord(i) - HALF_ROAD), (CITY_MAX - CITY_MIN + HALF_ROAD * 2) * k, HALF_ROAD * 2 * k);
    }
    // pier
    ctx.fillStyle = '#8b6b4a'; ctx.fillRect(X(PIER.x - PIER.w / 2), Z(PIER.z0), PIER.w * k, (PIER.z1 - PIER.z0) * k);
    this.mapK = k; this.mapO = o; this.mapS = S;
    return c;
  }
  w2m(x, z) { return [(x - this.mapO) * this.mapK, (z - this.mapO) * this.mapK]; }

  // ------------------------------------------------------------------ per-frame
  update(dt) {
    const g = this.game, pl = g.player;
    // health / armor
    $('hp-fill').style.width = clamp(pl.health / pl.maxHealth, 0, 1) * 100 + '%';
    $('ar-fill').style.width = clamp(pl.armor / 100, 0, 1) * 100 + '%';
    $('ar-bar').style.opacity = pl.armor > 0 ? 1 : 0.25;
    // money (rolling)
    const m = g.economy.money;
    this.moneyShown += (m - this.moneyShown) * Math.min(1, dt * 6);
    if (Math.abs(m - this.moneyShown) < 1) this.moneyShown = m;
    $('money').textContent = fmtMoney(this.moneyShown);
    // wanted
    const w = g.police.wanted;
    const stars = $('stars');
    let html = '';
    for (let i = 0; i < 5; i++) html += `<span class="star ${i < w ? 'on' : ''} ${i < w && !g.police.seen ? 'blink' : ''}">★</span>`;
    if (stars._h !== html) { stars.innerHTML = html; stars._h = html; }
    // weapon
    const W = WEAPONS[pl.weapon], ws = pl.weapons[pl.weapon];
    const wtxt = W.melee ? `<span class="wname">${W.name}</span>` : `<span class="wname">${W.name}</span><span class="ammo">${ws.clip}<small>/${ws.ammo}</small></span>${pl.reloadT > 0 ? '<span class="reload">recarregando…</span>' : ''}`;
    if ($('weapon')._h !== wtxt) { $('weapon').innerHTML = wtxt; $('weapon')._h = wtxt; }
    $('weapon').style.display = pl.vehicle ? 'none' : 'flex';
    // clock & area
    $('clock').textContent = g.env.timeString();
    const area = districtNameAt(pl.position.x, pl.position.z);
    if (area !== this.lastArea) { this.lastArea = area; this.areaToast(area); }
    // speedometer
    const v = pl.vehicle;
    $('speedo').style.display = v ? 'block' : 'none';
    if (v) {
      const kmh = Math.round(v.speed * 3.6);
      $('spd-num').textContent = kmh;
      const frac = clamp(kmh / 260, 0, 1);
      $('spd-arc').style.strokeDashoffset = 283 - frac * 212;
      $('spd-gear').textContent = v.forwardSpeed < -0.5 ? 'R' : v.speed < 0.5 ? 'N' : v.gear;
      $('spd-health').style.width = clamp(v.health / v.maxHealth, 0, 1) * 100 + '%';
      $('spd-nitro').style.width = (v.upg.nitro ? v.nitro * 100 : 0) + '%';
      $('spd-name').textContent = v.spec.name;
    }
    // crosshair
    const aimVis = !pl.vehicle && (pl.aiming || pl.weapon !== 'fists') && pl.state === 'foot';
    $('crosshair').style.opacity = aimVis ? (pl.aiming ? 1 : 0.45) : 0;
    this.drawMinimap();
    // notifications decay
    this.notes = this.notes.filter((n) => { n.t -= dt; if (n.t <= 0) { n.el.classList.add('out'); setTimeout(() => n.el.remove(), 400); return false; } return true; });
    if (this.hitT > 0) { this.hitT -= dt; if (this.hitT <= 0) $('hitmarker').classList.remove('show'); }
    if (this.bossV) $('boss-fill').style.width = clamp(this.bossV.health / this.bossV.maxHealth, 0, 1) * 100 + '%';
    // low health vignette
    $('damage-vignette').style.opacity = Math.max(this.dmgFlash || 0, pl.health < 30 ? 0.35 + Math.sin(performance.now() / 300) * 0.1 : 0);
    this.dmgFlash = Math.max(0, (this.dmgFlash || 0) - dt * 1.5);
    // fps
    if (g.settings.data.showFps) $('fps').textContent = `${g.fps.toFixed(0)} FPS · ${g.renderer.info.render.calls} draws`;
    $('fps').style.display = g.settings.data.showFps ? 'block' : 'none';
  }

  drawMinimap() {
    const g = this.game, ctx = this.mctx, S = this.mm.width;
    const pl = g.player, p = pl.position;
    const rotate = g.settings.data.minimapRotate;
    const camYaw = g.player.cam.yaw + Math.PI;
    const zoom = pl.vehicle ? 1.1 + clamp(pl.vehicle.speed / 40, 0, 1) * 0.8 : 1.1; // world metres per pixel scale
    const scale = this.mapK / zoom * 2.2 * (S / 200);
    ctx.save();
    ctx.clearRect(0, 0, S, S);
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#1b4f72'; ctx.fillRect(0, 0, S, S);
    ctx.translate(S / 2, S / 2);
    if (rotate) ctx.rotate(camYaw + Math.PI);
    const k = scale / this.mapK;
    const [mx, mz] = this.w2m(p.x, p.z);
    ctx.scale(k, k);
    ctx.translate(-mx, -mz);
    ctx.drawImage(this.mapCanvas, 0, 0);
    // police search area
    if (g.police.wanted > 0) {
      const [sx, sz] = this.w2m(g.police.lastSeen.x, g.police.lastSeen.z);
      ctx.fillStyle = `rgba(${Math.sin(performance.now() / 150) > 0 ? '255,40,40' : '40,80,255'},0.18)`;
      ctx.beginPath(); ctx.arc(sx, sz, g.police.searchRadius * this.mapK, 0, 7); ctx.fill();
    }
    // GPS route to waypoint/objective
    const tgt = this.routeTarget();
    if (tgt) {
      const route = g.vehicles.roads.routeNodes(g.vehicles.roads.nearestNode(p.x, p.z), g.vehicles.roads.nearestNode(tgt.x, tgt.z));
      ctx.strokeStyle = tgt.color || '#ffd23f'; ctx.lineWidth = 3.2 / k; ctx.lineJoin = 'round'; ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.moveTo(...this.w2m(p.x, p.z));
      for (const [i, j] of route) ctx.lineTo(...this.w2m(roadCoord(i), roadCoord(j)));
      ctx.lineTo(...this.w2m(tgt.x, tgt.z));
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    ctx.restore();
    // blips (drawn in screen space so they don't rotate)
    const toScreen = (x, z) => {
      let dx = (x - p.x) * scale, dz = (z - p.z) * scale;
      if (rotate) { const a = camYaw + Math.PI, c = Math.cos(a), s = Math.sin(a); const rx = dx * c - dz * s, rz = dx * s + dz * c; dx = rx; dz = rz; }
      return [S / 2 + dx, S / 2 + dz];
    };
    const R = S / 2 - 10;
    const blip = (x, z, color, txt = null, size = 6, clampEdge = true) => {
      let [bx, bz] = toScreen(x, z);
      const dx = bx - S / 2, dz = bz - S / 2, d = Math.hypot(dx, dz);
      if (d > R) { if (!clampEdge) return; bx = S / 2 + dx / d * R; bz = S / 2 + dz / d * R; }
      ctx.fillStyle = color; ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bx, bz, size, 0, 7); ctx.fill(); ctx.stroke();
      if (txt) { ctx.fillStyle = '#000'; ctx.font = `bold ${size * 1.4}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, bx, bz + 0.5); }
    };
    // static POIs
    for (const k2 of ['safehouse', 'oficina', 'hospital', 'police', 'arsenal']) {
      const q = POI[k2];
      blip(q.x, q.z, q.color, { safehouse: '⌂', oficina: 'O', hospital: 'H', police: 'P', arsenal: 'A' }[k2], 6, false);
    }
    for (const mk of g.markers.list) {
      if (!mk.visible) continue;
      if (mk.blip === 'mission') blip(mk.x, mk.z, '#ffd23f', mk.iconText || 'M', 8);
      else if (mk.blip === 'objective') blip(mk.x, mk.z, mk.color, null, 6);
      else if (mk.blip === 'job') blip(mk.x, mk.z, mk.color, '$', 6, false);
      else if (mk.blip === 'property') blip(mk.x, mk.z, '#38bdf8', '$', 5, false);
    }
    if (this.waypoint) blip(this.waypoint.x, this.waypoint.z, '#e879f9', '✦', 7);
    // police & hostiles
    for (const v of g.police.cars) blip(v.pos.x, v.pos.z, Math.sin(performance.now() / 120) > 0 ? '#ef4444' : '#3b82f6', null, 4, false);
    for (const ped of g.peds.list) if ((ped.kind === 'cop' || ped.kind === 'gang') && ped.state === 'combat' && !ped.dead) blip(ped.h.pos.x, ped.h.pos.z, ped.kind === 'cop' ? '#60a5fa' : '#ef4444', null, 3, false);
    for (const v of g.vehicles.list) if (v.bossCar || v.racer) blip(v.pos.x, v.pos.z, '#ef4444', null, 5);
    // player arrow
    ctx.save();
    ctx.translate(S / 2, S / 2);
    const yaw = pl.vehicle ? pl.vehicle.yaw : pl.human.yaw;
    ctx.rotate(rotate ? camYaw - yaw : Math.PI - yaw);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(6, 7); ctx.lineTo(0, 3); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // north indicator
    if (rotate) { const [nx, nz] = toScreen(p.x, p.z - 1000); const dx = nx - S / 2, dz = nz - S / 2, d = Math.hypot(dx, dz); ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('N', S / 2 + dx / d * (R + 2), S / 2 + dz / d * (R + 2) + 4); }
  }
  routeTarget() {
    if (this.waypoint) return this.waypoint;
    for (const mk of this.game.markers.list) if (mk.blip === 'objective' && mk.visible) return mk;
    return null;
  }

  // ------------------------------------------------------------------ events
  notify(text, t = 2.5) {
    const el = document.createElement('div');
    el.className = 'note'; el.innerHTML = text;
    $('notes').appendChild(el);
    this.notes.push({ el, t });
    if (this.notes.length > 4) { const n = this.notes.shift(); n.el.remove(); }
  }
  hint(text, t = 6) {
    const el = $('hint'); el.innerHTML = text; el.classList.add('show');
    clearTimeout(this._hintT); this._hintT = setTimeout(() => el.classList.remove('show'), t * 1000);
  }
  prompt(html) {
    if (html === this._prompt) return;
    this._prompt = html;
    this.promptEl.innerHTML = html || ''; this.promptEl.classList.toggle('show', !!html);
  }
  objective(html) {
    const el = $('objective');
    if (!html) { el.classList.remove('show'); el._h = null; return; }
    if (el._h === html) return;
    el._h = html; el.innerHTML = html; el.classList.add('show');
  }
  timer(sec, label) {
    const el = $('mtimer');
    if (sec === null || sec === undefined) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    const s = Math.max(0, sec);
    el.innerHTML = `${label || 'Tempo'} <b>${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}</b>`;
    el.classList.toggle('urgent', s < 15);
  }
  areaToast(name) { const el = $('area'); el.textContent = name; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); }
  radio(name) { const el = $('radio'); el.textContent = '📻 ' + name; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); }
  crime(label) { this.notify(`<span class="crime">⚠ ${label}</span>`, 2.5); }
  wantedFlash() { const el = $('stars'); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  flashDamage(a) { this.dmgFlash = Math.min(0.8, (this.dmgFlash || 0) + a / 30); }
  hitmarker(kill) { const el = $('hitmarker'); el.classList.add('show'); el.classList.toggle('kill', !!kill); this.hitT = 0.15; }
  big(text, t = 1) { const el = $('bigtext'); el.textContent = text; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); clearTimeout(this._bigT); this._bigT = setTimeout(() => el.classList.remove('show'), t * 1000); }
  drift(score, mul) {
    const el = $('drift');
    if (!score) { el.classList.remove('show'); return; }
    el.classList.add('show');
    el.innerHTML = `DRIFT <b>${score}</b> <span>x${mul.toFixed(1)}</span>`;
  }
  stunt(title, air, dist, bonus) {
    const el = $('stunt');
    el.innerHTML = `<div class="st-title">${title}</div><div class="st-row">${air.toFixed(2)}s no ar · ${dist.toFixed(0)} m</div><div class="st-cash">+${fmtMoney(bonus)}</div>`;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  }
  bossBar(v, name) {
    this.bossV = v;
    $('boss').style.display = v ? 'block' : 'none';
    if (v) $('boss-name').textContent = name;
  }
  missionStart(title, desc) {
    const el = $('mstart');
    el.innerHTML = `<div class="ms-k">MISSÃO</div><div class="ms-t">${title}</div><div class="ms-d">${desc || ''}</div>`;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  }
  missionPassed(title, reward) {
    const el = $('mresult');
    el.className = 'pass';
    el.innerHTML = `<div class="mr-k">MISSÃO CONCLUÍDA</div><div class="mr-t">${title}</div><div class="mr-r">+${fmtMoney(reward)}</div>`;
    void el.offsetWidth; el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 4200);
  }
  missionFailed(title, reason) {
    const el = $('mresult');
    el.className = 'fail';
    el.innerHTML = `<div class="mr-k">MISSÃO FALHOU</div><div class="mr-t">${title}</div><div class="mr-d">${reason}</div>`;
    void el.offsetWidth; el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 4200);
  }
  // cinematic dialog with letterbox
  dialog(lines, ctx) {
    const g = this.game;
    return new Promise((resolve) => {
      const box = $('dialog');
      document.body.classList.add('cinematic');
      g.cutscene = true;
      let i = 0;
      const st = { skip: false, close: () => { finish(); } };
      this.dialogState = st;
      const finish = () => {
        this.dialogState = null;
        box.classList.remove('show');
        document.body.classList.remove('cinematic');
        g.cutscene = false;
        resolve();
      };
      const next = () => {
        if (ctx && ctx.aborted) return finish();
        if (i >= lines.length) return finish();
        const l = lines[i++];
        box.innerHTML = `<span class="who">${l.who}</span><span class="txt"></span><span class="skip">ESPAÇO ▸</span>`;
        box.classList.add('show');
        const txt = box.querySelector('.txt');
        let c = 0; st.skip = false;
        const full = l.text;
        const type = () => {
          if (ctx && ctx.aborted) return finish();
          if (st.skip) { txt.textContent = full; c = full.length; st.skip = false; }
          else { c += 2; txt.textContent = full.slice(0, c); if (c % 6 === 0) g.audio.playUI('typewriter'); }
          if (c < full.length) setTimeout(type, 22);
          else {
            const hold = 1200 + full.length * 38;
            let waited = 0;
            const w = () => { if (st.skip || waited >= hold) { st.skip = false; next(); } else { waited += 50; setTimeout(w, 50); } };
            w();
          }
        };
        type();
      };
      next();
    });
  }
  dialogClose() { if (this.dialogState) this.dialogState.close(); }
}
