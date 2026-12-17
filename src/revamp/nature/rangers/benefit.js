import { maps } from '../grounds.js';
// A record is local to this shore and requires a sighting in Tracks & Wings.
// These helpers never open a browser store and never consume time off screen.
export function teams(s) {
  const people = [0, 0];
  for (const id of maps[s.site].guests) {
    const duty = s.reserve.crossings?.[id];
    if (duty?.step === 5 && [0, 1].includes(duty.shift) && s.reserve.book?.[id]?.visits > 0)
      people[duty.shift]++;
  }
  return people;
}
export function onDuty(s, localOutings) {
  const [guides, gardeners] = teams(s);
  const due = (n) => n > 0 && localOutings > 0 && localOutings % (n === 1 ? 4 : 2) === 0;
  return { quiet: due(guides), water: due(gardeners) };
}
