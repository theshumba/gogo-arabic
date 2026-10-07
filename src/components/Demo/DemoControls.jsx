import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { store, persistor } from '../../store/store.js';
import { IS_DEMO, modeURL } from '../../services/playMode.js';
import { BUILT_WORLDS, DEMO_MOMENTS, applyDemoMoment, completeQuestForDemo, replenishDemo, resetDemoPlace } from '../../services/ownerDemo.js';
import { setDemoProfile } from '../../store/slices/demoSlice.js';
import { setDemoToolsOpen, openRecipeBook } from '../../store/slices/uiSlice.js';
import { setPaused, advanceTime, selectFormattedTime } from '../../store/slices/timeSlice.js';
import { ZONES, ZONE_ORDER } from '../../data/zones.js';
import { INTERIORS } from '../../data/interiors.js';
import quests from '../../data/quests.json';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { useFocusTrap } from '../../hooks/useFocusTrap.js';
import styles from './DemoControls.module.css';

// Only interiors with actual campaign doors are destinations, generated templates are not content.
const destinations = BUILT_WORLDS.flatMap((zoneId) => [
  { id: zoneId, zoneId, label: ZONES[zoneId].name },
  ...(ZONES[zoneId].interactables || []).filter((door) => INTERIORS[door.interiorId])
    .map((door) => ({ id: door.interiorId, zoneId, interiorId: door.interiorId, label: `${ZONES[zoneId].name}: ${INTERIORS[door.interiorId].name}` })),
]);
destinations.push({ id: 'living_courtyard', external: 'courtyard.html', label: 'Bakery courtyard study' });

