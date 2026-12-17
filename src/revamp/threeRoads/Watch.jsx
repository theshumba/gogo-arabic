import { useLayoutEffect, useRef, useState } from 'react';
import { Action, Arabic } from '../mumsRoad/Line.jsx';

// This is a word relay for the mail sorters. Each order stays until
// covered, hidden in the relay, then available as a chalk note on request.
function Message({ row, help, instant = false }) {
  return (
    <>
      <Arabic text={row[0]} instant={instant} />
      {help && <span className="mr-meaning">{row[1]}</span>}
    </>
  );
}
export function Watch({ job, finish, help, toggle }) {
  const [spoken, record] = useState([]);
  const [covered, hide] = useState(false);
  const [slip, open] = useState(false);
  const [attempt, set] = useState([]);
  const [tip, say] = useState('');
  const at = spoken.length;
  const complete = at === job.steps.length;
  const row = job.steps[at];
  const buttons = useRef(null);
  useLayoutEffect(() => {
    const holder = buttons.current;
    holder.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
    holder.scrollIntoView({ block: 'nearest' });
  }, [at, covered]);
  function pick(i) {
    if (attempt.length === job.take) return;
    set([...attempt, i]);
    say('');
  }
  function send() {
    if (complete) {
      finish(spoken.flat());
      return;
    }
    if (!covered) {
      say('Read the order first. Cover it when you’re ready.');
      return;
    }
    if (attempt.length < job.take) {
      say('One choice for each mark on the slate.');
      return;
    }
    const n = attempt.findIndex((v, i) => v !== job.target[at * job.take + i]);
    if (n >= 0) {
      say('Mark ' + (n + 1) + ' is out. ' + job.miss);
      set(attempt.slice(0, n));
      return;
    }
    record([...spoken, attempt]);
    hide(false);
    open(false);
    set([]);
    say('');
  }
  return (
    <section className="mr-inset tr-paper" ref={buttons} data-watch={at}>
      <strong>
        {job.title} · {at} of {job.steps.length} passed
      </strong>
      <small>{job.ask}</small>
      {!complete && (
        <>
          <div className="mr-strip" aria-live="polite">
            {!covered || slip ? (
              <>
                <small>{covered ? 'Chalk copy' : 'Order ' + (at + 1)}</small>
                <Message key={at} row={row} help={help} instant={slip} />
              </>
            ) : (
              <b>Order covered</b>
            )}
          </div>
          <div className="mr-row">
            {covered ? (
              <Action aria-pressed={slip} data-glance onClick={() => open(!slip)}>
                {slip ? 'Fold the note' : 'Check the chalk copy'}
              </Action>
            ) : (
              <Action
                first
                primary
                data-cover
                onClick={() => {
                  hide(true);
                  say('');
                }}
              >
                Cover the order
              </Action>
            )}
            <Action aria-pressed={help} onClick={toggle}>
              {help ? 'Fold meaning' : 'Show meaning'}
            </Action>
          </div>
          {covered && (
            <>
              <div className="tr-row" aria-label="Your marks" aria-live="polite" dir="ltr">
                {Array.from({ length: job.take }, (_, j) => (
                  <bdi className="tr-mark" key={j}>
                    {job.marks[attempt[j]] ?? '·'}
                  </bdi>
                ))}
              </div>
              <div className="tr-pair">
                {job.options.map((choice, i) => (
                  <Action
                    first={!i}
                    key={i}
                    disabled={attempt.length === job.take}
                    data-tool={i}
                    onClick={() => pick(i)}
                  >
                    <bdi className="tr-mark" aria-hidden="true">
                      {job.marks[i]}
                    </bdi>
                    <Message row={choice} help={help} instant />
                  </Action>
                ))}
              </div>
            </>
          )}
        </>
      )}
      <div role="status">{tip}</div>
      <div className="mr-row">
        {covered && (
          <Action
            data-undo
            disabled={!attempt.length}
            onClick={() => {
              set(attempt.slice(0, -1));
              say('');
            }}
          >
            Lift last mark
          </Action>
        )}
        <Action disabled={!complete && !covered} first={complete} primary data-proof onClick={send}>
          {complete ? 'Hand over the slate' : 'Signal the far end'}
        </Action>
      </div>
      {at > 0 && (
        <details>
          <summary>On the slate · {at}</summary>
          {spoken.map((seq, i) => (
            <article key={i}>
              <bdi dir="ltr">{seq.map((x) => job.marks[x]).join(' ')}</bdi>
              <Message row={job.steps[i]} help={help} instant />
            </article>
          ))}
        </details>
      )}
    </section>
  );
}
