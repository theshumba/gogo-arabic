import Panel from '../../beacons/Trials.jsx';
export default {
  id: 'beacons',
  label: 'Beacon trials',
  order: 28,
  unlocked: (o) => !!o.facts?.errand,
  Panel,
};
