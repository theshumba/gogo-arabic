import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { LETTERS, WORDS, groveProgress, nextOpeningLetter, wordModality } from '../../data/opening/learning.js';
import { nativeLetterFor } from '../../data/oasis/roadCurriculum.js';
import { GROVE_NUMBERS, GROVE_DISTRICT } from '../../data/oasis/groveCurriculum.js';
import { freshGroves } from '../../data/oasis/journey.js';
import { requestGroveRing, takeGroveRing, returnGroveRing, seeGroveSeedling, waterGroves, beginGroveCount, hearGroveCount, supportGroveCount, fillGroveBasket, checkGroveBasket, takeGroveBasket, deliverGroveBasket, skipDemoGroves, repeatGroveQuantity } from '../../store/slices/oasisJourneySlice.js';
import { freshGroveReading } from '../../data/oasis/groveReading.js';
import { GroveArticle, GroveLabel, GroveTalk } from './GroveStudy.jsx';
import { hearOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { setDemoOpeningFact } from '../../store/slices/demoSlice.js';
import { OpeningWordLesson, OpeningLetterLesson, OpeningWordImage, OpeningQuestion, shuffled } from './OpeningLesson.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import { litWord } from '../../../experiments/five/shared/learning.js';
import styles from './OpeningWorld.module.css';

function GroveWord({ id, map, audio, onDone, onClose }) {
  const dispatch = useDispatch();
  const opening = useSelector((state) => state.opening), demo = useSelector((state) => state.demo);
  const [stage, setStage] = useState('main'), [step, setStep] = useState(null), [error, setError] = useState('');
  const known = Object.fromEntries(LETTERS.filter((item) => ['opening', 'road', 'groves'].some((prefix) => demo.completedChecks[`${prefix}:letter:${item.letter}`])).map((item) => [item.letter, true]));
  const eligible = IS_DEMO ? demo.profile === 'beginner' && nativeLetterFor(id, known) : nextOpeningLetter(opening, id);
  const finish = () => { onDone?.(); if (eligible) { setStep(eligible); setStage('letter'); } else onClose(); };
  if (stage === 'letter') return IS_DEMO ? <><h2>One new letter</h2><p className={styles.arabic} lang="ar" dir="rtl" dangerouslySetInnerHTML={{ __html: litWord(WORDS[id].ar, step.letter) }} /><p>{step.tip}</p>
    <button onClick={() => audio.play(step.sound).catch((failure) => setError(failure.message))}>Hear this letter</button><p role="status">{error}</p>
    <DemoCheckActions checkId={`groves:letter:${step.letter}`} answer={`${step.letter}: ${step.name}`} onContinue={onClose} onSkip={onClose} /></>
    : <OpeningLetterLesson index={LETTERS.indexOf(step)} audio={audio} onDone={onClose} />;
  if (stage === 'teach') return <OpeningWordLesson id={id} audio={audio} context={map} onDone={finish} />;
  return <><h2>{WORDS[id].en}</h2><OpeningWordImage id={id} /><p className={styles.arabic} lang="ar" dir="rtl">{WORDS[id].ar}</p>
    <button onClick={() => audio.play(id).then(() => { if (!IS_DEMO) dispatch(hearOpeningWord({ id, at: Date.now() })); setError(''); }).catch((failure) => setError(failure.message))}>Hear the word</button>
    {IS_DEMO ? <DemoCheckActions checkId={`groves:word:${id}`} answer={`${WORDS[id].ar}: ${WORDS[id].en}`} onContinue={finish} onSkip={finish} />
      : <><button onClick={() => setStage('teach')}>Learn this word</button>{opening.words[id]?.taughtAt && <button onClick={finish}>{eligible ? 'Look at one new letter' : 'Continue with this word'}</button>}</>}
    <button onClick={onClose}>Leave for now</button><p role="status">{error}</p></>;
}

function CountingNotes({ audio, onClose }) {
  const opening = useSelector((state) => state.opening), [id, setId] = useState(null);
  if (id) return <OpeningWordLesson key={id} id={id} audio={audio} context="farmerhut" onDone={() => setId(null)} />;
  return <><h2>Omar’s counting notes</h2><p>See each quantity and hear its whole word. You can say it back if you like. The order at the farm uses these ten counting words.</p>
    {!IS_DEMO && <div className={styles.choices}>{GROVE_NUMBERS.map((word) => <button key={word} onClick={() => setId(word)}><OpeningWordImage id={word} /><span>{WORDS[word].en}</span><span>{opening.words[word]?.taughtAt ? 'Practise again' : 'Learn'}</span></button>)}</div>}
    <DemoCheckActions checkId="groves:numbers" answer={GROVE_NUMBERS.map((word) => WORDS[word].ar).join('، ')} onContinue={onClose} onSkip={onClose} />
    <button onClick={onClose}>Back to the farm</button></>;
}

function HarvestCount({ audio, onTalk, onClose }) {
  const dispatch = useDispatch(), opening = useSelector((state) => state.opening), groves = useSelector((state) => state.oasisJourney.groves || freshGroves());
  const h = groves.harvest, target = h.order[h.index], id = target && `num_${target}`;
  const [error, setError] = useState(''), live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  const missing = GROVE_NUMBERS.filter((word) => !opening.words[word]?.taughtAt);
  const demoFinish = () => { dispatch(skipDemoGroves('count')); onClose(); };
  if (h.delivered || h.carried) return <><h2>Omar’s order</h2><p>{h.delivered ? 'The counted basket is on the storehouse shelf. Omar remembers your help.' : 'You are carrying the counted basket. Take it to the storehouse beside the crossing.'}</p><button onClick={onClose}>Continue</button></>;
  return <><h2>Count the dates</h2>
    {!groves.watered ? <p>Open the seedling watering gate first. The irrigation channel must be repaired.</p> : !IS_DEMO && missing.length ? <p>Learn the {missing.length} remaining counting words from the notes in Omar’s hut first.</p> : h.index === 10 ? <><p>Every quantity matched. The basket is ready for the storehouse.</p><button onClick={() => { dispatch(takeGroveBasket()); onClose(); }}>Take the counted basket</button></>
      : !h.order.length ? <><p>Hear a counting word, fill the basket, then show Omar. The ten quantities arrive in a changing order.</p>{!IS_DEMO && (groves.reading || freshGroveReading()).talkStage !== 4 ? <button onClick={onTalk}>Talk to Omar about the order</button> : <button onClick={() => dispatch(beginGroveCount(shuffled([1,2,3,4,5,6,7,8,9,10])))}>Begin the order</button>}</>
      : <><p>Quantity {h.index + 1} of 10. Hear the complete word before filling the basket.</p>
        <button onClick={() => audio.play(id).then(() => { if (live.current) { dispatch(hearGroveCount(target)); setError(''); } }).catch((failure) => { if (live.current) setError(failure.message); })}>Hear Omar’s quantity</button>
        <button disabled={!h.heard} onClick={() => audio.play('grove_repeat').then(() => audio.play(id)).then(() => { if (live.current) { dispatch(repeatGroveQuantity(target)); setError('Omar repeated the same quantity.'); } }).catch((failure) => { if (live.current) setError(failure.message); })}>Ask Omar to repeat</button>
        {h.supported && <><p className={styles.arabic} lang="ar" dir="rtl">{WORDS[id].ar}</p><p>{WORDS[id].en}</p></>}
        {!h.supported && <button onClick={() => dispatch(supportGroveCount())}>Show the word and meaning</button>}
        {h.filled ? <OpeningWordImage id={`num_${h.filled}`} /> : <p>The basket is empty.</p>}
        <div className={styles.choices}><button disabled={!h.heard || h.filled === 10} onClick={() => dispatch(fillGroveBasket(1))}>Add a date</button><button disabled={!h.heard || !h.filled} onClick={() => dispatch(fillGroveBasket(-1))}>Remove a date</button></div>
        {!IS_DEMO && <button disabled={!h.heard} onClick={() => { const correct = h.filled === target; dispatch(checkGroveBasket({ token: crypto.randomUUID(), at: Date.now() })); setError(correct ? 'That quantity matches. Hear the next word.' : 'That quantity does not match. Use the meaning, adjust the basket and try again.'); }}>Show Omar the basket</button>}
        <p>This is counting with the visible basket. It does not make a word strong in independent review.</p>
      </>}
    <DemoCheckActions checkId="groves:count" answer="The ten heard quantities match their baskets. The counted order can be carried to the storehouse." onContinue={demoFinish} onSkip={demoFinish} />
    <button onClick={onClose}>Leave for now</button><p role="status">{error}</p></>;
}

function GroveTrial({ audio, onClose }) {
  const dispatch = useDispatch(), opening = useSelector((state) => state.opening), demo = useSelector((state) => state.demo);
  const trial = opening.trial?.district === 'groves' ? opening.trial : null, progress = groveProgress(opening);
  const demoFinish = () => { dispatch(setDemoOpeningFact('grovesPassed')); onClose(); };
  useEffect(() => {
    if (!trial?.deadline || trial.status !== 'active') return;
    const timer = setInterval(() => { if (Date.now() > trial.deadline) dispatch(answerOpeningTrial({ id: trial.words[trial.index], at: Date.now() })); }, 1000);
    return () => clearInterval(timer);
  }, [trial, dispatch]);
  if (!IS_DEMO && trial?.status === 'active') {
    const id = trial.words[trial.index];
    return <><p>Groves trial: word {trial.index + 1} of {trial.words.length}. {trial.deadline ? 'Timed trial.' : 'Calm mode, no timer.'}</p><OpeningQuestion key={`${trial.id}:${trial.index}`} id={id} audio={audio} modality={wordModality(opening, id)} context="groves-trial" onAnswer={() => {}} onDone={(answer) => dispatch(answerOpeningTrial(answer))} /></>;
  }
  const passed = IS_DEMO ? demo.opening.facts.grovesPassed : opening.facts.grovesPassed;
  return <><h2>Omar’s Groves trial</h2>{trial?.status === 'not-yet' && <p role="status">Practise {trial.missed.map((id) => WORDS[id].en).join(', ')} before trying again.</p>}
    {passed ? <p>The Groves trial is complete. The Spring is next in the story; its native places are still being built. You can return to your work and visits.</p> : <><p>{progress.taught} of 20 words taught. {progress.strong} strong in independent review.</p><p>The trial needs all twenty taught and 97% strong. Every answer must be right in the way you practised it.</p>
      {!IS_DEMO && progress.ready && <><button onClick={() => dispatch(startOpeningTrial({ district: 'groves', words: shuffled(GROVE_DISTRICT.words), token: crypto.randomUUID(), at: Date.now(), calm: true }))}>Start calm Groves trial</button><button onClick={() => dispatch(startOpeningTrial({ district: 'groves', words: shuffled(GROVE_DISTRICT.words), token: crypto.randomUUID(), at: Date.now(), calm: false }))}>Start timed Groves trial</button></>}
      <DemoCheckActions checkId="groves:trial" answer={GROVE_DISTRICT.words.map((id) => WORDS[id].ar).join('، ')} onContinue={demoFinish} onSkip={demoFinish} onCompleteTrial={demoFinish} />
    </>}
    <button onClick={() => { if (trial?.status !== 'active') dispatch(leaveOpeningTrial()); onClose(); }}>Continue</button></>;
}

export default function GrovesMoment({ moment, audio, onClose }) {
  const dispatch = useDispatch(), g = useSelector((state) => state.oasisJourney.groves || freshGroves()), town = useSelector((state) => state.oasisLife.town);
  const activeTrial = useSelector((state) => state.opening.trial?.district === 'groves' && state.opening.trial.status === 'active');
  const [stage, setStage] = useState(moment.trial || activeTrial ? 'trial' : 'main'), [error, setError] = useState('');
  if (moment.activity === 'grove-article') return <GroveArticle audio={audio} onClose={onClose} />;
  if (moment.activity === 'grove-label' && stage !== 'word') return <GroveLabel id={moment.word} audio={audio} onLearn={() => setStage('word')} onClose={onClose} />;
  if (stage === 'talk') return <GroveTalk audio={audio} onDone={() => setStage('main')} onClose={onClose} />;
  if (moment.activity === 'grove-numbers') return <CountingNotes audio={audio} onClose={onClose} />;
  if (moment.activity === 'grove-count' && stage !== 'word') return <><HarvestCount audio={audio} onTalk={() => setStage('talk')} onClose={onClose} />{IS_DEMO && <button onClick={() => setStage('talk')}>Talk to Omar about the order</button>}<button onClick={() => setStage('word')}>Look at the word for dates</button></>;
  if (moment.activity === 'grove-count' && stage === 'word') return <GroveWord id="tamr" map={moment.map} audio={audio} onClose={onClose} />;
  if (stage === 'trial' || moment.activity === 'grove-trial') return <GroveTrial audio={audio} onClose={onClose} />;
  if (moment.activity === 'grove-farmer') return <><h2>Omar</h2><p>{g.harvest.delivered ? 'You brought the counted basket to the storehouse. Thank you. You can keep practising or try the Groves trial.' : 'The seedlings need water from the repaired channel. Then help me count a date order for the storehouse. My counting notes are in the hut beside the crossing.'}</p>
    {g.reading?.labels.length === 3 && g.reading?.articleIndex === 3 && <p>You read our three harvest labels and used my word board. The notes will be here when you return.</p>}
    <button onClick={() => setStage('talk')}>Talk to Omar about the order</button><button onClick={() => setStage('trial')}>Talk about the Groves trial</button><button onClick={onClose}>Continue</button></>;
  if (moment.activity === 'grove-water') return <><h2>Water the seedlings</h2><p>{g.watered ? 'Water is flowing along the seedling branch. The plants stay safe while you read or leave the game.' : town?.channelRepaired ? 'The main channel is clear. Open this small gate to water the new plants.' : 'The branch is dry. Deliver the neighbours’ bread at the workyard, then help Omar repair the blocked channel.'}</p>
    {!g.watered && town?.channelRepaired && <button onClick={() => { dispatch(waterGroves()); onClose(); }}>Open the watering gate</button>}
    <DemoCheckActions checkId="groves:water" answer="The farm’s seedling branch is watered. Earlier bakehouse work stays separate." onContinue={() => { dispatch(skipDemoGroves('water')); onClose(); }} onSkip={() => { dispatch(skipDemoGroves('water')); onClose(); }} /><button onClick={onClose}>Continue</button></>;
  if (moment.activity === 'grove-deliver') return <><h2>The harvest shelf</h2><p>{g.harvest.delivered ? 'Your counted basket is stored above the floor. Omar remembers this order.' : g.harvest.carried ? 'Place the counted basket here, ready for the next delivery.' : 'The clear shelf is waiting for a counted basket from the farm.'}</p>
    {g.harvest.carried && <button onClick={() => { dispatch(deliverGroveBasket()); onClose(); }}>Place the basket on the shelf</button>}
    <DemoCheckActions checkId="groves:delivery" answer="The counted basket is placed on the storehouse shelf once." onContinue={() => { dispatch(skipDemoGroves('delivery')); onClose(); }} onSkip={() => { dispatch(skipDemoGroves('delivery')); onClose(); }} /><button onClick={onClose}>Continue</button></>;
  if (moment.activity === 'grove-request') return <><h2>Jaddah</h2><p>{g.ring === 'returned' ? 'My ring is back on the table. Thank you for remembering me.' : g.ring === 'carried' ? 'You found my ring at the resting table.' : g.request ? 'The journal remembers my ring. Look on the sheltered path west of Omar’s farm.' : 'I left my ring at the resting table on the sheltered grove path. Would you bring it home?'}</p>
    {g.ring === 'carried' ? <button onClick={() => { dispatch(returnGroveRing()); onClose(); }}>Return Jaddah’s ring</button> : !g.request && g.ring === 'missing' && <button onClick={() => { dispatch(requestGroveRing()); onClose(); }}>Remember the ring in my journal</button>}
    {g.ring === 'returned' && <button onClick={() => audio.play('shukran').catch((failure) => setError(failure.message))}>Hear Jaddah’s thanks</button>}<p role="status">{error}</p><button onClick={onClose}>Continue</button></>;
  const id = moment.activity === 'grove-ring' ? 'khatam' : moment.activity === 'grove-seedling' ? 'nabta' : moment.word;
  return <GroveWord id={id} map={moment.map} audio={audio} onDone={moment.activity === 'grove-ring' ? () => dispatch(takeGroveRing()) : moment.activity === 'grove-seedling' ? () => dispatch(seeGroveSeedling()) : null} onClose={onClose} />;
}
