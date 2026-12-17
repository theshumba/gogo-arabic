import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { readCharacter } from '../character/profile.js';
import { replySpeaker } from '../character/reply.js';
import { store } from '../../store/store.js';
import { WORDS, LETTERS, wordModality } from '../../data/opening/learning.js';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { litWord } from '../../../experiments/five/shared/learning.js';
import { useWrittenPrompt as switchToWritten, hearOpeningWord, teachOpeningWord, answerOpeningWord, recognizeOpeningLetter, recordOpeningExchange, answerOpeningTrial } from '../../store/slices/openingSlice.js';
import { taughtOpeningDistractors } from '../../data/opening/questionChoices.js';
import { TextBox } from './TextBox.jsx';
import { PageEarned } from './PageEarned.jsx';
import { earnedPageStep } from '../story/manuscript.js';
import { firstAttempt } from './active.js';
import { writtenContrasts, newMode, showExamples } from '../study/starting.js';
import { quiet, playWord, stopWord, voiceFor } from './sound.js';
import { getSettings, trialOptions } from './settings.js';

const ICONS = `${import.meta.env.BASE_URL}assets/opening/`;
const shuffled = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const withExamples = () => showExamples(store.getState().opening);

// A phrase line as the player's level allows: readers get no English line (approved still 12).
export function phrasePage(who, whoAr, id) {
  const p = PHRASES[id];
  return { who, whoAr, ar: p.ar, tr: !withExamples() ? undefined : p.tr, en: !withExamples() ? undefined : p.en, sound: id };
}

function Picture({id, prompt=false}) {
  const [missing,setMissing]=useState(false);
  if(missing)return prompt ? <div className="tb-note">{WORDS[id].en}</div> : null;
  return <img className={prompt?'tb-picture':'choice-picture'} src={ICONS+'word-'+id+'.png'} alt="" onError={()=>setMissing(true)}/>;
}

function Box({ who, whoAr, children, onPlay }) {
  return (
    <div className="tb tb-choice" role="dialog" aria-live="polite">
      {who && <div className="who">{who}{whoAr && <span className="ar">{whoAr}</span>}</div>}
      {children}
      {onPlay && <button type="button" className="tb-play" aria-label="Hear it" onPointerDown={(e) => { e.stopPropagation(); onPlay(); }} />}
    </div>
  );
}

