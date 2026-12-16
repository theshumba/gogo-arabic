import { whenOpened } from '../WhenOpened.jsx';
const Circle = whenOpened('Conversations', () => import('../../conversations/Circle.jsx'));
export default {
  id: 'conversations',
  label: 'Conversations',
  order: 12.6,
  unlocked: (o) => !!o?.facts?.errand,
  Panel: Circle,
};
