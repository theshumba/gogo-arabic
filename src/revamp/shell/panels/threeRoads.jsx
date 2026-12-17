import { whenOpened } from '../WhenOpened.jsx';
import { ready } from '../../threeRoads/archive.js';
const Panel = whenOpened('Three roads', () => import('../../threeRoads/ThreeRoads.jsx'));
export default { id: 'threeRoads', order: 37, label: 'Three roads', unlocked: ready, Panel };
