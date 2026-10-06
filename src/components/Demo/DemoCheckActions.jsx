import { useState, useRef } from 'react';
import { IS_DEMO } from '../../services/playMode.js';
import { store } from '../../store/store.js';
import { completeDemoCheck } from '../../store/slices/demoSlice.js';
import styles from './DemoControls.module.css';

export default function DemoCheckActions({ answer, onContinue, onSkip, checkId }) {
  const [revealed, setRevealed] = useState(false);
  const completed = useRef(false);
  if (!IS_DEMO) return null;
  const finish = (handler) => {
    if (completed.current) return;
    completed.current = true;
    store.dispatch(completeDemoCheck(checkId || `practice:${answer || 'untitled'}`));
    handler();
  };
  return <div className={styles.checkActions}>
    <p>Demo practice. This does not record learning.</p>
    {revealed ? <><p lang="ar" dir="auto">{answer || 'No answer is required for this practice.'}</p><button onClick={() => finish(onContinue)}>Continue after reveal</button></>
      : <button onClick={() => setRevealed(true)}>Reveal answer</button>}
    <button onClick={() => finish(onSkip)}>Skip practice</button>
  </div>;
}
