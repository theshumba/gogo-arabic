import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { WINTERS, wintersLimit } from './serialLog.js';
import { winters, nextWinter, pairWinter, readingsByDay } from './tales/winters/index.js';
import * as artwork from './art/winters.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · {book.teller} · Day {book.day}
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>What {book.teller} saw</small>
      <Line line={book.seen} meaning={meaning} />
      <small>What {book.teller} thought</small>
      <Line line={book.supposed} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Did {book.teller} see this or suppose it?</h3>
      <div className="ev-before">
        <Line line={book.statement} meaning={meaning} />
      </div>
      <small>
        Choose the verb that introduced this detail. You can read the second page again above.
      </small>
      <DeskCards
        side={book.connect}
        send={(ar) => send('readEvidence', ar)}
        meaning={meaning}
        label="Find both verbs"
      >
        <Line line={book.pages[1]} meaning={meaning} />
      </DeskCards>
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.seasons ?? 0,
    limit = wintersLimit(file);
  if (!limit) return <small>Retell four nights to match guesses to evidence.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Compare the winters' : 'Match the memories'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextWinter(file),
    count = file.seasons ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to the table
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>One winter, eight days</h3>
        {nav}
        <p>
          Open a day to see who remembers it so far.{' '}
          {count < 24 && 'Retell night ' + (count + 4) + ' for the next four matches.'}
        </p>
        {readingsByDay(file).map((entries) =>
          entries.length ? (
            <details className="ev-before" key={entries[0].id}>
              <summary>
                Day {entries[0].day} · {entries.map((b) => b.teller).join(' · ')}
              </summary>
              {entries.map((book) => (
                <div key={book.id}>
                  <small>
                    Night {book.number} · {book.title}
                  </small>
                  <Receipt book={book} meaning={meaning} />
                  <details>
                    <summary>Read {book.teller}’s ending</summary>
                    <Line line={book.pages[2]} meaning={meaning} />
                  </details>
                </div>
              ))}
            </details>
          ) : null
        )}
      </>
    );
  const { book, cursor } = job;
  return (
    <>
      <small>
        Pair {cursor + 1}/24 · {book.teller} · Day {book.day}
      </small>
      <h3>What led to that thought?</h3>
      {nav}
      <Line line={book.supposed} meaning={meaning} />
      <details className="ev-before">
        <summary>Read the original page</summary>
        <Line line={book.pages[1]} meaning={meaning} />
      </details>
      <p>Choose what {book.teller} saw that day.</p>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => pairWinter(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask the storyteller"
      />
    </>
  );
}
const tale = {
  id: WINTERS,
  nights: winters,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextWinter(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Three women arrive with a slip for four beds. Who is missing? Spend eight evenings with Hana at the rest house, the same eight with Fawzi in the store, then see them from Lubna’s kitchen. Listen for the difference between I saw and I thought.',
  closing: 'Your turn to put the bowl away',
};
export default function Winters(props) {
  return <Serial {...props} tale={tale} />;
}
