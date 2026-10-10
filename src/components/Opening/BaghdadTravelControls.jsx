import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { baghdadAvailable } from '../../data/oasis/baghdad.js';
import { BAGHDAD_ARRIVAL } from '../../data/oasis/baghdadPlaces.js';
import { BAGHDAD_DEMO_MOMENTS, baghdadDemoPose } from '../../data/oasis/baghdadDemo.js';
import { resetDemoBaghdad, setDemoBaghdadMoment } from '../../data/oasis/baghdadActions.js';
// Proposed public controls. They do not issue pages, ending records, words or trials.
export function BaghdadVisitButton({ onTravel }) {
  const journey = useSelector(s => s.oasisJourney), available = baghdadAvailable({ oasisJourney: journey }, IS_DEMO);
  return <button data-baghdad-visit disabled={!available} title={available ? undefined : 'Complete all eight manuscript pages and the ending first.'} onClick={() => { onTravel?.(); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', ...BAGHDAD_ARRIVAL }); }}>Visit Baghdad</button>;
}
export function BaghdadDemoControls({ onTravel }) {
  const dispatch = useDispatch(), [id, setId] = useState('idle'), [variant, setVariant] = useState('page-number');
  if (!IS_DEMO) return null;
  const enter = reset => { if (reset) dispatch(resetDemoBaghdad()); else if (!dispatch(setDemoBaghdadMoment({ id, variant }))) return; onTravel?.(); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', ...(reset ? BAGHDAD_ARRIVAL : baghdadDemoPose(id)) }); };
  return <><label>Baghdad moment <select aria-label="Baghdad moment" value={id} onChange={e => setId(e.target.value)}>{BAGHDAD_DEMO_MOMENTS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select></label><label>Baghdad changed detail <select aria-label="Baghdad changed detail" value={variant} onChange={e => setVariant(e.target.value)}><option value="page-number">A page number</option><option value="reader-name">The reader’s name</option></select></label><button onClick={() => enter(false)}>Enter Baghdad moment</button><button onClick={() => enter(true)}>Reset Baghdad</button></>;
}
