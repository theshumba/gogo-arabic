import { useLayoutEffect, useRef, useState } from 'react';
import { Action, Arabic } from '../mumsRoad/Line.jsx';

function Card({ row, help }) {
  return (
    <>
      <Arabic text={row[0]} instant />
      {help && <span className="mr-meaning">{row[1]}</span>}
    </>
  );
}
export function Amend({ p, go, help, toggle, review = false }) {
  const { job, r } = p;
  const at = review ? job.target.length : (r.fixed ?? 0);
  const finished = at === job.target.length;
  const [wrong, setWrong] = useState(false);
  const tray = useRef(null);
  useLayoutEffect(() => {
    if (review) return;
    const focus = tray.current.querySelector('[data-nav-first]');
    focus?.focus({ preventScroll: true });
    tray.current.scrollIntoView({ block: 'nearest' });
  }, [at, review]);
  function stamp(i) {
    if (i !== job.target[at]) {
      setWrong(true);
      return;
    }
    setWrong(false);
    go('amend', i);
  }
  return (
    <section className="mr-inset tr-paper" ref={tray} data-slip={job.previous + at}>
      <strong>
        {job.title} · {job.previous + at} of 40
      </strong>
      {!finished && (
        <>
          <small>{job.ask}</small>
          <div aria-live="polite">
            <b>
              {job.owners[at]} · {at + 1} of {job.target.length}
            </b>
            <Card row={job.steps[at]} help={true} />
          </div>
          <div className="tr-pair">
            {job.sides[at].map((o, i) => (
              <Action first={!i} key={i} data-tool={i} onClick={() => stamp(i)}>
                <Card row={o} help={help} />
              </Action>
            ))}
          </div>
          {wrong && <div role="status">{job.miss}</div>}
          <div className="mr-row">
            <Action onClick={toggle}>{help ? 'Fold meaning' : 'Show meaning'}</Action>
            <Action data-proof onClick={() => setWrong(true)}>
              Clue
            </Action>
          </div>
        </>
      )}
      {finished && !review && (
        <Action first primary data-proof onClick={() => go('read', job.target)}>
          Return these {at} copies
        </Action>
      )}
      {at > 0 && (
        <details open={review || undefined}>
          <summary>Corrections beside the original lines · {at}</summary>
          {job.steps.slice(0, at).map((line, i) => (
            <article className="mr-strip" key={i}>
              <b>{job.owners[i]}</b>
              <Card row={line} help={true} />
              <Card row={job.sides[i][job.target[i]]} help={help} />
            </article>
          ))}
        </details>
      )}
    </section>
  );
}
