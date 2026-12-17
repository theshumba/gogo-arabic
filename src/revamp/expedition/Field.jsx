import Errand from './ports/Errand.jsx';
import { fieldRequest } from './ports/ledger.js';
import { useState, useRef, useMemo, useEffect } from 'react';
import { readSettings } from '../shell/settings.js';
import { readLook } from '../shell/looks.js';
import { traveller } from '../character/traveller.js';
import { stopWord } from '../shell/sound.js';
import { countMarks, surveyed, weatherAt } from './routes.js';
import { directions } from './walk.js';
import { country, same, pinAt, pathTo } from './country.js';
import { chapter, progress, mapBenefits, mission, startPoint } from './fieldProgress.js';
import { prepare, loadArt, render, camera, tile, screenWidth, screenHeight } from './fieldPaint.js';
import { Landing, Survey, Workshop, Story, Research } from './FieldCards.jsx';
import Habitat from './Habitat.jsx';
import { job } from './habitats.js';
import Shipping from './Shipping.jsx';
import './field.css';
import Inside from './inside/Inside.jsx';
import Beyond from './ranges/Beyond.jsx';
import { ticket } from './inside/visit.js';
import { lanes } from './rounds/lane.js';
import { dressLanes } from './rounds/courtyard.js';
import { outlook } from './rounds/day.js';
import Rounds from './rounds/Rounds.jsx';
import Postcards from './editions/Postcards.jsx';
import { traces } from './editions/trails.js';
import { edition } from './editions/book.js';
import { connectFieldPad } from './fieldPad.js';
import { roomFor } from './inside/rooms.js';

const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const onFoot = (x, y) => ({ x, y });
const standing = (at, dir = 'down') => ({ at, path: [], dir });
function look(a, b) {
  return b.x > a.x ? 'right' : b.x < a.x ? 'left' : b.y < a.y ? 'up' : 'down';
}
function underway(at, path, ms, auto, vehicle) {
  return { at, path, started: performance.now(), ms, auto, vehicle, dir: look(at, path[0]) };
}
function advance(m) {
  if (!m.path.length) return m;
  const [at, ...queue] = m.path;
  if (!queue.length) return standing(at, m.dir);
  return underway(at, queue, m.ms, m.auto, m.vehicle);
}
function viewAt(m, t) {
  if (!m.path.length) return { ...m.at, slot: 0, dir: m.dir };
  const { at, path, started, ms, dir, vehicle } = m;
  const next = path[0],
    fraction = clamp((t - started) / ms, 0, 1);
  return {
    x: at.x + (next.x - at.x) * fraction,
    y: at.y + (next.y - at.y) * fraction,
    dir,
    vehicle,
    slot: 1 + (Math.floor(fraction * (vehicle ? 14 : 3)) % 3),
  };
}

function Vista({ board, motion, st, route, ride, cache, claimed, flags, onTap, street }) {
  const canvas = useRef(null),
    frame = useRef(null);
  const [scene, stage] = useState(null);
  const [row] = useState(() => traveller(readLook().row));
  const restored = Boolean(job(st).mask);
  useEffect(() => {
    let alive = true;
    loadArt().then((art) => {
      if (alive) stage(dressLanes(prepare(board, art)));
    });
    return () => {
      alive = false;
    };
  }, [board]);
  useEffect(() => {
    if (!scene) return;
    let last = -Infinity,
      request;
    const reduced = readSettings().reducedMotion;
    const draw = (time) => {
      if (!canvas.current) return;
      if (motion.path.length || time - last >= 115) {
        const at = reduced
          ? { ...motion.at, dir: motion.dir, vehicle: motion.vehicle }
          : viewAt(motion, time);
        const view = {
          ...at,
          row,
          turn: st.turn,
          mount: motion.vehicle ? null : ride,
          path: motion.vehicle ? [] : motion.path,
          target: route,
          cache,
          claimed,
          pennant: st.field?.flag,
          restored,
          flags,
          street,
          frame: reduced ? 0 : Math.floor(time * 0.06),
        };
        render(canvas.current, scene, view);
        frame.current = camera(view);
        last = time;
      }
      if (!reduced) request = requestAnimationFrame(draw);
    };
    draw(performance.now());
    return () => cancelAnimationFrame(request);
  }, [
    scene,
    motion,
    st.turn,
    st.field?.flag,
    row,
    ride,
    route,
    cache,
    claimed,
    flags,
    restored,
    street,
  ]);
  function tap(e) {
    if (!frame.current) return;
    const box = canvas.current.getBoundingClientRect();
    const x = Math.floor(
      (frame.current.x + ((e.clientX - box.left) * screenWidth) / box.width) / tile
    );
    const y = Math.floor(
      (frame.current.y + ((e.clientY - box.top) * screenHeight) / box.height) / tile
    );
    onTap({ x, y });
  }
  return (
    <canvas
      className="ef-country"
      ref={canvas}
      width={screenWidth}
      height={screenHeight}
      aria-label={'Field walk in ' + board.site.name}
      onClick={tap}
    />
  );
}

