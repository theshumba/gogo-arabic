import { useEffect, useState, useRef } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { useSettings } from '../shell/settings.js';
import { SPECIES } from './species.js';
import {
  loadField,
  storageKey,
  conditions,
  sites,
  poles,
  baits,
  friends,
  track,
  encounter,
  sweep,
  land,
  restore,
  activeFriend,
  careFor,
  insects,
  displayFish,
  excavate,
  fossils,
  gear,
} from './field.js';
import './reserve.css';
import Ranch from './Pasture.jsx';
const root = import.meta.env.BASE_URL + 'assets/';
const former = root + 'opening/';
const kenmi = root + 'kenmi/base/';
function Word({ id }) {
  const word = WORDS[id];
  return (
    <span className="fg-word">
      <bdi dir="rtl" lang="ar">
        {word.ar}
      </bdi>{' '}
      {word.tr} · {word.en}
    </span>
  );
}

function Sprite({ src, x, y, size = 16, u = 0, v = 0 }) {
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={size}
      viewBox={[u, v, size, size].join(' ')}
      overflow="hidden"
    >
      <image href={src} x="0" y="0" />
    </svg>
  );
}

function Water({ state: s, round, display = false, still = false }) {
  const { weather } = conditions(s);
  const tiles = Array.from({ length: 18 * 8 }, (_, i) => [i % 18, Math.floor(i / 18)]);
  const fish = display ? s.tank : [s.site, s.site + 7, s.turn % 12];
  return (
    <svg className="fg-water" viewBox="0 0 288 128" shapeRendering="crispEdges" aria-hidden="true">
      <defs>
        <linearGradient id="fg-deep" x2="0" y2="1">
          <stop stopColor="var(--fg-shallows)" stopOpacity=".6" />
          <stop offset=".72" stopColor="var(--fg-current)" stopOpacity=".7" />
          <stop offset="1" stopColor="var(--fg-depth)" stopOpacity=".8" />
        </linearGradient>
      </defs>
      {tiles.map(([x, y]) => (
        <Sprite
          key={x + '-' + y}
          src={former + 'pond9.png'}
          x={x * 16}
          y={y * 16}
          u={x === 0 ? 0 : x === 17 ? 32 : 16}
          v={y === 0 ? 0 : y === 7 ? 32 : 16}
        />
      ))}
      <rect x="6" y="16" width="276" height="106" fill="url(#fg-deep)" />
      {Array.from({ length: 60 }, (_, i) => (
        <rect
          key={i}
          x={8 + ((i * 19) % 259)}
          y={18 + ((i * 37) % 99)}
          width={(i % 8) + 2}
          height="1"
          fill="var(--fg-foam)"
          opacity={i % 3 === 0 ? 0.45 : 0.18}
        />
      ))}
      {[
        [7, 12],
        [22, 18],
        [258, 15],
        [238, 90],
        [29, 88],
        [251, 105],
        [65, 21],
      ].map(([x, y], i) => (
        <Sprite
          key={x}
          x={x}
          y={y}
          src={former + (i % 2 ? 'spring-lily.png' : 'spring-cattail.png')}
        />
      ))}
      {Array.from({ length: s.tended[s.site] }, (_, i) => (
        <Sprite key={i} x={62 + 14 * i} y={101} src={former + 'spring-cattail.png'} />
      ))}
      {fish.map((id, i) => (
        <g
          key={id + '-' + i}
          className={!still ? 'fg-fish' : ''}
          style={{ animationDuration: 4 + (id % 5) + 's', animationDelay: -i * 1.27 + 's' }}
        >
          <Sprite
            x={40 + ((i * 53 + id * 11) % 185)}
            y={30 + ((i * 23) % 62)}
            src={former + 'spring-fish.png'}
          />
        </g>
      ))}
      {weather === 'matar' && !display && (
        <g className={!still ? 'fg-drizzle' : ''}>
          {Array.from({ length: 53 }, (_, i) => (
            <path
              key={i}
              stroke="var(--fg-foam)"
              opacity=".7"
              d={'M' + (9 + ((i * 23) % 268)) + ' ' + ((i * 41) % 114) + 'l-1 4'}
            />
          ))}
        </g>
      )}
      {!display && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x="120"
              y={98 + 6 * i}
              width="48"
              height="6"
              fill="var(--p-gold)"
              stroke="var(--p-wood-soft)"
            />
          ))}
          {[120, 162].map((x) => (
            <rect
              key={x}
              x={x}
              y="94"
              width="6"
              height="14"
              fill="var(--surface-frame-soft)"
              stroke="var(--surface-frame)"
            />
          ))}
          <Sprite
            x={128}
            y={77}
            size={32}
            src={kenmi + 'animals/' + friends[s.friend].image + '.png'}
          />
        </>
      )}
      {round && (
        <>
          <ellipse
            cx={2.88 * round.centre}
            cy={54}
            rx={2.88 * round.tolerance}
            ry="17"
            fill="none"
            stroke="var(--accent-light)"
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <Sprite
            x={2.88 * round.centre - 8}
            y={46}
            src={
              !round.bug
                ? former + 'spring-fish.png'
                : round.id < 4
                  ? kenmi + 'animals/bee/bee-flying-animation.png'
                  : kenmi + 'animals/butterfly/butterfly.png'
            }
            v={round.bug && round.id >= 4 ? (round.id % 4) * 16 : 0}
          />
        </>
      )}
    </svg>
  );
}

