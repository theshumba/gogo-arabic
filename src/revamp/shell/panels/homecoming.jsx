import { Homecoming } from '../../returning/Homecoming.jsx';
export default {
  id: 'homecoming',
  label: 'The way home',
  order: 32,
  unlocked: (o) => !!o?.facts?.errand,
  Panel: Homecoming,
};
