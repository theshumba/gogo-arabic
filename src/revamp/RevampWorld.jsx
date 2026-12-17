import { topBook } from './road/library.js';
import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from 'react';
import Phaser from 'phaser';
import { PlaceScene } from './PlaceScene.js';
import { BUILT_PLACES, FIRST_PLACE } from './places.js';
import { TextBox } from './shell/TextBox.jsx';
import { Toast, PlacePlate, TouchControls } from './shell/Overlays.jsx';
import { WordBook } from './shell/WordBook.jsx';
import { PauseMenu } from './shell/PauseMenu.jsx';
import { Prologue } from './shell/Prologue.jsx';
import { Title } from './shell/Title.jsx';
import { CreateCharacter } from './shell/CreateCharacter.jsx';
import { SettingsScreen } from './shell/Settings.jsx';
import { Moment } from './shell/Moment.jsx';
import { PANELS, panelFor } from './shell/panels/index.js';
import { loadTrailBonuses } from './nature/companion.js';
import { readCharacter, writeCharacter } from './character/profile.js';
import { childhood } from './character/yesterday.js';
import { afterGlass } from './vault/glasshouse/doors.js';
import { fieldNote } from './inquiry/table.js';
import { choicesAt } from './story/offers.js';
import { memoryAt } from './reading/kept.js';
import { tripAvailable, rememberTrip, lastTrip } from './story/activities.js';
import { readyForHome } from './returning/road.js';
import { resumeTrial } from './story/resume.js';
import { supperProgress } from './story/supper.js';
import { nextMorning } from './story/morning.js';
import { contactTip } from './thread/journal.js';
import { storyFor } from './story/opening.js';
import { store } from '../store/store.js';
import { clearSeenPages } from './story/manuscript.js';
import { profiles, saveStart } from './study/starting.js';
import { restoreJourney, setOpeningFact, setOpeningProfile, hearOpeningWord } from '../store/slices/openingSlice.js';
import { WORDS, openingDueWords } from '../data/opening/learning.js';
import { SoundScape } from './sound/SoundScape.js';
import { readPlace as readSavedPlace, writePlace, wipeSave, SEEN_KEY } from './shell/save.js';
import { readLook, writeLook, lookById } from './shell/looks.js';
import { useSettings, getSettings } from './shell/settings.js';
import { speechInBackground, stopWord } from './shell/sound.js';
import './shell/revamp.css';

const readPlace = () => readSavedPlace(BUILT_PLACES, FIRST_PLACE);

// Where the opening ends: the ways on into the rest of the Oasis, which are rebuilt next.
const AHEAD = {
  groves: 'The path leads round to the back lanes of the village. That part is still being built. Come back soon.',
};

// Show the thing, then say the word: the look text first, then the word moment.
function pagesFor(type, detail) {
  if (type === 'look') {
    const word = detail.word && WORDS[detail.word];
    const pages = detail.text ? [{ en: detail.text }] : [];
    if (word) pages.push({ word, wordId: detail.word });
    return pages;
  }
  if (type === 'talk') return (detail.lines.length ? detail.lines : ['...']).map((line) => ({ who: detail.name, ...(typeof line === 'string' ? { en: line } : line) }));
  if (type === 'door-missing') return [{ en: AHEAD[detail.to] || 'This way is still being rebuilt. Come back soon.' }];
  return [];
}

const subscribe = (fn) => store.subscribe(fn);
const openingWords = () => store.getState().opening?.words || {};
const openingState = () => store.getState().opening;

