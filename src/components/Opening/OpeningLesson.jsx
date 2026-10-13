import {POST_STORY_WORDS} from '../../data/oasis/postStoryCompletePreviewWords.js';
import{palaceAudienceRegistrationScopedDefinition as palaceGardensRegistrationScopedDefinition}from'../../data/oasis/PalaceAudienceRegistrationCanonical.js';
import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { WORDS, LETTERS, wordModality } from '../../data/opening/learning.js';
import { litWord } from '../../../experiments/five/shared/learning.js';
import { hearOpeningWord, teachOpeningWord, answerOpeningWord, recognizeOpeningLetter, recordOpeningVoice } from '../../store/slices/openingSlice.js';
import {taughtOpeningDistractors} from '../../data/opening/questionChoices.js';
import OpeningSpeech from './OpeningSpeech.jsx';
import styles from './OpeningWorld.module.css';

export const shuffled = (values) => {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) { const other = Math.floor(Math.random() * (index + 1)); [result[index], result[other]] = [result[other], result[index]]; }
  return result;
};
export function OpeningWordImage({ id,scopedDefinition,scope }) { palaceGardensRegistrationScopedDefinition(id,scopedDefinition,WORDS[id],scope); return <img className={styles.wordImage} alt="" src={`${import.meta.env.BASE_URL}assets/opening/${scopedDefinition?.icon||(POST_STORY_WORDS[id]?.icon)||`word-${id}`}.png`} />; }

export function OpeningQuestion({ id, audio, modality, context, forceAssisted = false, onDone, onAnswer,scopedDefinition,scope }) {
  const word=palaceGardensRegistrationScopedDefinition(id,scopedDefinition,WORDS[id],scope);
  const dispatch = useDispatch(), token = useRef(crypto.randomUUID());
  const opening=useSelector(state=>state.opening);
  const [choices]=useState(()=>shuffled([id,...shuffled(taughtOpeningDistractors(opening,id,modality)).slice(0,2)]));
  const limited=choices.length<2;
  const [assisted, setAssisted] = useState(forceAssisted||limited), [played, setPlayed] = useState(modality === 'read'), [feedback, setFeedback] = useState(null), [error, setError] = useState('');
  const answer = (chosen) => {
    if (feedback || !played) return;
    const result = { id, modality, correct: chosen === id, assisted, at: Date.now(), token: token.current, context };
    if (onAnswer) onAnswer(result); else dispatch(answerOpeningWord(result));
    setFeedback(result);
  };
  return <div data-opening-question={id} data-modality={modality}>
    <h2>{forceAssisted||limited ? 'Connect the word to its meaning' : 'Do you remember?'}</h2>
    {limited&&!forceAssisted&&<p>Learn another {word.quantity?'counting word':'word'} before practising this one from memory.</p>}
    {modality === 'read' ? <><p>Choose the word for this picture.</p><OpeningWordImage id={id} scopedDefinition={scopedDefinition} scope={scope} />{word.teachingContext&&<p data-word-context={id}>{word.teachingContext}</p>}</> : <><p>Listen, then choose the meaning.</p><button onClick={() => audio.play(id).then(() => { setPlayed(true); setError(''); }).catch((failure) => setError(failure.message))}>Hear the question</button></>}
    {assisted && !forceAssisted && <p className={styles.arabic} lang="ar" dir="rtl">{word.ar}</p>}
    {assisted && !forceAssisted && <p>{word.en}</p>}
    {!feedback && <div className={styles.choices}>{choices.map((choice) => <button key={choice} data-opening-choice={choice} onClick={() => answer(choice)} disabled={!played}>
      {modality === 'read' ? <span lang="ar" dir="rtl">{WORDS[choice].ar}</span> : <><OpeningWordImage id={choice} scopedDefinition={choice===id?scopedDefinition:undefined} scope={scope} /><span>{WORDS[choice].en}</span></>}
    </button>)}</div>}
    {!feedback && !assisted && <button onClick={() => setAssisted(true)}>Show the word and meaning</button>}
    {error && <p role="status">{error}</p>}
    {feedback && <><p role="status">{feedback.correct ? feedback.assisted ? 'Practised with support.' : 'Remembered.' : `That was ${word.en}. You can practise it again.`}</p>
      <p className={styles.arabic} lang="ar" dir="rtl">{word.ar}</p><button onClick={() => onDone(feedback)}>Continue</button></>}
  </div>;
}

export function OpeningWordLesson({ id, audio, context, onDone,scopedDefinition,scope }) {
  const dispatch = useDispatch(), opening = useSelector((state) => state.opening);
  const [stage, setStage] = useState('teach'), [heard, setHeard] = useState(false), [error, setError] = useState('');
  const [meaning, setMeaning] = useState(false);
  const modality = wordModality(opening, id), word = palaceGardensRegistrationScopedDefinition(id,scopedDefinition,WORDS[id],scope);
  const hear = async () => {
    try { await audio.play(id); dispatch(hearOpeningWord({ id, at: Date.now() })); setHeard(true); setError(''); } catch (failure) { setError(failure.message); }
  };
  if (stage === 'choose') return <OpeningQuestion id={id} scopedDefinition={scopedDefinition} scope={scope} audio={audio} context={context} modality={modality} forceAssisted
    onDone={({ correct }) => { if (correct) setStage('speak'); else { setStage('teach'); setError('Listen and look once more, then try again.'); } }} />;
  if (stage === 'speak') return <><h2>Say the word, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{word.ar}</p>
    <OpeningSpeech audio={audio} id={id} onRecorded={() => dispatch(recordOpeningVoice({ id, at: Date.now() }))} onDone={onDone} /></>;
  return <><h2>See and hear</h2><OpeningWordImage id={id} scopedDefinition={scopedDefinition} scope={scope} />{word.teachingContext&&<p data-word-context={id}>{word.teachingContext}</p>}<p className={styles.arabic} lang="ar" dir="rtl">{word.ar}</p>
    {(opening.showSupport || meaning) ? <><p>{word.en}</p><p>{word.tr}</p></> : <button onClick={() => setMeaning(true)}>Show the meaning</button>}<button onClick={hear}>Hear the word</button>
    <button disabled={!heard} onClick={() => { dispatch(teachOpeningWord({ id, modality, at: Date.now(), context })); setStage('choose'); }}>Choose the word</button>
    {error && <p role="status">{error}</p>}</>;
}

export function OpeningLetterLesson({ index, audio, onDone }) {
  const dispatch = useDispatch(), step = LETTERS[index], token = useRef(false);
  const [choices] = useState(() => shuffled([step.letter, step.twin])), [feedback, setFeedback] = useState(''), [heard, setHeard] = useState(false);
  return <><h2>{index < 3 ? 'Fatima shows one letter' : 'One new letter in this word'}</h2>
    <p className={styles.arabic} lang="ar" dir="rtl" dangerouslySetInnerHTML={{ __html: litWord(WORDS[step.word].ar, step.letter) }} />
    <p>{step.tip}</p><button onClick={() => audio.play(step.sound).then(() => setHeard(true)).catch((error) => setFeedback(error.message))}>Hear this letter</button>
    <p>Which shape did you hear?</p><div className={styles.choices}>{choices.map((letter) => <button key={letter} lang="ar" disabled={!heard || token.current} onClick={() => {
      if (letter === step.letter) { token.current = true; dispatch(recognizeOpeningLetter({ letter, correct: true })); setFeedback('That is the letter.'); }
      else setFeedback('Look at the dots and listen once more.');
    }}>{letter}</button>)}</div><p role="status">{feedback}</p>{token.current && <button onClick={onDone}>Continue</button>}</>;
}
