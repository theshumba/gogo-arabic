import { useState, useEffect, useRef } from 'react';
import { siteFor, worlds } from '../routes.js';
import { profiles } from './families.js';
import { specimen } from './cabinet.js';
import { nextStep } from './log.js';

export function Picture({ profile }) {
  const image = useRef(null);
  useEffect(() => {
    image.current.getContext('2d').drawImage(specimen(profile), 0, 0);
  }, [profile]);
  return (
    <canvas className="erx-specimen" aria-label={profile.find} ref={image} width="64" height="64" />
  );
}
const tasks = {
  L: 'Read the marks',
  C: 'Work the terrace',
  D: 'Excavate',
  U: 'Follow the stones',
  O: 'See the keeper',
  V: 'Open the vault',
};
function description(s, r, turn) {
  const family = profiles.get(worlds[s.world].type);
  const goal = nextStep(r, turn);
  const title = r.cared
    ? r.stamp === 15
      ? 'All four seasons filed'
      : 'Filed · optional seasonal work'
    : goal === 'L' && r.choice
      ? 'Inspect the work'
      : tasks[goal];
  return { family, site: s, id: s.id, r, title };
}
export function Collection({ st, go }) {
  const rows = Object.entries(st.ranges || {})
    .filter(([id, r]) => Number.isInteger(r?.depth) && siteFor(id).id === id)
    .map(([id, r]) => description(siteFor(id), r, st.turn))
    .reverse();
  const [selection, choose] = useState(st.site);
  const seen = new Set(rows.filter((item) => item.r.depth >= 2).map((item) => item.family.name));
  if (!rows.length)
    return (
      <p>Find the survey walks in Field. Walk to the outpost and choose Beyond the outpost.</p>
    );
  const row = rows.find((item) => item.id === selection) || rows[0];
  const { site, r, family } = row;
  return (
    <details className="erx-book">
      <summary>
        Survey walks · {seen.size} of {profiles.size} illustrated finds
      </summary>
      <label>
        Choose a walk
        <select value={row.id} onChange={(e) => choose(e.target.value)}>
          {rows.map((item) => (
            <option key={item.id} value={item.id}>
              {item.site.name} · {item.title}
            </option>
          ))}
        </select>
      </label>
      <div className="erx-entry">
        {r.depth >= 2 && <Picture profile={family} />}
        <div>
          <b>
            {family.name} · {r.depth}/3 layers
          </b>
          {r.depth >= 2 ? (
            <p>
              You recorded {family.find}. {family.note}
            </p>
          ) : (
            <p>{family.objective}.</p>
          )}
          {r.returned && <p>{family.after}</p>}
        </div>
      </div>
      <p>
        Next · {row.title}.{' '}
        {st.backcountry !== site.id ? 'In Field, walk to Outpost and resume the survey.' : ''}
      </p>
      <button onClick={() => go(site)}>
        {site.id === st.site ? 'Open Field' : 'Plan travel to ' + worlds[site.world].name}
      </button>
    </details>
  );
}
