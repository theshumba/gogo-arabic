// Nothing is wagered. Each order has a fixed physical answer. Only
// comparisons on the scale can turn a guess into a demonstration.
export const orders = [
  {
    title: 'A date for the road',
    count: 3,
    odd: 2,
    change: 1,
    ar: 'فِي كِيسٍ وَاحِدٍ تَمْرَةٌ زَائِدَةٌ. أَيُّهَا أَثْقَلُ؟',
    en: 'One bag has an extra date. Which is heavier?',
    after: 'The girl takes out the extra date and walks over to the sweeper. He has a spoon ready.',
  },
  {
    title: 'A hole in the corner',
    count: 3,
    odd: 0,
    change: -1,
    ar: 'تَسَاقَطَ بَعْضُ الْعَدَسِ مِنْ كِيسٍ وَاحِدٍ. أَيُّهَا أَخَفُّ؟',
    en: 'Some lentils fell out of one bag. Which is lighter?',
    after: 'The grocer holds up his needle. This time he has brought the right thread.',
  },
  {
    title: 'A little more wheat',
    count: 5,
    odd: 3,
    change: 1,
    ar: 'زَادَتِ الْخَبَّازَةُ حَفْنَةً مِنَ الْقَمْحِ فِي أَحَدِ الْأَكْيَاسِ الْخَمْسَةِ. أَيْنَ هِيَ؟',
    en: 'The baker put an extra handful of wheat in one of the five bags. Where is it?',
    after: 'A small loaf for the school fits on the edge of the tray.',
  },
  {
    title: 'Salma’s pocket',
    count: 7,
    odd: 5,
    change: -1,
    ar: 'أَخَذَتْ سَلْمَى قِطْعَةَ طِينٍ مِنْ كِيسٍ وَوَضَعَتْهَا فِي جَيْبِهَا. أَيُّ كِيسٍ يَنْقُصُهُ الطِّينُ؟',
    en: 'Salma put some clay from one bag into her pocket. Which bag is short?',
    after: 'A wheel for the boy’s little cart comes out of that pocket.',
  },
  {
    title: 'The ninth bag',
    count: 9,
    odd: 1,
    change: 1,
    ar: 'تَحْتَ الْفُولِ فِي أَحَدِ الْأَكْيَاسِ مِفْتَاحُ الْبَابِ. لِذٰلِكَ زَادَ وَزْنُهُ قَلِيلًا.',
    en: 'The key is hidden under the beans in one bag. It weighs a little more.',
    after: 'With the key back in its lock, the little door opens in time for the first carts.',
  },
  {
    title: 'The gardener’s labels',
    count: 5,
    odd: 4,
    change: -1,
    unknown: true,
    ar: 'وَزْنُ كِيسٍ مِنْ أَكْيَاسِ الْبُذُورِ مُخْتَلِفٌ. لَا أَعْرِفُ أَزَادَ وَزْنُهُ أَمْ نَقَصَ.',
    en: 'One seed bag is different. I don’t know whether it weighs more or less.',
    other:
      'The gardener pulls a flat wooden label out of the packet. There’s a small drawing of a courgette on the back.',
    after:
      'The gardener counts the envelopes. One has been tucked into a sleeve for the walk home.',
  },
  {
    title: 'The blue tiles',
    count: 7,
    odd: 0,
    change: 1,
    unknown: true,
    ar: 'سِتَّةُ أَكْيَاسٍ مِنَ الْبَلَاطِ مُتَسَاوِيَةُ الْوَزْنِ. وَالسَّابِعُ إِمَّا أَخَفُّ وَإِمَّا أَثْقَلُ.',
    en: 'Six bags of tiles weigh the same. The other is either lighter or heavier.',
    other: 'One blue tile is still in the kiln. The mason sets the bag aside until it cools.',
    after: 'Under the blue tiles Salma finds a folded drawing of the courtyard.',
  },
  {
    title: 'Dinner at the inn',
    count: 9,
    odd: 7,
    change: -1,
    unknown: true,
    ar: 'فِي الْخَانِ تِسْعَةُ أَكْيَاسٍ مِنَ الْأَرُزِّ. وَاحِدٌ يُخَالِفُ سَائِرَهَا فِي الْوَزْنِ. أَزَادَ أَمْ نَقَصَ؟',
    en: 'At the inn one of nine bags of rice differs in weight. More or less?',
    other: 'There’s just enough extra rice for the carter who has been waiting at the door.',
    after:
      'The cook adjusts her measure. When the bowls come out the girl at the small table fills the last one.',
  },
];