const actions = {
  accept: 'Your choice is in the post book.',
  reply: 'Letter updated.',
  read: 'Reading taken. The survey desk is across the water.',
  report: 'Report filed. Two spare parts earned. The crew has tended the habitat.',
  claim: 'You kept the page, a spare part and a sample. Provisions full.',
  fit: 'Fitting installed.',
  assemble: 'Part fitted to your ship.',
  flag: 'Pennant raised for the next delivery.',
  restore: 'Habitat tended. Return tomorrow to pick up supplies.',
  collectCare: 'Provisions full. One sample added.',
};

export default function Field({
  site,
  st,
  change,
  trail,
  go,
  sound,
  onActivity,
  arrivalTask,
  openPort,
}) {
  const board = useMemo(() => lanes(country(site)), [site]);
  const round = useMemo(() => outlook(st), [st]);
  const street = useMemo(
    () => ({ condition: round.condition, fed: round.total > 0, weather: round.today.weather }),
    [round.condition, round.total, round.today.weather]
  );
  const world = board.world;
  const [motion, setMotion] = useState(() => standing(startPoint(board, st)));
  const [ride, mount] = useState(false),
    [pursuit, guide] = useState(''),
    [manual, setTab] = useState(arrivalTask),
    [note, tell] = useState('');
  const [sailing, sail] = useState(false),
    [intent, pointTo] = useState(null);
  const focus = useRef(null),
    card = useRef(null),
    landscape = useRef(null);
  const benefits = mapBenefits(st, trail),
    arc = chapter(st),
    study = progress(st);
  const { season, weather } = weatherAt(world, site, st.turn);
  const at = motion.at,
    moving = motion.path.length > 0,
    here = pinAt(board, at, study >= 2);
  const survey = Number.isInteger(here?.id);
  const inside = ticket(st);
  const openTrail = !inside && st.backcountry === site.id;
  const outdoors = !inside && !openTrail;
  useEffect(() => (outdoors ? connectFieldPad(focus.current) : undefined), [outdoors]);
  const dock = here?.id === 'west' || here?.id === 'east';
  const currentChapter =
    arc.step < 4 && (!arc.target || arc.target.id === site.id) && arc.stop === here?.id;
  const findBox =
    study >= 2 &&
    (benefits.scout || Math.hypot(board.cache.x - at.x, board.cache.y - at.y) <= 2 || study === 3);
  const request = fieldRequest(st, board);
  const onOrder = manual === 'Port work';
  const onPost = manual === 'Postcards';
  const prints = useMemo(() => (onPost ? traces(board) : null), [board, onPost]);
  const stage = edition(st);
  const impression = prints?.[stage];
  const nearMark = impression?.path.some((p) => same(at, p));
  const district = manual === 'Neighbourhood' || Number.isInteger(here?.round);
  const target = onPost
    ? stage === 2
      ? board.inn
      : nearMark
        ? null
        : impression?.from
    : onOrder
      ? request.pin
      : district && round.goal !== null
        ? board.buildings[round.goal].pin
        : mission(st, board, pursuit);
  const suggested = target?.id === 'cache' && !findBox ? null : target;
  const otherSide = suggested && Math.sign(suggested.x - 18.5) !== Math.sign(at.x - 18.5);
  const near = at.x < 19 ? board.west : board.east;
  const hotSpot = Number.isInteger(here?.round)
    ? 'Neighbourhood'
    : here?.id === 'haven'
      ? 'Habitat'
      : dock
        ? 'Crossing'
        : here?.id === 'inn'
          ? 'Workshop'
          : currentChapter
            ? 'Story'
            : survey
              ? 'Survey'
              : 'Study';
  const choices = [
    hotSpot,
    'Story',
    'Study',
    ...(survey ? ['Survey'] : []),
    ...(manual === 'Habitat' ? ['Habitat'] : []),
    'Port work',
    'Neighbourhood',
    'Postcards',
  ].filter((t, i, a) => a.indexOf(t) === i);
  const tab = choices.includes(manual) ? manual : hotSpot;
  const reducedMotion = useMemo(() => readSettings().reducedMotion, []);
  const signal = (name) => sound?.shot?.(name);
  const position = (act, value) => ({ type: 'field', site: site.id, pin: here?.id, act, value });
  const apply = (action, feedback) => {
    const next = change(action);
    if (!next) return false;
    if (feedback) tell(feedback);
    if (action.type === 'survey') signal('word-added');
    return true;
  };
  function act(kind, value) {
    const ok = apply(position(kind, value), actions[kind]);
    if (ok && ['accept', 'reply'].includes(kind)) {
      setTab('Story');
      guide('Story');
    }
    if (ok && ['read', 'report', 'claim'].includes(kind)) guide('Study');
    if (ok && !['arrive', 'adjust', 'steer', 'cross'].includes(kind)) signal('page');
    return ok;
  }
  useEffect(() => {
    focus.current?.focus({ preventScroll: true });
    landscape.current?.scrollIntoView({ block: 'nearest' });
    return () => stopWord();
  }, []);
  useEffect(() => {
    if (!moving) return;
    const ms = Math.max(0, motion.started + motion.ms - performance.now());
    const timer = setTimeout(() => setMotion(advance), ms);
    return () => clearTimeout(timer);
  }, [motion, moving]);
  useEffect(() => {
    if (!outdoors) return;
    if (!moving || (motion.auto && !motion.vehicle && motion.path.length % 6 === 0)) {
      const last = st.field?.location;
      if (last?.site !== site.id || !same(last, at)) act('arrive', onFoot(at.x, at.y));
    }
  });
  function interact() {
    if (moving || sailing) return;
    if (!onOrder && !onPost) setTab('');
    requestAnimationFrame(() => {
      card.current?.focus({ preventScroll: true });
      card.current?.scrollIntoView({ block: 'nearest' });
    });
  }
  function aim(p) {
    if (motion.vehicle || sailing) return;
    if (same(p, at)) {
      interact();
      return;
    }
    const list = pathTo(board, at, p);
    if (!list) {
      tell('The way is blocked. Look for an opening on the path.');
      signal('bump');
      return;
    }
    if (!onPost && (!onOrder || !same(p, request.pin))) setTab('');
    tell('');
    pointTo(p);
    setMotion(underway(at, list, reducedMotion ? 36 : ride ? 86 : 142, true));
    focus.current?.focus({ preventScroll: true });
    landscape.current?.scrollIntoView({ block: 'nearest' });
  }
  function tap(square) {
    const lane = board.buildings.find(
      (item) =>
        square.x >= item.a &&
        square.x <= item.b &&
        square.y <= item.y &&
        square.y >= item.y - (item.index === 1 ? 2 : 3)
    );
    if (lane) {
      aim(lane.pin);
      return;
    }
    const hit = board.art.find(
      (p) =>
        p.tag !== undefined &&
        Math.abs(p.x - square.x) <= 1 &&
        square.y <= p.y &&
        square.y >= p.y - 2
    );
    const pin = hit && board.pins.find((p) => p.id === hit.tag);
    aim(pin || square);
  }
  function stride(dir) {
    if (motion.vehicle || sailing) return;
    const queue = motion.auto ? [] : motion.path;
    if (queue.length >= 3) return;
    const from = queue.at(-1) || at,
      next = onFoot(from.x + dir.dx, from.y + dir.dy);
    if (!board.clear(next.x, next.y)) {
      if (motion.auto) setMotion(standing(at));
      if (!queue.length) {
        const hit = board.art.find((p) => p.x === next.x && p.y === next.y);
        const stop =
          board.buildings.find((item) => next.x >= item.a && next.x <= item.b && next.y === item.y)
            ?.pin ||
          (hit && board.pins.find((p) => p.id === hit.tag));
        tell(
          stop?.id !== undefined
            ? 'Press E or tap the entrance for ' + stop.name + '.'
            : 'Path blocked. Try a different direction.'
        );
        signal('bump');
      }
      return;
    }
    tell('');
    pointTo(null);
    if (!onOrder && !onPost) setTab('');
    setMotion(
      queue.length
        ? { ...motion, path: [...queue, next] }
        : underway(at, [next], ride ? 100 : 215, false)
    );
  }
  function cross(word, personal = false) {
    if (!dock || moving || !act('cross', word)) return;
    const opposite = here.id === 'west' ? board.east : board.west;
    const type = personal && st.ship ? 'ship' : board.vehicle[0];
    signal('door-open');
    setMotion(underway(at, [opposite], reducedMotion ? 100 : 1400, true, type));
    pointTo(opposite);
    tell(board.vehicle[3]);
    setTab(pursuit || (study === 1 || study === 2 ? 'Study' : 'Story'));
  }
  useEffect(() => {
    if (sailing || !outdoors) return;
    function onKey(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest?.('select,input'))
        return;
      const direction = directions.find((d) => d.keys.includes(event.code));
      if (!direction && event.code !== 'KeyE') return;
      event.preventDefault();
      event.stopPropagation();
      if (direction) stride(direction);
      else interact();
    }
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });
  useEffect(() => {
    if (moving && !motion.vehicle) sound?.shot?.('step');
  }, [motion.at, moving, motion.vehicle, sound]);
  function indoors(action) {
    const next = change(action);
    if (next && !ticket(next)) {
      setMotion(standing(startPoint(board, next)));
      if (action.act === 'door') {
        setTab('');
        pointTo(null);
      }
      tell('');
      requestAnimationFrame(() => {
        focus.current?.focus({ preventScroll: true });
        landscape.current?.scrollIntoView({ block: 'nearest' });
      });
    }
    return next;
  }
  if (openTrail) return <Beyond st={st} change={change} />;
  if (inside) return <Inside st={st} change={indoors} onActivity={onActivity} />;
  return (
    <div className="ef-world" ref={focus} tabIndex={-1}>
      <section className="ef-land" ref={landscape}>
        <p className="ef-controller">
          Controller · Stick to move, A to interact, Y to browse controls, B to go back. Use left
          and right on lists, then A.
        </p>
        <div className="ef-caption">
          <h3>{world.name}</h3>
          <small>
            {site.name} · {weather}
          </small>
        </div>
        <Vista
          board={board}
          st={st}
          motion={motion}
          route={moving ? intent : suggested}
          ride={ride ? (trail?.id === 'camel' ? 'camel' : 'horse') : null}
          cache={findBox}
          claimed={study === 3}
          flags={arc.step === 4}
          street={street}
          onTap={tap}
        />
        {!sailing && (
          <>
            <div className="ef-controls">
              <div className="ex-pad" role="group" aria-label="Walking directions">
                {directions.map((d) => (
                  <button
                    key={d.name}
                    disabled={!!motion.vehicle}
                    aria-label={'Move ' + d.name.toLowerCase()}
                    onClick={() => stride(d)}
                  >
                    {d.icon}
                  </button>
                ))}
              </div>
              <div>
                <div className="ef-where">
                  {moving
                    ? motion.vehicle
                      ? board.vehicle[1]
                      : intent?.name
                        ? 'Heading to ' + intent.name
                        : 'On the trail'
                    : (here?.name || 'Open ground') + ' · ' + at.x + ', ' + at.y}
                </div>
                <div className="ex-actions">
                  {moving ? (
                    <button disabled={!!motion.vehicle} onClick={() => setMotion(standing(at))}>
                      Stop here
                    </button>
                  ) : (
                    <button className="primary" onClick={interact}>
                      Interact (E)
                    </button>
                  )}
                  <select
                    disabled={!!motion.vehicle}
                    value=""
                    aria-label="Walk to a stop"
                    onChange={(e) => {
                      const pin = board.pins.find((p) => String(p.id) === e.target.value);
                      if (pin) aim(pin);
                    }}
                  >
                    <option value="" disabled>
                      Walk to…
                    </option>
                    {board.pins.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                        {same(at, p) ? ' · Here' : ''}
                      </option>
                    ))}
                  </select>
                  {benefits.ride && (
                    <button aria-pressed={ride} disabled={moving} onClick={() => mount(!ride)}>
                      {ride ? 'Dismount' : trail?.mount ? 'Ride with ' + trail.name : 'Ride horse'}
                    </button>
                  )}
                </div>
              </div>
            </div>
            {!moving && here?.id !== 0 && here?.id !== 'inn' && (
              <div className="ex-actions">
                <button className="ex-link" onClick={() => aim(board.pins[0])}>
                  Walk to the outpost survey trail
                </button>
              </div>
            )}
            {!moving && here?.id === 0 && (
              <div className="ex-actions">
                <button
                  onClick={() => {
                    stopWord();
                    change({ type: 'range', site: site.id, act: 'enter' });
                  }}
                >
                  {st.ranges?.[site.id] ? 'Resume beyond the outpost' : 'Beyond the outpost'}
                </button>
                <small>
                  {st.ranges?.[site.id]?.cared
                    ? 'Survey filed'
                    : 'Open country · excavation · hidden vault'}
                </small>
              </div>
            )}
            {!moving && survey && (
              <div className="ex-actions er-door">
                <button
                  className="primary"
                  onClick={() => {
                    stopWord();
                    change({ type: 'room', site: site.id, act: 'enter', id: here.id });
                  }}
                >
                  Enter {roomFor(site, here.id)}
                </button>
                <small>
                  {st.interiors?.[site.id]?.choice &&
                  !st.interiors[site.id].returned &&
                  st.turn > st.interiors[site.id].day
                    ? 'A reply waits in the vault.'
                    : 'Five linked rooms · hidden workshop'}
                </small>
              </div>
            )}
            {!moving && here?.id === 'inn' && (
              <div className="ex-actions er-door">
                <button onClick={() => aim(board.pins[0])}>Walk to outpost rooms</button>
              </div>
            )}
            <p className="ef-hint" role="status">
              {note ||
                (impression && same(at, impression.at)
                  ? 'A label lies under your feet. Press E to read it.'
                  : '') ||
                (moving && motion.auto
                  ? motion.path.length + (motion.path.length === 1 ? ' step left' : ' steps left')
                  : here && intent && same(intent, at)
                    ? 'At ' + here.name + '. Press E or tap Interact to see what you can do here.'
                    : 'Tap the ground or a doorway. Use arrows or WASD to take a step.')}
            </p>
            <div className="ex-actions">
              <button
                disabled={moving}
                onClick={() => apply({ type: 'rest' }, 'A new day. Provisions full.')}
              >
                Rest a day
              </button>
              <small>
                {countMarks(surveyed(st, site))}/5 mapped · {season}
              </small>
              <button disabled={moving} onClick={() => aim(board.haven)}>
                Tend habitat · {st.health[world.id] ?? 3}/5
              </button>
            </div>
          </>
        )}
        {sailing && <p>Your boat will stay where you leave it. Finish the run to step ashore.</p>}
      </section>
      <section tabIndex={-1} ref={card} className="ex-side ef-card">
        {sailing ? (
          <Shipping st={st} act={act} back={() => sail(false)} />
        ) : moving && !onPost ? (
          <>
            <div className="ex-kicker">{world.cluster}</div>
            <h3>{motion.vehicle ? board.vehicle[1] : intent?.name || site.name}</h3>
            <p>
              {motion.vehicle
                ? board.vehicle[3]
                : 'Follow the dotted trail. Tap another clear square to change course.'}
            </p>
            <p>
              {world.activity} · {world.flora} · {world.fauna}
            </p>
          </>
        ) : (
          <>
            <div className="ef-tabs">
              {choices.map((t) => (
                <button
                  key={t}
                  aria-pressed={tab === t}
                  onClick={() => {
                    setTab(t);
                    if (t === 'Study' || t === 'Story') guide(t);
                    tell('');
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            {tab === 'Postcards' && (
              <fieldset className="eb-trail" disabled={moving}>
                <Postcards
                  st={st}
                  at={at}
                  board={board}
                  traces={prints}
                  walk={aim}
                  send={(act, value, msg) =>
                    apply({ type: 'postcard', site: site.id, act, value, stage }, msg)
                  }
                />
              </fieldset>
            )}
            {tab === 'Neighbourhood' && (
              <Rounds
                key={site.id + '-' + here?.id + '-' + round.day}
                q={round}
                board={board}
                here={here}
                walk={aim}
                send={(act, value, msg) =>
                  apply({ type: 'round', site: site.id, pin: here?.id, act, value }, msg)
                }
              />
            )}
            {tab === 'Port work' && (
              <Errand
                request={request}
                here={here}
                st={st}
                walk={aim}
                openPort={openPort}
                apply={apply}
              />
            )}
            {tab === 'Story' && (
              <Story st={st} board={board} here={here} act={act} go={go} walk={aim} />
            )}
            {tab === 'Study' && (
              <Research
                st={st}
                board={board}
                here={here}
                act={act}
                walk={aim}
                scout={benefits.scout}
              />
            )}
            {tab === 'Survey' && (
              <Survey st={st} board={board} here={here} apply={apply} onActivity={onActivity} />
            )}
            {tab === 'Habitat' &&
              (here?.id === 'haven' ? (
                <Habitat st={st} board={board} act={act} apply={apply} />
              ) : (
                <button className="primary" onClick={() => aim(board.haven)}>
                  Collect at {board.haven.name}
                </button>
              ))}
            {tab === 'Workshop' && (
              <Workshop st={st} act={act} apply={apply} sail={() => sail(true)} />
            )}
            {tab === 'Crossing' && (
              <Landing ownShip={st.ship} here={here} board={board} cross={cross} />
            )}
            {otherSide && !dock && (
              <button className="ef-option" onClick={() => aim(near)}>
                Shortcut · {board.vehicle[1]}
                <small>Walk to {near.name.toLowerCase()} and ride across.</small>
              </button>
            )}
            {!onPost &&
              ((tab !== 'Story' && tab !== 'Port work' && currentChapter) ||
                (tab !== 'Study' && study === 2 && here?.id === 'cache')) && (
                <button
                  className="ef-option"
                  onClick={() => setTab(currentChapter ? 'Story' : 'Study')}
                >
                  {currentChapter ? 'Continue the letter' : 'Open field notes'}
                </button>
              )}
            {trail?.id && (
              <div className="ef-companion">
                <small>
                  {trail.name} · {trail.role}
                </small>
                <div>
                  {trail.mount ? 'Faster rides. ' : ''}
                  {trail.scout ? 'Spots field boxes. ' : ''}
                  {trail.graze ? 'Restores extra habitat. ' : ''}
                  {trail.supply ? 'Refills provisions when you cross. ' : ''}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
