import { useRef, useLayoutEffect, useState } from 'react';
import { mix } from '../study/text.js';
import { Action, Pair } from './Line.jsx';
import { tests } from './pieces.js';
import { chosenLines, quoted } from './page.js';

import { MyEnvelope } from './Palace.jsx';
import { roundCount, Workshop } from './Exercises.jsx';

function Further({ game, help, finish, marks, put }) {
  const [at, set] = useState(0);
  const root = useRef(null);
  useLayoutEffect(() => {
    const first = root.current.querySelector('[data-nav-first]:enabled');
    first?.focus({ preventScroll: true });
    root.current.scrollIntoView?.({ block: 'nearest' });
  }, [at]);
  function go() {
    if (at + 1 === roundCount(game)) finish();
    else set(at + 1);
  }
  return (
    <section ref={root} className="mr-stack">
      <Workshop key={at} {...{ game, at, help, marks, put, go }} />
    </section>
  );
}

export function OnTable({ w, s, help, bind }) {
  const t = tests[w.id];
  const [open, turn] = useState(false);
  const [played, start] = useState(false);
  const [picks, pick] = useState(t?.kind === 'count' ? [0] : []);
  const [hint, explain] = useState('');
  const [done, settle] = useState(false);
  if (!t) return null;
  const { title, brief, kind, rows = [], end } = t;
  const n = picks.length;
  function step(i) {
    if (kind === 'count') {
      explain('');
      pick(picks.includes(i) ? picks.filter((x) => x !== i) : [...picks, i]);
      return;
    }
    if ((kind === 'order' && i !== n) || (kind === 'match' && i !== rows[n][2])) {
      explain(rows[n].at(-1));
      return;
    }
    explain('');
    pick([...picks, i]);
    if (n + 1 === rows.length) settle(true);
  }
  function check() {
    if (picks.includes(t.target)) explain(rows[t.target][4]);
    else if (n < t.target) explain(rows.find((r, i) => !picks.includes(i))[4]);
    else {
      settle(true);
      explain('');
    }
  }
  const questions = kind === 'match' ? t.answers : rows;
  const ids = questions.map((_, i) => i);
  let order = kind === 'order' ? mix(ids, w.id) : ids;
  if (kind === 'order' && order.every((x, i) => x === i)) order = ids.slice().reverse();
  return (
    <div className="mr-inset">
      <Action
        aria-expanded={open}
        data-compare
        onClick={() => {
          start(true);
          turn(!open);
        }}
      >
        {title}
      </Action>
      {played && (
        <div className="mr-stack" style={open ? undefined : { display: 'none' }}>
          <p>{brief}</p>
          {kind === 'workshop' ? (
            !done && (
              <Further
                help={help}
                game={t.game}
                marks={picks}
                put={pick}
                finish={() => settle(true)}
              />
            )
          ) : kind === 'fold' ? (
            <>
              {rows.slice(0, n).map((r, k) => (
                <Pair row={r} key={k} help={help} />
              ))}
              {done ? (
                <>
                  {s.hand !== undefined ? (
                    <>
                      <Pair row={t.inside} help={help} />
                      <strong>From your page</strong>
                      <Pair row={quoted(0, chosenLines(s)[0]).pair} help={help} />
                    </>
                  ) : (
                    <p>
                      She keeps the last fold closed until you’ve chosen your eight lines and added
                      her mark.
                    </p>
                  )}
                  {bind && <Action onClick={bind}>Open Mum’s eighth page</Action>}
                </>
              ) : (
                <Action data-fold-line onClick={() => step(n)}>
                  {n ? 'Add Jaddah’s line' : 'Unfold Mum’s line'}
                </Action>
              )}
            </>
          ) : (
            <>
              {kind === 'count' && (
                <div className="mr-row">
                  <strong dir="ltr">Left · Huda {picks.reduce((n, i) => n + rows[i][3], 0)}</strong>
                  <strong dir="ltr">Right · Mum {picks.reduce((n, i) => n + rows[i][2], 0)}</strong>
                </div>
              )}
              {kind === 'order' &&
                picks.map((v, k) => (
                  <small key={k}>
                    {k + 1} ·{' '}
                    <bdi lang="ar" dir="rtl">
                      {rows[v][0]}
                    </bdi>
                  </small>
                ))}
              {kind === 'match' && !done && (
                <>
                  <small>
                    {n + 1} of {rows.length}
                  </small>
                  <Pair row={rows[n]} help={help} />
                </>
              )}
              {kind === 'match' &&
                done &&
                picks.map((v, i) => (
                  <div key={i}>
                    <Pair row={rows[i]} help={help} />
                    <Pair row={questions[v]} help={help} />
                  </div>
                ))}
              {!done &&
                order
                  .filter((i) => kind !== 'order' || !picks.includes(i))
                  .map((i) => (
                    <Action
                      data-compare-pick={i}
                      key={i}
                      aria-pressed={kind === 'count' ? picks.includes(i) : undefined}
                      onClick={() => step(i)}
                    >
                      <Pair row={questions[i]} help={help} />
                    </Action>
                  ))}
              {hint && <small role="status">{hint}</small>}
              {!done && kind === 'count' && (
                <Action primary data-count-check onClick={check}>
                  Check both columns
                </Action>
              )}
            </>
          )}
          {done && (
            <>
              {t.game?.kind === 'twoSides' && (
                <MyEnvelope game={t.game} help={help} marks={picks} />
              )}
              <Pair row={end} help={help} />
              <Action
                data-retry-case
                onClick={() => {
                  pick(kind === 'count' ? [0] : []);
                  settle(false);
                  explain('');
                }}
              >
                Try again
              </Action>
            </>
          )}
        </div>
      )}
    </div>
  );
}