// Pick one: replies, the level question, words for a picture. A wrong pick is never a red
// cross; the step says something gentle and asks again (approved still 10).
function Choice({ step, onDone }) {
  const [options] = useState(() => (step.keepOrder ? step.options : shuffled(step.options)));
  const [note, setNote] = useState(null);
  const [attempt] = useState(()=>step.activity ? firstAttempt(step.activity) : null);
  const pause = useCallback(() => { attempt?.pause(); stopWord(); }, [attempt]);
  useEffect(()=>{
    const hidden = () => { if(document.hidden) pause(); };
    window.addEventListener('blur',pause);
    window.addEventListener('pagehide',pause);
    document.addEventListener('visibilitychange',hidden);
    return ()=>{
      window.removeEventListener('blur',pause);
      window.removeEventListener('pagehide',pause);
      document.removeEventListener('visibilitychange',hidden);
      pause();
    };
  },[pause]);
  const [preference] = useState(() => options.some(o=>o.voice) ? readCharacter().reader : 0);
  const speaker = (option) => replySpeaker(option.voice, option.ar, preference);
  const canHear = (option) => !!option.voice && !quiet() && !!speaker(option) && !!voiceFor(option.voice, option.ar, speaker(option));
  const preview = (option) => {
    if(!option?.voice) return;
    const fresh = attempt?.preview(option.key);
    if (canHear(option)) playWord(option.voice,option.ar,speaker(option),fresh ? attempt.sound : undefined);
    else stopWord();
  };
  const [missing,setMissing] = useState(false);
  useEffect(()=>{
    const warn=()=>setMissing(true);
    window.addEventListener('gogo:missing-voice', warn);
    return ()=>window.removeEventListener('gogo:missing-voice', warn);
  },[]);
  // No option is lit until the player moves between them, so nothing looks like a hint.
  const [focus, setFocus] = useState(step.firstLit ?? -1);
  useEffect(() => { if (step.sound) playWord(step.sound, step.ar || step.silentWord || '', step.who); return () => stopWord(); }, [step.sound, step.ar, step.silentWord, step.who]);
  const pick = (option) => {
    attempt?.finish();
    stopWord();
    if (option.correct === false) { option.miss?.(); setNote(option.gentle || step.gentle || 'Not quite. Try again.'); return; }
    onDone(missing ? { ...option, missing:true } : option);
  };
  useEffect(() => {
    const onKey = (e) => {
      if (['ArrowLeft', 'ArrowUp'].includes(e.key)) setFocus((f) => (f <= 0 ? options.length - 1 : f - 1));
      if (['ArrowRight', 'ArrowDown'].includes(e.key)) setFocus((f) => (f + 1) % options.length);
      if (['Space', 'Enter', 'KeyZ'].includes(e.code)) { e.preventDefault(); if (focus >= 0) pick(options[focus]); }
      if(e.code==='KeyR' && !e.repeat && options[focus]?.voice) preview(options[focus]);
      else if (e.code === 'KeyR' && step.sound) playWord(step.sound, step.ar || step.silentWord || '', step.who);
    };
    const release = e => {if(e.code==='KeyR')attempt?.release();};
    window.addEventListener('keyup',release);
    window.addEventListener('keydown', onKey);
    return () => {window.removeEventListener('keydown', onKey); window.removeEventListener('keyup',release);};
  });
  return (
    <Box who={step.who} whoAr={step.whoAr} onPlay={step.sound && !quiet() ? () => playWord(step.sound, step.ar || step.silentWord || '', step.who) : null}>
      {step.counter && <div className="tb-counter">{step.counter}</div>}
      {step.picture && <Picture id={step.picture} prompt/>}
      {step.lit && <div className="tb-word" lang="ar" dir="rtl" dangerouslySetInnerHTML={{ __html: step.lit }} />}
      {step.ar && !step.lit && <div className="ar-line on" lang="ar" dir="rtl">{step.ar.split(/\s+/).map((word,j)=><span key={j} className="reply-word" style={{animationDelay:(j*135)+'ms'}}>{j?' ':''}{word}</span>)}</div>}
      {missing && <div className="tb-note">Recording unavailable. {step.silentWord && <bdi lang="ar">{step.silentWord}</bdi>}</div>}
      {step.en && <div className={`en-line${step.lit ? ' centred' : ''}`}>{step.en}</div>}
      <div className="choices" role="group">
        {options.map((o, i) => (
          <div className="answer-pair" key={o.key || o.label}>
          <button type="button" data-answer={o.key} className={`choice${i === focus ? ' on' : ''}${o.ar ? ' is-ar' : ''}`}
            onPointerDown={(e) => { e.stopPropagation(); pick(o); }} onMouseEnter={() => setFocus(i)}>
            {o.picture && <Picture id={o.picture}/>}
            {o.ar ? <span lang="ar" dir="rtl">{o.ar.split(/\s+/).map((word,j)=><span key={j} className="reply-word" style={{animationDelay:(j*135)+'ms'}}>{j?' ':''}{word}</span>)}</span> : o.label}
            {o.tr && <small>{o.tr}</small>}
          </button>
          {o.voice && <button type="button" className="preview-reply" aria-label={(canHear(o)?'Hear ':'Study ')+o.ar}
            onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);preview(o);}}
            onPointerUp={()=>attempt?.release()} onPointerCancel={pause}
            onClick={e=>{if(e.detail===0)preview(o);}}>
            {canHear(o)?'Hear':'Hold to read'}
          </button>}
          </div>
        ))}
      </div>
      {step.hint && <button type="button" className="repeat-voice" onClick={()=>{step.onHelp?.(); setNote(step.hint);}}>Help</button>}
      {note && <div className="tb-note" role="status">{note}</div>}
    </Box>
  );
}

