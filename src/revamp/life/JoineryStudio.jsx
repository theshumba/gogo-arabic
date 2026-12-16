import { purpose } from './furnitureUse.js';
import { useState, useMemo, useEffect } from 'react';
import { orderAt, orderModels, structures, foundations, orderId, joineryCount } from './joinery.js';
import { selectPlans, inLocker, joint, billForAlteration } from './joineryStore.js';
import { pieceName, findPiece, patterns, finishes } from './furnishings.js';
import { covers, describe, materialPrices, difference } from './workshop.js';
import { Pick, Search, Pages, Quantities, Thumbnail, Tabs } from './Common.jsx';
import { Pin } from './Project.jsx';
import './joinery.css';

function Catalog({ choose, d, p, f, turn, materials }) {
  const [query, type] = useState(''),
    [filters, toggle] = useState([]),
    [group, show] = useState(0),
    [foot, base] = useState(0);
  const options = useMemo(
    () =>
      selectPlans({
        query,
        models: orderModels.filter((m) => !group || m.section === group - 1),
        filters: new Set(filters),
        base: foot === 0 ? null : foot - 1,
        materials,
      }),
    [filters, foot, group, query, materials]
  );
  return (
    <>
      <Search value={query} set={type} placeholder="Find a chair, locker, fountain…" />
      <div className="hs-two hs-refine">
        <Pick
          numeric
          label="Collection"
          options={['All pieces', ...structures.map((s) => s.group)]}
          selected={group}
          onChange={show}
        />
        <Pick
          numeric
          label="Support"
          options={['All bases', ...foundations.map((s) => s.name)]}
          selected={foot}
          onChange={base}
        />
      </div>
      <div className="hs-row">
        {['Storage', 'Ready', 'Surfaces', 'Small'].map((option) => (
          <button
            key={option}
            aria-pressed={filters.includes(option)}
            onClick={() =>
              toggle(
                filters.includes(option)
                  ? filters.filter((x) => x !== option)
                  : [...filters, option]
              )
            }
          >
            {option === 'Ready' ? 'Can craft' : option}
          </button>
        ))}
      </div>
      <small>
        {options.length.toLocaleString('en-GB')} {options.length === 1 ? 'match' : 'matches'}
      </small>
      <Pages data={options} size={6}>
        {(items) => (
          <div className="hs-profiles">
            {items.map((s) => (
              <button key={s} onClick={() => choose(s)} aria-pressed={s === d.s}>
                <Thumbnail cell={{ item: pieceName(s, p, f), turn }} />
                <span>{orderAt(s).shape}</span>
              </button>
            ))}
          </div>
        )}
      </Pages>
    </>
  );
}
const looks = ['Model', 'Shape', 'Base', 'Finish', 'Find', 'Saved'];
const headings = structures.map((s) => s.group);
const views = ['Front', 'Right', 'Back', 'Left'];
const starter = orderId(0, 1, 0);
function resolvePlan(name) {
  const it = findPiece(name);
  return orderAt(it?.s) ? it : null;
}
export function JoineryStudio({
  farm,
  act,
  craft = false,
  source,
  focusName,
  preview,
  place,
  index,
  navigate,
}) {
  const original = resolvePlan(source?.item || focusName);
  const [s, choose] = useState(original?.s ?? starter),
    [turn, rotate] = useState(source?.turn ?? farm.sketchbook?.[original?.name] ?? 0);
  const [p, pattern] = useState(original?.p ?? 0),
    [f, finish] = useState(original?.f ?? 9),
    [tab, open] = useState(source ? 'Shape' : 'Model');
  const [hold, compare] = useState(null);
  const d = orderAt(s),
    model = d.plan,
    structure = structures[model.section],
    name = pieceName(s, p, f),
    book = farm.sketchbook || {};
  const from = joint(source),
    packed = farm.packed.findIndex((c) => c.item === name),
    stock = !craft && !source && packed >= 0;
  const trial = source || (stock ? farm.packed[packed] : null);
  const { due, returned } = source
    ? billForAlteration(from, d, source.crafted)
    : { due: stock ? {} : d.cost, returned: {} };
  const ready = covers(farm.materials, due);
  const changed = !source || source.item !== name || (source.turn || 0) !== turn;
  const reasons = !ready
    ? 'Missing ' + describe(difference(farm.materials, due)) + '.'
    : inLocker(source) > d.holds
      ? 'Empty more of the drawer before changing the frame.'
      : null;
  useEffect(() => {
    if (craft || !preview) return;
    preview({ place, index, cell: { ...trial, item: name, turn } });
    return () => preview(null);
  }, [preview, craft, place, index, name, turn, trial]);
  function recall(cell) {
    const design = resolvePlan(cell.item);
    if (!design) return;
    choose(design.s);
    pattern(design.p);
    finish(design.f);
    rotate(cell.turn || 0);
  }
  const list =
    tab === 'Shape'
      ? structure.forms.map((title, j) => [title, orderId(model.id, j, d.base.id)])
      : tab === 'Base'
        ? foundations.map((b) => [b.name, orderId(model.id, d.form, b.id)])
        : orderModels
            .filter((m) => m.section === model.section)
            .map((m) => [m.name, orderId(m.id, d.form, d.base.id)]);
  const packedLabel = stock
    ? 'Place from storage'
    : craft
      ? 'Craft for storage'
      : source
        ? 'Apply changes'
        : 'Craft and place';
  return (
    <div className="hs-form hs-joinery">
      <h3>{source ? 'Refit ' + model.name.toLowerCase() : 'Joinery studio'}</h3>
      {!source && (
        <p>
          {joineryCount.toLocaleString('en-GB')} individual designs. Choose a model, then change its
          shape or base.
        </p>
      )}
      <div className="hs-ticket hs-form">
        <div className="hs-order">
          <Thumbnail size={96} cell={{ ...trial, item: name, turn }} />
          <div>
            <strong>{model.name}</strong>
            <p>
              {d.profile} {structure.part} on {d.base.name}
            </p>
            <small>
              {views[turn]}
              {d.holds ? ' · Holds ' + d.holds : ''}
              {d.slots ? ' · ' + d.slots + ' on top' : ''}
            </small>
          </div>
        </div>
        <p>
          {purpose(d)} {d.base.about}
        </p>
        {hold && (
          <button
            className="hs-order"
            onClick={() => {
              recall(hold);
              compare({ item: name, turn });
            }}
          >
            <Thumbnail cell={hold} />
            <span>
              Swap with {findPiece(hold.item)?.shape} · {views[hold.turn]}
            </span>
          </button>
        )}
        <div className="hs-row">
          <button onClick={() => rotate((turn + 1) % 4)}>Rotate preview</button>
          <button onClick={() => compare(hold ? null : { item: name, turn })}>
            {hold ? 'End comparison' : 'Compare'}
          </button>
          <button
            aria-pressed={book[name] === turn}
            onClick={() => act({ type: 'saveOrder', name, turn })}
          >
            {book[name] === turn ? 'Unsave' : 'Save plan'}
          </button>
        </div>
        {Object.keys(due).length > 0 && <Quantities need={due} stock={farm.materials} />}
        {Object.keys(returned).length > 0 && <small>Back to workshop · {describe(returned)}</small>}
        {reasons && <p>{reasons}</p>}
        <button
          className="hs-primary"
          disabled={!!reasons || !changed}
          onClick={() => act({ type: craft ? 'craft' : source ? 'alterFrame' : 'put', name, turn })}
        >
          {packedLabel}
        </button>
        {!ready && (
          <>
            <button onClick={() => navigate('Workshop', 'Materials')}>Find materials</button>
            {!source && <Pin {...{ farm, act, name }} kind="piece" />}
          </>
        )}
        {craft && packed >= 0 && (
          <button onClick={() => navigate('Home', 'Stored', null, String(packed))}>
            Unpack at home
          </button>
        )}
      </div>
      <Tabs
        label="Choose a fitting"
        options={source ? looks.slice(1, 4) : looks}
        chosen={tab}
        pick={open}
      />
      {tab === 'Find' ? (
        <Catalog {...{ choose, d, p, f, turn }} materials={farm.materials} />
      ) : tab === 'Saved' ? (
        <Pages
          data={Object.keys(book).reverse()}
          size={4}
          empty="Save a plan to remember its finish and direction."
        >
          {(items) => (
            <div className="hs-form">
              {items.map((item) => (
                <button
                  key={item}
                  className="hs-order"
                  onClick={() => recall({ item, turn: book[item] })}
                >
                  <Thumbnail cell={{ item, turn: book[item] }} />
                  <span>
                    {item} · {views[book[item]]}
                  </span>
                </button>
              ))}
            </div>
          )}
        </Pages>
      ) : tab === 'Finish' ? (
        <>
          <Pick numeric label="Inlay" options={patterns} selected={p} onChange={pattern} />
          <Pick numeric label="Finish" options={finishes} selected={f} onChange={finish} />
        </>
      ) : (
        <>
          {tab === 'Model' && (
            <Pick
              numeric
              label="Family"
              options={headings}
              selected={model.section}
              onChange={(v) => choose(orderId(6 * v, d.form, d.base.id))}
            />
          )}
          <div className="hs-profiles">
            {list.map(([title, id]) => (
              <button key={id} aria-pressed={id === s} onClick={() => choose(id)}>
                <Thumbnail cell={{ item: pieceName(id, p, f), turn }} />
                <span>{title}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function JoineryControls(props) {
  const { cell, act, farm, startMove, relax, busy, walking } = props;
  const d = joint(cell),
    base = d.base.id,
    occupied = inLocker(cell);
  const [show, set] = useState(false),
    [material, pick] = useState(Object.keys(cell.locker || {})[0] || 'Timber');
  const stored = cell.locker?.[material] || 0,
    available = farm.materials[material] || 0;
  const folding = base === 1 || base === 7,
    moving = base === 3 || base === 9;
  const locked = base === 0 && cell.open;
  const action =
    cell.open && base === 0
      ? 'Release brace'
      : cell.open && [5, 11].includes(base)
        ? 'Fold step'
        : d.base.action;
  const doors = [0, 5, 11].includes(base) ? cell.doors : cell.open;
  return (
    <div className="hs-form">
      <p>{d.base.about}</p>
      <div className="hs-row">
        {(!walking || !(folding || moving)) && [0, 1, 2, 3, 5, 7, 9, 11].includes(base) && (
          <button
            disabled={busy}
            onClick={
              moving
                ? startMove
                : () => act({ type: folding ? 'pack' : base === 2 ? 'rotate' : 'changeBase' })
            }
          >
            {action}
          </button>
        )}
        {cell.open && [5, 11].includes(base) && (
          <button disabled={busy} onClick={relax}>
            Rest your feet
          </button>
        )}
        {!walking && (
          <button aria-pressed={show} disabled={locked} onClick={() => set(!show)}>
            {show ? 'Close studio' : 'Refit in studio'}
          </button>
        )}
      </div>
      {d.holds > 0 && (
        <div className="hs-form hs-ticket">
          <div className="hs-row">
            <strong>
              Storage · {occupied}/{d.holds}
            </strong>
            <button disabled={busy} onClick={() => act({ type: 'openLocker' })}>
              {doors ? 'Close storage' : 'Open storage'}
            </button>
          </div>
          {occupied > 0 && <p>{describe(cell.locker)}</p>}
          {doors && (
            <>
              <Pick
                label="Workshop supply"
                options={Object.keys(materialPrices)}
                selected={material}
                onChange={pick}
              />
              <div className="hs-row">
                <button
                  disabled={busy || !available || occupied >= d.holds}
                  onClick={() => act({ type: 'fitMaterial', name: material, amount: 1 })}
                >
                  Stow one · {available} available
                </button>
                <button
                  disabled={busy || !stored}
                  onClick={() => act({ type: 'fitMaterial', name: material, amount: -1 })}
                >
                  Take one · {stored} inside
                </button>
                {occupied > 0 && (
                  <button disabled={busy} onClick={() => act({ type: 'unloadLocker' })}>
                    Return all supplies
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}
      {!walking && show && !locked && <JoineryStudio {...props} source={cell} />}
    </div>
  );
}
