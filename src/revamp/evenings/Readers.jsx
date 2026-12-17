import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { READERS, readerLimit } from './serialLog.js';
import { readers, nextLeaf, locate } from './tales/readers/index.js';
import * as artwork from './art/readers.js';

function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
    </>
  );
}
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · The yellow pages · {book.number}
      /24
    </small>
  );
}
function Forecast({ file, book, send, meaning }) {
  return (
    <>
      <h3>On Warda’s white sheet</h3>
      <p>
        One of the writers lied. A mistake or a guess is different. Put a dot by this account to
        remember it or leave it clear. You’ll see your marks when you compare the pages. No names to
        share.
      </p>
      <Line line={book.topic} meaning={meaning} />
      <div className="ev-actions">
        <Key first onClick={() => send('flag', 1)}>
          Mark for another look
        </Key>
        <Key onClick={() => send('flag', 0)}>Leave clear</Key>
      </div>
      <small>{(file.dots ?? '').split('1').length - 1} marked so far</small>
    </>
  );
}
function Receipt({ book, file, meaning }) {
  return (
    <div className="ev-before">
      <small>
        Page {book.number} ·{' '}
        {file.dots[book.number - 1] === '1' ? 'Marked for another look' : 'Left clear'}
      </small>
      <Line line={book.topic} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, task, meaning, label }) {
  const n = file.marks.length,
    b = readers[n];
  const [selected, set] = useState(null);
  const prior = selected === null ? null : readers[selected];
  return (
    <>
      {task === 'Test the claim against the page' && (
        <div className="ev-before">
          <small>Reading {b.leaf + 1} · What did the writer actually say?</small>
          <Line line={b.source.line} meaning={meaning} />
        </div>
      )}
      {n > 0 && (
        <>
          <div className="ev-actions">
            <Key aria-expanded={!!prior} onClick={() => set(prior ? null : n - 1)}>
              Warda’s sheet · {n}/24
            </Key>
            {prior && label}
          </div>
          {prior && (
            <>
              <small>Read again · Your marks are private. Pick the number of a yellow page.</small>
              <div className="ev-actions">
                {readers.slice(0, n).map((r, i) => (
                  <Key key={r.id} aria-pressed={selected === i} onClick={() => set(i)}>
                    {r.number}
                    {file.dots[i] === '1' ? ' · Marked' : ''}
                  </Key>
                ))}
              </div>
              <Receipt book={prior} file={file} meaning={meaning} />
              <small>The claim</small>
              <Line line={prior.claim} meaning={meaning} />
              <small>Ruling</small>
              <Line line={prior.rating} meaning={meaning} />
              <div className="ev-before">
                <small>
                  {prior.title} · Reading {prior.leaf + 1}
                </small>
                <Line line={prior.source.line} meaning={meaning} />
              </div>
              <Key onClick={() => set(null)}>Close the sheet</Key>
            </>
          )}
        </>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const n = file.located ?? 0,
    limit = readerLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {n === limit ? 'Read the index' : 'Find a missing reference'} · {n}/{limit}
    </Key>
  ) : (
    <small>After four nights, fill the gaps in Basim’s index.</small>
  );
}
function Matching({ file, meaning, open, label, commit }) {
  const work = nextLeaf(file);
  const [look, set] = useState(null),
    [miss, warn] = useState(false),
    [hint, show] = useState(false);
  if (!work)
    return (
      <>
        <h3>{file.located === 24 ? 'A complete index' : 'The references are in place'}</h3>
        <div className="ev-actions">
          <Key first className="ev-primary" onClick={() => open('overview')}>
            Back to Basim
          </Key>
          {label}
        </div>
        <Ledger file={file} meaning={meaning} />
      </>
    );
  const { next, volume, cursor } = work;
  return (
    <>
      <small>
        Index · {cursor + 1} of {readerLimit(file)}
      </small>
      <h3>Which account contains this detail?</h3>
      <Line line={next.topic} meaning={meaning} />
      <p>
        Look inside any of these four accounts. When you find the passage, put its number in the
        index.
      </p>
      <div className="ev-actions">
        {label}
        <Key aria-expanded={hint} onClick={() => show(!hint)}>
          Show the reference
        </Key>
      </div>
      {hint && (
        <p>
          Look in {next.title}, on yellow page {next.number}.
        </p>
      )}
      <div className="ev-actions">
        {volume.map((b, i) => (
          <Key
            first={!i}
            key={b.id}
            aria-pressed={look === b}
            onClick={() => {
              warn(false);
              set(b);
            }}
          >
            {b.number} · {b.title}
            {file.dots[b.number - 1] === '1' ? ' · Marked' : ''}
          </Key>
        ))}
      </div>
      {look && (
        <>
          <div className="ev-before">
            <small>
              {look.title} · Reading {look.leaf + 1}
            </small>
            <Line line={look.source.line} meaning={meaning} />
          </div>
          {miss && (
            <p className="ev-message" role="status">
              That passage belongs under a different heading. Look for the detail in another
              account.
            </p>
          )}
          <Key
            className="ev-primary"
            onClick={() => {
              if (look !== next) {
                warn(true);
                return;
              }
              commit((old) => locate(old, cursor, look.number));
            }}
          >
            File page {look.number}
          </Key>
        </>
      )}
      <div className="ev-actions">
        <Key onClick={() => open('overview')}>Back to Basim</Key>
      </div>
    </>
  );
}

const tale = {
  id: READERS,
  nights: readers,
  artwork,
  Address,
  Forecast,
  Receipt,
  Ledger,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextLeaf(file)?.next.number ?? file.located ?? 1) - 1,
  intro:
    'The fortieth copy is gone. Basim opens one more, filled with the readers’ own accounts. One writer has lied. Keep a private list of pages to revisit, test statements against the writing and leave a line for the next reader.',
  closing: 'A single line below the dots',
};
export default function Readers(props) {
  return <Serial {...props} tale={tale} />;
}
