import { whenOpened } from '../WhenOpened.jsx';
const Shelf = whenOpened('The long shelf', () => import('../../bookshelf/Bookshelf.jsx'));
export default {
  id: 'bookshelf',
  label: 'The long shelf',
  order: 12.7,
  unlocked: (o) => !!o?.facts?.errand,
  Panel: Shelf,
};
