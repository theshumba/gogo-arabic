import { useState } from 'react';
import { bedReading, Morning } from './FarmRounds.jsx';
import { daysGrowth } from './seasonWork.js';
import { seedBank, seasons } from './catalog.js';
import {
  weather,
  season,
  fieldSummary,
  hints,
  lenses,
  growth,
  inspectBed,
  orchardFruit,
} from './gardens.js';
import { partnerAt, orchardYield, directionOf, nextSoil, rotationAt } from './fieldwork.js';
import { careNotes, foodGroup } from './nursery.js';
import { Arabic, Tabs, Pick, Search, matches } from './Common.jsx';
import { describe } from './workshop.js';

export function FieldTools({
  farm,
  place,
  view,
  change,
  navigate,
  act,
  children,
  enterDoor,
  harvest,
}) {
  const { active, ripe, danger, affected } = fieldSummary(farm, place, view);
  const day = farm.day;
  return (
    <section className="hs-field">
      {children}
      <Morning {...{ farm, place, navigate, enterDoor, harvest }} />
      <Tabs label="Plot map" chosen={view} options={lenses} pick={change} />
      {view === 'Plots' ? (
        <div className="hs-forecast" aria-label="Weather forecast">
          {['This rest', 'Next rest', 'In two days'].map((label, i) => (
            <div key={i} data-rain={weather(day + i) === 'Rain'}>
              <small>{label}</small>
              <strong>{weather(day + i)}</strong>
              <small>
                {seasons[season(day + i)]} · {((day + i - 1) % 7) + 1}/7
              </small>
            </div>
          ))}
        </div>
      ) : (
        <p>
          <strong>
            {active} {view === 'Pests' ? 'alerts' : 'plots covered'}
          </strong>{' '}
          · {hints[view]}
        </p>
      )}
      <div className="hs-row">
        {ripe.length > 0 && (
          <button onClick={() => act({ type: 'gatherField' })}>
            Collect all · {ripe.length} {ripe.length === 1 ? 'plot' : 'plots'}
          </button>
        )}
        {affected.length > 0 && (
          <button onClick={() => act({ type: 'clearPests' })}>
            Clear pests · {affected.length}
          </button>
        )}
        {danger.length > affected.length && (
          <button
            onClick={() => {
              change('Pests');
              navigate(
                place,
                'Collect',
                danger.find((k) => !farm[place][k]?.pest)
              );
            }}
          >
            Prevent pests
          </button>
        )}
      </div>
    </section>
  );
}
export function Gate({ cell, act, change }) {
  const selected = directionOf(cell);
  const key = cell.item === 'Irrigation' ? 'Water' : cell.item === 'Greenhouse' ? 'Glass' : 'Pests';
  return (
    <div className="hs-field-card">
      <strong>Cover a {selected}</strong>
      <div className="hs-row">
        {['row', 'column'].map((name) => (
          <button
            key={name}
            aria-pressed={selected === name}
            onClick={() => {
              if (name !== selected) act({ type: 'axis', name });
              change(key);
            }}
          >
            {name === 'row' ? 'Across the row' : 'Down the column'}
          </button>
        ))}
      </div>
      <button onClick={() => change(key)}>Show {key.toLowerCase()} map</button>
    </div>
  );
}
export function Rotation({ place, index, farm }) {
  const last = rotationAt(farm, place, index);
  if (!last) return null;
  return (
    <div className="hs-field-card">
      <strong>Last harvest · {last}</strong>
      <p>Switch families to start with soil {last === 'Pulses' ? 3 : 2}/3.</p>
    </div>
  );
}
export function BedTools({ farm, place, index, cell, act }) {
  const seed = seedBank[cell.crop];
  const state = growth(farm, index, place);
  const report = inspectBed(farm, place, index, 'Pests', state);
  const progress = daysGrowth(state);
  const potential = Math.max(1, Math.ceil((seed.days - cell.age) / progress));
  return (
    <div className="hs-field-card">
      {state.watched && <small>Checked on the leaf patrol. No new pests on this rest.</small>}
      {state.gardenFlight && <small>The flower trail reaches this bed today.</small>}
      {state.guard && !state.watched && (
        <small>{state.guard} next door deters pests while the flowers stay uncut.</small>
      )}
      {bedReading({ cell, state, farm }) && <small>{bedReading({ cell, state, farm })}</small>}
      {seed.goal && (
        <strong>{cell.bonus ? 'Extra harvest earned' : careNotes[seed.goal] + ' for +1'}</strong>
      )}
      {report.pest && !cell.pest && (
        <p>New pests expected after watering and resting. Fit a screen or grow under glass.</p>
      )}
      <p>
        {potential} {potential === 1 ? 'rest' : 'rests'} with water.{' '}
        {state.carried
          ? 'The water run supplies this bed and leaves water for tomorrow.'
          : state.irrigated
            ? 'This bed has a permanent supply.'
            : cell.storedWater
              ? 'Mulch holds water from yesterday.'
              : weather(farm.day) === 'Rain'
                ? 'Rain waters the field.'
                : 'Turn a water gate or water by hand.'}
      </p>
      <div className="hs-row">
        {cell.mulch ? (
          <small>Mulched</small>
        ) : (
          <button
            disabled={!farm.materials.Fibre}
            onClick={() => act({ type: 'wrap', name: 'mulch' })}
          >
            Mulch · 1 fibre
          </button>
        )}
        {cell.screen ? (
          <small>Screen fitted</small>
        ) : (
          <button
            disabled={!farm.materials.Reed}
            onClick={() => act({ type: 'wrap', name: 'screen' })}
          >
            Pest screen · 1 reed
          </button>
        )}
      </div>
      <small>
        Mulch keeps water for one extra rest. A screen clears pests and protects the crop.
      </small>
    </div>
  );
}
export function FruitTree({ farm, place, index, cell, act }) {
  const name = cell.tree || 'Date';
  const base = foodGroup(name);
  const other = partnerAt(farm[place], index);
  const state = growth(farm, index, place);
  const seed = seedBank[name];
  const amount = cell.selected
    ? 0
    : cell.thin
      ? 1
      : Math.min(
          5 - (cell.output || 0),
          orchardYield(cell, state, seed, season(farm.day), other, weather(farm.day) === 'Rain')
        );
  const [query, search] = useState('');
  const options = orchardFruit.filter((n) => matches(n, query));
  const [wanted, pick] = useState(name);
  const graft = options.includes(wanted) ? wanted : options[0];
  return (
    <div className="hs-field-card">
      <strong>
        {name} · {cell.output || 0}/5 ready
      </strong>
      <p>
        {seasons[seed.season]} bonus with a hive. Next rest +{amount}.
      </p>
      {cell.trellis ? (
        <p>
          Frame fitted ·{' '}
          {state.irrigated || weather(farm.day) === 'Rain' ? 'supplied' : 'needs a channel or rain'}
          .{' '}
          {other
            ? 'Paired with ' + other + '.'
            : 'Place a different ' + base.toLowerCase() + ' variety alongside for another fruit.'}
        </p>
      ) : (
        <>
          <p>
            A frame with a channel or rain gives one extra fruit. A different variety of the same
            fruit next door adds one more.
          </p>
          <button disabled={!(farm.materials.Reed >= 2)} onClick={() => act({ type: 'train' })}>
            Train on frame · 2 reed
          </button>
        </>
      )}
      {!cell.output && !cell.thin && (
        <details>
          <summary>Change fruit · {orchardFruit.length} choices</summary>
          <Search value={query} set={search} placeholder="Find an orchard fruit" />
          {options.length ? (
            <>
              <Pick label="Tree" options={options} selected={graft} onChange={pick} />
              <button disabled={graft === name} onClick={() => act({ type: 'graft', name: graft })}>
                Grow {graft.toLowerCase()}
              </button>
            </>
          ) : (
            <p>No match.</p>
          )}
        </details>
      )}
    </div>
  );
}
export function Nectar({ farm, place, index, cell, act }) {
  const { bloom, nectar } = growth(farm, index, place);
  const scent = cell.flower || 'Nearest';
  return (
    <div className="hs-field-card">
      <strong>{cell.output || 0}/4 combs ready</strong>
      {cell.lots && <p>{describe(cell.lots)}</p>}
      {bloom.length > 0 ? (
        <Pick
          label="Next nectar"
          options={['Nearest', ...new Set([...bloom, ...(cell.flower ? [cell.flower] : [])])]}
          selected={scent}
          onChange={(name) => act({ type: 'nectar', name })}
        />
      ) : (
        <p>Plant a flower border or a fruit tree.</p>
      )}
      <p>
        {nectar ? 'Drawing from ' + nectar.toLowerCase() + '. ' : ''}Gathered petals rest until
        tomorrow. A full hive needs collecting first.
      </p>
      <Arabic name="Honey" />
    </div>
  );
}
export function SeedLabel({ name, place, farm, index }) {
  const seed = seedBank[name];
  if (!seed) return null;
  const soil = nextSoil(farm, place, index, name);
  return (
    <>
      <small>
        {seed.days} days · {seasons[seed.season]}
        {soil > 1 ? ' · Soil ' + soil : ''}
      </small>
      {seed.goal && <small>{careNotes[seed.goal]} · +1</small>}
    </>
  );
}
