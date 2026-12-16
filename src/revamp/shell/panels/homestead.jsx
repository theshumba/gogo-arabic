import { whenOpened } from '../WhenOpened.jsx';
const Garden = whenOpened('Homestead', () => import('../../life/Garden.jsx'));
export default {
  id: 'homestead',
  label: 'Homestead',
  order: 2,
  unlocked: (o) => Boolean(o.facts?.errand),
  Panel: Garden,
};
