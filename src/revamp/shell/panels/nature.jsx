import Reserve from '../../nature/Reserve.jsx';
import '../../nature/reserve.css';

export default {
  id: 'nature',
  label: 'Field guide',
  order: 24,
  unlocked: (o) => !!o.facts?.errand,
  Panel: Reserve,
};
