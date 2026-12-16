import Careers from '../../careers/Careers.jsx';
export default {
  id: 'careers',
  order: 27,
  label: 'Careers',
  unlocked: (o) => !!o.facts?.errand,
  Panel: Careers,
};
