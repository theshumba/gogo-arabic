import { SPECIES } from '../catalogue.js';
import { gear, surveyZone } from '../beds.js';
// Three subjects from a bank train a precise return survey at that bank.
// A single fish projected in three different rooms still counts just once.
export function lensCount(s, id) {
  const album = s.reserve?.circuit?.glass?.shots;
  if (!album) return 0;
  const region = gear(id).site,
    bed = surveyZone(id);
  return Object.keys(album)
    .map(Number)
    .filter(
      (i) =>
        Number.isInteger(i) &&
        i >= 0 &&
        i < SPECIES.length &&
        gear(i).site === region &&
        surveyZone(i) === bed &&
        [0, 1, 2].some((k) => album[i]?.[k]?.[0] > 0)
    ).length;
}
