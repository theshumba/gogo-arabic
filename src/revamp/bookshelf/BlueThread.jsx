import { useState } from 'react';
import { Reading } from './Page.jsx';
import { readThread, sew } from './blueThread.js';

// These are the author's letters, separate from both the private case notes
// and the two questions on the printed chapter.
export default function BlueThread({ t, page, furthest }) {
  const [marks, setMarks] = useState(readThread);
  const [opened, open] = useState(null);
  const [failed, warn] = useState(false);
  const [compare, show] = useState(false);
  const current = page?.chapter.index;
  const number = page && !page.test ? page.within + 1 : 0;
  const prior = number ? marks[current] : 0;
  const delivered = t.chapters.filter(
    (h) =>
      marks[h.index] &&
      h.lines[Math.abs(marks[h.index]) - 1] &&
      h.start + h.lines.length <= furthest
  );
  const letter = delivered.find((h) => h.index === opened);
  const message = letter && t.replies[opened][marks[opened] > 0 ? 1 : 0];
  const leaf = letter && Math.abs(marks[opened]);
  const select = (index) => {
    open(index);
    show(false);
  };
  function signal(value) {
    const next = sew(marks, current, value);
    if (!next) {
      warn(true);
      setMarks(readThread());
      select(null);
      return;
    }
    setMarks(next);
    warn(false);
    select(null);
  }
  if (!number && !delivered.length) return null;
  return (
    <section aria-label="Sakina’s blue thread" className="ls-bank ls-thread">
      {number > 0 && (
        <>
          <strong>Leave Sakina a blue thread</strong>
          <div className="ls-row">
            <button data-nav aria-pressed={prior === -number} onClick={() => signal(-number)}>
              This bit drags
            </button>
            <button data-nav aria-pressed={prior === number} onClick={() => signal(number)}>
              Keep this bit
            </button>
            {prior !== 0 && (
              <button data-nav onClick={() => signal(0)}>
                Lift the thread
              </button>
            )}
          </div>
          {failed && (
            <p role="alert">Your mark couldn’t be kept. The ribbon is safe. Try the page again.</p>
          )}
          <small role="status">
            {prior
              ? 'Page ' +
                Math.abs(prior) +
                (prior > 0 ? ' · Keep this bit.' : ' · This bit drags.') +
                (furthest < page.chapter.start + page.chapter.lines.length
                  ? ' Her reply comes with the questions.'
                  : ' Open her reply below.')
              : 'One mark per chapter. She’ll write back when you reach the questions.'}
          </small>
        </>
      )}
      {delivered.length > 0 && (
        <div className="ls-row">
          <button
            data-nav
            aria-expanded={!!letter}
            onClick={() =>
              select(
                letter
                  ? null
                  : (delivered.find((h) => h.index === current)?.index ?? delivered.at(-1).index)
              )
            }
          >
            {letter ? 'Fold her reply' : 'Sakina’s replies'} · {delivered.length}
          </button>
        </div>
      )}
      {letter && (
        <>
          <select
            aria-label="Letter from Sakina"
            value={opened}
            onChange={(e) => select(Number(e.target.value))}
          >
            {delivered.map((h) => (
              <option key={h.index} value={h.index}>
                {h.index + 1} · {h.name}
              </option>
            ))}
          </select>
          <p>
            Page {leaf} · {marks[opened] > 0 ? 'Keep this bit' : 'This bit drags'}
          </p>
          <Reading key={opened} t={t} line={message} />
          <button data-nav aria-expanded={compare} onClick={() => show(!compare)}>
            {compare ? 'Cover the original' : 'Lay the original beside it'}
          </button>
          {compare && <Reading key={'original' + opened} t={t} line={letter.lines[leaf - 1]} />}
        </>
      )}
    </section>
  );
}
