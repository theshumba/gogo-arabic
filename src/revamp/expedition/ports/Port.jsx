import { changeShift, commuters } from './shift.js';
import { useEffect, useMemo, useRef, useState } from 'react';
import { readLook } from '../../shell/looks.js';
import { traveller } from '../../character/traveller.js';
import { readSettings } from '../../shell/settings.js';
import { loadArt } from '../fieldPaint.js';
import { directions } from '../walk.js';
import { pathTo, same } from '../country.js';
import { siteFor, worlds } from '../routes.js';
import { portMap, destination, atPin } from './places.js';
import { lanes } from './passages.js';
import { community, duties } from './ledger.js';
import { makeScene, paintPort, height, width } from './streets.js';
import { Exchange } from './Errand.jsx';
import { orderFor } from './orders.js';
import './port.css';

function stride(at, path, ms) {
  const a = path[0];
  return {
    at,
    path,
    ms,
    start: performance.now(),
    dir: !a ? 'down' : a.x < at.x ? 'left' : a.x > at.x ? 'right' : a.y < at.y ? 'up' : 'down',
  };
}
function Street({ town, motion, goal, onTile, reduced }) {
  const { board, data, count, staff } = town;
  const [art, load] = useState(null);
  const canvas = useRef(null),
    camera = useRef(null),
    former = useRef(staff),
    routes = useRef([]);
  const [row] = useState(() => traveller(readLook().row));
  const appearance = data.project ? data.choice : 0;
  const scene = useMemo(
    () => art && makeScene(board, art, appearance, count),
    [board, art, appearance, count]
  );
  useEffect(() => {
    let active = true;
    loadArt().then((art) => {
      if (active) load(art);
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!scene) return;
    if (!reduced && former.current[0].who !== staff[0].who)
      routes.current = changeShift(board, former.current, staff, performance.now());
    former.current = staff;
    let start = -Infinity,
      id;
    const draw = (time) => {
      if (!canvas.current) return;
      const { at, path, dir, ms } = motion;
      const walkers = commuters(routes.current, time);
      if (!walkers.length) routes.current = [];
      if (path.length || walkers.length || time - start >= 120) {
        const next = path[0] || at;
        const progress =
          path.length && !reduced ? Math.min(1, Math.max(0, (time - motion.start) / ms)) : 0;
        camera.current = paintPort(canvas.current, scene, {
          x: at.x + (next.x - at.x) * progress,
          y: at.y + (next.y - at.y) * progress,
          walkers,
          step: progress ? 1 + (Math.floor(progress * 3) % 3) : 0,
          dir,
          row,
          route: path,
          frame: reduced ? 0 : Math.floor(time / 145),
          target: !same(at, goal) && goal,
          staff: staff.map((a) => a.row),
          pending: data.pending,
          found: data.found,
        });
        start = time;
      }
      if (!reduced) id = requestAnimationFrame(draw);
    };
    draw(performance.now());
    return () => cancelAnimationFrame(id);
  }, [scene, board, motion, staff, goal, data.pending, data.found, reduced, row]);
  function click(e) {
    if (!camera.current) return;
    const bounds = canvas.current.getBoundingClientRect();
    const x = Math.floor(
      (camera.current.x + ((e.clientX - bounds.left) * width) / bounds.width) / 16
    );
    const y = Math.floor(
      (camera.current.y + ((e.clientY - bounds.top) * height) / bounds.height) / 16
    );
    onTile(destination(board, { x, y }));
  }
  return (
    <canvas
      className="ef-country"
      aria-label={'Walk in ' + board.plan.name}
      ref={canvas}
      width={width}
      height={height}
      onClick={click}
    />
  );
}
function Lead({ town, walk, depart, rest }) {
  const { data, board, staff, here, next, ready, todo, due } = town;
  const target = board.pins[next],
    resident = staff[next - 1];
  if (ready.length) {
    if (here?.i === next) return null;
    return (
      <button className="ef-option" onClick={() => walk(target)}>
        Deliver to {resident.name}
        <small>Today at {target.name}</small>
      </button>
    );
  }
  if (!data.choice || due) {
    if (here?.i === 0) return null;
    return (
      <button className="ef-option" onClick={() => walk(target)}>
        {due ? 'Open the finished project' : 'Choose a local project'}
        <small>Walk to {target.name}</small>
      </button>
    );
  }
  if (data.done && !data.project)
    return (
      <button className="ef-option" onClick={rest}>
        See the work tomorrow<small>Rest one day. Staff change places.</small>
      </button>
    );
  if (!todo.length) return <p>All 25 replies reached the people here.</p>;
  if (here?.i === next) return null;
  return (
    <>
      <button className="ef-option" onClick={() => walk(target)}>
        Find {resident.name}
        <small>Next letter · {resident.next.world.name}</small>
      </button>
      <button className="ex-link" onClick={() => depart(todo[0].world)}>
        Go straight to the field
      </button>
    </>
  );
}
function Project({ town, act, onActivity }) {
  const { project, data, count, due, previous } = town;
  return (
    <>
      {!data.choice ? (
        <>
          <p>{project.request}</p>
          {project.choices.map((title, i) => (
            <button
              key={title}
              className="ef-option"
              onClick={() =>
                act(
                  'choose',
                  i + 1,
                  'The crew has your plan. Bring a reply back to anyone here to start work.'
                )
              }
            >
              {title}
              <small>
                {i ? 'Two samples' : 'Two fares'} on opening, then an extra {i ? 'sample' : 'fare'}{' '}
                every third letter per neighbour.
              </small>
            </button>
          ))}
        </>
      ) : (
        <>
          <p>
            <strong>{project.choices[data.choice - 1]}</strong>
          </p>
          {!count ? (
            <p>Bring one reply back from the field so the crew can start.</p>
          ) : data.project ? (
            <>
              <p>{project.outcomes[data.choice - 1]}</p>
              <p>
                Every third reply to the same neighbour now adds a{' '}
                {data.choice === 1 ? 'fare' : 'sample'}.
              </p>
              {onActivity && (
                <button onClick={() => onActivity(data.choice === 1 ? 'careers' : 'homestead')}>
                  {data.choice === 1 ? 'Visit Careers' : 'Visit Homestead'}
                </button>
              )}
            </>
          ) : due ? (
            <button
              className="primary"
              onClick={() =>
                act(
                  'finish',
                  null,
                  'Project open. Provisions full and two ' +
                    (data.choice === 1 ? 'fares' : 'samples') +
                    ' received.'
                )
              }
            >
              Open the project
            </button>
          ) : (
            <p>The crew is at work. Come back tomorrow.</p>
          )}
        </>
      )}
      {previous.step === 4 && (
        <p className="ep-memo">
          The post road brought news from {previous.keeper}. The crew remember your keepsake,{' '}
          {previous.route.keepsake.toLowerCase()}.
        </p>
      )}
    </>
  );
}
function Memory({ person, act }) {
  const [kind, choose] = useState(0);
  if (!person.letter) return null;
  if (person.service)
    return (
      <p className="ep-memo">
        {person.service === 1
          ? 'The post runners read our letters aloud at the start of a shift.'
          : 'The apprentices copy our letters into their workbooks.'}{' '}
        Our first page came from {person.letter.world.name}.
      </p>
    );
  const ordered = [person.letter, ...person.friends.filter((f) => f !== person.letter)];
  const options = ordered.map((f) => orderFor(f.world.id).options[0]);
  return (
    <details className="ep-details">
      <summary>{person.name} has a favour to ask</summary>
      <p>Could we lend copies of our first replies to someone? You choose who gets them.</p>
      <div className="ex-actions">
        <button aria-pressed={kind === 1} onClick={() => choose(1)}>
          Post runners · 1 fare
        </button>
        <button aria-pressed={kind === 2} onClick={() => choose(2)}>
          Apprentices · 1 sample
        </button>
      </div>
      {!!kind && (
        <Exchange
          order={{
            options,
            seed: person.letter.world.id + 932,
            prompt: 'Which reply goes with ' + person.letter.world.name + '? ' + options[0].en,
          }}
          submit={(id) =>
            act(
              'lend',
              { kind, id },
              'Copies delivered to the ' + (kind === 1 ? 'post runners.' : 'apprentices.')
            )
          }
        />
      )}
    </details>
  );
}
function Neighbour({ town, person, act, depart, onActivity }) {
  const { data, plan, world, previous } = town;
  const { i, name, trade, parcel, next, who, deliveries, first, later } = person;
  const met = !!(data.met & (1 << who)),
    last = deliveries.find((d) => d.n === data.last) || deliveries[0];
  const [activity, label] = duties[i - 1];
  const receipt = parcel && orderFor(parcel.world.id).options[0];
  return (
    <>
      <h3>{name}</h3>
      <small>
        {trade} · {deliveries.length} replies · Tomorrow at {plan.names[i === 1 ? 3 : i - 1]}
      </small>
      <p>{deliveries.length >= 2 ? later : first}</p>
      {parcel ? (
        <>
          <div className="ep-memo ep-line">
            <bdi dir="rtl" lang="ar">
              {receipt.ar}
            </bdi>
            <small>{receipt.en}</small>
          </div>
          <button
            className="primary"
            onClick={() => {
              const plus = data.project && deliveries.length % 3 === 2;
              const bonus = plus
                ? ' One extra ' + (data.choice === 1 ? 'fare' : 'sample') + ' from the project.'
                : previous.step === 4 && !data.done
                  ? ' The post crew sent a sample too.'
                  : '';
              act('deliver', parcel.n, name + ' has the reply. One fare earned.' + bonus);
            }}
          >
            Hand over the reply from {parcel.world.name}
          </button>
        </>
      ) : (
        <>
          {!met && (
            <button
              onClick={() =>
                act('meet', null, 'You met ' + name + '. Their rota is in the address book.')
              }
            >
              Introduce yourself
            </button>
          )}
          {last && (
            <p className="ep-memo">
              I kept the note from {last.world.name}. “{orderFor(last.world.id).options[0].en}”
            </p>
          )}
          {next ? (
            <button className="ef-option" onClick={() => depart(next.world)}>
              {next.world === world ? 'Collect my letter' : 'Plan a journey'}
              <small>
                {next.world.name} · {next.world.type}
              </small>
            </button>
          ) : (
            <p>All my letters have come home.</p>
          )}
        </>
      )}
      <Memory key={person.who} person={person} act={act} />
      {met && onActivity && (
        <button className="ex-link" onClick={() => onActivity(activity)}>
          Visit {label}
        </button>
      )}
    </>
  );
}
function Yard({ town, act }) {
  const { here, data, plan } = town;
  const done = data.yards & (1 << (here.i - 4));
  return (
    <>
      <p>{here.first}</p>
      {data.done !== 0 && <p>{here.after}</p>}
      {!done ? (
        <button onClick={() => act('inspect', null, 'Field note saved.')}>
          Sketch the details
        </button>
      ) : (
        <p className="ep-memo">{lanes[plan.c][2]}</p>
      )}
    </>
  );
}
function Book({ town, depart, walk }) {
  const { list, data, plan, staff, board } = town;
  const [, , clue, memory, keepsake] = lanes[plan.c];
  return (
    <>
      <details className="ep-details">
        <summary>Address book · {town.count} of 25</summary>
        <p>
          One reply per world, from any of its field walks. Keep replies in the satchel or return to
          this port from anywhere in this cluster.
        </p>
        <div className="ep-strip">
          {list
            .slice()
            .sort((a, b) => a.n - b.n)
            .map(({ n, world, done, pending, who }) => (
              <button
                key={n}
                aria-label={
                  world.name + ' · ' + (done ? 'Filed' : pending ? 'Carry to port' : 'Open letter')
                }
                className={(world === town.world ? 'ep-current ' : '') + (done ? 'ep-filled' : '')}
                onClick={() =>
                  pending ? walk(board.pins[staff.find((p) => p.who === who).i]) : depart(world)
                }
              >
                {n + 1} {done ? '✓' : pending ? '· In bag' : ''}
              </button>
            ))}
        </div>
        <div className="ex-list">
          {list.map(({ world, done, pending, who }) => {
            const contact = staff.find((p) => p.who === who);
            return (
              <button
                key={world.id}
                onClick={() => (pending ? walk(board.pins[contact.i]) : depart(world))}
              >
                <span>{world.name}</span>
                <small>
                  {contact.name} · {done ? 'Filed' : pending ? 'Hand over' : 'Collect'}
                </small>
              </button>
            );
          })}
        </div>
      </details>
      <details className="ep-details">
        <summary>{data.found ? keepsake : 'Something glints on the path'}</summary>
        <p>{data.found ? memory : clue}</p>
        {!data.found && data.yards === 3 && (
          <button onClick={() => walk(board.mark)}>Follow your sketches</button>
        )}
        {!data.found && data.yards !== 3 && <p>Sketch both yards for help finding it.</p>}
      </details>
    </>
  );
}
export default function Port({ st, change, go, onActivity, sound }) {
  const site = siteFor(st.site),
    c = worlds[site.world].c;
  const board = useMemo(() => portMap(c), [c]);
  const town = useMemo(() => community(st, board), [st, board]);
  const { plan, staff, data } = town;
  const [motion, move] = useState(() => stride(town.at, [], 0));
  const [note, tell] = useState('');
  const [reduced] = useState(() => readSettings().reducedMotion);
  const card = useRef(null),
    land = useRef(null);
  const { at, path } = motion;
  const moving = path.length > 0,
    here = atPin(board, at);
  const visit = here?.i > 0 && here.i < 4 ? staff[here.i - 1] : null;
  const mark = same(at, board.mark);
  const goal = moving ? path.at(-1) : board.pins[town.next];
  const current = here?.name || 'Open ground';
  const act = (act, value, message) => {
    const next = change({ type: 'port', site: st.site, act, value });
    if (next && message) {
      tell(message);
      sound?.shot?.('page');
    }
  };
  const depart = (world) => go(world.id === site.world ? site : world.sites[0], 'Port work');
  const rest = () => {
    change({ type: 'rest' });
    tell('New day. Provisions full. The neighbours have changed shifts.');
  };
  function interact() {
    if (moving) return;
    card.current?.focus({ preventScroll: true });
    card.current?.scrollIntoView({ block: 'nearest' });
  }
  function walk(target, manual = false) {
    if (same(target, at)) {
      if (moving) {
        move(stride(at, [], 0));
        act('walk', at);
      } else interact();
      return;
    }
    const route = manual
      ? board.clear(target.x, target.y)
        ? [target]
        : null
      : pathTo(board, at, target);
    if (!route) {
      tell('No path there. Follow the lane to the entrance.');
      return;
    }
    tell('');
    move(stride(at, route, reduced ? 36 : manual ? 176 : 128));
    land.current?.scrollIntoView({ block: 'nearest' });
  }
  function step(d) {
    if (moving && path.length === 1) return;
    walk({ x: at.x + d.dx, y: at.y + d.dy }, true);
  }
  useEffect(() => {
    land.current?.scrollIntoView({ block: 'nearest' });
  }, []);
  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(
      () => {
        const [next, ...rest] = path;
        move(stride(next, rest, motion.ms));
        if (!rest.length) act('walk', next);
      },
      Math.max(0, motion.start + motion.ms - performance.now())
    );
    return () => clearTimeout(timer);
  });
  useEffect(() => {
    function key(e) {
      if (e.altKey || e.metaKey || e.ctrlKey || e.target.closest?.('input,select,textarea')) return;
      const d = directions.find((d) => d.keys.includes(e.code));
      if (!d && e.code !== 'KeyE') return;
      e.preventDefault();
      e.stopPropagation();
      if (d) step(d);
      else interact();
    }
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  });
  return (
    <div className="ef-world ep-port">
      <section ref={land} className="ef-land">
        <div className="ef-caption">
          <h3>{plan.name}</h3>
          <small>
            {worlds[site.world].cluster} · {town.count}/25 letters
          </small>
        </div>
        <Street town={town} motion={motion} goal={goal} onTile={walk} reduced={reduced} />
        <div className="ef-controls">
          <div className="ex-pad" role="group" aria-label="Port directions">
            {directions.map((d) => (
              <button
                key={d.name}
                aria-label={'Move ' + d.name.toLowerCase()}
                onClick={() => step(d)}
              >
                {d.icon}
              </button>
            ))}
          </div>
          <div>
            <div className="ef-where">
              {moving ? 'Walking · ' + path.length + ' left' : mark ? lanes[c][4] : current}
            </div>
            <div className="ex-actions">
              {moving ? (
                <button
                  onClick={() => {
                    move(stride(at, [], 0));
                    act('walk', at);
                  }}
                >
                  Stop here
                </button>
              ) : (
                <button className="primary" onClick={interact}>
                  Interact (E)
                </button>
              )}
              <select
                value=""
                aria-label="Walk around port"
                onChange={(e) => walk(board.pins[Number(e.target.value)])}
              >
                <option value="" disabled>
                  Walk to…
                </option>
                {board.pins.map((pin) => (
                  <option key={pin.i} value={pin.i}>
                    {pin.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="ep-people">
          {staff.map((person) => (
            <button
              key={person.who}
              onClick={() => walk(board.pins[person.i])}
              aria-pressed={person === visit}
            >
              {person.name}
              <small>
                {person.parcel ? 'Reply ready · ' : ''}
                {plan.names[person.i]}
              </small>
            </button>
          ))}
        </div>
        <p role="status" className="ef-hint">
          {note || 'Tap a neighbour or a doorway. Walk with arrows or WASD.'}
        </p>
        <div className="ex-actions">
          <button disabled={moving} onClick={rest}>
            Rest a day
          </button>
          <button disabled={moving} onClick={() => depart(town.world)}>
            Field · {town.world.name}
          </button>
        </div>
      </section>
      <section ref={card} tabIndex={-1} className="ex-side ef-card">
        {moving ? (
          <>
            <h3>{atPin(board, goal)?.name || plan.name}</h3>
            <p>Follow the dotted trail. Tap another entrance to change course.</p>
          </>
        ) : (
          <>
            <div className="ex-kicker">
              {!here && !mark ? 'Port · ' + plan.name : mark ? 'On the path' : here.name}
            </div>
            {mark ? (
              <>
                <h3>{lanes[c][4]}</h3>
                <p>{lanes[c][3]}</p>
                {!data.found && (
                  <button
                    onClick={() =>
                      act('find', null, 'Saved in your address book. One fare earned.')
                    }
                  >
                    Keep the find
                  </button>
                )}
              </>
            ) : visit ? (
              <Neighbour
                town={town}
                person={visit}
                act={act}
                depart={depart}
                onActivity={onActivity}
              />
            ) : here?.i === 0 ? (
              <Project town={town} act={act} onActivity={onActivity} />
            ) : here ? (
              <Yard town={town} act={act} />
            ) : (
              <>
                <h3>
                  {town.ready.length
                    ? 'Replies in your satchel'
                    : data.choice
                      ? town.project.choices[data.choice - 1]
                      : plan.names[0]}
                </h3>
                <p>
                  {town.ready.length
                    ? 'The neighbours move each day. Take a reply to the matching desk.'
                    : data.choice
                      ? 'Each neighbour has letters waiting out in the field.'
                      : town.project.request}
                </p>
              </>
            )}
            <Lead town={town} walk={walk} depart={depart} rest={rest} />
            {here?.i !== 0 && town.next !== 0 && (
              <button className="ex-link" onClick={() => walk(board.pins[0])}>
                Walk to {plan.names[0]}
              </button>
            )}
            <Book town={town} walk={walk} depart={depart} />
          </>
        )}
      </section>
    </div>
  );
}
