import { Game } from './core/Game.js';
import { UI } from './ui/UI.js';

const $ = (id) => document.getElementById(id);

function fail(msg) {
  $('load-msg').innerHTML = msg;
  $('load-msg').style.color = '#ff8080';
}

async function boot() {
  const canvas = $('game');
  const test = document.createElement('canvas').getContext('webgl2');
  if (!test) { fail('Seu navegador não suporta WebGL2. Use Chrome, Edge ou Firefox atualizados.'); return; }
  const game = new Game(canvas, (p, msg) => {
    $('load-fill').style.width = Math.round(p * 100) + '%';
    if (msg) $('load-msg').textContent = msg;
  });
  window.__game = game; // handy for debugging / automated tests
  game.ui = new UI(game);
  try {
    await game.init();
  } catch (e) {
    console.error(e);
    fail('Falha ao iniciar: ' + (e && e.message ? e.message : e));
    return;
  }
  game.ui.showMenu();
}
boot();
