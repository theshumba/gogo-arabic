import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { dayOf, isOpen } from '../../game/living/simulation.js';
import { doOasisWork } from '../../store/slices/oasisLifeSlice.js';
import { advanceTime } from '../../store/slices/timeSlice.js';
import { recordOpeningRequest } from '../../store/slices/openingSlice.js';
import { store } from '../../store/store.js';
import { IS_DEMO } from '../../services/playMode.js';
import { OpeningWordImage, OpeningWordLesson, shuffled } from './OpeningLesson.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

function WorkRequest({ word, moment, audio, onDone }) {
  const dispatch = useDispatch();
  const phrase = word === 'maa' ? 'wantWater' : 'wantBread';
  const opening = useSelector((state) => state.opening);
  const [taught, setTaught] = useState(IS_DEMO || Boolean(opening.words[word]?.taughtAt));
  const [choices] = useState(() => shuffled(['maa', 'khubz']));
  const [played, setPlayed] = useState(false), [assisted, setAssisted] = useState(false), [message, setMessage] = useState(''), [finished, setFinished] = useState(false);
  const complete = useRef(false);
  const handOver = () => { if (!complete.current) { complete.current = true; onDone(); setFinished(true); } };
  if (!taught) return <OpeningWordLesson id={word} audio={audio} context={moment.map} onDone={() => { setTaught(true); setAssisted(true); }} />;
  return <div data-oasis-request={word}>
    <h2>{word === 'maa' ? 'Listen to Yasmin' : 'Listen to Hassan'}</h2><p>Hear the complete request, then hand over what was asked for.</p>
    <button onClick={() => audio.play(phrase).then(() => { setPlayed(true); setMessage(''); }).catch((error) => setMessage(error.message))}>Hear the request</button>
    {assisted && <><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES[phrase].ar}</p><p>{PHRASES[phrase].en}</p></>}
    {!finished && <><div className={styles.choices}>{choices.map((id) => <button key={id} disabled={!played} onClick={() => {
      if (!IS_DEMO) dispatch(recordOpeningRequest({ phrase, map: moment.map, selectedWord: id, token: crypto.randomUUID(), at: Date.now(), assisted, played }));
      if (id === word) handOver(); else { setAssisted(true); setMessage('Listen once more and look at the meaning. Your carried goods are unchanged.'); }
    }}><OpeningWordImage id={id} /><span>{id === 'maa' ? 'Give the water' : 'Give the bread'}</span></button>)}</div>
      {!assisted && <button onClick={() => setAssisted(true)}>Show the request and meaning</button>}
      {IS_DEMO && <DemoCheckActions checkId={`oasis:request:${phrase}`} answer={`${PHRASES[phrase].ar}: ${PHRASES[phrase].en}`} onSkip={handOver} onContinue={handOver} />}
    </>}
    {message && <p role="status">{message}</p>}
  </div>;
}

export default function OasisWorkMoment({ moment, audio, onClose }) {
  const dispatch = useDispatch(), town = useSelector((state) => state.oasisLife.town);
  const [request, setRequest] = useState(false), [result, setResult] = useState('');
  if (!town) return <><h2>The workyard</h2><p>The bakehouse has not opened yet.</p><button onClick={onClose}>Continue</button></>;
  const work = moment.work;
  const act = (action) => { dispatch(doOasisWork({ action, map: moment.map })); setResult(store.getState().oasisLife.lastResult); setRequest(false); };
  const titles = { water: 'The workyard well', supply: 'Yasmin', collect: 'The bread table', deliver: 'Hassan', repair: 'Omar and the water channel', rest: 'A quiet table' };
  if (request) return <WorkRequest word={work === 'supply' ? 'maa' : 'khubz'} moment={moment} audio={audio} onDone={() => act(work)} />;
  if (result) return <><h2>{titles[work]}</h2><p role="status">{result}</p><button onClick={onClose}>Continue</button></>;
  const actions = { water: 'Draw a jug of water', supply: town.bag.water && isOpen(town) ? 'Hear what Yasmin needs' : 'Talk to Yasmin', collect: 'Collect three loaves', deliver: town.bag.bread && isOpen(town) && town.lastDeliveryDay !== dayOf(town) ? 'Hear what Hassan needs' : 'Talk to Hassan', repair: moment.map === 'grovechannel' && town.deliveries && !town.channelRepaired ? 'Clear the sluice together' : 'Talk to Omar' };
  const rest = (untilDawn) => {
    const minute = store.getState().time.totalGameMinutes % 1440;
    dispatch(advanceTime(untilDawn ? minute < 360 ? 360 - minute : 1440 - minute + 360 : 60));
    setResult(untilDawn ? 'A new morning. The town remembers your help and Hassan has a new bread order.' : 'You share a quiet hour. Work continues at the bakehouse.');
  };
  return <><h2>{titles[work]}</h2><p>{moment.look || (work === 'supply' ? 'The bakehouse needs flour and water for the next batch.' : work === 'deliver' ? 'The neighbours are waiting for three loaves.' : 'Follow the water through the groves.')}</p>
    {work === 'rest' ? <><button onClick={() => rest(false)}>Share a quiet hour</button><button onClick={() => rest(true)}>Rest until morning</button></>
      : <button onClick={() => { if (work === 'supply' && town.bag.water && isOpen(town) && town.stock.water < 3 || work === 'deliver' && town.bag.bread && isOpen(town) && town.lastDeliveryDay !== dayOf(town)) setRequest(true); else act(work); }}>{actions[work]}</button>}
  </>;
}
