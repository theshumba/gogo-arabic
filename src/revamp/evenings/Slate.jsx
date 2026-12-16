import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { SLATE } from './serialLog.js';
import { slate, tags, kinds, booths } from './tales/slate/index.js';
import { nextLine, writePiece, limit, pages } from './tales/slate/desk.js';
import * as artwork from './art/slate.js';
function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <small>{line.en}</small>}
    </>
  );
}
const order = [1, 2, 3, 0];
const tips = ['For yourself', 'One fact', 'Compare', 'Test'];
function Forecast({ send, meaning }) {
  return (
    <>
      <h3>What will the question cost?</h3>
      <p>Choose a price before you read the answer. Only the people in the story pay.</p>
      <div className="ev-grid" role="group" aria-label="Your prediction">
        {order.map((i) => (
          <Key first={i === 1} key={i} onClick={() => send('quote', i)}>
            <strong>{tips[i]}</strong>
            <Line line={tags[i]} meaning={meaning} />
          </Key>
        ))}
      </div>
    </>
  );
}
function Receipt({ file, book, meaning }) {
  const chosen = Number(file.quotes?.[book.number - 1]);
  if (!tags[chosen]) return null;
  return (
    <div className="ev-before">
      <small>{chosen === book.tag ? 'Your prediction matched' : 'Your prediction'}</small>
      <Line line={tags[chosen]} meaning={meaning} />
      {chosen !== book.tag && (
        <>
          <small>In the story</small>
          <Line line={tags[book.tag]} meaning={meaning} />
        </>
      )}
      <small>Why this price</small>
      <Line line={book.why} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, meaning, label, task }) {
  const [visible, toggle] = useState(false);
  const [selected, select] = useState(null);
  if (task) return null;
  const heard = file.quotes?.length ?? 0;
  const matched = slate
    .slice(0, heard)
    .filter((b) => b.tag === Number(file.quotes[b.number - 1])).length;
  const book = heard ? slate[selected ?? heard - 1] : null;
  return (
    <>
      <div className="ev-actions">
        <Key aria-expanded={visible} onClick={() => toggle((v) => !v)}>
          {visible
            ? 'Close the price book'
            : heard
              ? 'Price book · ' + matched + ' of ' + heard + ' matched'
              : 'How the boy sets his prices'}
        </Key>
        {visible && label}
      </div>
      {visible && (
        <aside className="ev-script" aria-label="The price book">
          <p>
            A fact costs one date, a comparison two, a test three. There’s no charge for a question
            you ask for yourself.
          </p>
          {book ? (
            <>
              <small>
                Night {book.number} · {booths[Math.floor((book.number - 1) / 4)]}
              </small>
              <Line line={book.sale} meaning={meaning} />
              <Receipt book={book} file={file} meaning={meaning} />
              <div className="ev-actions">
                <Key disabled={book.number === 1} onClick={() => select(book.number - 2)}>
                  Earlier price
                </Key>
                <Key disabled={book.number === heard} onClick={() => select(book.number)}>
                  Later price
                </Key>
              </div>
            </>
          ) : (
            order.map((i) => (
              <div className="ev-before" key={i}>
                <Line line={kinds[i]} meaning={meaning} />
                <Line line={tags[i]} meaning={meaning} />
              </div>
            ))
          )}
        </aside>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const at = file.written ?? 0,
    capacity = limit(file);
  if (!capacity) return <small>Finish six nights to open the writing desk.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {at === capacity
        ? 'Letters at your desk'
        : 'Writing desk · ' + Math.floor(at / 3) + ' of ' + capacity / 3 + ' questions'}
    </Key>
  );
}
function Mail({ batch, meaning }) {
  const letter = pages[batch];
  return (
    <div className="ev-before">
      <small>
        Letter {batch + 1}
        {meaning ? ' · ' + letter.name : ''}
      </small>
      <Arabic>{letter.who}</Arabic>
      <Line line={letter} meaning={meaning} />
    </div>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const [wrong, warn] = useState(false),
    [show, toggle] = useState(false);
  const written = file.written ?? 0,
    next = nextLine(file);
  const back = (
    <Key first={!next} onClick={() => open('overview')}>
      Back to the stall
    </Key>
  );
  if (!next)
    return (
      <>
        <h3>Letters at your desk</h3>
        <p>You wrote {written / 3} Arabic questions. Your visitors wrote back.</p>
        <div className="ev-actions">
          {back}
          {label}
        </div>
        {pages
          .slice(0, written / 18)
          .reverse()
          .map((m, j) => (
            <Mail batch={written / 18 - 1 - j} key={m.name} meaning={meaning} />
          ))}
      </>
    );
  const { unit, slot, batch, book, earlier, answer, choices } = next;
  return (
    <>
      <div className="ev-kicker">
        Writing desk · Question {slot + 1} · Piece {unit + 1} of 3
      </div>
      {written > 0 && written % 18 === 0 && <Mail batch={batch - 1} meaning={meaning} />}
      <p>
        Write the question you chose on night {book.number}. A letter arrives after six complete
        questions.
      </p>
      <div className="ev-before">
        <small>What the visitor needs</small>
        <Line line={book.visitor.wish} meaning={meaning} />
      </div>
      <div className="ev-actions">
        {label}
        <Key aria-expanded={show} onClick={() => toggle((v) => !v)}>
          The question you chose
        </Key>
        {back}
      </div>
      {show && (
        <div className="ev-before">
          <Line line={book.visitor.model} meaning={meaning} />
        </div>
      )}
      {unit > 0 && (
        <div className="ev-before">
          <small>Your line</small>
          <Arabic>{earlier.map((s) => s.ar).join(' ')} …</Arabic>
        </div>
      )}
      {wrong && (
        <p className="ev-message" role="status">
          That piece doesn’t come next in your original line. {book.visitor.hint}
        </p>
      )}
      <div className="ev-grid">
        {choices.map((part, i) => (
          <Key
            first={i === 0}
            key={part.ar}
            onClick={() => {
              if (part.ar !== answer) {
                warn(true);
                return;
              }
              commit((old) => writePiece(old, part.ar));
            }}
          >
            <Line line={part} meaning={meaning} />
          </Key>
        ))}
      </div>
    </>
  );
}
const tale = {
  id: SLATE,
  nights: slate,
  artwork,
  Ledger,
  Forecast,
  Receipt,
  Matching,
  MatchingLink,
  desk: (file) => (nextLine(file)?.book.number ?? file.marks.length) - 1,
  intro:
    'A school has gone missing. One boy offers to sell Salma a question that might help. A fact costs one date, a comparison two, a test three. Guess each price on the second page.',
  closing: 'A seat for the question seller',
};
export default function Slate(props) {
  return <Serial {...props} tale={tale} />;
}
