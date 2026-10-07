import { lazy, Suspense, useState } from 'react';
import { MINIMAL_PAIRS } from '../../data/arabicPhonetics.js';
import styles from './DemoControls.module.css';

const Guide = lazy(() => import('../Phonetics/PhoneticsGuide.jsx'));
const Letter = lazy(() => import('../Phonetics/PronunciationChallenge.jsx'));
const Pair = lazy(() => import('../Phonetics/MinimalPairChallenge.jsx'));

export default function DemoListening({ onClose }) {
  const [activity, setActivity] = useState(null);
  const [pair, setPair] = useState(MINIMAL_PAIRS[0].id);
  const [level, setLevel] = useState(1);
  if (activity === 'guide') return <Suspense fallback={<p>Opening guide...</p>}><Guide isOpen onClose={() => setActivity(null)} /></Suspense>;
  return <main className={styles.practice}>
    <button onClick={onClose}>Return to the world</button>
    <h1>Listening practice</h1>
    <p>Existing sound exercises, with draft text and device speech. Native model recordings and language review are still pending. These choices assess neither pronunciation nor speaking.</p>
    {activity ? <>
      <button onClick={() => setActivity(null)}>Choose another listening activity</button>
      <Suspense fallback={<p>Opening listening...</p>}>
        {activity === 'letter' ? <Letter /> : <Pair key={`${pair}:${level}`} pairId={pair} difficulty={level} />}
      </Suspense>
    </> : <>
      <button onClick={() => setActivity('guide')}>Open sound guide</button>
      <button onClick={() => setActivity('letter')}>Identify a word's first letter</button>
      <label>Sound pair <select aria-label="Sound pair" value={pair} onChange={(event) => setPair(event.target.value)}>
        {MINIMAL_PAIRS.map((entry) => <option key={entry.id} value={entry.id}>{entry.soundA.name} and {entry.soundB.name}</option>)}
      </select></label>
      <label>Listening difficulty <select aria-label="Listening difficulty" value={level} onChange={(event) => setLevel(Number(event.target.value))}>
        {[1, 2, 3].map((entry) => <option key={entry} value={entry}>{entry}</option>)}
      </select></label>
      <button onClick={() => setActivity('pair')}>Distinguish two sounds</button>
    </>}
  </main>;
}
