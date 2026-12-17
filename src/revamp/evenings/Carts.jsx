import { useState } from 'react';
import Serial from './Serial.jsx';
import { Arabic, Key } from './Leaf.jsx';
import { CARTS, cartLimit } from './serialLog.js';
import { carts } from './tales/carts/index.js';
import { landings, plates, plateGroup } from './tales/carts/road.js';
import { parcels, pickup, sendBook } from './tales/carts/post.js';
import * as artwork from './art/carts.js';
const stop = (b) => landings[Math.floor((b.number - 1) / 4)];
const plate = (n) => plates[n - 1];
function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <small>{line.en}</small>}
    </>
  );
}
function Address({ book }) {
  return (
    <div className="ev-kicker">
      {stop(book)} · Book cart {book.start} of 40
    </div>
  );
}
function Directory({ at }) {
  const [page, read] = useState(null);
  const first = 10 * page;
  return (
    <>
      <Key
        aria-expanded={page !== null}
        onClick={() => read(page === null ? Math.floor((at - 1) / 10) : null)}
      >
        {page === null ? 'Read the brass plates' : 'Put the plates away'}
      </Key>
      {page !== null && (
        <>
          <div className="ev-actions" role="group" aria-label="Cart numbers">
            {[0, 1, 2, 3].map((j) => (
              <Key key={j} aria-pressed={j === page} onClick={() => read(j)}>
                {j * 10 + 1} to {j * 10 + 10}
              </Key>
            ))}
          </div>
          <h3>{plateGroup(first + 1)}</h3>
          <p>The first cart is at the front. Each cart behind it has the next number.</p>
          {plates.slice(first, first + 10).map((p) => (
            <div className="ev-before" key={p.number}>
              <small>{p.en}</small>
              <Arabic>{p.ar}</Arabic>
            </div>
          ))}
        </>
      )}
    </>
  );
}
function Forecast({ file, book, meaning, send }) {
  const at = file.cart ?? book.start;
  const [miss, warn] = useState(false),
    [help, reveal] = useState(false);
  const delta = at - book.start;
  const direction = delta > 0 ? 'behind' : 'ahead of';
  const shift = (by) => {
    warn(false);
    send('move', by);
  };
  return (
    <>
      <h3>Carry Malik’s message</h3>
      <p>You start at cart {book.start}. Cart 1 leads. Move towards the front for lower numbers.</p>
      <Line line={book.clue} meaning={meaning} />
      <div className="ev-before" aria-live="polite">
        <small>
          {plate(at).en} ·{' '}
          {delta
            ? Math.abs(delta) +
              (Math.abs(delta) === 1 ? ' place ' : ' places ') +
              direction +
              ' cart ' +
              book.start
            : 'Starting cart'}
        </small>
        <Arabic>{plate(at).ar}</Arabic>
      </div>
      <div className="ev-actions" role="group" aria-label="Move the message">
        <Key first={at > 1} disabled={at < 2} onClick={() => shift(-1)}>
          1 towards front
        </Key>
        <Key first={at === 1} disabled={at > 39} onClick={() => shift(1)}>
          1 towards back
        </Key>
        <Key disabled={at < 6} onClick={() => shift(-5)}>
          5 towards front
        </Key>
        <Key disabled={at > 35} onClick={() => shift(5)}>
          5 towards back
        </Key>
      </div>
      {miss && (
        <p className="ev-message" role="status">
          {at === book.start ? 'Move away from the book cart. ' : ''}
          {at < book.destination
            ? 'Try closer to the back of the line.'
            : 'Try closer to the front of the line.'}
        </p>
      )}
      {help && (
        <div className="ev-before">
          <small>{book.clue.en}</small>
          <small>
            From {book.start} go {Math.abs(book.destination - book.start)} towards the{' '}
            {book.destination > book.start ? 'back' : 'front'}. Deliver at cart {book.destination}.
          </small>
          <Arabic>{plate(book.destination).ar}</Arabic>
        </div>
      )}
      <div className="ev-actions">
        <Key
          className="ev-primary"
          onClick={() => {
            warn(at !== book.destination);
            send('deliver');
          }}
        >
          Deliver here
        </Key>
        <Key aria-expanded={help} onClick={() => reveal(!help)}>
          See the route
        </Key>
        <Key
          disabled={at === book.start}
          onClick={() => {
            warn(false);
            send('return');
          }}
        >
          Back to cart {book.start}
        </Key>
      </div>
      <Directory at={at} />
    </>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>
        Malik’s message · Cart {book.start} to cart {book.destination}
      </small>
      <Line line={book.clue} meaning={meaning} />
      <Arabic>{plate(book.destination).ar}</Arabic>
      <small>On cart {book.start}</small>
      <Line line={book.volume} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, meaning, label, task }) {
  const through = file.marks.length + Number(file.step >= 3);
  const [n, read] = useState(null);
  if (!through) return <Directory at={1} />;
  const b = n === null ? null : carts[n];
  return (
    <>
      <div className="ev-actions">
        <Key aria-expanded={b !== null} onClick={() => read(b ? null : through - 1)}>
          Dima’s register · {through} {through === 1 ? 'book' : 'books'}
        </Key>
        {b && label}
      </div>
      {b && (
        <>
          <h3>
            Night {n + 1} · {stop(b)}
          </h3>
          <Receipt book={b} meaning={meaning} />
          <div className="ev-actions">
            {n > 0 && <Key onClick={() => read(n - 1)}>Previous book</Key>}
            {n < through - 1 && <Key onClick={() => read(n + 1)}>Next book</Key>}
          </div>
          <Directory at={b.destination} />
          {!task && (
            <small>
              {through} of 24 messages delivered · {file.sent ?? 0} of 48 book and address slips
              matched
            </small>
          )}
        </>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const n = file.sent ?? 0,
    limit = cartLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {n === limit ? 'See your dispatch book' : n < 24 ? 'Match the requests' : 'Find the readers'}{' '}
      · {n}/{limit}
    </Key>
  ) : (
    <small>After night 4, take your first book requests at the old door.</small>
  );
}
function Sent({ file, meaning }) {
  const [show, toggle] = useState(false);
  if (!file.sent) return null;
  return (
    <>
      <Key aria-expanded={show} onClick={() => toggle(!show)}>
        Dispatch book · {file.sent}
      </Key>
      {show &&
        parcels
          .slice(0, file.sent)
          .reverse()
          .map(({ book, query, back, choices }) => (
            <div className="ev-before" key={book.id + back}>
              <small>
                {back ? 'Homeward' : 'Outward'} · {stop(book)} · Cart {book.start}
              </small>
              <Line line={query} meaning={meaning} />
              <Line line={choices.find((c) => c.key === book.id).line} meaning={meaning} />
            </div>
          ))}
    </>
  );
}
function Matching({ file, meaning, open, commit, label }) {
  const next = pickup(file);
  const [miss, warn] = useState(false),
    [show, reveal] = useState(false),
    [help, answer] = useState(false);
  const n = file.sent ?? 0;
  if (!next)
    return (
      <>
        <h3>
          {n === 48
            ? 'All the books have found their readers'
            : 'All requests filled through night ' + n}
        </h3>
        <div className="ev-actions">
          <Key first className="ev-primary" onClick={() => open('overview')}>
            Back to Dima
          </Key>
          {label}
        </div>
        <Sent file={file} meaning={meaning} />
      </>
    );
  const { book, query, choices, page, back } = next;
  const solution = choices.find((c) => c.key === book.id).line;
  return (
    <>
      <div className="ev-kicker">
        {stop(book)} · {back ? 'On the way home' : 'On the outward road'} · {n + 1} of{' '}
        {cartLimit(file)}
      </div>
      <p>
        {back
          ? 'Who should receive this book on the way back?'
          : 'Which book will you send this reader?'}
      </p>
      <Line line={query} meaning={meaning} />
      <div className="ev-actions">
        <Key aria-expanded={show} onClick={() => reveal(!show)}>
          See the passage
        </Key>
        {label}
      </div>
      {show && (
        <div className="ev-before">
          <small>
            Night {book.number} · {book.title} · Page {page + 1}
          </small>
          <Line line={book.pages[page]} meaning={meaning} />
        </div>
      )}
      {miss && (
        <p className="ev-message" role="status">
          {book.volume.hint}
        </p>
      )}
      {help && (
        <div className="ev-before">
          <small>Cart {book.start}</small>
          <Line line={solution} meaning={meaning} />
        </div>
      )}
      <div className="ev-cards">
        {choices.map(({ key, line }, j) => (
          <Key
            key={key}
            className="ev-end"
            first={!j}
            onClick={() => {
              if (key !== book.id) {
                warn(true);
                return;
              }
              commit((log) => sendBook(log, n, key));
            }}
          >
            <Line line={line} meaning={meaning} />
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        <Key aria-expanded={help} onClick={() => answer(!help)}>
          Show this match
        </Key>
        <Key onClick={() => open('overview')}>Back to Dima</Key>
      </div>
      <Sent file={file} meaning={meaning} />
    </>
  );
}
const tale = {
  id: CARTS,
  nights: carts,
  artwork,
  Address,
  Forecast,
  Receipt,
  Ledger,
  MatchingLink,
  Matching,
  interval: 4,
  desk: (file) => (pickup(file) ?? parcels[(file.sent ?? 1) - 1] ?? parcels[0]).book.number - 1,
  intro:
    'Forty carts set out along a single road. Each morning another shelf is gone. On the second page of each night, carry Malik’s message along the line from the cart in the picture.',
  closing: 'A space for your hand',
};
export default function Carts(props) {
  return <Serial {...props} tale={tale} />;
}
