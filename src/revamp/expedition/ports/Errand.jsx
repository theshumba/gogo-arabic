import { useState } from 'react';
import { shuffle } from '../fieldProgress.js';
import { Clue, Token } from '../FieldWords.jsx';
import { ports } from './places.js';

function Sequence({ order, submit }) {
  const [steps, setSteps] = useState([]),
    [note, tell] = useState(''),
    [hint, help] = useState(false);
  const line = order.options[0];
  const verbs = line.ids.filter((_, j) => j % 2);
  function pick(id) {
    const next = [...steps, id];
    if (next.length === 3) {
      if (next.every((v, n) => v === verbs[n])) {
        submit(line.id);
        return;
      }
      tell('Check the task order. Start with the first job again.');
      setSteps([]);
      return;
    }
    setSteps(next);
    tell('');
  }
  return (
    <>
      <p>{order.prompt}</p>
      <p>Choose the three actions in order.</p>
      {['awwalan', 'thumma', 'akhiran'].map((key, i) => (
        <div key={key} className="ep-memo ef-keys" dir="rtl">
          <Token id={key} show={hint} />
          {steps[i] ? <Token id={steps[i]} show={hint} /> : <span>…</span>}
        </div>
      ))}
      <div className="ef-labels">
        {shuffle(verbs, order.seed).map((id) => (
          <button
            className="ef-label"
            key={id}
            onClick={() => pick(id)}
            disabled={steps.includes(id)}
          >
            <Token id={id} show={hint} />
          </button>
        ))}
      </div>
      <div className="ex-actions">
        <button className="ex-link" onClick={() => help(!hint)}>
          {hint ? 'Hide meanings' : 'Show meanings'}
        </button>
        <button
          disabled={!steps.length}
          onClick={() => {
            setSteps([]);
            tell('');
          }}
        >
          Start again
        </button>
      </div>
      {note && <p role="status">{note}</p>}
    </>
  );
}
export function Exchange({ order, submit }) {
  const [hint, setHint] = useState(false),
    [reply, show] = useState('');
  if (order.leg === 2) return <Sequence order={order} submit={submit} />;
  return (
    <>
      <p>{order.prompt}</p>
      {shuffle(order.options, order.seed).map((option) => (
        <button
          className="ef-option ep-line"
          key={option.id}
          onClick={() => {
            if (option.id !== order.options[0].id)
              show('That says “' + option.en + '” Try the other wording.');
            else submit(option.id);
          }}
        >
          <bdi dir="rtl" lang="ar">
            {option.ar}
          </bdi>
          {option.tr && <small>{option.tr}</small>}
          {hint && <small>{option.en}</small>}
        </button>
      ))}
      <button className="ex-link" aria-pressed={hint} onClick={() => setHint(!hint)}>
        {hint ? 'Hide meanings' : 'Show meanings'}
      </button>
      {reply && <p role="status">{reply}</p>}
    </>
  );
}
export default function Errand({ request, here, st, walk, openPort, apply }) {
  const { order, person, pin, done, pending, port } = request;
  const at = here?.id === pin.id;
  return (
    <>
      <div className="ex-kicker">
        {port} · Letter {order.local + 1} of 25
      </div>
      <h3>
        {person.name}, {person.trade.toLowerCase()}
      </h3>
      {done || pending ? (
        <>
          <p>
            {pending
              ? 'Carry your reply to ' +
                person.name +
                ' at ' +
                port +
                '. You can take other letters along the way.'
              : 'Your reply reached ' +
                person.name +
                '. There is one letter at each destination in the district.'}
          </p>
          <button className="primary" onClick={openPort}>
            {pending ? 'Return to ' + port : 'Find another letter'}
          </button>
          <details className="ep-details">
            <summary>Read the reply</summary>
            <p className="ep-line">
              <bdi lang="ar" dir="rtl">
                {order.options[0].ar}
              </bdi>
              {order.options[0].en}
            </p>
            {order.options[0].ids && <Clue tags={order.options[0].ids} />}
          </details>
        </>
      ) : at ? (
        <Exchange
          key={order.id}
          order={order}
          submit={(value) =>
            apply(
              { type: 'port', act: 'collect', site: st.site, value },
              'Reply added to your satchel.'
            )
          }
        />
      ) : (
        <>
          <p>
            A letter from {person.name} is waiting at {pin.name}. Read it there and bring your
            answer to the port.
          </p>
          <button className="primary" onClick={() => walk(pin)}>
            Walk to {pin.name}
          </button>
        </>
      )}
    </>
  );
}
export function invitation(c) {
  return 'Visit ' + ports[c].name;
}
