import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { store } from '../../store/store.js';
import { hearOpeningWord } from '../../store/slices/openingSlice.js';
import { quiet, voiceFor, playWord, stopWord } from '../shell/sound.js';
import { useSettings } from '../shell/settings.js';
import { origins } from './profile.js';
import {
  cols,
  rows,
  desk,
  xy,
  tile,
  stops,
  floor,
  start,
  goal,
  here,
  route,
  nextItem,
  advance,
  headings,
  score,
  returnToDesk,
} from './round.js';
import { drawYard } from './yard.js';

export function CardWord({ id, reveal = true }) {
  const w = WORDS[id];
  const [failed, mark] = useState('');
  useEffect(() => () => stopWord(), [id]);
  return (
    <div className="wc-word">
      <bdi lang="ar" dir="rtl">
        {w.ar}
      </bdi>
      {reveal && (
        <span>
          {w.tr} · {w.en}
        </span>
      )}
      {failed !== id && !quiet() && voiceFor(id, w.ar) && (
        <button
          onClick={async () => {
            if (await playWord(id, w.ar)) store.dispatch(hearOpeningWord({ id, at: Date.now() }));
            else mark(id);
          }}
        >
          Hear
        </button>
      )}
    </div>
  );
}
const delay = (1000 * 16) / 60;
export function Yard({ r, move }) {
  const ref = useRef(null);
  const still = useSettings().reducedMotion;
  useEffect(() => {
    const g = ref.current.getContext('2d');
    g.imageSmoothingEnabled = false;
    let id;
    const stamp = performance.now();
    function paint(t) {
      const fraction =
        still || r.prev === r.pos ? 1 : Math.min(1, Math.max(0, (t - stamp) / delay));
      drawYard(g, r, r.done === 'Delivered' ? 1 : 0, fraction);
      if (fraction < 1) id = requestAnimationFrame(paint);
    }
    paint(stamp);
    return () => cancelAnimationFrame(id);
  }, [r, still]);
  return (
    <canvas
      ref={ref}
      width={cols * 16}
      height={rows * 16}
      className="wc-yard"
      aria-label="Three stalls above and three below. The return mat is in the middle."
      onClick={(e) => {
        if (!move) return;
        const b = e.currentTarget.getBoundingClientRect();
        const x = Math.floor(((e.clientX - b.left) / b.width) * cols),
          y = Math.floor(((e.clientY - b.top) / b.height) * rows);
        if (y < 3 || y > 7) {
          const stop = stops[(y < 3 ? 0 : 3) + (x < 5 ? 0 : x < 10 ? 1 : 2)];
          move(stop);
        } else if (y === 5 && Math.abs(x - 7) <= 1) move(desk);
        else if (floor(tile(x, y))) move(tile(x, y));
      }}
    />
  );
}

