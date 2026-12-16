import { whenOpened } from '../WhenOpened.jsx';
const Careers = whenOpened('Careers', () => import('../../careers/Careers.jsx'));
export default {
  id: 'careers',
  order: 27,
  label: 'Careers',
  unlocked: (o) => !!o.facts?.errand,
  Panel: Careers,
};
