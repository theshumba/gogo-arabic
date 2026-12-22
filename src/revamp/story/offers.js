import { packetAt } from '../bookshelf/packet.js';
import { fieldStops } from '../inquiry/table.js';
import { stations } from '../inquiry/fields/stations.js';
import { knownPlace } from '../inquiry/entrance.js';
import { glassAt } from '../vault/glasshouse/doors.js';
import { caseAt } from '../reading/kept.js';
import { stopAt, tripAvailable } from './activities.js';

// Both the invitation and the last note belong to the same object.
const questions = new Map(
  fieldStops.filter(([id]) => stations[id]).map(([id, place, name]) => [place + '|' + name, id])
);
function questionAt(place, name, opening) {
  const entry = questions.get(place + '|' + name);
  const stop = stations[entry];
  if (stop && knownPlace(stop.world, opening, place))
    return { id: 'inquiry', entry, label: stop.invite };
}

// A case can be offered on the same object as a later road. Keep the
// original case on E and test each destination against this save first.
export function choicesAt(place, object, opening, panelFor, storage) {
  if (!opening || opening.trial?.status === 'active') return [];
  const choices = [];
  for (const trip of [
    caseAt(place, object, opening, storage),
    stopAt(place, object),
    glassAt(place, object, storage),
    questionAt(place, object, opening),
    packetAt(place, object, opening, storage),
  ]) {
    if (!trip || !tripAvailable(trip.id, opening, panelFor)) continue;
    if (!choices.some((other) => other.id === trip.id && other.entry === trip.entry))
      choices.push(trip);
  }
  return choices.slice(0, 2);
}
