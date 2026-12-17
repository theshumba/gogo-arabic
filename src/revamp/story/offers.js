import { glassAt } from '../vault/glasshouse/doors.js';
import { caseAt } from '../reading/kept.js';
import { stopAt, tripAvailable } from './activities.js';

// A case can be offered on the same object as a later road. Keep the
// original case on E and test each destination against this save first.
export function choicesAt(place, object, opening, panelFor, storage) {
  if (!opening || opening.trial?.status === 'active') return [];
  const choices = [];
  for (const trip of [
    caseAt(place, object, opening, storage),
    stopAt(place, object),
    glassAt(place, object, storage),
  ]) {
    if (!trip || !tripAvailable(trip.id, opening, panelFor)) continue;
    if (!choices.some((other) => other.id === trip.id && other.entry === trip.entry))
      choices.push(trip);
  }
  return choices.slice(0, 2);
}
