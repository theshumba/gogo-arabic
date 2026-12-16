import { whenOpened } from '../WhenOpened.jsx';
const Panel = whenOpened('The long table', () => import('../../study/Desk.jsx'));
export default { id: 'study', label: 'The long table', order: 4, unlocked: (o) => !!o, Panel };
