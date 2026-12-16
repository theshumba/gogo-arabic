import { getTrailBonuses, trainee } from './companion.js';
import { animalId, keep, trailGoal, zone } from './wildlife.js';
import { conditions } from './field.js';

export const photoLimit = 36;
// Save the scene, pose, hour and frame rather than megabytes of image data.
// Snapshots keep the original scenery if the player comes back and plants a garden.
export function snapshot(s, row, dir = 0) {
  const z = zone(s);
  const pet = getTrailBonuses(s);
  const guest = ['watch', 'complete'].includes(z.step) ? animalId(s) : null;
  const mount = !!(pet.mount && s.reserve.ride);
  return {
    site: s.site,
    row,
    dir,
    position: z.position,
    follow: z.follow,
    slot: z.slot,
    weather: conditions(s).weather,
    phase: Math.floor(s.turn / 3) % 3,
    plots: z.plots,
    clean: z.pressure < 6,
    guest,
    friend: guest === pet.id && !mount ? null : pet.id,
    coat: trainee(s, pet.id)?.coat,
    mount,
    cover: s.tended[s.site],
    signed: !!z.signed,
    goal: z.lap ? null : trailGoal(s),
  };
}
export function photograph(s, view, frame) {
  const film = s.reserve.film + 1;
  const photo = { ...view, frame, serial: film, goal: null, turned: s.turn };
  const list = s.reserve.photos;
  const oldest = [...list].reverse().find((p) => !p.pinned);
  if (list.length >= photoLimit && !oldest) return s;
  const keepers = list.length >= photoLimit ? list.filter((p) => p !== oldest) : list;
  return keep(s, { photos: [photo, ...keepers], film });
}
export function pin(s, serial) {
  return keep(s, {
    photos: s.reserve.photos.map((p) => (p.serial === serial ? { ...p, pinned: !p.pinned } : p)),
  });
}
