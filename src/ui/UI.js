// Menus & panels: main menu, pause (map / missions / stats / settings / controls),
// shops (Arsenal Tropical, Oficina Neon), safehouse, death overlay, ending.
import { fmtMoney } from '../core/util.js';
import { SaveGame, PRESETS } from '../core/Settings.js';
import { WEAPONS } from '../actors/Player.js';
import { STORY } from '../systems/Missions.js';
import { COLLECTIBLES, PROPERTIES, RAMPS, POI } from '../world/CityLayout.js';
import { CAR_COLORS } from '../vehicles/VehicleModels.js';

const $ = (id) => document.getElementById(id);

const CONTROLS = [
  ['Mover', 'W A S D'], ['Correr / Nitro', 'Shift'], ['Andar devagar', 'Alt / C'], ['Pular / Freio de mão', 'Espaço'],
  ['Entrar / sair de veículo', 'F'], ['Interagir / iniciar missão / falar com pedestres', 'E'], ['Mirar', 'Botão direito'], ['Atirar / socar', 'Botão esquerdo'],
  ['Trocar arma', 'Roda / 1-4'], ['Recarregar / próxima rádio', 'R'], ['Rádio anterior', 'Q'], ['Buzina', 'H'],
  ['Olhar para trás (carro)', 'C'], ['Sirene (viatura)', 'G'], ['Mapa', 'M'], ['Pausa', 'Esc / P'], ['Modo foto', 'F2'], ['Pular diálogo', 'Espaço / Enter'],
];

export class UI {
  constructor(game) {
    this.game = game;
    this.panelOpen = false;
    this.mode = null;
    this.tips = [
      'Dica: drifts com o freio de mão rendem dinheiro — mantenha o carro de lado!',
      'Dica: a Oficina Neon apaga seu nível de procurado se a polícia não estiver te vendo.',
      'Dica: os 24 Selos do Sol estão espalhados pela cidade, praia, píer e serra.',
      'Dica: propriedades compradas rendem dinheiro todo dia às 8h.',
      'Dica: saia da área de busca (círculo no mapa) para despistar a polícia.',
      'Dica: rampas amarelas escondidas rendem saltos únicos e bônus em dinheiro.',
      'Dica: as rádios são geradas proceduralmente — nenhuma música se repete igual.',
    ];
    $('load-tip').textContent = this.tips[Math.floor(Math.random() * this.tips.length)];
    window.addEventListener('keydown', (e) => this.onKey(e));
    $('clicklock').addEventListener('click', () => game.input.requestLock());
    game.input.onLockChange = (locked) => this.onLock(locked);
  }

  // ------------------------------------------------------------------ main menu
  showMenu() {
    const g = this.game;
    $('loading').classList.add('hidden');
    $('menu').classList.remove('hidden');
    $('btn-continue').disabled = !SaveGame.exists();
    const click = (id, fn) => { const b = $(id); b.onclick = () => { g.audio.init(); g.audio.playUI('confirm'); fn(); }; b.onmouseenter = () => g.audio.playUI('hover'); };
    click('btn-continue', () => this.startGame(false));
    click('btn-new', () => { if (SaveGame.exists() && !confirm('Começar um novo jogo apaga o progresso salvo. Continuar?')) return; this.startGame(true); });
    click('btn-settings', () => this.openPause('settings', true));
    click('btn-controls', () => this.openPause('controls', true));
    click('btn-credits', () => this.openPause('credits', true));
    // cinematic orbit around the city
    let t = 0;
    g.menuCam = (dt) => {
      t += dt * 0.03;
      const r = 260;
      g.camera.position.set(Math.cos(t) * r + 60, 85 + Math.sin(t * 2) * 15, Math.sin(t) * r + 120);
      g.camera.lookAt(0, 30, 60);
    };
    g.env.hour = 18.4;
  }
  async startGame(fresh) {
    const g = this.game;
    await g.audio.init();
    g.menuCam = null;
    $('menu').classList.add('hidden');
    $('hud').style.display = 'block';
    g.hud.show(true);
    if (fresh) g.newGame(); else g.continueGame();
    g.setPaused(false);
    g.input.requestLock();
    this.newsTicker();
    g.hud.hint('<b>WASD</b> move · <b>Mouse</b> câmera · <b>F</b> entra no carro · <b>E</b> interage · <b>M</b> mapa · <b>Esc</b> pausa', 9);
  }

