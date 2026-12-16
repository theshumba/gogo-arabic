import { useRef, useState, useEffect } from 'react';
import { readPerks } from '../careers/links.js';
import { useHousehold } from '../household/useHousehold.js';
import { PLAYER_LOOKS, readLook, lookById } from '../shell/looks.js';
import { stopWord } from '../shell/sound.js';
import {
  spaces,
  fields,
  plots,
  plotLabels,
  roomNames,
  roomLabels,
  interior,
  outdoors,
  seasons,
  arabic,
  findPiece,
  designs,
} from './catalog.js';
import { goods } from './gardens.js';
import { step, labels, validPlot, ready, season, weather } from './farm.js';
import { visit, directions, neighbour } from './walk.js';
import { Board, WalkPanel } from './Board.jsx';
import { RoomEditor } from './RoomEditor.jsx';
import { FarmEditor } from './FarmEditor.jsx';
import { Kitchen, Market } from './Kitchen.jsx';
import { Project } from './Project.jsx';
import Games from './Games.jsx';
import Workshop from './Workshop.jsx';
import { Arabic, Pick, Tabs } from './Common.jsx';
import './garden.css';

const tabs = [...fields, 'Workshop', 'Kitchen', 'Market', 'Games'];
const title = (place) => roomLabels[place] || plotLabels[place] || place;
const parent = (place) => (outdoors(place) ? 'Garden' : interior(place) ? 'Home' : place);
const firstOpen = (farm, place) =>
  Array.from({ length: spaces[place][0] * spaces[place][1] }, (_, i) => i).find(
    (n) => !farm[place][n]
  );
function entryPlot(farm, place) {
  if (place === 'Garden')
    return Number(Object.keys(farm.Garden).find((i) => ready(farm.Garden[i])) ?? 1);
  if (place === 'Pasture' || place === 'Orchards' || place === 'Apiary')
    return Number(Object.keys(farm[place]).find((i) => farm[place][i].output) ?? 1);
  if (place === 'Home')
    return Number(
      Object.keys(farm.Home).find((i) => {
        const piece = findPiece(farm.Home[i].item);
        return piece && designs[piece.s].use === 'sleep';
      }) ?? 0
    );
  if (place === 'Wilds')
    return Number(Object.keys(farm.Wilds).find((i) => farm.Wilds[i].gathered !== farm.day) ?? 0);
  return 0;
}
function instructions(place, walking = false) {
  if (walking && spaces[place]) return 'Tap a plot to walk there. Tap again to interact.';
  return (
    {
      Garden: 'Pick a green mark to collect. Choose an empty bed to plant.',
      Orchards: 'Graft trees, collect fruit and keep bees nearby.',
      Pasture: 'Groom your animals. Animals eat overnight.',
      Apiary: 'Try different flowers beside each hive.',
      Wilds: 'Gather fruit and materials. Come back after a night’s rest.',
      Home: 'Select furniture to use or move it. Pick an empty space to furnish.',
      Village: 'Visit a building or choose a plot to build.',
      Town: 'Build your own streets. Visit the market to trade.',
      Workshop: 'Gather materials on the foraging path. Finished pieces go into storage.',
      Kitchen: 'Bring the main ingredient. The shop can provide missing sides.',
      Games: 'Play at your own pace. Your best results stay in this household.',
      Market: 'Sell what you grow or stock up on supplies.',
    }[place] || 'Pick a piece to use it or choose an empty space.'
  );
}

function SectionPicker({ places, place, navigate }) {
  const narrow = {
    Home: 'Front',
    Hearth: 'Hearth',
    Studio: 'Studio',
    Loft: 'Guest',
    Veranda: 'Sun',
    Garden: 'Beds',
    Orchards: 'Grove',
    Apiary: 'Bees',
    Pasture: 'Ranch',
    Wilds: 'Forage',
  };
  return (
    <div
      className="hs-row hs-places"
      role="group"
      aria-label={interior(place) ? 'Rooms' : 'Garden areas'}
    >
      {places.map((p) => (
        <button
          key={p}
          aria-pressed={place === p}
          onClick={() => navigate(p)}
          aria-label={title(p)}
        >
          <span>{title(p)}</span>
          <span className="hs-short">{narrow[p]}</span>
        </button>
      ))}
    </div>
  );
}

