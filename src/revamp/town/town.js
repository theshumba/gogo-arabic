export const key = 'gogo-revamp:town-v1';
export const lanes =
  'Acacia|Amber|Apricot|Blue Tile|Bread|Caravan|Cedar|Clay|Copper|Date|Dove|Fig|Garden|Indigo|Jasmine|Lemon|Mint|Olive|Orange|Palm|Paper|Reed|Rose|Salt|Silk'.split(
    '|'
  );
const names =
  'Rana Yusuf Nura Hamza Salma Bilal Huda Saad Leila Abbas Dalia Waleed Mariam Idris Mona Amin Nada Kareem Sara Ziad'.split(
    ' '
  );
const families =
  'Hassan Hamdi Abbas Khalil Fares Nasser Salim Darwish Jabir Rashid Zaki Rafiq Taha Naji Salem Aziz Jamil Najjar Khalaf Adil Farhat Hilal Qasim Majid Fahmi'.split(
    ' '
  );
const female = [
  5, 8, 10, 11, 12, 18, 22, 23, 25, 27, 29, 31, 34, 35, 36, 37, 39, 41, 43, 45, 46, 47, 50, 52, 55,
];
const male = [
  3, 4, 9, 17, 19, 20, 21, 24, 26, 28, 30, 32, 33, 38, 40, 42, 44, 48, 49, 53, 54, 57, 59, 63, 64,
];
const jobs = [
  ['Baker', 'The loaves on the top shelf go to the neighbours first.'],
  ['Weaver', 'See that strip of blue? I saved it from my first loom.'],
  ['Courier', 'I can tell which door to knock on by the sound of the hinges.'],
  ['Gardener', 'The mint made it over the wall again.'],
  ['Bookbinder', 'Every book I mend gets a new ribbon.'],
  ['Potter', 'Tap the big jug. Can you hear how deep it sounds?'],
  ['Beekeeper', 'We left the flowers by the gate for the bees.'],
  ['Carpenter', 'We built that long bench from one fallen palm.'],
  ['Tea seller', 'I keep a kettle warm for the last person home.'],
  ['Dyer', 'There is a blue handprint on my sleeve. My little helper signed the cloth.'],
];
export const wares = ['tamr', 'khubz', 'asal', 'shay', 'zahra', 'qumash', 'kitab', 'maa'];
export const prices = [2, 2, 4, 3, 1, 4, 5, 1];
export const spots = ['Courtyard', 'Market', 'Workshop', 'Garden'];
export const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const fairs = ['Blossom fair', 'Shade fair', 'Harvest fair', 'Weavers’ fair'];
export const times = ['Morning', 'Noon', 'Evening'];
export const neighbours = Array.from({ length: 500 }, (_, id) => {
  const lane = Math.floor(id / 20),
    index = id % 20,
    job = jobs[(id * 3 + lane * 7) % jobs.length];
  return {
    id,
    lane,
    name: names[index] + ' ' + families[(lane + index * 7) % 25],
    row: (index % 2 ? male : female)[(index + lane * 3) % 25],
    birthday: (id * 9) % 28,
    like: (id * 5 + lane) % 8,
    job: job[0],
    line: job[1],
  };
});
export const toDate = (day) => seasons[Math.floor(day / 7) % 4] + ' ' + ((day % 7) + 1);
export const place = (id, day, period) =>
  (id + period * (Math.floor(id / 4) % 2 ? 3 : 1) + Math.floor(id / 20) + day) % 4;
export const initial = () => ({
  day: 0,
  period: 0,
  id: 0,
  coins: 8,
  inventory: [1, 1, 0, 0, 1, 0, 0, 1],
  friends: {},
  score: 0,
  stamps: [],
  designs: {},
});
export function read() {
  try {
    const s = JSON.parse(localStorage.getItem(key));
    if (
      neighbours[s?.id] &&
      Array.isArray(s.inventory) &&
      s.inventory.length === 8 &&
      times[s.period] &&
      s.friends &&
      s.designs &&
      s.stamps
    )
      return s;
  } catch {
    /*private mode*/
  }
  return initial();
}
export function visit(s, gift = false) {
  const { like, birthday } = neighbours[s.id];
  const record = s.friends[s.id] || { points: 0 };
  if (record[gift ? 'gift' : 'talk'] === s.day || (gift && !s.inventory[like])) return s;
  const updated = {
    ...record,
    ...(!gift && record.talk == null ? { firstChat: s.day } : {}),
    [gift ? 'gift' : 'talk']: s.day,
    points: Math.min(20, record.points + (gift ? (s.day % 28 === birthday ? 4 : 2) : 1)),
  };
  return {
    ...s,
    inventory: s.inventory.map((amount, i) => amount - Number(gift && i === like)),
    friends: { ...s.friends, [s.id]: updated },
  };
}
export function trade(s, i, buy) {
  const cost = prices[i];
  if (!cost || (buy ? s.coins < cost : s.inventory[i] < 1)) return s;
  return {
    ...s,
    coins: s.coins + (buy ? -cost : cost),
    inventory: s.inventory.map((n, j) => (j === i ? n + (buy ? 1 : -1) : n)),
  };
}
export const order = (s) => (s.day * 3 + s.score * 5) % wares.length;
export function serve(s, i) {
  if (order(s) !== i || s.score >= 5) return s;
  const stamp = Math.floor(s.day / 7) % 4;
  return {
    ...s,
    score: s.score + 1,
    coins: s.coins + 2,
    stamps: s.score === 4 && !s.stamps.includes(stamp) ? [...s.stamps, stamp] : s.stamps,
  };
}
export const nextDay = (s) => ({ ...s, day: s.day + 1, period: 0, score: 0 });

// Offset each pair by a different number of cards each round, independent of rewards.
export function cardDeck(day, round) {
  const order = [0, 4, 2, 1, 5, 6, 7, 3];
  return order.map((_, i) => {
    const code = order[(i * (1 + 2 * (round % 4)) + day + round) % 8];
    return { index: (day * 3 + round + (code % 4)) % 8, arabic: code > 3 };
  });
}
