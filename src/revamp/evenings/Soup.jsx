import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { SOUP, soupLimit } from './serialLog.js';
import { soup, nextBowl, serveGuest } from './tales/soup/index.js';
import * as artwork from './art/soup.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Harun · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>That night’s dishes · {book.formula}</small>
      <Line line={book.need} meaning={meaning} />
      <Line line={book.connect.answer} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Count the dishes</h3>
      <Line line={book.need} meaning={meaning} />
      <div className="ev-before">
        <Line line={book.pages[1]} meaning={meaning} />
      </div>
      <details className="ev-before">
        <summary>Read the two amounts</summary>
        {book.amounts.map((line, i) => (
          <div key={i}>
            <Line line={line} meaning={meaning} />
            <span aria-hidden="true">{'● '.repeat(i ? book.b : book.a)}</span>
          </div>
        ))}
      </details>
      <DeskCards
        side={book.connect}
        send={(ar) => send('fillBowl', ar)}
        meaning={meaning}
        label="Count with Harun"
      >
        <p>{book.formula}</p>
      </DeskCards>
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.bowls ?? 0,
    limit = soupLimit(file);
  if (!limit) return <small>Retell four nights to set four places at supper.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the cook’s account' : 'Set the supper table'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextBowl(file),
    count = file.bowls ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Harun
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>Harun’s account</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to set four more places.</p>}
        {Array.from({ length: count }, (_, bowls) => {
          const { book, answer, words } = nextBowl({ ...file, bowls });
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
      <small>Place {cursor + 1}/24</small>
      <h3>What belongs with this memory?</h3>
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
          if (ar === job.answer.ar) commit((log) => serveGuest(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask the cook"
      />
    </>
  );
}
const tale = {
  id: SOUP,
  nights: soup,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextBowl(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'A little blue bowl returns to the soup house with something different inside it every time. Count the dishes with Harun. Every four nights, match a guest’s memory to the gift that helped pay for supper.',
  closing: 'The mark under the bowl',
};
export default function Soup(props) {
  return <Serial {...props} tale={tale} />;
}
