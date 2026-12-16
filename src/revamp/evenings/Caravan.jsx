import { useState } from 'react';
import Serial from './Serial.jsx';
import { Arabic, Key } from './Leaf.jsx';
import { CARAVAN } from './serialLog.js';
import { available, nextMatch, match, headings, letters } from './tales/caravan/matching.js';
import { caravan } from './tales/caravan/index.js';
import * as artwork from './art/caravan.js';

// Never list future return dates, reasons or cargo. A partially filled
// return slip moves a name only when all three fields have been established.
const crew = [...caravan].sort((a, b) => a.passenger.name.en.localeCompare(b.passenger.name.en));
function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <small>{line.en}</small>}
    </>
  );
}
function Slip({ passenger, meaning, lines = 3 }) {
  return (
    <div className="ev-before">
      <small>Return slip</small>
      <Line line={passenger.name} meaning={meaning} />
      {lines >= 2 && (
        <>
          <small>Reason for leaving</small>
          <Line line={passenger.reason} meaning={meaning} />
        </>
      )}
      {lines >= 3 && (
        <>
          <small>Left with us</small>
          <Line line={passenger.cargo} meaning={meaning} />
        </>
      )}
    </div>
  );
}
function PassengerList({ file, meaning, label, task }) {
  const count = file.marks.length + Number(file.step >= 9);
  const [visible, set] = useState(false),
    [departed, select] = useState(false),
    [selected, inspect] = useState(null);
  const pending = caravan[file.marks.length];
  const group = crew.filter((b) => b.number <= count === departed);
  function filter(returned) {
    select(returned);
    inspect(null);
  }
  function reveal(value) {
    if (!visible) {
      filter(task === 'Earlier luggage' || count === 24);
    }
    set(value);
  }
  return (
    <>
      {pending && task && file.step >= 7 && file.step <= 8 && (
        <Slip passenger={pending.passenger} lines={file.step - 6} meaning={meaning} />
      )}
      <div className="ev-actions">
        <Key aria-expanded={visible} onClick={() => reveal(!visible)}>
          {visible ? 'Close the ledger' : 'Check the ledger'}
        </Key>
        {visible && !task && label}
      </div>
      {visible && (
        <aside aria-label="Passenger ledger" className="ev-script">
          <p>One patch for each traveller. A name moves home when you finish its return slip.</p>
          <div className="ev-actions">
            <Key aria-pressed={!departed} onClick={() => filter(false)}>
              On the road · {24 - count}
            </Key>
            <Key aria-pressed={departed} onClick={() => filter(true)}>
              Returning · {count}
            </Key>
          </div>
          {selected && (
            <div role="status">
              <small>
                {selected.number <= count
                  ? 'Night ' + selected.number + ' · ' + selected.post
                  : 'Still travelling'}
              </small>
              {selected.number <= count ? (
                <Slip passenger={selected.passenger} meaning={meaning} />
              ) : (
                <Line line={selected.passenger.name} meaning={meaning} />
              )}
              <small>Trade</small>
              <Line line={selected.passenger.trade} meaning={meaning} />
            </div>
          )}
          {group.length ? (
            <div className="ev-grid">
              {group.map((b) => (
                <Key
                  key={b.id}
                  aria-label={
                    'Inspect ' + b.passenger.name.ar + (meaning ? ' · ' + b.passenger.name.en : '')
                  }
                  aria-pressed={selected === b}
                  onClick={(event) => {
                    inspect(b);
                    event.currentTarget.closest('aside')?.scrollIntoView?.({ block: 'start' });
                  }}
                >
                  <Line line={b.passenger.name} meaning={meaning} />
                </Key>
              ))}
            </div>
          ) : (
            <p>
              {departed
                ? 'Nobody has set out for home yet.'
                : 'Everybody has turned back. The cord is empty.'}
            </p>
          )}
          <div className="ev-actions">
            <Key onClick={() => reveal(false)}>Put the ledger away</Key>
          </div>
        </aside>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const at = file.packed ?? 0,
    limit = available(file);
  if (!limit) return <small>The baggage table opens after your first six nights.</small>;
  return (
    <Key onClick={() => open('matching')}>
      {at === limit
        ? 'Read letters from home'
        : 'Baggage table · ' + Math.floor(at / 2) + ' of ' + limit / 2 + ' matched'}
    </Key>
  );
}
function Mail({ batch, meaning }) {
  const letter = letters[batch];
  return (
    <div className="ev-before">
      <small>From {letter.speaker}</small>
      <Line line={letter} meaning={meaning} />
    </div>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const [wrong, setWrong] = useState(false),
    [show, showClue] = useState(false);
  const step = nextMatch(file),
    at = file.packed ?? 0;
  const back = (
    <Key first={!step} onClick={() => open('overview')}>
      Back to the journey
    </Key>
  );
  if (!step)
    return (
      <>
        <h3>Letters from home</h3>
        <p>You matched {at / 2} people with their belongings.</p>
        <div className="ev-actions">
          {back}
          {label}
        </div>
        {letters
          .slice(0, at / 12)
          .reverse()
          .map((l, i) => (
            <Mail batch={at / 12 - 1 - i} meaning={meaning} key={l.speaker} />
          ))}
      </>
    );
  const { book, field, target, face, choices, batch, slot } = step;
  return (
    <>
      <div className="ev-kicker">
        Baggage table · Nights {batch * 6 + 1} to {batch * 6 + 6} · Bundle {(slot % 6) + 1} of 6
      </div>
      {at > 0 && at % 12 === 0 && <Mail batch={batch - 1} meaning={meaning} />}
      <p>Match the labels for each traveller. Six complete bundles bring a letter from home.</p>
      <div className="ev-before">
        {face.map((part) => (
          <div key={part}>
            <small>{headings[part]}</small>
            <Line line={book.passenger[part]} meaning={meaning} />
          </div>
        ))}
      </div>
      <h3>{headings[field]}</h3>
      <div className="ev-actions">
        {label}
        <Key aria-expanded={show} onClick={() => showClue(!show)}>
          Show the slip
        </Key>
        {back}
      </div>
      {show && (
        <>
          <small>
            Night {book.number} · {book.title}
          </small>
          <Slip passenger={book.passenger} meaning={meaning} />
          <Line line={book.passenger.trade} meaning={meaning} />
        </>
      )}
      {wrong && (
        <p className="ev-message" role="status">
          That label belongs to a different bundle. Check the slip from night {book.number}.
        </p>
      )}
      <div className={field === 'reason' ? 'ev-cards' : 'ev-grid'}>
        {choices.map((line, j) => (
          <Key
            key={line.ar}
            first={j === 0}
            onClick={() => {
              if (line.ar !== target.ar) {
                setWrong(true);
                return;
              }
              commit((old) => match(old, line.ar));
            }}
          >
            <Line line={line} meaning={meaning} />
          </Key>
        ))}
      </div>
    </>
  );
}
const tale = {
  Matching,
  MatchingLink,
  desk: (file) => (nextMatch(file)?.book.number ?? file.marks.length) - 1,
  id: CARAVAN,
  nights: caravan,
  artwork,
  Ledger: PassengerList,
  intro:
    'Each patch on the cord is a traveller. One person turns back every night. File the name, the reason and the item they leave behind. Use your ledger to find out who is still travelling.',
  closing: 'A school in the market',
};
export default function Caravan(props) {
  return <Serial {...props} tale={tale} />;
}
