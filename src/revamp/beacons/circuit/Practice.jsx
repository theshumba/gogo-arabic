import { useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { signalFor } from './signals.js';
import { episode } from '../court.js';
import { athletes } from '../athletes.js';
// A private practice run uses the saved fixture's calls. Nothing here records
// a live order, changes the competitive result or creates a study credit.
export default function Practice({ g, seat }) {
  const p = g.people[seat];
  const [period, show] = useState(0),
    [tries, mark] = useState({});
  const call = signalFor({ ...g, tick: period * episode });
  const submitted = p.answers.find((a) => a.period === period);
  const choice = tries[period];
  const ready = Number.isInteger(choice);
  const reads = Object.entries(tries).filter(
    ([i, code]) => signalFor({ ...g, tick: Number(i) * episode }).token === code
  ).length;
  return (
    <details className="ba-box">
      <summary>Practise six calls · {reads}/6</summary>
      <p>
        {athletes[p.id].name} · These are the signals from the match. Practice leaves the final
        score unchanged.
      </p>
      <div className="ba-line">
        {Array.from({ length: 6 }, (_, i) => (
          <button key={i} aria-pressed={period === i} onClick={() => show(i)}>
            Call {i + 1}
          </button>
        ))}
      </div>
      <div className="ba-signal">
        <bdi lang="ar" dir="rtl" className="ba-lang">
          {call.phrase ?? call.words.map((id) => WORDS[id].ar).join(' ')}
        </bdi>
        <div className="ba-choices">
          {call.choices.map((line, i) => (
            <button
              key={line}
              aria-pressed={choice === i}
              onClick={() => mark({ ...tries, [period]: i })}
            >
              {line}
            </button>
          ))}
        </div>
        {ready && (
          <>
            <p role="status">
              {choice === call.token ? 'Correct.' : 'Read it again.'} {call.choices[call.token]}
            </p>
            <p>{call.tip}</p>
            <small>
              {submitted
                ? 'During play, you chose ' + call.choices[submitted.code] + '.'
                : 'No answer submitted during this period.'}
            </small>
            {call.pieces
              ? call.pieces.map(([ar, en], i) => (
                  <div key={i}>
                    <bdi className="ba-lang" dir="rtl" lang="ar">
                      {ar}
                    </bdi>
                    <small>{en}</small>
                  </div>
                ))
              : call.words.map((id, i) => (
                  <div className="ba-line" key={i}>
                    <bdi className="ba-lang" lang="ar" dir="rtl">
                      {WORDS[id].ar}
                    </bdi>
                    <span>
                      {WORDS[id].tr} · {WORDS[id].en}
                    </span>
                  </div>
                ))}
            <button onClick={() => show((period + 1) % 6)}>Next call</button>
          </>
        )}
      </div>
    </details>
  );
}
