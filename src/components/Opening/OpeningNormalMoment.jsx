import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { unknownIn } from '../../../experiments/five/shared/learning.js';
import { WORDS, LETTERS, DISTRICT, openingProgress, knownOpeningLetters, nextOpeningLetter, wordModality } from '../../data/opening/learning.js';
import { setOpeningProfile, setOpeningFact, hearOpeningWord, teachOpeningWord, recordOpeningExchange, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { OpeningWordLesson, OpeningLetterLesson, OpeningQuestion, shuffled } from './OpeningLesson.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import styles from './OpeningWorld.module.css';

function Exchange({ id, wrong, prompt, audio, onDone }) {
  const dispatch = useDispatch(), opening = useSelector((state) => state.opening), [stage, setStage] = useState('choose'), [feedback, setFeedback] = useState('');
  const [choices] = useState(() => shuffled([id, wrong]));
  if (stage === 'speak') return <><h2>Say it back, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES[id].ar}</p>
    <OpeningSpeech audio={audio} id={id} onRecorded={() => dispatch(recordOpeningExchange({ id, modality: 'recorded', at: Date.now() }))} onDone={onDone} /></>;
  return <><h2>{prompt}</h2><div className={styles.choices}>{choices.map((choice) => <button key={choice} onClick={() => {
    if (choice === id) { dispatch(recordOpeningExchange({ id, modality: 'selected', at: Date.now() })); setStage('speak'); }
    else setFeedback(`Try the reply ${PHRASES[id].ar}.`);
  }}><span lang="ar" dir="rtl">{PHRASES[choice].ar}</span>{opening.profile !== 'reader' && <span>{PHRASES[choice].tr}</span>}</button>)}</div>
    <button onClick={() => audio.play(id).catch((error) => setFeedback(error.message))}>Hear a model reply</button><p role="status">{feedback}</p></>;
}

