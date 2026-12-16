import { useEffect, useRef, useState } from 'react';
import { same } from '../country.js';
import { worlds, siteFor } from '../routes.js';
import { Clue } from '../FieldWords.jsx';
import { label, read, wordList, arabic } from '../inside/puzzles.js';
import { stamp } from './stamps.js';
import { bookOf, edition, pinned, prints, benefits } from './book.js';
import './postcards.css';

const arrows = { shamal: '↑', janub: '↓', sharq: '→', gharb: '←' };
function Print({ site, border }) {
  const canvas = useRef(null);
  const world = worlds[site.world];
  useEffect(() => {
    const mark = stamp(site, border);
    canvas.current.getContext('2d').drawImage(mark, 0, 0);
  }, [site, border]);
  return (
    <canvas
      width={88}
      height={60}
      ref={canvas}
      className="eb-stamp"
      aria-label={prints[world.c].title + ' · ' + world.name}
    />
  );
}
function Album({ st, send }) {
  const active = pinned(st);
  const entries = Object.keys(bookOf(st)).filter(
    (id) => siteFor(id).id === id && edition(st, id) >= 3
  );
  const [id, set] = useState(active?.site?.id || entries[0]);
  const site = siteFor(id),
    world = worlds[site.world],
    print = prints[world.c];
  const found = new Set(entries.map((k) => worlds[siteFor(k).world].c));
  if (!entries.length)
    return <p>Trace two labels. Take them to the field station for your first print.</p>;
  return (
    <>
      <div className="ex-kicker">
        {found.size}/12 designs · {entries.length} {entries.length === 1 ? 'print' : 'prints'}
      </div>
      <h3>{print.title}</h3>
      <Print site={site} border={edition(st, id) - 3} />
      <label>
        Printing office
        <select value={id} aria-label="Browse printed cards" onChange={(e) => set(e.target.value)}>
          {entries.map((k) => (
            <option key={k} value={k}>
              {worlds[siteFor(k).world].name} · {siteFor(k).name}
            </option>
          ))}
        </select>
      </label>
      <p>{print.shared}</p>
      <div className="eb-perk">{benefits[print.bonus]}</div>
      {active?.site.id === id ? (
        <button onClick={() => send('wear', null, 'Print unpinned.')}>Unpin this print</button>
      ) : (
        <button className="primary" onClick={() => send('wear', id, 'Pinned to your kit.')}>
          Pin this print
        </button>
      )}
      <details>
        <summary>District index</summary>
        {prints.map((row) => (
          <p key={row.c}>
            {found.has(row.c) ? '✓ ' : ''}
            {worlds[row.c * 25].cluster} · {row.title}
          </p>
        ))}
      </details>
    </>
  );
}
const phrase = (ids) => {
  const [noun, size, colour] = ids.map(label);
  return [size, colour, ids[0] === 'qarib' ? 'boat' : noun].join(' ');
};
function Arabic({ ids }) {
  return (
    <div className="eb-word">
      <bdi dir="rtl" lang="ar">
        {wordList(ids)}
      </bdi>
      <small>{ids.map(read).join(' ')}</small>
    </div>
  );
}
function Found({ stage, trace, entry, send }) {
  const [message, tell] = useState(''),
    [help, meaning] = useState(false);
  const first = stage === 0;
  return (
    <>
      <h3>{entry.title}</h3>
      <p>{first ? entry.first : entry.last}</p>
      <strong>
        {first
          ? 'Read the impression. Which label fits?'
          : 'Match the second label to this impression.'}
      </strong>
      {first ? <Arabic ids={trace.words} /> : <p>{phrase(trace.words)}</p>}
      {trace.choices.map(({ ids }, i) => (
        <button
          className="ef-option"
          key={i}
          onClick={() => {
            if (
              !send(
                'trace',
                i,
                first
                  ? 'First impression taken.'
                  : 'Both impressions saved. The press is at the field station.'
              )
            ) {
              tell(
                ids[1] !== trace.words[1] ? 'Look at the size again.' : 'Check the colour again.'
              );
            }
          }}
        >
          {first ? phrase(ids) : <Arabic ids={ids} />}
        </button>
      ))}
      {message && <p role="status">{message}</p>}
      <button className="ex-link" aria-pressed={help} onClick={() => meaning(!help)}>
        {help ? 'Hide glossary' : 'Look up the words'}
      </button>
      {help && <Clue tags={[...new Set(trace.choices.flatMap((o) => o.ids))]} />}
    </>
  );
}
function Bearings({ at, trace, walk, entry }) {
  const [assist, toggle] = useState(false);
  const index = trace.path.findIndex((p) => same(p, at));
  const next = trace.steps.find((s) => s.end > index);
  return (
    <>
      <h3>{entry.title}</h3>
      <p>
        Start at {trace.from.name}. Walk the lines from top to bottom. Each number counts squares in
        that direction.
      </p>
      {index < 0 && (
        <button className="primary" onClick={() => walk(trace.from)}>
          Begin at {trace.from.name}
        </button>
      )}
      <ol className="eb-steps">
        {trace.steps.map(({ id, n, end }, i) => {
          const done = end <= index;
          const selected = end === next?.end && index >= 0;
          return (
            <li
              key={i}
              className={done ? 'eb-walked' : ''}
              aria-current={selected ? 'step' : undefined}
            >
              <div>
                <bdi dir="rtl" lang="ar">
                  {arabic(id)}
                </bdi>
                <small>
                  {read(id)} {assist && arrows[id] + ' ' + label(id)}
                </small>
              </div>
              <div>
                <bdi dir="rtl" lang="ar">
                  {arabic('num_' + n)}
                </bdi>
                <small>
                  {read('num_' + n)} {assist && n}
                </small>
              </div>
              <span>{done ? '✓' : selected ? end - index + '/' + n : i + 1}</span>
            </li>
          );
        })}
      </ol>
      <button className="ex-link" aria-pressed={assist} onClick={() => toggle(!assist)}>
        {assist ? 'Hide reading help' : 'Show reading help'}
      </button>
      {assist && index >= 0 && next && (
        <button onClick={() => walk(trace.path[next.end])}>Follow this line</button>
      )}
    </>
  );
}
function Press({ board, entry, send }) {
  return (
    <>
      <h3>Choose the paper</h3>
      <p>
        Both labels fit the frame. Print one copy for your kit. The other goes to the keeper at{' '}
        {board.world.name}.
      </p>
      <div className="eb-pair">
        {['Linen', 'Night'].map((title, border) => (
          <button
            key={border}
            onClick={() =>
              send(
                'press',
                border,
                'Printed and pinned. Collect the remaining prints on this world for a second sample.'
              )
            }
          >
            <Print site={board.site} border={border} />
            {title}
          </button>
        ))}
      </div>
      <p>{benefits[entry.bonus]}</p>
      <small>
        Each print earns a sample. Pinned cards help in every district. Swap cards in your album.
      </small>
    </>
  );
}
export default function Postcards({ st, at, board, traces, walk, send }) {
  const [shelf, open] = useState(false);
  const current = edition(st),
    entry = prints[board.world.c];
  const carried = pinned(st);
  const show = current >= 3 || shelf;
  return (
    <>
      <div className="eb-header">
        <div className="ex-kicker">
          {show
            ? 'Pocket album'
            : current === 2
              ? 'Field press'
              : 'Impression ' + (current + 1) + ' of 2'}
        </div>
        {current < 3 && (
          <button className="ex-link" onClick={() => open(!shelf)}>
            {shelf ? 'Resume trail' : 'Pocket album'}
          </button>
        )}
      </div>
      {show ? (
        <Album st={st} send={send} />
      ) : current === 2 ? (
        same(board.inn, at) ? (
          <Press {...{ board, entry, send }} />
        ) : (
          <>
            <h3>Ready to print</h3>
            <p>
              Take both impressions to the station. The clerk has set out two kinds of paper for
              you.
            </p>
            <button className="primary" onClick={() => walk(board.inn)}>
              Walk to the press
            </button>
          </>
        )
      ) : same(at, traces[current].at) ? (
        <Found key={current} stage={current} trace={traces[current]} entry={entry} send={send} />
      ) : (
        <Bearings key={current} {...{ entry, walk, at }} trace={traces[current]} />
      )}
      {carried && !show && (
        <div className="ef-companion">
          Pinned · {carried.title}
          <br />
          {benefits[carried.bonus]}
        </div>
      )}
    </>
  );
}
