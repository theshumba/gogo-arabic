import { JoineryStudio } from './JoineryStudio.jsx';
import { joineryCount } from './joinery.js';
import { suiteCount } from './suites.js';
import { SuiteBuilder } from './SuiteBuilder.jsx';
import { useState } from 'react';
import { FurnitureShelf, Stored } from './RoomEditor.jsx';
import { Tabs, Search, Pick, Pages, matches, Quantities, Arabic } from './Common.jsx';
import { tasks, entries, materialPrices, covers, describe } from './workshop.js';
import { stationIn, bonusReady } from './rooms.js';
import { wildNodes } from './gardens.js';
import { roomLabels, designs, recipes } from './catalog.js';

const stations = [...new Set(tasks.map((t) => t.station))];
const sections = [
  'Make supplies',
  'Materials',
  'Furniture',
  'Joinery',
  'Room sets',
  'Stored',
  'Collections',
];
const getJob = (key) => tasks.find((t) => t.name === key);
function MakeSupplies({ farm, act, task, setTask, navigate }) {
  const [station, setStation] = useState(getJob(task)?.station || 'All stations');
  const list = tasks.filter((t) => station === 'All stations' || t.station === station);
  const current = list.find((t) => t.name === task) || list[0];
  const where = stationIn(farm, current.station);
  const bonus = bonusReady(farm, current);
  const ready = covers(farm.materials, current.uses) && covers(farm.crops, current.food);
  const item = Object.keys({ ...current.makes, ...current.produce })[0];
  return (
    <div className="hs-split">
      <section className="hs-form">
        <Pick
          label="Tools"
          options={['All stations', ...stations]}
          selected={station}
          onChange={setStation}
        />
        <Pages data={list} size={8}>
          {(data) => (
            <div className="hs-recipes">
              {data.map((t) => (
                <button key={t.name} aria-pressed={t === current} onClick={() => setTask(t.name)}>
                  <strong>{t.name}</strong>
                  <small>
                    {t.station} · {describe({ ...t.makes, ...t.produce })}
                  </small>
                </button>
              ))}
            </div>
          )}
        </Pages>
      </section>
      <section className="hs-ticket hs-form">
        <small>
          {current.station} · {farm.projects[current.name] || 0} made
        </small>
        <h3>{current.name}</h3>
        <Quantities
          stock={{ ...farm.materials, ...farm.crops }}
          need={{ ...current.uses, ...current.food }}
        />
        <p>Produces {describe({ ...current.makes, ...current.produce })}.</p>
        <p>
          {where
            ? where.label +
              ' in the ' +
              roomLabels[where.place].toLowerCase() +
              (bonus ? ' adds an extra ' + item + ' today.' : ' has given its bonus today.')
            : 'Set up a ' +
              current.station.toLowerCase() +
              ' station at home for one extra item each day.'}
        </p>
        <button
          className="hs-primary"
          disabled={!ready}
          onClick={() => act({ type: 'refine', name: current.name })}
        >
          Make {item.toLowerCase()}
        </button>
        <div className="hs-row">
          <button onClick={() => navigate('Wilds')}>Gather supplies</button>
          <button onClick={() => navigate('Market', 'Buy')}>Buy groceries</button>
        </div>
      </section>
    </div>
  );
}

function Materials({ farm, act, navigate, make }) {
  return (
    <>
      <p>Walk the foraging path each day or buy what you need. A tended hive supplies beeswax.</p>
      <div className="hs-stock hs-materials">
        {entries(materialPrices).map(([name, price]) => {
          const task = tasks.find((t) => t.makes[name]);
          const node = Object.keys(wildNodes).find((k) => wildNodes[k].materials?.[name]);
          const index = Object.keys(farm.Wilds).find((k) => farm.Wilds[k].item === node);
          return (
            <div key={name}>
              <strong>
                {name} × {farm.materials[name] || 0}
              </strong>
              <div className="hs-row">
                {task ? (
                  <button onClick={() => make(task.name)}>{task.name}</button>
                ) : name === 'Beeswax' ? (
                  <button onClick={() => navigate('Apiary')}>Tend bees</button>
                ) : (
                  <button onClick={() => navigate('Wilds', null, +index)}>{node}</button>
                )}
                <button disabled={price > farm.coins} onClick={() => act({ type: 'buy', name })}>
                  Buy · {price}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Collections({ farm, focusName }) {
  const [section, pick] = useState(focusName === 'Honey' ? 'Honey' : 'Harvest'),
    [query, search] = useState('');
  const albums = {
    Harvest: farm.harvested,
    Foraging: farm.gathered,
    Honey: farm.blossoms,
    Workshop: farm.projects,
    Meals: farm.prepared,
    'Kitchen rounds': farm.mastered,
    Served: farm.served,
    'Quiet moments': farm.moments,
  };
  const collected = entries(albums[section]);
  const totals = {
    Meals: recipes.length,
    Foraging: Object.keys(wildNodes).length,
    Workshop: designs.length + tasks.length + suiteCount + joineryCount,
  };
  const count = totals[section] ? ' of ' + totals[section] : '';
  return (
    <>
      <div className="hs-row">
        <Pick
          label="Collections"
          options={Object.keys(albums)}
          selected={section}
          onChange={(v) => {
            pick(v);
            search('');
          }}
        />
        <Search value={query} set={search} placeholder="Find a discovery" />
      </div>
      <p>
        {collected.length}
        {count} recorded. Quiet moments show the last day you stopped there.
      </p>
      <Pages
        data={collected.filter(([n]) => matches(n, query))}
        size={12}
        empty="Discoveries appear here as you play."
      >
        {(data) => (
          <div className="hs-stock">
            {data.map(([name, n]) => (
              <div key={name}>
                <strong>{name}</strong>
                <span>{section === 'Quiet moments' ? 'Day ' + n : '× ' + n}</span>
                <Arabic name={name} />
              </div>
            ))}
          </div>
        )}
      </Pages>
    </>
  );
}
export default function Workshop(props) {
  const { farm, section } = props;
  const [page, pick] = useState(sections.includes(section) ? section : 'Make supplies');
  const [task, setTask] = useState(
    getJob(props.focusName)?.name || tasks.find((t) => t.station === section)?.name
  );
  const make = (name) => {
    setTask(name);
    pick('Make supplies');
  };
  return (
    <>
      <Tabs options={sections} chosen={page} pick={pick} label="Workshop" />
      {page === 'Joinery' ? (
        <JoineryStudio {...props} craft />
      ) : page === 'Room sets' ? (
        <SuiteBuilder {...props} craft />
      ) : page === 'Make supplies' ? (
        <MakeSupplies {...props} {...{ task, setTask }} />
      ) : page === 'Materials' ? (
        <Materials {...props} make={make} />
      ) : page === 'Furniture' ? (
        <div className="hs-worktable hs-form">
          <FurnitureShelf {...props} craft />
        </div>
      ) : page === 'Stored' ? (
        <Stored {...props} />
      ) : (
        <Collections farm={farm} focusName={props.focusName} />
      )}
    </>
  );
}
