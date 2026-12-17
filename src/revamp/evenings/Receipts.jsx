import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { RECEIPTS, receiptLimit } from './serialLog.js';
import { receipts, payWords, nextReceipt, settle } from './tales/receipts/index.js';
import * as artwork from './art/receipts.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Sabir · {book.number}/24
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
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>
        Practice slip {book.number} · {book.assignment.en}
      </small>
      <Line line={book.slip} meaning={meaning} />
      <Line line={payWords[book.pay]} meaning={meaning} />
      <small>
        Returned {book.returned} · Still owed {book.remainder}
      </small>
    </div>
  );
}
function Forecast({ book, file, send, meaning }) {
  const [hint, help] = useState(false),
    [miss, warn] = useState(false);
  const n = file.share ?? 0;
  return (
    <>
      <h3>Hamid’s practice purse</h3>
      <p>
        Read this separate slip. Give the worker what’s still owed, or all the purse holds if it
        falls short. Return the rest.
      </p>
      <Line line={book.slip} meaning={meaning} />
      <div className="ev-before" aria-live="polite">
        <strong>
          To pay {n} · To return {book.purse - n}
        </strong>
        <Line line={payWords[n]} meaning={meaning} />
      </div>
      <small>Choose how many of the {book.purse} dirhams to pay. The rest go back.</small>
      <div className="ev-actions">
        {Array.from({ length: book.purse + 1 }, (_, i) => (
          <Key
            key={i}
            first={i === n}
            aria-pressed={i === n}
            onClick={() => {
              warn(false);
              send('share', i);
            }}
          >
            {i}
          </Key>
        ))}
      </div>
      {miss && (
        <p role="status" className="ev-message">
          {n > book.pay
            ? 'That would pay more than the agreed wage. Check the earlier payment.'
            : 'You can pay more from this purse. Check the balance.'}
        </p>
      )}
      <div className="ev-actions">
        <Key
          className="ev-primary"
          onClick={() => {
            warn(n !== book.pay);
            send('pay', n);
          }}
        >
          Pay {n} and return {book.purse - n}
        </Key>
        <Key aria-expanded={hint} onClick={() => help(!hint)}>
          Work it out
        </Key>
      </div>
      {hint && (
        <div className="ev-before">
          <p>
            Agreed {book.total} less {book.already} already paid leaves {book.total - book.already}.
            The purse holds {book.purse}.
          </p>
          <Line line={payWords[book.pay]} meaning={meaning} />
        </div>
      )}
    </>
  );
}
function Ledger({ file, task, meaning }) {
  const b = receipts[file.marks.length];
  if (!task || !b?.questions[file.step - 3]?.source) return null;
  return (
    <div className="ev-before">
      <small>Practice slip {b.number}</small>
      <Line line={b.slip} meaning={meaning} />
    </div>
  );
}
function MatchingLink({ file, open }) {
  const count = file.settled ?? 0,
    limit = receiptLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {count === limit * 2 ? 'Inspect the board' : 'Check a wage slip'} · {Math.floor(count / 2)}/
      {limit}
    </Key>
  ) : (
    <small>The council opens the board after four nights.</small>
  );
}
function Matching({ file, commit, open, meaning, label }) {
  const job = nextReceipt(file),
    [miss, warn] = useState(false),
    [hint, show] = useState(false),
    [selected, choose] = useState(null);
  const back = (
    <Key first={!job} onClick={() => open('overview')}>
      Back to Sabir
    </Key>
  );
  if (!job) {
    const volume = receipts.slice(0, receiptLimit(file)),
      open = volume.filter((b) => b.remainder > 0);
    const inspect = (b) => (
      <Key key={b.number} aria-pressed={selected === b} onClick={() => choose(b)}>
        {b.number} · {b.assignment.en}
      </Key>
    );
    return (
      <>
        <h3>Hamid’s board</h3>
        <p>
          All workers on these practice slips have agreed to file a copy once paid in full. Anything
          unpaid stays on the board.
        </p>
        <div className="ev-actions">
          {back}
          {label}
        </div>
        <h4>Still on the board · {open.length}</h4>
        <div className="ev-actions">
          {open.map(inspect)}
          {!open.length && <small>All paid</small>}
        </div>
        <h4>Copies in the drawer · {volume.length - open.length}</h4>
        <div className="ev-actions">{volume.filter((b) => !b.remainder).map(inspect)}</div>
        {selected && <Receipt book={selected} meaning={meaning} />}
      </>
    );
  }
  const { cursor, item, who, answer, options } = job;
  return (
    <>
      <small>
        Slip {Math.floor(cursor / 2) + 1} of {receiptLimit(file)} · {item.assignment.en}
      </small>
      <h3>{who ? 'Whose wage was it?' : 'Was the wage paid in full?'}</h3>
      <Line line={item.slip} meaning={meaning} />
      {!who && (
        <div className="ev-before">
          <small>Today’s payment</small>
          <Line line={payWords[item.pay]} meaning={meaning} />
        </div>
      )}
      <div className="ev-actions">
        {label}
        <Key aria-expanded={hint} onClick={() => show(!hint)}>
          Check the ledger
        </Key>
      </div>
      {hint && (
        <div className="ev-before">
          <Line line={answer} meaning={meaning} />
          {!who && <small>Still owed {item.remainder}</small>}
        </div>
      )}
      {miss && (
        <div role="status" className="ev-message">
          {who ? 'Read who the money is for.' : 'Combine the earlier amount with today’s payment.'}
        </div>
      )}
      <div className="ev-cards">
        {options.map((c, i) => (
          <Key
            first={!i}
            key={c.ar}
            className="ev-end"
            onClick={() => {
              if (answer !== c) {
                warn(true);
                return;
              }
              commit((old) => settle(old, cursor, c.ar));
            }}
          >
            <Arabic>{c.ar}</Arabic>
            {meaning && <small>{c.en}</small>}
          </Key>
        ))}
      </div>
      {back}
    </>
  );
}
const tale = {
  id: RECEIPTS,
  nights: receipts,
  artwork,
  Address,
  Forecast,
  Ledger,
  Receipt,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextReceipt(file)?.item.number ?? receiptLimit(file)) - 1,
  intro:
    'A porter takes what he’s owed. Every morning, in sight of the watchman, he steals something. Follow the trail of the green thread. Keep accounts for Hamid and collect a story for Sabir.',
  closing: 'A lamp for the watchman',
};
export default function Receipts(props) {
  return <Serial {...props} tale={tale} />;
}
