import { SuiteBuilder, SideActions, Refit, RememberSet } from './SuiteBuilder.jsx';
import { useState } from 'react';
import {
  designs,
  designFor,
  designGroups,
  patterns,
  finishes,
  pieceName,
  findPiece,
  floorings,
  wallPieces,
  ornaments,
  styling,
  interior,
} from './furnishings.js';
import { Pin } from './Project.jsx';
import { MealArt } from './MealArt.jsx';
import { byRecipe } from './catalog.js';
import { covers, describe, difference } from './workshop.js';
import { Pick, Search, Tabs, Thumbnail, Quantities, Pages, matches, PieceTile } from './Common.jsx';

function Fabrics({ p, setP, f, setF }) {
  return (
    <>
      <Pick numeric label="Inlay" options={patterns} selected={p} onChange={setP} />
      <Pick numeric label="Finish" options={finishes} selected={f} onChange={setF} />
    </>
  );
}
const usage = {
  sleep: 'Sleep through to the next morning.',
  rest: 'Settle down without advancing time.',
  read: 'Read and hear garden words.',
  serve: 'Serve a dish from the pantry.',
  tea: 'Brew a drink.',
  dress: 'Change outfit.',
  food: 'Open the pantry.',
  pack: 'Look through stored pieces.',
  water: 'Water every garden plot.',
  decorate: 'Set out a small ornament.',
  ornament: 'Turn over Arabic and English word cards.',
  cook: 'Prepare a meal.',
  bake: 'Choose a bake.',
  light: 'Switch the light on or off.',
  journey: 'Step out into the village.',
  palette: 'Change the colours.',
  album: 'Open your collection record.',
  seeds: 'Visit the kitchen beds.',
  craft: 'Build a piece of furniture.',
  sell: 'Take a dish to market.',
  store: 'Check workshop materials.',
  fruit: 'Gather fruit once a day.',
  herb: 'Pick fresh mint.',
  petals: 'Collect petals for dye.',
  bees: 'Look after your hives.',
  garden: 'Take the foraging path.',
  ranch: 'Tend your animals.',
};
function purpose(design) {
  return (
    usage[design.use] || 'One extra item daily on the ' + design.use.toLowerCase() + ' work order.'
  );
}

