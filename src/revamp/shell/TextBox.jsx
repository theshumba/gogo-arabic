import { useEffect, useState, useCallback } from 'react';
import { splitFirstLetter } from './letters.js';
import { voiceFor, pageVoice, quiet, playWord, playPage, stopWord } from './sound.js';
import { useSettings, textTiming } from './settings.js';

// Text speed from docs/FEEL-GAPS.md: Platinum offers 8, 4 or 1 frames per letter, chosen in
// Settings (fast by default). Arabic appears word by word (never letter by letter), 8 frames per
// word at the fast speed. Reduce motion shows the whole page at once.

// A word moment: the word large in the middle, its first letter lit, sound first.
function WordPage({ page }) {
  const { first, rest, name } = splitFirstLetter(page.word.ar);
  useEffect(() => { playWord(page.wordId, page.word.ar); return () => stopWord(); }, [page.wordId, page.word.ar]);
  return (
    <>
      <div className="tb-word" lang="ar" dir="rtl"><span className="first">{first}</span>{rest}</div>
      <div className="tb-word-line">
        {`"${page.word.tr}"`} · {page.word.en}{name ? <> · it starts with the letter {name}</> : null}
      </div>
      <button type="button" className="tb-play" hidden={quiet() || !voiceFor(page.wordId,page.word.ar)} aria-label="Hear the word"
        onClick={() => playWord(page.wordId, page.word.ar)} />
    </>
  );
}

export function TextBox({ pages, onDone, onTrip }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const page = pages[index];
  const reader = page.sound && !quiet() ? pageVoice(page)?.speaker : null;
  const replay = reader === 'Arabic narrator' ? 'Hear narrator' :
    reader === 'Arabic teacher' ? 'Hear teacher' : 'Hear again';
  const arWords = page.ar ? page.ar.split(/\s+/) : [];
  const en = page.en || '';
  const settings = useSettings();
  const reduced = settings.reducedMotion;
  const { letterMs, wordMs } = textTiming(settings);
  const total = page.word ? 0 : arWords.length + en.length;
  const finished = reduced || shown >= total;

  useEffect(() => { setShown(0); }, [index, pages]);
  useEffect(() => { playPage(page); return () => stopWord(); }, [page]);
  useEffect(() => {
    if (finished) return undefined;
    const delay = shown < arWords.length ? wordMs : letterMs;
    const timer = setTimeout(() => setShown((n) => n + 1), delay);
    return () => clearTimeout(timer);
  }, [shown, finished, arWords.length, wordMs, letterMs]);

  const advance = useCallback(() => {
    if (!finished) { setShown(total); return; }
    if (index + 1 < pages.length) setIndex(index + 1);
    else onDone();
  }, [finished, total, index, pages.length, onDone]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.target?.matches?.('button') && ['Space','Enter'].includes(event.code)) return;
      if (event.code === 'KeyT' && finished && page.secondTrip) {
        event.preventDefault();
        if (!event.repeat) onTrip(page.secondTrip.id, page.secondTrip.entry);
        return;
      }
      if (event.code === 'KeyE' && finished && page.trip) {
        event.preventDefault();
        if (!event.repeat) onTrip(page.trip.id);
        return;
      }
      if (['Space', 'Enter', 'KeyZ', 'Escape', 'KeyX'].includes(event.code)) { event.preventDefault(); advance(); }
      if (event.code === 'KeyR') { if(page.word) playWord(page.wordId, page.word.ar); else playPage(page); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advance, page, finished, onTrip]);

  const enShown = reduced ? en : en.slice(0, Math.max(0, shown - arWords.length));
  return (
    <div className={`tb${page.word ? ' tb-is-word' : ''}`} role="dialog" aria-live="polite"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => { e.stopPropagation(); if (!e.target.closest('button')) advance(); }}>
      {page.who && <div className="who">{page.who}{page.whoAr && <span className="ar">{page.whoAr}</span>}</div>}
      {page.word ? <WordPage page={page} /> : (
        <>
          {page.demo && <div className="behind-demo" aria-label="A pot passes behind a basket"><i /><b /></div>}
          {arWords.length > 0 && (
            <div className="ar-line" dir="rtl" lang="ar">
              {arWords.map((w, i) => <span key={i} className={`w${reduced || i < shown ? ' on' : ''}`}>{w}</span>)}
            </div>
          )}
          {reader && <button className="repeat-voice" aria-label={replay} onClick={() => playPage(page)}>{replay}</button>}
          {page.tr && (reduced || shown >= arWords.length) && <div className="tr">{page.tr}</div>}
          {en && <div className="en-line">{enShown}</div>}
        </>
      )}
      {finished && page.trip && <div className={page.secondTrip ? 'tb-pair' : undefined}>
        <button type="button" className="tb-trip" onPointerDown={e => e.stopPropagation()}
          onClick={() => onTrip(page.trip.id)}>{page.trip.label}<kbd aria-hidden="true">E</kbd></button>
        {page.secondTrip && <button type="button" className="tb-trip" onPointerDown={e => e.stopPropagation()}
          onClick={() => onTrip(page.secondTrip.id, page.secondTrip.entry)}>{page.secondTrip.label}<kbd aria-hidden="true">T</kbd></button>}
      </div>}
      {finished && <div className="more" aria-hidden="true" />}
    </div>
  );
}
