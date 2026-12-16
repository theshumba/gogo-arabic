import { whenOpened } from '../WhenOpened.jsx';
const Panel = whenOpened('The inquiry desk', () => import('../../inquiry/Desk.jsx'));
export default {
  id: 'inquiry',
  label: 'The inquiry desk',
  order: 12.9,
  unlocked: (o) =>
    !!(
      o?.facts?.errand ||
      o?.facts?.palaceArrivalPassed ||
      o?.facts?.royalMasterPassed ||
      o?.facts?.metTasnim ||
      o?.facts?.scriptPassed ||
      o?.facts?.libraryMasterPassed ||
      o?.facts?.boundManuscript
    ),
  Panel,
};
