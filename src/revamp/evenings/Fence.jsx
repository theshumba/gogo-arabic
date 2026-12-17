import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { FENCE, fenceLimit } from './serialLog.js';
import { fence, history, nextNotch, arrange } from './tales/fence/index.js';
import * as artwork from './art/fence.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Salih · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>
        Across the fence · From {book.from.en} to {book.to.en}
      </small>
      <Line line={book.intro} meaning={meaning} />
      <Line line={book.connect.answer} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, meaning, send }) {
  return (
    <>
      <h3>Now speak as {book.partner.en}</h3>
      <small>
        Practice exchange · Khalil lives west of the fence. Munir lives east. Tell the same exchange
        from the other side.
      </small>
      <div className="ev-before">
        <Line line={book.intro} meaning={meaning} />
      </div>
      <DeskCards
        side={book.connect}
        send={(ar) => send('speakAcross', ar)}
        meaning={meaning}
        label="Swap sides with Salih"
      >
        <p>
          Change I to you and you to I. Listen for the short vowel at the end of the verb stem as
          you read.
        </p>
      </DeskCards>
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.bench ?? 0,
    limit = fenceLimit(file);
  if (!limit) return <small>Retell four nights to put the first decade in order.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the years' : 'Sort the years'} · {count}/{limit}
    </Key>
  );
}
function Memory({ row, meaning }) {
  return (
    <div className="ev-before">
      <small>{row.book.title}</small>
      <Line line={row.event} meaning={meaning} />
    </div>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextNotch(file);
  const nav = (
    <div className="ev-actions">
      <Key first={!job} onClick={() => open('overview')}>
        Back to Salih
      </Key>
      {label}
    </div>
  );
  if (!job)
    return (
      <>
        <h3>Six decades at the fence</h3>
        {nav}
        {file.bench < 18 && <p>Retell night {4 + (file.bench / 3) * 4} to open another decade.</p>}
        {history.slice(0, (file.bench / 3) * 4).map((row) => (
          <Memory key={row.book.id} row={row} meaning={meaning} />
        ))}
      </>
    );
  const { decade, turn, cursor, batch, visible } = job;
  return (
    <>
      <small>
        Years {10 * decade + 1} to {10 * decade + 10} · {turn + 1}/3
      </small>
      <h3>{['Which came first?', 'Which came last?', 'Which of these came earlier?'][turn]}</h3>
      {nav}
      <DeskCards
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => arrange(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Salih"
      />
      {turn >= 1 && <Memory row={batch[0]} meaning={meaning} />}
      {turn === 2 && <Memory row={batch[3]} meaning={meaning} />}
      <details>
        <summary>Read these years again</summary>
        {visible.map((row) => (
          <Memory key={row.book.id} row={row} meaning={meaning} />
        ))}
      </details>
    </>
  );
}
const tale = {
  id: FENCE,
  nights: fence,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextNotch(file)?.book.number ?? Math.max(1, file.marks.length)) - 1,
  intro:
    'Two neighbours, sixty years and eleven boards. Salih has until lunch to divide the fence into two equal shares. Practise talking from either side and put six decades of memories back in order.',
  closing: 'Who invited you today?',
};
export default function Fence(props) {
  return <Serial {...props} tale={tale} />;
}