// The world itself: the Phaser place, the text box, moments and the menu. It only exists once
// the player has gone in from the title screen (or straight away with /play?skip-title).
function World({ soundScape, playerRow, onQuit }) {
  const mount = useRef(null);
  const game = useRef(null);
  const bus = useRef(new EventTarget());
  const release = useRef(null);
  const sound = useRef(soundScape);
  const settings = useSettings();
  const [pages, setPages] = useState(null);
  const [moment, setMoment] = useState(null);
  const placeId = useRef(null);
  const pendingMenu = useRef(false);
  const [toast, setToast] = useState(null);
  const [place, setPlace] = useState(null);
  const [panel, setPanel] = useState(null);
  const panelStack = useRef([]);
  const [entry, setEntry] = useState();
  const due = openingDueWords(store.getState().opening || { words: {} });
  const words = useSyncExternalStore(subscribe, openingWords);
  const opening = useSyncExternalStore(subscribe, openingState);
  const anyHeard = Object.keys(words).some((id) => WORDS[id] && words[id]?.heardAt);

  const scene = () => game.current?.scene.getScene('PlaceScene');

  const open = useCallback((type, detail) => {
    const story = type === 'door-missing' ? null : storyFor(type, placeId.current, type === 'talk' ? detail.id : detail.name);
    const offer = type === 'talk' && openingState()?.trial?.status !== 'active' && contactTip(openingState(), placeId.current, detail.id);
    if (story?.length) {
      scene()?.freeze();
      release.current = detail.release || null;
      setMoment({ steps: story, at: Date.now(), trip: offer });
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
      if (!before) { setToast({ text: `${page.word.en} added to your word book`, at: Date.now() }); sound.current.shot('word-added'); }
    }
    if (type === 'look' && placeId.current === 'bedroom' && detail.name === 'bookshelf') {
      store.dispatch(setOpeningFact('camelShelf'));
      const note = topBook(openingState().facts);
      if (note) next.push({ en:note });
    }
    const memory = type==='look' && memoryAt(placeId.current,detail.name,openingState()?.facts);
    if(memory) next.push({en:memory.en});
    const oldMemory = type === 'look' && childhood(placeId.current, detail.name, readCharacter);
    if (oldMemory) next.push(oldMemory);
    const trace = type === 'look' && fieldNote(placeId.current, detail.name);
    if (trace) next.push({ en: trace });
    const glass = type === 'look' && afterGlass(placeId.current, detail.name);
    if (glass) next.push({ en: glass });
    if (offer && tripAvailable(offer.id, openingState(), panelFor)) next.at(-1).trip = offer;
    else if (type === 'look') {
      const [trip, second] = choicesAt(placeId.current, detail.name, openingState(), panelFor);
      if (trip) next.at(-1).trip = trip;
      if (second) next.at(-1).secondTrip = second;
    }
    setPages(next);
  }, []);

  const close = useCallback(() => {
    setPages(null);
    setMoment(null);
    release.current?.();
    release.current = null;
    // A story moment may have changed the world (the road opens after the trial).
    scene()?.applyFacts?.();
    // Release on the next frame so the key that closed the box does not also open it again.
    requestAnimationFrame(() => scene()?.release());
  }, []);

  // Review cards (approved still 14): due words, asked the way they were learned.
  const startReview = useCallback(() => {
    const ids = openingDueWords(store.getState().opening).slice(0, 10);
    setPanel(null);
    if (!ids.length) return;
    scene()?.freeze();
    setMoment({ steps: ids.map((id, i) => ({ kind: 'quiz', word: id, counter: `${i + 1} / ${ids.length}`, prompt: undefined })).concat([{ kind: 'line', en: 'Reviewed. These words come back just before you would forget them.' }]), at: Date.now() });
  }, []);

  // Tell the scene how tall the open text box is, so the camera keeps the moment above it.
  useEffect(() => {
    const sc = scene();
    if (!sc?.setInset) return undefined;
    if (!pages && !moment) { sc.setInset(0); return undefined; }
    const measure = () => {
      const box = document.querySelector('.revamp .tb');
      sc.setInset(box ? window.innerHeight - box.getBoundingClientRect().top + (box.querySelector('.who') ? 40 : 8) : 0);
    };
    const observer = new ResizeObserver(measure);
    const observeBox = () => {
      observer.disconnect();
      const box = document.querySelector('.revamp .tb');
      if (box) observer.observe(box);
      measure();
    };
    const changes = new MutationObserver(observeBox);
    changes.observe(mount.current.parentElement, {childList:true});
    observeBox();
    return () => { changes.disconnect(); observer.disconnect(); };
  });

  const openPanel = useCallback((name) => { scene()?.freeze(); sound.current.shot('book-open'); setPanel(name); }, []);
  // The shell can accept Escape while a cold room is still fetching its
  // tiles, or while a door is fading. Wait for the matching walker before
  // pausing it. An interrupted conversation or trial still takes priority.
  const requestMenu = useCallback(() => {
    const room = scene();
    if (!room?.walker || room.leaving) {
      pendingMenu.current = true;
      return;
    }
    openPanel('menu');
  }, [openPanel]);
  const visit = useCallback((id, destination) => {
    if (!tripAvailable(id, openingState(), panelFor) || id === panel) return;
    stopWord();
    let target = destination || pages?.at(-1)?.trip?.entry;
    if (pages || moment) {
      setPages(null);
      setMoment(null);
      if (moment) scene()?.applyFacts?.();
      release.current?.();
      release.current = null;
    }
    if (panel && panel !== 'menu') {
      const previous = panelStack.current.findIndex(t=>t.id===id);
      if (previous >= 0) {
        const [prior] = panelStack.current.splice(previous);
        target ||= prior.entry;
      } else panelStack.current.push({id:panel,entry});
    }
    setEntry(target);
    rememberTrip(id,undefined,target,panelStack.current);
    openPanel(id);
  }, [pages, moment, panel, openPanel, entry]);
  const onSection = useCallback((name) => {
    setEntry(name);
    rememberTrip(panel,undefined,name,panelStack.current);
  },[panel]);
  const closePanel = useCallback(() => {
    const previous = panelStack.current.pop() || null;
    setEntry(previous?.entry);
    rememberTrip(previous?.id,undefined,previous?.entry,panelStack.current);
    setPanel(previous?.id || null);
    if (!previous) requestAnimationFrame(() => scene()?.release());
  }, []);
  const travel = useCallback((door) => {
    panelStack.current = [];
    closePanel();
    scene()?.leave(door);
  }, [closePanel]);

  // Save and quit to title: the place and square are written now (they are also written on every step).
  const quit = useCallback(() => {
    const position = scene()?.walker?.position;
    if (placeId.current && position) writePlace(placeId.current, { ...position });
    stopWord();
    rememberTrip(null);
    onQuit();
  }, [onQuit]);

  // Reduce motion (Settings) reaches the place that is open now and every place after it.
  useEffect(() => {
    game.current?.registry.set('reducedMotion', settings.reducedMotion);
    const sc = scene();
    if (sc) sc.reducedMotion = settings.reducedMotion;
  }, [settings.reducedMotion]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Escape' && !e.repeat && !pages && !moment && !panel) requestMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pages, moment, panel, requestMenu]);

  useEffect(() => {
    const events = bus.current;
    const placeSound = sound.current;
    let firstArrival = true;
    const listeners = {
      look: (e) => open('look', e.detail),
      talk: (e) => open('talk', e.detail),
      'door-missing': (e) => open('door-missing', e.detail),
      place: (e) => {
        placeId.current = e.detail.id;
        writePlace(e.detail.id, e.detail.position);
        setPlace({ label:e.detail.label, labelAr:e.detail.labelAr, at:Date.now() });
        const waiting = pendingMenu.current;
        pendingMenu.current = false;
        if (!firstArrival) {
          if (waiting) openPanel('menu');
          return;
        }
        firstArrival=false;
        const steps=resumeTrial(store.getState().opening?.trial);
        if(steps.length){
          scene()?.freeze();
          rememberTrip(null);
          setMoment({steps,at:Date.now()});
          return;
        }
        const previous = lastTrip(openingState(), panelFor);
        if (previous) {
          scene()?.freeze();
          panelStack.current = previous.stack;
          setEntry(previous.entry);
          setPanel(previous.id);
        } else if (readyForHome(openingState(),lastSeen,Date.now())) {
          scene()?.freeze();
          setPanel('homecoming');
        } else if (waiting) openPanel('menu');
      },
      moved: (e) => writePlace(e.detail.id, e.detail.position),
    };
    Object.entries(listeners).forEach(([type, fn]) => events.addEventListener(type, fn));
    const saved = readPlace();
    let lastSeen = 0;
    try { lastSeen = Number(localStorage.getItem(SEEN_KEY) || 0); } catch { /* no history */ }
    const rememberVisit = () => {
      try { localStorage.setItem(SEEN_KEY, String(Date.now())); } catch { /* private visit */ }
    };
    window.addEventListener('pagehide', rememberVisit);
    rememberVisit();
    const { reducedMotion } = getSettings();
    game.current = new Phaser.Game({
      type: Phaser.AUTO, parent: mount.current, backgroundColor: '#0e0a12', pixelArt: true, roundPixels: true,
      width: window.innerWidth, height: window.innerHeight,
      scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NO_CENTER },
      audio: { noAudio: true },
      scene: [],
    });
    game.current.registry.set('places', BUILT_PLACES);
    game.current.registry.set('sound', sound.current);
    game.current.registry.set('facts', () => store.getState().opening?.facts || {});
    // Saved progress can arrive after the first place is drawn, and story moments change facts:
    // whenever the facts change, the world follows (the gate opens, Omar leaves).
    let lastFacts = store.getState().opening?.facts;
    const unfollow = store.subscribe(() => {
      const facts = store.getState().opening?.facts;
      if (facts !== lastFacts) { lastFacts = facts; game.current?.scene.getScene('PlaceScene')?.applyFacts?.(); }
    });
    // Development only: lets the automated play-through drive the scene. Never in a build.
    if (import.meta.env.DEV) window.__gogoRevamp = { scene: () => game.current?.scene.getScene('PlaceScene'), store };
    game.current.scene.add('PlaceScene', PlaceScene, true, { placeId: saved.id, position: saved.position, bus: events, playerRow, reducedMotion });
    return () => {
      window.removeEventListener('pagehide', rememberVisit);
      rememberVisit();
      unfollow();
      Object.entries(listeners).forEach(([type, fn]) => events.removeEventListener(type, fn));
      placeSound.stopAll();
      game.current?.destroy(true);
      game.current = null;
      if (import.meta.env.DEV) delete window.__gogoRevamp;
    };
  }, [open, playerRow, openPanel]);

  const followDoor = useCallback((door) => { close(); scene()?.leave(door); }, [close]);

  // Only what is unlocked: the word book once a word is heard, review when words are due, the
  // panels from src/revamp/shell/panels/ once they say so, then Settings and the way back to the title.
  const menuItems = [
    anyHeard && { id: 'words', label: 'Word book', ar: 'دَفْتَرُ الْكَلِمَاتِ' },
    due.length > 0 && { id: 'review', label: `Review (${due.length})`, ar: 'مُرَاجَعَةٌ' },
    ...PANELS.filter((p) => opening && p.unlocked(opening)).map((p) => ({ id: p.id, label: p.label, ar: p.ar })),
    { id: 'settings', label: 'Settings', ar: 'الْإِعْدَادَاتُ' },
    { id: 'quit', label: 'Save and quit to title' },
  ].filter(Boolean);
  const OpenPanel = panelFor(panel)?.Panel;
  const heard = Object.keys(words).filter((id) => WORDS[id] && words[id]?.heardAt).length;
  const pick = (id) => {
    if (id === 'review') { startReview(); return; }
    if (id === 'quit') { quit(); return; }
    if (tripAvailable(id, openingState(), panelFor)) { visit(id); return; }
    sound.current.shot('page');
    setPanel(id);
  };

  return (
    <>
      <div className="revamp-stage" ref={mount} />
      <PlacePlate place={place} />
      <Toast toast={toast} />
      {place && !pages && !moment && !panel && <TouchControls onAct={() => scene()?.interact()} onMenu={requestMenu} menuReady />}
      {pages && <TextBox pages={pages} onDone={close} onTrip={visit} />}
      {moment && <Moment key={moment.at} steps={moment.steps} trip={moment.trip} onTrip={visit} onDone={close} onTravel={followDoor} />}
      {panel === 'menu' && <PauseMenu items={menuItems} onPick={pick} onClose={closePanel}
        status={place && { supper:opening.facts?.delivered?supperProgress(opening.facts):null, next: nextMorning(opening,placeId.current), label: place.label, labelAr: place.labelAr, words: heard, due: due.length }} />}
      {panel === 'settings' && <SettingsScreen opening={opening} sound={sound.current} over onClose={() => setPanel('menu')} />}
      {panel === 'words' && <WordBook words={words} onClose={closePanel} />}
      {OpenPanel && <OpenPanel opening={opening} placeId={placeId.current} entry={entry} onSection={onSection} trail={loadTrailBonuses()} onActivity={visit} onTravel={travel} onClose={closePanel} sound={sound.current} />}
    </>
  );
}

