import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { SPECIES } from '../catalogue.js';
import { sites, poles, baits, primeTide, track } from '../field.js';
import { waters, rigs } from '../beds.js';
import { FieldWord } from '../FieldWords.jsx';
import { useSettings } from '../../shell/settings.js';
import Landing from './Landing.jsx';
import {
  advance,
  almanac,
  begin,
  finish,
  forecast,
  hit,
  landAt,
  pulse,
  pulls,
  pressure,
  resumable,
  rodBoard,
  snapshot,
  span,
} from './line.js';
import './shore.css';

function Arrow({ drift }) {
  const words =
    drift === 0
      ? 'الْمَاءُ سَاكِنٌ.'
      : drift > 0
        ? 'يَدْفَعُ التَّيَّارُ الْعَوَّامَةَ إِلَى الْيَمِينِ.'
        : 'يَدْفَعُ التَّيَّارُ الْعَوَّامَةَ إِلَى الْيَسَارِ.';
  return (
    <div className="fp-flow">
      <bdi className="kt-ar" dir="rtl" lang="ar">
        {words}
      </bdi>
      <span>
        {drift === 0
          ? 'Still water'
          : 'Drift · ' + Math.abs(drift) + (drift > 0 ? ' right' : ' left')}
      </span>
    </div>
  );
}
export function FishForecast({ s, id, save }) {
  return (
    <details className="fp-future">
      <summary>Next good tides for {SPECIES[id][0]}</summary>
      <p>
        {waters(id)[0]} · {primeTide(id)} tide. Keep this fish in sight as you move to the next
        tide.
      </p>
      <div className="fg-row">
        <button
          aria-pressed={s.target === id}
          onClick={() => save(s.target === id ? { ...s, target: null } : track(s, id))}
        >
          {s.target === id ? 'Follow the shoal' : 'Stay with this fish'}
        </button>
        {s.target === id && <span>Tracking {SPECIES[id][0]}</span>}
      </div>
      <div className="fp-tides">
        {almanac(s, id).map((row) => (
          <div key={row.weather}>
            <FieldWord id={row.weather} listen={false} />
            <small>
              {!row.in ? 'Now' : row.in === 1 ? 'Next tide' : 'In ' + row.in + ' tides'}
            </small>
          </div>
        ))}
      </div>
    </details>
  );
}
export function RodBook({ s, save, open }) {
  const { rows, clean, trophies, skies, tides } = rodBoard(s);
  const [part, show] = useState(0);
  if (!rows.length) return null;
  const page = Math.min(part, Math.floor((rows.length - 1) / 6));
  return (
    <details className="fp-records">
      <summary>
        Rod book · {rows.length} of {SPECIES.length} fish · {trophies}{' '}
        {trophies === 1 ? 'trophy' : 'trophies'}
      </summary>
      <p>
        Best lengths in game marks. Lift on the best tide and keep a trophy in the steady band from
        start to finish for a gold line.
      </p>
      <div className="fg-row">
        <strong>Gold lines · {clean}</strong>
        <span>
          {skies}/4 skies · {tides}/4 tides
        </span>
      </div>
      {rows.slice(page * 6, page * 6 + 6).map(({ id, name, best, count, where, clean, trophy }) => (
        <div key={id} className="fp-entry">
          <div>
            <strong>
              {name} · {best.length} marks
            </strong>
            <small>
              {(clean ? 'Gold line · ' : trophy ? 'Trophy · ' : '') + where} · {best.tide} ·{' '}
              <FieldWord id={best.weather} listen={false} />
            </small>
            <small>
              {poles[best.pole]} · {baits[best.bait]} · {rigs[best.rig]?.name} · Caught {count}
            </small>
          </div>
          <button
            onClick={() => {
              save(track(s, id));
              open();
            }}
          >
            Track again
          </button>
        </div>
      ))}
      {rows.length > 6 && (
        <div className="fg-row">
          <button disabled={!page} onClick={() => show(page - 1)}>
            Earlier
          </button>
          <small>
            {page + 1} / {Math.ceil(rows.length / 6)}
          </small>
          <button disabled={page * 6 + 6 >= rows.length} onClick={() => show(page + 1)}>
            Later
          </button>
        </div>
      )}
    </details>
  );
}