export default function Garden({ onClose, sound, entry, onActivity }) {
  const household = useHousehold();
  const [perks] = useState(() => readPerks());
  const farm = household.book.farm;
  const [place, setPlace] = useState(
    entry === 'home'
      ? 'Home'
      : entry === 'kitchen'
        ? 'Kitchen'
        : entry === 'workshop'
          ? 'Workshop'
          : 'Garden'
  );
  const [index, select] = useState(() => entryPlot(farm, place));
  const [section, setSection] = useState(null);
  const [focusName, setFocus] = useState('');
  const [table, setTable] = useState(null);
  const [move, startMove] = useState(null);
  const [destination, travel] = useState(null);
  const [walking, setWalking] = useState(false);
  const [mode, setMode] = useState('play');
  const [sky, setSky] = useState('Local');
  const [notice, notify] = useState(() => instructions(place));
  const [readIndex, read] = useState(null);
  const [backup, undo] = useState(null);
  const [revision, refresh] = useState(0);
  const [harvest, noteHarvest] = useState(null);
  const [mainLook] = useState(() => {
    try {
      return readLook();
    } catch {
      return PLAYER_LOOKS[0];
    }
  });
  const look = farm.outfit ? lookById(farm.outfit) : mainLook;
  const canvas = useRef(null),
    dresser = useRef(null),
    positions = useRef({}),
    scroller = useRef(null);
  const board = Boolean(spaces[place]);
  const photo = mode !== 'play',
    peace = mode === 'quiet';
  const action = board ? visit(farm, place, index, perks) : null;
  const busy = destination != null;
  const cell = board && farm[place][index];
  function act(a) {
    const [next, msg] = step(farm, { place, i: index, ...a, perks });
    notify(msg);
    if (next === farm) return false;
    if (a.type === 'care' && cell && (ready(cell) || cell.output)) {
      noteHarvest({ place, index, name: cell.crop || goods(cell) });
    } else if (['move', 'clear', 'put', 'day'].includes(a.type)) noteHarvest(null);
    undo(household.book);
    household.change('farm', next);
    if (a.type !== 'moment') sound?.shot?.('page');
    return true;
  }
  function rewind() {
    if (!backup) return;
    household.commit(backup);
    noteHarvest(null);
    undo(null);
    startMove(null);
    read(null);
    notify('Last household change undone.');
  }
  function navigate(tab, sub = null, specific = null, focus = '') {
    if (!tabs.includes(tab) && !spaces[tab]) return;
    stopWord();
    travel(null);
    if (board) positions.current[place] = index;
    if (move && !(interior(move.place) && interior(tab))) startMove(null);
    if (tab === 'Kitchen' && interior(place)) setTable({ place, i: index });
    let next = validPlot(tab, specific)
      ? specific
      : (positions.current[tab] ?? (walking && tab === 'Home' ? 0 : entryPlot(farm, tab)));
    if (sub === 'Stored' || sub === 'Plant' || sub === 'Furnish')
      next = firstOpen(farm, tab) ?? next;
    const editing = ['Stored', 'Plant', 'Meal', 'Furnish', 'Ribbons', 'Collect'].includes(sub);
    if (editing) setWalking(false);
    setMode('play');
    setSection(sub);
    setFocus(focus);
    refresh((n) => n + 1);
    setPlace(tab);
    select(next);
    read(null);
    notify(
      sub === 'Ribbons'
        ? 'Choose a wall section for the ribbons.'
        : sub === 'Meal'
          ? 'Served ' + focus + '.'
          : editing && !validPlot(tab, specific) && firstOpen(farm, tab) === undefined
            ? 'No free plots. Move something first.'
            : instructions(tab, walking && !editing)
    );
    if (scroller.current) scroller.current.scrollTop = 0;
  }
  function switchMode() {
    stopWord();
    travel(null);
    startMove(null);
    read(null);
    setWalking(!walking);
    notify(instructions(place, !walking));
  }
  function relax() {
    if (cell) act({ type: 'moment' });
    setMode('quiet');
  }
  function interact() {
    if (!action || busy || action.disabled) return;
    if (action.read) {
      const size = Object.keys(arabic).length;
      const k = readIndex == null ? (farm.day - 1) % size : (readIndex + 1) % size;
      read(k);
      notify('Garden notebook · ' + (k + 1) + ' / ' + size);
    } else if (action.relax) relax();
    else if (action.action) act(action.action);
    else if (action.tab) navigate(action.tab, action.section);
    else if (action.dress) {
      if (!walking) {
        setWalking(true);
        requestAnimationFrame(() => {
          if (dresser.current) {
            dresser.current.open = true;
            dresser.current.querySelector('button')?.focus();
          }
        });
        return;
      }
      dresser.current.open = true;
      dresser.current.querySelector('button')?.focus();
    } else if (walking) switchMode();
  }
  function go(i) {
    if (busy) return;
    if (i === index) interact();
    else travel(i);
  }
  function arrive(i) {
    read(null);
    select(i);
    travel(null);
    notify('Plot ' + (i + 1) + ' · ' + labels(farm[place][i]));
  }
  function choose(i) {
    read(null);
    if (move) {
      if (act({ type: 'move', fromPlace: move.place, from: move.index, i })) {
        startMove(null);
        select(i);
      }
    } else select(i);
  }
  useEffect(() => {
    if (!walking || !board || photo) return;
    const walk = (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.target?.matches?.('select,textarea,input'))
        return;
      const dir = directions[e.code];
      if (dir) {
        e.preventDefault();
        if (!busy) {
          const to = neighbour(place, index, dir);
          if (to !== index) travel(to);
        }
      } else if ((e.code === 'KeyE' || e.code === 'KeyZ') && !e.repeat) {
        e.preventDefault();
        interact();
      }
    };
    window.addEventListener('keydown', walk);
    return () => window.removeEventListener('keydown', walk);
  });
  useEffect(() => {
    const key = (e) => {
      if (e.key !== 'Escape' || e.repeat) return;
      if (photo) setMode('play');
      else if (move) startMove(null);
      else if (busy) travel(null);
      else onClose();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [photo, move, busy, onClose]);
  useEffect(() => () => stopWord(), []);
  function capture() {
    const link = document.createElement('a');
    link.href = canvas.current.toDataURL('image/png');
    link.download = 'GoGo-' + place + '-' + farm.day + '.png';
    link.click();
  }
  const props = {
    farm,
    perks,
    place,
    index,
    harvest,
    table,
    act,
    interact,
    action,
    relax,
    navigate,
    section,
    focusName,
    onActivity,
    startMove: () => startMove({ place, index }),
  };
  const viewKey = place + '-' + revision;
  return (
    <div className="hs-layer" role="dialog" aria-label="Homestead">
      <div className={'hs-page ppanel' + (photo ? ' hs-photo' : '')} ref={scroller}>
        <header>
          <h2>{peace ? 'A quiet moment' : photo ? title(place) : 'Homestead'}</h2>
          <span>
            Day {farm.day} · {seasons[season(farm.day)]} · {weather(farm.day)}
          </span>
          <strong>{farm.coins} coins</strong>
          <button onClick={onClose}>Close</button>
        </header>
        {!photo && place === 'Garden' && !!perks.gardenYield && (
          <p className="hs-meta">Garden training · +{perks.gardenYield} per ripe bed</p>
        )}
        {!photo && place === 'Workshop' && !!perks.workshopYield && (
          <p className="hs-meta">
            Workshop training · +{perks.workshopYield} when a station is used for the first time
            today
          </p>
        )}
        {!photo && place === 'Kitchen' && !!perks.kitchenScraps && (
          <p className="hs-meta">
            Kitchen training · +{perks.kitchenScraps} compost for hands-on dishes
          </p>
        )}
        {household.warning && <p role="alert">{household.warning}</p>}
        {!photo && (
          <>
            <nav>
              {tabs.map((tab) => (
                <button
                  key={tab}
                  aria-pressed={parent(place) === tab}
                  onClick={() => navigate(tab)}
                >
                  {tab}
                </button>
              ))}
            </nav>
            {farm.project && <Project {...props} />}
            {(interior(place) || outdoors(place)) && (
              <SectionPicker
                places={interior(place) ? roomNames : plots}
                place={place}
                navigate={navigate}
              />
            )}
          </>
        )}
        {board ? (
          <div className="hs-content">
            <Board
              {...{ farm, place, index, photo, canvas, walking, destination, arrive, peace }}
              sky={peace && sky !== 'Local' ? sky : null}
              row={look.row}
              choose={walking ? go : choose}
            />
            {!photo && (
              <aside key={viewKey}>
                <div className="hs-row hs-sides">
                  <span className="hs-meta">
                    {title(place)} · Plot {index + 1}
                  </span>
                  <button onClick={switchMode}>{walking ? 'Edit layout' : 'Walk'}</button>
                </div>
                {move ? (
                  <>
                    <h3>Moving {labels(farm[move.place][move.index])}</h3>
                    <p>
                      {interior(move.place)
                        ? 'Choose any room above, then an empty space.'
                        : 'Choose an empty plot.'}
                    </p>
                    <button onClick={() => startMove(null)}>Cancel move</button>
                  </>
                ) : walking ? (
                  <WalkPanel {...props} {...{ look, go, destination, dresser, readIndex }} />
                ) : interior(place) ? (
                  <RoomEditor {...props} />
                ) : (
                  <FarmEditor {...props} />
                )}
                {!walking && readIndex != null && (
                  <div className="hs-row">
                    <strong>{Object.keys(arabic)[readIndex]}</strong>
                    <Arabic name={Object.keys(arabic)[readIndex]} />
                  </div>
                )}
              </aside>
            )}
          </div>
        ) : place === 'Games' ? (
          <Games key={viewKey} {...props} />
        ) : place === 'Kitchen' ? (
          <Kitchen key={viewKey} {...props} />
        ) : place === 'Workshop' ? (
          <Workshop key={viewKey} {...props} />
        ) : (
          <Market key={viewKey} {...props} />
        )}
        {photo ? (
          <div className="hs-form hs-photo-tools">
            {peace && (
              <>
                <p>{title(place)} · Set the light without moving the day forward.</p>
                <Tabs
                  label="Light"
                  chosen={farm.light || 'Noon'}
                  options={['Dawn', 'Noon', 'Dusk', 'Night']}
                  pick={(name) => act({ type: 'pause', name })}
                />
                {!interior(place) && (
                  <Pick
                    label="Weather preview"
                    options={['Local', 'Clear', 'Breeze', 'Mist', 'Rain']}
                    selected={sky}
                    onChange={setSky}
                  />
                )}
              </>
            )}
            <div className="hs-row">
              <button onClick={capture}>Save picture</button>
              <button className="hs-primary" onClick={() => setMode('play')}>
                {walking ? 'Back to walk' : 'Back to editing'}
              </button>
            </div>
          </div>
        ) : (
          <footer>
            <span role="status">{notice}</span>
            <div className="hs-row">
              {backup && (
                <button disabled={busy} onClick={rewind}>
                  Undo
                </button>
              )}
              {board && (
                <>
                  <button disabled={busy} onClick={() => setMode('photo')}>
                    Photo
                  </button>
                  <button disabled={busy} onClick={relax}>
                    Relax
                  </button>
                </>
              )}
              {outdoors(place) && place !== 'Wilds' && (
                <button disabled={busy} onClick={() => act({ type: 'water' })}>
                  Water all
                </button>
              )}
              <button className="hs-primary" disabled={busy} onClick={() => act({ type: 'day' })}>
                Rest a day
              </button>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
