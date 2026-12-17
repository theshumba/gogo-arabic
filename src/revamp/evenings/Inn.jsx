import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { INN, innLimit } from './serialLog.js';
import { inn, nextPlace, serveGuest } from './tales/inn/index.js';
import * as artwork from './art/inn.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · {book.guest} · {book.number}/24
    </small>
  );
}
function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
    </>
  );
}
function Places({ selected, apply, first = true }) {
  return (
    <div
      className="ev-actions"
      role="group"
      dir="ltr"
      aria-label="Five places from your left to your right"
      style={{ flexWrap: 'nowrap', gap: 5 }}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Key
          first={first && n === (selected ?? 1)}
          key={n}
          disabled={!apply || n === 3}
          aria-label={n === 3 ? 'Place 3, held for the house' : 'Place ' + n}
          aria-pressed={selected === n}
          onClick={() => apply?.(n)}
          style={{ paddingInline: 0, flex: '1 1 0', minWidth: 0 }}
        >
          {n}
        </Key>
      ))}
    </div>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Your table · Place {book.target} from your left</small>
      <Line line={book.request} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, task, meaning }) {
  if (!task || ![5, 8].includes(file.step)) return null;
  return (
    <div className="ev-before">
      <small>Usama’s instruction · Count from your left, including the middle.</small>
      <Line line={inn[file.marks.length].request} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, file, send, meaning }) {
  const [miss, warn] = useState(false),
    [help, show] = useState(false);
  const { plate } = file;
  return (
    <>
      <h3>Set the table for {book.guest}</h3>
      <small>
        Practice · Follow Usama’s instruction from your side. Count place 3 but keep it for the
        house.
      </small>
      <Line line={book.request} meaning={meaning} />
      <Places
        selected={plate}
        apply={(n) => {
          warn(false);
          send('place', n);
        }}
      />
      <div aria-live="polite">
        <small>
          {plate ? 'Place ' + plate + ' from your left' : 'Choose a place, then serve.'}
        </small>
        {miss && (
          <p className="ev-message" role="status">
            {book.hint}
          </p>
        )}
      </div>
      <div className="ev-actions">
        <Key
          className="ev-primary"
          disabled={!plate}
          onClick={() => {
            warn(plate !== book.target);
            send('serve', plate);
          }}
        >
          Serve here
        </Key>
        <Key aria-expanded={help} onClick={() => show(!help)}>
          Show the place
        </Key>
      </div>
      {help && (
        <p>
          {book.hint} Choose place {book.target}.
        </p>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.served ?? 0,
    limit = innLimit(file) * 2;
  return limit ? (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the guest list' : 'Serve across the table'} · {count}/{limit}
    </Key>
  ) : (
    <small>After four retellings, try serving guests facing you across the table.</small>
  );
}
function GuestBook({ limit, back, label, meaning }) {
  const [i, set] = useState(limit - 1);
  const { guest, across } = inn[i];
  return (
    <>
      <h3>Across the table · {guest}</h3>
      <div className="ev-actions">
        {back}
        {label}
      </div>
      <div className="ev-actions">
        <Key disabled={!i} onClick={() => set(i - 1)}>
          Earlier guest
        </Key>
        <Key disabled={i === limit - 1} onClick={() => set(i + 1)}>
          Later guest
        </Key>
      </div>
      <small>Night {i + 1} · The guest faces you. Their right is your left.</small>
      {[across.first, across.change].map((line, k) => (
        <div key={k} className="ev-before">
          <Line line={line} meaning={meaning} />
          <p>
            {k ? 'New place' : 'First place'} · {k ? across.end : across.start}
          </p>
          {meaning && <small>{across.tips[k]}</small>}
        </div>
      ))}
    </>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextPlace(file),
    [help, show] = useState(false),
    [miss, warn] = useState(false);
  const back = (
    <Key first={!job} onClick={() => open('overview')}>
      Back to Usama
    </Key>
  );
  if (!job) return <GuestBook limit={innLimit(file)} back={back} label={label} meaning={meaning} />;
  const { book, cursor, request, prior, hint, answer } = job;
  return (
    <>
      <small>
        Guest {1 + Math.floor(cursor / 2)} of {innLimit(file)} · Night {book.number}
      </small>
      <h3>
        {book.guest} {prior ? 'asks you to move it' : 'faces you'}
      </h3>
      <p>Use your guest’s left and right. Their right is your left. Count the middle place too.</p>
      <Line line={request} meaning={meaning} />
      <small>
        {prior
          ? 'Start at the highlighted place, ' + prior + '. Where should the item go now?'
          : 'Choose the first place. Keep 3 for the house.'}
      </small>
      <Places
        selected={prior}
        apply={(n) => {
          if (n !== answer) {
            warn(true);
            return;
          }
          commit((log) => serveGuest(log, cursor, n));
        }}
      />
      {miss && (
        <p role="status" className="ev-message">
          {hint}
        </p>
      )}
      <div className="ev-actions">
        {back}
        {label}
        <Key aria-expanded={help} onClick={() => show(!help)}>
          Usama’s way
        </Key>
      </div>
      {help && (
        <p>
          {hint} Choose place {answer}.
        </p>
      )}
    </>
  );
}
const tale = {
  id: INN,
  nights: inn,
  artwork,
  Address,
  Receipt,
  Ledger,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextPlace(file)?.book.number ?? innLimit(file)) - 1,
  intro:
    'Every evening Usama sets four places at a table with five chairs. Take a different traveller’s place each night, open the little door behind the curtain and carry a very old letter home.',
  closing: 'The shortest delivery',
};
export default function Inn(props) {
  return <Serial {...props} tale={tale} />;
}