// Which screen is up: the title, Settings from the title, Create your character, or the world.
const skipTitle = () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('skip-title');

export default function RevampWorld({ afterFilm = false } = {}) {
  const sound = useRef(null);
  if (!sound.current) sound.current = new SoundScape();
  const settings = useSettings();
  const opening = useSyncExternalStore(subscribe, openingState);
  const [screen, setScreen] = useState(() => (skipTitle() ? 'world' : afterFilm ? 'title' : 'prologue'));
  const [look, setLook] = useState(() => readLook().id);

  // New game: the old journey is cleared only when the player presses Begin, so Back keeps it.
  const begin = useCallback((id, start, design) => {
    clearSeenPages();
    wipeSave(store.dispatch);
    if(start){ saveStart(start); store.dispatch(setOpeningProfile(profiles[start.read])); }
    writeLook(id);
    if (design) writeCharacter(design);
    setLook(id);
    setScreen('world');
  }, []);
  // The device preference remains unchanged when a player switches apps.
  useEffect(() => {
    const scape = sound.current;
    const active = () => {
      const inactive = document.hidden || !document.hasFocus();
      scape.setBackground(inactive);
      speechInBackground(inactive);
    };
    const away = () => {
      scape.setBackground(true);
      speechInBackground(true);
    };
    active();
    window.addEventListener('blur', away);
    window.addEventListener('focus', active);
    document.addEventListener('visibilitychange', active);
    return () => {
      window.removeEventListener('blur', away);
      window.removeEventListener('focus', active);
      document.removeEventListener('visibilitychange', active);
      away();
    };
  }, []);
  const toTitle = useCallback(() => setScreen('title'), []);

  return (
    <div className={`revamp${settings.largeText ? ' is-large' : ''}${settings.reducedMotion ? ' is-still' : ''}`}>
      {screen === 'prologue' && <Prologue still={settings.reducedMotion} onFinish={toTitle} />}
      {screen === 'title' && <Title opening={opening} still={settings.reducedMotion} onContinue={() => { setLook(readLook().id); setScreen('world'); }}
        onNewGame={() => setScreen('create')} onSettings={() => setScreen('settings')} />}
      {screen === 'settings' && <SettingsScreen opening={opening} sound={sound.current} onClose={toTitle}
        onRestore={(saved)=>{ clearSeenPages(); store.dispatch(restoreJourney(saved)); setLook(readLook().id); toTitle(); }} />}
      {screen === 'create' && <CreateCharacter initial={look} still={settings.reducedMotion} onDone={begin} onBack={toTitle} />}
      {screen === 'world' && <World soundScape={sound.current} playerRow={lookById(look).row} onQuit={toTitle} />}
    </div>
  );
}
