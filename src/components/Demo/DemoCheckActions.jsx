import { useState, useRef } from 'react';
import { IS_DEMO } from '../../services/playMode.js';
import { store } from '../../store/store.js';
import { completeDemoCheck } from '../../store/slices/demoSlice.js';
import styles from './DemoControls.module.css';

export default function DemoCheckActions({ answer, onContinue, onSkip, onCompleteTrial, completeLabel = 'Complete this trial for the demo', checkId }) {
  const [revealed, setRevealed] = useState(false);
  const completed = useRef(false);
  if (!IS_DEMO) return null;
  const finish = (handler) => {
    if (completed.current) return;
    completed.current = true;
    store.dispatch(completeDemoCheck(checkId || `practice:${answer || 'untitled'}`));
    handler();
  };
  return <div className={styles.checkActions} dir="ltr">
    <p>Demo practice. This does not record learning.</p>
    {revealed ? <><p lang="ar" dir="auto">{answer || 'No authored answer is available for this check.'}</p><button onClick={() => finish(onContinue)}>Continue after reveal</button></>
      : <button onClick={() => setRevealed(true)}>Reveal answer</button>}
    <button onClick={() => finish(onSkip)}>Skip practice</button>
    {onCompleteTrial && <button onClick={() => finish(onCompleteTrial)}>{completeLabel}</button>}
  </div>;
}
