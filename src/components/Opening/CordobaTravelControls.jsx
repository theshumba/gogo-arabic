import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { cordobaAvailable } from '../../data/oasis/cordoba.js';
import { CORDOBA_ARRIVAL } from '../../data/oasis/cordobaPlaces.js';
import { CORDOBA_DEMO_MOMENTS, cordobaDemoPose } from '../../data/oasis/cordobaDemo.js';
import { resetDemoCordoba, setDemoCordobaMoment } from '../../data/oasis/cordobaActions.js';
// Proposed public controls. They do not issue pages, ending records, words or trials.
export function CordobaVisitButton({ onTravel }) {
  const journey = useSelector(s => s.oasisJourney), available = cordobaAvailable({ oasisJourney: journey }, IS_DEMO);
  return <button data-cordoba-visit disabled={!available} title={available ? undefined : 'Complete all eight manuscript pages and the ending first.'} onClick={() => { onTravel?.(); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', ...CORDOBA_ARRIVAL }); }}>Visit Córdoba</button>;
}
export function CordobaDemoControls({ onTravel }) {
  const dispatch = useDispatch(), [id, setId] = useState('idle'), [variant, setVariant] = useState('changed-place');
  if (!IS_DEMO) return null;
  const enter = reset => { if (reset) dispatch(resetDemoCordoba()); else if (!dispatch(setDemoCordobaMoment({ id, variant }))) return; onTravel?.(); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'travel', ...(reset ? CORDOBA_ARRIVAL : cordobaDemoPose(id)) }); };
  return <><label>Córdoba moment <select aria-label="Córdoba moment" value={id} onChange={e => setId(e.target.value)}>{CORDOBA_DEMO_MOMENTS.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}</select></label><label>Córdoba changed detail <select aria-label="Córdoba changed detail" value={variant} onChange={e => setVariant(e.target.value)}><option value="changed-place">The drying place</option><option value="changed-time">The appointment time</option></select></label><button onClick={() => enter(false)}>Enter Córdoba moment</button><button onClick={() => enter(true)}>Reset Córdoba</button></>;
}