export default function OpeningNormalMoment({ moment, audio, onClose }) {
  const dispatch = useDispatch(), opening = useSelector((state) => state.opening);
  const [stage, setStage] = useState(moment.letterIndex != null ? 'letter' : 'main'), [letterIndex, setLetterIndex] = useState(moment.letterIndex ?? 0);
  const [error, setError] = useState('');
  const [readAttempt, setReadAttempt] = useState(0);
  const facts = opening.facts, wordId = moment.id === 'noor' ? 'zabib' : moment.word || moment.teach;
  const say = (id) => audio.play(id).then(() => { if (WORDS[id]) dispatch(hearOpeningWord({ id, at: Date.now() })); }).catch((failure) => setError(failure.message));
  useEffect(() => {
    if (opening.trial?.status !== 'active' || !opening.trial.deadline) return;
    const timer = setInterval(() => { if (Date.now() > opening.trial.deadline) dispatch(answerOpeningTrial({ id: opening.trial.words[opening.trial.index], at: Date.now() })); }, 1000);
    return () => clearInterval(timer);
  }, [dispatch, opening.trial]);
  useEffect(() => {
    if (!WORDS[wordId] || moment.review || moment.letterIndex != null) return;
    let live = true;
    audio.play(wordId).then(() => { if (live) dispatch(hearOpeningWord({ id: wordId, at: Date.now() })); }).catch(() => {});
    return () => { live = false; };
  }, [audio, dispatch, moment.id, wordId, moment.review, moment.letterIndex]);
  const fact = (id) => dispatch(setOpeningFact(id));
  if (stage === 'letter') return <OpeningLetterLesson key={letterIndex} index={letterIndex} audio={audio} onDone={() => {
    if (moment.letterIndex != null || letterIndex >= 3) onClose(); else if (letterIndex < 2) setLetterIndex(letterIndex + 1); else {
      dispatch(teachOpeningWord({ id: 'khubz', modality: 'read', at: Date.now(), context: 'bakery' })); setStage('first-read');
    }
  }} />;
  if (stage === 'first-read') return <OpeningQuestion key={readAttempt} forceAssisted={readAttempt > 0} id="khubz" modality="read" context="bakery" audio={audio} onDone={({ correct }) => { if (correct) setStage('take'); else setReadAttempt(readAttempt + 1); }} />;
  if (stage === 'bread-lesson') return <OpeningWordLesson id="khubz" audio={audio} context="bakery" onDone={() => setStage('request')} />;
  if (stage === 'flour') return <OpeningWordLesson id="daqiq" audio={audio} context="bakery" onDone={onClose} />;
  if (stage === 'request' && opening.profile === 'letters') return <OpeningQuestion key={readAttempt} forceAssisted={readAttempt > 0} id="khubz" modality="read" context="bakery" audio={audio}
    onDone={({ correct }) => { if (correct) setStage('take'); else setReadAttempt(readAttempt + 1); }} />;
  if (stage === 'request') return <Exchange id={opening.profile === 'reader' ? 'shukranJazilan' : 'wantBread'} wrong="wantWater" prompt={opening.profile === 'reader' ? 'Answer Fatima' : 'Ask Fatima for bread'} audio={audio}
    onDone={() => { if (opening.profile === 'beginner' && LETTERS.slice(0, 3).some((step) => !opening.letters[step.letter])) setStage('letter'); else setStage('take'); }} />;
  if (stage === 'take') return <><h2>Fatima</h2><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.hadhaKhubz.ar}</p><button onClick={() => say('hadhaKhubz')}>Hear Fatima</button>
    <button onClick={() => { fact('bread'); onClose(); }}>Take the bread home</button></>;
  if (stage === 'mum-reply') return <Exchange id="sabahReply" wrong="shukran" prompt="Answer Mum's good morning" audio={audio} onDone={() => { fact('metMum'); setStage('main'); }} />;
  if (stage === 'greet-fatima') return <Exchange id="salamReply" wrong="sabahReply" prompt="Answer Fatima's greeting" audio={audio} onDone={() => { fact('greetedFatima'); setStage('main'); }} />;
  if (stage === 'word-lesson') return <OpeningWordLesson id={wordId} audio={audio} context={moment.map} onDone={onClose} />;
  if (moment.review || stage === 'review') return <OpeningQuestion id={wordId} audio={audio} modality={wordModality(opening, wordId)} context={moment.map} onDone={onClose} />;
  if (moment.profileQuestion || moment.id === 'mumsign' && !opening.profile) return <><h2>Mum's painted sign</h2><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.bayti.ar}</p><p>Can you read it?</p>
    <button onClick={() => { dispatch(setOpeningProfile('reader')); onClose(); }}>Yes, my home</button><button onClick={() => { dispatch(setOpeningProfile('letters')); onClose(); }}>Some letters</button><button onClick={() => { dispatch(setOpeningProfile('beginner')); onClose(); }}>Not yet</button></>;
  if (moment.gateMessage) return <><h2>{moment.gateLabel || (moment.gate === 'roadOpen' ? 'The grove road' : moment.gate === 'delivered' ? 'The workyard path' : 'Mum is calling')}</h2><p>{moment.gateMessage}</p><button onClick={onClose}>Continue</button></>;
  if (moment.id === 'mumsign') {
    const readable = !unknownIn(PHRASES.bayti.ar, knownOpeningLetters(opening)).length;
    return <><h2>Mum's sign</h2><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.bayti.ar}</p><p>{readable ? 'You can read every letter now. The ي at the end makes it “my”.' : 'You will meet the letters one at a time.'}</p>
      {readable && <button onClick={() => { fact('readSign'); onClose(); }}>My home</button>}<button onClick={onClose}>Continue</button></>;
  }
  if (moment.id === 'umm') return <><h2>Mum</h2>{!facts.metMum ? <><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.sabah.ar}</p><button onClick={() => say('sabah')}>Hear Mum</button><button onClick={() => setStage('mum-reply')}>Answer Mum</button></>
    : facts.delivered ? <><p>The bread is on the breakfast table. Noor and Shaykh Tariq are waiting outside.</p><button onClick={onClose}>Continue</button></>
      : facts.bread ? <><p>You brought the warm bread home.</p><button onClick={() => { fact('delivered'); onClose(); }}>Give Mum the bread</button></>
        : <><p>We have dates and water, but the bread basket is empty. Bring a loaf from Fatima's bakery, east of our door.</p><button onClick={() => { fact('errand'); onClose(); }}>I'll bring the bread</button></>}{error && <p role="status">{error}</p>}</>;
  if (moment.id === 'fatima' || moment.map === 'bakery' && ['counter', 'loaves', 'rack'].includes(moment.id)) return <><h2>Fatima</h2>
    {!facts.greetedFatima ? <><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.salam.ar}</p><button onClick={() => say('salam')}>Hear Fatima</button><button onClick={() => setStage('greet-fatima')}>Answer her greeting</button></>
      : !facts.bread ? <><p className={styles.arabic} lang="ar" dir="rtl">{opening.profile === 'reader' ? PHRASES.hadhaKhubz.ar : PHRASES.maadha.ar}</p><button onClick={() => say(opening.profile === 'reader' ? 'hadhaKhubz' : 'maadha')}>Hear Fatima</button><button onClick={() => setStage('bread-lesson')}>Look at the bread</button></>
        : facts.delivered ? <><p>Every loaf starts as flour from the sacks behind me.</p><button onClick={() => setStage('flour')}>Learn the word for flour</button><button onClick={onClose}>Continue</button></>
          : <><p>Take the bread home while it is warm.</p><button onClick={onClose}>Continue</button></>}{error && <p role="status">{error}</p>}</>;
  if (moment.id === 'tariq' || moment.exit) {
    const progress = openingProgress(opening), trial = opening.trial?.district === 'groves' ? null : opening.trial;
    if (trial?.status === 'active' && trial.district !== 'groves') {
      const id = trial.words[trial.index];
      return <><p>Village trial: word {trial.index + 1} of {trial.words.length}. {trial.deadline ? 'Timed trial.' : 'Calm mode, no timer.'}</p>
        <OpeningQuestion key={`${trial.id}:${trial.index}`} id={id} audio={audio} modality={wordModality(opening, id)} context="village-trial"
          onAnswer={() => {}} onDone={(answer) => dispatch(answerOpeningTrial(answer))} />
      </>;
    }
    return <><h2>Shaykh Tariq</h2>{trial && <p role="status">{trial.status === 'passed' ? 'Every word remembered. The road is open.' : `Not yet. Practise ${trial.missed.map((id) => WORDS[id].en).join(', ')}.`}</p>}
      {!facts.delivered ? <p>Take the bread home to Mum first.</p> : facts.roadOpen ? <p>The northern road is open.</p> : <><p>{progress.taught} of {progress.total} words taught. {progress.strong} strong in independent review.</p><p>The trial needs every word taught and 97% strong. Passing needs every answer right, in the way you practised it.</p>
        {progress.ready && <><button onClick={() => dispatch(startOpeningTrial({ words: shuffled(DISTRICT.words), token: crypto.randomUUID(), at: Date.now(), calm: true }))}>Start calm trial</button><button onClick={() => dispatch(startOpeningTrial({ words: shuffled(DISTRICT.words), token: crypto.randomUUID(), at: Date.now(), calm: false }))}>Start timed trial</button></>}</>}
      <button onClick={() => { dispatch(leaveOpeningTrial()); onClose(); }}>Continue</button></>;
  }
  const word = WORDS[wordId], step = nextOpeningLetter(opening, wordId);
  return <><h2>{moment.name || word?.en || 'Look closely'}</h2><p>{moment.kind === 'person' ? moment.id === 'noor' ? 'Noor has a bowl of raisins on her stall.' : 'Someone from Palm Village.' : moment.locked || moment.look}</p>
    {word && <><p className={styles.arabic} lang="ar" dir="rtl">{word.ar}</p><button onClick={() => say(wordId)}>Hear the word</button>
      <button onClick={() => setStage('word-lesson')}>Learn this word</button>{opening.words[wordId]?.taughtAt && <button onClick={() => setStage('review')}>Practise from memory</button>}
      {step && <button onClick={() => { setLetterIndex(LETTERS.indexOf(step)); setStage('letter'); }}>Look at one new letter</button>}</>}
    <button onClick={onClose}>Continue</button>{error && <p role="status">{error}</p>}</>;
}
