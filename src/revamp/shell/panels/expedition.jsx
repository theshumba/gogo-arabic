import Expedition from '../../expedition/Expedition.jsx';
export default {
  id: 'expedition',
  order: 18,
  label: 'Expeditions',
  unlocked: (o) => !!o.facts?.errand,
  Panel: Expedition,
};
