import { whenOpened } from '../WhenOpened.jsx';
const Town = whenOpened('Town square', () => import('../../town/Town.jsx'));
export default {
  id: 'town',
  order: 26,
  label: 'Town square',
  unlocked: (o) => !!o.facts?.errand,
  Panel: Town,
};
