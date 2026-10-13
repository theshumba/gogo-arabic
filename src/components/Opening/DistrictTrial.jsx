import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { WORDS, openingProgress, wordModality } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { setDemoOpeningFact } from '../../store/slices/demoSlice.js';
import { OpeningQuestion, shuffled } from './OpeningLesson.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';

export default function DistrictTrial({ district, audio, onClose, eligible = true, calmOnly = false, startTrialAction = startOpeningTrial }) {
  const dispatch = useDispatch(), opening = useSelector((s) => s.opening), demo = useSelector((s) => s.demo);
  const spec = NATIVE_TRIALS[district], trial = opening.trial?.district === district ? opening.trial : null;
  const prerequisites=eligible&&(spec.requires?.every(fact=>opening.facts[fact])??true);
  const progress = openingProgress(opening, Date.now(), spec);
  const demoFinish = () => { dispatch(setDemoOpeningFact(spec.fact)); onClose(); };
  useEffect(() => {
    if (!trial?.deadline || trial.status !== 'active') return;
    const timer = setInterval(() => { if (Date.now() > trial.deadline) dispatch(answerOpeningTrial({ id: trial.words[trial.index], at: Date.now() })); }, 1000);
    return () => clearInterval(timer);
  }, [trial, dispatch]);
  if (!IS_DEMO && trial?.status === 'active') {
    const id = trial.words[trial.index];
    return <><p>{spec.label} trial: word {trial.index + 1} of {trial.words.length}. {trial.deadline ? 'Timed trial.' : 'Calm mode, no timer.'}</p><OpeningQuestion key={`${trial.id}:${trial.index}`} id={id} audio={audio} modality={wordModality(opening, id)} context={`${district}-trial`} onAnswer={() => {}} onDone={(answer) => dispatch(answerOpeningTrial(answer))} /></>;
  }
  const passed = IS_DEMO ? demo.opening.facts[spec.fact] : opening.facts[spec.fact];
  return <><h2>{spec.title}</h2>{trial?.status === 'not-yet' && <p role="status">Practise {trial.missed.map((id) => WORDS[id].en).join(', ')} before trying again.</p>}
    {passed ? <p>{spec.after}</p> : <><p>{progress.taught} of {spec.words.length} words taught. {progress.strong} strong in independent review.</p><p>The trial needs all {spec.words.length} taught and 97% strong. Every answer must be right in the way you practised it.</p>
      {!IS_DEMO && progress.ready && prerequisites && <><button onClick={() => dispatch(startTrialAction({ district, words: shuffled(spec.words), token: crypto.randomUUID(), at: Date.now(), calm: true }))}>Start calm {spec.label} trial</button>{!calmOnly&&<button onClick={() => dispatch(startTrialAction({ district, words: shuffled(spec.words), token: crypto.randomUUID(), at: Date.now(), calm: false }))}>Start timed {spec.label} trial</button>}</>}
      {!IS_DEMO&&!prerequisites&&spec.storyMessage&&<p>{spec.storyMessage}</p>}
      <DemoCheckActions checkId={`${district}:trial`} answer={spec.words.map((id) => WORDS[id].ar).join('، ')} onContinue={demoFinish} onSkip={demoFinish} onCompleteTrial={demoFinish} />
    </>}
    <button onClick={() => { if (trial?.status !== 'active') dispatch(leaveOpeningTrial()); onClose(); }}>Continue</button></>;
}
