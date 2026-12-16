import { whenOpened } from '../WhenOpened.jsx';
import '../../nature/reserve.css';

const Reserve = whenOpened('Field guide', () => import('../../nature/Reserve.jsx'));
export default {
  id: 'nature',
  label: 'Field guide',
  order: 24,
  unlocked: (o) => !!o.facts?.errand,
  Panel: Reserve,
};
