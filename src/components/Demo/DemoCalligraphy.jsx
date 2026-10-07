import { useEffect, useState } from 'react';
import { IS_DEMO } from '../../services/playMode.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import DemoCheckActions from './DemoCheckActions.jsx';
import styles from './DemoControls.module.css';

export default function DemoCalligraphy() {
  const [letterId, setLetterId] = useState(null);
  const [paths, setPaths] = useState(null);
  useEffect(() => {
    if (!IS_DEMO) return;
    let live = true;
    import('../../data/calligraphyPaths.json').then((module) => { if (live) setPaths(module.default); });
    const ready = ({ letterId: id }) => setLetterId(id);
    const close = () => setLetterId(null);
    EventBus.on(EVENTS.CALLIGRAPHY_READY, ready);
    EventBus.on(EVENTS.CALLIGRAPHY_SCENE_EXIT, close);
    return () => { live = false; EventBus.off(EVENTS.CALLIGRAPHY_READY, ready); EventBus.off(EVENTS.CALLIGRAPHY_SCENE_EXIT, close); };
  }, []);
  if (!IS_DEMO || !letterId || !paths) return null;
  const finish = () => EventBus.emit(EVENTS.CALLIGRAPHY_DEMO_CONTROL, { command: 'complete' });
  return <aside className={styles.scenePractice} aria-label="Demo tracing controls">
    <label>Trace letter <select aria-label="Trace letter" value={letterId} onChange={(event) => EventBus.emit(EVENTS.CALLIGRAPHY_DEMO_CONTROL, { command: 'letter', letterId: event.target.value })}>
      {Object.entries(paths).map(([id, entry]) => <option key={id} value={id}>{entry.nameEnglish}</option>)}
    </select></label>
    <DemoCheckActions key={letterId} checkId={`calligraphy:${letterId}`} answer={paths[letterId]?.unicode}
      onContinue={finish} onSkip={finish} onCompleteTrial={finish} completeLabel="Complete this tracing for the demo" />
  </aside>;
}
