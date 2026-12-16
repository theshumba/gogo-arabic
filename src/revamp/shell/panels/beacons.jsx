import { whenOpened } from '../WhenOpened.jsx';
const Panel = whenOpened('Beacon trials', () => import('../../beacons/Trials.jsx'));
export default {
  id: 'beacons',
  label: 'Beacon trials',
  order: 28,
  unlocked: (o) => !!o.facts?.errand,
  Panel,
};
