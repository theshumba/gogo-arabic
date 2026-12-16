// One circuit per seven in-game days. These cards follow the 28 named
// occasions of Town's fair programme. Never expire unfinished visits and
// never move the household clock, inventory, relationships or currency.
const cards = [
  [
    0,
    1,
    'The seat stands over the old rain tank. Fill it before people arrive.',
    'The cool stone bench is open for the afternoon.',
  ],
  [
    8,
    3,
    'The arch has a new run of watering cups. Start the trickle at the top.',
    'A single drop now reaches every climbing stem.',
  ],
  [
    2,
    7,
    'Two pans in the honey stall share a hand wash. Set the turning stop.',
    'A clean cloth hangs by the little tap.',
  ],
  [
    11,
    38,
    'Send water through the orchard fence without soaking the ribbons.',
    'The last of the ribbons stays dry.',
  ],
  [
    18,
    64,
    'A tray above the seedling beds needs a steady morning feed.',
    'The nursery roof catches enough for tomorrow.',
  ],
  [
    57,
    15,
    'The carpenter needs a lift to carry a second bench across the canal.',
    'Two benches now face the same patch of shade.',
  ],
  [
    45,
    126,
    'Match the signals to move a case of books to the reading pavilion.',
    'The first reader chooses a book by the running water.',
  ],

  [
    8,
    0,
    'Set the wash bowls before the tea seller brings out the cups.',
    'A second tray of cups is ready.',
  ],
  [
    5,
    2,
    'A lever in the citrus press cannot return under its own weight.',
    'The lemons are pressed before the midday queue.',
  ],
  [
    7,
    17,
    'Set the stops for a pair of buckets on the same rope.',
    'The rope brings a full bucket to either side.',
  ],
  [
    33,
    50,
    'Ease the load on a long awning that shades the carriers.',
    'The last carrier finds a place in the shade.',
  ],
  [
    44,
    66,
    'Keep the post boat on schedule. The next landing has a different signal.',
    'A green signal sends the last bundle on its way.',
  ],
  [
    78,
    48,
    'The two fig terraces draw from one channel. Restore the upper branch.',
    'A thin stream follows the curve of each terrace.',
  ],
  [
    98,
    137,
    'The juice stall has a queue on both banks. Connect the last two presses.',
    'Two rows of visitors can fill their cups together.',
  ],

  [
    7,
    0,
    'Set the scale before the dates arrive at the loading gate.',
    'The first small crate is on its way.',
  ],
  [
    4,
    25,
    'Put the bakery clock back in time with the flour lift.',
    'The gate opens just as the loaves come out.',
  ],
  [
    9,
    28,
    'Connect the jar wash to the olive yard by the shorter route.',
    'The last jar drains beside the others.',
  ],
  [
    23,
    31,
    'Open a cooling vent for the room where the clay dries.',
    'The clay pots are ready for the afternoon shelf.',
  ],
  [
    46,
    52,
    'The last salt cart needs a clear lane across the landing.',
    'A clean track runs between the baskets.',
  ],
  [
    77,
    107,
    'Move the high stack of trays using the small hook on the west crane.',
    'The top tray is down beside the garden.',
  ],
  [
    152,
    119,
    'Two rows of reeds are waiting. Reconnect the looms before the last cart leaves.',
    'The first mat is rolled and tied for the fair.',
  ],

  [
    5,
    16,
    'Move the binding board into the warm section of the workshop.',
    'A cloth cover closes around the new pages.',
  ],
  [
    3,
    12,
    'Turn the roof vents so the silk stays clear of the work tables.',
    'A long ribbon hangs across the open court.',
  ],
  [
    1,
    18,
    'Prepare two rinse basins in the indigo room.',
    'The dyer can lift the first strip of cloth.',
  ],
  [
    106,
    96,
    'Bring the lanterns on one section at a time as the street fills.',
    'The amber row is visible from the other bank.',
  ],
  [
    67,
    114,
    'The narrow ferry needs a second seat before the evening run.',
    'The potter carries the last jar on the ferry.',
  ],
  [
    79,
    125,
    'Line up the border of tiles for the covered walk.',
    'A complete pattern frames the outer door.',
  ],
  [
    147,
    159,
    'Take the travelling chest through the final crossing and close the supply line.',
    'The chest rolls onto the far side with every fair cloth inside.',
  ],
];
export const supplies = [
  ['Gear set', 'Start each trade with 10 more charge.'],
  ['Flood rail', 'Gain one safety point.'],
  ['Signal flag', 'See each surge one beat earlier.'],
  ['Spare clock', 'Add 12 beats to each live deadline.'],
];
export const crests = [
  ['Spring brass', 'Start every trade with five more charge.'],
  ['Summer pennant', 'Read the water one beat earlier.'],
  ['Autumn clock', 'Allow six more beats per live phase.'],
  ['Winter rail', 'Gain one safety point.'],
];
const combos = [
  [0, 1],
  [1, 2],
  [0, 3],
  [2, 3],
  [0, 2],
  [1, 3],
];
const empty = () => Array(7).fill(null);
export const daysOf = (d, week) => d.weeks?.[week] ?? empty();
export const stagesFor = (c) => (c.fair ? 1 + Math.floor(c.fair.day / 3) : 3);
export const fairStory = (week, day) => cards[(week % 4) * 7 + day];
export const token = (week, day, side) => (day === 6 ? null : combos[(day + (week % 4)) % 6][side]);
const nat = (v) => Number.isSafeInteger(v) && v >= 0;
function permit(order) {
  return (
    !!order &&
    nat(order.week) &&
    order.week < 1e10 &&
    nat(order.day) &&
    order.day < 7 &&
    [0, 1].includes(order.side) &&
    typeof order.friend === 'boolean' &&
    typeof order.host === 'boolean'
  );
}
export function readWeeks(raw) {
  const weeks = {};
  for (const [key, checks] of Object.entries(raw ?? {})) {
    if (
      !nat(+key) ||
      String(+key) !== key ||
      +key >= 1e10 ||
      !Array.isArray(checks) ||
      checks.length !== 7
    )
      continue;
    const list = checks.map((v) =>
      [0, 1].includes(v?.side) && nat(v.beats) ? { side: v.side, beats: v.beats } : null
    );
    if (!list.slice(0, 6).every(Boolean)) list[6] = null;
    weeks[key] = list;
  }
  return weeks;
}
export function fairOrder(order, base) {
  const { week, day, side } = order;
  const course = (week * 17 + day * 13 + side * 29) % 120;
  const variant = (week + day * 3 + side * 5) % 8;
  const machine = fairStory(week, day)[side];
  return {
    ...base,
    event: null,
    cupRun: null,
    fair: order,
    machine,
    course,
    variant,
    size: [10, 20, 40][Math.floor(day / 3)],
  };
}
export function allowedDay(d, week, day) {
  const list = daysOf(d, week);
  return !list[day] && (day !== 6 || list.slice(0, 6).every(Boolean));
}
export function fairValid(d, c) {
  if (!c.fair) return true;
  if (c.event || c.cupRun || !permit(c.fair)) return false;
  const { week, day } = c.fair,
    model = fairOrder(c.fair, c);
  return (
    (!d || allowedDay(d, week, day)) &&
    ['machine', 'course', 'size', 'variant'].every((k) => model[k] === c[k])
  );
}
export function finishDay(d, r) {
  const q = r.config.fair;
  if (!q || !fairValid(d, r.config)) return d;
  const days = [...daysOf(d, q.week)];
  days[q.day] = { side: q.side, beats: r.beats };
  return { ...d, weeks: { ...d.weeks, [q.week]: days } };
}
export function honours(d) {
  const got = Array(4).fill(false);
  for (const [week, days] of Object.entries(d.weeks ?? {})) {
    if (days[6]) got[Number(week) % 4] = true;
  }
  return got;
}
export function fairSupport(d, c) {
  const flags = honours(d);
  const bonus = {
    charge: 5 * Number(flags[0]),
    lantern: Number(flags[1]),
    clock: 6 * Number(flags[2]),
    rail: Number(flags[3]),
  };
  if (!c.fair) return bonus;
  if (c.fair.friend) bonus.rail++;
  if (c.fair.host) bonus.charge += 15;
  const { week } = c.fair;
  daysOf(d, week).forEach((v, day) => {
    if (!v || day === 6) return;
    switch (token(week, day, v.side)) {
      case 0:
        bonus.charge += 10;
        break;
      case 1:
        bonus.rail++;
        break;
      case 2:
        bonus.lantern++;
        break;
      case 3:
        bonus.clock += 12;
        break;
    }
  });
  return bonus;
}
