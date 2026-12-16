import { whenOpened } from '../WhenOpened.jsx';
const Evenings = whenOpened('Evening stories', () => import('../../evenings/Evenings.jsx'));
export default {
  id: 'evenings',
  label: 'Evening stories',
  order: 12.5,
  unlocked: (o) => !!o?.facts?.errand,
  Panel: Evenings,
};
