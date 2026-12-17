import { useState } from 'react';
import Serial from './Serial.jsx';
import { Arabic, Key } from './Leaf.jsx';
import { VILLAGE, villageLimit } from './serialLog.js';
import { village } from './tales/village/index.js';
import { dictionary, fileEntry, letters, nextEntry, spelling } from './tales/village/filing.js';
import * as artwork from './art/village.js';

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
    <small>{artwork.composition(book.number, false).landmarks[0].name} · Tasnim’s village</small>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Which meaning would you put first?</h3>
      <Line line={book.word} meaning={meaning} />
      <p>Choose for your own dictionary. Both meanings will stay, with a sentence for each.</p>
      <div className="ev-cards">
        {book.senses.map((sense, i) => (
          <Key key={i} first={i === 0} className="ev-end" onClick={() => send('head', i)}>
            <Line line={sense} meaning={meaning} />
          </Key>
        ))}
      </div>
    </>
  );
}
function Receipt({ file, book, meaning }) {
  const lead = Number(file.senses[book.number - 1]);
  return (
    <div className="ev-before">
      <small>Your entry · Night {book.number}</small>
      <Line line={book.word} meaning={meaning} />
      {[lead, 1 - lead].map((n, i) => {
        const sense = book.senses[n];
        return (
          <div key={n}>
            <small>{i ? 'Another meaning' : 'Your first meaning'}</small>
            <Line line={sense} meaning={meaning} />
            <Line line={sense.example} meaning={meaning} />
          </div>
        );
      })}
    </div>
  );
}
function Ledger({ file, meaning, label }) {
  const books = dictionary(file),
    n = books.length;
  const [show, toggle] = useState(false),
    [pick, read] = useState(n);
  if (!n) return null;
  const book = village[pick - 1];
  return (
    <>
      <div className="ev-actions">
        <Key aria-expanded={show} onClick={() => toggle(!show)}>
          My dictionary · {n}
        </Key>
        {label && show && label}
      </div>
      {show && (
        <>
          <small>Choose a word to read both meanings. Filed words carry a tick.</small>
          <div className="ev-actions">
            {books.map((b) => (
              <Key key={b.id} aria-pressed={pick === b.number} onClick={() => read(b.number)}>
                {b.number <= file.filed && <span aria-label="Filed">✓ </span>}
                <Arabic>{b.word.ar}</Arabic>
              </Key>
            ))}
          </div>
          <Receipt book={book} file={file} meaning={meaning} />
          <Key onClick={() => toggle(false)}>Close dictionary</Key>
        </>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const n = file.filed ?? 0,
    limit = villageLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {n === limit ? 'Visit the word shelf' : 'File your words'} · {n}/{limit}
    </Key>
  ) : (
    <small>After night four, Tasnim will lend you the old word shelf.</small>
  );
}
function Word({ word, help }) {
  if (!word) return null;
  const pair = spelling(word);
  return (
    <>
      <Arabic>{word.ar}</Arabic>
      {help && (
        <small>
          {word.en} · {pair[0].number} {pair[0].en}, {pair[1].number} {pair[1].en}
        </small>
      )}
    </>
  );
}
function Alphabet() {
  const [open, toggle] = useState(false);
  return (
    <>
      <Key aria-expanded={open} onClick={() => toggle(!open)}>
        Letter names
      </Key>
      {open && (
        <div className="ev-actions" dir="rtl">
          {letters.map((l) => (
            <div key={l.number}>
              <small dir="ltr">
                {l.number} · {l.en}
              </small>
              <Arabic>{l.ar}</Arabic>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
function Matching({ file, meaning, label, open, commit }) {
  const [miss, warn] = useState(null),
    [help, show] = useState(false),
    [hint, reveal] = useState(false);
  const n = file.filed ?? 0;
  const work = nextEntry(file);
  if (!work)
    return (
      <>
        <h3>{n === 24 ? 'A dictionary of my village' : 'The shelf is in order'}</h3>
        <p>
          {n} words · {2 * n} meanings.{' '}
          {n === 24
            ? 'Your copy is ready for the spring.'
            : 'The next four words can go on the shelf after night ' + (n + 4) + '.'}
        </p>
        <div className="ev-actions">
          <Key first className="ev-primary" onClick={() => open('overview')}>
            Back to Tasnim
          </Key>
          {label}
        </div>
        <Ledger file={file} meaning={meaning} />
        <Alphabet />
      </>
    );
  const { cursor, target, answer, choices } = work;
  const close = choices.some((c) =>
    [c.before, c.after].some((w) => w && spelling(w)[0] === spelling(target.word)[0])
  );
  return (
    <>
      <small>
        Word {cursor + 1} of {villageLimit(file)} · Your village dictionary
      </small>
      <h3>Where does this word go?</h3>
      <Word word={target.word} help={help} />
      <p>
        Read each gap from top to bottom. File by the first letter, then the second. Ignore short
        vowels.{' '}
        {cursor === 0
          ? 'Tasnim has left one word on the shelf for you, qalam, a pen.'
          : close
            ? 'Look out for a shared first letter.'
            : ''}
      </p>
      {miss !== null && (
        <p className="ev-message" role="status">
          That gap is too {miss < answer ? 'early' : 'late'}. Try the letter numbers.
        </p>
      )}
      <div className="ev-actions">
        <Key aria-pressed={help} onClick={() => show(!help)}>
          Letter numbers
        </Key>
        <Key aria-pressed={hint} onClick={() => reveal(!hint)}>
          Show the gap
        </Key>
      </div>
      {hint && <p>Use gap {answer + 1}.</p>}
      <div className="ev-cards">
        {choices.map(({ n, before, after }, i) => (
          <Key
            key={n}
            first={i === 0}
            className="ev-end"
            onClick={() => {
              if (n === answer) commit((old) => fileEntry(old, cursor, n));
              else warn(n);
            }}
          >
            {before ? <Word word={before} help={help} /> : <small>Start of the shelf</small>}
            <strong>Gap {n + 1}</strong>
            {after ? <Word word={after} help={help} /> : <small>End of the shelf</small>}
          </Key>
        ))}
      </div>
      <Alphabet />
      <div className="ev-actions">
        <Key onClick={() => open('overview')}>Back to Tasnim</Key>
      </div>
    </>
  );
}

const tale = {
  id: VILLAGE,
  nights: village,
  artwork,
  Address,
  Forecast,
  Receipt,
  Ledger,
  MatchingLink,
  Matching,
  interval: 4,
  desk: (file) => Math.min(file.filed ?? 0, villageLimit(file) - 1),
  intro:
    'Tasnim’s mother took every page out of her dictionary. Her little brother is about to prove why. Each night you’ll hear a quarrel over one word. Pick which meaning to place first in your own book and try them both in new sentences.',
  closing: 'Sami opens a fresh notebook',
};
export default function Village(props) {
  return <Serial {...props} tale={tale} />;
}
