import { useEffect, useRef, useState, useCallback } from 'react';
import Phaser from 'phaser';
import { PlaceScene } from './PlaceScene.js';
import { BUILT_PLACES, FIRST_PLACE } from './places.js';
import { TextBox } from './shell/TextBox.jsx';
import { store } from '../store/store.js';
import { hearOpeningWord } from '../store/slices/openingSlice.js';
import { WORDS } from '../data/opening/learning.js';
import './shell/revamp.css';

const SAVE_KEY = 'gogo-revamp:place';

function readPlace() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (saved && BUILT_PLACES.includes(saved.id)) return saved;
  } catch { /* private window or blocked storage: start fresh */ }
  return { id: FIRST_PLACE, position: null };
}

function writePlace(id, position) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({ id, position })); } catch { /* not saved this time */ }
}

// Turn a look or a conversation into the pages the text box shows.
function pagesFor(type, detail) {
  if (type === 'look') {
    const word = detail.word && WORDS[detail.word];
    if (word) return [{ ar: word.ar, tr: word.tr, en: `${detail.text}`, wordId: detail.word }];
    return [{ en: detail.text }];
  }
  if (type === 'talk') return (detail.lines.length ? detail.lines : [{ en: '...' }]).map((line) => ({ who: detail.name, ...line }));
  if (type === 'door-missing') return [{ en: 'This way is still being rebuilt. Come back soon.' }];
  return [];
}

export default function RevampWorld() {
  const mount = useRef(null);
  const game = useRef(null);
  const bus = useRef(new EventTarget());
  const [pages, setPages] = useState(null);
  const release = useRef(null);

  const scene = () => game.current?.scene.getScene('PlaceScene');

  const open = useCallback((type, detail) => {
    const next = pagesFor(type, detail);
    if (!next.length) return;
    scene()?.freeze();
    release.current = detail.release || null;
    for (const page of next) if (page.wordId) store.dispatch(hearOpeningWord({ id: page.wordId, at: Date.now() }));
    setPages(next);
  }, []);

  const close = useCallback(() => {
    setPages(null);
    release.current?.();
    release.current = null;
    // Release on the next frame so the key that closed the box does not also open it again.
    requestAnimationFrame(() => scene()?.release());
  }, []);

  useEffect(() => {
    const events = bus.current;
    const listeners = {
      look: (e) => open('look', e.detail),
      talk: (e) => open('talk', e.detail),
      'door-missing': (e) => open('door-missing', e.detail),
      place: (e) => writePlace(e.detail.id, e.detail.position),
      moved: (e) => writePlace(e.detail.id, e.detail.position),
    };
    Object.entries(listeners).forEach(([type, fn]) => events.addEventListener(type, fn));
    const saved = readPlace();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    game.current = new Phaser.Game({
      type: Phaser.AUTO, parent: mount.current, backgroundColor: '#0e0a12', pixelArt: true, roundPixels: true,
      width: window.innerWidth, height: window.innerHeight,
      scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NO_CENTER },
      audio: { noAudio: true },
      scene: [],
    });
    game.current.registry.set('places', BUILT_PLACES);
    game.current.scene.add('PlaceScene', PlaceScene, true, { placeId: saved.id, position: saved.position, bus: events, playerRow: 0, reducedMotion });
    return () => {
      Object.entries(listeners).forEach(([type, fn]) => events.removeEventListener(type, fn));
      game.current?.destroy(true);
      game.current = null;
    };
  }, [open]);

  return (
    <div className="revamp">
      <div className="revamp-stage" ref={mount} />
      {pages && <TextBox pages={pages} onDone={close} />}
    </div>
  );
}
