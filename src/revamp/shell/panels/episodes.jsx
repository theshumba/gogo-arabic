import { whenOpened } from '../WhenOpened.jsx';
import { ready } from '../../episodes/archive.js';
const Panel = whenOpened('District stories', () => import('../../episodes/Episodes.jsx'));
export default { id: 'episodes', order: 12.4, label: 'District stories', unlocked: ready, Panel };
