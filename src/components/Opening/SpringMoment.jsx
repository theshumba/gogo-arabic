import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { freshSpring, SPRING_ECHO_WORDS } from '../../data/oasis/spring.js';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { WORDS } from '../../data/opening/learning.js';
import { requestSpringSupply, hearSpringRequest, supportSpringRequest, selectSpringSupply, deliverSpringSupply, discoverSpringPlace, visitSpringEcho, recordSpringEcho, skipDemoSpring } from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function SpringMoment({ moment, audio, onClose }) {
  const dispatch = useDispatch(), spring = useSelector((s) => s.oasisJourney.spring || freshSpring()), opening = useSelector((s) => s.opening), demo = useSelector((s) => s.demo);
  const [word, setWord] = useState(null), [echo, setEcho] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; audio.stop(); }; }, [audio]);
  const play = async (id, done) => {
    if (busy) return; setBusy(true); setError('');
    try { await audio.play(id); if (alive.current) done?.(); }
    catch (e) { if (alive.current) setError(e.message); }
    finally { if (alive.current) setBusy(false); }
  };
  const doneDemo = (kind) => { dispatch(skipDemoSpring(kind)); onClose(); };
  const request = <><button disabled={busy} onClick={() => play('wantWater', () => dispatch(hearSpringRequest()))}>Hear Khadija’s request</button>
    {(spring.supported || (IS_DEMO ? demo.profile : opening.profile) !== 'beginner') && <><p className={styles.arabic} lang="ar" dir="rtl">{PHRASES.wantWater.ar}</p><p>{PHRASES.wantWater.en}</p></>}
    <button onClick={() => dispatch(supportSpringRequest())}>Show the request and meaning</button></>;
  if (word) return <NativeWord key={word} id={word} scope="spring" map={moment.map} audio={audio} onClose={onClose} />;
  if (moment.activity === 'spring-word') return <NativeWord id={moment.word} scope="spring" map={moment.map} audio={audio} onClose={onClose} />;
  if (echo) return <><h2>A word beside the echo pool</h2><p className={styles.arabic} lang="ar" dir="rtl">{WORDS[echo].ar}</p><p>{WORDS[echo].en}</p>
    <OpeningSpeech key={echo} audio={audio} id={echo} onRecorded={() => dispatch(recordSpringEcho({ id: echo, at: Date.now() }))} onDone={() => { dispatch(visitSpringEcho()); setEcho(null); }} />
    <DemoCheckActions checkId={`spring:echo:${echo}`} answer={`${WORDS[echo].ar}: ${WORDS[echo].en}. Speaking is optional.`} onContinue={() => doneDemo('echo')} onSkip={() => doneDemo('echo')} /></>;
  if (moment.activity === 'spring-echo') return <><h2>The echo pool</h2><p>The waterfall is behind you. Try one familiar model word, then replay your voice beside it if you wish. You can continue without recording.</p>
    <div className={styles.choices}>{SPRING_ECHO_WORDS.map((id) => <button key={id} onClick={() => setEcho(id)}>{WORDS[id].en}</button>)}</div>
    <button onClick={() => { dispatch(visitSpringEcho()); onClose(); }}>Remember this quiet place</button>
    <DemoCheckActions checkId="spring:echo" answer="The inner cave is a quiet place for optional, unscored voice practice." onContinue={() => doneDemo('echo')} onSkip={() => doneDemo('echo')} /></>;
  if (moment.activity === 'spring-discovery') return <><h2>{moment.discovery === 'ledge' ? 'Above the Spring' : 'Behind the falls'}</h2><p>{moment.look}</p>
    <button onClick={() => { dispatch(discoverSpringPlace(moment.discovery)); onClose(); }}>Remember this place</button>
    <DemoCheckActions checkId={`spring:discovery:${moment.discovery}`} answer={moment.look} onContinue={() => doneDemo(moment.discovery)} onSkip={() => doneDemo(moment.discovery)} /></>;
  const supply = spring.supply;
  if (moment.activity === 'spring-supply') return <><h2>{moment.supply === 'maa' ? 'The drying shelf' : 'The planting table'}</h2><p>{moment.look}</p>
    {supply === 'idle' ? <p>Khadija is beside the western table at the Spring. Meet her to hear what she needs.</p> : supply === 'requested' ? <>{request}
      {!IS_DEMO && !opening.words.maa?.taughtAt ? <><p>Learn the whole water word before choosing her supply.</p><button onClick={() => setWord('maa')}>Learn the water word</button></>
        : !IS_DEMO && <button disabled={!spring.requestHeard || busy} onClick={() => { dispatch(selectSpringSupply({ selected: moment.supply, token: crypto.randomUUID(), at: Date.now() })); setError(moment.supply === 'maa' ? 'That is the water jar. Take it back to Khadija’s table.' : 'Khadija asked for water. The plant stays on its table; try the drying shelf.'); }}>Choose this supply</button>}
    </> : <p>{supply === 'carrying' ? 'You have the water jar. Carry it west to Khadija’s table.' : 'The jar is already on Khadija’s table. The shelf is clear.'}</p>}
    <DemoCheckActions checkId="spring:collect" answer="مَاءٌ: water. Carry the jar from the drying shelf to Khadija’s table." onContinue={() => doneDemo('collect')} onSkip={() => doneDemo('collect')} />
    <button onClick={onClose}>Continue</button><p role="status">{error}</p></>;
  return <><h2>Khadija beside the Spring</h2>
    {supply === 'idle' ? <><p>A clean water jar is drying at the reed banks. Khadija keeps a clear table here for it.</p><button onClick={() => dispatch(requestSpringSupply())}>Help Khadija</button></>
      : supply === 'requested' ? <>{request}<p>Choose the supply at the reed banks, east of the pool.</p>{!IS_DEMO && !opening.words.maa?.taughtAt && <button onClick={() => setWord('maa')}>Learn the water word</button>}</>
        : supply === 'carrying' ? <><p>The clear table is ready for the jar.</p><button onClick={() => { dispatch(deliverSpringSupply()); onClose(); }}>Place the water on Khadija’s table</button></>
          : <p>The water jar is on the table. Khadija remembers your help. Follow the eastern stepping stones to the ledge and the cave behind the falls.</p>}
    <DemoCheckActions checkId={moment.activity === 'spring-delivery' ? 'spring:deliver' : 'spring:request'} answer={moment.activity === 'spring-delivery' ? 'The water jar belongs on Khadija’s table.' : 'Hear the water request, then follow the eastern path to the reed banks.'} onContinue={() => doneDemo(moment.activity === 'spring-delivery' ? 'deliver' : 'request')} onSkip={() => doneDemo(moment.activity === 'spring-delivery' ? 'deliver' : 'request')} />
    <button onClick={onClose}>Continue</button><p role="status">{error}</p></>;
}