// Expand the story's high-level steps into what the player sees, in order.
function expand(step) {
  const s = store.getState().opening;
  if (step.kind === 'lesson') {
    // See and hear, then connect the word to its picture (the see, hear, connect, practise steps).
    const id = step.word, word = WORDS[id], modality = newMode(s, id, !!voiceFor(id, word.ar), quiet());
    const same = taughtOpeningDistractors(s, id, modality);
    // The picture prompt shows written labels, even for a word first taught aloud.
    const decoys = shuffled(same.length ? same : writtenContrasts(s, id, WORDS)).slice(0, 2);
    const token = crypto.randomUUID();
    return [
      { kind: 'page', page: { who: step.who, whoAr: step.whoAr, en: step.intro || `This is ${word.en}.`, voiceSpeaker: 'Narrator' } },
      { kind: 'page', page: { word, wordId: id }, run: () => store.dispatch(hearOpeningWord({ id, at: Date.now() })) },
      { kind: 'run', run: () => store.dispatch(teachOpeningWord({ id, modality, at: Date.now(), context: step.context })) },
      // With no taught contrast yet, the demonstration above is the practice.
      !decoys.length
        ? {kind:'run', run:()=>store.dispatch(answerOpeningWord({id,modality,correct:true,assisted:true,at:Date.now(),token,context:step.context}))}
        : { kind: 'choice', step: { who: step.who, whoAr: step.whoAr, picture: id, en: 'Which word is this?',
        options: [{ key: id, ar: word.ar, voice:id, tr: !withExamples() ? undefined : word.tr }, ...decoys.map((d) => ({ key: d, ar: WORDS[d].ar, voice:d, tr: !withExamples() ? undefined : WORDS[d].tr, correct: false, gentle: `That is ${WORDS[d].en}. Try again.` }))],
        onPick: () => store.dispatch(answerOpeningWord({ id, modality, correct: true, assisted: true, at: Date.now(), token, context: step.context })) } },
    ];
  }
  if (step.kind === 'letter') {
    const L = LETTERS[step.index];
    if (s.letters?.[L.letter]?.recognized) return [];
    const ar = WORDS[L.word].ar;
    const lit = litWord(ar, L.letter);
    return [{ kind: 'choice', step: { who: step.who, whoAr: step.whoAr, ar, lit, sound: L.word, en: `${WORDS[L.word].tr}, ${WORDS[L.word].en}. Find the letter ${L.name}. ${L.tip}`,
      options: [{ key: L.letter, ar: L.letter }, { key: L.twin, ar: L.twin, correct: false, gentle: `That one is ${L.twin}. ${L.tip}` }],
      onPick: () => store.dispatch(recognizeOpeningLetter({ letter: L.letter, correct: true })) } }];
  }
  if (step.kind === 'reply') {
    const right = PHRASES[step.answer], reader = !withExamples();
    return [{ kind: 'choice', step: { activity: 'reply.' + step.answer, who: step.prompt ? undefined : step.who, en: step.prompt, gentle: `Try ${right.ar}.`,
      options: [{ key: step.answer, voice:step.answer, ar: right.ar, tr: reader ? undefined : right.tr },
        ...step.wrong.map((w) => ({ key: w, voice:w, miss:step.miss, ar: PHRASES[w].ar, tr: reader ? undefined : PHRASES[w].tr, correct: false, gentle: step.gentle || `Not that one. Try ${right.ar}.` }))],
      onPick: () => store.dispatch(recordOpeningExchange({ id: step.answer, modality: 'selected', at: Date.now() })) } }];
  }
  if (step.kind === 'quiz') {
    // Asked the way it was learned: by reading (picture, pick the word) or by listening
    // (hear it, pick the picture). In a trial a wrong pick is recorded, never shamed.
    const id = step.word, word = WORDS[id], modality = s.words?.[id]?.primary || wordModality(s, id);
    const decoys = shuffled(taughtOpeningDistractors(s, id, modality)).slice(0, 2);
    // Mixed sound settings can leave one word alone in its group. Every taught
    // word has appeared in writing, so use a written contrast in that case.
    const mixed = !decoys.length;
    if (mixed) decoys.push(...shuffled(writtenContrasts(s, id, WORDS)).slice(0, 2));
    const token = crypto.randomUUID();
    // With nothing to choose between yet, it is practice with support, not recall (Codex's rule).
    if (!decoys.length && !step.trial) return [
      {kind:'page',page:{word,wordId:id}},
      {kind:'run',run:()=>store.dispatch(answerOpeningWord({id,modality,correct:true,assisted:true,at:Date.now(),token,context:step.context||'review'}))}
    ];
    const record = (correct, missing) => {
      const written = modality === 'listen' && (quiet() || missing || mixed);
      if(written)store.dispatch(switchToWritten(id));
      const answer={id,correct,assisted:!decoys.length,at:Date.now(),token};
      if (step.trial) store.dispatch(answerOpeningTrial({ ...answer, context: 'trial' }));
      else store.dispatch(answerOpeningWord({ ...answer, modality:written?'read':modality, context: step.context || 'review' }));
    };
    const read = modality === 'read' || mixed;
    const option = (k, correct) => (read
      ? { key: k, ar: WORDS[k].ar, correct: true, isRight: correct }
      : { key: k, label: WORDS[k].en, picture: k, correct: true, isRight: correct });
    return [{ kind: 'choice', step: { who: step.who, whoAr: step.whoAr, picture: read ? id : undefined, sound: read ? undefined : id, ar: !read && quiet() ? word.ar : '', silentWord: !read ? word.ar : undefined,
      en: step.prompt || (read ? 'Which word is this?' : 'Which meaning matches?'), counter: step.counter,
      options: [option(id, true), ...decoys.map((d) => option(d, false))],
      onPick: (o) => record(o.isRight, o.missing),
      // The last right answer of a master's challenge: every master's page arrives here, before their closing line.
      then: (o) => [...(o.isRight ? [] : [{ kind: 'line', who: step.who, en: `That one was ${word.en}: ${word.ar}. It will come back in your reviews.` }]),
        ...(step.trial ? earnedPageStep(store.getState().opening) : [])] } }];
  }
  if (step.kind === 'say') return [{ kind: 'page', page: phrasePage(step.who, step.whoAr, step.phrase), sound: step.phrase }];
  if (step.kind === 'line') return [{ kind: 'page', page: { who: step.who, whoAr: step.whoAr, en: step.en, ar: step.ar, sound:step.sound, tr:step.tr } }];
  if (step.kind === 'ask') {
    // A trial question: with calm trials on (Settings, the default), the way without a timer comes first and is lit.
    const calmFirst = getSettings().calmTrials && step.options?.some((o) => o.key === 'calm');
    return [{ kind: 'choice', step: { ...step, keepOrder: step.keepOrder ?? true, options: trialOptions(step.options, calmFirst), firstLit: calmFirst ? 0 : undefined } }];
  }
  return [step];
}

