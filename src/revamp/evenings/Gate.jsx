import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { GATE, gateLimit } from './serialLog.js';
import { gate, nextGap, restore, reading } from './tales/gate/index.js';
import * as artwork from './art/gate.js';
function Address({ book }) {
  return (
    <small>
      {book.teller} · {artwork.composition(book.number, false).landmarks[0].name} · {book.number}/24
    </small>
  );
}
function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
    </>
  );
}
function Forecast({ book, file, send, meaning }) {
  const [hint, help] = useState(false),
    [miss, warn] = useState(false);
  const n = file.tray ?? 0;
  const change = (by) => {
    warn(false);
    send('stone', by);
  };
  function check(value) {
    warn(value !== book.target);
    send('count', value);
  }
  return (
    <>
      <h3>The counting board</h3>
      <p>
        Try this separate example. Use one pebble per item. Zero means none. If the words leave the
        number open, choose Unknown.
      </p>
      <Line line={book.problem} meaning={meaning} />
      <div className="ev-before" aria-live="polite">
        <strong>{n} of 30 pebbles</strong>
        <div aria-hidden="true">
          {Array.from({ length: 6 }, (_, j) => (
            <span key={j} style={{ whiteSpace: 'nowrap' }}>
              {Array.from({ length: 5 }, (_, i) => (5 * j + i < n ? '●' : '○')).join('')}{' '}
            </span>
          ))}
        </div>
      </div>
      <div className="ev-actions">
        {[1, 5, -1, -5].map((v) => (
          <Key key={v} first={v === 1} disabled={n + v < 0 || n + v > 30} onClick={() => change(v)}>
            {v > 0 ? 'Add ' : 'Remove '}
            {Math.abs(v)}
          </Key>
        ))}
        <Key disabled={!n} onClick={() => change(0)}>
          Clear
        </Key>
      </div>
      {miss && (
        <div className="ev-message" role="status">
          {book.reason}
        </div>
      )}
      <div className="ev-actions">
        <Key className="ev-primary" onClick={() => check(n)}>
          Record {n}
        </Key>
        <Key onClick={() => check(-1)}>Unknown</Key>
        <Key aria-expanded={hint} onClick={() => help(!hint)}>
          Show working
        </Key>
      </div>
      {hint && (
        <div className="ev-before">
          <p>
            {book.reason} {book.target < 0 ? 'Choose Unknown.' : 'Record ' + book.target + '.'}
          </p>
          <Line line={reading(book.target)} meaning={meaning} />
        </div>
      )}
    </>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>The separate example</small>
      <Line line={book.problem} meaning={meaning} />
      <Line line={reading(book.target)} meaning={meaning} />
      {meaning && <p>{book.reason}</p>}
    </div>
  );
}
function MatchingLink({ file, open }) {
  const n = file.restored ?? 0,
    limit = gateLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {n === limit ? 'Read the restored pages' : 'Mend a torn page'} · {n}/{limit}
    </Key>
  ) : (
    <small>After four nights, help Latif mend the torn pages.</small>
  );
}
function Matching({ file, open, meaning, label, commit }) {
  const work = nextGap(file);
  const [hint, show] = useState(false),
    [miss, warn] = useState(false),
    [chosen, set] = useState(null);
  const back = (
    <Key first={!work} onClick={() => open('overview')}>
      Back to the gate
    </Key>
  );
  if (!work)
    return (
      <>
        <h3>{file.restored === 24 ? 'The whole notebook is safe' : 'All the tears are mended'}</h3>
        <div className="ev-actions">
          {back}
          {label}
        </div>
        <div className="ev-actions">
          {gate.slice(0, file.restored).map((b, i) => (
            <Key key={b.id} aria-pressed={chosen === i} onClick={() => set(i)}>
              {b.number} · {b.teller}
            </Key>
          ))}
        </div>
        {chosen !== null && (
          <>
            <Line line={gate[chosen].pages[0]} meaning={meaning} />
            <Receipt book={gate[chosen]} meaning={meaning} />
          </>
        )}
      </>
    );
  const { options, page, cursor } = work;
  return (
    <>
      <small>
        Repair {cursor + 1} of {gateLimit(file)} · {page.teller} · {page.title}
      </small>
      <h3>Which strip fills the gap?</h3>
      <Line line={page.gap} meaning={meaning} />
      <div className="ev-actions">
        {label}
        <Key aria-expanded={hint} onClick={() => show(!hint)}>
          See the original
        </Key>
      </div>
      {hint && (
        <div className="ev-before">
          <Line line={page.pages[0]} meaning={meaning} />
        </div>
      )}
      {miss && (
        <div className="ev-message" role="status">
          That strip belongs on a different page. Read the words around the gap.
        </div>
      )}
      <div className="ev-cards">
        {options.map((b, i) => (
          <Key
            first={!i}
            key={b.id}
            className="ev-end"
            onClick={() => {
              if (b !== page) {
                warn(true);
                return;
              }
              commit((old) => restore(old, cursor, b.number));
            }}
          >
            <Arabic>{b.quote.ar}</Arabic>
            {meaning && <small>{b.quote.en}</small>}
          </Key>
        ))}
      </div>
      {back}
    </>
  );
}
const tale = {
  id: GATE,
  nights: gate,
  hosts: 'Latif and Ilyas',
  artwork,
  Address,
  Forecast,
  Receipt,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextGap(file)?.page.number ?? file.restored ?? 1) - 1,
  intro:
    'Three camels came through the gate. An unsigned note says thirty. Follow Latif and Ilyas from a loose bookmark to the rooftop and help them decide what to print. Keep a count when you can and leave the rest open.',
  closing: 'A book with an open question',
};
export default function Gate(props) {
  return <Serial {...props} tale={tale} />;
}
