import { useEffect, useState, useRef } from 'react';
import { useDeckInput, menuAction } from '../../vault/deckInput.js';
import { useSettings } from '../../shell/settings.js';
import { FieldCue, FieldWord } from '../FieldWords.jsx';
import { stepOf, path, directions, vectors } from './places.js';
import { sign, byName, chapters } from './journey.js';
import { Picture, stride } from './Picture.jsx';
import {
  move,
  rest,
  restInfo,
  extra,
  halt,
  recall,
  come,
  canSee,
  isWatch,
  compass,
  target,
  square,
  onMat,
  pauseReason,
  volunteer,
  instructions,
  turnCost,
  season,
  district,
  write,
  answer,
  finish,
  choices,
  reveal,
  abandon,
  standby,
} from './league.js';

const arrows = { left: '←', right: '→', down: '↓', up: '↑' };

function availablePath(m, r, pos) {
  if (!r.held) return path(m, r.position, pos);
  const parking = r.position === m.pads[instructions(r).order.route[r.holdAt]];
  return path(m, r.position, pos, parking ? undefined : new Set([r.companion]));
}
function nextFlag(r) {
  const { pace, road } = instructions(r);
  return road[Math.min(road.length - 1, Math.floor((turnCost(r) * (road.length - 1)) / pace))];
}
function nearStep(m, r, p) {
  if (!m.floor.has(p)) return false;
  return (
    !r.held || p !== r.companion || r.position === m.pads[instructions(r).order.route[r.holdAt]]
  );
}
export default function Walk({ state: s, r, save, go, day, home, receipt }) {
  const { m, marks, order, goal, pace } = instructions(r),
    chapter = chapters[m.id];
  const [walk, setWalk] = useState(null),
    [queue, setQueue] = useState([]),
    [message, tell] = useState('');
  const [details, show] = useState(false),
    [selected, choose] = useState(0),
    [help, hints] = useState(false);
  const [flag, toggleFlag] = useState(true),
    [confirm, ask] = useState(false);
  const { reducedMotion: still } = useSettings();
  const shell = useRef(null),
    action = useRef(null);
  const stopped = pauseReason(s, r, day);
  const watch = isWatch(r),
    i = target(r),
    here = onMat(r),
    tired = !!r.partner && !r.held && !r.energy;
  const printed = sign(m.id, i),
    heading = byName(printed);
  const [value, max] = extra(r),
    guide = canSee(r),
    direction = compass(r),
    place = restInfo(r);
  const atRest = !!r.partner && !r.held && !r.recall;
  const pending = here && r.held && r.leg !== r.holdAt;
  const list = choices(r);
  const pause = () => {
    setQueue([]);
    setWalk(null);
  };
  const saveStep = (run) => {
    if (run !== r) save(write(s, { run }));
  };
  function step(run, left) {
    if (run === r) return pause();
    tell('');
    setQueue(left);
    if (!still) setWalk({ position: r.position, companion: r.companion, time: performance.now() });
    saveStep(run);
  }
  const busy = !!walk || r.recall;
  const live = useRef(null);
  live.current = () => {
    setWalk(null);
    if (r.recall) {
      step(come(r), []);
      return;
    }
    if (!queue.length || tired || stopped || confirm) return;
    const next = move(r, stepOf(r.position, queue[0]));
    setQueue([]);
    if (next !== r) step(next, queue.slice(1));
  };
  useEffect(() => {
    if (!busy && !queue.length) return;
    const token = setTimeout(
      () => live.current(),
      still ? 0 : walk ? Math.max(1, stride - (performance.now() - walk.time)) : 1
    );
    return () => clearTimeout(token);
  }, [queue, walk, r.recall, busy, still]);
  useEffect(() => {
    shell.current?.scrollIntoView?.({ block: 'nearest' });
  }, []);
  function route(p) {
    if (stopped || confirm || busy) return;
    if (p === r.position) {
      tell(here ? 'Read this sign to continue.' : 'Choose a different square.');
      return;
    }
    if (tired) {
      tell('Take a rest before walking again.');
      return;
    }
    const journey = availablePath(m, r, p);
    if (!journey?.length) {
      tell(
        p === m.host
          ? chapter.problem
          : p === m.guest
            ? 'Watch wildlife from the marked path.'
            : r.held
              ? 'Call your partner back to open this path.'
              : 'Pick open ground, a mat or a bridge.'
      );
      return;
    }
    if (still) {
      let upto = r;
      for (const dest of journey) {
        const next = move(upto, stepOf(upto.position, dest));
        if (next === upto) break;
        upto = next;
      }
      step(upto, []);
    } else step(move(r, stepOf(r.position, journey[0])), journey.slice(1));
  }
  function act(p) {
    if (busy || stopped) return;
    if (watch && !guide && p === square(r)) return route(p);
    route(p);
  }
  function answerSign(id) {
    if (busy || !here || pending) return;
    const next = answer(r, id);
    if (next.error) {
      tell('Look for ' + heading + '. The labels below show what each word means.');
      saveStep(next);
      return;
    }
    if (next.leg === order.route.length) {
      const complete = finish(s, next, day);
      if (complete === s) {
        tell('This walk needs a fresh start. Your earlier ribbons are safe.');
        return;
      }
      save(complete);
      receipt(next);
      return;
    }
    hints(false);
    choose(0);
    tell('Recorded ' + heading + '.');
    saveStep(next);
  }
  function stepOut() {
    if (busy) return;
    if (!guide) {
      tell('Follow the compass or choose Reveal mat.');
      return;
    }
    route(square(r));
  }
  function call() {
    if (busy) return;
    let next = r.held ? recall(r) : halt(r);
    if (still) for (let j = 0; j < m.floor.size && next.recall; j++) next = come(next);
    if (next !== r) {
      tell(
        r.held
          ? 'The steward brings your partner back.'
          : 'Your partner waits here with the steward. Read the sign, then walk ahead.'
      );
      saveStep(next);
    }
  }
  function sit() {
    if (busy) return;
    const next = rest(r);
    if (next === r) return;
    tell(place.label + ' break. Ready to walk again.');
    saveStep(next);
  }
  function pauseMenu() {
    pause();
    show(true);
    requestAnimationFrame(() => action.current?.focus());
  }
  function handle(a, pad) {
    if (a === 'blur') {
      pause();
      return false;
    }
    if (a === 'escape') return false;
    if (pad && (details || stopped || confirm)) {
      if (a === 'secondary') {
        ask(false);
        show(false);
        if (stopped) home();
      } else menuAction(shell.current, a);
      return;
    }
    if ((!pad && (details || stopped || confirm)) || !shell.current) return false;
    if (a === 'pause' || a === 'inspect') {
      pauseMenu();
      return;
    }
    if (a === 'secondary' || a === 'press') {
      if (busy) pause();
      else if (here) call();
      else home();
      return;
    }
    if (busy) return;
    if (a === 'lead' || a === 'guard') {
      call();
      return;
    }
    if (a === 'hint' || a === 'crew3') {
      if (!guide) saveStep(reveal(r));
      else hints(!help);
      return;
    }
    if (a === 'rest' || a === 'dash') {
      if (!pad && a === 'dash' && document.activeElement?.tagName === 'BUTTON') return false;
      sit();
      return;
    }
    if (here && a.startsWith('crew')) {
      answerSign(list[Number(a.slice(4))]);
      return;
    }
    if (a === 'tap' || a === 'primary' || a === 'travel') {
      if (pending) call();
      else if (here) answerSign(list[selected]);
      else if (tired) sit();
      else if (!guide) route(r.position + vectors[direction.direction]);
      else stepOut();
      return;
    }
    if (directions.includes(a)) {
      if (pad && here) {
        choose((selected + (a === 'right' || a === 'down' ? 1 : 2)) % 3);
        return;
      }
      route(r.position + vectors[a]);
      return;
    }
    return false;
  }
  useDeckInput(handle);
  const remaining = marks.filter((p) => !r.found.includes(p));
  const view = {
    id: m.id,
    position: r.position,
    dir: r.dir,
    companion: r.companion,
    helper: r.partner?.id,
    head: r.companion > r.position ? 'left' : 'right',
    coat: r.partner?.coat,
    keeper: 11 + m.id * 4,
    season: season(r.day),
    period: r.period,
    level: district(s, r.id).level,
    resting: r.held || tired,
    running: !!r.partner,
    visited: order.route.slice(0, r.leg),
    goal: guide ? i : null,
    marks: remaining,
    route: queue,
    rival: flag && !watch && r.moves > 0 ? nextFlag(r) : null,
    watch: watch && r.leg >= 2 && here,
  };
  const advance = guide ? 'Walk to ' + (i + 1) : 'Step ' + byName(direction.word);
  const canRest =
    atRest && (r.energy < r.capacity || (r.index === 7 && remaining.includes(r.position)));
  const nextBreak = r.index === 7 && remaining.includes(r.position) && !r.held;
  return (
    <div ref={shell} className="cc-play">
      <div className="cc-strip">
        <strong>
          {order.name} · {r.leg + 1}/{order.route.length}
        </strong>
        <span>
          {turnCost(r)} moves · {chapter.rival} {pace}
        </span>
        <button onClick={home}>Pause walk</button>
      </div>
      <div className="cc-split">
        <section>
          <Picture
            view={view}
            point={act}
            walker={walk}
            label={
              m.name +
              '. ' +
              (guide ? 'Mat ' + (i + 1) + ', ' + heading + '.' : 'Follow the compass clues.')
            }
          />
          {!!r.partner && (
            <div className="cc-energy">
              <strong>
                {r.partner.name} ·{' '}
                {r.held ? 'waiting' : r.recall ? 'returning' : r.energy + '/' + r.capacity}
              </strong>
              <meter
                aria-label="Walking energy"
                min="0"
                max={r.capacity}
                value={r.energy}
                low="5"
                high={r.capacity}
                optimum={r.capacity}
              />
              <span>
                {r.rests} {r.rests === 1 ? 'break' : 'breaks'}
              </span>
            </div>
          )}
        </section>
        <section className="cc-orders">
          {stopped ? (
            <>
              <strong>{stopped}</strong>
              <button onClick={() => go('Paddock')}>Go to Paddock</button>
              <button onClick={() => go('Sanctuary')}>Care round</button>
              <button onClick={() => save(volunteer(s, day))}>
                Restart with a local volunteer
              </button>
            </>
          ) : (
            <>
              <div className="cc-goal" aria-live="polite">
                {r.recall ? (
                  <strong>Returning with the steward</strong>
                ) : busy ? (
                  <strong>
                    Walking · {queue.length + 1} {queue.length === 0 ? 'step' : 'steps'} left
                  </strong>
                ) : pending ? (
                  <strong>Bring the team together at this sign.</strong>
                ) : here ? (
                  <>
                    <strong>
                      Mat {i + 1} · Find “{heading}”
                    </strong>
                    {watch && r.leg === 2 && (
                      <span>Look from here. The {m.watch} has come into view.</span>
                    )}
                  </>
                ) : tired ? (
                  <strong>{r.partner.name} needs a break. There’s no time limit.</strong>
                ) : !guide ? (
                  <>
                    <strong>
                      Find “{heading}” · {direction.steps} steps away
                    </strong>
                    <span>
                      {arrows[direction.direction]} <FieldCue id={direction.word} />
                    </span>
                  </>
                ) : (
                  <>
                    <strong>
                      Next · {i + 1} · {heading}
                    </strong>
                    <FieldCue id={printed} />
                  </>
                )}
              </div>
              {busy ? (
                <button onClick={pause} disabled={r.recall}>
                  Stop here
                </button>
              ) : pending ? (
                <button className="fg-gold" onClick={call}>
                  Call {r.partner.name} back
                </button>
              ) : here ? (
                <>
                  <div className="cc-signs">
                    {list.map((id, k) => (
                      <button key={id} aria-pressed={selected === k} onClick={() => answerSign(id)}>
                        <small>{k + 1}</small>{' '}
                        <FieldWord id={id} explain={help || r.error} listen={false} />
                      </button>
                    ))}
                  </div>
                  <button onClick={() => hints(!help)}>
                    {help ? 'Close word help' : 'Show the meanings'}
                  </button>
                  {help && <FieldWord id={printed} />}
                </>
              ) : (
                !tired && (
                  <button
                    className="fg-gold"
                    onClick={() =>
                      guide ? stepOut() : route(r.position + vectors[direction.direction])
                    }
                  >
                    {advance}
                  </button>
                )
              )}
              {r.partner && !busy && (
                <div className="cc-buttons">
                  {atRest && (
                    <button
                      className={tired || nextBreak ? 'fg-gold' : ''}
                      disabled={!canRest}
                      onClick={sit}
                    >
                      Rest here · +{place.cost}
                    </button>
                  )}
                  {(r.held || (here && r.leg + 1 < order.route.length)) && !pending && (
                    <button className={r.index === 4 && !r.handoff ? 'fg-gold' : ''} onClick={call}>
                      {r.held ? 'Call back' : 'Wait here with steward'}
                    </button>
                  )}
                </div>
              )}
              {!guide && (
                <button onClick={() => saveStep(reveal(r))} disabled={busy}>
                  Reveal mat · skip compass ribbon
                </button>
              )}
              <div role="status" className="cc-status">
                {message ||
                  (nextBreak
                    ? 'Rest on this marker to collect it.'
                    : r.index === 4 && here && !r.leg && !r.held
                      ? 'For the extra ribbon, ask your partner to wait before reading the sign.'
                      : watch
                        ? 'Follow the turning arrow or tap the path.'
                        : r.held
                          ? 'Walk to the next sign and call your partner there.'
                          : here
                            ? 'Choose the matching word, or show the meanings.'
                            : 'Tap a path or a number. The plum flag is your rival.')}
              </div>
              <div className="cc-challenge">
                <strong>
                  Extra ribbon · {value}/{max}
                </strong>{' '}
                {goal}
                {!!remaining.length && (
                  <div className="cc-buttons">
                    {remaining.map((q) => (
                      <button
                        key={q}
                        disabled={busy || r.position === q || tired}
                        onClick={() => route(q)}
                      >
                        Diamond {marks.indexOf(q) + 1} ·{' '}
                        {availablePath(m, r, q)?.length ?? 'blocked'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {!here && !stopped && !busy && (
                <div className="cc-buttons">
                  {['left', 'up', 'down', 'right'].map((dir) => (
                    <button
                      key={dir}
                      aria-label={'Move ' + dir}
                      disabled={tired || !nearStep(m, r, r.position + vectors[dir])}
                      onClick={() => route(r.position + vectors[dir])}
                    >
                      {arrows[dir]}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
          <button ref={action} aria-expanded={details} onClick={() => show(!details)}>
            {details ? 'Close walk menu' : 'Walk menu and controls'}
          </button>
          {details && (
            <section>
              <strong>
                {m.name} · {chapter.rival}
              </strong>
              <p>{order.brief}</p>
              <p>
                The plum flag shows a local pace to match. Earn one ribbon for finishing, one for{' '}
                {pace} moves or fewer, and one for the extra challenge. You can earn these on
                different visits.
              </p>
              {!!r.partner && (
                <p>
                  Every step together uses one energy. Rest anywhere. The{' '}
                  {standby[season(r.day)].toLowerCase()} stop and favourite spots cost one move.
                  Wait at a mat to walk alone, then call back.
                </p>
              )}
              <p>
                Arrows or WASD move. Z walks to the sign or chooses a card. 1, 2 and 3 read cards. F
                waits or calls. R rests. X stops. H helps.
              </p>
              <p>
                Controller · D-pad to walk or choose a card. A acts, B stops or pauses, X waits or
                calls, Y rests. Start opens this menu.
              </p>
              <button onClick={() => toggleFlag(!flag)}>
                {flag ? 'Hide rival flag' : 'Show rival flag'}
              </button>
              <button onClick={() => ask(true)}>Leave this job</button>
              {confirm && (
                <div>
                  <p>Your earlier ribbons stay in the album.</p>
                  <button
                    onClick={() => {
                      save(abandon(s));
                      home();
                    }}
                  >
                    End this walk
                  </button>
                  <button onClick={() => ask(false)}>Keep walking</button>
                </div>
              )}
            </section>
          )}
        </section>
      </div>
    </div>
  );
}
