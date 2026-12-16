import { useState, useEffect, useMemo, useRef } from 'react';
import { Handover } from './Orders.jsx';
import { WORDS } from '../../data/opening/learning.js';
import { readCharacter } from '../character/profile.js';
import { readLook } from '../shell/looks.js';
import { useSettings } from '../shell/settings.js';
import { neighbours, wares, lanes, prices, times, spots, visit, toDate } from './town.js';
import {
  stage,
  tracked,
  record,
  recipient,
  plan,
  carry,
  cardWords,
  recollection,
  invitation,
  hosting,
  cup,
  homeWords,
  shop,
  expectedVisit,
  bond,
  give,
  worksite,
} from './society.js';
import {
  townMap,
  entry,
  reached,
  path,
  direction,
  stride,
  counters,
  available,
  residents,
  districtOf,
  xy,
  tile,
  touchable,
  rows,
  columns,
} from './lane.js';
import { detail, discover } from './discoveries.js';
import { sprites, drawLane, drawParlour, camera } from './panorama.js';
import { Word, ProjectBoard, Pin, Birthday, Lesson } from './Journal.jsx';
import { greeting, planFor } from './conversation.js';
import { StreetEvent } from './Calendar.jsx';
import { fairCanopy } from './fairArt.js';
import './walk.css';

let bundle;
function loadAtlas() {
  return (bundle ??= Promise.all(
    sprites.map(async (name) => {
      const image = new Image();
      image.src = import.meta.env.BASE_URL + 'assets/opening/' + name + '.png';
      await image.decode();
      return image;
    })
  ).catch((e) => {
    bundle = null;
    throw e;
  }));
}
const targetLabel = (o) =>
  ({
    person: neighbours[o.id]?.name,
    house: 'Door ' + (1 + (o.id % 20)) + ' · ' + neighbours[o.id]?.name,
    shop: counters[o.id]?.name,
    project: lanes[o.id] + ' project',
  })[o.type] ?? WORDS[detail(o).word].en;
const headings = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyA: 'left',
  KeyS: 'down',
  KeyD: 'right',
};
const fullStep = (1000 * 16) / 60;

