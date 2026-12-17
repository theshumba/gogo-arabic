import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { OnTable } from './OnTable.jsx';
import { Action, Pair, Passage } from './Line.jsx';
import { words } from './script.js';
import { occasions } from './archive.js';
import { destinations, where } from './road.js';
import { catalogue } from './stories.js';
import { accountById } from './accounts/index.js';
import { candidates, caseStep, held, report, witnessCount, wordsAt } from './witness.js';

function Mark({ w, k, row, help, answer }) {
  const [a, start] = useState(null),
    [b, end] = useState(null),
    [hint, nudge] = useState('');
  const [target, last] = wordsAt(w, k),
    length = last - target + 1;
  const list = words(row[1]);
  function press(i) {
    nudge('');
    if (a === null || b !== null) {
      start(i);
      end(length === 1 ? i : null);
    } else if (i < a) {
      start(i);
    } else end(i);
  }
  function send() {
    if (a === target && b === last) answer('point', [a, b]);
    else
      nudge(
        a === target
          ? 'Keep the first word. Count ' + length + ' in all.'
          : 'Read the question again. Try another first word.'
      );
  }
  return (
    <>
      <div className="mr-inset">
        <Pair row={row[5]} help={help} />
        <small>
          {length === 1 ? 'Tap one word.' : 'Tap the first and last of ' + length + ' words.'} Tap
          again to start over.
        </small>
        <p className="mr-ar" dir="rtl" lang="ar">
          {list.map((t, i) => (
            <Fragment key={i}>
              {i ? ' ' : ''}
              <Action
                data-evidence={i}
                first={i === 0}
                className="mr-term"
                aria-pressed={a !== null && i >= a && i <= (b ?? a)}
                onClick={() => press(i)}
              >
                {t}
              </Action>
            </Fragment>
          ))}
        </p>
        <div role="status">
          {hint ||
            (a === null
              ? ''
              : b === null
                ? 'Now the last word.'
                : b - a + 1 + ' of ' + length + ' words')}
        </div>
        <Action primary data-offer-evidence disabled={b === null} onClick={send}>
          Give these words
        </Action>
        <Action
          onClick={() => {
            start(target);
            end(length === 1 ? target : null);
            nudge('The first word is marked.');
          }}
        >
          Show the first word
        </Action>
      </div>
    </>
  );
}
function Records({ w, marks, help, look }) {
  const [notice, say] = useState('');
  const n = witnessCount(marks);
  function download() {
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(
        new Blob([report(w, marks)], { type: 'text/plain;charset=utf-8' })
      );
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      a.download = w.id + '.txt';
      a.click();
      say('Local text copy requested.');
    } catch {
      say('Could not start a download. You can still copy these lines.');
    }
  }
  return (
    <>
      {n === 4 && (
        <>
          <strong>Four lines in your hand</strong>
          <Action primary first onClick={download}>
            Download accounts (.txt)
          </Action>
          {notice && <small role="status">{notice}</small>}
        </>
      )}
      {w.body.slice(0, n).map((row, k) => (
        <div key={k} className="mr-inset">
          <strong>{row[0]}</strong>
          <Pair row={row[6]} help={help} />
          <Action data-revisit={k} onClick={() => look(k)}>
            Open exchange · {row[8]}
          </Action>
        </div>
      ))}
    </>
  );
}
function Deposition({ w, k, dispute, pick, answer, help, explain, Form, back }) {
  const row = w.body[k],
    [who, , , a, b, question, note, wrong, label] = row;
  const [compose, type] = useState(null);
  const [miss, mark] = useState(false);
  const [practice, enable] = useState(false);
  const [show, reveal] = useState(false);
  const selected = pick === null ? null : row[pick + 3];
  const [asking, ask] = useState(false);
  const [track, follow] = useState(false);
  function askIt(i) {
    answer('ask', i);
    ask(false);
    type(null);
  }
  if (dispute === 1 && !asking)
    return (
      <>
        <div className="mr-inset">
          <Pair row={selected} help={help} />
          <strong>{who}</strong>
          <Pair row={selected.slice(2)} help={help} />
        </div>
        <Mark {...{ w, k, row, help, answer }} />
        <Action onClick={() => ask(true)}>Ask again</Action>
      </>
    );
  if (dispute === 3)
    return (
      <>
        <strong>
          Write line {k + 1} of 4 · {who}
        </strong>
        <Action aria-expanded={show} onClick={() => reveal(!show)}>
          {show ? 'Hide the model' : 'Look at the model'}
        </Action>
        {show && <Pair row={note} help={help} />}
        <Form
          option={note}
          line
          choose={(draft) => answer('pen', draft)}
          cancel={() => reveal(true)}
        />
      </>
    );
  if (dispute === 2)
    return (
      <>
        <div className="mr-inset">
          <small>{who} · The words you found</small>
          <Pair row={question.slice(2)} help={help} />
        </div>
        <strong>Which line could you sign?</strong>
        {candidates(w, k).map((choice, i) => (
          <Action
            key={choice}
            first={i === 0}
            data-weigh={choice}
            onClick={() => (choice ? mark(true) : answer('weigh', choice))}
          >
            <Pair row={choice ? wrong : note} help={help} />
          </Action>
        ))}
        {miss && <p role="status">{wrong[2]}</p>}
        <details>
          <summary>Read the whole account</summary>
          <Pair row={row.slice(1)} help={help} />
        </details>
      </>
    );
  return (
    <>
      <strong>
        {who} · {label}
      </strong>
      <Passage story={w} at={k} {...{ help, explain, track, follow }} />
      {dispute === 4 && !asking ? (
        <>
          <div className="mr-inset">
            <Pair row={selected} help={help} />
            <Pair row={selected.slice(2)} help={help} />
          </div>
          <Action onClick={() => ask(true)}>Ask another way</Action>
          <Action first primary onClick={back}>
            Close exchange
          </Action>
        </>
      ) : compose !== null ? (
        <Form
          questionText="Ask this question"
          option={row[compose + 3]}
          choose={() => askIt(compose)}
          cancel={() => type(null)}
        />
      ) : (
        <>
          <Action aria-pressed={practice} onClick={() => enable(!practice)}>
            {practice ? 'Use a ready question' : 'Build a question'}
          </Action>
          {[a, b].map((option, i) => (
            <Action
              key={i}
              data-witness-question={i}
              first={i === 0}
              onClick={() => (practice ? type(i) : askIt(i))}
            >
              <Pair row={option} help={help} />
            </Action>
          ))}
        </>
      )}
    </>
  );
}
function Case({ w, s, help, explain, Form, dispatch, bind }) {
  const marks = s.witnesses?.[w.id] || [],
    complete = witnessCount(marks);
  const [old, look] = useState(null);
  const k = old ?? complete;
  const dispute = old === null ? caseStep(marks) : 4;
  const root = useRef(null);
  function answer(op, value) {
    dispatch('witness', { id: w.id, k, op, value });
  }
  const key = k + '-' + dispute;
  useLayoutEffect(() => {
    const el = root.current;
    el.querySelector('[data-nav-first]:enabled')?.focus({ preventScroll: true });
    el.scrollIntoView?.({ block: 'start' });
  }, [key]);
  return (
    <div className="mr-stack" ref={root}>
      <h3>{w.title}</h3>
      {k < 4 && (
        <small>
          {k + 1} of 4 · {w.body[k][0]} ·{' '}
          {['Ask', 'Find their words', 'Check your line', 'Write', 'Your exchange'][dispute]}
        </small>
      )}
      {dispute === 0 && k === 0 && <p>{w.lead}</p>}
      {k < 4 && (
        <Deposition
          key={key}
          {...{ w, k, dispute, pick: held(marks, k), answer, help, explain, Form }}
          back={() => look(null)}
        />
      )}
      {(k === 4 || (dispute !== 0 && dispute !== 4)) && (
        <Action aria-pressed={help} onClick={() => explain(!help)}>
          {help ? 'Fold meaning' : 'Show meaning'}
        </Action>
      )}
      {k === 4 && <OnTable {...{ w, s, help, bind }} />}
      {old === null && complete > 0 && <Records {...{ w, marks, help, look }} />}
    </div>
  );
}
export function Witnesses({ ids, current, open, home, visit, ...props }) {
  const { s } = props;
  if (current && ids.includes(current)) {
    const w = accountById.get(current);
    return (
      <>
        <Case key={w.id} {...props} w={w} />
        <div className="mr-row">
          <Action data-account-list onClick={() => open(null)}>
            Other witnesses
          </Action>
          <Action onClick={home}>Back to Mum</Action>
        </div>
      </>
    );
  }
  const ready = ids.filter((id) => witnessCount(s.witnesses?.[id]) === 4);
  return (
    <>
      <h3>What the others remember</h3>
      <p>
        Open the letters beside Mum’s cup. Ask each person a question, find their very words and
        write four lines that let the accounts stand together.
      </p>
      <small>
        {ready.length} kept · {ids.length} open
      </small>
      {ids.map((id, i) => {
        const w = accountById.get(id),
          n = witnessCount(s.witnesses?.[id]);
        return (
          <Action key={id} data-account={id} first={i === 0} onClick={() => open(id)}>
            <strong>
              {destinations[where(id)]} · {w.title}
            </strong>
            <span> {n === 4 ? 'Kept' : n + ' lines of 4'}</span>
          </Action>
        );
      })}
      {Object.keys(occasions).length > ids.length && (
        <details>
          <summary>Which evenings open the rest?</summary>
          <div className="mr-stack">
            {Object.entries(occasions)
              .filter(([id]) => !ids.includes(id))
              .map(([id, source]) => (
                <Action key={id} onClick={() => visit(source)}>
                  {destinations[where(id)]} · {catalogue.get(source).title}
                </Action>
              ))}
          </div>
        </details>
      )}
      <Action onClick={home}>Back to Mum</Action>
    </>
  );
}
