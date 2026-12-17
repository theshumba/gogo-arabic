import { useEffect, useMemo, useRef, useState } from 'react';
import { readSettings } from '../../shell/settings.js';
import { readLook } from '../../shell/looks.js';
import { traveller } from '../../character/traveller.js';
import { stopWord } from '../../shell/sound.js';
import { loadArt } from '../fieldPaint.js';
import { Order } from '../FieldWords.jsx';
import { siteFor, travel, travelDays, arrivalSupplies, weatherAt } from '../routes.js';
import { lines, stages, leg, schedule, hasMark } from './legs.js';
import { scenery, paintTravel, high, wide } from './skyline.js';
import { connectFieldPad } from '../fieldPad.js';
import './voyage.css';
const show = (n) => (n > 0 ? '+' + n : String(n));
function Ribbon({ sheet, state, flag }) {
  const ref = useRef(null);
  const [art, ready] = useState(null);
  const [row] = useState(() => traveller(readLook().row));
  const [slow] = useState(() => readSettings().reducedMotion);
  const sky = useMemo(() => scenery(sheet), [sheet]);
  const last = useRef(state.i);
  useEffect(() => {
    let on = true;
    loadArt().then((a) => {
      if (on) ready(a);
    });
    return () => {
      on = false;
    };
  }, []);
  useEffect(() => {
    if (!art) return;
    const animate = !slow && last.current + 1 === state.i;
    const start = performance.now();
    let raf;
    last.current = state.i;
    function draw(t) {
      const frac = animate ? Math.max(0, Math.min(1, (t - start) / 330)) : 1;
      paintTravel(ref.current, sky, sheet, state, art, row, frac, flag);
      if (frac < 1) raf = requestAnimationFrame(draw);
    }
    draw(start);
    return () => cancelAnimationFrame(raf);
  }, [sky, sheet, art, row, state, flag, slow]);
  return (
    <canvas
      ref={ref}
      width={wide}
      height={high}
      className="ef-country"
      aria-label={lines[sheet.mode][2] + ' to ' + sheet.world.name}
    />
  );
}
export function resume(st) {
  const p = st.pilot;
  return !!(
    p &&
    p.day === st.turn &&
    p.from === st.site &&
    typeof p.dest === 'string' &&
    p.dest !== st.site &&
    siteFor(p.dest).id === p.dest &&
    Number.isInteger(p.mode) &&
    lines[p.mode]
  );
}
export default function Voyage({ st, mode, dest, route, send, back, land }) {
  const sheet = useMemo(() => schedule(st, dest, mode), [st, dest, mode]);
  const active =
    resume(st) &&
    st.pilot.dest === dest.id &&
    st.pilot.mode === mode &&
    st.pilot.seed === sheet.seed;
  const state = useMemo(() => leg(sheet, active ? st.pilot.used : []), [sheet, active, st.pilot]);
  const { i, done, options, y, shift } = state;
  const [help, assist] = useState(false),
    [note, tell] = useState('');
  const box = useRef(null);
  const { world, weather } = sheet;
  const [word, en, title, scale, a, b, c, rule] = lines[mode];
  const signal = sheet.targets[i + 2 - (i % 2)];
  const rewarded = hasMark(st, world, mode);
  const cmds = [a, b, c];
  const hint = options.find((o) => o.viable);
  const act = (act, value) =>
    send({ type: 'voyage', site: st.site, dest: dest.id, mode, i, act, value });
  function steer(cmd) {
    if (!active || done) return;
    if (!options[cmd].ok) {
      tell(
        options[cmd].safe
          ? 'That would miss the gold signal. Try another control or undo a step.'
          : 'That leads off the board. Try another control.'
      );
      return;
    }
    if (act('steer', cmd)) tell('');
  }
  function undo() {
    if (active && i > 0 && act('undo')) tell('');
  }
  useEffect(() => {
    const root = box.current;
    root.focus({ preventScroll: true });
    root.scrollIntoView({ block: 'nearest' });
    const disconnect = connectFieldPad(root);
    return () => {
      disconnect?.();
      stopWord();
    };
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('select,input') || e.metaKey || e.ctrlKey || e.altKey || e.repeat)
        return;
      const cmd = { ArrowUp: 2, ArrowDown: 0, ArrowLeft: 1, KeyW: 2, KeyS: 0, KeyA: 1 }[e.code];
      if (cmd === undefined && e.code !== 'KeyE' && e.code !== 'ArrowRight') return;
      e.preventDefault();
      e.stopPropagation();
      if (e.code === 'KeyE') {
        if (!active || done) box.current?.querySelector('.primary,.ef-label')?.focus();
        else steer(1);
      } else if (e.code === 'ArrowRight') undo();
      else steer(cmd);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });
  const arrival = weatherAt(world, dest, st.turn + travelDays(mode));
  return (
    <section className="ex-side ef-card eq-voyage" ref={box} tabIndex={-1}>
      <div className="ex-kicker">
        {travel[mode][0]} · {weather}
      </div>
      <h3>{title}</h3>
      <Ribbon sheet={sheet} state={state} flag={st.field?.flag} />
      <p>
        {world.name} · {dest.name} · {route.cost} {route.cost === 1 ? 'fare' : 'fares'}
      </p>
      {!active ? (
        <>
          <p>
            Choose the departure label for <strong>{en}</strong>. Steer from right to left through
            four gold signals.
          </p>
          <Order
            labels={[word, lines[(mode + 1) % 9][0], lines[(mode + 5) % 9][0]]}
            seed={sheet.seed}
            answer={(word) => act('board', word)}
          />
          {resume(st) && (
            <small>
              Boarding replaces your other unfinished departure. You only pay on arrival.
            </small>
          )}
        </>
      ) : done ? (
        <>
          <p>
            All four signals reached. Arrive on day {st.turn + travelDays(mode) + 1} with{' '}
            {arrivalSupplies(mode, st, world)} provisions. Expect {arrival.weather.toLowerCase()}{' '}
            weather.
          </p>
          <button
            className="primary"
            onClick={() => {
              if (act('land')) land();
            }}
          >
            Arrive at {world.name}
          </button>
        </>
      ) : (
        <>
          <p aria-live="polite">
            {scale} {y + 1} · Drift {show(shift)} · Signal at {scale.toLowerCase()} {signal + 1} in{' '}
            {i % 2 ? 'one step' : 'two steps'}.
          </p>
          <div className="eq-steering">
            {[2, 1, 0].map((k) => (
              <button
                key={k}
                onClick={() => steer(k)}
                className={help && hint?.cmd === k ? 'primary' : ''}
              >
                {cmds[k]}
                <small>{options[k].safe ? scale + ' ' + (options[k].y + 1) : 'Off route'}</small>
              </button>
            ))}
          </div>
          <div className="ex-actions">
            <button disabled={!i} onClick={undo}>
              Undo
            </button>
            <button className="ex-link" aria-pressed={help} onClick={() => assist(!help)}>
              {help ? 'Hide the guide' : 'Show a safe route'}
            </button>
          </div>
          <p role="status">
            {!hint
              ? 'You cannot reach every remaining signal from here. Undo one step.'
              : note ||
                (help
                  ? 'Follow the highlighted control.'
                  : mode === 8 && sheet.trim
                    ? 'Your sail trim cancels the tide.'
                    : rule)}
          </p>
          <small>
            Step {i + 1}/{stages}. Up, left or down choose a control. Right undoes a step. The
            buttons show the result including drift.
          </small>
        </>
      )}
      <p>
        {rewarded
          ? 'You already have this route stamp.'
          : 'Earn a sample on your first ' +
            travel[mode][0].toLowerCase() +
            ' passage to this world.'}
      </p>
      <button onClick={back}>Back to travel</button>
      {active && (
        <small>Saved for today. Departing elsewhere or advancing the day closes this run.</small>
      )}
    </section>
  );
}