function StreetCanvas({ s, map, art, look, walker, target, route, choose, speed, still, plan }) {
  const canvas = useRef(null);
  const [small, resize] = useState(() => window.innerWidth < 760);
  const display = useRef();
  const w = plan ? columns : small ? 22 : 30,
    h = plan ? rows : small ? 13 : 17;
  useEffect(() => {
    const onWindow = () => resize(window.innerWidth < 760);
    window.addEventListener('resize', onWindow);
    return () => window.removeEventListener('resize', onWindow);
  }, []);
  useEffect(() => {
    if (!art) return;
    const g = canvas.current.getContext('2d');
    let id, idle;
    const to = camera(walker.position, w, h),
      from = camera(walker.previous, w, h);
    const c = {
      x: Math.min(from.x, to.x),
      y: Math.min(from.y, to.y),
      w: w + Math.abs(from.x - to.x),
      h: h + Math.abs(from.y - to.y),
    };
    function paint(now) {
      const span = walker.bump ? fullStep * 2 : speed;
      const t =
        plan || still || (!walker.bump && walker.position === walker.previous)
          ? 1
          : Math.min(1, Math.max(0, (now - walker.started) / span));
      const x = Math.round(16 * (from.x + (to.x - from.x) * t)),
        y = Math.round(16 * (from.y + (to.y - from.y) * t));
      display.current = { x, y };
      g.save();
      g.translate(c.x * 16 - x, c.y * 16 - y);
      drawLane(g, art, {
        s,
        map,
        camera: c,
        ...walker,
        ...look,
        selected: target,
        animation: t,
        route,
        frame: still ? 0 : Math.floor(now / 120),
      });
      fairCanopy(g, s, map, c, still ? 0 : Math.floor(now / 120));
      g.restore();
      if (t < 1) id = requestAnimationFrame(paint);
      else if (!still && !plan)
        idle = setTimeout(() => {
          id = requestAnimationFrame(paint);
        }, 220);
    }
    paint(performance.now());
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(idle);
    };
  }, [s, art, map, look, walker, target, route, w, h, speed, still, plan]);
  function select(e) {
    if (!display.current) return;
    const el = canvas.current,
      b = el.getBoundingClientRect();
    const x = ((e.clientX - b.left) * el.width) / b.width + display.current.x;
    const y = ((e.clientY - b.top) * el.height) / b.height + display.current.y;
    const selected =
      map.objects.find(
        (o) =>
          o.type === 'person' && Math.abs(o.x * 16 + 8 - x) < 10 && Math.abs(o.y * 16 + 4 - y) < 14
      ) ||
      map.objects.find(
        (o) =>
          touchable(o) &&
          o.x * 16 <= x &&
          (o.x + o.w) * 16 > x &&
          (o.y + 1 - o.h) * 16 <= y &&
          (o.y + 1) * 16 > y
      );
    choose(selected ?? tile(Math.floor(x / 16), Math.floor(y / 16)));
  }
  return (
    <canvas
      className="ts-map"
      width={16 * w}
      height={16 * h}
      ref={canvas}
      onClick={select}
      aria-label={'Walk on ' + map.name + ' Lane. Tap a neighbour, gate, counter or paving stone.'}
    />
  );
}
function HomeCard({ s, id, pos, update, art, look, find, go }) {
  const canvas = useRef();
  const [note, say] = useState(''),
    [hint, help] = useState(false);
  const open = hosting(s, id, pos);
  const host = neighbours[id],
    next = expectedVisit(s, id);
  useEffect(() => {
    if (art && open) drawParlour(canvas.current.getContext('2d'), art, s, id, look);
  }, [art, s, id, open, look]);
  if (!open)
    return (
      <>
        <p>
          {invitation(s, id)
            ? 'Next open house · ' + toDate(next.day) + ' · ' + times[next.period]
            : 'You need five friendship points for an invitation.'}
        </p>
        <button onClick={() => find('person' + id)}>Find {host.name}</button>
      </>
    );
  const seen = record(s, id).hosted === s.day;
  return (
    <>
      <canvas ref={canvas} width="256" height="144" aria-label="Reception room" />
      <p>“{recollection(s, id)}”</p>
      <button
        onClick={() => {
          update({ ...s, id });
          go('Workroom');
        }}
      >
        Step into workroom
      </button>
      {seen ? (
        <p>Shared the table · {record(s, id).visits} visits</p>
      ) : (
        <>
          <p>“Can you find my favourite? It means {WORDS[wares[host.like]].en}.”</p>
          <div className="ts-actions">
            {homeWords(s, id).map((i) => (
              <button
                key={i}
                onClick={() => {
                  const after = cup(s, id, pos, i);
                  if (s !== after) {
                    update(after);
                    say('Thank you for visiting.');
                  } else say('That means ' + WORDS[wares[i]].en + '. Try another.');
                }}
              >
                <Word id={wares[i]} reveal={hint} />
              </button>
            ))}
            <button onClick={() => help(!hint)}>{hint ? 'Hide meanings' : 'Show meanings'}</button>
          </div>
          <small>One friendly visit per day. The host provides everything.</small>
        </>
      )}
      <p role="status">{note}</p>
    </>
  );
}
function ShopCard({ s, id, pos, update }) {
  const stall = counters[id],
    [note, say] = useState('');
  return (
    <>
      <p>Open {stall.hours.map((i) => times[i].toLowerCase()).join(' and ')}.</p>
      {available(s, id) ? (
        stall.stock.map((i) => (
          <div className="ts-panel" key={i}>
            <Word id={wares[i]} />
            <p>
              {s.inventory[i]} in bag · {prices[i]} coins each
            </p>
            <div className="ts-actions">
              {[true, false].map((buy) => (
                <button
                  key={String(buy)}
                  disabled={buy ? s.coins < prices[i] : !s.inventory[i]}
                  onClick={() => {
                    const after = shop(s, pos, id, i, buy);
                    if (after !== s) {
                      update(after);
                      say((buy ? 'Bought ' : 'Sold ') + WORDS[wares[i]].en + '.');
                    }
                  }}
                >
                  {buy ? 'Buy' : 'Sell'}
                </button>
              ))}
            </div>
          </div>
        ))
      ) : (
        <p>The shutters are closed. Return during opening hours or visit the main market.</p>
      )}
      <p role="status">{note}</p>
    </>
  );
}

