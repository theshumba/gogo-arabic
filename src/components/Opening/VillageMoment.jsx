import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PHRASES, WORDS } from '../../../experiments/five/shared/data.js';
import { POND_WORDS, HOST_TURNS, pondTarget, stockTarget } from '../../data/oasis/villageLife.js';
import { beginPondWalk, hearVillagePrompt, supportVillagePrompt, placeNoorStock, answerVillageHost, finishVillageHost, skipVillageActivity } from '../../store/slices/villageLifeSlice.js';
import { recordOpeningExchange } from '../../store/slices/openingSlice.js';
import { IS_DEMO } from '../../services/playMode.js';
import { OpeningWordLesson, OpeningWordImage, shuffled } from './OpeningLesson.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
import { householdBreadServed } from '../../data/oasis/life.js';

function HeardChoices({ activity, prompt, choices, type = 'word', modelReply = false, onChoose, audio, children }) {
  const dispatch = useDispatch(), visit = useSelector((state) => state.villageLife[activity]);
  const profile = useSelector((state) => IS_DEMO ? state.demo.profile : state.opening.profile);
  const [order] = useState(() => shuffled(choices || [])), [error, setError] = useState('');
  const live = useRef(true);
  useEffect(() => () => { live.current = false; }, []);
  const played = activity === 'stock' ? visit.heard === prompt : visit.heard;
  const support = visit.assisted || modelReply || type === 'phrase' && profile === 'beginner';
  const line = PHRASES[prompt] || WORDS[prompt];
  return <div data-village-prompt={prompt}>
    <button onClick={() => audio.play(prompt).then(() => { if (live.current) dispatch(hearVillagePrompt({ activity, prompt })); }).catch((failure) => { if (live.current) setError(failure.message); })}>{modelReply ? 'Hear a model offering' : 'Hear the complete prompt'}</button>
    {support && <><p lang="ar" dir="rtl" className={styles.arabic}>{line.ar}</p><p>{line.en}</p></>}
    {!support && <button onClick={() => dispatch(supportVillagePrompt(activity))}>Show the words and meaning</button>}
    {!!order.length && <div className={styles.choices}>{order.map((id) => <button key={id} disabled={!played} onClick={() => onChoose({ selected: id, token: crypto.randomUUID(), at: Date.now(), supported: support })} aria-label={`Choose ${type === 'word' ? WORDS[id].en : PHRASES[id].en}`}>
      {type === 'word' ? <OpeningWordImage id={id} /> : <><span lang="ar" dir="rtl">{PHRASES[id].ar}</span>{support && <><span>{PHRASES[id].tr}</span><span>{PHRASES[id].en}</span></>}</>}
    </button>)}</div>}
    {visit.lastCorrect === false && <p role="status">Listen again. Nothing has moved; the meaning is available for help.</p>}
    {children?.(played)}{error && <p role="status">{error}</p>}
  </div>;
}

function DemoVisit({ activity, onClose }) {
  const dispatch = useDispatch();
  if (!IS_DEMO) return null;
  const next = () => { dispatch(skipVillageActivity(activity)); onClose(); };
  const answers = { pond: 'Find the pond, a palm and a rock. The picnic appears afterwards.', stock: 'The jar and raisins move onto their own shelves.', host: 'Greet, hear the request, offer water and hear thanks. The jar reaches the table.' };
  return <DemoCheckActions checkId={`village:${activity}`} answer={answers[activity]} onContinue={next} onSkip={next} />;
}

function PondWalk({ moment, audio, onClose }) {
  const dispatch = useDispatch(), village = useSelector((state) => state.villageLife), opening = useSelector((state) => state.opening);
  const [teaching, setTeaching] = useState(null);
  const unknown = !IS_DEMO && POND_WORDS.find((id) => !opening.words[id]?.taughtAt);
  if (teaching) return <OpeningWordLesson id={teaching} audio={audio} context="pondedge" onDone={() => setTeaching(null)} />;
  if (village.pond.complete) return <><h2>Layla’s picnic</h2><p>The rug and dates are ready beside the water. Layla remembers your listening walk.</p><button onClick={onClose}>Return to the pond</button></>;
  if (unknown) return <><h2>Layla’s listening walk</h2><p>Meet each thing before trying to find it by ear.</p><button onClick={() => setTeaching(unknown)}>Learn {WORDS[unknown].en}</button></>;
  const target = pondTarget(village);
  return <><h2>Layla’s listening walk</h2><p>{moment.activity === 'pond-result' ? village.pond.lastCorrect ? 'That is the thing Layla named. Listen for the next one.' : 'That was another thing. Listen once more and use the meaning if you need it.' : 'Hear one word, then walk to the real thing around the pond and look at it.'}</p>
    <p>{village.pond.index} of 3 found.</p>
    {!target ? <button onClick={() => dispatch(beginPondWalk(shuffled(POND_WORDS)))}>Begin the listening walk</button> : <HeardChoices key={target} activity="pond" prompt={target} choices={[]} audio={audio}>{(played) => <button disabled={!played} onClick={onClose}>Find it around the pond</button>}</HeardChoices>}
    <DemoVisit activity="pond" onClose={onClose} />
  </>;
}

