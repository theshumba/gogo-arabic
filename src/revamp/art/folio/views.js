import { studio } from './paper.js';
import { chisels } from './tools.js';
import { oasis, library, market, farm } from './streets.js';
import { camp, mountain } from './heights.js';
import { coast, palace } from './tide.js';
const print = { oasis, library, market, farm, camp, mountain, coast, palace };
export function drawFolio(plot, id, take) {
  const scene = id === 'farmland' ? 'farm' : id;
  print[scene](chisels(studio(plot, scene, take)));
}