function Delivery({ s, owner, guest, pos, update, go }) {
  const [hint, help] = useState(false),
    [note, say] = useState('');
  const choice = plan(s, owner);
  const author = neighbours[owner];
  if (stage(s, owner) !== 'carry')
    return (
      <div className="ts-panel">
        <b>Request delivered</b>
        <p>“{choice.answer}”</p>
        <p>
          {author.name} will have a reply on {toDate(record(s, owner).project.carried + 1)}.
        </p>
        <button onClick={() => go('Post')}>Check post</button>
      </div>
    );
  return (
    <div className="ts-panel">
      <b>{author.name} sent you.</b>
      <p>Which slip asks for {WORDS[choice.word].en}?</p>
      <div className="ts-actions">
        {cardWords(s, owner).map((word) => (
          <button
            key={word}
            onClick={() => {
              const next = carry(s, owner, guest, pos, word);
              if (next !== s) update(next);
              else say(WORDS[word].tr + ' means ' + WORDS[word].en + '. Try the next slip.');
            }}
          >
            <Word id={word} reveal={hint} />
          </button>
        ))}
      </div>
      <p role="status">{note}</p>
      <button onClick={() => help(!hint)}>{hint ? 'Hide meanings' : 'Show meanings'}</button>
    </div>
  );
}
function Meeting({ s, id, pos, update, go, find }) {
  const n = neighbours[id],
    r = record(s, id),
    owner = tracked(s);
  const request =
    owner != null &&
    recipient(s, owner) === id &&
    ['carry', 'tomorrow', 'reply'].includes(stage(s, owner));
  const [note, say] = useState('');
  return (
    <>
      <small>
        {n.job} · {bond(s, id)} · {r.points}/20
      </small>
      <small>{planFor(s, id, s.period)}</small>
      <Handover key={id} {...{ s, id, pos, update, go }} />
      {request && <Delivery s={s} owner={owner} guest={id} pos={pos} update={update} go={go} />}
      <p className="ts-quote">
        {note || (r.talk != null ? '“' + greeting(s, id) + '”' : 'Stop for a chat.')}
      </p>
      <div className="ts-actions">
        <button
          disabled={r.talk === s.day}
          onClick={() => {
            update(visit({ ...s, id }));
            say('“' + greeting(s, id) + '”');
          }}
        >
          {r.talk === s.day ? 'Spoken today' : 'Say hello'}
        </button>
        <button
          onClick={() => {
            update({ ...s, id });
            go('Visit');
          }}
        >
          Visit and help
        </button>
        <button
          onClick={() => {
            update({ ...s, id });
            go('Workroom');
          }}
        >
          Step inside
        </button>
        <button
          onClick={() => {
            update(visit({ ...s, id }));
            go('Conversation');
          }}
        >
          Sit and talk
        </button>
        <Pin s={s} id={id} update={update} />
      </div>
      <Lesson s={s} id={id} pos={pos} update={update} go={go} />
      <Birthday s={s} id={id} update={update} />
      <p>
        Favourite · <Word id={wares[n.like]} />
      </p>
      <div className="ts-actions">
        <button
          disabled={r.gift === s.day || !s.inventory[n.like]}
          onClick={() => {
            update(give({ ...s, id }));
            say('“Thank you for remembering!”');
          }}
        >
          {r.gift === s.day ? 'Gift given' : 'Give gift'}
        </button>
        <button onClick={() => find('shop' + counters.findIndex((c) => c.stock.includes(n.like)))}>
          Find a stall
        </button>
        <button onClick={() => find('house' + id)}>Find home</button>
      </div>
    </>
  );
}

function Nearby({ s, target, walker, update, go, map, art, look, find }) {
  const args = { s, update, id: target.id, pos: walker.position, find };
  const info = detail(target);
  const meeting = () => {
    switch (target.type) {
      case 'house':
        return <HomeCard {...args} art={art} look={look} go={go} />;
      case 'person':
        return <Meeting {...args} go={go} />;
      case 'shop':
        return <ShopCard {...args} />;
      case 'project':
        return <ProjectBoard s={s} lane={map.lane} update={update} go={go} />;
      default:
        return <p>{info.line}</p>;
    }
  };
  return (
    <>
      {info && (
        <div className="ts-row">
          <Word id={info.word} />
          {s.civic?.words?.[info.word] ? (
            <small>In your street book</small>
          ) : (
            <button onClick={() => update(discover(s, target, map.lane))}>Keep word</button>
          )}
        </div>
      )}
      {target.type === 'mark' && (
        <StreetEvent {...{ s, update, go, target }} pos={walker.position} />
      )}
      {meeting()}
    </>
  );
}

