import { whenOpened } from '../WhenOpened.jsx';
import { canEnter } from '../../mumsRoad/road.js';
const Panel = whenOpened('Mum’s road', () => import('../../mumsRoad/MumsRoad.jsx'));
export default { id: 'mumsRoad', order: 36, label: 'Mum’s road', unlocked: canEnter, Panel };
