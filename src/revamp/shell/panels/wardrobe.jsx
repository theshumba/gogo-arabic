import { whenOpened } from '../WhenOpened.jsx';
const Character = whenOpened('Wardrobe', () => import('../../character/Character.jsx'));
export default {
  id: 'wardrobe',
  label: 'Wardrobe',
  order: 7,
  unlocked: (opening) => Boolean(opening),
  Panel: Character,
};