export const heavier = { ar: 'أَثْقَلُ', en: 'Heavier' };
export const lighter = { ar: 'أَخَفُّ', en: 'Lighter' };
export const motions = [
  { ar: 'هَبَطَتِ الْكِفَّةُ الْيُمْنَى.', en: 'The right pan went down.' },
  { ar: 'اسْتَوَتِ الْكِفَّتَانِ.', en: 'The pans balanced.' },
  { ar: 'هَبَطَتِ الْكِفَّةُ الْيُسْرَى.', en: 'The left pan went down.' },
];

export function orderAt(index) {
  const base = orders[index % orders.length],
    pass = Math.floor(index / orders.length);
  // Keep the clue about heavy or light true on every replay. Only the
  // orders whose customer does not know the direction can change it.
  return {
    ...base,
    after: base.unknown && pass % 2 ? base.other : base.after,
    odd: (base.odd + 2 * pass) % base.count,
    change: base.unknown && pass % 2 ? -base.change : base.change,
  };
}
export function isPairing(picks, count) {
  return (
    Array.isArray(picks) &&
    [2, 4, 6].includes(picks.length) &&
    picks.length === new Set(picks).size &&
    picks.every((k) => Number.isInteger(k) && k >= 0 && k < count)
  );
}
// The first selection sits on the left. Equal counts cancel, so the
// sign of the residual load is the direction of the beam.
function tiltAt({ odd, change }, picks) {
  const i = picks.indexOf(odd);
  return i < 0 ? 0 : i % 2 ? -change : change;
}
export function weigh(order, picks) {
  if (!isPairing(picks, order.count)) return null;
  return { picks: [...picks], tip: tiltAt(order, picks) };
}
export function possibilities({ count, change, unknown }, history) {
  const directions = unknown ? [1, -1] : [change];
  const open = [];
  for (let odd = 0; odd < count; odd++)
    for (const delta of directions) {
      const guess = { odd, change: delta };
      if (history.every(({ picks, tip }) => tiltAt(guess, picks) === tip)) open.push(guess);
    }
  return open;
}
export function answerTo(order, history, bag, sign) {
  const candidates = possibilities(order, history);
  if (!candidates.some((c) => c.odd === bag)) return 'other';
  if (!candidates.some((c) => c.odd === bag && c.change === sign)) return 'sign';
  if (candidates.length !== 1) return 'unproved';
  return 'done';
}
// Offer a fair comparison, never a solution. Minimise the number of
// explanations that would remain after the least informative result.
// The suggestion must not look at the true bag or a concealed direction.
function* choose(pool, n) {
  if (n === 0) yield [];
  else
    for (let i = 0; i <= pool.length - n; i++)
      for (const suffix of choose(pool.slice(i + 1), n - 1)) yield [pool[i], ...suffix];
}
export function hintFor(order, history) {
  const possible = possibilities(order, history);
  if (possible.length <= 1) return [];
  const ids = Array.from({ length: order.count }, (_, n) => n);
  let best = Infinity,
    group = [];
  for (let k = 1; k <= Math.min(3, Math.floor(ids.length / 2)); k++)
    for (const left of choose(ids, k)) {
      const rest = ids.filter((id) => !left.includes(id));
      for (const right of choose(rest, k)) {
        if (left[0] > right[0]) continue;
        const picks = left.flatMap((n, i) => [n, right[i]]);
        const sizes = [0, 0, 0];
        for (const c of possible) sizes[1 + tiltAt(c, picks)]++;
        const value = Math.max(...sizes) * 1000 + sizes.reduce((a, b) => a + b * b, 0);
        if (value < best) {
          best = value;
          group = picks;
        }
      }
    }
  return group;
}

// Explain a contradiction by pointing at an actual weighing. A child
// who suspects a bag in two level pans needs a different nudge from
// one who picked a bag sitting on the bench during an imbalance.
export function discrepancy(order, history, bag) {
  let sign = order.unknown ? 0 : order.change,
    from = 0;
  for (const [i, { picks, tip }] of history.entries()) {
    const pos = picks.indexOf(bag);
    const lead = 'That bag can’t explain weighing ' + (i + 1) + '. ';
    if (tip === 0) {
      if (pos >= 0)
        return lead + 'Both pans balanced. The one different bag had to be on the bench.';
      continue;
    }
    if (pos < 0) return lead + 'A bag on the bench could not have tipped the scale.';
    const needed = pos % 2 ? -tip : tip;
    if (sign && needed !== sign) {
      if (from)
        return (
          lead +
          'It would have to be heavier in one test and lighter in the other. Compare it with weighing ' +
          from +
          '.'
        );
      return (
        lead +
        (sign === 1
          ? 'Look for a heavier bag on the side that went down.'
          : 'Look for a lighter bag on the side that went up.')
      );
    }
    sign = needed;
    from = i + 1;
  }
  return '';
}
