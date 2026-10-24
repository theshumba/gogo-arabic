import { useCallback, useEffect, useState } from 'react';
import { Howl } from 'howler';
import { pageById, markPageSeen, MANUSCRIPT_PAGES } from '../story/manuscript.js';
import './panels/manuscript.css';

// The page flies in and its seal is pressed (about 0.9 s), then any press carries on.
const SETTLE_MS = 900;
let pageTurn = null;
// The existing page-turn sound effect, never a jingle. Muting the game mutes it too (Howler is shared).
function turnPage() {
  try {
    pageTurn ??= new Howl({ src: [`${import.meta.env.BASE_URL}revamp/sfx/page.m4a`], volume: 0.45 });
    pageTurn.play();
  } catch { /* no audio here: the page still arrives */ }
}

/** One manuscript page as a sheet of parchment: used when it arrives and when it is reread. */
export function PageCard({ page, moving = false }) {
  return (
    <div className={`ms-card${moving ? ' ms-card-in' : ''}`}>
      <div className="ms-card-num">Page {page.n} of {MANUSCRIPT_PAGES.length}</div>
      <div className="ms-orn" aria-hidden="true" />
      <div className="ms-card-ar" lang="ar" dir="rtl">{page.whoAr}</div>
      <div className="ms-orn" aria-hidden="true" />
      <div className="ms-card-world">The {page.world} page</div>
      <p className="ms-card-line">{`"${page.line}"`}</p>
      <div className="ms-card-who">{page.who}, scholar of the {page.short}</div>
      <div className={`ms-seal${moving ? ' ms-seal-in' : ''}`} lang="ar" aria-hidden="true">{page.numeral}</div>
    </div>
  );
}

/** Moment step { kind: 'pageEarned', page }: the page arrives before the master's closing line. */
export function PageEarned({ id, onDone }) {
  const page = pageById(id);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [settled, setSettled] = useState(reduced);

  useEffect(() => {
    if (!page) { onDone(); return; }
    markPageSeen(page.id);
    turnPage();
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (settled) return undefined;
    const timer = setTimeout(() => setSettled(true), SETTLE_MS);
    return () => clearTimeout(timer);
  }, [settled]);

  // Like the text box: the first press during the arrival finishes it, the next one carries on.
  const advance = useCallback(() => { if (!settled) setSettled(true); else onDone(); }, [settled, onDone]);
  useEffect(() => {
    const onKey = (event) => {
      if (['Space', 'Enter', 'KeyZ', 'Escape', 'KeyX'].includes(event.code)) { event.preventDefault(); advance(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advance]);

  if (!page) return null;
  return (
    <div className={`ms-earned${settled ? ' is-settled' : ''}`} role="dialog" aria-label="Manuscript page earned"
      onPointerDown={(e) => { e.stopPropagation(); advance(); }}>
      <div className="ms-earned-stage">
        <div className="ms-earned-title">Page earned</div>
        <PageCard page={page} moving={!reduced} />
        <div className="ms-earned-next">{page.next}</div>
      </div>
      <div className="tb ms-earned-tb" aria-live="polite">
        <div className="en-line">{page.who} hands you the {page.ordinal} page of the manuscript. It goes into your manuscript book.</div>
        {settled && <div className="more" aria-hidden="true" />}
      </div>
    </div>
  );
}
