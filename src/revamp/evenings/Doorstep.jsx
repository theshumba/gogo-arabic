import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { DOORSTEP, guessNights, sortingLimit } from './serialLog.js';
import { doorstep } from './tales/doorstep/index.js';
import {
  friends,
  labels,
  predictions,
  nextSlip,
  sortSlip,
  result,
} from './tales/doorstep/notes.js';
import * as artwork from './art/doorstep.js';
const sites = [
  'Safiya’s tent',
  'The guest house',
  'Hashim’s orchard',
  'Nura’s baskets',
  'The river ferry',
  'The washing line',
];
const place = (n) => sites[Math.floor((n - 1) / 4)];
const askOn = (n) => guessNights.includes(n);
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
      {place(book.number)} · {book.number < 24 ? 'Who leaves the dates?' : 'The extra date'}
    </div>
  );
}
// The notebook follows the pages actually heard. Notes collected during
// a second page never expose the end of that night, even on a reload.
function Witness({ book, meaning, last = 2, start = last }) {
  const [page, pick] = useState(start);
  return (
    <div className="ev-before">
      <small>
        Night {book.number} · {book.title}
      </small>
      <Line line={book.pages[page]} meaning={meaning} />
      <div className="ev-actions">
        {book.pages.slice(0, last + 1).map((_, i) => (
          <Key key={i} aria-pressed={page === i} onClick={() => pick(i)}>
            Page {i + 1}
          </Key>
        ))}
      </div>
    </div>
  );
}
function Clues({ count, meaning, last = 2 }) {
  const [n, choose] = useState(null);
  if (!count) return null;
  return (
    <>
      <Key aria-expanded={n !== null} onClick={() => choose(n === null ? count - 1 : null)}>
        Reopen a clue
      </Key>
      {n !== null && (
        <>
          <Witness key={n} book={doorstep[n]} meaning={meaning} last={n === count - 1 ? last : 2} />
          <div className="ev-grid">
            {doorstep.slice(0, count).map((b, i) => (
              <Key key={i} aria-pressed={n === i} onClick={() => choose(i)}>
                <small>
                  {b.number} · {place(b.number)}
                </small>
                <Line line={b.thing} meaning={meaning} />
              </Key>
            ))}
          </div>
        </>
      )}
    </>
  );
}
function Guesses({ file, meaning }) {
  const list = predictions(file);
  if (!list.length) return null;
  return (
    <>
      <small>What you thought at the time</small>
      <div className="ev-script">
        {list.map(({ number, friend }) => (
          <div key={number} className="ev-before">
            <small>
              Night {number} · {place(number)}
            </small>
            <Line line={friend} meaning={meaning} />
          </div>
        ))}
      </div>
      {result(file) && (
        <div className="ev-before">
          <small>Safiya’s answer · Night 24</small>
          <Line line={doorstep[23].pages[0]} meaning={meaning} />
        </div>
      )}
    </>
  );
}
function Forecast({ book, file, meaning, send }) {
  const last = predictions(file).at(-1);
  return (
    <>
      <h3>Who sets the parcel down?</h3>
      <Arabic>مَنْ يَضَعُ الصُّرَّةَ عَلَى الْعَتَبَةِ؟</Arabic>
      <p>Keep a private guess or leave it open. You’ll hear Safiya’s answer on the last night.</p>
      {last && (
        <div className="ev-before">
          <small>Your note on night {last.number}</small>
          <Line line={last.friend} meaning={meaning} />
        </div>
      )}
      <Clues count={book.number} last={1} meaning={meaning} />
      <div className="ev-grid" role="group" aria-label="Who leaves the dates?">
        {friends.map((friend, i) => (
          <Key first={!i} key={i} onClick={() => send('guess', i)}>
            <Line line={friend} meaning={meaning} />
          </Key>
        ))}
      </div>
    </>
  );
}
function Receipt({ book, file, meaning }) {
  const match = predictions(file).find((g) => g.number === book.number);
  if (book.number === 24) return <Guesses file={file} meaning={meaning} />;
  if (!match) return null;
  const next = guessNights.find((n) => n > book.number);
  return (
    <div className="ev-before">
      <small>
        Saved for this night · {next ? 'Ask again on night ' + next : 'Hear the answer on night 24'}
      </small>
      <Line line={match.friend} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, label, meaning, task }) {
  const [show, toggle] = useState(false);
  const count = file.marks.length + Number(file.step >= 3);
  if (!count) return null;
  return (
    <>
      <div className="ev-actions">
        <Key aria-expanded={show} onClick={() => toggle(!show)}>
          Safiya’s notebook · {count} {count === 1 ? 'object' : 'objects'}
        </Key>
        {show && label}
      </div>
      {show && (
        <div className="ev-script">
          <Guesses file={file} meaning={meaning} />
          <Clues count={count} meaning={meaning} />
          {!task && <small>Open a clue to visit the page where you found it.</small>}
        </div>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const limit = sortingLimit(file),
    n = file.sorted ?? 0;
  return limit ? (
    <Key onClick={() => open('matching')}>
      {n === limit ? 'See the sorted notes' : 'Sort Safiya’s notes'} · {n}/{limit}
    </Key>
  ) : (
    <small>Four notes to sort after night 4.</small>
  );
}
function SortingBook({ file, meaning }) {
  const [shown, toggle] = useState(false);
  if (!file.sorted) return null;
  return (
    <>
      <Key aria-expanded={shown} onClick={() => toggle(!shown)}>
        Read the sorted notes · {file.sorted}
      </Key>
      {shown &&
        doorstep
          .slice(0, file.sorted)
          .reverse()
          .map((b) => (
            <div key={b.id} className="ev-before">
              <small>
                Night {b.number} · {b.title} · Page {b.slip.page + 1}
              </small>
              <Line line={b.slip} meaning={meaning} />
              <Line line={labels[b.slip.label]} meaning={meaning} />
              <small>{b.slip.note}</small>
            </div>
          ))}
    </>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const next = nextSlip(file);
  const [miss, warn] = useState(false),
    [show, reveal] = useState(false),
    [help, explain] = useState(false);
  if (!next)
    return (
      <>
        <h3>
          {file.sorted === 24 ? 'All 24 notes sorted' : 'Caught up through night ' + file.sorted}
        </h3>
        <div className="ev-actions">
          <Key first className="ev-primary" onClick={() => open('overview')}>
            Back to the tale
          </Key>
          {label}
        </div>
        <SortingBook file={file} meaning={meaning} />
      </>
    );
  const { number, title, slip } = next;
  return (
    <>
      <div className="ev-kicker">
        Note {number} of {sortingLimit(file)} · {title}
      </div>
      <p>Read the note. Judge it only by what you knew on night {number}.</p>
      <Arabic className="ev-read">{slip.ar}</Arabic>
      {meaning && <p className="ev-gloss">{slip.en}</p>}
      <div className="ev-actions">
        <Key aria-expanded={show} onClick={() => reveal(!show)}>
          Open night {number} · Page {slip.page + 1}
        </Key>
        {label}
      </div>
      {show && <Witness book={next} last={2} meaning={meaning} start={slip.page} />}
      {miss && (
        <p className="ev-message" role="status">
          {slip.note}
        </p>
      )}
      {help && (
        <div className="ev-before">
          <Line line={labels[slip.label]} meaning={meaning} />
          <small>{slip.note}</small>
        </div>
      )}
      <div className="ev-cards">
        {labels.map((line, i) => (
          <Key
            first={i === 0}
            className="ev-end"
            key={i}
            onClick={() => {
              if (i !== slip.label) {
                warn(true);
                return;
              }
              commit((log) => sortSlip(log, number, i));
            }}
          >
            <Line line={line} meaning={meaning} />
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        <Key aria-expanded={help} onClick={() => explain(!help)}>
          Show how to sort this
        </Key>
        <Key onClick={() => open('overview')}>Back to the tale</Key>
      </div>
      <SortingBook file={file} meaning={meaning} />
    </>
  );
}
const tale = {
  id: DOORSTEP,
  nights: doorstep,
  artwork,
  Address,
  Ledger,
  Forecast,
  Receipt,
  askOn,
  MatchingLink,
  Matching,
  interval: 4,
  desk: (file) => (nextSlip(file) ? (file.sorted ?? 0) : Math.max(0, (file.sorted ?? 1) - 1)),
  intro:
    'Someone leaves dates on the step in the night. Four friends have invited Safiya to ask them about it. Keep your guesses in her notebook. Pay attention to who actually sets the parcel down.',
  closing: 'A place on the mat',
};
export default function Doorstep(props) {
  return <Serial {...props} tale={tale} />;
}
