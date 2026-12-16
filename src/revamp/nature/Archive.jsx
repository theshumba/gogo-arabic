import { surveyZone, waters, habitats } from './beds.js';
import { useState } from 'react';
import { SPECIES } from './catalogue.js';
import { sites, gear, poles, baits, sizeBand, primeTide, track, displayFish } from './field.js';
import { insectKind, insectRecords, insectRoute, followBug } from './insects.js';
import { FieldWord } from './FieldWords.jsx';
import { keep, plantNames } from './wildlife.js';
import { tankNames, selectedTank } from './aquarium.js';

export function SwitchTank({ s, save }) {
  return (
    <label>
      Aquarium{' '}
      <select
        value={s.reserve.tankIndex}
        onChange={(e) => save(keep(s, { tankIndex: Number(e.target.value) }))}
      >
        {tankNames.map((name, i) => (
          <option value={i} key={name}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Archive({ state: s, save, go }) {
  const [query, search] = useState(''),
    [filter, show] = useState('All'),
    [bugs, studyBugs] = useState(false),
    [bed, area] = useState(-1),
    [region, choose] = useState(-1);
  const list = bugs ? insectRecords : SPECIES;
  const results = list
    .map(([name, latin], id) => {
      const route = bugs ? insectRoute(id) : gear(id);
      return { name, latin, id, route, seen: bugs ? s.bugs.includes(id) : !!s.guide[id] };
    })
    .filter(({ name, latin, id, seen, route }) => {
      if (!bugs && bed !== -1 && bed !== surveyZone(id)) return false;
      if (region !== -1 && region !== route.site) return false;
      if (!(name + ' ' + (latin || '')).toLowerCase().includes(query.trim().toLowerCase()))
        return false;
      return (
        filter === 'All' ||
        (filter === 'Recorded' && seen) ||
        (filter === 'Missing' && !seen) ||
        (filter === 'Trophies' && s.guide[id]?.trophy) ||
        (bugs ? filter === insectKind(id) : filter === sizeBand(s.guide[id]?.best) && seen)
      );
    });
  const tank = selectedTank(s);
  return (
    <>
      <div className="fg-row">
        <button
          aria-pressed={!bugs}
          onClick={() => {
            studyBugs(false);
            show('All');
            search('');
          }}
        >
          Fish · {Object.keys(s.guide).length}/{SPECIES.length}
        </button>
        <button
          aria-pressed={bugs}
          onClick={() => {
            studyBugs(true);
            show('All');
            search('');
          }}
        >
          Insects · {s.bugs.length}/{insectRecords.length}
        </button>
        <FieldWord id={bugs ? 'zahra' : 'samaka'} />
      </div>
      {s.reserve.cup ? (
        <p>Finish your cup at the shore before following an entry.</p>
      ) : (
        <p>
          {bugs
            ? 'Follow an insect to the right station. Its garden plant makes the catch easier.'
            : 'Follow a fish to set the station, rod and bait. Lift near the centre for a trophy.'}
        </p>
      )}
      <div className="fg-row">
        <input
          aria-label="Find species"
          type="search"
          placeholder="Search both names"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <select aria-label="Show species" value={filter} onChange={(e) => show(e.target.value)}>
          {[
            'All',
            'Missing',
            'Recorded',
            ...(bugs ? ['Bee', 'Butterfly', 'Scarab'] : ['Trophies', 'Small', 'Medium', 'Large']),
          ].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </div>
      <div className="fg-row">
        <select
          aria-label="Filter by station"
          value={region}
          onChange={(e) => choose(Number(e.target.value))}
        >
          <option value={-1}>All stations</option>
          {sites.map((name, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
        {!bugs && (
          <select
            aria-label="Filter survey habitat"
            value={bed}
            onChange={(e) => area(Number(e.target.value))}
          >
            <option value={-1}>All habitats</option>
            {habitats.map((v, i) => (
              <option value={i} key={v}>
                {v}
              </option>
            ))}
          </select>
        )}
        {!bugs && <SwitchTank s={s} save={save} />}
        <small>{results.length} found</small>
      </div>
      <div className="fg-list" key={[filter, query, region, bed, bugs].join()}>
        {!results.length && <p>No matches. Try another name or filter.</p>}
        {results.map(({ id, name, latin, route, seen }) => {
          const entry = bugs ? s.reserve.bugLog[id] : s.guide[id];
          return (
            <div key={id} className="fg-entry">
              <div>
                <strong>{name}</strong> {latin && <i>{latin}</i>}
                <small>
                  {sites[route.site]} ·{' '}
                  {bugs
                    ? insectKind(id) + ' · ' + plantNames[route.plant]
                    : [
                        waters(id)[0],
                        poles[route.pole],
                        baits[route.bait],
                        primeTide(id) + ' tide',
                      ].join(' · ')}
                </small>
                {seen && (
                  <small>
                    {entry
                      ? entry.count +
                        ' recorded · Best ' +
                        entry.best +
                        (bugs ? ' / 100' : ' marks · ' + sizeBand(entry.best)) +
                        (entry.trophy ? ' · Trophy' : '')
                      : 'Recorded'}
                  </small>
                )}
              </div>
              <div className="fg-actions">
                {!bugs && entry && (
                  <button onClick={() => save(displayFish(s, id))}>
                    {tank.includes(id) ? 'Hide' : 'Display'}
                  </button>
                )}
                <button
                  disabled={!!s.reserve.cup}
                  onClick={() => {
                    save(bugs ? followBug(s, id) : track(s, id));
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
        {bugs
          ? 'Butterfly and scarab names from UKBMS and UK Beetle Recording. The first four entries are bee groups.'
          : 'Names from the US FDA Seafood List.'}{' '}
        Marks, locations and preferences are game rules.
      </p>
    </>
  );
}