  onLock(locked) {
    const g = this.game;
    if (!g.started) return;
    $('clicklock').classList.toggle('hidden', locked || this.panelOpen || g.paused);
    if (!locked && !this.panelOpen && !g.paused && !this.photo) this.openPause('map');
  }

  onKey(e) {
    const g = this.game;
    if (!g.started) return;
    if (e.key && e.key.length === 1) { this.cheatBuf = ((this.cheatBuf || '') + e.key.toUpperCase()).slice(-12); this.checkCheats(); }
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (this.panelOpen) { if (performance.now() - this.openedAt > 350) this.closePanel(); }
      else if (e.code === 'KeyP' || !g.input.locked) this.openPause('map');
    } else if (e.code === 'KeyM' && !this.panelOpen) this.openPause('map');
    else if (e.code === 'F2') { e.preventDefault(); this.togglePhoto(); }
  }

  // Easter eggs: secret codes typed during gameplay
  checkCheats() {
    const g = this.game, b = this.cheatBuf;
    const hit = (code) => b.endsWith(code) && (this.cheatBuf = '', true);
    g.cheats = g.cheats || {};
    if (hit('SOLZAO')) { g.economy.add(10000); g.hud.notify('☀ Código: SOLZÃO (+$10.000)', 3); }
    else if (hit('MAREMANSA')) { g.police.clear('🌊 Código: MARÉ MANSA — polícia distraída.'); }
    else if (hit('TEMPORAL')) { g.env.setWeather('storm'); g.hud.notify('⛈ Código: TEMPORAL', 3); }
    else if (hit('CARANGO')) {
      const p = g.player.position, y = g.player.human.yaw;
      g.vehicles.create('sports', '#ff4fd8', p.x + Math.sin(y) * 5, p.z + Math.cos(y) * 5, y, 'parked').upg = { engine: 4, handling: 4, armor: 2, nitro: 1 };
      g.hud.notify('🏎 Código: CARANGO', 3);
    } else if (hit('IMORTAL')) { g.cheats.god = !g.cheats.god; g.hud.notify('Código: IMORTAL ' + (g.cheats.god ? 'ligado' : 'desligado'), 3); }
    else if (hit('KAIDUARTE')) { g.hud.notify('"A cidade é de quem vive nela." — Kai Duarte', 4); g.fx.burst('confetti', g.player.position.clone().setY(g.player.position.y + 2), 80, 6, () => [Math.random(), Math.random(), Math.random()]); }
  }

  togglePhoto() {
    const g = this.game;
    this.photo = !this.photo;
    $('hud').style.opacity = this.photo ? 0 : 1;
    g.timeScale = this.photo ? 0.0 : 1;
    if (this.photo) g.hud.notify('Modo foto: tempo congelado. Mouse gira a câmera. F2 sai.', 3);
    $('hud').style.opacity = this.photo ? 0 : 1;
  }

  // ------------------------------------------------------------------ overlay
  overlay(title, sub = '') {
    if (!title) { $('overlay').classList.add('hidden'); return; }
    $('ov-title').textContent = title; $('ov-sub').textContent = sub;
    $('overlay').classList.remove('hidden');
  }
  newsTicker() {
    const items = this.game.news.items.slice(0, 6);
    $('ticker-text').innerHTML = items.map((t) => `<b>RÁDIO SOLARA NOTÍCIAS</b> · ${t}`).join(' &nbsp;&nbsp;◆&nbsp;&nbsp; ');
  }

  // ------------------------------------------------------------------ panels
  openPanel(title, tabs, active, render, foot = '') {
    const g = this.game;
    if (!this.panelOpen) this.openedAt = performance.now();
    this.panelOpen = true;
    g.setPaused(true);
    $('panel').classList.remove('hidden');
    $('clicklock').classList.add('hidden');
    $('panel-title').textContent = title;
    const tabsEl = $('panel-tabs');
    tabsEl.innerHTML = '';
    for (const [id, label] of tabs) {
      const b = document.createElement('button');
      b.className = 'tab' + (id === active ? ' on' : '');
      b.textContent = label;
      b.onclick = () => { g.audio.playUI('click'); this.openPanel(title, tabs, id, render, foot); };
      tabsEl.appendChild(b);
    }
    $('panel-body').innerHTML = '';
    render(active, $('panel-body'));
    $('panel-foot').innerHTML = foot || '<button class="btn primary" id="pf-close">Voltar ao jogo (Esc)</button>';
    const c = $('pf-close'); if (c) c.onclick = () => this.closePanel();
  }
  closePanel() {
    const g = this.game;
    $('panel').classList.add('hidden');
    this.panelOpen = false;
    g.audio.playUI('back');
    if (this.menuMode) { this.menuMode = false; return; }
    g.setPaused(false);
    g.input.requestLock();
    setTimeout(() => { if (!g.input.locked && !this.panelOpen) $('clicklock').classList.remove('hidden'); }, 400);
  }

  openPause(tab = 'map', fromMenu = false) {
    this.menuMode = fromMenu;
    const tabs = fromMenu ? [['settings', 'Configurações'], ['controls', 'Controles'], ['credits', 'Créditos']]
      : [['map', 'Mapa'], ['missions', 'Missões'], ['stats', 'Estatísticas'], ['settings', 'Configurações'], ['controls', 'Controles'], ['credits', 'Créditos']];
    const foot = fromMenu ? '<button class="btn primary" id="pf-close">Voltar</button>'
      : '<button class="btn" id="pf-save">Salvar</button><button class="btn" id="pf-quit">Menu principal</button><button class="btn primary" id="pf-close">Voltar ao jogo (Esc)</button>';
    this.openPanel(fromMenu ? 'SOLARA HEAT' : 'PAUSA', tabs, tab, (t, el) => this.renderTab(t, el), foot);
    const s = $('pf-save'); if (s) s.onclick = () => { if (this.game.missions.active) { this.game.hud.notify('Não é possível salvar durante uma missão.'); return; } this.game.save(); this.game.audio.playUI('confirm'); };
    const q = $('pf-quit'); if (q) q.onclick = () => { if (!this.game.missions.active) this.game.save(); location.reload(); };
  }

  renderTab(t, el) {
    const g = this.game;
    if (t === 'map') return this.renderMap(el);
    if (t === 'missions') {
      const done = g.missions.done;
      let h = '<div class="mlist"><h3>História — "Maré Alta"</h3>';
      for (const s of STORY) h += `<div class="row"><span class="${done.has(s.id) ? 'done' : 'todo'}">${done.has(s.id) ? '✔' : '◻'} <b>${s.title}</b> — ${s.desc}</span><span class="price">${fmtMoney(s.reward)}</span></div>`;
      h += `<h3>Atividades</h3>
        <div class="row"><span>☀ Selos do Sol encontrados</span><b>${g.activities.found.size}/${COLLECTIBLES.length}</b></div>
        <div class="row"><span>🛹 Saltos únicos</span><b>${g.activities.jumps.size}/${RAMPS.length}</b></div>
        <div class="row"><span>🏠 Propriedades</span><b>${g.activities.owned.size}/${PROPERTIES.length}</b></div>
        <div class="row"><span>📦 Entregas Solara Express (marcador $ amarelo)</span><b>${g.stats.deliveries || 0}</b></div>
        <div class="row"><span>🏁 Racha da Orla (após a missão 4)</span><b>${g.stats.bestRace ? g.stats.bestRace.toFixed(1) + 's' : '—'}</b></div></div>`;
      el.innerHTML = h; return;
    }
    if (t === 'stats') {
      const s = g.stats;
      const pct = Math.round((g.missions.done.size / STORY.length * 60 + g.activities.found.size / COLLECTIBLES.length * 20 + g.activities.jumps.size / RAMPS.length * 10 + g.activities.owned.size / PROPERTIES.length * 10));
      const rows = [['Progresso total', pct + '%'], ['Tempo de jogo', `${Math.floor(s.playTime / 60)} min`], ['Distância percorrida', `${(s.distance / 1000).toFixed(2)} km`], ['Missões concluídas', `${g.missions.done.size}/${STORY.length}`],
        ['Veículos usados', s.cars || 0], ['Pessoas derrubadas', s.kills || 0], ['Maior nível de procurado', '★'.repeat(s.maxWanted || 0) || '—'], ['Fugas da polícia', s.evasions || 0],
        ['Vezes detido', s.busted || 0], ['Vezes apagado', s.wasted || 0], ['Melhor drift', s.bestDrift || 0], ['Maior salto', (s.longestJump || 0) + ' m'], ['Dinheiro', fmtMoney(g.economy.money)], ['Clima atual', g.env.weather]];
      el.innerHTML = '<div class="stats">' + rows.map(([a, b]) => `<div class="row"><span>${a}</span><b>${b}</b></div>`).join('') + '</div>';
      return;
    }
    if (t === 'settings') return this.renderSettings(el);
    if (t === 'controls') { el.innerHTML = '<div class="keys">' + CONTROLS.map(([a, b]) => `<div><span>${a}</span><span><kbd>${b}</kbd></span></div>`).join('') + '</div>'; return; }
    if (t === 'credits') {
      el.innerHTML = `<div class="credits">
        <h3>SOLARA HEAT</h3>Um jogo original de mundo aberto ambientado na cidade fictícia de Porto Solara. Personagens, cidade, marcas, rádios e história são criações originais.
        <h3>Tecnologia</h3>Three.js (MIT) para renderização WebGL · Vite (MIT) para build. Nenhum asset externo: toda geometria, textura, música e efeito sonoro é gerado proceduralmente em tempo real por código.
        <h3>Produção</h3>Desenvolvido de forma autônoma por uma IA (Claude, Anthropic) no desafio VERO BATTLE. Design, programação, arte procedural e áudio procedural.
        <h3>Agradecimentos</h3>A todo mundo que já se perdeu numa cidade virtual só para ver o pôr do sol.</div>`;
    }
  }

  renderSettings(el) {
    const g = this.game, S = g.settings.data;
    const row = (label, html) => `<div class="row"><label>${label}</label>${html}</div>`;
    const rng = (k, min, max, step) => `<input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${S[k]}">`;
    const chk = (k) => `<input type="checkbox" data-k="${k}" ${S[k] ? 'checked' : ''}>`;
    el.innerHTML = `
      ${row('Predefinição gráfica', `<select id="preset">${Object.keys(PRESETS).map((p) => `<option ${S.quality === p ? 'selected' : ''}>${p}</option>`).join('')}</select>`)}
      ${row('Escala de resolução', rng('renderScale', 0.5, 1.5, 0.05))}
      ${row('Resolução dinâmica (mantém ~60 FPS)', chk('autoRes'))}
      ${row('Sombras (0 desligadas – 3 ultra)', rng('shadows', 0, 3, 1))}
      ${row('Bloom (brilho neon)', chk('bloom'))}
      ${row('Pós-processamento cinematográfico', chk('post'))}
      ${row('Densidade de trânsito e pedestres', rng('density', 0.3, 1.5, 0.05))}
      ${row('Distância de visão', rng('drawDistance', 400, 1600, 50))}
      ${row('Volume geral', rng('master', 0, 1, 0.05))}
      ${row('Efeitos sonoros', rng('sfx', 0, 1, 0.05))}
      ${row('Música (rádio)', rng('music', 0, 1, 0.05))}
      ${row('Ambiente', rng('ambient', 0, 1, 0.05))}
      ${row('Voz do locutor da rádio', chk('djVoice'))}
      ${row('Sensibilidade do mouse', rng('sensitivity', 0.3, 2.5, 0.05))}
      ${row('Inverter eixo Y', chk('invertY'))}
      ${row('Minimapa gira com a câmera', chk('minimapRotate'))}
      ${row('Mostrar FPS', chk('showFps'))}`;
    el.querySelectorAll('[data-k]').forEach((inp) => {
      inp.oninput = () => {
        const k = inp.dataset.k;
        S[k] = inp.type === 'checkbox' ? inp.checked : parseFloat(inp.value);
        if (['renderScale', 'shadows', 'bloom', 'post', 'drawDistance'].includes(k)) S.quality = 'custom';
        g.settings.save();
        clearTimeout(this._apply); this._apply = setTimeout(() => g.applySettings(), 150);
      };
    });
    $('preset').onchange = (e) => { g.settings.applyPreset(e.target.value); g.applySettings(); this.renderSettings(el); };
  }

  renderMap(el) {
    const g = this.game, hud = g.hud;
    el.innerHTML = `<div id="fullmap"><canvas width="900" height="900"></canvas><div class="legend">
      <div><i style="background:#fff"></i>Você</div><div><i style="background:#ffd23f"></i>Missão</div><div><i style="background:#4ade80"></i>Esconderijo / Garagem</div>
      <div><i style="background:#22d3ee"></i>Oficina Neon</div><div><i style="background:#fb923c"></i>Arsenal Tropical</div><div><i style="background:#f87171"></i>Hospital</div>
      <div><i style="background:#60a5fa"></i>Delegacia</div><div><i style="background:#facc15"></i>Entregas / trabalhos</div><div><i style="background:#38bdf8"></i>Propriedade à venda</div>
      <div><i style="background:#e879f9"></i>Waypoint (clique no mapa)</div><br><div>Clique com o botão direito para remover o waypoint.</div><br>
      <div>Horário: <b>${g.env.timeString()}</b> · Clima: <b>${g.env.weather}</b></div></div></div>`;
    const c = el.querySelector('canvas'), ctx = c.getContext('2d');
    const S = c.width, k = S / hud.mapS;
    const draw = () => {
      ctx.drawImage(hud.mapCanvas, 0, 0, S, S);
      const P = (x, z) => { const [mx, mz] = hud.w2m(x, z); return [mx * k, mz * k]; };
      const dot = (x, z, col, r = 7, txt = '') => { const [a, b] = P(x, z); ctx.fillStyle = col; ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(a, b, r, 0, 7); ctx.fill(); ctx.stroke(); if (txt) { ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.fillText(txt, a + r + 4, b + 4); } };
      for (const [key, txt] of [['safehouse', 'Esconderijo'], ['oficina', 'Oficina Neon'], ['arsenal', 'Arsenal'], ['hospital', 'Hospital'], ['police', 'Delegacia'], ['bar', 'Bar Maré Alta']]) dot(POI[key].x, POI[key].z, POI[key].color, 7, txt);
      for (const mk of g.markers.list) {
        if (mk.blip === 'mission') dot(mk.x, mk.z, '#ffd23f', 10, mk.label);
        else if (mk.blip === 'objective') dot(mk.x, mk.z, mk.color, 8);
        else if (mk.blip === 'job') dot(mk.x, mk.z, mk.color, 7, mk.label);
        else if (mk.blip === 'property') dot(mk.x, mk.z, '#38bdf8', 6, mk.label);
      }
      if (hud.waypoint) dot(hud.waypoint.x, hud.waypoint.z, '#e879f9', 9, 'Waypoint');
      const p = g.player.position; dot(p.x, p.z, '#fff', 8, 'Você');
    };
    draw();
    c.onmousedown = (e) => {
      const r = c.getBoundingClientRect();
      const mx = (e.clientX - r.left) / r.width * hud.mapS, mz = (e.clientY - r.top) / r.height * hud.mapS;
      if (e.button === 2) hud.waypoint = null;
      else hud.waypoint = { x: mx / hud.mapK + hud.mapO, z: mz / hud.mapK + hud.mapO, color: '#e879f9', blip: 'waypoint' };
      g.audio.playUI('click');
      draw();
    };
    c.oncontextmenu = (e) => e.preventDefault();
  }

  // ------------------------------------------------------------------ shops
  openArsenal() {
    const g = this.game;
    const render = (t, el) => {
      const pl = g.player;
      let h = '<div class="grid">';
      for (const id of ['pistol', 'smg', 'shotgun']) {
        const W = WEAPONS[id], owned = !!pl.weapons[id];
        const price = owned ? W.price : W.price * 8;
        h += `<div class="card"><h4>${W.name}</h4><p>${owned ? `Munição: ${pl.weapons[id].clip + pl.weapons[id].ammo}` : 'Arma fictícia de treino'} · Dano ${W.dmg}${W.pellets ? '×' + W.pellets : ''}</p>
          <div class="price">${fmtMoney(price)}</div><button class="btn" data-buy="${id}">${owned ? `+${W.mag * 3} munições` : 'Comprar'}</button></div>`;
      }
      h += `<div class="card"><h4>Colete balístico</h4><p>Absorve 70% do dano. Atual: ${Math.round(pl.armor)}</p><div class="price">${fmtMoney(400)}</div><button class="btn" data-buy="armor">Comprar</button></div>`;
      h += `<div class="card"><h4>Kit médico</h4><p>Restaura toda a vida.</p><div class="price">${fmtMoney(150)}</div><button class="btn" data-buy="health">Comprar</button></div></div>`;
      el.innerHTML = h;
      el.querySelectorAll('[data-buy]').forEach((b) => b.onclick = () => {
        const id = b.dataset.buy;
        let price = 0, ok = false;
        if (id === 'armor') { price = 400; if (g.economy.spend(price)) { pl.armor = 100; ok = true; } }
        else if (id === 'health') { price = 150; if (g.economy.spend(price)) { pl.health = pl.maxHealth; ok = true; } }
        else { const W = WEAPONS[id], owned = !!pl.weapons[id]; price = owned ? W.price : W.price * 8; if (g.economy.spend(price)) { pl.giveWeapon(id, owned ? W.mag * 3 : W.mag * 4); if (!owned) pl.weapon = id; ok = true; } }
        g.audio.playUI(ok ? 'money' : 'error');
        if (!ok) g.hud.notify('Dinheiro insuficiente.');
        render(t, el);
        $('panel-foot').querySelector('.cash').textContent = fmtMoney(g.economy.money);
      });
    };
    this.openPanel('ARSENAL TROPICAL', [['shop', 'Balcão']], 'shop', render, `<span class="cash" style="margin-right:auto;font-size:20px;color:#7dff9a">${fmtMoney(g.economy.money)}</span><button class="btn primary" id="pf-close">Sair</button>`);
  }

  openOficina(v) {
    const g = this.game;
    const disc = g.unlocks.discount ? 0.7 : 1;
    const UPG = [
      ['engine', 'Motor', 'Mais potência e velocidade máxima', [1200, 2600, 5200, 9000]],
      ['handling', 'Suspensão & pneus', 'Mais aderência nas curvas', [900, 2000, 4200, 7500]],
      ['armor', 'Blindagem', 'Reduz dano de colisões e tiros', [1500, 3200, 6400, 11000]],
      ['nitro', 'Nitro', 'Shift para turbo de óxido nitroso', [4500]],
    ];
    const render = (t, el) => {
      if (t === 'paint') {
        el.innerHTML = `<p>Pintura nova também <b>despista a polícia</b> se ninguém estiver te vendo. Reparo incluso.</p>
          <div class="price">${fmtMoney(Math.round(300 * disc))}</div><div class="colors">${CAR_COLORS.concat(['#ff4fd8', '#22e6ff', '#ffb000', '#7dff5a']).map((c) => `<div class="sw" data-c="${c}" style="background:${c}"></div>`).join('')}</div>`;
        el.querySelectorAll('.sw').forEach((s) => s.onclick = () => {
          if (!g.economy.spend(Math.round(300 * disc))) { g.audio.playUI('error'); g.hud.notify('Dinheiro insuficiente.'); return; }
          v.color = s.dataset.c; v.health = v.maxHealth; v.fireT = 0; v.damage(0);
          if (g.police.wanted > 0 && !g.police.seen) g.police.clear('Pintura nova! A polícia perdeu seu rastro.');
          else if (g.police.wanted > 0) g.hud.notify('A polícia viu você entrar. Nada feito!');
          g.audio.playUI('confirm');
          $('panel-foot').querySelector('.cash').textContent = fmtMoney(g.economy.money);
        });
      } else {
        let h = '<div class="grid">';
        for (const [k, name, desc, prices] of UPG) {
          const lvl = v.upg[k] || 0, max = prices.length;
          const price = lvl < max ? Math.round(prices[lvl] * disc) : 0;
          h += `<div class="card"><h4>${name}</h4><p>${desc}</p><p>Nível: ${'■'.repeat(lvl)}${'□'.repeat(max - lvl)}</p>
            <div class="price">${lvl < max ? fmtMoney(price) : 'MÁXIMO'}</div><button class="btn" data-u="${k}" ${lvl >= max ? 'disabled' : ''}>Instalar</button></div>`;
        }
        h += `<div class="card"><h4>Reparo completo</h4><p>Lataria e motor como novos.</p><div class="price">${fmtMoney(Math.round(150 * disc))}</div><button class="btn" data-u="repair">Reparar</button></div></div>`;
        el.innerHTML = h;
        el.querySelectorAll('[data-u]').forEach((b) => b.onclick = () => {
          const k = b.dataset.u;
          if (k === 'repair') { if (g.economy.spend(Math.round(150 * disc))) { v.health = v.maxHealth; v.fireT = 0; v.damage(0); g.audio.playUI('confirm'); } else g.audio.playUI('error'); }
          else {
            const def = UPG.find((u) => u[0] === k); const lvl = v.upg[k] || 0;
            const price = Math.round(def[3][lvl] * disc);
            if (g.economy.spend(price)) { v.upg[k] = lvl + 1; g.audio.playUI('confirm'); } else { g.audio.playUI('error'); g.hud.notify('Dinheiro insuficiente.'); }
          }
          render(t, el);
          $('panel-foot').querySelector('.cash').textContent = fmtMoney(g.economy.money);
        });
      }
    };
    this.openPanel('OFICINA NEON', [['upg', 'Desempenho'], ['paint', 'Pintura']], 'upg', render, `<span class="cash" style="margin-right:auto;font-size:20px;color:#7dff9a">${fmtMoney(g.economy.money)}</span><span style="margin-right:12px">${v.spec.name}${disc < 1 ? ' · desconto de amigo 30%' : ''}</span><button class="btn primary" id="pf-close">Sair</button>`);
  }

  openSafehouse() {
    const g = this.game;
    const render = (t, el) => {
      el.innerHTML = `<div class="grid">
        <div class="card"><h4>Salvar jogo</h4><p>Grava progresso, dinheiro, armas, carro da garagem e colecionáveis.</p><button class="btn" id="sh-save">Salvar</button></div>
        <div class="card"><h4>Dormir 6 horas</h4><p>Recupera toda a vida e avança o relógio.</p><button class="btn" id="sh-sleep">Dormir</button></div>
        <div class="card"><h4>Mudar o clima</h4><p>Ligue a TV no canal do tempo e escolha a previsão.</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap">${['clear', 'cloudy', 'rain', 'storm', 'fog'].map((w) => `<button class="btn" data-w="${w}">${{ clear: 'Sol', cloudy: 'Nublado', rain: 'Chuva', storm: 'Tempestade', fog: 'Neblina' }[w]}</button>`).join('')}</div></div>
      </div>`;
      $('sh-save').onclick = () => { if (g.missions.active) { g.hud.notify('Termine a missão antes de salvar.'); return; } g.save(); g.audio.playUI('confirm'); };
      $('sh-sleep').onclick = () => { g.env.hour = (g.env.hour + 6) % 24; g.player.health = g.player.maxHealth; g.audio.playUI('confirm'); this.closePanel(); g.hud.notify(`Você dormiu. Agora são ${g.env.timeString()}.`, 3); };
      el.querySelectorAll('[data-w]').forEach((b) => b.onclick = () => { g.env.setWeather(b.dataset.w); g.audio.playUI('click'); });
    };
    this.openPanel('ESCONDERIJO', [['home', 'Casa']], 'home', render);
  }

  showEnding() {
    const g = this.game;
    this.openPanel('FIM… OU COMEÇO?', [['end', 'Créditos']], 'end', (t, el) => {
      el.innerHTML = `<div class="ending"><h1>CORVOS DEPENADOS</h1><p style="font-size:18px;max-width:700px;margin:20px auto;line-height:1.6">Com o livro-caixa nas manchetes e Vítor Corvo fora de cena, Porto Solara respira de novo.<br>Kai Duarte agora é uma lenda da orla. A cidade continua aberta: colecione os Selos do Sol, compre propriedades, vença rachas e encontre todos os saltos.</p>
      <p style="opacity:.7">Obrigado por jogar SOLARA HEAT.</p></div>`;
    });
    void g;
  }

  update() {}
}
