// Physical left and right plots sit north of the coloured marks. Seasonal
// notices are independent of the final report. Each season can be filed once.
import { chance, shift } from './land.js';

export const plots = (land) => [-5, 5].map((dx) => shift(land.pins.L, dx, -3));
const season = ['Spring', 'Summer', 'Autumn', 'Winter'];
const jobs = [
  ['أَزْرَعُ الْبُذُورَ', 'sow seeds', 'Sow'],
  ['أَسْقِي النَّبَاتَاتِ', 'water the plants', 'Water'],
  ['أَجْمَعُ الْأَوْرَاقَ', 'gather leaves', 'Gather'],
  ['أُغَطِّي التُّرْبَةَ', 'cover the soil', 'Cover'],
  ['أَقِيسُ الرُّطُوبَةَ', 'measure humidity', 'Measure'],
  ['أَعُدُّ الْأَزْهَارَ', 'count flowers', 'Count'],
  ['أُصْلِحُ السِّيَاجَ', 'mend the fence', 'Mend'],
  ['أَنْسَخُ الْعَلَامَةَ', 'copy the mark', 'Copy'],
];
const rain = ['Rain', 'Fog', 'Electrical storm'];
const hot = ['Heat wave', 'Dust storm', 'Ash fall'];
export function notice(land, r, weather) {
  const seasonId = season.indexOf(weather.season);
  const marker = 1 << seasonId;
  const side = chance(land.site.seed, 351 + seasonId, 2);
  const dayJob = rain.includes(weather.weather) ? 4 : hot.includes(weather.weather) ? 3 : seasonId;
  const pair = [dayJob, 4 + ((land.profile.id + land.site.v + seasonId) % 4)];
  if (pair[0] === pair[1]) pair[1] = 6;
  if (r.choice === 1) pair.reverse();
  const token = pair.join('');
  const correct = r.started === token && r.worked === marker ? 1 : 0;
  const ar =
    (side ? 'فِي الْحَوْضِ الشَّرْقِيِّ' : 'فِي الْحَوْضِ الْغَرْبِيِّ') +
    '، ' +
    jobs[pair[0]][0] +
    ' ثُمَّ ' +
    jobs[pair[1]][0] +
    '.';
  return {
    marker,
    side,
    token,
    done: !!(r.stamp & marker),
    ready: !!correct,
    cells: plots(land),
    labels: jobs.map((j) => j[2]),
    answer: pair[correct],
    ar,
    en:
      'In the ' +
      (side ? 'eastern' : 'western') +
      ' bed I ' +
      jobs[pair[0]][1] +
      ' then ' +
      jobs[pair[1]][1] +
      '.',
  };
}
