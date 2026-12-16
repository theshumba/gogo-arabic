import Character from '../../character/Character.jsx';
export default {
  id: 'wardrobe',
  label: 'Wardrobe',
  order: 7,
  unlocked: (opening) => Boolean(opening),
  Panel: Character,
};
