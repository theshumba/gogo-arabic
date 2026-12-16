import Panel from '../../vault/Cistern.jsx';
export default {
  id: 'cisterns',
  order: 23,
  label: 'Cisterns',
  unlocked: (o) => !!o.facts?.errand,
  Panel,
};
