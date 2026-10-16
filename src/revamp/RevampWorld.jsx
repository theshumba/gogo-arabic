import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from 'react';
import Phaser from 'phaser';
import { PlaceScene } from './PlaceScene.js';
import { BUILT_PLACES, FIRST_PLACE } from './places.js';
import { TextBox } from './shell/TextBox.jsx';
import { Toast, PlacePlate, TouchControls } from './shell/Overlays.jsx';
import { WordBook, Menu } from './shell/WordBook.jsx';
import { Moment } from './shell/Moment.jsx';
import { storyFor } from './story/opening.js';
import { store } from '../store/store.js';
import { hearOpeningWord } from '../store/slices/openingSlice.js';
import { WORDS } from '../data/opening/learning.js';
import { SoundScape } from './sound/SoundScape.js';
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

// Show the thing, then say the word: the look text first, then the word moment.
function pagesFor(type, detail) {
  if (type === 'look') {
    const word = detail.word && WORDS[detail.word];
    const pages = detail.text ? [{ en: detail.text }] : [];
    if (word) pages.push({ word, wordId: detail.word });
    return pages;
  }
  if (type === 'talk') return (detail.lines.length ? detail.lines : [{ en: '...' }]).map((line) => ({ who: detail.name, ...line }));
  if (type === 'door-missing') return [{ en: 'This way is still being rebuilt. Come back soon.' }];
  return [];
}

const subscribe = (fn) => store.subscribe(fn);
const openingWords = () => store.getState().opening?.words || {};

export default function RevampWorld() {
  const mount = useRef(null);
  const game = useRef(null);
  const bus = useRef(new EventTarget());
  const release = useRef(null);
  const sound = useRef(null);
  if (!sound.current) sound.current = new SoundScape();
  const [pages, setPages] = useState(null);
  const [moment, setMoment] = useState(null);
  const placeId = useRef(null);
  const [toast, setToast] = useState(null);
  const [place, setPlace] = useState(null);
  const [panel, setPanel] = useState(null);
  const words = useSyncExternalStore(subscribe, openingWords);
  const anyHeard = Object.keys(words).some((id) => WORDS[id] && words[id]?.heardAt);

  const scene = () => game.current?.scene.getScene('PlaceScene');

  const open = useCallback((type, detail) => {
    const story = type === 'door-missing' ? null : storyFor(type, placeId.current, type === 'talk' ? detail.id : detail.name);
    if (story?.length) {
      scene()?.freeze();
      release.current = detail.release || null;
      setMoment({ steps: story, at: Date.now() });
      return;
    }
    const next = pagesFor(type, detail);
    if (!next.length) return;
    scene()?.freeze();
    release.current = detail.release || null;
    for (const page of next) {
      if (!page.wordId) continue;
      const before = store.getState().opening?.words?.[page.wordId]?.heardAt;
      store.dispatch(hearOpeningWord({ id: page.wordId, at: Date.now() }));
      if (!before) { setToast({ text: `${page.word.en} added to your word book · heard`, at: Date.now() }); sound.current.shot('word-added'); }
    }
    setPages(next);
  }, []);

  const close = useCallback(() => {
    setPages(null);
    setMoment(null);
    release.current?.();
    release.current = null;
    // Release on the next frame so the key that closed the box does not also open it again.
    requestAnimationFrame(() => scene()?.release());
  }, []);

  const openPanel = useCallback((name) => { scene()?.freeze(); sound.current.shot('book-open'); setPanel(name); }, []);
  const closePanel = useCallback(() => { setPanel(null); requestAnimationFrame(() => scene()?.release()); }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Escape' && !pages && !moment && !panel) openPanel('menu');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pages, moment, panel, anyHeard, openPanel]);

  useEffect(() => {
    const events = bus.current;
    const listeners = {
      look: (e) => open('look', e.detail),
      talk: (e) => open('talk', e.detail),
      'door-missing': (e) => open('door-missing', e.detail),
      place: (e) => { placeId.current = e.detail.id; writePlace(e.detail.id, e.detail.position); setPlace({ label: e.detail.label, labelAr: e.detail.labelAr, at: Date.now() }); },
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
    game.current.registry.set('sound', sound.current);
    // Development only: lets the automated play-through drive the scene. Never in a build.
    if (import.meta.env.DEV) window.__gogoRevamp = { scene: () => game.current?.scene.getScene('PlaceScene') };
    game.current.scene.add('PlaceScene', PlaceScene, true, { placeId: saved.id, position: saved.position, bus: events, playerRow: 0, reducedMotion });
    return () => {
      Object.entries(listeners).forEach(([type, fn]) => events.removeEventListener(type, fn));
      sound.current.stopAll();
      game.current?.destroy(true);
      game.current = null;
    };
  }, [open]);

  const menuItems = [
    anyHeard && { id: 'words', label: 'Word book', ar: 'دَفْتَرُ الْكَلِمَاتِ' },
    { id: 'sound', label: sound.current.muted ? 'Sound: off' : 'Sound: on', ar: '' },
  ].filter(Boolean);

  return (
    <div className="revamp">
      <div className="revamp-stage" ref={mount} />
      <PlacePlate place={place} />
      <Toast toast={toast} />
      {!pages && !moment && !panel && <TouchControls onAct={() => scene()?.interact()} onMenu={() => openPanel('menu')} menuReady={anyHeard} />}
      {pages && <TextBox pages={pages} onDone={close} />}
      {moment && <Moment key={moment.at} steps={moment.steps} onDone={close} />}
      {panel === 'menu' && <Menu items={menuItems} onPick={(id) => { if (id === 'sound') { sound.current.setMuted(!sound.current.muted); setPanel(null); requestAnimationFrame(() => scene()?.release()); return; } sound.current.shot('page'); setPanel(id); }} onClose={closePanel} />}
      {panel === 'words' && <WordBook words={words} onClose={closePanel} />}
    </div>
  );
}
