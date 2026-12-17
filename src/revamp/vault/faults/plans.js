// From the west side to the east side of the machine. Each fitting
// corresponds to a real input or an output described on its work slip.
const sets = [
  [
    'wheat mill sack',
    'water water dye',
    'mill hot water',
    'dial rack wheel',
    'rack rack cart',
    'wheel dye water',
    'cart rack dial',
    'rack water wheel',
    'dial water pump',
    'rack pump water',
    'cart flame rack',
    'dial glass rack',
    'wheel wheel pump',
    'wheel pump dial',
    'water pump rack',
    'dial glass cart',
  ],
  [
    'shutter cart shutter',
    'canvas dye cart',
    'hot shutter shutter',
    'wheel shutter rack',
    'shutter shutter skiff',
    'canvas shutter rack',
    'skiff water shutter',
    'shutter rack dial',
    'shutter wheel rack',
    'water water dye',
    'flame shutter rack',
    'shutter shade rack',
    'rack rack cart',
    'shade shutter shutter',
    'shutter shutter water',
    'shutter skiff shutter',
  ],
  [
    'mill mill sack',
    'wheel wheel rack',
    'hot soap rack',
    'pump wheel rack',
    'wheel wheel cart',
    'redcart bluecart water',
    'cart rack dial',
    'mint mint rack',
    'wheel wheel dial',
    'shade shade water',
    'wheel lens dial',
    'wheel wheel cart',
    'water water rack',
    'wheel dye wheel',
    'shade canvas wheel',
    'cart wheel wheel',
  ],
];
export function fittings(id) {
  const key = sets[id % 10]?.[Math.floor(id / 10)];
  if (!key) throw Error('No drawing for machine ' + id);
  return key.split(' ');
}
