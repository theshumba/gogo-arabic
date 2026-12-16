import { firstPlaces } from '../firstLight.js';
import { district } from './districts.js';
import { street } from './streets.js';
import { worldOf } from '../../atlas.js';
import { workbench } from './pixel.js';
import { room } from './rooms.js';

// One set of immutable sheets per exported map. Fresh placements on every
// visit keep the Phaser image references out of the JSON and out of the cache.
const painted = new WeakMap();
export function craft(place) {
  const world = worldOf(place.id);
  if (!world || firstPlaces.includes(place.id)) return place;
  let layers = painted.get(place);
  if (!layers) {
    const w = workbench(place, world.id);
    if (place.outdoor) {
      street(w);
      district(w);
    } else room(w);
    layers = w.extras;
    painted.set(place, layers);
  }
  return { ...place, objects: place.objects.concat(layers).map((item) => ({ ...item })) };
}
