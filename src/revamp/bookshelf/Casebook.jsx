import { useState, useEffect } from 'react';
import { Reading } from './Page.jsx';
import { chaptersSoFar, flipPin, promptFor } from './casebook.js';

function Compare({ t, pins, setPins, at, furthest, fold }) {
  const [sample, preview] = useState(at);
  const last = chaptersSoFar(t, furthest);
  const p = t.pages[sample],
    h = p.chapter;
  const saved = pins.includes(sample);
  const full = pins.length === 3;
  function toggle(n) {
    setPins((held) => flipPin(t, held, n, furthest));
  }
  return (
    <section className="ls-clips ls-bank" aria-label="Reading notes">
      <p>{promptFor(t)}</p>
      <small>
        Keep up to three pages until you close this book. These notes leave your ribbon in place.
      </small>
      <div className="ls-row">
        <select
          aria-label="Chapter to compare"
          value={h.index}
          onChange={(e) => preview(last[Number(e.target.value)].start)}
        >
          {last.map((ch) => (
            <option key={ch.index} value={ch.index}>
              {ch.index + 1} · {ch.name}
            </option>
          ))}
        </select>
        <select
          aria-label="Page to compare"
          value={p.within}
          onChange={(e) => preview(h.start + Number(e.target.value))}
        >
          {Array.from({ length: last[h.index].count }, (_, i) => (
            <option value={i} key={i}>
              Page {i + 1}
            </option>
          ))}
        </select>
        {at !== sample && (
          <button data-nav onClick={() => preview(at)}>
            Current page
          </button>
        )}
      </div>
      {!saved && (
        <>
          <button data-nav disabled={full} onClick={() => toggle(sample)}>
            Pin this page
          </button>
          {full && <small> Unpin a page to make room.</small>}
        </>
      )}
      <Reading key={sample} line={p.pair} t={t} />
      <div className="ls-row">
        {pins.map((n, i) => {
          const { chapter, within } = t.pages[n];
          return (
            <button
              type="button"
              data-nav
              aria-pressed={n === sample}
              onClick={() => preview(n)}
              key={n}
            >
              {i + 1} · Ch {chapter.index + 1}, p {within + 1}
            </button>
          );
        })}
        {saved && (
          <button data-nav onClick={() => toggle(sample)}>
            Unpin this page
          </button>
        )}
      </div>
      <button data-nav onClick={fold}>
        Back to the text
      </button>
    </section>
  );
}

export default function Casebook({ t, at, furthest }) {
  const [pins, setPins] = useState([]);
  const [open, show] = useState(false);
  useEffect(() => show(false), [at]);
  const current = t.pages[at]?.pair ? at : t.pages[at - 1]?.pair ? at - 1 : at - 2;
  return (
    <>
      <button className="ls-compare" data-nav aria-expanded={open} onClick={() => show(!open)}>
        {open ? 'Fold notes' : 'Case notes'}
        {pins.length ? ' · ' + pins.length + '/3' : ''}
      </button>
      {open && (
        <Compare
          key={at}
          {...{ t, pins, setPins, at: current, furthest }}
          fold={() => show(false)}
        />
      )}
    </>
  );
}
