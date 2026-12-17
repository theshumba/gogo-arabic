import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { COUSIN, cousinLimit } from './serialLog.js';
import { cousin, nextPairing, keepBoth } from './tales/cousin/index.js';
import * as artwork from './art/cousin.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Yusra · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>First telling · Pink notebook</small>
      <Line line={book.old} meaning={meaning} />
      <small>Correction · Second notebook</small>
      <Line line={book.fresh} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Two tellings · What changed?</h3>
      <Receipt book={book} meaning={meaning} />
      <small>Choose the question that has a different answer in each line.</small>
      <DeskCards
        side={book.connect}
        send={(ar) => send('findChange', ar)}
        meaning={meaning}
        label="Ask about the change"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.versions ?? 0,
    limit = cousinLimit(file);
  if (!limit) return <small>Retell four nights to compare the notebooks.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read both books' : 'Compare the notebooks'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextPairing(file),
    count = file.versions ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Yusra
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>What stayed the same</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to open four more pairs.</p>}
        {cousin.slice(0, count).map((book) => (
          <div key={book.id}>
            <small>
              Night {book.number} · {book.title}
            </small>
            <Receipt book={book} meaning={meaning} />
            <Line line={book.shared} meaning={meaning} />
          </div>
        ))}
      </>
    );
  const { book, cursor } = job;
  return (
    <>
      <small>
        Pair {cursor + 1}/24 · Night {book.number} · {book.title}
      </small>
      <h3>What never changed?</h3>
      {nav}
      <Receipt book={book} meaning={meaning} />
      <p>Keep the detail that fits both accounts.</p>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => keepBoth(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Yusra"
      />
    </>
  );
}
const tale = {
  id: COUSIN,
  nights: cousin,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextPairing(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'One cousin, one wolf. At least, that is how Yusra used to tell it. She changes a line every night. Keep both versions, spot the correction and come back after four nights to see what stayed the same.',
  closing: 'A little coat between two books',
};
export default function Cousin(props) {
  return <Serial {...props} tale={tale} />;
}
