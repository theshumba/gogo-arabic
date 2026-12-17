import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { CROSSING, crossingLimit } from './serialLog.js';
import { crossing, nextGuest, placeGuest } from './tales/crossing/index.js';
import * as artwork from './art/crossing.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Murad · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Ask one man</small>
      <Line line={book.man} meaning={meaning} />
      <small>Ask one woman</small>
      <Line line={book.woman} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Ask {book.guest.name.en}</h3>
      <small>
        Practise addressing one {book.guest.woman ? 'woman' : 'man'}. Keep the action and the
        listener in mind.
      </small>
      <div className="ev-before">
        <Line line={book.guest.name} meaning={meaning} />
        <p>{book.connect.answer.en}</p>
      </div>
      <DeskCards
        side={book.connect}
        send={(ar) => send('welcomeGuest', ar)}
        meaning={meaning}
        label="Read with Murad"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.guests ?? 0,
    limit = crossingLimit(file);
  if (!limit) return <small>Retell four nights to open Murad’s guest book.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the guest book' : 'Follow the guests'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextGuest(file);
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Murad
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>Every place we kept</h3>
        {nav}
        {file.guests < 24 && <p>Retell night {file.guests + 4} for the next four guests.</p>}
        {crossing.slice(0, file.guests).map(({ id, number, title, guest }) => (
          <div className="ev-before" key={id}>
            <small>
              Night {number} · {title}
            </small>
            <Line line={guest.name} meaning={meaning} />
            <Line line={guest.clue} meaning={meaning} />
            <Line line={guest.object} meaning={meaning} />
          </div>
        ))}
      </>
    );
  const { book, offset, cursor } = job;
  return (
    <>
      <small>
        Guest book {cursor + 1}/24 · {artwork.composition(book.number, false).landmarks[0].name}
      </small>
      <h3>
        {offset === 1
          ? 'Who came the following night?'
          : offset === -1
            ? 'Who came the night before?'
            : 'Which guest does Murad remember?'}
      </h3>
      {nav}
      <div className="ev-before">
        <Line line={book.guest.object} meaning={meaning} />
        <Line line={book.guest.clue} meaning={meaning} />
      </div>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => placeGuest(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Murad"
      />
      {job.evidence.map((b) => (
        <details key={b.id}>
          <summary>
            Read night {b.number} · {b.title}
          </summary>
          {b.pages.map((line) => (
            <Line key={line.ar} line={line} meaning={meaning} />
          ))}
        </details>
      ))}
    </>
  );
}
const tale = {
  id: CROSSING,
  nights: crossing,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextGuest(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Every night a stranger takes the last cushion. Every morning a question travels on. Ask each guest for something in Arabic, then change the listener. After four nights, follow a clue to a different guest.',
  closing: 'The first name on the page',
};
export default function Crossing(props) {
  return <Serial {...props} tale={tale} />;
}
