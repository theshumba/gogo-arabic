import { whenOpened } from '../WhenOpened.jsx';
const Room = whenOpened('The reading room', () => import('../../reading/Room.jsx'));
export default {
  id: 'reading',
  label: 'The reading room',
  order: 12,
  unlocked: (o) => !!o?.facts?.errand,
  Panel: Room,
};
