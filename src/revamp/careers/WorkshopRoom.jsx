import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { useSettings } from '../shell/settings.js';
import { CAST_URL, readLook } from '../shell/looks.js';
import { readCharacter } from '../character/profile.js';
import { menuAction, useDeckInput } from '../vault/deckInput.js';
import { pos, roomPlan, route, direction, stride, grid, stationNames } from './shops.js';
import { requestMarker } from './requestArt.js';
import { paintWorkshop, workshopSize } from './workshopArt.js';

const duration = (1000 * 16) / 60;
let actors;
const loadActors = () =>
  (actors ??= new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = CAST_URL;
  }));
function actor() {
  const c = readCharacter();
  if (c?.enabled) return { fit: c.fit };
  try {
    return { look: readLook().row };
  } catch {
    return { look: 0 };
  }
}
function Picture({ model, choose, reducedMotion }) {
  const canvas = useRef(null);
  const [fit] = useState(actor);
  const latest = useRef(model);
  latest.current = model;
  const [cast] = useState(() => ({ image: null }));
  const step = useRef({ time: 0, to: model.position });
  if (model.position !== step.current.to)
    step.current = { time: performance.now(), to: model.position };
  useEffect(() => {
    const g = canvas.current.getContext('2d');
    if (!g) return;
    let active = true,
      frame,
      last = -Infinity;
    function draw(ms) {
      if (!active) return;
      const p = latest.current;
      const tween =
        reducedMotion || p.prev == null
          ? 1
          : Math.min(1, Math.max(0, (ms - step.current.time) / duration));
      if (tween < 1 || ms - last >= 144 || reducedMotion) {
        paintWorkshop(
          g,
          cast.image,
          { ...p, ...fit },
          reducedMotion ? 0 : Math.floor(ms / 145),
          tween
        );
        last = tween < 1 ? -Infinity : ms;
      }
      if (!reducedMotion) frame = requestAnimationFrame(draw);
    }
    if (!reducedMotion) draw(performance.now());
    loadActors().then((people) => {
      if (!active) return;
      cast.image = people;
      paintWorkshop(g, people, { ...latest.current, ...fit }, 0, 1);
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [fit, reducedMotion, cast]);
  useEffect(() => {
    if (!reducedMotion && model.prev != null) return;
    const g = canvas.current.getContext('2d');
    if (g) paintWorkshop(g, cast.image, { ...model, ...fit }, 0, 1);
  }, [model, fit, cast, reducedMotion]);
  function tap(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (model.request) {
      const x = ((e.clientX - rect.left) * workshopSize[0]) / rect.width;
      const y = ((e.clientY - rect.top) * workshopSize[1]) / rect.height;
      const icon = requestMarker(model);
      if (icon && Math.abs(icon.x - x) <= 16 && Math.abs(icon.y - y) <= 14) {
        choose(roomPlan(model.id, model.spec).stations[model.goal].target);
        return;
      }
    }
    choose(
      pos(
        Math.floor((((e.clientX - rect.left) / rect.width) * workshopSize[0]) / grid),
        Math.floor((((e.clientY - rect.top) / rect.height) * workshopSize[1]) / grid)
      )
    );
  }
  return (
    <canvas
      ref={canvas}
      role="img"
      width={workshopSize[0]}
      height={workshopSize[1]}
      aria-label={
        roomPlan(model.id, model.spec).shop.job.title +
        ' workshop. Choose a station below to walk there.'
      }
      onClick={tap}
    />
  );
}
export function useRoom({ d, b, region, period, shelf }) {
  const { job, spec, r, step } = d;
  const map = roomPlan(job.index, spec);
  const goal = step?.station ?? (r.last ? 5 : 0),
    target = map.stations[goal];
  const [actor, set] = useState(() => ({
    position: d.request ? map.stations[d.request.from].target : target.target,
    dir: 'up',
    prev: null,
    walk: [],
  }));
  const [extra, setExtra] = useState(null);
  const { reducedMotion } = useSettings();
  const { position, walk } = actor;
  const present = map.stations.find((s) => s.target === position);
  const walking = walk.length > 0;
  const ready = present?.id === goal && !walking;
  const [blocked, say] = useState('');
  const shortcut = useRef(null);
  const floor = useRef(null);
  const lastStep = useRef(0);
  const [panel, toggle] = useState(false);
  const move = (dir) => {
    if (!reducedMotion && performance.now() - lastStep.current < duration - 35) return;
    const p = position + stride[dir];
    if (!map.open.has(p)) {
      const item = map.objects.find((s) => s.tiles.includes(p));
      say(item ? item.piece + ' · use the mat in front.' : 'Choose an open tile.');
      set({ ...actor, walk: [], prev: null, dir });
      return;
    }
    say('');
    set({ position: p, prev: position, dir, walk: [] });
    lastStep.current = performance.now();
  };
  useEffect(() => {
    if (!walking) return;
    const id = window.setTimeout(
      () => {
        if (reducedMotion) {
          set({ position: walk.at(-1), prev: null, walk: [], dir: 'up' });
          return;
        }
        set({
          position: walk[0],
          prev: position,
          dir: direction(walk[0] - position),
          walk: walk.slice(1),
        });
      },
      actor.prev === null || reducedMotion ? 0 : duration
    );
    return () => window.clearTimeout(id);
  }, [walking, walk, actor.prev, position, reducedMotion]);
  function visit(p) {
    const line = route(map, position, p);
    if (!line) {
      say('That place is occupied. Choose a clear tile or a numbered station.');
      return;
    }
    setExtra(null);
    say('');
    if (reducedMotion || (walking && walk.at(-1) === p)) {
      set({ position: p, prev: null, dir: 'up', walk: [] });
      return;
    }
    set({ ...actor, prev: null, walk: line });
  }
  function choose(p) {
    const npc = map.crew.find((n) => n.point === p || n.point === p + 20);
    const place = map.stations.find((st) => st.target === p || st.tiles.includes(p));
    if (!npc && !place && !map.open.has(p)) {
      const stand = map.trinkets.indexOf(p);
      if (stand !== -1) {
        const lines = [
          'The trimmings belong to the ' + job.title.toLowerCase() + '.',
          'A shelf holds the working samples.',
          'There is room here for another small pot.',
        ];
        setExtra(lines[stand % 3]);
        return;
      }
    }
    visit(npc ? map.stations[npc.k].target : (place?.target ?? p));
  }
  function go() {
    if (ready) {
      focusTask();
      return;
    }
    visit(target.target);
  }
  function focusTask() {
    const buttons = region.current?.querySelector('[data-work-task]');
    const el =
      buttons?.querySelector('[data-first]:enabled') ||
      buttons?.querySelector('button:enabled') ||
      shortcut.current;
    if (el) {
      el.focus({ preventScroll: true });
      el.scrollIntoView?.({ block: 'nearest' });
      toggle(true);
    }
  }
  useDeckInput((action, pad) => {
    if (!pad) {
      if (document.activeElement?.tagName === 'INPUT') return false;
      if (action === 'travel') {
        go();
        return;
      }
      if (action === 'dash' && document.activeElement === floor.current) {
        go();
        return;
      }
      if (action in stride) {
        move(action);
        return;
      }
      return false;
    }
    if (action === 'guard') {
      go();
      return;
    }
    if (action === 'secondary') {
      toggle(false);
      floor.current?.focus({ preventScroll: true });
      floor.current?.scrollIntoView?.({ block: 'nearest' });
      return;
    }
    if (action === 'dash') {
      toggle(true);
      const nav = region.current?.closest('.cr-profile')?.querySelector('.cr-controls select');
      nav?.focus();
      return;
    }
    if (panel) {
      menuAction(region.current?.closest('.cr-profile'), action);
      if (!region.current?.closest('.cr-profile')?.contains(document.activeElement)) toggle(false);
      return;
    }
    if (action in stride) move(action);
    else if (action === 'primary') go();
  });
  const visits = d.run ? d.route.slice(0, d.run.step).map((t) => t.station) : [];
  if (d.run?.tea) visits.push(6);
  if (d.run?.kit) visits.push(7);
  const model = {
    ...actor,
    shelf,
    request: d.request,
    id: job.index,
    spec,
    goal,
    period,
    visits,
    medals: [0, 1, 2].map((k) => b.workshops?.[k]?.complete === 3),
  };
  return {
    choose,
    model,
    walk,
    blocked,
    walking,
    reducedMotion,
    go,
    target,
    goal,
    present: walking ? null : present,
    ready,
    map,
    visit,
    shortcut,
    floor,
    panel,
    extra,
    turnOff: () => toggle(false),
  };
}
export function WorkshopRoom({ room }) {
  const {
    target,
    present,
    model,
    choose,
    reducedMotion,
    blocked,
    extra,
    walk,
    walking,
    map,
    ready,
    visit,
    floor,
  } = room;
  const label = WORDS[target.word];
  const approaching = walking && walk.at(-1) === target.target;
  const destination = map.stations.find((s) => s.target === walk.at(-1));
  return (
    <section className="cr-stack ws-room">
      <div
        className="ws-picture"
        ref={floor}
        tabIndex={0}
        onFocus={room.turnOff}
        aria-label="Workshop floor. Use arrows to move and E for the work station."
      >
        <Picture {...{ model, choose, reducedMotion }} />
      </div>
      <div className="cr-row cr-ends ws-compass">
        <span role="status">
          {walking
            ? 'Walking · ' + (destination?.name || 'Floor')
            : present?.name || 'Workshop floor'}
        </span>
        <span>
          <b lang="ar" dir="rtl">
            {label.ar}
          </b>{' '}
          · {label.en}
        </span>
      </div>
      {(blocked || extra) && <p role="status">{blocked || extra}</p>}
      {!ready && (
        <button ref={room.shortcut} className="cr-primary" data-walk="goal" onClick={room.go}>
          {approaching ? 'Arrive now' : 'Walk to ' + target.name}
        </button>
      )}
      {walking && !approaching && (
        <button onClick={() => visit(walk.at(-1))}>Arrive at {destination?.name || 'floor'}</button>
      )}
      <details className="ws-map">
        <summary>Visit a station · controls</summary>
        <p>
          Tap furniture or the floor.{' '}
          {model.request
            ? 'Follow the ribbon to the white marker.'
            : 'The gold marker shows the next stop.'}{' '}
          Walk with arrow keys or WASD. Press E to go there or to focus the task.
        </p>
        <p>
          Controller · Move with the stick or D-pad. A goes to the task. B returns to walking. X
          jumps to the task. Y opens the menu.
        </p>
        <div className="cr-two">
          {map.stations.map((st) => (
            <button
              key={st.id}
              aria-pressed={present?.id === st.id}
              onClick={() => visit(st.target)}
            >
              {stationNames[st.id]}
              <small>{st.piece}</small>
            </button>
          ))}
        </div>
      </details>
    </section>
  );
}