export function Rounds({ p, circuit, choose, begin }) {
  const preview = start(p, circuit);
  return (
    <>
      <h2>Try a delivery</h2>
      <p>
        Test this outfit in the market before you wear it. Pick up three orders and return them to
        the centre mat. No timer. Read an item without a hint or guide to earn four extra points.
      </p>
      <label>
        Customer
        <select value={circuit} onChange={(e) => choose(+e.target.value)}>
          {origins.map((o, i) => (
            <option key={o.name} value={i}>
              {o.name}
              {p.scores[i] ? ' · ' + p.scores[i] + ' points' : ''}
            </option>
          ))}
        </select>
      </label>
      {preview ? (
        <>
          <p>
            {preview.energy} steps · {preview.capacity} parcel spaces · {preview.skill.focus} free
            translations
          </p>
          <button className="wc-main" onClick={() => begin(preview)}>
            Start delivery
          </button>
        </>
      ) : (
        <p>Adjust your aids to fit within the power and heat limits.</p>
      )}
      <p>
        Best scores are saved on this device. Completing new routes increases the power and heat
        limits of your kit.
      </p>
      <div className="wc-scoreboard">
        {origins.map((o, i) => (
          <button key={i} aria-pressed={i === circuit} onClick={() => choose(i)}>
            {o.name}
            <small>{p.scores[i] ? p.scores[i] + ' points' : 'New route'}</small>
          </button>
        ))}
      </div>
    </>
  );
}
export function Delivery({ initial, p, saveScore, back, sound }) {
  const [r, set] = useState(initial);
  const [dest, walk] = useState(null);
  const [leaving, exit] = useState(false);
  const controls = useRef();
  const still = useSettings().reducedMotion;
  const [note, say] = useState('');
  function play(a, byPath = false) {
    if (!byPath) walk(null);
    if (leaving || r.done) return;
    const next = advance(r, a);
    if (next === r) return;
    if (next.done || next.pos === dest) walk(null);
    if (next.done === 'Delivered') {
      sound?.shot('word-added');
      if (!saveScore(next)) say('This score could not be saved on this device.');
    } else if (a === 'collect') sound?.shot(next.inBag !== r.inBag ? 'page' : 'bump');
    else if (next.pos !== r.pos) sound?.shot('step');
    controls.current.run = next;
    set(next);
  }
  function close() {
    walk(null);
    if (r.done) return back();
    exit(!leaving);
  }
  controls.current = { run: r, play, close };
  useEffect(() => {
    function onKey(e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.code === 'Escape' && !e.repeat) {
        controls.current.close();
        return;
      }
      const action = headings[e.code] || { KeyZ: 'collect', KeyH: 'hint' }[e.code];
      if (!action) return;
      e.preventDefault();
      if (!e.repeat || headings[e.code]) controls.current.play(action);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    if (dest == null || r.pos === dest || leaving || r.done) return;
    const next = route(r.pos, dest)[0];
    const id = setTimeout(
      () => controls.current.run === r && controls.current.play(next, true),
      still ? 28 : delay
    );
    return () => clearTimeout(id);
  }, [dest, r, leaving, still]);
  const heading = () => {
    if (r.done) return r.done;
    if (returnToDesk(r)) return 'Return to the centre mat';
    return 'Find item ' + (r.sent + r.inBag + 1) + ' of 3';
  };
  const walking = dest !== null && dest !== r.pos;
  const move = (to) => walk(r.pos === to ? null : to);
  const [x, y] = xy(goal(r));
  const guide =
    goal(r) === desk
      ? 'centre'
      : (y === 3 ? 'upper ' : 'lower ') + (x === 2 ? 'left' : x === 7 ? 'middle' : 'right');
  return (
    <>
      <header className="wc-header">
        <h1>{origins[r.id].name}</h1>
        <button onClick={close}>
          {r.done ? 'Done' : leaving ? 'Keep playing' : 'Leave delivery'}
        </button>
      </header>
      <div className="wc-delivery">
        <section>
          <Yard r={r} move={r.done || leaving ? null : move} />
          <div className="wc-readout">
            <span>Steps {Math.max(0, r.energy)}</span>
            <span>
              Bag {r.inBag}/{r.capacity}
            </span>
            <span>Delivered {r.sent}/3</span>
          </div>
        </section>
        <section>
          {leaving ? (
            <>
              <h2>End this attempt?</h2>
              <p>Your outfit and previous records are safe.</p>
              <button onClick={back}>End attempt</button>
            </>
          ) : r.done ? (
            <>
              <h2>{heading()}</h2>
              <p>{r.message}</p>
              {r.done === 'Delivered' && (
                <>
                  <h3>
                    {score(r)} points · Best {p.scores[r.id]}
                  </h3>
                  <p>
                    50 base · {r.energy} steps left · {r.skill.craft * 3} craft · {r.read * 4}{' '}
                    reading · {r.penalty} lost to rough flooring
                  </p>
                </>
              )}
              <p>{note}</p>
              <button
                className="wc-main"
                onClick={() => {
                  say('');
                  set(start(p, r.id));
                }}
              >
                Try again
              </button>
              <button onClick={back}>Back to wardrobe</button>
            </>
          ) : (
            <>
              <h2>{heading()}</h2>
              {!returnToDesk(r) && (
                <div className="wc-line">
                  <CardWord id={nextItem(r)} reveal={r.hint} />
                  {!r.hint && (
                    <button onClick={() => play('hint')}>
                      {r.focus ? 'Free hint' : 'Hint · 1 step'}
                    </button>
                  )}
                </div>
              )}
              <p role="status">
                {r.message || 'Follow the signs. The dark loose tiles take an extra step.'}
              </p>
              {here(r) ? (
                <button className="wc-main" onClick={() => play('collect')}>
                  {r.pos === desk ? 'Deliver order' : 'Pick up'}
                </button>
              ) : (
                <button
                  className="wc-main"
                  onClick={() => {
                    if (walking) walk(null);
                    else {
                      if (!returnToDesk(r)) play('guide');
                      move(goal(r));
                    }
                  }}
                >
                  {walking ? 'Stop walking' : 'Guide me' + (r.hint ? ' · ' + guide : '')}
                </button>
              )}
              <div className="wc-controls">
                <span />
                <button onClick={() => play('up')}>Up</button>
                <span />
                <button onClick={() => play('left')}>Left</button>
                <button onClick={() => play('collect')}>
                  {r.pos === desk ? 'Deliver' : 'Collect'}
                </button>
                <button onClick={() => play('right')}>Right</button>
                <span />
                <button onClick={() => play('down')}>Down</button>
              </div>
              <small>
                Tap the floor or a stall, or use arrow keys. Z collects and delivers. H shows a
                hint.
              </small>
              <details>
                <summary>Route bonuses</summary>
                <p>
                  Free steps {r.speed} · Free hints {r.focus} · Safe steps {r.guard} · Padding{' '}
                  {r.padding}
                </p>
                <p>
                  Loose tiles cost an extra step and two points if you are carrying a parcel. Plan a
                  smoother route or use your aids.
                </p>
              </details>
            </>
          )}
        </section>
      </div>
    </>
  );
}