export default function Walk({ s, update, go }) {
  const lane = neighbours[s.id].lane,
    map = useMemo(() => townMap(s, lane), [s, lane]);
  const [art, loaded] = useState(null),
    [error, fail] = useState(false);
  const [look] = useState(() => {
    const player = readCharacter();
    return { fit: player.enabled ? player.fit : null, row: readLook().row };
  });
  const [fast, hurry] = useState(false),
    [plan, overview] = useState(false);
  const still = useSettings().reducedMotion;
  const speed = still ? 30 : fast ? fullStep / 2 : fullStep;
  const [walker, move] = useState(() => {
    const loc = s.civic?.last;
    const where = loc?.lane === lane && map.open.has(loc.pos) ? loc.pos : entry(s);
    return { position: where, previous: where, dir: 'down', started: 0 };
  });
  const [key, select] = useState(() => map.byKey[s.civic?.target]?.key ?? 'person' + s.id);
  const [route, follow] = useState([]),
    [note, say] = useState('');
  const ref = useRef(null),
    turning = useRef(0);
  const target = map.byKey[key] ?? map.byKey['person' + s.id];
  const moving = route.length > 0,
    here = reached(target, walker.position);
  const subscriber = tracked(s);
  const recipientHere =
    subscriber != null &&
    stage(s, subscriber) === 'carry' &&
    neighbours[recipient(s, subscriber)].lane === lane;
  function remember(position, who = target) {
    const next = {
      ...s,
      id: who.type === 'person' || who.type === 'house' ? who.id : s.id,
      civic: { ...s.civic, target: who.key, last: { pos: position, lane } },
    };
    update(reached(who, position) ? discover(next, who, lane) : next);
  }
  function walk(to) {
    if (!to) return;
    clearTimeout(turning.current);
    overview(false);
    const possible = path(map, walker.position, to);
    if (!possible) {
      say('Choose a clear tile, or tap a person or a door.');
      follow([]);
      return;
    }
    say('');
    follow(possible);
    if (typeof to === 'object') {
      select(to.key);
      if (!possible.length) remember(walker.position, to);
    }
  }
  function stop() {
    clearTimeout(turning.current);
    follow([]);
    remember(walker.position);
  }
  function manual(dir) {
    clearTimeout(turning.current);
    overview(false);
    if (still || walker.dir === dir) {
      step(dir);
      return;
    }
    follow([]);
    move({ ...walker, dir, bump: false, previous: walker.position });
    turning.current = setTimeout(() => ref.current.step(dir), fullStep / 2);
  }
  function step(dir, automatic = false) {
    const pos = walker.position + stride[dir];
    if (!automatic) follow([]);
    if (!map.open.has(pos)) {
      const [x, y] = xy(pos);
      const at = map.objects.find(
        (o) => touchable(o) && o.x <= x && x < o.x + o.w && y <= o.y && y > o.y - o.h
      );
      move({
        position: walker.position,
        previous: walker.position,
        dir,
        started: performance.now(),
        bump: true,
      });
      if (at) {
        select(at.key);
        say('');
        remember(walker.position, at);
      } else say('Path blocked. Tap a clear tile to walk around it.');
      return;
    }
    say('');
    const next = automatic ? route.slice(1) : [];
    follow(next);
    move({ position: pos, previous: walker.position, dir, started: performance.now() });
    if (!next.length) remember(pos);
  }
  ref.current = { walker, route, step, manual, stop, walk, moving, target, speed };
  useEffect(() => {
    let live = true;
    loadAtlas()
      .then((bundle) => {
        if (live) loaded(bundle);
      })
      .catch(() => {
        if (live) fail(true);
      });
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    if (!route.length) return;
    const id = setTimeout(() => {
      if (ref.current.walker === walker && ref.current.route === route)
        ref.current.step(direction(route[0] - walker.position), true);
    }, speed);
    return () => clearTimeout(id);
  }, [route, walker, speed]);
  useEffect(() => {
    function press(e) {
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.target.tagName === 'SELECT' ||
        e.target.tagName === 'INPUT'
      )
        return;
      const ctrl = ref.current;
      if (headings[e.code]) {
        e.preventDefault();
        if (!e.repeat || performance.now() - ctrl.walker.started >= ctrl.speed)
          ctrl.manual(headings[e.code]);
        return;
      }
      if (e.code === 'KeyZ' && !e.repeat) {
        e.preventDefault();
        if (ctrl.moving) ctrl.stop();
        else ctrl.walk(ctrl.target);
      }
    }
    window.addEventListener('keydown', press);
    return () => {
      clearTimeout(turning.current);
      window.removeEventListener('keydown', press);
    };
  }, []);
  const [x, y] = xy(target.pos),
    [a, b] = xy(walker.position);
  return (
    <>
      <div className="ts-row">
        <strong>
          {lanes[lane]} Lane · {times[s.period]}
        </strong>
        <select
          aria-label="Walk in a different lane"
          value={lane}
          onChange={(e) => {
            const id = Number(e.target.value) * 20;
            update({ ...s, id, civic: { ...s.civic, target: 'person' + id } });
          }}
        >
          {lanes.map((name, i) => (
            <option key={name} value={i}>
              {name} Lane
            </option>
          ))}
        </select>
      </div>
      <div className="ts-walk">
        <div>
          {error ? (
            <p>Street view unavailable. Use the directions and contact buttons below.</p>
          ) : (
            <StreetCanvas
              {...{ s, map, art, look, walker, target, route, choose: walk, speed, still, plan }}
            />
          )}
          <div className="ts-row">
            <span>
              {note ||
                (here
                  ? 'You have arrived.'
                  : moving
                    ? route.length + ' steps left'
                    : (x === a ? '' : Math.abs(x - a) + (x > a ? ' east ' : ' west ')) +
                      (y === b ? '' : Math.abs(y - b) + (y > b ? ' south' : ' north')))}
            </span>
            <div className="ts-actions">
              <button
                onClick={() => {
                  if (moving) stop();
                  overview(!plan);
                }}
                aria-pressed={plan}
              >
                {plan ? 'Close map' : 'Whole lane'}
              </button>
              <button onClick={() => hurry(!fast)} aria-pressed={fast}>
                {fast ? 'Running' : 'Walking'}
              </button>
            </div>
          </div>
          <div className="ts-wayfinding">
            <button onClick={() => manual('left')}>Left</button>
            <button onClick={() => manual('up')}>Up</button>
            <button onClick={() => manual('down')}>Down</button>
            <button onClick={() => manual('right')}>Right</button>
          </div>
          <small>
            Tap any street detail to collect a word. Arrows move. Z starts or stops the route.
          </small>
        </div>
        <div>
          <label>
            Where to?
            <select
              aria-label="Walking destination"
              value={target.key}
              onChange={(e) => {
                clearTimeout(turning.current);
                follow([]);
                select(e.target.value);
                say('');
              }}
            >
              <option value={map.project.key}>{worksite(s, lane).project.title}</option>
              <optgroup label="Neighbours">
                {residents(lane).map((n) => (
                  <option key={n.id} value={'person' + n.id}>
                    {n.name} · {spots[districtOf(s, n.id)]}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Homes">
                {map.houses.map((h) => (
                  <option key={h.key} value={h.key}>
                    {targetLabel(h)}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Street details">
                {map.objects
                  .filter((o) =>
                    ['mark', 'palm', 'lamp', 'bench', 'planter', 'shelf'].includes(o.type)
                  )
                  .map((o) => (
                    <option key={o.key} value={o.key}>
                      {targetLabel(o)} · {o.x}, {o.y}
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Shops">
                {map.groups.map((g) => (
                  <option key={g.counter.key} value={g.counter.key}>
                    {targetLabel(g.counter)} · {available(s, g.counter.id) ? 'Open' : 'Closed'}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
          <h3>{targetLabel(target)}</h3>
          {(!here || moving) && (
            <button className="ts-go" onClick={() => (moving ? stop() : walk(target))}>
              {moving ? 'Stop here' : 'Walk there'}
            </button>
          )}
          {here && !moving ? (
            <Nearby
              key={target.key}
              {...{ s, target, walker, update, go, map, art, look }}
              find={(k) => walk(map.byKey[k])}
            />
          ) : (
            <>
              {target.type === 'person' && (
                <p>
                  {spots[districtOf(s, target.id)]} · {neighbours[target.id].job}
                </p>
              )}
              {target.type === 'house' && <p>Visit when the host is in the courtyard.</p>}
              {target.type === 'shop' && (
                <p>Open {counters[target.id].hours.map((i) => times[i]).join(' and ')}.</p>
              )}
              <p>The gold marker points to your stop. You have the white marker.</p>
            </>
          )}
          <div className="ts-row">
            {recipientHere && (
              <button onClick={() => walk(map.byKey['person' + recipient(s, subscriber)])}>
                Tracked request
              </button>
            )}
            <button onClick={() => walk(map.project)}>Lane project</button>
            <button onClick={() => go('Post')}>Open post</button>
          </div>
        </div>
      </div>
    </>
  );
}
