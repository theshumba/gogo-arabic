import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { HELM, helmLimit } from './serialLog.js';
import { helm, nextMotion, backMotion } from './tales/helm/index.js';
import * as artwork from './art/helm.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Captain Safiya · {book.number}
      /24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>What the crew proposed</small>
      <Line line={book.concern} meaning={meaning} />
      <Line line={book.response} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Who should speak first?</h3>
      <div className="ev-before">
        <small>A concern from the deck</small>
        <Line line={book.concern} meaning={meaning} />
      </div>
      <p>Call the crew member who raised this concern. Their job is your clue.</p>
      <DeskCards
        side={book.connect}
        send={(ar) => send('callCrew', ar)}
        meaning={meaning}
        label="Ask for a clue"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.motions ?? 0,
    limit = helmLimit(file);
  if (!limit) return <small>Retell four nights to match the first four concerns.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the ship’s minutes' : 'Match the concerns'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextMotion(file),
    count = file.motions ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Captain Safiya
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>Safiya’s minutes</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to match four more concerns.</p>}
        {Array.from({ length: count }, (_, motions) => {
          const { book, answer, words } = nextMotion({ ...file, motions });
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
      <small>Agreement {cursor + 1}/24</small>
      <h3>What change did they suggest?</h3>
      {nav}
      <Line line={job.words} meaning={meaning} />
      <details className="ev-before">
        <summary>Read that night again</summary>
        {book.pages.map((page, i) => (
          <Line key={i} line={page} meaning={meaning} />
        ))}
      </details>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => backMotion(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Captain Safiya"
      />
    </>
  );
}
const tale = {
  id: HELM,
  nights: helm,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextMotion(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Six crew members, one ship and no captain. Use each person’s trade to work out who has spoken. After four nights, match concerns and proposals in the ship’s minutes.',
  closing: 'A place at the rail',
};
export default function Helm(props) {
  return <Serial {...props} tale={tale} />;
}
