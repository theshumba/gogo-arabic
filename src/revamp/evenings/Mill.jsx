import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { MILL, millLimit } from './serialLog.js';
import { mill, reports, nextReport, record } from './tales/mill/index.js';
import * as artwork from './art/mill.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Marwan · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>On your wheel</small>
      <Line line={book.clue} meaning={meaning} />
      <small>Final position</small>
      <Line line={book.connect.answer} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Move the red peg</h3>
      <small>Practice clock · Forward from 12 goes to 1. Back from 1 goes to 12.</small>
      <div className="ev-before">
        <Line line={book.clue} meaning={meaning} />
      </div>
      <DeskCards
        side={book.connect}
        send={(ar) => send('turnPeg', ar)}
        meaning={meaning}
        label="Count with Hana"
      >
        <p>
          Take one step for each place. Count the hole you land on, leaving out your starting hole.
        </p>
      </DeskCards>
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.heard ?? 0,
    limit = millLimit(file);
  if (!limit) return <small>Retell four nights to read the first witness account.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit
        ? 'Read the accounts'
        : count >= 6
          ? 'Check the evidence'
          : 'Ask the witnesses'}{' '}
      · {count}/{limit}
    </Key>
  );
}
function Accounts({ file, meaning }) {
  return reports.slice(0, Math.min(file.heard, 6)).map((r, i) => (
    <div key={i} className="ev-before">
      <small>{r.name.en} · Observed</small>
      <Line line={r.seen} meaning={meaning} />
      <small>Theory</small>
      <Line line={r.guess} meaning={meaning} />
      {file.heard > 6 + i && (
        <>
          <small>
            {i === 5 ? 'Confirmed' : 'Ruled out'} · Night {r.late}
          </small>
          <Line line={r.fact} meaning={meaning} />
        </>
      )}
    </div>
  ));
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextReport(file);
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to the mill
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>Hana’s notes</h3>
        {nav}
        {file.heard < 12 && (
          <p>
            {file.heard === 6
              ? 'Retell the final night to weigh all six theories.'
              : 'The next account opens on night ' + reports[file.heard].early + '.'}
          </p>
        )}
        <Accounts file={file} meaning={meaning} />
      </>
    );
  const { book, late, report, cursor } = job;
  return (
    <>
      <small>
        {report.name.en} · Night {book.number}
      </small>
      <h3>{late ? 'What settles this theory?' : 'Which line is an observation?'}</h3>
      {nav}
      {late ? (
        <div className="ev-before">
          <small>Theory</small>
          <Line line={report.guess} meaning={meaning} />
        </div>
      ) : (
        <p>Choose what the witness saw or heard.</p>
      )}
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => record(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Hana"
      />
      <details>
        <summary>
          Read night {book.number} · {book.title}
        </summary>
        {book.pages.map((line) => (
          <Line key={line.ar} line={line} meaning={meaning} />
        ))}
      </details>
    </>
  );
}
const tale = {
  id: MILL,
  nights: mill,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextReport(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'For a month Marwan never spoke in the mill. His daughter Hana collected six explanations. Work the mill queue with a red peg, separate what people saw from what they guessed and check the evidence for yourself.',
  closing: 'The customer who waited',
};
export default function Mill(props) {
  return <Serial {...props} tale={tale} />;
}
