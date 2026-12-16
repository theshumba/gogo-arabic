import { useState } from 'react';
import { countMarks, worlds, siteFor, travel } from '../routes.js';
import { clusters } from '../regions.js';
import { record } from './local.js';
import { memories } from './memories.js';
import { Tile } from './Tasks.jsx';
import { Token } from '../FieldWords.jsx';

const progress = [
  'Meet the keeper',
  'Find the first workshop',
  'Bring the pieces to the menders',
  'Rebuild the picture',
  'Return another day',
  'Read the reply',
];
export default function Album({ st, go }) {
  const current = worlds[siteFor(st.site).world];
  const [area, change] = useState(current.c),
    [number, choose] = useState(current.id);
  const data = worlds.map((w) => record(st, w));
  const waiting = worlds.filter((w) => data[w.id].stage === 4 && st.turn > data[w.id].day);
  const complete = data.filter((r) => r.stage === 5).length;
  const rows = area === 12 ? waiting : worlds.slice(area * 25, area * 25 + 25);
  const w = worlds[number],
    m = memories[number],
    r = data[number];
  const route =
    w.sites.find((s) => r.held & (1 << s.v)) ||
    w.sites.find((s) => !(r.sealed & (1 << s.v))) ||
    w.sites[0];
  const stamps = travel.filter((_, i) => st.passages?.[number] & (1 << i)).map(([name]) => name);
  function pick(c) {
    change(c);
    choose(c === 12 ? (waiting[0]?.id ?? current.id) : c * 25);
  }
  return (
    <details className="eq-album">
      <summary>
        Wall album · {complete}/300 replies · {waiting.length} waiting
      </summary>
      <p>
        {data.filter((d) => d.choice).length} walls repaired ·{' '}
        {data.reduce((n, d) => n + countMarks(d.sealed), 0)}/1,280 care calls
      </p>
      <div className="ex-actions">
        <select
          aria-label="Wall album region"
          value={area}
          onChange={(e) => pick(Number(e.target.value))}
        >
          {clusters.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
          <option value={12}>Replies waiting ({waiting.length})</option>
        </select>
      </div>
      <div className="eq-collection">
        {rows.map((target) => {
          const d = data[target.id];
          return (
            <button
              key={target.id}
              aria-pressed={number === target.id}
              aria-label={memories[target.id].name + ' in ' + target.name}
              onClick={() => choose(target.id)}
            >
              {d.stage >= 4 ? <Tile world={target} /> : <span>{1 + (target.id % 25)}</span>}
            </button>
          );
        })}
      </div>
      {!rows.length ? (
        <small>No letters waiting today.</small>
      ) : (
        <>
          <div className="eq-sign">
            <Tile world={w} large />
            <div>
              <strong>{m.name}</strong>
              <br />
              {m.host}
              <br />
              {w.name}
            </div>
          </div>
          <p>
            {r.stage === 4 && st.turn > r.day ? 'A reply is waiting today.' : progress[r.stage]} ·{' '}
            {countMarks(r.sealed)}/{w.sites.length} care calls
          </p>
          {r.choice > 0 && <Token id={m.word} show />}
          {r.stage === 5 && <p>“{m.reply}”</p>}
          {stamps.length > 0 && <p>Travel stamps · {stamps.join(', ')}</p>}
          <button className="primary" onClick={() => go(current === w ? siteFor(st.site) : route)}>
            Return to {m.name}
          </button>
        </>
      )}
    </details>
  );
}
