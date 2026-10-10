import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { timbuktuSafePose } from '../../data/oasis/timbuktuReadiness.js';
import { timbuktuAvailable } from '../../data/oasis/timbuktu.js';
import { TIMBUKTU_ARRIVAL } from '../../data/oasis/timbuktuPlaces.js';
import { TIMBUKTU_DEMO_MOMENTS, timbuktuDemoPose } from '../../data/oasis/timbuktuDemo.js';
import { resetDemoTimbuktu, setDemoTimbuktuMoment } from '../../data/oasis/timbuktuActions.js';
// Proposed public controls. They do not issue pages, ending records, words or trials.
export function TimbuktuVisitButton({ onTravel, readPhysical }) {
  const journey = useSelector(s => s.oasisJourney), available = timbuktuAvailable({ oasisJourney: journey }, IS_DEMO);
  return <button data-timbuktu-visit disabled={!available || !readPhysical} title={available ? undefined : 'Complete all eight manuscript pages and the ending first.'} onClick={() => { const physical=readPhysical?.();if(physical?.halted||physical?.playerMoving||!timbuktuSafePose(TIMBUKTU_ARRIVAL.map,TIMBUKTU_ARRIVAL.position,physical))return;onTravel?.(); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', ...TIMBUKTU_ARRIVAL }); }}>Visit Timbuktu</button>;
}
export function TimbuktuDemoControls({ onTravel, readPhysical }) {
  const dispatch = useDispatch(), [id, setId] = useState('idle'), [variant, setVariant] = useState('changed-witness');
  if (!IS_DEMO) return null;
  const enter = reset => { const target=reset?TIMBUKTU_ARRIVAL:timbuktuDemoPose(id),physical=readPhysical?.();if(physical?.halted||physical?.playerMoving||!timbuktuSafePose(target.map,target.position,physical))return;if (reset) dispatch(resetDemoTimbuktu()); else if (!dispatch(setDemoTimbuktuMoment({ id, variant }))) return; onTravel?.(); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', ...(reset ? TIMBUKTU_ARRIVAL : timbuktuDemoPose(id)) }); };
  return <><label>Timbuktu moment <select aria-label="Timbuktu moment" value={id} onChange={e => setId(e.target.value)}>{TIMBUKTU_DEMO_MOMENTS.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}</select></label><label>Timbuktu changed account <select aria-label="Timbuktu changed account" value={variant} onChange={e => setVariant(e.target.value)}><option value="changed-witness">Who heard the narration</option><option value="changed-place">Where it was heard</option></select></label><button onClick={() => enter(false)}>Enter Timbuktu moment</button><button onClick={() => enter(true)}>Reset Timbuktu</button></>;
}
