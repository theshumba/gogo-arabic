import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { COUNTER, counterLimit } from './serialLog.js';
import { counter, nextParcel, reserve, rounds } from './tales/counter/index.js';
import * as artwork from './art/counter.js';

function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Day {book.day} of 40 ·{' '}
      {book.person.en}
    </small>
  );
}
function Sentence({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
    </>
  );
}
function Contents({ book, meaning }) {
  return (
    <div className="ev-before">
      {book.goods
        .filter((g) => g.wanted)
        .map((g) => (
          <Sentence key={g.ar} line={g} meaning={meaning} />
        ))}
    </div>
  );
}
function Receipt({ book, meaning }) {
  return (
    <>
      <small>Practice order for {book.person.en}</small>
      <Sentence line={book.order} meaning={meaning} />
      <Contents book={book} meaning={meaning} />
    </>
  );
}
function Ledger({ file, task, meaning }) {
  const book = counter[file.marks.length];
  if (!task || !book?.questions[file.step - 3]?.source) return null;
  return (
    <div className="ev-before">
      <small>{book.person.en} · Practice order</small>
      <Sentence line={book.order} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, file, send, meaning }) {
  const [miss, warn] = useState(false),
    [hint, show] = useState(false);
  const { basket = '' } = file;
  const full = basket.length === 2;
  const score = [...basket].filter((i) => book.goods[i].wanted).length;
  return (
    <>
      <h3>Serve {book.person.en}</h3>
      <p>
        Try a separate order from the same customer. Pick two items from the shelf. Pick again to
        put one back.
      </p>
      <Sentence line={book.order} meaning={meaning} />
      <small role="status">In your basket · {basket.length}/2</small>
      <div className="ev-actions">
        {book.goods.map((g, i) => {
          const selected = basket.includes(String(i));
          return (
            <Key
              key={i}
              first={!i}
              aria-pressed={selected}
              className="ev-end"
              disabled={full && !selected}
              onClick={() => {
                warn(false);
                if (!full || selected) send('pack', i);
              }}
            >
              <small>
                {i + 1} · {selected ? 'In basket' : 'On shelf'}
              </small>
              <Arabic>{g.ar}</Arabic>
              {meaning && <small>{g.en}</small>}
            </Key>
          );
        })}
      </div>
      {miss && (
        <p role="status" className="ev-message">
          {score
            ? 'One item fits. Put the other back and look again.'
            : 'Check both items against the request. Put them back to try another pair.'}
        </p>
      )}
      <div className="ev-actions">
        <Key
          className="ev-primary"
          disabled={!full}
          onClick={() => {
            warn(score !== 2);
            send('serve', basket);
          }}
        >
          Hand over the basket
        </Key>
        <Key aria-expanded={hint} onClick={() => show(!hint)}>
          What to pack
        </Key>
      </div>
      {hint && (
        <>
          <p>{book.clue}</p>
          <Contents book={book} meaning={meaning} />
        </>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.orders?.length ?? 0,
    limit = counterLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Review the rounds' : 'Run the second shift'} · {count}/{limit}
    </Key>
  ) : (
    <small>The second shift opens after four retellings.</small>
  );
}
function Offer({ client, meaning, item }) {
  return (
    <div className="ev-before">
      <small>
        {client.person.en}
        {item ? ' · Packed' : ''}
      </small>
      <Sentence line={client.note} meaning={meaning} />
      {item && <Sentence line={item} meaning={meaning} />}
    </div>
  );
}
function Matching({ file, commit, open, meaning, label }) {
  const job = nextParcel(file),
    [miss, warn] = useState(false),
    [hint, show] = useState(false);
  const end = counterLimit(file) / 4;
  const [review, select] = useState(end - 1);
  const back = (
    <Key first={!job} onClick={() => open('overview')}>
      Back to Bashir
    </Key>
  );
  if (!job) {
    const batch = rounds[review];
    return (
      <>
        <h3>Everyone went home with something</h3>
        <div className="ev-actions">
          {back}
          {label}
        </div>
        <div className="ev-actions">
          {rounds.slice(0, end).map((_, i) => (
            <Key key={i} aria-pressed={review === i} onClick={() => select(i)}>
              Round {i + 1}
            </Key>
          ))}
        </div>
        {batch.clients.map((c, i) => (
          <Offer
            key={i}
            client={c}
            meaning={meaning}
            item={batch.goods[file.orders[review * 4 + i]]}
          />
        ))}
      </>
    );
  }
  const { batch, slot, cursor, clients, goods, rules, answer, possible, used } = job;
  const choose = (i) => commit((old) => reserve(old, cursor, i));
  return (
    <>
      <small>
        Second shift · Round {batch + 1} of {end} · Customer {slot + 1}/4
      </small>
      <h3>One parcel each</h3>
      <p>
        These are new requests. Use each item once. Read ahead to see who can take a substitute.
      </p>
      <Offer client={clients[slot]} meaning={meaning} />
      {!possible && (
        <p role="status" className="ev-message">
          Something needed later has gone into an earlier parcel. Undo until the shelf has enough
          for everyone.
        </p>
      )}
      {miss && (
        <p role="status" className="ev-message">
          {clients[slot].person.en} asked for something else. Look for the words after the request.
        </p>
      )}
      <div className="ev-actions">
        {goods.map((g, i) => (
          <Key
            first={possible && i === goods.findIndex((_, j) => !used.includes(String(j)))}
            key={i}
            className="ev-end"
            disabled={used.includes(String(i)) || !possible}
            onClick={() => {
              if (!rules[slot].includes(String(i))) {
                warn(true);
                return;
              }
              choose(i);
            }}
          >
            <Arabic>{g.ar}</Arabic>
            {meaning && <small>{g.en}</small>}
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        <Key first={!possible} disabled={slot === 0} onClick={() => choose('undo')}>
          Undo last parcel
        </Key>
        {label}
        <Key aria-expanded={hint} onClick={() => show(!hint)}>
          Plan this round
        </Key>
      </div>
      {hint && (
        <div className="ev-before">
          <p>Reserve the only choices first. Then see what’s left for each neighbour.</p>
          {clients.map((c, j) => (
            <div key={j}>
              <small>{c.person.en}</small>
              <Sentence line={goods[answer[j]]} meaning={meaning} />
            </div>
          ))}
        </div>
      )}
      {slot < 3 && (
        <>
          <h4>Still waiting</h4>
          {clients.slice(slot + 1).map((c) => (
            <Offer key={c.person.en} client={c} meaning={meaning} />
          ))}
        </>
      )}
      {slot > 0 && (
        <>
          <h4>Already packed</h4>
          {clients.slice(0, slot).map((c, i) => (
            <Offer key={i} client={c} meaning={meaning} item={goods[used[i]]} />
          ))}
        </>
      )}
      {back}
    </>
  );
}
const tale = {
  id: COUNTER,
  nights: counter,
  artwork,
  Address,
  Forecast,
  Ledger,
  Receipt,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => nextParcel(file)?.cursor ?? counterLimit(file) - 1,
  intro:
    'Bashir has inherited a shop. He can’t even put a price on an onion. Take the counter for forty days in twenty-four visits. Each customer brings a lesson, a request and one more clue about supper.',
  closing: 'The grocer sits down',
};
export default function Counter(props) {
  return <Serial {...props} tale={tale} />;
}
