import{palaceAudienceRegistrationScopedDefinition as palaceGardensRegistrationScopedDefinition}from'../../data/oasis/PalaceAudienceRegistrationCanonical.js';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { LETTERS, WORDS, nextOpeningLetter } from '../../data/opening/learning.js';
import { nativeLetterFor } from '../../data/oasis/roadCurriculum.js';
import { hearOpeningWord } from '../../store/slices/openingSlice.js';
import { OpeningWordLesson, OpeningLetterLesson, OpeningWordImage } from './OpeningLesson.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import { litWord } from '../../../experiments/five/shared/learning.js';
import styles from './OpeningWorld.module.css';

export default function NativeWord({ id, map, audio, onDone, onClose, scope = 'groves', scopedDefinition }) {
  const word=palaceGardensRegistrationScopedDefinition(id,scopedDefinition,WORDS[id],scope);
  const dispatch = useDispatch();
  const opening = useSelector((state) => state.opening), demo = useSelector((state) => state.demo);
  const [stage, setStage] = useState('main'), [step, setStep] = useState(null), [error, setError] = useState('');
  const known = Object.fromEntries(LETTERS.filter((item) => ['opening', 'road', 'groves', 'spring', 'souk', 'scholars', 'caravan', 'library', 'binders', 'catalogue', 'script', 'observatory', 'archives', 'market', 'provision', 'makers', 'exchange', 'evening', 'council', 'farmVillage', 'canal', 'orchard', 'animalCare', 'farmWorkshops', 'harvest', 'campWelcome', 'campHerds', 'campWeavers', 'campStories', 'campStars', 'campDeparture', 'mountainArrival', 'mountainHealer', 'mountainHearth', 'mountainWeather', 'mountainShelter', 'mountainPass', 'coastalArrival', 'coastalTravel','coastalIslets','coastalDeliveries','coastalVoyage','coastalScholar','palaceArrival','palaceChancery','palaceGallery','palaceGardens','palaceCouncil','palaceAudience', 'coastalBoatyard', 'continuingLife','campaign'].some((prefix) => demo.completedChecks[`${prefix}:letter:${item.letter}`])).map((item) => [item.letter, true]));
  const eligible = IS_DEMO ? demo.profile === 'beginner' && (nativeLetterFor(id, known) || LETTERS.find((item) => item.word === id && !known[item.letter])) : nextOpeningLetter(opening, id);
  const finish = () => { onDone?.(); if (eligible) { setStep(eligible); setStage('letter'); } else onClose(); };
  if (stage === 'letter') return IS_DEMO ? <><h2>One new letter</h2><p className={styles.arabic} lang="ar" dir="rtl" dangerouslySetInnerHTML={{ __html: litWord(word.ar, step.letter) }} /><p>{step.tip}</p>
    <button onClick={() => audio.play(step.sound).catch((failure) => setError(failure.message))}>Hear this letter</button><p role="status">{error}</p>
    <DemoCheckActions checkId={`${scope}:letter:${step.letter}`} answer={`${step.letter}: ${step.name}`} onContinue={onClose} onSkip={onClose} /></>
    : <OpeningLetterLesson index={LETTERS.indexOf(step)} audio={audio} onDone={onClose} />;
  if (stage === 'teach') return <OpeningWordLesson id={id} scopedDefinition={scopedDefinition} scope={scope} audio={audio} context={map} onDone={finish} />;
  return <><h2>{word.en}</h2><OpeningWordImage id={id} scopedDefinition={scopedDefinition} scope={scope} />{word.teachingContext&&<p data-word-context={id}>{word.teachingContext}</p>}<p className={styles.arabic} lang="ar" dir="rtl">{word.ar}</p>
    <button onClick={() => audio.play(id).then(() => { if (!IS_DEMO) dispatch(hearOpeningWord({ id, at: Date.now() })); setError(''); }).catch((failure) => setError(failure.message))}>Hear the word</button>
    {IS_DEMO ? <DemoCheckActions checkId={`${scope}:word:${id}`} answer={`${word.ar}: ${word.en}`} onContinue={finish} onSkip={finish} />
      : <><button onClick={() => setStage('teach')}>Learn this word</button>{opening.words[id]?.taughtAt && <button onClick={finish}>{eligible ? 'Look at one new letter' : 'Continue with this word'}</button>}</>}
    <button onClick={onClose}>Leave for now</button><p role="status">{error}</p></>;
}
