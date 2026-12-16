import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { jobs } from './occupations.js';
import { chapters } from './catalogue.js';
import { guilds } from './guilds.js';
import { keepsake } from './keepsakes.js';
import { wordForStory, collected } from './souvenirs.js';
export function Miniature({ id }) {
  const ref = useRef(null);
  useEffect(() => {
    const g = ref.current?.getContext('2d');
    if (!g) return;
    g.clearRect(0, 0, 16, 16);
    keepsake(g, id);
  }, [id]);
  return <canvas className="ws-mini" width="16" height="16" ref={ref} aria-hidden="true" />;
}
function Shelf({ state, act, d }) {
  const [guild, select] = useState(d.job.district);
  const [id, change] = useState(d.story.id);
  const shelf = state.shelf || [];
  const own = collected(state.books, id);
  const j = jobs[Math.floor(id / 3)],
    spec = id % 3;
  const pinned = shelf.includes(id);
  const term = WORDS[wordForStory(j, spec)];
  const item = chapters[id];
  const here = id === d.story.id;
  const shown = chapters.filter((c) => jobs[Math.floor(c.id / 3)].district === guild);
  return (
    <div className="cr-stack">
      <p>Finish three chapters for a keepsake. Choose three to hang in every workshop.</p>
      {!!shelf.length && (
        <div className="cr-row">
          {shelf.map((n) => (
            <button
              key={n}
              className="ws-mark"
              onClick={() => {
                change(n);
                select(jobs[Math.floor(n / 3)].district);
              }}
            >
              <Miniature id={n} /> {chapters[n].title}
            </button>
          ))}
        </div>
      )}
      <select
        aria-label="Keepsake district"
        value={guild}
        onChange={(e) => {
          const district = Number(e.target.value);
          select(district);
          change(jobs.find((j) => j.district === district).index * 3);
        }}
      >
        {guilds.map((name, i) => (
          <option key={i} value={i}>
            {name}
          </option>
        ))}
      </select>
      <div className="ws-case">
        {shown.map((c) => {
          const earned = collected(state.books, c.id);
          return (
            <button
              key={c.id}
              aria-pressed={c.id === id}
              title={c.title}
              aria-label={c.title + (earned ? ' · Collected' : ' · Not yet collected')}
              onClick={() => change(c.id)}
            >
              {earned ? <Miniature id={c.id} /> : c.id + 1}
            </button>
          );
        })}
      </div>
      <small>
        {j.title} · {j.specs[spec]}
      </small>
      <strong>{item.title}</strong>
      <p>{own ? item.outcome : item.requests[0]}</p>
      <p className="ws-word">
        <b lang="ar" dir="rtl">
          {term.ar}
        </b>
        {term.tr} · {term.en}
      </p>
      {own && (
        <button onClick={() => act('shelf', id)} disabled={!pinned && shelf.length >= 3}>
          {pinned
            ? 'Take off the wall'
            : shelf.length >= 3
              ? 'Take one down to make space'
              : 'Hang in the workshop'}
        </button>
      )}
      {!here && (
        <button onClick={() => act('take', { career: j.index, focus: spec })}>
          Visit {j.title} · {j.specs[spec]}
        </button>
      )}
    </div>
  );
}
export function Cabinet(props) {
  const [open, reveal] = useState(false);
  const n = chapters.filter((c) => collected(props.state.books, c.id)).length;
  return (
    <details className="ws-dossier" onToggle={(e) => reveal(e.currentTarget.open)}>
      <summary>
        Keepsakes · {n}/{chapters.length}
      </summary>
      {open && <Shelf {...props} />}
    </details>
  );
}
