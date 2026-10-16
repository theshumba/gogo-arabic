import { useEffect, useState, useCallback } from 'react';

// Text speed from docs/FEEL-GAPS.md: Platinum offers 8, 4 or 1 frames per letter; the game
// uses the fast setting. Arabic appears word by word (never letter by letter), 8 frames per word.
const LETTER_MS = 1000 * 1 / 60;
const ARABIC_WORD_MS = 1000 * 8 / 60;

export function TextBox({ pages, onDone }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const page = pages[index];
  const arWords = page.ar ? page.ar.split(/\s+/) : [];
  const en = page.en || '';
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = arWords.length + en.length;
  const finished = reduced || shown >= total;

  useEffect(() => { setShown(0); }, [index, pages]);
  useEffect(() => {
    if (finished) return undefined;
    const delay = shown < arWords.length ? ARABIC_WORD_MS : LETTER_MS;
    const timer = setTimeout(() => setShown((n) => n + 1), delay);
    return () => clearTimeout(timer);
  }, [shown, finished, arWords.length]);

  const advance = useCallback(() => {
    if (!finished) { setShown(total); return; }
    if (index + 1 < pages.length) setIndex(index + 1);
    else onDone();
  }, [finished, total, index, pages.length, onDone]);

  useEffect(() => {
    const onKey = (event) => {
      if (['Space', 'Enter', 'KeyZ', 'Escape', 'KeyX'].includes(event.code)) { event.preventDefault(); advance(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advance]);

  const enShown = reduced ? en : en.slice(0, Math.max(0, shown - arWords.length));
  return (
    <div className="tb" role="dialog" aria-live="polite" onPointerDown={(e) => { e.stopPropagation(); advance(); }}>
      {page.who && <div className="who">{page.who}{page.whoAr && <span className="ar">{page.whoAr}</span>}</div>}
      {arWords.length > 0 && (
        <div className="ar-line" lang="ar">
          {arWords.map((w, i) => <span key={i} className={`w${reduced || i < shown ? ' on' : ''}`}>{w}</span>)}
        </div>
      )}
      {page.tr && (reduced || shown >= arWords.length) && <div className="tr">{page.tr}</div>}
      {en && <div className="en-line">{enShown}</div>}
      {finished && <div className="more" aria-hidden="true" />}
    </div>
  );
}
