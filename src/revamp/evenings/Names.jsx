import { Key, Arabic } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { NAMES, namesLimit } from './serialLog.js';
import { names, nextName, setName, messageAt } from './tales/names/index.js';
import * as artwork from './art/names.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Nahla · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  const { name, first, last } = book.card;
  return (
    <div className="ev-before">
      <small>Nahla’s slip · {name.en}</small>
      <Line line={name} meaning={false} />
      <small>First letter · {first.glyph}</small>
      <Line line={first} meaning={meaning} />
      <small>Last letter · {last.glyph}</small>
      <Line line={last} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Copy the borrowed name</h3>
      <small>
        Which name did the guest give tonight? Copy it from the second page. Use the form for a name
        on its own. The last vowel may change.
      </small>
      <DeskCards
        side={book.connect}
        send={(ar) => send('copyName', ar)}
        meaning={meaning}
        label="Read with Nahla"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.initials ?? 0,
    limit = namesLimit(file);
  if (!limit) return <small>Retell four nights to uncover the first word.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the letters' : 'Hang the slips'} · {count}/{limit}
    </Key>
  );
}
function Message({ count, meaning }) {
  const message = messageAt(count);
  return (
    <div className="ev-before">
      <small>First letters · {count}/24</small>
      {count === 0 ? (
        <p>Hang each name in order. Its first letter will appear here.</p>
      ) : (
        <>
          <Arabic>{[message.ar, message.pending].filter(Boolean).join(' ')}</Arabic>
          {meaning && <p>{message.en}</p>}
          <small>
            Last slip · {names[count - 1].card.name.en} · {names[count - 1].card.first.glyph}
          </small>
        </>
      )}
    </div>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextName(file),
    count = file.initials ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Nahla
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>{count === 24 ? 'Under the last seat' : 'The line so far'}</h3>
        {nav}
        <Message count={count} meaning={meaning} />
        {count < 24 && <p>Retell night {count + 4} for the next four slips.</p>}
        {names.slice(0, count).map(({ id, number, card }) => (
          <div className="ev-before" key={id}>
            <small>
              {number} · {card.first.glyph}
            </small>
            <Line line={card.name} meaning={meaning} />
            <Line line={card.clue} meaning={meaning} />
          </div>
        ))}
      </>
    );
  const { book, cursor } = job;
  return (
    <>
      <small>
        Slip {cursor + 1}/24 · {artwork.composition(book.number, false).landmarks[0].name}
      </small>
      <h3>Which name goes with this memory?</h3>
      {nav}
      <Message count={count} meaning={meaning} />
      <Line line={book.card.clue} meaning={meaning} />
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => setName(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Nahla"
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
  id: NAMES,
  nights: names,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextName(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'The guest has a name for everyone who asks. Follow the first and last letters of each name. Count an initial hamza written on an alif as alif for this puzzle. After four nights, hang the names to read a message.',
  closing: 'A line for two',
};
export default function Names(props) {
  return <Serial {...props} tale={tale} />;
}
