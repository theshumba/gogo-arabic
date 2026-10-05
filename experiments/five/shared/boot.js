import { Game } from './core.js';
import { UI } from './ui.js';
import { Audio } from './audio.js';

export async function boot({ Renderer, variant, movement = 'grid', options = {} }) {
  const mount = document.getElementById('game');
  const renderer = new Renderer(mount, options);
  await Promise.all([renderer.load(), document.fonts.load('24px "Noto Naskh Arabic"'), document.fonts.load('16px Pixeloid')]);
  const audio = new Audio('../shared/audio/');
  await audio.ready;
  const ui = new UI(mount);
  const game = new Game({ variant, movement, renderer, ui, audio });
  ui.attach(game);
  const label = document.createElement('a');
  label.className = 'label'; label.href = '../index.html'; label.textContent = `${renderer.title} · all variations`;
  label.style.pointerEvents = 'auto';
  mount.appendChild(label);
  window.__gogo = game;
  await game.start();
}