export function FurnitureShelf({ farm, act, navigate, craft = false, focusName, section }) {
  const pinned = craft ? findPiece(focusName) : undefined;
  const [query, search] = useState(pinned?.shape || (section === 'Furnish' ? focusName : ''));
  const [group, show] = useState('All designs');
  const [choice, pick] = useState(pinned?.s ?? (craft ? 26 : 0));
  const [p, setP] = useState(pinned?.p ?? 0),
    [f, setF] = useState(pinned?.f ?? 9);
  const catalogue = craft ? [...designs.slice(26), ...designs.slice(0, 26)] : designs;
  const filtered = catalogue.filter(
    (d) =>
      (group === 'All designs' || group === d.group) &&
      matches(d.shape + ' ' + d.group + ' ' + d.use, query)
  );
  const design = filtered.find((d) => d.s === choice) || filtered[0];
  const name = design && pieceName(design.s, p, f);
  const packed = farm.packed.some((it) => it.item === name);
  const free = design && !craft && (packed || design.free);
  const enabled = design && (free || covers(farm.materials, design.cost));
  return (
    <>
      <div className="hs-form">
        <Search value={query} set={search} placeholder="Find furniture" />
        <Pick
          label="Design"
          options={['All designs', ...designGroups]}
          selected={group}
          onChange={show}
        />
        <Pages data={filtered} size={craft ? 10 : 6}>
          {(items) => (
            <div className={'hs-tiles' + (craft ? ' hs-large' : '')}>
              {items.map((it) => (
                <button key={it.shape} aria-pressed={design === it} onClick={() => pick(it.s)}>
                  <Thumbnail cell={{ item: pieceName(it.s, p, f) }} />
                  <span>{it.shape}</span>
                </button>
              ))}
            </div>
          )}
        </Pages>
      </div>
      {design && (
        <div className="hs-form">
          <div className="hs-row hs-feature">
            <Thumbnail cell={{ item: name }} size={72} />
            <div>
              <strong>{design.shape}</strong>
              <p>{purpose(design)}</p>
            </div>
          </div>
          <Fabrics {...{ p, setP, f, setF }} />
          {free ? (
            <p>{packed ? 'Ready in storage.' : 'Part of your starter set.'}</p>
          ) : (
            <>
              <Quantities stock={farm.materials} need={design.cost} />
              <Pin {...{ farm, act, name }} kind="piece" />
              {!enabled && <p>Missing {describe(difference(farm.materials, design.cost))}.</p>}
            </>
          )}
          <button
            className="hs-primary"
            disabled={!enabled}
            onClick={() => act({ type: craft ? 'craft' : 'put', name })}
          >
            {(craft ? 'Craft ' : free ? 'Place ' : 'Craft and place ') + design.shape.toLowerCase()}
          </button>
          {!enabled && (
            <button onClick={() => navigate('Workshop', 'Materials')}>Find materials</button>
          )}
          {craft && farm.packed.some((it) => it.item === name) && (
            <button
              onClick={() =>
                navigate(
                  'Home',
                  'Stored',
                  null,
                  String(farm.packed.findLastIndex((it) => it.item === name))
                )
              }
            >
              Unpack at home
            </button>
          )}
        </div>
      )}
    </>
  );
}
export function Stored({ farm, act, unpack = false, navigate, focusName }) {
  const list = farm.packed.map((piece, k) => ({ piece, k }));
  if (unpack && focusName && list[+focusName]) list.unshift(...list.splice(+focusName, 1));
  return (
    <Pages
      data={list}
      size={unpack ? 3 : 6}
      empty="Pack a piece in any room, or make one in the workshop."
    >
      {(items) => (
        <div className="hs-cards">
          {items.map(({ piece, k }) => (
            <PieceTile key={k} cell={piece}>
              {unpack ? (
                <button className="hs-primary" onClick={() => act({ type: 'unpack', packed: k })}>
                  Unpack here
                </button>
              ) : (
                <button onClick={() => navigate('Home', 'Stored', null, String(k))}>
                  Find an empty space
                </button>
              )}
              <button onClick={() => act({ type: 'discardPack', packed: k })}>
                {piece.crafted ? 'Salvage 1 timber' : 'Return'}
              </button>
            </PieceTile>
          ))}
        </div>
      )}
    </Pages>
  );
}
function Occupied({ farm, place, index, cell, act, startMove, interact, action, relax, preview }) {
  const item = findPiece(cell.item);
  const [p, setP] = useState(item?.p || 0),
    [f, setF] = useState(item?.f || 0);
  if (!item) return <button onClick={() => act({ type: 'pack' })}>Pack this piece</button>;
  const spec = designFor(item.s);
  const rotate = spec.rotates;
  const meal = farm.lastMeal;
  const dish =
    meal &&
    meal.place === place &&
    meal.i === index &&
    meal.day === farm.day &&
    byRecipe[meal.name];
  const newName = pieceName(item.s, p, f);
  const current = item.shape + ' · ' + item.pattern + ' · ' + item.finish;
  return (
    <>
      <div className="hs-feature hs-row">
        <Thumbnail cell={cell} size={72} />
        <div>
          <h3>{spec.main?.title || item.shape}</h3>
          <p>
            {item.pattern} · {item.finish}
          </p>
        </div>
      </div>
      <p>{purpose(spec)}</p>
      <div className="hs-row">
        {!action.edit && (
          <button className="hs-primary" onClick={interact}>
            {action.label}
          </button>
        )}
        {spec.use === 'sleep' && <button onClick={relax}>Lie down</button>}
        {rotate && <button onClick={() => act({ type: 'rotate' })}>Rotate</button>}
        <button onClick={startMove}>Move</button>
        <button onClick={() => act({ type: 'pack' })}>Pack</button>
      </div>
      {spec.main && (
        <>
          <SideActions {...{ farm, place, index, interact }} />
          <Refit design={spec} {...{ cell, place, index, farm, act, preview }} />
          <RememberSet {...{ farm, act }} name={cell.item} />
        </>
      )}
      {dish && (
        <div className="hs-feature hs-row">
          <MealArt recipe={dish} />
          <div>
            <small>Served today</small>
            <h3>{dish.name}</h3>
            <button onClick={relax}>Sit down to eat</button>
            <button onClick={() => act({ type: 'clearTable' })}>Clear meal</button>
          </div>
        </div>
      )}
      {spec.slots > 0 && !dish && (
        <details open>
          <summary>On the surface · {spec.slots} spaces</summary>
          {Array.from({ length: spec.slots }, (_, slot) => (
            <Pick
              key={slot}
              label={'Place ' + (slot + 1)}
              options={['Empty', ...ornaments]}
              selected={cell.decor?.[slot] || 'Empty'}
              onChange={(name) =>
                act({ type: 'decorate', slot, name: name === 'Empty' ? '' : name })
              }
            />
          ))}
        </details>
      )}
      <details data-finish>
        <summary>Change the finish</summary>
        <Fabrics {...{ p, setP, f, setF }} />
        <div className="hs-row">
          <Thumbnail cell={{ ...cell, item: newName }} size={72} />
          <button
            disabled={newName === current}
            onClick={() => act({ type: 'refinish', name: newName })}
          >
            Apply finish
          </button>
        </div>
      </details>
    </>
  );
}
export function Styles({ farm, place, act, section }) {
  const [slot, change] = useState(0);
  const style = (name) => (value) => act({ type: 'style', name, value, slot });
  if (!interior(place))
    return (
      <details>
        <summary>Outside surfaces</summary>
        <Pick
          numeric
          label="Ground"
          options={['Sand', 'Grass', 'Paving', 'Blue tile']}
          selected={farm.exterior}
          onChange={style('exterior')}
        />
      </details>
    );
  const current = styling(farm, place);
  return (
    <details open={section === 'Ribbons'}>
      <summary>Walls, windows and floors</summary>
      <Pick
        numeric
        label="Wall colour"
        options={finishes}
        selected={current.wallpaper}
        onChange={style('wallpaper')}
      />
      <Pick
        numeric
        label="Wallpaper"
        options={patterns}
        selected={current.wall}
        onChange={style('wall')}
      />
      <Pick
        numeric
        label="Floor colour"
        options={finishes}
        selected={current.floor}
        onChange={style('floor')}
      />
      <Pick
        numeric
        label="Floor"
        options={floorings}
        selected={current.ground}
        onChange={style('ground')}
      />
      <Pick
        numeric
        label="Wall section"
        options={['1 · Left', '2', '3', '4', '5', '6 · Right']}
        selected={slot}
        onChange={change}
      />
      <Pick
        numeric
        label="Wall piece"
        options={wallPieces}
        selected={current.hang[slot]}
        onChange={style('hang')}
      />
    </details>
  );
}
export function RoomEditor(props) {
  const { farm, place, index, section } = props;
  const [page, set] = useState(section === 'Stored' ? 'Stored' : 'Designs');
  const cell = farm[place][index];
  return (
    <>
      {section === 'Ribbons' && (
        <div className="hs-ticket hs-form">
          <strong>
            {Object.keys(farm.ribbons).length} kitchen{' '}
            {Object.keys(farm.ribbons).length === 1 ? 'ribbon' : 'ribbons'} earned
          </strong>
          <p>Choose a wall section below. Your best three ribbons hang together.</p>
          <div className="hs-row">
            {styling(farm, place).hang.map((id, slot) => (
              <button
                key={slot}
                disabled={wallPieces[id] === 'Kitchen ribbons'}
                onClick={() =>
                  props.act({
                    type: 'style',
                    name: 'hang',
                    slot,
                    value: wallPieces.indexOf('Kitchen ribbons'),
                  })
                }
              >
                {slot + 1} · {wallPieces[id]}
              </button>
            ))}
          </div>
        </div>
      )}
      {cell ? (
        <Occupied key={index + cell.item} cell={cell} {...props} />
      ) : (
        <>
          <Tabs
            label="Furnish this space"
            options={['Designs', 'Room sets', 'Stored']}
            chosen={page}
            pick={set}
          />
          {page === 'Stored' ? (
            <Stored {...props} unpack />
          ) : page === 'Room sets' ? (
            <SuiteBuilder {...props} />
          ) : (
            <FurnitureShelf {...props} />
          )}
        </>
      )}
      <Styles {...props} />
    </>
  );
}
