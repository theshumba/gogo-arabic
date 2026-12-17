import { useState } from 'react';
import {
  plotLabels,
  plots,
  seasons,
  allSeeds as crops,
  nursery,
  seedBank,
  sites,
  facilities,
  outdoors,
} from './catalog.js';
import {
  livestock,
  feedOptions,
  flowers,
  goods,
  forageAt,
  growth,
  ready,
  yieldOf,
  season,
} from './gardens.js';
import { BedTools, FruitTree, Gate, Nectar, Rotation, SeedLabel } from './FieldTools.jsx';
import { SeasonStation, SeedPicture } from './FarmRounds.jsx';
import { axisType } from './fieldwork.js';
import { Arabic, Pages, Pick, Search, matches } from './Common.jsx';
import { Styles } from './RoomEditor.jsx';
import { describe } from './workshop.js';

const help = {
  'Compost bin': 'Makes compost every morning. Add it to a bed to increase the harvest.',
  'Worm bed': 'Makes one compost a day. Add a spare harvest for two more.',
  Greenhouse: 'Sheltered beds grow twice as fast. New pests stay out.',
  Irrigation: 'A channel gives beds a permanent water supply.',
  'Shade net': 'Shelters plants from extra pests in the heat.',
  'Rain barrel': 'Keeps the four adjoining plots watered.',
  Hive: 'Harvest honey for cooking and beeswax for the workshop. Neighbouring crops benefit from pollination.',
  Orchard:
    'Choose another fruit after harvesting. A hive beside the tree gives extra fruit in season.',
  Hen: 'Tend a hen for eggs.',
  Sheep: 'Tend sheep for wool to weave into cloth.',
  Cow: 'Tend a cow for milk. Make butter, cream, cheese or yoghurt in the workshop.',
  'Water trough': 'A water trough serves every animal on this plot of land.',
  Shelter: 'Keeps the herd comfortable. Add a trough and groom them for a stronger bond.',
  'Pasture grass': 'Cows and sheep can graze here from an adjacent plot.',
};
const fieldCategories = [
  'All',
  'Named varieties',
  ...new Set(crops.map((c) => c.family)),
  'Farm buildings',
  'Animals',
  'Flowers',
  'In season',
];
const defaultSection = { Pasture: 'Animals', Apiary: 'Flowers', Orchards: 'Orchard' };
const buildings = Object.keys(sites).filter((n) => !livestock[n]);
const seeds = crops.map((c) => c.name);
function choices(place, category, current) {
  if (!outdoors(place)) return buildings;
  if (category === 'All') return [...facilities, ...seeds];
  if (category === 'Named varieties') return nursery.map((n) => n.name);
  if (category === 'Farm buildings') return facilities.filter((n) => !livestock[n] && !flowers[n]);
  if (category === 'Animals') return Object.keys(livestock);
  if (category === 'Flowers') return Object.keys(flowers);
  if (category === 'Orchard')
    return ['Orchard', ...crops.filter((c) => c.orchard).map((c) => c.name)];
  return crops
    .filter((c) => (category === 'In season' ? c.season === current : c.family === category))
    .map((c) => c.name);
}
function Catalogue({ farm, place, act, focusName, index }) {
  const [query, search] = useState(focusName || ''),
    [group, change] = useState(focusName ? 'All' : defaultSection[place] || 'All');
  const garden = outdoors(place);
  const items = choices(place, group, season(farm.day)).filter((n) => matches(n, query));
  return (
    <>
      <h3>{garden ? 'Plant or build' : 'Build here'}</h3>
      {garden && <Rotation {...{ farm, place, index }} />}
      <Search
        value={query}
        set={search}
        placeholder={garden ? 'Search crops and buildings' : 'Find a building'}
      />
      {garden && <Pick label="Show" options={fieldCategories} selected={group} onChange={change} />}
      <Pages data={items} size={8} empty="Try a different name or choose All.">
        {(list) => (
          <div className="hs-choices">
            {list.map((name) => {
              const crop = seedBank[name];
              return (
                <button key={name} onClick={() => act({ type: 'put', name })}>
                  {crop && <SeedPicture name={name} />}
                  {name}
                  {crop && <SeedLabel {...{ farm, place, index, name }} />}
                </button>
              );
            })}
          </div>
        )}
      </Pages>
    </>
  );
}
function Crop({ farm, place, index, act, cell, perks }) {
  const seed = seedBank[cell.crop];
  const state = growth(farm, index, place);
  const ripe = ready(cell);
  return (
    <>
      <p>
        {seed.orchard ? 'Orchard tree' : seed.family === 'Summer' ? 'Summer crops' : seed.family} ·{' '}
        {seasons[seed.season]} bonus
      </p>
      <progress aria-label="Growth" value={Math.min(cell.age, seed.days)} max={seed.days} />
      <p>
        {ripe ? 'Ready to pick' : seed.days - cell.age + ' growth left'} · Soil {cell.soil}/3 ·{' '}
        {state.watered ? 'Watered' : 'Dry'}
        {state.protectedBed ? ' · Under glass' : ''}
        {cell.pollinated ? ' · Pollinated' : ''}
        {cell.pest ? ' · Pests' : ''}
      </p>
      <button className="hs-primary" onClick={() => act({ type: 'care' })}>
        {ripe
          ? 'Harvest ' + yieldOf(cell, farm.day, perks)
          : cell.pest
            ? 'Remove pests and water'
            : 'Water plot'}
      </button>
      {!ripe && <BedTools {...{ farm, place, index, cell, act }} />}
      {!ripe && (
        <button disabled={!farm.compost || cell.soil >= 3} onClick={() => act({ type: 'compost' })}>
          Add compost · {farm.compost} left
        </button>
      )}
    </>
  );
}
function FarmBuilding({ farm, place, index, cell, act, navigate, change }) {
  const id = cell.item;
  const { trough, shelter, graze } = growth(farm, index, place);
  const cared = cell.brushed === farm.day;
  const animal = Boolean(livestock[id]);
  const grazes = graze && id !== 'Hen';
  const scraps = Object.keys(farm.crops).filter((name) => seedBank[name] && farm.crops[name] > 0);
  const [spare, setSpare] = useState('');
  return (
    <>
      <p>
        {help[id] || (flowers[id] ? 'Flowers feed bees. Snip a few petals for dye each day.' : '')}
      </p>
      {cell.output > 0 && (
        <button className="hs-primary" onClick={() => act({ type: 'care' })}>
          Collect {goods(cell)} × {cell.output}
        </button>
      )}
      <SeasonStation {...{ farm, place, index, cell, act }} />
      {animal && (
        <>
          <p>
            {cell.fed ? 'Fed' : grazes ? 'Grazing' : 'Ready for feed'} · Bond {cell.bond || 0}/10 ·{' '}
            {cared ? 'Groomed' : 'Needs brushing'}
          </p>
          <progress aria-label="Bond" value={cell.bond || 0} max={10} />
          <p>
            {trough ? 'Water available' : 'Needs a trough'} ·{' '}
            {shelter ? 'Sheltered' : 'Needs shelter'}
          </p>
          <button disabled={cared} onClick={() => act({ type: 'brush' })}>
            Groom {id.toLowerCase()}
          </button>
          {!cell.output && !cell.fed && !grazes && (
            <>
              <small>Feed one portion</small>
              <div className="hs-row">
                {feedOptions[id].map((name) => (
                  <button
                    key={name}
                    disabled={!farm.crops[name]}
                    onClick={() => act({ type: 'care', name })}
                  >
                    {name} · {farm.crops[name] || 0}
                  </button>
                ))}
              </div>
            </>
          )}
        </>
      )}
      {id === 'Orchard' && <FruitTree {...{ farm, place, index, cell, act }} />}
      {axisType(id) && <Gate {...{ cell, act, change }} />}
      {id === 'Hive' && (
        <>
          <Nectar {...{ farm, place, index, cell, act }} />
          <button disabled={cared} onClick={() => act({ type: 'brush' })}>
            {cared ? 'Tended today' : 'Tend hive for extra honey'}
          </button>
          <button onClick={() => navigate('Workshop', 'Collections', null, 'Honey')}>
            Honey collection
          </button>
        </>
      )}
      {id === 'Worm bed' && (
        <>
          {cell.loaded ? (
            <p>Full. Come back tomorrow.</p>
          ) : scraps.length ? (
            <div className="hs-form">
              <Pick
                label="Compost"
                options={scraps}
                selected={scraps.includes(spare) ? spare : scraps[0]}
                onChange={setSpare}
              />
              <button
                onClick={() =>
                  act({ type: 'mulch', name: scraps.includes(spare) ? spare : scraps[0] })
                }
              >
                Add one harvest
              </button>
            </div>
          ) : (
            <p>Grow a spare harvest first.</p>
          )}
        </>
      )}
      {flowers[id] && (
        <button disabled={cell.gathered === farm.day} onClick={() => act({ type: 'snip' })}>
          {cell.gathered === farm.day
            ? 'Snipped today'
            : 'Gather petals' +
              (id === 'Herb border' ? ' and mint' : id === 'Sunflowers' ? ' and seeds' : '')}
        </button>
      )}
    </>
  );
}
function Foraging({ farm, cell, act, navigate, onActivity, gallerySite }) {
  const source = forageAt(cell, farm.day);
  const next = Object.entries(farm.Wilds).find(
    ([, c]) => c !== cell && !forageAt(c, farm.day)?.taken
  );
  const gathered = Object.values(farm.Wilds).filter((c) => c.gathered === farm.day).length;
  return (
    <>
      <h3>{cell?.item || 'A quiet path'}</h3>
      {gallerySite != null && onActivity && (
        <div className="hs-form">
          <small>
            Gather here to keep a print for the museum. All the food stays in your pantry.
          </small>
          <button onClick={() => onActivity('nature', 'cabinets')}>Back to six windows</button>
        </div>
      )}
      <p>
        {gathered} / {Object.keys(farm.Wilds).length} visited today. Food changes with the season.
        Patches replenish after a night’s rest.
      </p>
      {source && (
        <button
          className="hs-primary"
          disabled={source.taken}
          onClick={() => act({ type: 'forage' })}
        >
          {source.taken ? 'Gathered today' : 'Gather ' + describe(source.reward)}
        </button>
      )}
      {next && (
        <button onClick={() => navigate('Wilds', null, +next[0])}>Next · {next[1].item}</button>
      )}
      <button onClick={() => navigate('Workshop', 'Materials')}>See materials</button>
    </>
  );
}
function FarmRound({ farm, place, index, navigate, harvest, act }) {
  const picked =
    harvest?.place === place && harvest.index === index && farm.crops[harvest.name]
      ? harvest.name
      : null;
  const problems = [],
    ripe = [];
  const order = [place, ...plots.filter((p) => p !== place && p !== 'Wilds')];
  for (const field of order)
    for (const [i, c] of Object.entries(farm[field])) {
      if (field === place && +i === index) continue;
      const target = { field, i: +i };
      if (c.pest) problems.push(target);
      if (ready(c) || c.output) ripe.push(target);
    }
  const next = problems[0] || ripe[0];
  if (!picked && !next) return null;
  return (
    <div className="hs-round hs-form">
      {picked && (
        <div className="hs-row">
          {picked === 'Wool' ? (
            <button onClick={() => navigate('Workshop', 'Make supplies', null, 'Spin wool')}>
              Spin wool
            </button>
          ) : (
            <button onClick={() => navigate('Kitchen', 'Cookbook', null, picked)}>
              Cook with {picked.toLowerCase()}
            </button>
          )}
          {!harvest?.batch && !farm[place][index] && seedBank[picked] && (
            <button onClick={() => act({ type: 'put', name: picked })}>Replant</button>
          )}
        </div>
      )}
      {next && (
        <>
          <p>
            {problems.length ? problems.length + ' with pests · ' : ''}
            {ripe.length} other {ripe.length === 1 ? 'plot' : 'plots'} ready
          </p>
          <button onClick={() => navigate(next.field, 'Collect', next.i)}>
            {problems.length ? 'Pest care' : 'Next harvest'} · {plotLabels[next.field]} {next.i + 1}
          </button>
        </>
      )}
    </div>
  );
}
export function FarmEditor(props) {
  const { place, farm, index, act, startMove, interact, action } = props;
  const cell = farm[place][index];
  if (place === 'Wilds') return <Foraging cell={cell} {...props} />;
  const garden = outdoors(place);
  return (
    <>
      {!cell && garden && <FarmRound {...props} />}
      {!cell ? (
        <Catalogue {...props} />
      ) : (
        <>
          <h3>{cell.crop || cell.item}</h3>
          <Arabic name={cell.crop || cell.tree || cell.item} />
          {cell.crop ? (
            <Crop cell={cell} {...props} />
          ) : garden ? (
            <FarmBuilding key={index} cell={cell} {...props} />
          ) : (
            <>
              {action.note && <p>{action.note}</p>}
              {!action.edit && (
                <button className="hs-primary" onClick={interact}>
                  {action.label}
                </button>
              )}
            </>
          )}
          <div className="hs-row">
            <button onClick={startMove}>Move</button>
            <button onClick={() => act({ type: 'clear' })}>
              {cell.crop ? 'Uproot' : livestock[cell.item] ? 'Return to herd' : 'Remove'}
            </button>
          </div>
        </>
      )}
      {cell && garden && <FarmRound {...props} />}
      {!garden && <Styles {...props} />}
    </>
  );
}
