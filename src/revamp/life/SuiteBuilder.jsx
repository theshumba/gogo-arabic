import { drawComponent } from './suiteArt.js';
import { useEffect, useState, useRef } from 'react';
import {
  roomsOfWork,
  suiteCount,
  suiteAt,
  suiteOffset,
  suiteId,
  fitSlots,
  availableParts,
  refit,
} from './suites.js';
import { pieceName, findPiece, patterns, finishes, roomNames, roomLabels } from './furnishings.js';
import { covers, difference, describe } from './workshop.js';
import { Pin } from './Project.jsx';
import { visit } from './walk.js';
import { Thumbnail, Pick, Quantities, Search, Pages, matches } from './Common.jsx';

const title = { main: 'Centre', left: 'Left', right: 'Right' };
const useNames = {
  sleep: 'Sleep',
  rest: 'Relax',
  light: 'Light switch',
  dress: 'Outfits',
  palette: 'Colour and cloth',
  pack: 'Storage',
  read: 'Reading',
  album: 'Collections',
  ornament: 'Word pairs',
  tea: 'Drinks',
  serve: 'Serve a meal',
  cook: 'Cookbook',
  bake: 'Bakery',
  food: 'Pantry',
  water: 'Water beds',
  seeds: 'Plant crops',
  fruit: 'Pick fruit',
  petals: 'Gather petals',
  herb: 'Gather mint',
  garden: 'Foraging',
  bees: 'Bee garden',
  ranch: 'Ranch',
  journey: 'Village',
  sell: 'Market',
  store: 'Supplies',
  craft: 'Workshop',
};
const task = (part) => useNames[part.use] || part.use + ' station';
const partTitle = (part) => part.title + ' · ' + task(part);
const positionOf = (d, slot) => {
  const body = d.main.id,
    left = d.left.id,
    right = d.right.id;
  return (value) =>
    suiteId(
      d.family.id,
      slot === 'main' ? value : body,
      slot === 'left' ? value : left,
      slot === 'right' ? value : right
    );
};
function options(query) {
  if (!query.trim()) return [];
  const found = [];
  for (let i = 0; i < suiteCount; i++) {
    const d = suiteAt(suiteOffset + i);
    if (matches(d.group + ' ' + d.shape + ' ' + fitSlots.map((k) => task(d[k])).join(' '), query))
      found.push(d);
  }
  return found;
}
function SearchSets({ pick, p, f }) {
  const [query, search] = useState('');
  const list = options(query);
  return (
    <details className="hs-form hs-set-search">
      <summary>Find a piece, fitting or activity</summary>
      <Search placeholder="Try mint or canopy" value={query} set={search} />
      {query.trim() && (
        <Pages data={list} size={4}>
          {(sets) => (
            <div className="hs-form">
              {sets.map((d) => (
                <button
                  key={d.s}
                  className="hs-set-result"
                  onClick={(e) => {
                    pick(d.s);
                    e.currentTarget.closest('details').open = false;
                  }}
                >
                  <Thumbnail cell={{ item: pieceName(d.s, p, f) }} />
                  <span>{d.shape}</span>
                </button>
              ))}
            </div>
          )}
        </Pages>
      )}
    </details>
  );
}

