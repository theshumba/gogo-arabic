import { useState } from 'react';
import { Key } from './Leaf.jsx';
import { Line, DeskCards } from './DeskCards.jsx';
import Serial from './Serial.jsx';
import { STABLE, stableLimit } from './serialLog.js';
import { stable, boardAt, nextShift, assign } from './tales/stable/index.js';
import * as artwork from './art/stable.js';

function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Dawud · {book.number}/24
    </small>
  );
}
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>Your request</small>
      <Line line={book.request} meaning={meaning} />
      <small>{book.person.en} replies</small>
      <Line line={book.offer.answer} meaning={meaning} />
    </div>
  );
}
function Forecast({ file, book, meaning, send }) {
  const second = file.asked,
    side = second ? book.offer : book.pick;
  return (
    <>
      <h3>{second ? 'Now answer for ' + book.person.en : 'A favour to ask'}</h3>
      <small>
        {second
          ? 'Which offer matches your request?'
          : 'Match both the person and the job on Dawud’s practice card.'}
      </small>
      <div className="ev-before">
        <Line line={second ? book.request : book.directions} meaning={meaning} />
      </div>
      <DeskCards
        key={second ? 'offer' : 'request'}
        side={side}
        send={(ar) => send(second ? 'offer' : 'request', ar)}
        meaning={meaning}
        label="Ask Dawud"
      >
        <p>Amal and Zaynab are women. Jamil and Farid are men.</p>
      </DeskCards>
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.assigned ?? 0,
    limit = stableLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the rota' : 'Fill the rota'} · {count}/{limit}
    </Key>
  ) : (
    <small>Retell four nights to help with Dawud’s rota.</small>
  );
}
function Board({ rows, meaning }) {
  return (
    <div className="ev-before">
      {rows.map(({ job, person }) => (
        <Line
          key={job.name.ar}
          line={{ ar: person.ar + ' · ' + job.name.ar, en: person.en + ' · ' + job.name.en }}
          meaning={meaning}
        />
      ))}
    </div>
  );
}
function Rota({ limit, back, label, meaning }) {
  const [at, choose] = useState(limit / 2 - 1);
  const rows = boardAt(at);
  return (
    <>
      <h3>
        Day {at + 1} · {rows[0].book.title}
      </h3>
      <div className="ev-actions">
        {back}
        {label}
        {at > 0 && <Key onClick={() => choose(at - 1)}>Previous day</Key>}
        {at + 1 < limit / 2 && <Key onClick={() => choose(at + 1)}>Next day</Key>}
      </div>
      <Board rows={rows} meaning={meaning} />
      {rows.map(({ person, job }) => (
        <div className="ev-before" key={job.name.ar}>
          <small>{person.en}</small>
          <Line line={job.offer} meaning={meaning} />
        </div>
      ))}
    </>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const job = nextShift(file);
  const back = (
    <Key first={!job} onClick={() => open('overview')}>
      Back to the stable
    </Key>
  );
  if (!job) return <Rota limit={stableLimit(file)} back={back} label={label} meaning={meaning} />;
  const { cursor, i, turn, filled, deny, question } = job;
  return (
    <>
      <small>
        Practice day {i + 1} · One job each · {turn + 1} of 2
      </small>
      <h3>Who can take this job?</h3>
      <div className="ev-actions">
        {back}
        {label}
      </div>
      <small>Already working</small>
      <Board rows={filled} meaning={meaning} />
      {deny && (
        <>
          <small>A message from the yard</small>
          <Line line={deny} meaning={meaning} />
        </>
      )}
      <div className="ev-before">
        <small>Job to fill</small>
        <Line line={question} meaning={meaning} />
      </div>
      <DeskCards
        key={cursor}
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => assign(log, cursor, ar));
        }}
        meaning={meaning}
        label="Ask Dawud"
      >
        <p>
          Cross off everyone already on the rota. If someone has sent word they cannot do the job,
          cross them off too.
        </p>
      </DeskCards>
    </>
  );
}
const tale = {
  id: STABLE,
  nights: stable,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => nextShift(file)?.i ?? stableLimit(file) / 2 - 1,
  intro:
    'Mazin has news. Apparently a donkey has inherited the farm. Ask Dawud why four cousins are suddenly so polite to Ward, then help them share the work.',
  closing: 'A place in Grandfather’s shade',
};
export default function Stable(props) {
  return <Serial {...props} tale={tale} />;
}
