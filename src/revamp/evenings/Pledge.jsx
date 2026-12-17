import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';
import Serial from './Serial.jsx';
import { PLEDGE, pledgeLimit } from './serialLog.js';
import { pledge, rulings, nextCopy, report } from './tales/pledge/index.js';
import * as artwork from './art/pledge.js';

function Address({ book }) {
  return (
    <small>
      {artwork.composition(book.number, false).landmarks[0].name} · Tahir · {book.number}/24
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
function Receipt({ book, meaning }) {
  return (
    <div className="ev-before">
      <small>What your note established</small>
      <Sentence line={book.promise} meaning={meaning} />
    </div>
  );
}
function Ledger({ file, task, meaning }) {
  const b = pledge[file.marks.length];
  if (!task || !b?.questions[file.step - 3]?.source) return null;
  return (
    <div className="ev-before">
      <small>
        Practice note · Use only the words here. Answer “I don’t know” when the note leaves it open.
      </small>
      <Sentence line={b.proof} meaning={meaning} />
    </div>
  );
}
function Forecast({ book, file, send, meaning }) {
  const [miss, warn] = useState(false),
    [hint, show] = useState(false);
  const { stamp } = file,
    choice = book.pieces[stamp];
  return (
    <>
      <h3>What can you put your seal to?</h3>
      <small>Practice note · Set the story aside. Read this account on its own.</small>
      <Sentence line={book.proof} meaning={meaning} />
      <div className="ev-before" aria-live="polite">
        <small>Your copy · Fill the gap with what the note supports.</small>
        <Arabic>{book.draft.replace('_', choice ? '[' + choice.ar + ']' : '[…]')}</Arabic>
      </div>
      <div className="ev-actions">
        {book.pieces.map((p, i) => (
          <Key
            first={i === (stamp ?? 0)}
            className="ev-end"
            key={i}
            aria-pressed={i === stamp}
            onClick={() => {
              warn(false);
              send('draft', i);
            }}
          >
            <Arabic>{p.ar}</Arabic>
            {meaning && <small>{p.en}</small>}
          </Key>
        ))}
      </div>
      {miss && (
        <p role="status" className="ev-message">
          The note doesn’t support that copy. {book.questions[2].hint}
        </p>
      )}
      <div className="ev-actions">
        <Key
          className="ev-primary"
          disabled={!choice}
          onClick={() => {
            warn(choice.ar !== book.word);
            send('seal', stamp);
          }}
        >
          Seal this copy
        </Key>
        <Key aria-expanded={hint} onClick={() => show(!hint)}>
          See Tahir’s copy
        </Key>
      </div>
      {hint && (
        <>
          <p>{book.questions[2].hint}</p>
          <Sentence line={book.promise} meaning={meaning} />
        </>
      )}
    </>
  );
}
function MatchingLink({ file, open }) {
  const count = file.checked ?? 0,
    limit = pledgeLimit(file) * 2;
  return limit ? (
    <Key onClick={() => open('matching')}>
      {count === limit ? 'Read the paired notes' : 'Compare two accounts'} · {count}/{limit}
    </Key>
  ) : (
    <small>Tahir brings his first pairs of notes after four retellings.</small>
  );
}
function Copies({ limit, label, back, meaning }) {
  const [selected, choose] = useState(limit - 1);
  const { question, copies, rulings: answers, reasons } = pledge[selected].change;
  return (
    <>
      <h3>Two accounts, one question</h3>
      <div className="ev-actions">
        {back}
        {label}
      </div>
      <div className="ev-actions">
        {pledge.slice(0, limit).map((b, i) => (
          <Key key={b.id} aria-pressed={selected === i} onClick={() => choose(i)}>
            Note {b.number}
          </Key>
        ))}
      </div>
      <Sentence line={question} meaning={meaning} />
      {copies.map((line, i) => (
        <div className="ev-before" key={i}>
          <small>{i ? 'Replacement' : 'First account'}</small>
          <Sentence line={line} meaning={meaning} />
          <Sentence line={rulings[answers[i]]} meaning={meaning} />
          {meaning && <p>{reasons[i]}</p>}
        </div>
      ))}
    </>
  );
}
function Matching({ file, open, commit, meaning, label }) {
  const job = nextCopy(file),
    [miss, warn] = useState(false),
    [hint, show] = useState(false);
  const back = (
    <Key first={!job} onClick={() => open('overview')}>
      Back to Tahir
    </Key>
  );
  if (!job) return <Copies back={back} label={label} meaning={meaning} limit={pledgeLimit(file)} />;
  const { source, cursor, revision, book, question, answer, reason } = job;
  return (
    <>
      <small>
        Pair {Math.floor(cursor / 2) + 1} of {pledgeLimit(file)} · Night {book.number}
      </small>
      <h3>{revision ? 'A replacement arrives' : 'The first account'}</h3>
      <p>
        {revision
          ? 'Keep the question. Replace all earlier evidence with this note.'
          : 'Rely on this note alone. Answer “I don’t know” if it gives you too little to say yes or no.'}
      </p>
      <div className="ev-before">
        <Sentence line={source} meaning={meaning} />
      </div>
      <Sentence line={question} meaning={meaning} />
      {miss && (
        <p className="ev-message" role="status">
          {reason}
        </p>
      )}
      <div className="ev-actions">
        {rulings.map((p, i) => (
          <Key
            key={i}
            first={!i}
            className="ev-end"
            onClick={() => {
              if (p !== answer) {
                warn(true);
                return;
              }
              commit((old) => report(old, cursor, p.ar));
            }}
          >
            <Arabic>{p.ar}</Arabic>
            {meaning && <small>{p.en}</small>}
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        {back}
        {label}
        <Key aria-expanded={hint} onClick={() => show(!hint)}>
          Tahir’s reason
        </Key>
      </div>
      {hint && (
        <div className="ev-before">
          <Sentence line={answer} meaning={meaning} />
          <p>{reason}</p>
        </div>
      )}
    </>
  );
}
const tale = {
  id: PLEDGE,
  nights: pledge,
  artwork,
  Address,
  Forecast,
  Ledger,
  Receipt,
  Matching,
  MatchingLink,
  interval: 4,
  desk: (file) => (nextCopy(file)?.book.number ?? pledgeLimit(file)) - 1,
  intro:
    'A merchant loses his trade over one word. Tahir keeps the plank that bears it. See what the apprentice teaches his old master and decide which words you could put your own seal to.',
  closing: 'The other side of the plank',
};
export default function Pledge(props) {
  return <Serial {...props} tale={tale} />;
}
