import { useHousehold } from '../household/useHousehold.js';
import { useState, useRef, useEffect } from 'react';
import { PLAYER_LOOKS, lookById, readLook } from '../shell/looks.js';
import { doorstep, drawWalker, directions, neighbour, pathTo, walkFrame, visit } from './walk.js';
import { WORDS } from '../../data/opening/learning.js';
import { playWord, quiet, stopWord } from '../shell/sound.js';
import { paintBoard, loadArt } from './paint.js';
import {
  season,
  weather,
  step,
  growth,
  ready,
  labels,
  yieldOf,
  price,
} from './farm.js';
import {
  fields,
  spaces,
  sites,
  crops,
  recipes,
  furniture,
  patterns,
  finishes,
  shapes,
  facilities,
  seasons,
  seedBank,
  arabic,
} from './catalog.js';
import './garden.css';

const help = {
  'Compost bin': 'Makes compost every day. Add it to beds for a better harvest.',
  Greenhouse: 'Covers this column. Growth doubles and pests stay out.',
  Irrigation: 'Waters this row every day.',
  Hive: 'Produces honey when flowers or crops are nearby.',
  Orchard: 'Produces dates every day.',
  'Garden flowers': 'Feed bees and brighten the garden.',
  Hen: 'Feed wheat for eggs.',
  Sheep: 'Feed wheat for wool.',
  Cow: 'Feed wheat for milk.',
};
const filter = (list, q) =>
  list.filter((name) => name.toLowerCase().includes(q.trim().toLowerCase()));
function Arabic({ name }) {
  const [missing, mark] = useState(null);
  const id = arabic[name],
    w = WORDS[id];
  if (!w) return null;
  return (
    <div className="hs-ar">
      <b lang="ar" dir="rtl">
        {w.ar}
      </b>
      <span>{w.tr}</span>
      {!quiet() &&
        (missing === id ? (
          <small>Text only</small>
        ) : (
          <button
            onClick={async () => {
              if (!(await playWord(id, w.ar))) mark(id);
            }}
          >
            Hear
          </button>
        ))}
    </div>
  );
}
function Pick({ label, options, selected, onChange }) {
  return (
    <label>
      {label}
      <select value={selected} onChange={(e) => onChange(+e.target.value)}>
        {options.map((s, i) => (
          <option key={s} value={i}>
            {s}
          </option>
        ))}
      </select>
    </label>
  );
}