/** Plays one story moment: a list of steps from src/revamp/story/. */
export function Moment({ steps, onDone, onTravel, trip, onTrip }) {
  const queue = useRef(null);
  if (!queue.current) queue.current = steps.flatMap(expand);
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => i + 1);
  const current = queue.current[index];

  useEffect(() => {
    if (!current) { onDone(); return; }
    if (current.kind === 'travel') { onTravel(current); return; }
    if (current.kind === 'run') { current.run(); next(); }
    else if (current.kind === 'do') { const more = current.run?.() || []; queue.current.splice(index + 1, 0, ...more.flatMap(expand)); next(); }
    else if (current.kind === 'page') { current.run?.(); }
  }, [current, index, onDone, onTravel]);

  const pages = useMemo(() => {
    if (current?.kind !== 'page') return null;
    // Never strand the learner before a fact, a choice or a door.
    const offer = trip && onTrip && index === queue.current.length - 1 && !current.page.word;
    return [offer ? { ...current.page, trip } : current.page];
  }, [current, trip, index, onTrip]);
  if (!current || current.kind === 'travel' || current.kind === 'run' || current.kind === 'do') return null;
  if (current.kind === 'page') return <TextBox key={index} pages={pages} onDone={next} onTrip={(id)=>onTrip(id, trip?.entry)} />;
  if (current.kind === 'pageEarned') return <PageEarned key={index} id={current.page} onDone={next} />;
  return <Choice key={index} step={current.step} onDone={(option) => {
    current.step.onPick?.(option);
    // An option or the step may continue the story with more steps (the trial, a gentle retry).
    const list = (v) => (Array.isArray(v) ? v : []);
    const more = [...list(option.then?.()), ...list(current.step.then?.(option))];
    queue.current.splice(index + 1, 0, ...more.flatMap(expand));
    next();
  }} />;
}
