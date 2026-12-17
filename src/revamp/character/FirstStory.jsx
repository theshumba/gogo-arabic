// Everything in this room is a draft. Only the existing Begin button
// writes to the player's save, even if a different journey already exists.
import { Reader } from './Reader.jsx';
import { useState, useRef, useEffect } from 'react';
import { useSettings } from '../shell/settings.js';
import { defaultCharacter, chooseOrigin, origins, skills } from './profile.js';
import { familyFit } from './finishes.js';
import { gestures, directions } from './tailor.js';
import { FamilyMemory } from './FamilyMemory.jsx';
import { chapter } from './yesterday.js';
import { cards } from './thread/patterns.js';
import { Outfit, Colours, Fit } from './Tailor.jsx';
import { terrace, terraceSize } from './terrace.js';
import { useWardrobePad } from './wardrobePad.js';
import './wardrobe.css';
import './terrace.css';

function Window({ p, action, show, dir, turn }) {
  const ref = useRef(null);
  const still = useSettings().reducedMotion;
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    let t = still && action === 'emote' ? 1 : 0;
    const paint = () => terrace(ctx, p, directions[dir], action, t);
    paint();
    if (still || (action === 'idle' && !p.fit.idle)) return;
    const id = setInterval(
      () => {
        t = (t + 1) % 4;
        paint();
      },
      action === 'walk' ? (1000 * 8) / 60 : action === 'emote' ? 320 : 470
    );
    return () => clearInterval(id);
  }, [p, dir, action, still]);
  return (
    <aside>
      <canvas
        ref={ref}
        className="wc-terrace"
        width={terraceSize[0]}
        height={terraceSize[1]}
        aria-label={origins[p.origin].name + ', facing ' + directions[dir]}
      />
      <div className="wc-turn">
        <button onClick={() => turn([1, 3, 0, 2][dir])} aria-label="Turn left">
          Left
        </button>
        <button onClick={() => turn([2, 0, 3, 1][dir])} aria-label="Turn right">
          Right
        </button>
        <button
          onClick={() => show(action === 'walk' ? 'idle' : 'walk')}
          aria-pressed={action === 'walk'}
        >
          Walk
        </button>
        <button
          onClick={() => show(action === 'emote' ? 'idle' : 'emote')}
          aria-pressed={action === 'emote'}
        >
          {gestures[p.fit.gesture]}
        </button>
      </div>
      <p className="wc-view">
        {origins[p.origin].name} · {cards[p.origin].name}
      </p>
    </aside>
  );
}
function Family({ p, change, show }) {
  const home = origins[p.origin];
  function pick(id) {
    const next = chooseOrigin(p, id);
    const saved = chapter(next);
    change(saved ? { ...next, fit: { ...next.fit, gesture: saved.gesture } } : next);
    show('idle');
  }
  return (
    <>
      <h2>Where you grew up</h2>
      <div className="wc-origin-picker">
        <button
          aria-label="Previous family"
          onClick={() => pick((p.origin + origins.length - 1) % origins.length)}
        >
          ‹
        </button>
        <select aria-label="Family" value={p.origin} onChange={(e) => pick(+e.target.value)}>
          {origins.map((o, i) => (
            <option key={o.name} value={i}>
              {o.name}
            </option>
          ))}
        </select>
        <button aria-label="Next family" onClick={() => pick((p.origin + 1) % origins.length)}>
          ›
        </button>
      </div>
      <p>{home.story}</p>
      <div className="wc-perks">
        <b>+2 {skills[home.primary]}</b>
        <b>+1 {skills[home.secondary]}</b>
        <button
          onClick={() => {
            const fit = familyFit(p.fit, p.origin);
            const answer = chapter(p);
            change({ ...p, fit: answer ? { ...fit, gesture: answer.gesture } : fit });
            show('idle');
          }}
        >
          Try family clothes
        </button>
      </div>
      <FamilyMemory p={p} change={change} show={show} />
    </>
  );
}
export default function FirstStory({ initial, preset, onClose, apply }) {
  const [p, change] = useState(() => initial || { ...defaultCharacter(preset), enabled: true });
  const [tab, select] = useState('Family');
  const [action, choose] = useState('idle');
  const [dir, turn] = useState(0);
  const ref = useRef(null);
  useWardrobePad(ref);
  function show(next) {
    if (next === 'emote') turn(0);
    choose(next);
  }
  useEffect(() => {
    ref.current.querySelector('nav button')?.focus({ preventScroll: true });
  }, []);
  function edit(delta) {
    change({ ...p, fit: { ...p.fit, ...delta } });
  }
  const props = { w: p.fit, edit, preview: true };
  return (
    <div
      className="wc"
      ref={ref}
      role="dialog"
      aria-label="My story"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !e.repeat && !e.defaultPrevented && !e.target.matches('select')) {
          e.preventDefault();
          onClose();
        }
      }}
    >
      <div className="wc-page wc-begin">
        <header className="wc-header">
          <h1>My story</h1>
          <button onClick={onClose}>Back</button>
          <button className="wc-main" onClick={() => apply(p)}>
            Keep story
          </button>
        </header>
        <nav aria-label="My story sections">
          {['Family', 'Outfit', 'Colours', 'Fit'].map((name) => (
            <button
              key={name}
              aria-pressed={tab === name}
              onClick={() => {
                select(name);
                show('idle');
                ref.current.scrollTop = 0;
              }}
            >
              {name}
            </button>
          ))}
        </nav>
        <div className="wc-window">
          <Window {...{ p, action, show, dir, turn }} />
          <section>
            {tab === 'Family' && <Family {...{ p, change, show }} />}
            {tab === 'Outfit' && <Outfit {...props} origin={p.origin} />}
            {tab === 'Colours' && <Colours {...props} />}
            {tab === 'Fit' && (
              <>
                <Fit {...props} show={show} />
                <Reader p={p} change={change} />
              </>
            )}
          </section>
        </div>
        <footer>
          <small>
            You can change this later in Wardrobe. Your journey starts when you choose Begin.
          </small>
          <button className="wc-main" onClick={() => apply(p)}>
            Use this look
          </button>
        </footer>
      </div>
    </div>
  );
}