function Board({ farm, place, index, setIndex, photo, canvas, walking, destination, row, arrive }) {
  const onArrive = useRef(arrive);
  onArrive.current = arrive;
  const facing = useRef('down');
  const [assets, setAssets] = useState(null);
  const [cols, rows, w, h] = spaces[place];
  useEffect(() => {
    let mounted = true;
    loadArt().then((a) => {
      if (mounted) setAssets(a);
    });
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    const scene = canvas.current;
    if (!scene || !assets) return;
    paintBoard(scene, farm, place, destination ?? index, assets, photo);
    if (!walking) return;
    if (destination == null) {
      drawWalker(scene, assets, row, { ...doorstep(place, index), dir: facing.current });
      return;
    }
    const legs = pathTo(place, index, destination);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const background = document.createElement('canvas');
    background.width = scene.width;
    background.height = scene.height;
    background.getContext('2d').drawImage(scene, 0, 0);
    const g = scene.getContext('2d');
    const start = performance.now();
    let frame;
    function advance(time) {
      const pose = walkFrame(legs, reduced ? Infinity : Math.max(0, time - start));
      if (!pose) {
        facing.current = legs.at(-1)?.dir || 'down';
        onArrive.current(destination);
        return;
      }
      g.drawImage(background, 0, 0);
      drawWalker(scene, assets, row, pose);
      frame = requestAnimationFrame(advance);
    }
    advance(start);
    return () => cancelAnimationFrame(frame);
  }, [farm, place, index, assets, photo, canvas, walking, row, destination]);
  return (
    <div className="hs-scene">
      <canvas
        ref={canvas}
        width={w * cols}
        height={h * rows + (place === 'Home' ? 35 : 0)}
        aria-hidden="true"
      />
      {!photo && (
        <div
          className="hs-map"
          style={{
            gridTemplateColumns: 'repeat(' + cols + ',1fr)',
            top: place === 'Home' ? '15.42%' : 0,
          }}
        >
          {Array.from({ length: cols * rows }, (_, i) => {
            const c = farm[place][i];
            return (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                aria-label={'Plot ' + (i + 1) + ' · ' + labels(c)}
                title={labels(c)}
                onKeyDown={(e) => {
                  if (walking) return;
                  const dx = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[
                    e.key
                  ];
                  if (!dx) return;
                  e.preventDefault();
                  const to = Math.min(cols * rows - 1, Math.max(0, i + dx));
                  e.currentTarget.parentElement.children[to].focus();
                  setIndex(to);
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
function WalkPanel({
  readIndex,
  farm,
  place,
  index,
  look,
  go,
  interact,
  destination,
  action,
  act,
  dresser,
}) {
  const busy = destination != null;
  const name = labels(farm[place][index]);
  return (
    <>
      <h3>{name}</h3>
      <Arabic name={name} />
      {(action.note || help[name]) && <p>{action.note || help[name]}</p>}
      <div className="hs-step">
        {['up', 'left', 'down', 'right'].map((dir, i) => {
          const to = neighbour(place, index, dir);
          return (
            <button
              key={dir}
              disabled={busy || to === index}
              aria-label={'Walk ' + dir}
              onClick={() => go(to)}
            >
              {['↑', '←', '↓', '→'][i]}
            </button>
          );
        })}
      </div>
      <button className="hs-primary hs-action" disabled={busy} onClick={interact}>
        {busy
          ? 'Walking to plot ' + (destination + 1)
          : action.read && readIndex != null
            ? 'Next garden word'
            : action.label}
      </button>
      {action.read && readIndex != null && (
        <div className="hs-row">
          <strong>{Object.keys(arabic)[readIndex]}</strong>
          <Arabic name={Object.keys(arabic)[readIndex]} />
        </div>
      )}
      <p>
        Tap a plot to walk there. Tap again to interact. Use arrows or WASD to walk and E to
        interact.
      </p>
      <details ref={dresser}>
        <summary>Outfit · {look.label}</summary>
        <div className="hs-looks">
          {PLAYER_LOOKS.map((l) => (
            <button
              key={l.id}
              disabled={busy}
              aria-pressed={look.id === l.id}
              onClick={() => act({ type: 'outfit', name: l.id })}
            >
              {l.label}
            </button>
          ))}
        </div>
      </details>
    </>
  );
}

function Catalogue({ place, put }) {
  const [query, search] = useState(''),
    [shape, S] = useState(0),
    [pattern, P] = useState(0),
    [finish, F] = useState(9);
  const garden = place === 'Garden';
  if (place === 'Home') {
    const item = furniture[shape * 200 + pattern * 20 + finish];
    return (
      <>
        <h3>Furnish this space</h3>
        <input
          type="search"
          aria-label="Find furniture"
          placeholder="Search pieces, finishes, patterns"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        {query && (
          <div className="hs-choices">
            {furniture
              .filter((it) =>
                query
                  .toLowerCase()
                  .trim()
                  .split(/\s+/)
                  .every((word) => it.name.toLowerCase().includes(word))
              )
              .slice(0, 32)
              .map((it) => (
                <button
                  key={it.name}
                  onClick={() => {
                    S(it.s);
                    P(it.p);
                    F(it.f);
                    search('');
                  }}
                >
                  {it.name}
                </button>
              ))}
          </div>
        )}
        <Pick label="Piece" options={shapes} selected={shape} onChange={S} />
        <Pick label="Inlay" options={patterns} selected={pattern} onChange={P} />
        <Pick label="Finish" options={finishes} selected={finish} onChange={F} />
        <button className="hs-primary" onClick={() => put(item.name)}>
          Place {item.shape.toLowerCase()}
        </button>
      </>
    );
  }
  const choices = garden
    ? [...facilities, ...crops.map((c) => c.name)]
    : Object.keys(sites).filter((k) => !['Cow', 'Hen', 'Sheep'].includes(k));
  return (
    <>
      <h3>{garden ? 'Plant or build' : 'Build here'}</h3>
      <input
        type="search"
        aria-label="Search catalogue"
        placeholder={garden ? 'Search crops and buildings' : 'Find a building'}
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      <div className="hs-choices" key={query}>
        {filter(choices, query).map((name) => (
          <button key={name} onClick={() => put(name)}>
            {name}
            {seedBank[name] && (
              <small>
                {seedBank[name].days} days · {seasons[seedBank[name].season]}
              </small>
            )}
          </button>
        ))}
        {!filter(choices, query).length && <p>Try another name.</p>}
      </div>
    </>
  );
}
function Details({ place, index, move, startMove, farm, act }) {
  const c = farm[place][index],
    seed = seedBank[c?.crop];
  if (move != null)
    return (
      <>
        <h3>Moving {labels(farm[place][move])}</h3>
        <p>Pick an empty plot on the map.</p>
        <button onClick={() => startMove(null)}>Cancel</button>
      </>
    );
  if (!c) return <Catalogue place={place} put={(name) => act({ type: 'put', name })} />;
  return (
    <>
      <h3>{labels(c)}</h3>
      <Arabic name={labels(c)} />
      {seed && (
        <>
          <p>
            {seed.orchard ? 'Orchard tree' : 'Crop'} · {seasons[seed.season]} bonus
          </p>
          <progress value={Math.min(c.age, seed.days)} max={seed.days} />
          <p>
            {ready(c) ? 'Ready to pick' : seed.days - c.age + ' growth left'} · Soil {c.soil}/3 ·{' '}
            {growth(farm, index).watered ? 'Watered' : 'Dry'}{' '}
            {growth(farm, index).protectedBed ? '· Under glass' : ''}
          </p>
          <button className="hs-primary" onClick={() => act({ type: 'care' })}>
            {ready(c)
              ? 'Harvest ' + yieldOf(c, farm.day)
              : c.pest
                ? 'Remove pests and water'
                : 'Water plot'}
          </button>
          {!ready(c) && (
            <button
              disabled={!farm.compost || c.soil >= 3}
              onClick={() => act({ type: 'compost' })}
            >
              Add compost · {farm.compost} left
            </button>
          )}
        </>
      )}
      {place === 'Garden' && c.item && (
        <>
          <p>{help[c.item]}</p>
          {c.output > 0 ? (
            <button className="hs-primary" onClick={() => act({ type: 'care' })}>
              Collect × {c.output}
            </button>
          ) : ['Hen', 'Cow', 'Sheep'].includes(c.item) ? (
            <button disabled={c.fed} onClick={() => act({ type: 'care' })}>
              {c.fed ? 'Fed today' : 'Feed 1 wheat'}
            </button>
          ) : null}
        </>
      )}
      <div className="hs-row">
        <button onClick={() => startMove(index)}>Move</button>
        <button onClick={() => act({ type: 'clear' })}>{c.crop ? 'Uproot' : 'Remove'}</button>
      </div>
    </>
  );
}

function Styles({ farm, place, act }) {
  const style = (name) => (value) => act({ type: 'style', name, value });
  if (place === 'Garden') return null;
  return (
    <details>
      <summary>{place === 'Home' ? 'Walls and floors' : 'Outside surfaces'}</summary>
      {place === 'Home' ? (
        <>
          <Pick
            label="Wall colour"
            options={finishes}
            selected={farm.wallpaper}
            onChange={style('wallpaper')}
          />
          <Pick
            label="Wallpaper"
            options={patterns}
            selected={farm.wall}
            onChange={style('wall')}
          />
          <Pick label="Floor" options={finishes} selected={farm.floor} onChange={style('floor')} />
          <Pick
            label="Edge"
            options={['Plain', 'Inlaid']}
            selected={farm.ground}
            onChange={style('ground')}
          />
        </>
      ) : (
        <Pick
          label="Ground"
          options={['Sand', 'Grass', 'Paving', 'Blue tile']}
          selected={farm.exterior}
          onChange={style('exterior')}
        />
      )}
    </details>
  );
}
function Kitchen({ farm, act }) {
  const [query, search] = useState(''),
    [only, toggle] = useState(true);
  const matches = recipes.filter(
    (r) => (!only || farm.crops[r.ingredient]) && r.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <h3>
        Cookbook · {Object.keys(farm.found).length} / {recipes.length}
      </h3>
      <div className="hs-row">
        <input
          type="search"
          aria-label="Find recipe"
          placeholder="Find a dish"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <button aria-pressed={only} onClick={() => toggle(!only)}>
          {only ? 'Show all' : 'In stock only'}
        </button>
      </div>
      {!matches.length && <p>Grow an ingredient or clear the search.</p>}
      <div className="hs-stock">
        {matches.map((r) => (
          <div key={r.name}>
            <strong>{r.name}</strong>
            <p>
              1 × {r.ingredient} · {r.staple} ({r.fee} coins)
            </p>
            <button
              disabled={!farm.crops[r.ingredient] || farm.coins < r.fee}
              onClick={() => act({ type: 'cook', recipe: r })}
            >
              Make · {farm.crops[r.ingredient] || 0} in stock
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
function Market({ farm, act, onActivity }) {
  const [hint, setHint] = useState(false);
  const ids = Object.keys(arabic),
    target = ids[farm.orders % ids.length];
  return (
    <>
      <h3>Order {farm.orders + 1} · 12 coins</h3>
      <div className="hs-row">
        <Arabic name={target} />
        <button onClick={() => setHint(!hint)}>{hint ? 'Hide' : 'Help'}</button>
      </div>
      {hint && (
        <p>
          {target}.{' '}
          {target === 'Honey'
            ? 'Keep a hive near flowers.'
            : target === 'Date'
              ? 'Collect dates from the orchard.'
              : 'Plant it in the garden.'}
        </p>
      )}
      {onActivity&&<button onClick={()=>onActivity('town')}>Visit Town square</button>}
      <p>Choose what to deliver. You can sell other goods at today’s prices.</p>
      <div className="hs-stock">
        {Object.entries({ ...farm.dishes, ...farm.crops }).map(([name, count]) => {
          const recipe = recipes.find((r) => r.name === name);
          return (
            <div key={name}>
              <strong>
                {name} × {count}
              </strong>
              <div className="hs-row">
                <button onClick={() => act({ type: 'sell', name, recipe })}>
                  Sell · {recipe ? recipe.value + 3 : price(farm, name)}
                </button>
                {arabic[name] && (
                  <button
                    onClick={() => {
                      setHint(false);
                      act({ type: 'order', name });
                    }}
                  >
                    Deliver
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default function Garden({ onClose, sound, entry, onActivity }) {
  const household=useHousehold(), farm=household.book.farm;
  const [place, setPlace] = useState(entry==='home'?'Home':entry==='kitchen'?'Kitchen':'Garden'),
    [index, select] = useState(()=>entry==='home'?6:1),
    [move, startMove] = useState(null),
    [photo, toggle] = useState(false);
  const [notice, notify] = useState(
    farm.day === 1 && farm.Garden[1]?.crop === 'Carrot'
      ? 'Pick the carrots, then plant an empty bed.'
      : 'Pick a green mark to collect or an empty bed to plant.'
  );
  const [backup, undo] = useState(null),
    canvas = useRef(null);
  const board = fields.includes(place);
  const [walking, setWalking] = useState(false);
  const [destination, travel] = useState(null);
  const dresser = useRef(null);
  const positions = useRef({});
  const [readIndex, read] = useState(null);
  const [mainLook] = useState(() => {
    try {
      return readLook();
    } catch {
      return PLAYER_LOOKS[0];
    }
  });
  const look = farm.outfit ? lookById(farm.outfit) : mainLook;
  const action = walking && board ? visit(farm, place, index) : null;
  function switchMode() {
    travel(null);
    startMove(null);
    read(null);
    setWalking(!walking);
    notify(walking ? 'Choose a plot to edit.' : 'Visit a plot and use its action.');
  }
  function go(i) {
    if (destination !== null) return;
    if (i === index) interact();
    else travel(i);
  }
  function arrive(i) {
    read(null);
    select(i);
    travel(null);
    notify('Plot ' + (i + 1) + ' · ' + labels(farm[place][i]));
  }
  function interact() {
    if (!action || destination !== null) return;
    if (action.read) {
      const names = Object.keys(arabic);
      const wordIndex =
        readIndex == null ? (farm.day - 1) % names.length : (readIndex + 1) % names.length;
      read(wordIndex);
      notify('Garden notebook · ' + (wordIndex + 1) + ' / ' + names.length);
    } else if (action.action) act(action.action);
    else if (action.tab) change(action.tab);
    else if (action.dress) {
      dresser.current.open = true;
      dresser.current.querySelector('button')?.focus();
    } else switchMode();
  }
  useEffect(() => {
    if (!walking || !board || photo) return;
    function walkKeys(e) {
      if (e.altKey || e.metaKey || e.ctrlKey || e.target?.matches?.('input,select,textarea'))
        return;
      const dir = directions[e.code];
      if (dir) {
        e.preventDefault();
        if (destination === null) {
          const to = neighbour(place, index, dir);
          if (to !== index) travel(to);
        }
      } else if ((e.code === 'KeyE' || e.code === 'KeyZ') && !e.repeat) {
        e.preventDefault();
        interact();
      }
    }
    window.addEventListener('keydown', walkKeys);
    return () => window.removeEventListener('keydown', walkKeys);
  });
  function apply(f, msg) {
    household.change('farm', f);
    notify(msg);
  }
  function act(a) {
    const [next, msg] = step(farm, { place, i: index, ...a });
    if (next === farm) {
      notify(msg);
      return;
    }
    undo(household.book);
    apply(next, msg);
    sound?.shot?.('page');
  }
  function choose(i) {
    if (move != null) {
      if (farm[place][i]) {
        notify('Pick an empty space.');
        return;
      }
      act({ type: 'move', from: move, i });
      startMove(null);
    }
    select(i);
  }
  function change(tab) {
    stopWord();
    travel(null);
    read(null);
    if (board) positions.current[place] = index;
    setPlace(tab);
    select(positions.current[tab] ?? (tab === 'Garden' ? 1 : 0));
    startMove(null);
    notify(
      walking && fields.includes(tab)
        ? 'Tap a plot to walk there.'
        : {
            Garden: 'The green marks show what you can collect.',
            Home: 'Choose an empty space to furnish it.',
            Village: 'Choose an empty plot to build.',
            Town: 'Choose a site in town.',
            Kitchen: 'Make a dish and take it to market.',
            Market: 'Match the order or sell your goods.',
          }[tab]
    );
  }
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') {
        if (photo) toggle(false);
        else if (move != null) startMove(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [photo, onClose, move]);
  useEffect(() => () => stopWord(), []);
  const capture = () => {
    const link = document.createElement('a');
    link.href = canvas.current.toDataURL('image/png');
    link.download = 'GoGo-' + place + '-' + farm.day + '.png';
    link.click();
  };
  return (
    <div className="hs-layer" role="dialog" aria-label="Homestead">
      <div className={'hs-page ppanel' + (photo ? ' hs-photo' : '')}>
        <header>
          <h2>Homestead</h2>
          <span>
            Day {farm.day} · {seasons[season(farm.day)]} · {weather(farm.day)}
          </span>
          <strong>{farm.coins} coins</strong>
          <button onClick={onClose}>Close</button>
        </header>
        {household.warning&&<p role="alert">{household.warning}</p>}
        {!photo && (
          <nav>
            {[...fields, 'Kitchen', 'Market'].map((tab) => (
              <button aria-pressed={place === tab} key={tab} onClick={() => change(tab)}>
                {tab}
              </button>
            ))}
          </nav>
        )}
        {board ? (
          <div className="hs-content">
            <Board
              {...{ place, index, farm, photo, canvas, walking, destination, arrive }}
              row={look.row}
              setIndex={walking ? go : choose}
            />
            {!photo && (
              <aside>
                <div className="hs-row hs-mode">
                  <span className="hs-meta">
                    {place} · Plot {index + 1}
                  </span>
                  <button onClick={switchMode}>{walking ? 'Edit layout' : 'Walk'}</button>
                </div>
                {walking ? (
                  <WalkPanel
                    {...{
                      readIndex,
                      farm,
                      place,
                      index,
                      look,
                      go,
                      interact,
                      destination,
                      action,
                      act,
                      dresser,
                    }}
                  />
                ) : (
                  <>
                    <Details key={place} {...{ farm, place, index, move, startMove, act }} />
                    <Styles {...{ place, farm, act }} />
                  </>
                )}
              </aside>
            )}
          </div>
        ) : place === 'Kitchen' ? (
          <Kitchen {...{ farm, act }} />
        ) : (
          <Market {...{ farm, act, onActivity }} />
        )}
        {photo ? (
          <div className="hs-row">
            <button onClick={capture}>Save picture</button>
            <button onClick={() => toggle(false)}>
              {walking ? 'Back to walk' : 'Back to editing'}
            </button>
          </div>
        ) : (
          <footer>
            <span role="status">{notice}</span>
            <div className="hs-row">
              {destination == null && backup && (
                <button
                  onClick={() => {
                    household.commit(backup);
                    notify('Last change undone.');
                    undo(null);
                    startMove(null);
                  }}
                >
                  Undo
                </button>
              )}
              {board && (
                <button disabled={destination != null} onClick={() => toggle(true)}>
                  Photo
                </button>
              )}
              {place === 'Garden' && destination == null && (
                <button onClick={() => act({ type: 'water' })}>Water all</button>
              )}
              <button
                className="hs-primary"
                disabled={destination != null}
                onClick={() => act({ type: 'day' })}
              >
                Rest a day
              </button>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
