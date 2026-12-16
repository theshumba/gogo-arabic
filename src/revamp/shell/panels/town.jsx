import Town from '../../town/Town.jsx';
export default {
  id: 'town',
  order: 26,
  label: 'Town square',
  unlocked: (o) => !!o.facts?.errand,
  Panel: Town,
};
