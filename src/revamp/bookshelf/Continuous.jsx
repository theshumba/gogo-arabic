import { useState } from 'react';

// This is an alternative view of the same leaves. Never count scrolling or
// displaying text as progress. A deliberate page choice or check moves the ribbon.
export default function Continuous({ t, page, seek }) {
  const [caption, show] = useState(false);
  const h = page.chapter,
    first = page.within;
  return (
    <>
      <div className="ls-row">
        <button data-nav data-nav-first aria-pressed={caption} onClick={() => show(!caption)}>
          {caption ? 'Fold all captions' : 'Show all captions'}
        </button>
        <button data-nav onClick={() => seek(h.start + first, false)}>
          Turn pages again
        </button>
      </div>
      <small>
        Reading from page {first + 1}. Choose a page to keep your place and read word by word.
      </small>
      {h.lines.slice(first).map((line, i) => {
        const n = first + i;
        return (
          <div className="ls-leaf" key={n}>
            <p className="ls-line" lang="ar" dir="rtl">
              {line.ar}
            </p>
            {caption && <p className="ls-caption">{line.en}</p>}
            <button className="ls-place" data-nav onClick={() => seek(h.start + n, false)}>
              Page {n + 1} · Read here
            </button>
          </div>
        );
      })}
      <div className="ls-row">
        <button data-nav className="ls-next" onClick={() => seek(h.start + h.lines.length, true)}>
          {t.isCircle ? 'Join the circle' : 'Meet the reader'}
        </button>
        <button data-nav onClick={() => seek(h.start, false)}>
          First page
        </button>
      </div>
    </>
  );
}
