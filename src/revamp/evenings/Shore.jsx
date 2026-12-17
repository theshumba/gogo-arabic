import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { SHORE, shoreLimit } from './serialLog.js';
import { shore, nextYear, fileLetter } from './tales/shore/index.js';
import * as artwork from './art/shore.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Nisrin · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>From Nisrin’s postbag</small>
      <Line line={book.concern} meaning={meaning} />
      <Line line={book.response} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>When was this written?</h3>
      <div className="ev-before">
        <small>A line from the far shore</small>
        <Line line={book.concern} meaning={meaning} />
      </div>
      <p>
        The mat came first. Twin lamps followed it, then rain and finally a roof. Which year fits
        the letter?
      </p>
      <DeskCards
        side={book.connect}
        send={(ar) => send('dateLetter', ar)}
        meaning={meaning}
        label="Ask for a date clue"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.postmarks ?? 0,
    limit = shoreLimit(file);
  if (!limit) return <small>Retell four nights to match the first four letters.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the four years' : 'Match the letters'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextYear(file),
    count = file.postmarks ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Nisrin
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The years in order</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to match four more letters.</p>}
        {Array.from({ length: count }, (_, postmarks) => {
          const { book, answer, words } = nextYear({ ...file, postmarks });
          return (
            <div key={book.id}>
              <small>
                Night {book.number} · {book.title}
              </small>
              <Line line={words} meaning={meaning} />
              <Line line={answer} meaning={meaning} />
            </div>
          );
        })}
      </>
    );
  const { book, cursor } = job;
  return (
    <>
      <small>Postmark {cursor + 1}/24</small>
      <h3>Which event belongs to this year?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <details className="ev-before">
        <summary>Look inside the envelope</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => fileLetter(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Nisrin"
      />
    </>
  );
}
const tale = {
  id: SHORE,
  nights: shore,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextYear(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Six packets of letters, all out of order. Use the mat, twin lamps, rain and roof to date each letter. Every four nights, put one packet back in order.',
  closing: 'One more window',
};
export default function Shore(props) {
  return <Serial {...props} tale={tale} />;
}
