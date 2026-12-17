import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { HARVEST, harvestLimit } from './serialLog.js';
import { harvest, slips, nextTag, hang } from './tales/harvest/index.js';
import * as artwork from './art/harvest.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Samah · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Your two events</small>
      <Line line={book.phrase} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Before or after?</h3>
      <small>Which words fit in the gap? Samah sometimes mentions the later event first.</small>
      <div className="ev-before">
        <Line line={book.start} meaning={meaning} />
        <strong>···</strong>
        <Line line={book.end} meaning={meaning} />
      </div>
      <DeskCards
        side={book.connect}
        send={(ar) => send('connect', ar)}
        meaning={meaning}
        label="Read with Samah"
      >
        <Line line={book.phrase} meaning={meaning} />
      </DeskCards>
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.hung ?? 0,
    limit = harvestLimit(file);
  if (!limit) return <small>Retell four nights for the first year’s slip.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the list' : count >= 14 ? 'Fill in the names' : 'Hang the slips'} ·{' '}
      {count}/{limit}
    </Key>
  );
}
function Pair({ slip, meaning, named }) {
  return (
    <div className="ev-before">
      <small>
        Year {slip.year} · Night {slip.book.number}
      </small>
      <Line
        line={{ ar: slip.lost.ar + ' · ' + slip.kept.ar, en: slip.lost.en + ' · ' + slip.kept.en }}
        meaning={meaning}
      />
      {named && (
        <>
          <small>Inside the fold</small>
          <Line line={slip.name} meaning={meaning} />
          <Line line={slip.note} meaning={meaning} />
        </>
      )}
    </div>
  );
}
function Pinned({ file, meaning }) {
  const count = file.hung ?? 0,
    filled = slips.slice(0, Math.floor(count / 2));
  return filled.length ? (
    <>
      <h3>Lost · Kept</h3>
      {filled.map((s) => (
        <Pair key={s.year} slip={s} meaning={meaning} named={count >= 14 + s.year} />
      ))}
    </>
  ) : null;
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextTag(file);
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to the kitchen
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>{file.hung === 21 ? 'All seven slips' : 'Your kitchen list'}</h3>
        {nav}
        {file.hung < 14 ? (
          <p>Retell through night {4 + (3 * file.hung) / 2} to add another year.</p>
        ) : (
          file.hung === 14 && <p>Retell night 23 to unfold the names.</p>
        )}
        <Pinned file={file} meaning={meaning} />
      </>
    );
  const { turn, year, question, slip, cursor, source, clue } = job;
  return (
    <>
      <small>
        Year {year} · {['Front', 'Back', 'Inside the fold'][turn]}
      </small>
      <h3>{turn === 2 ? 'Who helped?' : 'Hang the slip'}</h3>
      {nav}
      {turn === 2 && (
        <>
          <Pair slip={slip} meaning={meaning} />
          <Line line={clue} meaning={meaning} />
        </>
      )}
      {turn === 1 && (
        <div className="ev-before">
          <small>Already on the front</small>
          <Line line={slip.lost} meaning={meaning} />
        </div>
      )}
      <Line line={question} meaning={meaning} />
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => hang(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Samah"
      />
      <details>
        <summary>
          Read night {source.number} · {source.title}
        </summary>
        {source.pages.map((line) => (
          <Line key={line.ar} line={line} meaning={meaning} />
        ))}
      </details>
      <Pinned file={file} meaning={meaning} />
    </>
  );
}
const tale = {
  id: HARVEST,
  nights: harvest,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 1,
  desk: (file) =>
    (nextTag(file)?.book.number ?? Math.min(22, (harvestLimit(file) / 2) * 3 + 1)) - 1,
  intro:
    'Sami needs a nail. His aunt Samah has seven above the stove, each with a story. Put two events in order and keep their list of what the family lost and what they kept.',
  closing: 'Room for one more name',
};
export default function Harvest(props) {
  return <Serial {...props} tale={tale} />;
}
