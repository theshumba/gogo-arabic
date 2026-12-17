import { whenOpened } from '../WhenOpened.jsx';
const Panel = whenOpened('Letters by hand', () => import('../../hands/Hands.jsx'));
export default { id: 'hands', label: 'Letters by hand', order: 5, unlocked: (o) => !!o, Panel };
