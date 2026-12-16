// Long circuit using the game’s own rules without a browser or a user save.
// Between sites this fixture supplies an arrival and advances the calendar.
// It does not exercise travel fares or boarding.
import { sites, initial, move } from '../../../src/revamp/expedition/routes.js';
import { survey, rangeMove } from '../../../src/revamp/expedition/ranges/log.js';
import { model, hint, playback } from '../../../src/revamp/expedition/ranges/works.js';
import { seal, report } from '../../../src/revamp/expedition/ranges/observations.js';
import { notice } from '../../../src/revamp/expedition/ranges/season.js';
let st = initial(),
  max = 0,
  seasonalJobs = 0;
for (const site of sites) {
  st = {
    ...st,
    site: site.id,
    backcountry: null,
    turn: st.turn + 1,
    supplies: 6,
    visited: { ...st.visited, [site.id]: true },
  };
  function action(act, item = {}) {
    st = rangeMove(st, { site: st.site, act, ...item });
  }
  function walk(cell, then) {
    action('walk', { cell, then });
  }
  action('enter');
  const { land, r } = survey(st);
  for (let k = 0; k < 2; k++) {
    const q = survey(st);
    walk(land.sensors[q.clue.L.answer], 'note');
  }
  const m = model(land, r.day);
  for (let k = 0; k < 50; k++) {
    const { r } = survey(st);
    if (r.work) {
      max = Math.max(max, r.orders.length);
      break;
    }
    walk(land.plate[hint(m, playback(m, r.orders).state)], 'press');
  }
  function layer() {
    const q = survey(st);
    walk(land.dig[q.clue.D.answer]);
    action('dig', { tool: q.clue.D.tool });
  }
  layer();
  layer();
  for (let k = 0; k < 2; k++) {
    const q = survey(st);
    walk(land.hollows[q.clue.U.answer], 'note');
  }
  walk(land.pins.V);
  for (let k = 0; k < 2; k++) action('stamp', { value: seal(land, survey(st).r).answer });
  action('care', { value: 1 + (site.v % 2) });
  st = move(st, { type: 'rest' });
  walk(land.pins.L);
  action('inspect');
  layer();
  walk(land.pins.O);
  action('file', { value: report(survey(st).r).answer });
  const q = survey(st);
  if (!q.r.cared) throw Error(site.id);
  const job = notice(land, q.r, q.weather);
  walk(job.cells[job.side]);
  action('tend', { value: job.answer });
  action('tend', { value: notice(land, survey(st).r, q.weather).answer });
  if (survey(st).r.stamp !== job.marker) throw Error(site.id + ' season');
  seasonalJobs++;
}
console.log({
  walks: Object.keys(st.ranges).length,
  allFiled: Object.values(st.ranges).every((r) => r.cared),
  recordBytes: JSON.stringify(st.ranges).length,
  longestSolution: max,
  seasonalJobs,
});
