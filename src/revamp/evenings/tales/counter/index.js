import { mix } from '../../../study/text.js';
import { COUNTER, counterLimit, spareChoices } from '../../serialLog.js';
import { orderedRows, line, tellNights } from '../shortSerial.js';
import { key } from './key.js';
import { mill } from './mill.js';
import { square } from './square.js';
import { kitchen } from './kitchen.js';
import { cart } from './cart.js';
import { shutters } from './shutters.js';
import { summaries } from './summaries.js';
import { requests } from './requests.js';
import { orders } from './orders.js';

const notes = orderedRows(requests);
export const counter = tellNights({
  id: COUNTER,
  teller: 'Bashir',
  world: 'COUNTER',
  parts: [key, mill, square, kitchen, cart, shutters],
  summaries,
  prepare({ i, night, number, reply }) {
    const [day, customer, name, ar, en, ...row] = notes[i];
    const person = { ar: customer, en: name },
      order = { ar, en },
      source = { night: number, line: order };
    const pairs = Array.from({ length: 4 }, (_, k) => ({
      ...line(row.slice(2 * k, 2 * k + 2)),
      wanted: k < 2,
    }));
    const goods = mix(pairs, night + ':shelf');
    const request = [0, 1].map((j) => {
      const product = pairs[j],
        decoy = pairs[j + 2];
      const q = reply(
        [
          j ? 'وَمَاذَا أَضَعُ أَيْضًا؟' : 'مَاذَا أَضَعُ فِي السَّلَّةِ؟',
          j ? 'What goes with it?' : 'What shall I put in the basket?',
          product.ar,
          product.en,
          decoy.ar,
          decoy.en,
          row[8],
        ],
        j ? 5 : 2,
        'Pack the order'
      );
      return { ...q, page: 1, source };
    });
    return {
      day: +day,
      order,
      person,
      goods,
      clue: row[8],
      tasks: [...request, reply(row.slice(9), 8, 'What did Bashir learn?')],
    };
  },
});

// A second round of customers. Matching locally valid alternatives without
// using another customer’s only option is a four-place assignment puzzle.
function parcelPlan(rules, prefix = '') {
  if (prefix.length === rules.length) return prefix;
  for (const item of rules[prefix.length]) {
    if (prefix.includes(item)) continue;
    const tail = parcelPlan(rules, prefix + item);
    if (tail) return tail;
  }
  return null;
}
export const rounds = orderedRows(orders).map((row, i) => {
  const goods = [],
    clients = [],
    rules = spareChoices[i];
  for (let j = 0; j < 4; j++) {
    goods.push(line(row.slice(j * 2)));
    clients.push({ person: counter[4 * i + j].person, note: line(row.slice(8 + j * 2)) });
  }
  return { goods, clients, rules, answer: parcelPlan(rules) };
});
export function nextParcel(file) {
  const all = file.orders ?? '',
    cursor = all.length;
  if (cursor >= counterLimit(file)) return null;
  const batch = Math.floor(cursor / 4),
    order = rounds[batch],
    slot = cursor % 4;
  const used = all.slice(cursor - slot);
  return { ...order, batch, cursor, slot, used, possible: !!parcelPlan(order.rules, used) };
}
export function reserve(log, cursor, index) {
  const file = log.series?.[COUNTER],
    parcel = file && nextParcel(file);
  if (!parcel || parcel.cursor !== cursor) return log;
  const { slot, rules, used } = parcel;
  let orders = file.orders ?? '';
  if (index === 'undo' && slot > 0) orders = orders.slice(0, -1);
  else if (
    Number.isInteger(index) &&
    rules[slot].includes(String(index)) &&
    !used.includes(String(index)) &&
    index >= 0 &&
    index < 4
  )
    orders += index;
  else return log;
  return { ...log, rev: log.rev + 1, series: { ...log.series, [COUNTER]: { ...file, orders } } };
}