export default function DemoControls({ phaserRef }) {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.ui.demoToolsOpen);
  const demo = useSelector((s) => s.demo);
  const currentZone = useSelector((s) => s.player.currentZone);
  const questState = useSelector((s) => s.quests.quests);
  const paused = useSelector((s) => s.time.isPaused);
  const clock = useSelector(selectFormattedTime);
  const [destination, setDestination] = useState('oasis_village');
  const [moment, setMoment] = useState('oasis_village');
  const [questId, setQuestId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const focusRef = useFocusTrap(open, null);

  useEffect(() => {
    if (open) EventBus.emit(EVENTS.PLAYER_FREEZE);
    const escape = (e) => {
      if (open && e.key === 'Escape' && !busy) { e.stopPropagation(); dispatch(setDemoToolsOpen(false)); }
    };
    window.addEventListener('keydown', escape, true);
    return () => window.removeEventListener('keydown', escape, true);
  }, [open, busy, dispatch]);

  if (!IS_DEMO) return null;

  const travel = async () => {
    const target = destinations.find((d) => d.id === destination);
    if (target?.external) {
      await persistor.flush();
      window.location.assign(modeURL('demo', target.external));
      return;
    }
    const scene = phaserRef.current?.game?.scene?.getScene('WorldScene');
    if (!target || !scene?.zoneTransition) { setMessage('The world is still loading. Try again in a moment.'); return; }
    setBusy(true);
    try {
      if (scene.sceneStackManager.isInBuilding) scene.sceneStackManager.popScene();
      const zone = ZONES[target.zoneId];
      const succeeded = await scene.zoneTransition.transitionTo(target.zoneId, zone.spawnPoint.x * 64, zone.spawnPoint.y * 64);
      if (succeeded === false) throw new Error('This place could not load. Your previous place is still available.');
      if (target.interiorId) {
        const player = scene.playerController.getPlayer();
        await scene.handleDoorOpened({ interiorId: target.interiorId, entryPosition: { x: player.x, y: player.y } });
      }
      dispatch(setDemoToolsOpen(false));
      setMessage('');
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };

  const localQuests = quests.filter((q) => q.zone === currentZone && questState[q.id]?.status !== 'completed');
  return <>
    <button className={styles.opener} onClick={() => dispatch(setDemoToolsOpen(!open))} aria-expanded={open}>Explore everything</button>
    {open && <div className={styles.backdrop} ref={focusRef} role="dialog" aria-modal="true" aria-label="Explore everything controls">
      <div className={styles.panel}>
        <div className={styles.heading}><h2>Explore everything</h2><button disabled={busy} onClick={() => dispatch(setDemoToolsOpen(false))}>Close</button></div>
        <p>Demo save. Travel changes your place; story moments change the story. Neither records learning.</p>
        <label>Travel to<select aria-label="Travel to" value={destination} onChange={(e) => setDestination(e.target.value)}>{destinations.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
          {ZONE_ORDER.slice(8).map((id) => <option key={id} disabled>{ZONES[id].name}, not built yet</option>)}
        </select></label><button disabled={busy} onClick={travel}>{busy ? 'Travelling...' : 'Travel'}</button>
        <label>Story moment<select aria-label="Story moment" value={moment} onChange={(e) => setMoment(e.target.value)}>{DEMO_MOMENTS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label>
        <button onClick={async () => { applyDemoMoment(store, moment); await persistor.flush(); setMessage('Story route prepared. Your place has not changed.'); }}>Prepare story moment</button>
        <p>These are the existing route presets. The expanded chapters are still being built.</p>
        <label>Learning support<select aria-label="Learning support" value={demo.profile} onChange={(e) => dispatch(setDemoProfile(e.target.value))}>
          <option value="beginner">Beginner</option><option value="letters">I know the letters</option><option value="reader">I can read Arabic</option>
        </select></label>
        {localQuests.length > 0 && <><label>Quest in this place<select aria-label="Quest in this place" value={questId || localQuests[0].id} onChange={(e) => setQuestId(e.target.value)}>{localQuests.map((q) => <option key={q.id} value={q.id}>{q.title}</option>)}</select></label>
          <button onClick={() => { completeQuestForDemo(store, localQuests.some((q) => q.id === questId) ? questId : localQuests[0].id); setMessage('Quest bypass recorded for the demo.'); }}>Complete this quest for the demo</button></>}
        <div className={styles.row}><button onClick={() => dispatch(setPaused(!paused))}>{paused ? 'Resume time' : 'Freeze time'}</button><span>{clock}</span><button onClick={() => dispatch(advanceTime(360))}>Advance six hours</button></div>
        <button onClick={() => { replenishDemo(store); setMessage('Demo coins and craft supplies replenished.'); }}>Replenish demo supplies</button>
        <button disabled={busy} onClick={async () => { setBusy(true); try { await resetDemoPlace(store, persistor, currentZone); } finally { setBusy(false); } }}>Reset this place</button>
        <p>A place reset reopens its quests and any later quests that depend on them. Other places' people, objects and practice visits stay saved.</p>
        <button onClick={() => { dispatch(setDemoToolsOpen(false)); dispatch(openRecipeBook()); }}>Open craft activities</button>
        <div className={styles.row}>{[['alphabet', 'Open alphabet'], ['grammar', 'Open grammar'], ['battle', 'Open word duel'], ['skill-tree', 'Preview skill trees']].map(([path, label]) => <button key={path} onClick={async () => { dispatch(setDemoToolsOpen(false)); await persistor.flush(); window.location.assign(modeURL('demo', path)); }}>{label}</button>)}</div>
        <div className={styles.row}>{['reading', 'writing', 'conversation', 'poetry', 'listening', 'idiom'].map((activity) => <button key={activity} onClick={async () => { dispatch(setDemoToolsOpen(false)); await persistor.flush(); window.location.assign(modeURL('demo', `demo-practice?activity=${activity}`)); }}>Open {activity} practice</button>)}</div>
        <button onClick={() => { dispatch(setDemoToolsOpen(false)); EventBus.emit(EVENTS.CALLIGRAPHY_LAUNCH_REQUESTED, { letterId: 'alif' }); }}>Open tracing practice</button>
        <button onClick={async () => { dispatch(setDemoToolsOpen(false)); await persistor.flush(); window.location.assign(modeURL('demo', 'mini-games/arcade')); }}>Open mini-games</button>
        <button onClick={async () => { dispatch(setDemoToolsOpen(false)); await persistor.flush(); window.location.assign(modeURL('demo', 'opening')); }}>Open the opening</button>
        <button onClick={async () => { await persistor.flush(); window.location.assign(modeURL('demo')); }}>Title and recovery</button>
        {message && <p role="status">{message}</p>}
      </div>
    </div>}
  </>;
}
