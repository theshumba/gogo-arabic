import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { RIVER, riverLimit } from './serialLog.js';
import { river, routeAt, nextLeg, walkRoute } from './tales/river/index.js';
import * as artwork from './art/river.js';
function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · {book.teller} · {book.number}/24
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
      <small>{book.teller} at the compass</small>
      <Line line={book.prompt} meaning={meaning} />
      <small>{book.listener} at the same spot</small>
      <Line line={book.receipt} meaning={meaning} />
    </div>
  );
}
function Compass({ side, send, meaning }) {
  const [miss, warn] = useState(false),
    [help, show] = useState(false);
  return (
    <>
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
              send(line.ar);
            }}
          >
            <Arabic>{line.ar}</Arabic>
            {meaning && <small>{line.en}</small>}
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        <Key aria-expanded={help} onClick={() => show(!help)}>
          Said’s compass
        </Key>
      </div>
      {help && (
        <div className="ev-before">
          <small>Clockwise from north</small>
          <p>
            North, east, south, west, then north again. Right goes clockwise. Left goes the other
            way.
          </p>
          <p>{side.hint}</p>
          <Line line={side.answer} meaning={meaning} />
        </div>
      )}
    </>
  );
}
function Forecast({ file, book, meaning, send }) {
  const second = file.pivot,
    side = second ? book.back : book.front;
  return (
    <>
      <h3>{second ? book.listener + ' turns to look' : book.teller + ' places the marker'}</h3>
      <small>
        Practice compass ·{' '}
        {second
          ? 'Same marker, same spot. Where is it for ' + book.listener + '?'
          : 'Which direction is the marker from ' + book.teller + '?'}
      </small>
      <div className="ev-before">
        {second && (
          <>
            <small>Marker</small>
            <Line line={book.front.answer} meaning={meaning} />
          </>
        )}
        <Line line={side.prompt} meaning={meaning} />
      </div>
      <Compass
        key={second ? 'turn' : 'face'}
        side={side}
        send={(ar) => send(second ? 'turn' : 'face', ar)}
        meaning={meaning}
      />
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.traced ?? 0,
    limit = riverLimit(file);
  return limit ? (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the routes' : 'Walk the map'} · {count}/{limit}
    </Key>
  ) : (
    <small>Retell four nights for Said’s first map.</small>
  );
}
function RouteBook({ limit, back, label, meaning }) {
  const [at, choose] = useState(limit / 3 - 1);
  const { book, start, legs } = routeAt(at);
  return (
    <>
      <h3>
        Route {book.number} · {book.title}
      </h3>
      <div className="ev-actions">
        {back}
        {label}
        {at > 0 && <Key onClick={() => choose(at - 1)}>Previous route</Key>}
        {at + 1 < limit / 3 && <Key onClick={() => choose(at + 1)}>Next route</Key>}
      </div>
      <small>Starting direction</small>
      <Line line={start} meaning={meaning} />
      {legs.map(({ k, prompt, answer }) => (
        <div className="ev-before" key={k}>
          <small>Leg {k + 1}</small>
          <Line line={prompt} meaning={meaning} />
          <Line line={answer} meaning={meaning} />
        </div>
      ))}
    </>
  );
}
function Matching({ file, open, commit, label, meaning }) {
  const [earlier, see] = useState(false);
  const job = nextLeg(file);
  const back = (
    <Key first={!job} onClick={() => open('overview')}>
      Back to the river
    </Key>
  );
  if (!job)
    return <RouteBook limit={riverLimit(file)} back={back} label={label} meaning={meaning} />;
  const { book, cursor, heading, prompt, k, route } = job;
  return (
    <>
      <small>
        Practice route {book.number} · {book.title} · Leg {k + 1} of 3
      </small>
      <h3>Which way now?</h3>
      <div className="ev-actions">
        {back}
        {label}
        {k > 0 && (
          <Key aria-expanded={earlier} onClick={() => see(!earlier)}>
            Earlier on this route
          </Key>
        )}
      </div>
      {earlier && (
        <div className="ev-before">
          <Line line={route.start} meaning={meaning} />
          {route.legs.slice(0, k).map((leg) => (
            <div key={leg.k}>
              <Line line={leg.prompt} meaning={meaning} />
              <Line line={leg.answer} meaning={meaning} />
            </div>
          ))}
        </div>
      )}
      <div className="ev-before">
        <Line line={heading} meaning={meaning} />
        <Line line={prompt} meaning={meaning} />
      </div>
      <Compass
        key={cursor}
        side={job}
        send={(ar) => {
          if (ar === job.answer.ar) commit((log) => walkRoute(log, cursor, ar));
        }}
        meaning={meaning}
      />
    </>
  );
}
const tale = {
  id: RIVER,
  nights: river,
  artwork,
  Address,
  Receipt,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextLeg(file)?.book.number ?? riverLimit(file) / 3) - 1,
  intro:
    'A bridge stands on dry land. A teacher finds himself on an island. Follow the river with Shafi and Hanan on alternate nights, then take turns at the same paper compass.',
  closing: 'A dot for the teacher',
};
export default function River(props) {
  return <Serial {...props} tale={tale} />;
}