function PartTile({ s, slot, p, f }) {
  const ref = useRef(null);
  useEffect(() => {
    const g = ref.current.getContext('2d');
    g.clearRect(0, 0, 48, 48);
    drawComponent(g, suiteAt(s), slot, p, f);
  }, [s, slot, p, f]);
  return <canvas ref={ref} width={48} height={48} className="hs-thumbnail" aria-hidden="true" />;
}
function Parts({ design, slot, changeSlot, pick, p, f }) {
  const family = design.family,
    active = design[slot],
    part = positionOf(design, slot);
  return (
    <>
      <div className="hs-set-parts" role="group" aria-label="Choose a part">
        {['left', 'main', 'right'].map((key) => (
          <button key={key} aria-pressed={slot === key} onClick={() => changeSlot(key)}>
            <small>{title[key]}</small>
            <strong>{design[key].title}</strong>
            <small>{task(design[key])}</small>
          </button>
        ))}
      </div>
      <div className="hs-set-grid" role="group" aria-label={title[slot] + ' choices'}>
        {availableParts(family, slot).map((choice) => (
          <button
            key={choice.id}
            aria-pressed={active.id === choice.id}
            aria-label={partTitle(choice)}
            title={partTitle(choice)}
            onClick={() => pick(part(choice.id))}
          >
            <PartTile s={part(choice.id)} {...{ slot, p, f }} />
            <small>{choice.title}</small>
          </button>
        ))}
      </div>
    </>
  );
}
export function RememberSet({ name, farm, act }) {
  const saved = !!farm.savedSets[name];
  return (
    <button onClick={() => act({ type: 'saveSet', name })} aria-pressed={saved}>
      {saved ? 'Remove from My sets' : 'Save in My sets'}
    </button>
  );
}
function MySets({ farm, recall }) {
  const all = new Map();
  const add = (name, label) => {
    if (!name || all.has(name)) return;
    const piece = findPiece(name);
    if (suiteAt(piece?.s)) all.set(name, { ...piece, label });
  };
  for (const name of Object.keys(farm.savedSets)) add(name, 'Saved');
  for (const place of roomNames)
    for (const cell of Object.values(farm[place])) add(cell.item, roomLabels[place]);
  for (const cell of farm.packed) add(cell.item, 'Storage');
  const list = Array.from(all.values());
  if (!list.length) return null;
  return (
    <details className="hs-form">
      <summary>My sets · {list.length}</summary>
      <p>
        Reuse a saved design or copy a set already in the house. Copying the design leaves the
        original in place.
      </p>
      <Pages data={list} size={3}>
        {(page) => (
          <div className="hs-form">
            {page.map((piece) => (
              <button
                className="hs-set-result"
                key={piece.name}
                onClick={(e) => {
                  recall(piece);
                  e.currentTarget.closest('details').open = false;
                }}
              >
                <Thumbnail cell={{ item: piece.name }} />
                <span>
                  <strong>{piece.shape}</strong>
                  <br />
                  {piece.label} · {piece.pattern} · {piece.finish}
                </span>
              </button>
            ))}
          </div>
        )}
      </Pages>
    </details>
  );
}
function RoomPreview({ name, turn, preview, place, index, cell }) {
  const decor = cell?.decor?.join('|'),
    off = cell?.off;
  useEffect(() => {
    if (!preview || !place) return;
    preview({
      place,
      index,
      cell: { item: name, turn, off, decor: decor ? decor.split('|') : [] },
    });
    return () => preview(null);
  }, [name, turn, preview, place, index, decor, off]);
  return null;
}
export function SuiteBuilder({
  farm,
  act,
  craft = false,
  focusName,
  navigate,
  place,
  index,
  preview,
}) {
  const [pinned] = useState(() => findPiece(focusName));
  const [chosen, pick] = useState(suiteAt(pinned?.s)?.s ?? suiteOffset);
  const [slot, changeSlot] = useState('main');
  const [spin, rotate] = useState(0);
  const [p, setP] = useState(pinned?.p ?? 0),
    [f, setF] = useState(pinned?.f ?? 9);
  const design = suiteAt(chosen),
    name = pieceName(chosen, p, f);
  const stored = craft
    ? farm.packed.findLastIndex((it) => it.item === name)
    : farm.packed.findIndex((it) => it.item === name);
  const stock = !craft && stored >= 0;
  const usable = stock || covers(farm.materials, design.cost);
  const base = stock ? farm.packed[stored] : { item: name };
  const turn = ((base.turn || 0) + spin) % 4;
  const cell = { ...base, turn };
  function recall(piece) {
    pick(piece.s);
    setP(piece.p);
    setF(piece.f);
    rotate(0);
    changeSlot('main');
  }
  function switchFamily(family) {
    pick(suiteId(family, 0, 0, 0));
    changeSlot('main');
  }
  return (
    <div className={'hs-set-builder' + (craft ? ' hs-wide' : '')}>
      <div className="hs-form">
        <Pick
          label="Room set"
          options={roomsOfWork.map((a) => a.name)}
          numeric
          selected={design.family.id}
          onChange={switchFamily}
        />
        <SearchSets {...{ pick, p, f }} />
        <MySets {...{ farm, recall }} />
        <Parts {...{ design, slot, changeSlot, pick, p, f }} />
        <small>
          One centre and two usable fittings share a plot. Change each separately after placing.
        </small>
      </div>
      <div className="hs-form">
        {!craft && <RoomPreview {...{ name, preview, place, index, cell }} turn={cell.turn} />}
        <div className="hs-row hs-feature hs-set-preview">
          <Thumbnail cell={cell} size={120} />
          <div>
            <strong>{design[slot].title}</strong>
            <p>{task(design[slot])}</p>
            <small>
              {design[slot].material} · {title[slot]}
            </small>
            <button onClick={() => rotate((spin + 1) % 4)}>Rotate preview</button>
          </div>
        </div>
        <details>
          <summary>
            Inlay and finish · {patterns[p]} / {finishes[f]}
          </summary>
          <Pick label="Inlay" numeric options={patterns} selected={p} onChange={setP} />
          <Pick label="Finish" numeric options={finishes} selected={f} onChange={setF} />
        </details>
        {stock ? (
          <p>Available in storage.</p>
        ) : (
          <>
            <Quantities stock={farm.materials} need={design.cost} />
            {!usable && <p>Missing {describe(difference(farm.materials, design.cost))}.</p>}
          </>
        )}
        <button
          className="hs-primary"
          disabled={!usable}
          onClick={() => act({ type: craft ? 'craft' : 'put', name, turn })}
        >
          {craft ? 'Craft this set' : stock ? 'Place stored set' : 'Craft and place set'}
        </button>
        {craft && stored >= 0 && (
          <button onClick={() => navigate('Home', 'Stored', null, String(stored))}>
            Unpack at home
          </button>
        )}
        <div className="hs-row">
          <RememberSet {...{ name, farm, act }} />
          {!stock && <Pin {...{ farm, act, name }} kind="piece" />}
        </div>
        {!usable && (
          <button onClick={() => navigate('Workshop', 'Materials')}>Find materials</button>
        )}
        <small>
          {suiteCount.toLocaleString('en-GB')} arrangements · 80 centre pieces and 80 fittings. New
          colours and inlays do not add to that total.
        </small>
      </div>
    </div>
  );
}

