import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSettings } from '../../shell/settings.js';
import { useDeckInput, menuAction } from '../deckInput.js';
import { gardens } from './calls.js';
import { tools } from './tools.js';
import { add, dirs, valid } from './floor.js';
import { start, step, can, phase, actionNames, configuration } from './round.js';
import { openLog, pack, begin, choose, leave, newPage, has, shift } from './log.js';
import { advice } from './guide.js';
import { Roof } from './Roof.jsx';
import { Stats, Aim, Task } from './Notices.jsx';
import { Outfit, Pause, End } from './Directory.jsx';
import { Deck, Plan, inspect } from './Controls.jsx';
import './glass.css';

const pad = {
  primary: 'tap',
  secondary: 'press',
  crew0: 'lock',
  crew1: 'change',
  crew2: 'rest',
  crew3: 'travel',
  lead: 'commit',
  relay: 'hint',
};
const letters = { crew0: 0, crew1: 1, crew2: 2, crew3: 3 };
function project(run, orders) {
  const trail = [];
  let active = run,
    beats = 0;
  for (const cmd of orders) {
    const d = step(active, cmd);
    if (d === active || cmd === 'english' || cmd === 'help') break;
    if (active.at !== d.at) trail.push(d.at);
    if (active.turns !== d.turns) beats++;
    active = d;
  }
  return { run: active, trail, beats };
}
function recover(s, raw) {
  const run = s.active?.run;
  if (!run || run.mode !== 2 || run.done || !Array.isArray(raw) || raw.length > 25) return [];
  const valid = [];
  for (const cmd of raw) {
    if (typeof cmd !== 'string' || cmd.length > 11 || cmd === 'english' || cmd === 'help')
      return [];
    const a = project(run, valid);
    if (a.beats >= 5 || a.run.done || step(a.run, cmd) === a.run) return [];
    valid.push(cmd);
  }
  return valid;
}
export default function Glasshouse({ legacy, save, back, onClose, sound, issue, room }) {
  const [book, render] = useState(() => {
    const s = openLog(legacy.glasshouse);
    if (room == null || (s.active && !s.active.run.done) || s.config.garden === room) return s;
    return choose(leave(s), configuration(room, 0, room, s.config.mode));
  });
  const [list, write] = useState(() => recover(book, legacy.glasshouse?.queue));
  const [running, execute] = useState(false);
  const [held, pause] = useState(() => (book.active && !book.active.run.done ? 'hold' : ''));
  const [aiming, target] = useState(false);
  const [award, grant] = useState(false);
  const [why, explain] = useState('');
  const frame = useRef(null),
    buttons = useRef(null);

  const settings = useSettings();
  const current = useRef(book),
    pending = useRef(list);
  const preview = useMemo(() => start(book.config), [book.config]);
  const r = book.active?.run ?? preview,
    live = !!book.active && !r.done;
  const moving = live && !held;
  const planning = moving && r.mode === 2 && !running;
  const next = useMemo(() => project(r, list), [r, list]);
  const view = planning ? next.run : r;
  const show = moving && r.help ? advice(r) : null;
  const say = (text) => {
    explain(text);
  };
  function put(s, q = [], bolts = 0) {
    current.current = s;
    pending.current = q;
    render(s);
    write(q);
    save({ ...pack(s), queue: q, settled: !!s.active?.run?.done }, bolts);
  }
  function change(s) {
    execute(false);
    grant(false);
    pause('');
    target(false);
    explain('');
    put(s);
  }
  function hold() {
    if (!live) return;
    if (held) {
      pause('');
      explain('');
      return;
    }
    execute(false);
    target(false);
    pause('hold');
  }
  function commit() {
    if (planning && list.length) {
      if (next.beats === 0) {
        say('Add a step or stroke to the plan.');
        return;
      }
      execute(true);
      target(false);
      explain('');
    }
  }
  function advance(cmd, remaining = []) {
    const s = current.current;
    if (!s.active || s.active.run.done) return;
    const before = s.active.run;
    const { book: b, bolts } = shift(s, cmd);
    const result = b.active.run;
    if (result === before) {
      if ((cmd === 'tap' || cmd === 'press') && before.recovery)
        say('The tool needs another beat. Move, guard or rest.');
      else if (actionNames.includes(cmd)) say('Rest to recover stamina.');
      execute(false);
      return;
    }
    if (result.turns !== before.turns) {
      if (result.done === 'restored') sound.shot('door-open');
      else if (result.flash?.splash) sound.shot('water');
      else if (result.sounded.length > before.sounded.length || result.hp < before.hp)
        sound.shot('bump');
      else if (before.at !== result.at) sound.shot('step');
    }
    if (bolts) grant(true);
    const message = phase(before) !== 'bells' && phase(result) === 'bells';
    if (result.done || message) {
      target(false);
      remaining = [];
      if (message && before.mode === 1) pause('study');
    }
    if (!remaining.length) execute(false);
    say('');
    put(b, remaining, bolts);
  }
  function command(cmd) {
    if (!live || running) return;
    if (held && !(cmd === 'english' || cmd.startsWith('tool@') || cmd.startsWith('sleeve@')))
      return;
    const plan = pending.current,
      base = current.current.active.run;
    const control = planning ? project(base, plan) : { run: base };
    const scene = control.run;
    if (aiming && Object.hasOwn(dirs, cmd)) {
      const to = add(scene.aim, ...dirs[cmd]);
      if (!valid(to)) return;
      cmd = 'aim@' + to;
    }
    if (cmd === 'lock') target(false);
    if (planning && !['help', 'english'].includes(cmd) && !held) {
      if (!plan.length && !actionNames.includes(cmd)) return advance(cmd);
      if (scene.done || control.beats >= 5 || plan.length >= 25) {
        say('Play the plan or undo a step.');
        return;
      }
      if (actionNames.includes(cmd) && !can(scene, cmd)) {
        say('Add a rest or change the last step.');
        return;
      }
      say('');
      put(current.current, [...plan, cmd]);
    } else advance(cmd, plan);
  }
  function undo() {
    if (planning && list.length) {
      say('');
      put(current.current, list.slice(0, -1));
    }
  }
  const clock = useRef(null);
  clock.current = () => {
    if (!moving || document.hidden) return;
    const q = pending.current;
    if (running && q.length) advance(q[0], q.slice(1));
    else if (r.mode === 1) advance('rest');
  };
  useEffect(() => {
    if (!moving || (!running && r.mode !== 1)) return;
    const t = setTimeout(
      () => clock.current(),
      running ? (settings.reducedMotion ? 55 : 260) : 500
    );
    return () => clearTimeout(t);
  }, [moving, r.turns, r.mode, list.length, running, settings.reducedMotion]);
  useLayoutEffect(() => {
    if (frame.current) frame.current.scrollTop = 0;
    if (held || !live) buttons.current?.focus({ preventScroll: true });
  }, [held, live, book.active?.run.done]);
  useDeckInput((key, controller) => {
    if (key === 'blur') {
      if (moving) {
        execute(false);
        pause('hold');
      }
      return true;
    }
    if (key === 'escape') {
      onClose();
      return true;
    }
    if (key === 'pause' && live) {
      hold();
      return true;
    }
    if (!moving) {
      if (!controller) return false;
      if (key === 'secondary') {
        if (held) hold();
        else if (r.done) change(leave(book));
        else back();
      } else menuAction(buttons.current, key);
      return true;
    }
    if (running) return true;
    if (controller) key = pad[key] ?? key;
    else if (Object.hasOwn(letters, key)) {
      command('sleeve@' + letters[key]);
      return true;
    }
    if (key === 'relay') key = 'lock';
    if (key === 'lead') key = 'commit';
    if (key === 'travel') {
      target((v) => !v);
      return true;
    }
    if (key === 'commit') {
      commit();
      return true;
    }
    if (key === 'compare') {
      undo();
      return true;
    }
    if (key === 'inspect') {
      say(inspect(view));
      return true;
    }
    if (key === 'change') command('sleeve@' + ((view.sleeve + 1) % 4));
    else if (key === 'hint') command('help');
    else if (key === 'lock' || actionNames.includes(key)) command(key);
    else return false;
    return true;
  });
  const title = gardens[r.garden];
  const k = [r.garden, r.edition, r.mode].join('/');
  const previewAim = planning && list.length ? { ...r, aim: view.aim, lock: view.lock } : r;
  const viewed = new Set(Object.keys(book.records).map((x) => x.split('/')[0])).size;
  const goBack = () => back();
  const startRound = () => change(begin(book));
  const clear = () => change(leave(book));
  return (
    <section
      ref={frame}
      className="cis glass"
      role="dialog"
      aria-label="The glasshouse"
      data-moving={moving}
    >
      <div className="gl-inner">
        <header>
          <strong>Glasshouse</strong>
          <span className="gl-count">
            {live
              ? r.turns + (r.turns === 1 ? ' beat' : ' beats')
              : viewed + ' of ' + gardens.length + ' rooms'}
          </span>
          {live ? (
            <button onClick={hold}>{held ? 'Continue' : 'Pause'}</button>
          ) : (
            <button onClick={goBack}>Cisterns</button>
          )}
          <button onClick={onClose}>Close</button>
        </header>
        {issue && <p>Progress cannot be saved here.</p>}
        <div className="gl-columns">
          <section className="gl-place">
            <div className="gl-street">
              <span>{title.name}</span>
              <span>{moving ? tools[view.tool].name : title.district}</span>
            </div>
            <Roof
              run={previewAim}
              trail={planning ? next.trail : null}
              paused={!moving}
              aim={moving && !running ? (n) => command('aim@' + n) : null}
              hint={show?.target}
            />
            {moving ? (
              <>
                <Stats run={r} />
                <Aim run={view} />
              </>
            ) : (
              <p className="gl-muted">
                {has(book, r.garden)
                  ? 'The garden is open. Try another message or pace.'
                  : 'The first repair in each room earns two workshop bolts.'}
              </p>
            )}
          </section>
          <div className="gl-side" ref={buttons} tabIndex={-1}>
            {!book.active ? (
              <Outfit book={book} setup={(c) => put(choose(book, c))} go={startRound} />
            ) : r.done ? (
              <End
                {...{
                  r,
                  award,
                  record: book.records[k],
                  another: () => change(newPage(book)),
                  back: clear,
                  repeat: () => change(begin(leave(book))),
                }}
              />
            ) : held ? (
              <Pause
                {...{ r, command, back: goBack, resume: hold, study: held === 'study', clear }}
              />
            ) : (
              <>
                <Task run={r} command={command} />
                <fieldset className="gl-field" disabled={running}>
                  <Deck
                    r={view}
                    command={command}
                    aiming={aiming}
                    toggle={() => target((v) => !v)}
                    full={next.beats >= 5}
                  />
                  {r.mode === 2 && <Plan queue={list} undo={undo} commit={commit} />}
                </fieldset>
                {aiming && (
                  <p className="gl-muted">
                    Arrows move your sight. Press the centre to walk again.
                  </p>
                )}
                {show ? <p className="gl-advice">{show.text}</p> : null}
                <p className="gl-status" aria-live={r.mode === 1 ? 'off' : 'polite'}>
                  {why ||
                    r.notice ||
                    (r.mode === 2
                      ? 'Play a short plan or change a step.'
                      : r.guard
                        ? 'Guard raised.'
                        : 'Tap a square or word to aim.')}
                </p>
                <div className="gl-pair">
                  <button onClick={hold}>Tools and keys</button>
                  {!r.help && <button onClick={() => command('help')}>A clue</button>}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
