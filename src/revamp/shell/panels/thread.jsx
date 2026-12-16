import KnotBook from '../../thread/KnotBook.jsx';
export default {
  id: 'thread',
  label: 'Promises',
  order: 5,
  unlocked: (o) => !!o?.facts?.errand,
  Panel: KnotBook,
};
