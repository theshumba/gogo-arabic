import { Key, Arabic } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { EMBERS, embersLimit } from './serialLog.js';
import { embers, nextTray, passTray } from './tales/embers/index.js';
import * as artwork from './art/embers.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Khalida · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Talking about the guest</small>
      <Line line={book.report} meaning={meaning} />
      <small>Offering the meal in person</small>
      <Line line={book.offer} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Who is supper for?</h3>
      <div className="ev-before">
        <Line line={book.guest} meaning={meaning} />
        <Arabic>الْعَشَاءُ …</Arabic>
        {meaning && <p>Supper is …</p>}
      </div>
      <small>Tell Khalida about the visitors. Pick an ending for one, two or a group.</small>
      <DeskCards
        side={book.connect}
        send={(ar) => send('serveGuest', ar)}
        meaning={meaning}
        label="Ask about the ending"
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.handoffs ?? 0,
    limit = embersLimit(file);
  if (!limit) return <small>Retell four nights to see where the gifts went.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the register' : 'Follow the gifts'} · {count}/{limit}
    </Key>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextTray(file),
    count = file.handoffs ?? 0;
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Khalida
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>The nights of hospitality</h3>
        {nav}
        {count < 24 && <p>Retell night {count + 4} to open four more places.</p>}
        {embers.slice(0, count).map((book) => (
          <div key={book.id}>
            <small>
              Night {book.number} · The household of {book.host.en}
            </small>
            <Line line={book.gift} meaning={meaning} />
            <Line line={book.guest} meaning={meaning} />
            <Receipt book={book} meaning={meaning} />
          </div>
        ))}
      </>
    );
  const { book, before, cursor } = job;
  return (
    <>
      <small>
        Gift {cursor + 1}/24 · Night {book.number} · {book.title}
      </small>
      <h3>What came to {book.host.en}?</h3>
      {nav}
      <Line line={book.prompt} meaning={meaning} />
      <details className="ev-before">
        <summary>Look back at the handover</summary>
        {before && (
          <>
            <small>Last night · {before.host.en}</small>
            <Line line={before.pages[2]} meaning={meaning} />
          </>
        )}
        <small>Tonight · {book.host.en}</small>
        <Line line={book.pages[0]} meaning={meaning} />
      </details>
      <p>Choose the object that reached this household.</p>
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => passTray(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Khalida"
      />
    </>
  );
}
const tale = {
  id: EMBERS,
  nights: embers,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextTray(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Nawfal told us where the spoon ended up. Now Khalida tells us how it got there. Take supper to one guest, two or a group. After four nights follow the objects each family passed on.',
  closing: 'A place for you',
};
export default function Embers(props) {
  return <Serial {...props} tale={tale} />;
}
