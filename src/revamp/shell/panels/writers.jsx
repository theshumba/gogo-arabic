import { whenOpened } from '../WhenOpened.jsx';
const Writers = whenOpened('Writing room', () => import('../../writers/Writers.jsx'));
export default {
  id: 'writers',
  order: 35,
  label: 'Writing room',
  unlocked: (o) => !!o?.facts?.errand,
  Panel: Writers,
};
