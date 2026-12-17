export const rooms = [
  'The slipper alcove',
  'Mother’s loom',
  'The date shelves',
  'The timber loft',
  'The roof garden',
  'The potter’s table',
  'The lantern room',
];
export const roomAt = (n) => (n === 22 ? 1 : n === 23 ? 6 : n === 24 ? 0 : Math.floor((n - 1) / 3));
