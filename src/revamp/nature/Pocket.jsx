import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { toDate } from '../town/town.js';
import { FieldWord } from './FieldWords.jsx';
import { notebook, review } from './slips.js';
export default function Pocket({ t, update }) {
  const { word, rows, due, english, options } = notebook(t);
  const [hint, show] = useState(false);
  const [note, say] = useState('');
  function answer(key) {
    const next = review(t, key, hint);
    if (next === t || !update(next)) return;
    if (word === key) {
      say(
        WORDS[word].tr +
          ' · ' +
          WORDS[word].en +
          ' · Next look ' +
          toDate(next.keepers.slips[word].due)
      );
      show(false);
    } else {
      say(WORDS[key].tr + ' means ' + WORDS[key].en + '. Try another slip.');
      show(true);
    }
  }
  return (
    <section className="y-pocket">
      <h3>Reading slips · {rows.length}</h3>
      <p>
        The keeper saves the words you meet at work. Hints and corrections bring them back sooner.
        Read each slip at your own pace.
      </p>
      {word ? (
        <div className="fg-caption">
          <strong>{due.length} to revisit today</strong>
          <p>{english ? 'Find the card for ' + WORDS[word].en + '.' : 'What does the card say?'}</p>
          {(!english || hint) && <FieldWord id={word} explain={hint} listen={false} />}
          <div className="fg-actions">
            {options.map((k) => (
              <button key={k} onClick={() => answer(k)}>
                {english ? <FieldWord id={k} explain={hint} listen={false} /> : WORDS[k].en}
              </button>
            ))}
          </div>
          {!hint && <button onClick={() => show(true)}>Read together</button>}
        </div>
      ) : (
        <p>{rows.length ? 'No slips left for today.' : 'Visit a work stop to collect a slip.'}</p>
      )}
      <p role="status">{note}</p>
      {rows.length > 0 && (
        <details>
          <summary>All collected words</summary>
          <div className="fg-list">
            {rows.map(([id, row]) => (
              <div className="y-line" key={id}>
                <FieldWord id={id} listen={false} />
                <small>
                  Met on {row.visits} {row.visits === 1 ? 'day' : 'days'} · Next look{' '}
                  {row.due <= t.day ? 'today' : toDate(row.due)}
                </small>
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}
