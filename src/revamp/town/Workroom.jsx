import { useEffect, useMemo, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { readCharacter } from '../character/profile.js';
import { readLook } from '../shell/looks.js';
import { useSettings } from '../shell/settings.js';
import { playWord, quiet, stopWord } from '../shell/sound.js';
import { neighbours, wares, times, lanes, toDate, visit } from './town.js';
import { greeting, seasonalLine, planFor } from './conversation.js';
import { record, met, homeWords, bond } from './society.js';
import { direction, stride } from './lane.js';
import { Word } from './Journal.jsx';
import {
  roomFor,
  arrival,
  roomPath,
  roomFacing,
  roomDirection,
  beside,
  hitRoom,
} from './roomGrid.js';
import { drawWorkroom } from './workroomArt.js';
import { roomPrizes } from './fairArt.js';
import { trails, trace } from './festival.js';
import { portrait } from './portraits.js';
import { PackTea } from './Tea.jsx';
import { guestNote, roomGuide, studioAction, studioStory, friendsToInvite } from './resident.js';
import { challenge, runWork, nudge } from './handwork.js';
import './room.css';

const headings = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyS: 'down',
  KeyA: 'left',
  KeyD: 'right',
};
const fullStep = (1000 * 16) / 60;
function Term({ id }) {
  const [missing, note] = useState(false);
  useEffect(() => () => stopWord(), [id]);
  if (!id || !WORDS[id]) return null;
  return (
    <div className="ts-actions ts-item-word">
      <Word id={id} />
      {!quiet() &&
        (missing ? (
          <small>Text only</small>
        ) : (
          <button
            onClick={async () => {
              if (!(await playWord(id, WORDS[id].ar))) note(true);
            }}
          >
            Hear
          </button>
        ))}
    </div>
  );
}
function Table({ s, room, act, walk }) {
  const visitor = neighbours[room.caller];
  const [hint, show] = useState(false),
    [note, say] = useState('');
  const choices = friendsToInvite(s);
  const served = room.history.served === s.day,
    had = record(s, visitor.id).studio?.ate === s.day;
  const history = neighbours[room.history.shared];
  if (!met(s, s.id)) return <p>Speak to {room.host.name} before taking a seat.</p>;
  return (
    <>
      <label>
        Guest for tea
        <select
          value={visitor.id}
          disabled={served}
          onChange={(e) => {
            act({ kind: 'invite', guest: Number(e.target.value) });
            say('');
            show(false);
          }}
        >
          {choices.map((id) => (
            <option key={id} value={id}>
              {neighbours[id].name}
            </option>
          ))}
        </select>
      </label>
      {served ? (
        <>
          <p>Shared the table with {history?.name || visitor.name}.</p>
          <PackTea s={s} act={act} />
          <button onClick={() => walk('guest')}>Meet guest</button>
        </>
      ) : had ? (
        <p>{visitor.name} has already eaten today. Invite another guest.</p>
      ) : (
        <>
          <p>
            The host provides everything. Pass {visitor.name} the {WORDS[wares[visitor.like]].en}.
          </p>
          <div className="ts-sample">
            {homeWords(s, visitor.id).map((i) => (
              <button
                key={i}
                onClick={() => {
                  const word = wares[i];
                  if (i !== visitor.like) {
                    say(WORDS[word].tr + ' means ' + WORDS[word].en + '. Try another.');
                    return;
                  }
                  act({ kind: 'serve', word });
                  say('');
                }}
              >
                <Word id={wares[i]} reveal={hint} />
              </button>
            ))}
          </div>
          <div className="ts-actions">
            <button aria-pressed={hint} onClick={() => show(!hint)}>
              {hint ? 'Hide meanings' : 'Show meanings'}
            </button>
            <button onClick={() => walk('guest')}>Meet guest</button>
          </div>
          {note && <p role="status">{note}</p>}
        </>
      )}
    </>
  );
}
const helpAtWork = {
  Baker: 'Watch the next batch while I take care of this.',
  Gardener: 'Keep the beds watered for me while I get started.',
  Weaver: 'Can you finish this strip of border? I’ll see to the rest.',
  Courier: 'I have one last delivery to plan before we start.',
  Bookbinder: 'Help me put these pages back before we make room.',
  Potter: 'I’ll clear the bench. Finish this jar for me.',
  Beekeeper: 'The porter needs the same weight on either side.',
  Carpenter: 'Help me sort the short pieces. We can put the rest away.',
  'Tea seller': 'Mind the tea for a moment while I get things ready.',
  Dyer: 'Help me clean the pattern sheet so we can begin.',
};
function Bench({ room, act }) {
  const game = useMemo(() => challenge(room.host), [room.host]);
  const [actions, move] = useState([]),
    [hint, show] = useState(false);
  const state = runWork(game, actions),
    done = game.solved(state);
  const suggestion = hint ? nudge(game, actions) : null;
  const undo = () => move(actions.slice(0, -1));
  const values = game.read(state),
    names = ['Courier', 'Dyer'].includes(game.job);
  return (
    <>
      {!actions.length && <p>“{helpAtWork[game.job]}”</p>}
      <p>{game.instruction}</p>
      <div role="status" className={'ts-meter' + (names ? ' ts-meter-grid' : '')}>
        {values.map((v, i) => (
          <span key={i} data-ink={v === 'Ink' || v === 'You'}>
            {v}
          </span>
        ))}
      </div>
      {done ? (
        <>
          <strong>Finished. Where should the work go?</strong>
          <button onClick={() => act({ kind: 'make', moves: actions, choice: 0 })}>
            Keep on display
          </button>
          <small>Collect a gift at the letter box tomorrow.</small>
          <button onClick={() => act({ kind: 'make', moves: actions, choice: 1 })}>
            Share with {neighbours[room.caller].name}
          </button>
          <small>Build a friendship with the guest.</small>
        </>
      ) : (
        <>
          <div className="ts-sample">
            {game.buttons.map(({ label, i }) => (
              <button
                key={i}
                disabled={actions.length >= 32 || game.change(state, i) === null}
                aria-pressed={suggestion === i}
                onClick={() => move([...actions, i])}
              >
                {label}
              </button>
            ))}
          </div>
          {hint && (
            <small>
              {suggestion === -1
                ? 'Undo a move and try another way.'
                : 'Try “' + game.buttons[suggestion].label + '”.'}
            </small>
          )}
          <div className="ts-actions">
            <button aria-pressed={hint} onClick={() => show(!hint)}>
              {hint ? 'Hide hint' : 'Show hint'}
            </button>
            <button disabled={!actions.length} onClick={undo}>
              Undo move
            </button>
            <button disabled={!actions.length} onClick={() => move([])}>
              Restart
            </button>
          </div>
        </>
      )}
    </>
  );
}
const extra = {
  seat: 'There is room for a visitor at either end.',
  lamp: 'The reading light stays on for the last customer.',
  plant: 'Three new leaves have opened towards the window.',
  window: 'A place to watch the street.',
  post: 'The post comes in the morning.',
  book: 'You can look back through the letters here.',
  shelf: 'This place is reserved for work you finish together.',
  stock: 'The smallest bits and pieces go into the drawers at the bottom.',
};
function AtSpot({ s, room, spot, walk, go, update, act }) {
  const { host, caller } = room;
  const id = host.id,
    guest = neighbours[caller],
    task = portrait(host),
    history = studioStory(s);
  const tag = spot.key;
  const visiting = tag === 'guest' ? greeting(s, caller) : null;
  const story = tag === 'guest' ? guestNote(s, caller) : null;
  const isClue = task.target === tag;
  const talked = met(s, id);
  const keep = history.choice === 0;
  const after = history.solved
    ? keep
      ? 'Kept on display.'
      : 'Shared with ' + (neighbours[history.saved.for]?.name || 'a guest') + '.'
    : '';
  return (
    <>
      {isClue && talked && (
        <div className="ts-quote">
          <p>{task.clue}</p>
          {!history.seen && <button onClick={() => act({ kind: 'find' })}>Keep this clue</button>}
        </div>
      )}
      {tag === 'host' ? (
        <>
          <small>
            {host.job} · {bond(s, id)} · {record(s, id).points}/20
          </small>
          <p>“{greeting(s, id)}”</p>
          {record(s, id).talk !== s.day && (
            <button onClick={() => act({ kind: 'talk' })}>Say hello</button>
          )}
          {talked && !history.seen && (
            <p>Have a look at the {room.byKey[task.target].title.toLowerCase()}.</p>
          )}
          {history.solved && <small>{after}</small>}
        </>
      ) : tag === 'guest' ? (
        <>
          <p>“{visiting}”</p>
          <p>{story && story !== visiting ? story : planFor(s, caller, s.period)}</p>
          {record(s, caller).talk !== s.day && (
            <button onClick={() => act({ kind: 'guest' })}>Introduce yourself</button>
          )}
          <button
            onClick={() => {
              update({ ...s, id: caller });
              go('Visit');
            }}
          >
            Visit {guest.name}
          </button>
        </>
      ) : tag === 'bench' ? (
        !history.seen ? (
          <p>There’s a clue to find before you begin.</p>
        ) : history.solved ? (
          <>
            <p>{after}</p>
            <p>
              {history.reply
                ? 'Your reply is at the letter box.'
                : 'A reply will arrive in the morning.'}
            </p>
          </>
        ) : (
          <Bench room={room} act={act} />
        )
      ) : tag === 'table' ? (
        <Table {...{ s, room, walk, act }} />
      ) : tag === 'post' && history.reply ? (
        <>
          <p>“{task.letter}”</p>
          {!history.read ? (
            <button onClick={() => act({ kind: 'read' })}>
              {keep ? 'Collect ' + WORDS[wares[host.like]].en + ' and keep reply' : 'Keep reply'}
            </button>
          ) : (
            <small>Filed on {toDate(history.saved.read)}.</small>
          )}
        </>
      ) : tag === 'shelf' && history.solved ? (
        <>
          <p>
            {task.errand} · {history.saved.moves} moves
          </p>
          <p>{after}</p>
        </>
      ) : tag === 'exit' ? (
        <button onClick={() => go('Visit')}>Back outside</button>
      ) : (
        !isClue && (
          <p>
            {tag === 'craft'
              ? host.line
              : tag === 'window'
                ? '“' + seasonalLine(s, id) + '”'
                : extra[tag]}
          </p>
        )
      )}
      {['seat', 'host', 'guest'].includes(tag) && (
        <button
          onClick={() => {
            update(visit({ ...s, id: tag === 'guest' ? caller : id }));
            go('Conversation');
          }}
        >
          Sit and talk
        </button>
      )}
      {tag === 'book' && <button onClick={() => go('Post')}>Open post</button>}
      {tag === 'window' && <button onClick={() => go('Calendar')}>Festival calendar</button>}
      {tag === 'seat' && (
        <button onClick={() => update({ ...s, period: (s.period + 1) % 3 })}>
          Rest until {times[(s.period + 1) % 3].toLowerCase()}
        </button>
      )}
      {tag === 'craft' && <button onClick={() => walk('bench')}>Visit the bench</button>}
    </>
  );
}
function World({ s, room, walker, route, choose, speed, still, target }) {
  const canvas = useRef();
  const [atlas, set] = useState(null);
  const [missing, warn] = useState(false);
  const [look] = useState(() => {
    const player = readCharacter();
    return { row: readLook().row, fit: player.enabled ? player.fit : null };
  });
  useEffect(() => {
    const image = new Image();
    let live = true;
    image.src = import.meta.env.BASE_URL + 'assets/opening/people.png';
    image
      .decode()
      .then(() => {
        if (live) set(image);
      })
      .catch(() => {
        if (live) warn(true);
      });
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    if (!atlas || !canvas.current) return;
    const g = canvas.current.getContext('2d');
    let frame = 0,
      idle;
    const draw = (now) => {
      const progress = still ? 1 : Math.max(0, Math.min(1, (now - walker.start) / speed));
      drawWorkroom(g, atlas, s, {
        room,
        ...look,
        ...walker,
        progress,
        frame: still ? 0 : Math.floor(now / 120),
        selected: target,
        route,
      });
      roomPrizes(g, s);
      if (progress < 1) frame = requestAnimationFrame(draw);
      else if (!still)
        idle = setTimeout(() => {
          frame = requestAnimationFrame(draw);
        }, 115);
    };
    draw(performance.now());
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
    };
  }, [s, room, walker, route, speed, still, target, atlas, look]);
  if (missing) return <p>Use the room list below to visit any spot.</p>;
  return (
    <canvas
      width={320}
      height={192}
      ref={canvas}
      aria-label={room.host.name + '’s workroom. Tap a person, a piece of furniture or the floor.'}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        choose(
          hitRoom(
            room,
            (20 * (e.clientX - r.left)) / r.width,
            (12 * (e.clientY - r.top)) / r.height
          )
        );
      }}
    />
  );
}
export default function Workroom({ s, update, go, secret = false }) {
  const room = useMemo(() => roomFor(s), [s]);
  const trail = trails(s).find((route) => route.host === s.id);
  const [hunt, setHunt] = useState(secret);
  const seeking = hunt && trail && !trail.done;
  const guide = seeking ? trail.steps[trail.step][0] : roomGuide(s);
  const [target, select] = useState(guide),
    [route, setRoute] = useState([]);
  const [walker, setWalker] = useState({ pos: arrival, from: arrival, dir: 'up', start: 0 });
  const [note, say] = useState('');
  const [quick, setQuick] = useState(false);
  const still = useSettings().reducedMotion;
  const speed = still ? 0 : quick ? fullStep / 2 : fullStep;
  const moving = route.length > 0;
  const here = !moving && beside(room, target, walker.pos);
  const spot = room.byKey[target];
  const host = room.host;
  const history = studioStory(s);
  const task = portrait(host);
  function stand(key, pos, dir) {
    return { pos, from: pos, dir: key ? roomDirection(room, pos, key) : dir, start: 0 };
  }
  function walk(destination) {
    const key = typeof destination === 'string' ? destination : '';
    const cells = roomPath(room, walker.pos, destination);
    if (!cells) {
      say('That spot is full. Try the next tile.');
      return;
    }
    say('');
    select(key);
    if (still || cells.length === 0) {
      const pos = cells.at(-1) ?? walker.pos;
      setRoute([]);
      setWalker(stand(key, pos, direction(pos - (cells.at(-2) ?? walker.pos)) || walker.dir));
    } else setRoute(cells);
  }
  function manual(dir) {
    const next = walker.pos + stride[dir];
    if (room.open.has(next)) {
      walk(next);
      return;
    }
    const near = roomFacing(room, walker.pos, dir);
    if (near) walk(near);
    else {
      setRoute([]);
      setWalker(stand('', walker.pos, dir));
      say('Try another way.');
    }
  }
  function perform(action) {
    const next = studioAction(s, walker.pos, action);
    if (next !== s) {
      update(next);
      say(
        {
          talk: 'You stopped for a chat.',
          guest: 'Introductions made.',
          find: 'Clue found. Ready for the workbench.',
          make: 'A reply will arrive tomorrow.',
          read: 'Reply saved.',
          invite: 'Your guest is here.',
          serve: 'The table is set. Both friends will remember.',
          pack: 'Packed. Both friendships grew by one point.',
        }[action.kind]
      );
    }
  }
  useEffect(() => {
    if (!route.length) return;
    const pos = route[0];
    const timeout = setTimeout(
      () => {
        setWalker((old) => ({
          pos,
          from: old.pos,
          start: performance.now(),
          dir: direction(pos - old.pos),
        }));
        setRoute(route.slice(1));
      },
      Math.max(0, walker.start + speed - performance.now())
    );
    return () => clearTimeout(timeout);
  }, [route, speed, walker.start]);
  useEffect(() => {
    if (moving || !here || !target) return;
    const dir = roomDirection(room, walker.pos, target);
    if (dir === walker.dir) return;
    const turn = setTimeout(
      () => setWalker((old) => ({ ...old, dir })),
      Math.max(0, walker.start + speed - performance.now())
    );
    return () => clearTimeout(turn);
  }, [moving, here, target, walker, room, speed]);
  useEffect(() => {
    const handle = (e) => {
      if (
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        ['SELECT', 'INPUT', 'TEXTAREA'].includes(e.target.tagName)
      )
        return;
      const dir = headings[e.code];
      if (!dir && e.code !== 'KeyZ') return;
      e.preventDefault();
      e.stopPropagation();
      if (dir) {
        if (!e.repeat || performance.now() - walker.start >= speed * 0.9) manual(dir);
      } else if (!e.repeat) walk(roomFacing(room, walker.pos, walker.dir) || guide);
    };
    window.addEventListener('keydown', handle, true);
    return () => window.removeEventListener('keydown', handle, true);
  });
  return (
    <section className="ts-room">
      <header className="ts-row">
        <div>
          <h3>
            {host.name} · {host.job}
          </h3>
          <small>
            {lanes[host.lane]} Lane · {toDate(s.day)} · {times[s.period]}
          </small>
        </div>
        <button onClick={() => go('Visit')}>Leave room</button>
      </header>
      <div className="ts-floor">
        <div>
          <World {...{ s, room, walker, route, target, still, speed }} choose={walk} />
          <div className="ts-room-route">
            <select
              aria-label="Room destination"
              value={target}
              onChange={(e) => walk(e.target.value)}
            >
              <option disabled value="">
                Explore room
              </option>
              {room.nodes.map((n) => (
                <option key={n.key} value={n.key}>
                  {n.title}
                </option>
              ))}
            </select>
            {!still && (
              <button aria-pressed={quick} onClick={() => setQuick(!quick)}>
                {quick ? 'Slow walk' : 'Quick walk'}
              </button>
            )}
          </div>
          <small className="ts-room-hint">
            Tap a spot to walk there. Arrow keys to move, Z to inspect.
          </small>
          {trail && (
            <div className="ts-actions ts-extra">
              <button
                onClick={() => {
                  setHunt(!hunt);
                  select(!hunt && !trail.done ? trail.steps[trail.step][0] : roomGuide(s));
                  setRoute([]);
                  say('');
                }}
              >
                {hunt ? 'Back to work' : trail.title}
              </button>
              <button onClick={() => go('Calendar')}>Street calendar</button>
            </div>
          )}
        </div>
        <aside className="ts-room-panel">
          {hunt && trail ? (
            <div className="ts-quote">
              <strong>
                {trail.title} · {trail.step}/3
              </strong>
              <p>{trail.done ? trail.finish : trail.steps[trail.step][1]}</p>
              {!trail.done && here && target === guide && (
                <button
                  onClick={() => {
                    const after = trace(s, trail.season, walker.pos);
                    if (after !== s) {
                      update(after);
                      say(
                        trail.step === 2
                          ? 'A pennant for your workrooms.'
                          : 'The next clue is ready.'
                      );
                    }
                  }}
                >
                  Follow clue
                </button>
              )}
            </div>
          ) : (
            <div>
              <small>
                {history.read
                  ? 'Reply kept'
                  : history.solved
                    ? 'Finished work'
                    : 'Personal request'}
              </small>
              <h3>{task.errand}</h3>
            </div>
          )}
          {moving ? (
            <button
              onClick={() => {
                setRoute([]);
                say('Stopped.');
              }}
            >
              Stop walking
            </button>
          ) : (
            (!here || target !== guide) &&
            (!hunt || !trail?.done) && (
              <button className="ts-go" onClick={() => walk(guide)}>
                Walk to {room.byKey[guide].title}
              </button>
            )
          )}
          {note && <small role="status">{note}</small>}
          {here ? (
            <div className="ts-room-body">
              <strong>{spot.title}</strong>
              <Term key={'term-' + spot.key} id={spot.word} />
              {!hunt && (
                <AtSpot key={spot.key} {...{ s, room, spot, walk, go, update }} act={perform} />
              )}
            </div>
          ) : (
            !moving && <small>Walk to the gold marker. The white marker follows you.</small>
          )}
        </aside>
      </div>
    </section>
  );
}
