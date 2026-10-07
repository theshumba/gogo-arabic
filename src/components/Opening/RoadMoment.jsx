import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { LETTERS, WORDS, nextOpeningLetter } from '../../data/opening/learning.js';
import { nativeLetterFor } from '../../data/oasis/roadCurriculum.js';
import { introduceRoadRun, findRoadStraw, skipDemoRoad } from '../../store/slices/oasisJourneySlice.js';
import { OpeningWordLesson, OpeningLetterLesson, OpeningWordImage } from './OpeningLesson.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
import { litWord } from '../../../experiments/five/shared/learning.js';

export default function RoadMoment({ moment, audio, onClose }) {
  const dispatch = useDispatch(), opening = useSelector((state) => state.opening), demo = useSelector((state) => state.demo);
  const road = useSelector((state) => state.oasisJourney.road);
  const [letterStep, setLetterStep] = useState(null);
  const [stage, setStage] = useState('main'), [heard, setHeard] = useState(false), [error, setError] = useState('');
  const known = Object.fromEntries(LETTERS.filter((item) => demo.completedChecks[`opening:letter:${item.letter}`] || demo.completedChecks[`road:letter:${item.letter}`]).map((item) => [item.letter, true]));
  const step = IS_DEMO ? demo.profile === 'beginner' && nativeLetterFor('tibn', known) : nextOpeningLetter(opening, 'tibn');
  const found = () => { dispatch(findRoadStraw()); if (step) { setLetterStep(step); setStage('letter'); } else onClose(); };
  const demoFinish = () => { dispatch(skipDemoRoad('straw')); if (step) { setLetterStep(step); setStage('letter'); } else onClose(); };
  if (moment.activity === 'road-running') return <><h2>The long path</h2><p>Choose Run on the screen or hold Shift while moving. Release Shift, or choose Walk, to slow down.</p>
    <p>{road.runSteps === 6 ? 'You have tried running along the road.' : 'Try six running steps towards the camel pen. Walking is always available.'}</p>
    <button onClick={() => { dispatch(introduceRoadRun()); onClose(); }}>Try running</button>
    <DemoCheckActions checkId="road:run" answer="Run follows the same clear path at twice the walking speed." onContinue={() => { dispatch(skipDemoRoad('run')); onClose(); }} onSkip={() => { dispatch(skipDemoRoad('run')); onClose(); }} /></>;
  if (moment.activity === 'road-ledge') return <><h2>The low ledge</h2><p>From above, walk down towards the ledge to hop over it. To go north, follow the path around its western end.</p>
    <button onClick={onClose}>Follow the path</button><DemoCheckActions checkId="road:ledge" answer="Hop down from the north side. Walk around the western end to return up." onContinue={() => { dispatch(skipDemoRoad('ledge')); onClose(); }} onSkip={() => { dispatch(skipDemoRoad('ledge')); onClose(); }} /></>;
  if (stage === 'letter' && letterStep) return IS_DEMO ? <><h2>One new letter in straw</h2><p className={styles.arabic} lang="ar" dir="rtl" dangerouslySetInnerHTML={{ __html: litWord(WORDS.tibn.ar, letterStep.letter) }} /><p>{letterStep.tip}</p>
    <button onClick={() => audio.play(letterStep.sound).catch((failure) => setError(failure.message))}>Hear this letter</button><p role="status">{error}</p>
    <DemoCheckActions checkId="road:letter:ن" answer="ن: nūn, one dot above" onContinue={onClose} onSkip={onClose} /></>
    : <OpeningLetterLesson index={LETTERS.indexOf(letterStep)} audio={audio} onDone={onClose} />;
  if (stage === 'teach' && !IS_DEMO) return <OpeningWordLesson id="tibn" context="northroad" audio={audio} onDone={found} />;
  return <><h2>Straw for the camel</h2><p>The straw is on the feed stand, above the sand.</p><OpeningWordImage id="tibn" /><p className={styles.arabic} lang="ar" dir="rtl">{WORDS.tibn.ar}</p>
    <button onClick={() => audio.play('tibn').then(() => { setHeard(true); setError(''); }).catch((failure) => setError(failure.message))}>Hear the word</button>
    {IS_DEMO ? <><p>{heard ? 'tibn, straw' : 'Listen, then look at the straw.'}</p><DemoCheckActions checkId="road:straw" answer="تِبْنٌ: tibn, straw" onContinue={demoFinish} onSkip={demoFinish} /></>
      : <><button onClick={() => setStage('teach')}>Learn the word for straw</button>{opening.words.tibn?.taughtAt && <button onClick={found}>{step ? 'Look at one new letter' : 'Remember the straw'}</button>}</>}
    <button onClick={onClose}>Continue along the road</button><p role="status">{error}</p></>;
}