export function Refit({ design, cell, place, index, farm, act, preview }) {
  const [selected, pick] = useState(design.s),
    [slot, show] = useState('left');
  const [open, toggle] = useState(false);
  const { p, f } = findPiece(cell.item);
  const current = suiteAt(selected),
    option = refit(design, slot, current[slot].id);
  const missing = option?.take && !(farm.materials[option.take] > 0);
  const occupied = option && (cell.decor || []).slice(option.newDesign.slots).some(Boolean);
  const name = pieceName(selected, p, f);
  const changeSlot = (part) => {
    show(part);
    pick(design.s);
  };
  return (
    <details
      onToggle={(e) => {
        toggle(e.currentTarget.open);
        if (!e.currentTarget.open) pick(design.s);
      }}
    >
      <summary>Change a fitting</summary>
      {open && (
        <div className="hs-form">
          {option && <RoomPreview {...{ name, preview, place, index, cell }} turn={cell.turn} />}
          <Parts design={current} {...{ slot, changeSlot, pick, p, f }} />
          {option ? (
            <>
              <div className="hs-row hs-feature">
                <Thumbnail cell={{ ...cell, item: name }} size={96} />
                <div>
                  <strong>{current[slot].title}</strong>
                  <p>
                    {option.take
                      ? 'Use 1 ' + option.take + ' and recover 1 ' + option.returning + '.'
                      : 'Reuses the same material.'}
                  </p>
                  {missing && <p>Bring 1 {option.take} first.</p>}
                  {occupied && <p>Clear the extra surface decorations first.</p>}
                </div>
              </div>
              <button
                disabled={missing || occupied}
                className="hs-primary"
                onClick={() => act({ type: 'refit', slot, value: current[slot].id })}
              >
                Fit {current[slot].title}
              </button>
            </>
          ) : (
            <p>Choose the centre or a side, then select a replacement.</p>
          )}
        </div>
      )}
    </details>
  );
}

export function SideActions({ farm, place, index, interact, disabled = false }) {
  const piece = findPiece(farm[place]?.[index]?.item);
  const design = suiteAt(piece?.s);
  if (!design) return null;
  return (
    <div className="hs-set-actions" role="group" aria-label="Use side fittings">
      {['left', 'right'].map((slot) => {
        const use = visit(farm, place, index, null, slot);
        return (
          <button key={slot} disabled={disabled || use.disabled} onClick={() => interact(slot)}>
            <strong>{design[slot].title}</strong>
            <small>{use.label}</small>
          </button>
        );
      })}
    </div>
  );
}