function Outing({ state: s, save, sound }) {
  const [round, setRound] = useState(null),
    [mode, setMode] = useState('fish');
  const [last, setLast] = useState(''),
    [manual, setManual] = useState(false);
  const settings = useSettings();
  const competing = s.contest && s.contest.length < 3;
  const calm = manual || settings.reducedMotion;
  const [where, setWhere] = useState(0);
  const marker = useRef(null),
    current = useRef(0);
  useEffect(() => {
    if (!round || calm) return;
    let frame, start;
    function advance(now) {
      start ??= now;
      current.current = sweep(now - start, round);
      if (marker.current) marker.current.style.left = current.current + '%';
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [round, calm]);
  function act() {
    if (!round) {
      setWhere(0);
      current.current = 0;
      setLast('');
      setRound(encounter(s, mode === 'insects'));
      sound?.shot('page');
      return;
    }
    const [next, note] = land(s, round, calm ? where : current.current);
    save(next);
    setLast(note);
    setRound(null);
    sound?.shot(next.guide !== s.guide || next.bugs !== s.bugs ? 'word-added' : 'page');
  }
  const { weather, tide } = conditions(s);
  const editing = (k, v) => {
    setLast('');
    save({ ...s, [k]: Number(v), target: null, contest: k === 'site' ? null : s.contest });
  };
  return (
    <>
      <div className="fg-row">
        <strong>
          {sites[s.site]} · {tide} tide
        </strong>
        <Word id={weather} />
      </div>
      <div className="fg-view">
        <Water state={s} round={round} still={calm} />
        {round && (
          <div ref={marker} className="fg-net" style={{ left: calm ? where + '%' : '0%' }} />
        )}
      </div>
      <div className="fg-caption" role="status">
        {last ||
          (round
            ? calm
              ? 'Move the slider to the gold ring, then lift.'
              : 'Lift when your net crosses the gold ring.'
            : mode === 'insects'
              ? 'Catch a visitor, then let it go.'
              : s.target != null
                ? 'Looking for ' + SPECIES[s.target][0] + '.'
                : 'Cast a baited net. Every fish goes straight back.')}
      </div>
      {round && calm && (
        <label>
          Net position{' '}
          <input
            type="range"
            min="0"
            max="100"
            value={where}
            onChange={(e) => setWhere(Number(e.target.value))}
          />{' '}
          {where} / 100 · Aim for {round.centre}
        </label>
      )}
      <div className="fg-row">
        <button className="fg-gold" onClick={act}>
          {round ? 'Lift net' : mode === 'fish' ? 'Cast net' : 'Sweep reeds'}
        </button>
        {round ? (
          <button onClick={() => setRound(null)}>Stop</button>
        ) : (
          <>
            <button
              onClick={() => {
                setMode(mode === 'fish' ? 'insects' : 'fish');
                setLast('');
              }}
            >
              {mode === 'fish' ? 'Find insects' : 'Go fishing'}
            </button>
            <button
              onClick={() => {
                save({ ...s, turn: s.turn + 1 });
                setLast('Weather and tide moved on.');
              }}
            >
              Next tide
            </button>
            {!settings.reducedMotion && (
              <label>
                <input
                  type="checkbox"
                  checked={manual}
                  onChange={(e) => setManual(e.target.checked)}
                />{' '}
                Calm mode
              </label>
            )}
          </>
        )}
      </div>
      {!round && (
        <div className="fg-controls">
          {[
            ['site', 'Station', sites],
            ['pole', 'Rod', poles],
            ['bait', 'Bait', baits],
          ]
            .slice(0, mode === 'fish' ? 3 : 1)
            .map(([k, name, list]) => (
              <label key={k}>
                {name}
                <select
                  disabled={k === 'site' && !!competing}
                  value={s[k]}
                  onChange={(e) => editing(k, e.target.value)}
                >
                  {list.map((text, i) => (
                    <option key={text} value={i}>
                      {text}
                    </option>
                  ))}
                </select>
              </label>
            ))}
        </div>
      )}
      {mode === 'fish' && (
        <>
          <div className="fg-row">
            <strong>Three casts · Best here {s.records[s.site]} / 300</strong>
            {!round && (
              <button
                onClick={() => {
                  save({ ...s, contest: competing ? null : [], target: null });
                  setLast('');
                }}
              >
                {competing ? 'Leave contest' : 'Start contest'}
              </button>
            )}
          </div>
          {s.contest && (
            <p role="status">
              {competing
                ? 'Lift three times. Aim for the centre for 100 points each.'
                : 'Finished!'}{' '}
              {s.contest.join(' + ')}{' '}
              {s.contest.length === 3
                ? ' = ' + s.contest.reduce((sum, n) => sum + n, 0) + ' points'
                : ''}
            </p>
          )}
        </>
      )}
      <p className="fg-small">
        {mode === 'fish'
          ? 'Each rod and bait attracts a different group. Cork moves faster and ash moves slower. '
          : 'Visit at another tide to find a different insect. '}
        Rain and high tide widen the ring. Wind speeds up the net.
      </p>
    </>
  );
}

function Archive({ state: s, save, go }) {
  const [query, setQuery] = useState(''),
    [filter, setFilter] = useState('All');
  const results = SPECIES.map(([name, latin], id) => ({ name, latin, id })).filter(
    ({ name, latin, id }) =>
      (name + ' ' + latin).toLowerCase().includes(query.trim().toLowerCase()) &&
      (filter === 'All' ||
        (filter === 'Recorded' && s.guide[id]) ||
        (filter === 'Missing' && !s.guide[id]) ||
        (filter === 'Trophies' && s.guide[id]?.trophy))
  );
  return (
    <>
      <div className="fg-row">
        <strong>
          {Object.keys(s.guide).length} / {SPECIES.length} fish
        </strong>
        <Word id="samaka" />
      </div>
      <p>Follow a fish to set the station, rod and bait. Lift near the centre for a trophy.</p>
      <div className="fg-row">
        <input
          aria-label="Find species"
          type="search"
          placeholder="Search both names"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label="Show species"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {['All', 'Missing', 'Recorded', 'Trophies'].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </div>
      <div className="fg-list">
        {!results.length && <p>No matches. Try another name or filter.</p>}
        {results.map(({ name, latin, id }) => {
          const entry = s.guide[id],
            route = gear(id);
          return (
            <div className="fg-entry" key={id}>
              <div>
                <strong>{name}</strong> <i>{latin}</i>
                <small>
                  {sites[route.site]} · {poles[route.pole]} · {baits[route.bait]}
                </small>
                {entry && (
                  <small>
                    {entry.count} recorded · Best {entry.best} marks{' '}
                    {entry.trophy ? '· Trophy' : ''}
                  </small>
                )}
              </div>
              <div>
                {entry && (
                  <button onClick={() => save(displayFish(s, id))}>
                    {s.tank.includes(id) ? 'Hide' : 'Display'}
                  </button>
                )}{' '}
                <button
                  onClick={() => {
                    save(track(s, id));
                    go('Shore');
                  }}
                >
                  Follow
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <p className="fg-small">
        Names from the US FDA Seafood List. Marks, stations and bait preferences are invented game
        rules.
      </p>
    </>
  );
}

function Museum({ state: s, save }) {
  const [note, setNote] = useState('');
  const { reducedMotion } = useSettings();
  return (
    <>
      <div className="fg-row">
        <strong>Mirror aquarium · {s.tank.length} / 6</strong>
        <Word id="maa" />
      </div>
      <Water state={s} still={reducedMotion} display />
      <p>
        {s.tank.map((id) => SPECIES[id][0]).join(' · ') ||
          'Record a fish and its shadow will swim here.'}
      </p>
      <p className="fg-small">
        Choose Display in the fish list. The oldest shadow moves out when all six places are full.
      </p>
      <div className="fg-row">
        <strong>Insect studies · {s.bugs.length} / 8</strong>
      </div>
      <p>{s.bugs.map((id) => insects[id]).join(' · ') || 'Sweep the reeds on the shore.'}</p>
      <strong>Fossil drawer · {s.excavated.length} / 6</strong>
      <p>
        {s.excavated.map((id) => fossils[id]).join(' · ') || 'Brush a square to look for a fossil.'}
      </p>
      {s.excavated.length < 6 && (
        <div className="fg-dig">
          {Array.from({ length: 16 }, (_, i) => (
            <button
              aria-label={'Brush square ' + (i + 1)}
              key={i}
              disabled={s.dig.includes(i)}
              onClick={() => {
                const [next, info] = excavate(s, i);
                save(next);
                setNote(info);
              }}
            >
              {s.dig.includes(i) ? '·' : i + 1}
            </button>
          ))}
        </div>
      )}
      <p role="status">{note}</p>
    </>
  );
}

function Sanctuary({ state: s, save }) {
  const pet = friends[s.friend],
    status = s.care[s.friend];
  const ready = activeFriend(s);
  const [note, setNote] = useState('');
  const [answer, setAnswer] = useState(null);
  const prompt = conditions(s).weather;
  return (
    <>
      <div className="fg-row">
        <strong>Choose a companion</strong>
        <Word id="riaya" />
      </div>
      <div className="fg-friends">
        {friends.map((f, i) => (
          <button
            key={f.name}
            aria-pressed={i === s.friend}
            onClick={() => {
              save({ ...s, friend: i });
              setNote('');
            }}
          >
            <svg viewBox="0 0 32 32" width="64" height="64" aria-hidden="true">
              <Sprite src={kenmi + 'animals/' + f.image + '.png'} x={0} y={0} size={32} />
            </svg>
            {f.name}
          </button>
        ))}
      </div>
      <h3>
        {pet.role} · {pet.home}
      </h3>
      <p>
        Bond {status.bond} / 30 · {ready ? 'Ready to help' : 'Needs care'}. {pet.gift}
      </p>
      <div className="fg-row">
        {pet.care.map((label, i) => (
          <button key={label} disabled={!status.needs[i]} onClick={() => save(careFor(s, i))}>
            {label}
          </button>
        ))}
      </div>
      <p className="fg-small">
        Outings create needs. Time away does not. Meet one need to start a bond and keep every need
        below six for help.
      </p>
      <div className="fg-row">
        {['Hunger', 'Grooming', 'Bedding'].map((name, i) => (
          <label key={name}>
            {s.friend === 0 && i === 1 ? 'Water' : name}{' '}
            <meter min="0" max="6" value={status.needs[i]} />
          </label>
        ))}
      </div>
      <h3>
        {sites[s.site]} · {s.tended[s.site]} / 4 beds restored
      </h3>
      {s.tended[s.site] >= 4 ? (
        <p>These reeds are flourishing. Visit another shore.</p>
      ) : (
        <>
          <p>
            Read the weather report. Match{' '}
            <bdi className="fg-ar" dir="rtl" lang="ar">
              {WORDS[prompt].ar}
            </bdi>{' '}
            to restore the next reed bed and widen the ring.
          </p>
          <div className="fg-row">
            {['shams', 'sahab', 'matar', 'rih'].map((id) => (
              <button
                key={id}
                onClick={() => {
                  if (id === prompt) {
                    save({ ...restore(s), turn: s.turn + 1 });
                    setNote('New reeds planted. The tide has changed.');
                    setAnswer(null);
                  } else {
                    setAnswer(id);
                    setNote('Try another forecast.');
                  }
                }}
              >
                {WORDS[id].en}
              </button>
            ))}
            <button onClick={() => setAnswer(prompt)}>Help</button>
          </div>
          {answer && <Word id={answer} />}
        </>
      )}
      <p role="status">{note}</p>
    </>
  );
}

const screens = { Shore: Outing, Fish: Archive, Museum, Sanctuary, Paddock: Ranch };
export default function Reserve({ onClose, sound }) {
  const [state, setState] = useState(loadField);
  const [tab, setTab] = useState('Shore');
  const [lost, setLost] = useState(false);
  const container = useRef(null);
  const Current = screens[tab];
  function go(next) {
    setTab(next);
    container.current.scrollTop = 0;
    sound?.shot('page');
  }
  function save(next) {
    setState(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setLost(false);
    } catch {
      setLost(true);
    }
  }
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [onClose]);
  return (
    <section className="fg" role="dialog" aria-modal="true" aria-label="Field guide">
      <div className="fg-book" ref={container}>
        <header className="fg-row">
          <h2>Field guide</h2>
          <button onClick={onClose}>Back to game</button>
        </header>
        <nav>
          {Object.keys(screens).map((key) => (
            <button key={key} aria-pressed={key === tab} onClick={() => go(key)}>
              {key}
            </button>
          ))}
        </nav>
        {lost && <p role="alert">Storage unavailable. This visit cannot be saved.</p>}
        <Current state={state} save={save} go={go} sound={sound} />
      </div>
    </section>
  );
}