function Balance({ v, m }) {
  const load = Math.round(m.load),
    range = Math.ceil(m.distance);
  return (
    <div className="fp-dials">
      <div>
        <span>
          Line · {pressure(load)} {load}
        </span>
        <div
          className="fp-band"
          role="meter"
          aria-label="Line tension"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={load}
          aria-valuetext={pressure(load) + ' ' + load}
        >
          <i style={{ left: load + '%' }} />
        </div>
      </div>
      <div>
        <span>{range > 0 ? range + ' marks to shore' : 'Steady the line'}</span>
        <div className="fp-distance">
          <i style={{ width: Math.max(0, 100 - (100 * m.distance) / v.length) + '%' }} />
        </div>
      </div>
    </div>
  );
}
export default function Angler({ s, save, leave, sound, manual, setManual }) {
  const still = useSettings().reducedMotion;
  // Retain the same conditions at the edge of the pier until a cast ends.
  const [v] = useState(() => forecast(s));
  const [old] = useState(() => resumable(s, v));
  const [aim, mark] = useState(old?.m.aim ?? 50);
  const [m, paint] = useState(old?.m ?? null);
  const [paused, pause] = useState(!!old);
  const [gloss, hints] = useState(true);
  const [mode, setMode] = useState(old?.calm ?? manual);
  const calm = mode || still;
  const current = useRef(m),
    request = useRef(m?.action ?? 1),
    done = useRef(false);
  const wrapper = useRef(null),
    handle = useRef({}),
    start = useRef(0);
  const [flight, throwing] = useState(0);
  const [action, pick] = useState(request.current);
  const prompt = m ? pulse(v, m.ticks) : null;
  const aligned = hit(v, aim);
  const aimAt = landAt(v, aim);
  const castButton = useRef(null);
  const once = (r) => {
    if (done.current) return;
    done.current = true;
    const [next, line] = finish(s, v, r);
    save(next);
    leave(line);
    sound?.shot(r.status === 'landed' ? 'word-added' : 'page');
  };
  const store = (r, quiet = calm) => {
    if (!done.current) save(snapshot(s, v, r, quiet));
  };
  const stop = () => {
    if (done.current) return;
    done.current = true;
    save(snapshot(s, v, null));
    leave('');
  };
  const hold = () => {
    if (!current.current || done.current || paused) return;
    pause(true);
    throwing(0);
    store(current.current);
  };
  const switchMode = (quiet) => {
    setMode(quiet);
    setManual(quiet);
    throwing(0);
    if (current.current) {
      store(current.current, quiet);
      if (!quiet) pause(true);
    }
  };
  const send = (r) => {
    if (done.current) return;
    const last = current.current;
    current.current = r;
    if (r.status !== 'pull') {
      once(r);
      return;
    }
    paint(r);
    if (!last || Math.floor(last.ticks / span) !== Math.floor(r.ticks / span)) store(r);
  };
  const cast = () => {
    if (done.current || current.current) return;
    const r = begin(v, aim);
    if (!calm && r.status === 'pull') {
      start.current = performance.now();
      throwing(start.current);
    }
    send(r);
  };
  const choose = (k) => {
    if (paused || done.current || !current.current) return;
    request.current = k;
    pick(k);
    if (calm) {
      const r = current.current;
      send(advance(v, r, k, span - (r.ticks % span)));
    }
  };
  useLayoutEffect(() => {
    handle.current = {
      cast,
      send,
      hold,
      choose,
      toggle: () => (paused ? pause(false) : hold()),
      step: (d) => mark((x) => Math.min(100, Math.max(0, x + d))),
    };
  });
  useLayoutEffect(() => {
    const panel = wrapper.current?.closest('.fg-book');
    if (panel) panel.scrollTop = 0;
    castButton.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) handle.current.hold();
    };
    const rest = () => handle.current.hold();
    window.addEventListener('blur', rest);
    window.addEventListener('pagehide', rest);
    document.addEventListener('visibilitychange', hide);
    return () => {
      window.removeEventListener('blur', rest);
      window.removeEventListener('pagehide', rest);
      document.removeEventListener('visibilitychange', hide);
    };
  }, []);
  const started = !!m;
  useEffect(() => {
    if (!started || calm || paused) return;
    let raf,
      previous,
      credit = 0;
    function tick(now) {
      if (done.current) return;
      if (flight) {
        if (now - flight >= 480) throwing(0);
        else raf = requestAnimationFrame(tick);
        return;
      }
      if (document.hidden) {
        handle.current.hold();
        return;
      }
      credit += (Math.max(0, Math.min(100, now - (previous ?? now))) * span) / v.beatMs;
      previous = now;
      const part = Math.floor(credit);
      if (part > 0) {
        credit -= part;
        handle.current.send(advance(v, current.current, request.current, part));
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, calm, paused, v, flight]);
  useEffect(() => {
    function key(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      const api = handle.current;
      if (e.code === 'KeyP' && current.current && !e.repeat) {
        e.preventDefault();
        api.toggle();
        return;
      }
      if (current.current) {
        const i = ['Digit1', 'Digit2', 'Digit3'].indexOf(e.code);
        if (i >= 0 && !e.repeat) {
          e.preventDefault();
          api.choose(i);
        }
      } else if (e.code === 'KeyF' && !e.repeat) {
        e.preventDefault();
        api.cast();
      } else if (['ArrowLeft', 'ArrowRight'].includes(e.key) && e.target.type !== 'range') {
        e.preventDefault();
        api.step((e.key === 'ArrowLeft' ? -1 : 1) * (e.shiftKey ? 5 : 1));
      }
    }
    window.addEventListener('keydown', key);
    let raf,
      down = null;
    function pad() {
      const p = Array.from(navigator.getGamepads?.() || []).find(Boolean);
      if (p) {
        const now = p.buttons.map((b) => b.pressed);
        const press = (i) => now[i] && down && !down[i];
        const api = handle.current;
        if (current.current) {
          if (press(9)) api.toggle();
          else if (press(0)) api.choose(0);
          else if (press(2)) api.choose(1);
          else if (press(1)) api.choose(2);
        } else {
          if (press(14)) api.step(-1);
          if (press(15)) api.step(1);
          if (press(0)) api.cast();
        }
        down = now;
      } else down = null;
      raf = requestAnimationFrame(pad);
    }
    if (navigator.getGamepads) raf = requestAnimationFrame(pad);
    return () => {
      window.removeEventListener('keydown', key);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={wrapper} className="fp-live">
      <div className="fg-row">
        <strong>
          {sites[s.site]} · {waters(v.id)[0]}
        </strong>
        <span>
          {v.tide} tide · <FieldWord id={v.weather} listen={false} />
        </span>
      </div>
      <Landing
        view={v}
        aim={m ? null : aim}
        setAim={m ? null : mark}
        still={calm || paused}
        flight={flight}
        m={m}
      />
      {!m ? (
        <div className="fp-aim">
          <Arrow drift={v.drift} />
          <p>Tap the water or move the slider. Land the red float inside the gold ring.</p>
          <label className="fp-range">
            Aim {aim}
            <input
              type="range"
              aria-label="Cast position"
              min={0}
              max={100}
              value={aim}
              onChange={(e) => mark(Number(e.target.value))}
            />
          </label>
          <div className="fg-row fp-target">
            <span role="status">
              {aligned ? 'In range' : 'Outside'} · Landing {aimAt}
            </span>
            <strong>
              Centre {v.centre} ± {v.tolerance}
            </strong>
          </div>
          <div className="fg-row">
            <button className="fg-gold" ref={castButton} onClick={cast}>
              Cast line
            </button>
            <button onClick={stop}>Back to shore</button>
          </div>
          <small>
            {SPECIES[v.id][0]} · {poles[v.pole]} · {baits[v.bait]} · {rigs[v.rig]?.name}
          </small>
        </div>
      ) : (
        <>
          <Balance v={v} m={m} />
          <div className="fp-flow" role="status" aria-atomic="true">
            <bdi className="kt-ar" lang="ar" dir="rtl">
              {prompt.ar}
            </bdi>
            {gloss && !paused && (
              <span>
                {prompt.en} {prompt.cue}.
              </span>
            )}
            {paused && <strong>Paused · The line is safe.</strong>}
          </div>
          {!calm && (
            <div className="fp-next" aria-hidden="true">
              <i style={{ width: 100 - ((m.ticks % span) * 100) / span + '%' }} />
            </div>
          )}
          <div className="fp-pulls">
            {pulls.map((p, k) => (
              <button
                key={p.cue}
                aria-pressed={calm ? undefined : action === k}
                disabled={paused}
                onClick={() => choose(k)}
              >
                <small aria-hidden="true">{k + 1}</small> {p.cue}
              </button>
            ))}
          </div>
          {m.out > 0 && (
            <strong className="fp-hurry">
              {m.load < 50 ? 'Too slack. Reel in.' : 'Too tight. Let out.'}
            </strong>
          )}
          <div className="fg-row fp-options">
            <button
              className={paused ? 'fg-gold' : ''}
              onClick={() => (paused ? pause(false) : hold())}
            >
              {paused ? 'Carry on' : 'Pause'}
            </button>
            {paused ? (
              <button
                onClick={() =>
                  leave('Your line is waiting. Resume it before changing the tide or your kit.')
                }
              >
                Keep for later
              </button>
            ) : (
              <label>
                <input type="checkbox" checked={gloss} onChange={(e) => hints(e.target.checked)} />{' '}
                English hints
              </label>
            )}
            <button onClick={stop}>Withdraw line</button>
          </div>
        </>
      )}
      <div className="fg-row fp-options">
        {still ? (
          <span>Calm mode · Move at your own pace.</span>
        ) : (
          <label>
            <input type="checkbox" checked={calm} onChange={(e) => switchMode(e.target.checked)} />{' '}
            Calm mode
          </label>
        )}
        <small>
          {calm ? 'One pull per turn.' : 'Choose a pull. It stays on until you change it.'}
        </small>
      </div>
      <details className="fp-rules">
        <summary>How to bring a fish in</summary>
        <p>
          Allow for the current. If the float drifts 4 to the right, aim 4 to the left. A miss moves
          the tide on. Every fish goes back into the water.
        </p>
        <p>
          Stay in the middle band, from 28 to 72. Reel in as the fish comes close, hold when it
          turns, and let out when it pulls away. A long spell near either end lets it slip away.
        </p>
        <p>
          Land near the centre and keep a steady line for a trophy. A perfect line on the best tide
          leaves a gold mark. Your rod book and aquarium keep the result.
        </p>
        <p>
          Keys · Left or right to aim, F to cast. 1 reels in, 2 holds, 3 lets out. P pauses. On a
          controller, use the direction pad and A to cast, then A, X, B and Start.
        </p>
      </details>
    </div>
  );
}
