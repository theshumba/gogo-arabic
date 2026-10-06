import Phaser from 'phaser';
import { IS_DEMO, gameStorage, modeURL } from '../../services/playMode.js';
import { CourtyardScene } from './CourtyardScene.js';
import { loadTown, saveTown } from './persistence.js';
import { dayOf } from './simulation.js';
import { WORLD_COLOURS } from './theme.js';
import './courtyard.css';
const $ = (id) => document.getElementById(id);
let storage;
try {
  storage = gameStorage;
} catch {
  storage = null;
}
const loaded = loadTown(storage);
if (IS_DEMO) {
  document.querySelector('.eyebrow').textContent = 'Explore everything · Courtyard study';
  const back = document.createElement('button');
  back.textContent = 'Return to campaign';
  back.onclick = () => window.location.assign(modeURL('demo', 'game'));
  document.querySelector('header').append(back);
}
let writable = loaded.writable,
  scene,
  closeDialogue,
  timer;
const notice = (message, warning = false) => {
  $('save-status').textContent = message;
  $('save-status').className = warning ? 'warning' : 'show';
  clearTimeout(timer);
  if (!warning) timer = setTimeout(() => ($('save-status').className = ''), 4200);
};
const save = (state) => {
  if (writable && !saveTown(storage, state)) {
    writable = false;
    notice('This visit could not be saved. Browser storage may be full.', true);
  }
};
const ui = {
  connect(s) {
    scene = s;
    $('loading').hidden = true;
    notice(loaded.message, !loaded.writable);
  },
  disconnect() {
    scene = null;
  },
  error(message) {
    $('loading').textContent = message;
    $('loading').hidden = false;
  },
  notice,
  state(s, objective) {
    const hour = Math.floor((s.minute % 1440) / 60),
      minute = s.minute % 60;
    $('clock').textContent =
      `Day ${dayOf(s) + 1} · ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    $('objective').textContent = objective;
    const carrying = [
      s.bag.water ? 'a jug of water' : '',
      s.bag.bread ? 'three loaves' : '',
    ].filter(Boolean);
    $('carry').textContent = carrying.length
      ? `Carrying ${carrying.join(' and ')}.`
      : 'Tap a place to walk there. Arrow keys to walk · Space to interact.';
  },
  nearby(s) {
    $('interact').disabled = !s;
    $('interact').textContent = s ? s.name : 'Explore the courtyard';
  },
  dialogue({ title, message, choices, word, choose, close }) {
    $('speaker').textContent = title;
    $('speech').textContent = message;
    $('choices').replaceChildren();
    $('word').hidden = !word;
    if (word) {
      $('arabic').textContent = word.arabic;
      $('pronunciation').textContent = word.transliteration;
      $('english').textContent = word.english;
    }
    for (const choice of choices) {
      const b = document.createElement('button');
      b.textContent = choice.label;
      b.onclick = () => choose(choice.action);
      $('choices').append(b);
    }
    closeDialogue = close;
    $('conversation').showModal();
    $('continue').focus();
  },
  dialogueMessage(message) {
    $('speech').textContent = message;
    $('choices').replaceChildren();
    $('continue').focus();
  },
};
$('interact').onclick = () => scene?.interact();
$('continue').onclick = () => $('conversation').close();
$('conversation').addEventListener('close', () => {
  closeDialogue?.();
  closeDialogue = null;
});
const host = $('world');
function dimensions() {
  // Keep whole pixels and fill the window. Portrait phones need a narrower view,
  // not a tiny landscape picture surrounded by empty bands.
  const zoom = Math.max(2, Math.ceil(host.clientWidth / 576), Math.ceil(host.clientHeight / 416));
  return {
    zoom,
    width: Math.floor(host.clientWidth / zoom),
    height: Math.floor(host.clientHeight / zoom),
  };
}
const initial = dimensions();
const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'world',
  width: initial.width,
  height: initial.height,
  pixelArt: true,
  antialias: false,
  roundPixels: true,
  backgroundColor: WORLD_COLOURS.backdrop,
  scene: [new CourtyardScene({ state: loaded.state, ui, save })],
  scale: { mode: Phaser.Scale.NONE },
  audio: { noAudio: true },
});
function resize() {
  const d = dimensions();
  game.scale.resize(d.width, d.height);
  game.canvas.style.width = `${d.width * d.zoom}px`;
  game.canvas.style.height = `${d.height * d.zoom}px`;
  game.scale.updateBounds();
}
new ResizeObserver(resize).observe(host);
game.events.once('ready', resize);
window.addEventListener('pagehide', () => {
  if (scene) save(scene.town);
});
// Read-only state and navigation are available for the local journey harness.
if (import.meta.env.DEV)
  window.__COURTYARD__ = {
    get scene() {
      return scene;
    },
    game,
  };
