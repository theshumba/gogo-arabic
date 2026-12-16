import { whenOpened } from '../WhenOpened.jsx';
const Panel = whenOpened('Cisterns', () => import('../../vault/Cistern.jsx'));
export default {
  id: 'cisterns',
  order: 23,
  label: 'Cisterns',
  unlocked: (o) => !!o.facts?.errand,
  Panel,
};