function StockWork({ audio, onClose }) {
  const dispatch = useDispatch(), village = useSelector((state) => state.villageLife), opening = useSelector((state) => state.opening);
  const [teaching, setTeaching] = useState(false), target = stockTarget(village);
  if (village.stock.complete) return <><h2>Noor’s stall goods</h2><p>The jar and raisins are on their shelves. Noor can begin her next stall day with the room in order.</p><button onClick={onClose}>Continue</button></>;
  if (teaching) return <OpeningWordLesson id={target} audio={audio} context="noorhome" onDone={() => setTeaching(false)} />;
  if (!IS_DEMO && !opening.words[target]?.taughtAt) return <><h2>Noor’s workbench</h2><p>Meet the thing before putting it away by ear.</p><button onClick={() => setTeaching(true)}>Learn {WORDS[target].en}</button></>;
  return <><h2>Noor’s workbench</h2><p>Listen to the word, then choose the goods to place on their shelf.</p>
    <HeardChoices key={target} activity="stock" prompt={target} choices={['jarra', 'zabib', 'tamr']} audio={audio} onChoose={(payload) => { if (payload.supported) dispatch(supportVillagePrompt('stock')); dispatch(placeNoorStock(payload)); }} />
    <DemoVisit activity="stock" onClose={onClose} />
  </>;
}

function HostVisit({ audio, onClose }) {
  const dispatch = useDispatch(), host = useSelector((state) => state.villageLife.host), opening = useSelector((state) => state.opening);
  const [speech, setSpeech] = useState(null), [teaching, setTeaching] = useState(false);
  const turn = HOST_TURNS[host.stage];
  if (speech) return <><h2>Say it back, if you like</h2><p lang="ar" dir="rtl" className={styles.arabic}>{PHRASES[speech].ar}</p><OpeningSpeech audio={audio} id={speech} onRecorded={() => { if (!IS_DEMO) dispatch(recordOpeningExchange({ id: speech, modality: 'recorded', at: Date.now() })); }} onDone={() => setSpeech(null)} /></>;
  if (host.complete) return <><h2>A visit remembered</h2><p>The water is on Jaddah’s table. You greeted each other, heard her request, offered it and heard her thanks.</p><button onClick={onClose}>Continue</button></>;
  if (teaching) return <OpeningWordLesson id="maa" audio={audio} context="salmahome" onDone={() => setTeaching(false)} />;
  if (host.stage === 1 && !IS_DEMO && !opening.words.maa?.taughtAt) return <><h2>The water request</h2><p>Meet the water word before choosing what to offer.</p><button onClick={() => setTeaching(true)}>Learn water</button></>;
  return <><h2>{turn.title}</h2><p>{turn.modelReply ? 'Hear how to offer the jar. This model is supported practice.' : 'Hear the whole line before responding. Meaning help stays available.'}</p>
    <HeardChoices key={host.stage} activity="host" prompt={turn.audio} choices={turn.choices} type={turn.type} modelReply={turn.modelReply} audio={audio} onChoose={(payload) => {
      if (payload.supported) dispatch(supportVillagePrompt('host'));
      dispatch(answerVillageHost(payload));
      if (payload.selected === turn.answer && turn.type === 'phrase') setSpeech(turn.answer);
    }}>{(played) => turn.type === 'heard' && <button disabled={!played} onClick={() => dispatch(finishVillageHost())}>Finish the visit</button>}</HeardChoices>
    <DemoVisit activity="host" onClose={onClose} />
  </>;
}

export default function VillageMoment({ moment, audio, onClose }) {
  const life = useSelector((state) => state.oasisLife), town = life.town;
  if (moment.activity === 'pond' || moment.activity === 'pond-result') return <PondWalk moment={moment} audio={audio} onClose={onClose} />;
  if (moment.activity === 'stock') return <StockWork audio={audio} onClose={onClose} />;
  if (moment.activity === 'host') return <HostVisit audio={audio} onClose={onClose} />;
  if (moment.activity === 'stock-memory') return <><h2>Noor</h2><p>You left the jar and raisins ready on their shelves. Noor remembers that help when she opens the stall.</p><button onClick={onClose}>Continue</button></>;
  const served = householdBreadServed(town, life.deliveryMinute);
  return <><h2>The neighbours’ table</h2><p>{served ? 'The three loaves reached the family table. Hassan remembers the promise you kept today.' : town?.lastDeliveryDay === Math.floor(town?.minute / 1440) ? 'Today’s loaves are on their way from the stall. Visit the table again shortly.' : town?.deliveries ? 'The neighbours remember your earlier deliveries. Today’s table is waiting for a fresh order from the workyard.' : 'The table is waiting for Yasmin’s three-loaf order. Meet Hassan at the workyard stall.'}</p><button onClick={onClose}>Continue</button></>;
}
