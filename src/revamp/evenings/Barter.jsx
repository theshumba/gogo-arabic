import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { BARTER, barterLimit } from './serialLog.js';
import { barter, circleAt, nextExchange, exchange } from './tales/barter/index.js';
import * as artwork from './art/barter.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Razan · {book.number}/24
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
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>{book.stall.name.en}’s slip</small>
      <Line line={book.card} meaning={meaning} />
      <small>Your reply</small>
      <Line line={book.answer} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, task, meaning }) {
  if (!task || ![5, 8].includes(file.step)) return null;
  return <Receipt book={barter[file.marks.length]} meaning={meaning} />;
}
function Side({ book, flipped, meaning, send }) {
  const [miss, warn] = useState(false),
    [help, show] = useState(false);
  const side = flipped ? book.back : book.front;
  return (
    <>
      <h3>{flipped ? 'Write the other side' : 'An offer for ' + book.stall.name.en}</h3>
      <small>Practice slip from {book.stall.name.en}</small>
      <Line line={book.card} meaning={meaning} />
      <div className="ev-before">
        <small>
          {flipped
            ? 'Your offer is ready. Ask for something your partner can give.'
            : 'Choose what you can offer to meet this request.'}
        </small>
        <Arabic>
          {flipped ? 'أُقَدِّمُ ' + book.front.answer.ar + ' وَأَطْلُبُ …' : 'أُقَدِّمُ …'}
        </Arabic>
      </div>
      {miss && (
        <p className="ev-message" role="status">
          {side.hint}
        </p>
      )}
      <div className="ev-cards">
        {side.choices.map((line, i) => (
          <Key
            first={!i}
            className="ev-end"
            key={line.ar}
            onClick={() => {
              warn(line !== side.answer);
              send(flipped ? 'ask' : 'give', line.ar);
            }}
          >
            <Arabic>{line.ar}</Arabic>
            {meaning && <small>{line.en}</small>}
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        <Key aria-expanded={help} onClick={() => show(!help)}>
          Help from Razan
        </Key>
      </div>
      {help && (
        <div className="ev-before">
          <p>{side.hint}</p>
          <Line line={side.answer} meaning={meaning} />
        </div>
      )}
    </>
  );
}
function Forecast({ file, ...props }) {
  return <Side key={file.flipped ? 'back' : 'front'} flipped={file.flipped} {...props} />;
}
function MatchingLink({ file, open }) {
  const count = file.linked ?? 0,
    limit = barterLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the circles' : 'Complete a circle'} · {count}/{limit}
    </Key>
  ) : (
    <small>Four visitors make a circle after your fourth retelling.</small>
  );
}
function MarketBook({ limit, back, label, meaning }) {
  const [group, choose] = useState(limit / 4 - 1);
  return (
    <>
      <h3>Who helped whom?</h3>
      <div className="ev-actions">
        {back}
        {label}
      </div>
      <div className="ev-actions">
        {Array.from({ length: limit / 4 }, (_, i) => (
          <Key key={i} aria-pressed={i === group} onClick={() => choose(i)}>
            Circle {i + 1}
          </Key>
        ))}
      </div>
      {circleAt(group).map(({ giver, recipient }) => (
        <div className="ev-before" key={giver.name.ar}>
          <small>{recipient.name.en} asked</small>
          <Line line={giver.clue} meaning={meaning} />
          <small>{giver.name.en} offered</small>
          <Line line={giver.offer} meaning={meaning} />
          {meaning && <small>{giver.reason}</small>}
        </div>
      ))}
    </>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextExchange(file),
    [miss, warn] = useState(false),
    [help, show] = useState(false);
  const back = (
    <Key first={!job} onClick={() => open('overview')}>
      Back to Razan
    </Key>
  );
  if (!job)
    return <MarketBook limit={barterLimit(file)} back={back} label={label} meaning={meaning} />;
  const { reverse, host, cursor, prompt, choices, answer, reason } = job;
  return (
    <>
      <small>
        Circle {job.group + 1} · {1 + (cursor % 4)} of 4
      </small>
      <h3>{reverse ? 'Who can help ' + host.en + '?' : 'Who needs ' + host.en + '’s offer?'}</h3>
      <small>
        Four new requests.{' '}
        {reverse
          ? 'Read the request and pick the right offer.'
          : 'Follow the offer to the person who needs it.'}
      </small>
      <div className="ev-before">
        <Line line={prompt} meaning={meaning} />
      </div>
      {miss && (
        <p className="ev-message" role="status">
          {reason}
        </p>
      )}
      <div className="ev-actions">
        {back}
        {label}
        <Key aria-expanded={help} onClick={() => show(!help)}>
          Follow the thread
        </Key>
      </div>
      {help && (
        <p>
          {reason} Choose {answer.en}.
        </p>
      )}
      <div className="ev-cards">
        {choices
          .filter((p) => p.name !== host)
          .map(({ name, line }, i) => (
            <Key
              key={name.ar}
              first={!i}
              className="ev-end"
              onClick={() => {
                if (name !== answer) {
                  warn(true);
                  return;
                }
                commit((log) => exchange(log, cursor, name.ar));
              }}
            >
              <small>{name.en}</small>
              <Arabic>{line.ar}</Arabic>
              {meaning && <small>{line.en}</small>}
            </Key>
          ))}
      </div>
    </>
  );
}
const tale = {
  id: BARTER,
  nights: barter,
  artwork,
  Address,
  Receipt,
  Ledger,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextExchange(file)?.book.number ?? barterLimit(file)) - 1,
  intro:
    'An empty basket takes the place of the evening riddle. Lamis offers an hour, Anas a good memory. What can two brothers do with a grudge? Write both sides of a reply and follow a favour around the room.',
  closing: 'The last slip in the basket',
};
export default function Barter(props) {
  return <Serial {...props} tale={tale} />;
}
