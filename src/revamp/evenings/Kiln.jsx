import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { KILN, kilnLimit } from './serialLog.js';
import { kiln, nextCall, callOut } from './tales/kiln/index.js';
import * as artwork from './art/kiln.js';

function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Salma · {book.number}/24
    </small>
  );
}
function Say({ line, meaning }) {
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
      <small>One job, two speakers · {book.actor.en} did the work</small>
      <Say line={book.original} meaning={meaning} />
      <small>
        {book.pass.from.en} to {book.pass.to.en}
      </small>
      <Say line={book.pass.result} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, task, meaning }) {
  const b = kiln[file.marks.length];
  if (!task || ![5, 8].includes(file.step) || !b) return null;
  return (
    <div className="ev-before">
      <small>The sisters are practising together.</small>
      <Say line={b.original} meaning={meaning} />
    </div>
  );
}
function Pick({ choices, meaning, answer, hint, apply, children, help }) {
  const [miss, warn] = useState(false),
    [hinted, show] = useState(false);
  return (
    <>
      {miss && (
        <p className="ev-message" role="status">
          {hint}
        </p>
      )}
      <div className="ev-cards">
        {choices.map((p, i) => (
          <Key
            className="ev-end"
            key={i}
            first={!i}
            onClick={() => {
              warn(p.ar !== answer.ar);
              apply(p);
            }}
          >
            <Arabic>{p.ar}</Arabic>
            {meaning && <small>{p.en}</small>}
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        {children}
        <Key aria-expanded={hinted} onClick={() => show(!hinted)}>
          Salma’s example
        </Key>
      </div>
      {hinted && (
        <div className="ev-before">
          <Say line={help ?? answer} meaning={meaning} />
          <p>{hint}</p>
        </div>
      )}
    </>
  );
}
function Forecast({ book, file, send, meaning }) {
  const { pass } = book;
  return (
    <>
      <h3>{file.turned ? 'Pass the cup' : 'Who did the work?'}</h3>
      {file.turned ? (
        <>
          <small>
            {pass.who.en} did the work. {pass.from.en} is speaking now.
          </small>
          <Say line={pass.prompt} meaning={meaning} />
          <Pick
            key="next"
            choices={book.forms}
            meaning={meaning}
            answer={pass.result}
            hint={pass.hint}
            apply={(p) => send('pass', p.ar)}
          />
        </>
      ) : (
        <>
          <small>
            Practice only · The three sisters take turns. Look for I, you or the third sister in the
            verb ending.
          </small>
          <Say line={book.original} meaning={meaning} />
          <Pick
            key="first"
            choices={book.names}
            meaning={meaning}
            answer={book.actor}
            hint={book.reason}
            apply={(p) => send('actor', p.ar)}
          />
        </>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.called ?? 0,
    limit = kilnLimit(file) * 2;
  return limit ? (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the workshop calls' : 'Call across the workshop'} · {count}/{limit}
    </Key>
  ) : (
    <small>After four nights try the same line with one listener, a pair and a group.</small>
  );
}
function Cards({ limit, back, label, meaning }) {
  const [selected, choose] = useState(limit - 1);
  const { title, sheet } = kiln[selected];
  return (
    <>
      <h3>One job, four audiences</h3>
      <div className="ev-actions">
        {back}
        {label}
      </div>
      <div className="ev-actions">
        <Key disabled={!selected} onClick={() => choose(selected - 1)}>
          Earlier job
        </Key>
        <Key disabled={selected === limit - 1} onClick={() => choose(selected + 1)}>
          Later job
        </Key>
      </div>
      <p>
        {selected + 1} · {title}
      </p>
      {sheet.calls.map(({ person, whole }) => (
        <div key={person.ar} className="ev-before">
          <Say line={whole} meaning={meaning} />
          {meaning && <small>{person.reason}</small>}
        </div>
      ))}
    </>
  );
}
function Matching({ file, label, open, commit, meaning }) {
  const job = nextCall(file);
  const back = (
    <Key first={!job} onClick={() => open('overview')}>
      Back to Salma
    </Key>
  );
  if (!job) return <Cards back={back} label={label} meaning={meaning} limit={kilnLimit(file)} />;
  const { answer, choices, cursor, swap, original, replacement, explanation } = job;
  return (
    <>
      <small>
        Job {1 + Math.floor(cursor / 2)} of {kilnLimit(file)} · Night {job.book.number}
      </small>
      <h3>{swap ? 'A different audience' : 'Who is being addressed?'}</h3>
      {swap ? (
        <>
          <small>Earlier call</small>
          <Say line={original.whole} meaning={meaning} />
          <p>Tell {replacement.person.en} they did that job. Change only the ending.</p>
          <Arabic>{replacement.person.called}، …</Arabic>
        </>
      ) : (
        <>
          <p>
            Someone is saying “you”. Read the end of the verb to find the listener or listeners.
          </p>
          <Say line={original.voice} meaning={meaning} />
        </>
      )}
      <Pick
        choices={choices}
        meaning={meaning}
        answer={answer}
        hint={explanation}
        help={(swap ? replacement : original).whole}
        apply={(p) => {
          if (answer === p) commit((log) => callOut(log, cursor, p.ar));
        }}
      >
        {back}
        {label}
      </Pick>
    </>
  );
}
const tale = {
  id: KILN,
  nights: kiln,
  artwork,
  Address,
  Receipt,
  Ledger,
  Forecast,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextCall(file)?.book.number ?? kilnLimit(file)) - 1,
  intro:
    'Six visitors pick up a cup. Nobody buys it. When their father goes away, Salma, Rasha and Hanaa must decide which marks to keep. Follow the hands at work and pass their words from sister to sister.',
  closing: 'Seven more stools',
};
export default function Kiln(props) {
  return <Serial {...props} tale={tale} />;
}
