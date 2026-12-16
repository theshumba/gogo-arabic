import { neighbours, place, visit, wares } from './town.js';
import { met, record, partner } from './society.js';
import { roomFor, beside } from './roomGrid.js';
import { portrait } from './portraits.js';
import { challenge, runWork } from './handwork.js';
import { packTea, traditions } from './tea.js';

const duties = {
  Baker: [
    'Sifting flour',
    'Holding a loaf for the late cart',
    'Cooling the second tray',
    'Cutting lunch rolls',
  ],
  Weaver: [
    'Untangling a length of wool',
    'Offering a choice of borders',
    'Passing a shuttle',
    'Gathering fallen petals for colour',
  ],
  Courier: [
    'Sorting letters by door',
    'Collecting the stall slips',
    'Tying a parcel',
    'Tracing a path through the beds',
  ],
  Gardener: [
    'Filling a seed tray',
    'Dividing bunches of herbs',
    'Patching a shade cloth',
    'Watering the youngest row',
  ],
  Bookbinder: [
    'Pressing a family letter flat',
    'Taking orders for repairs',
    'Aligning loose pages',
    'Sketching a new leaf border',
  ],
  Potter: [
    'Listening for a cracked bowl',
    'Setting out matching lids',
    'Turning a fresh cup',
    'Looking for an empty planter',
  ],
  Beekeeper: [
    'Checking the jar labels',
    'Sharing a spoonful of honey',
    'Packing jars in waxed paper',
    'Marking the first blossoms',
  ],
  Carpenter: [
    'Measuring a new shelf',
    'Checking the display boards',
    'Fitting a seat together',
    'Making a trellis stand straight',
  ],
  'Tea seller': [
    'Warming the first pot',
    'Taking cups to the porters',
    'Sorting leaves from stems',
    'Choosing a little mint',
  ],
  Dyer: [
    'Separating the samples',
    'Matching two cloths for a customer',
    'Winding dry thread',
    'Comparing greens with the herb seller',
  ],
};
export function activity(s, id, period = s.period) {
  const person = neighbours[id],
    index = place(id, s.day, period);
  const friend = neighbours[partner(id, (s.day + period) % 2)];
  const task = portrait(person);
  const current = studioStory(s, id);
  if (period === (id + s.day) % 3 && !current.solved) return task.errand;
  return duties[person.job][index] + (period === 2 ? ' with ' : ' for ') + friend.name;
}
const dayValue = (v) => Number.isSafeInteger(v) && v >= 0;
export function studioStory(s, id = s.id) {
  const saved = record(s, id).studio || {};
  const seen = dayValue(saved.seen);
  const solved = seen && [0, 1].includes(saved.choice) && dayValue(saved.day);
  const reply = solved && saved.day < s.day;
  return {
    seen,
    solved,
    reply,
    read: reply && dayValue(saved.read),
    choice: solved ? saved.choice : null,
    saved,
  };
}
export function roomGuide(s, id = s.id) {
  const task = portrait(neighbours[id]);
  const history = studioStory(s, id);
  if (!met(s, id)) return 'host';
  if (!history.seen) return task.target;
  if (!history.solved) return 'bench';
  if (history.reply && !history.read) return 'post';
  return history.saved.packed === s.day ? 'shelf' : 'table';
}
function remember(s, id, patch, points = 0) {
  const old = record(s, id);
  const changed = {
    ...old,
    points: Math.min(20, old.points + points),
    studio: { ...old.studio, ...patch },
  };
  return { ...s, friends: { ...s.friends, [id]: changed } };
}
export function friendsToInvite(s, id = s.id) {
  const known = Object.keys(s.friends)
    .map(Number)
    .filter((n) => neighbours[n] && met(s, n) && n !== id);
  return [...new Set([partner(id, 0), partner(id, 1), ...known])];
}
export function guestNote(s, id) {
  const r = record(s, id);
  if (Number.isInteger(r.studio?.helpedPack) && r.studio.helpedPack >= r.studio.ate) {
    const n = neighbours[r.studio.packedWith];
    if (n)
      return (
        'We packed the tray at ' +
        n.name +
        '’s table. I remember “' +
        traditions[n.lane].title +
        '”.'
      );
  }
  if (Number.isInteger(r.studio?.ate)) {
    const n = neighbours[r.studio?.host];
    if (n) return 'We had a place at ' + n.name + '’s table together.';
  }
  if (Number.isInteger(r.studio?.received)) {
    const n = neighbours[r.studio?.sender];
    if (n) return 'There is a little parcel from ' + n.name + ' at my door.';
  }
  if (studioStory(s, id).solved)
    return 'We finished a job together. ' + portrait(neighbours[id]).errand + '.';
  return null;
}
export function studioList(s) {
  const ids = Object.keys(s.friends)
    .map(Number)
    .filter((id) => neighbours[id] && studioStory(s, id).seen);
  const rank = (id) => {
    const h = studioStory(s, id);
    return h.reply && !h.read ? 0 : !h.solved ? 1 : h.reply ? 3 : 2;
  };
  return ids.sort((a, b) => rank(a) - rank(b) || a - b);
}
export function studioAction(s, position, action) {
  const room = roomFor(s);
  if (!room || !room.open.has(position)) return s;
  const id = s.id,
    task = portrait(room.host),
    h = studioStory(s);
  const near = (key) => beside(room, key, position);
  if (action.kind === 'talk' && near('host')) return visit(s);
  if (action.kind === 'guest' && near('guest')) {
    const f = visit({ ...s, id: room.caller });
    return f.friends === s.friends ? s : { ...f, id };
  }
  if (!met(s, id)) return s;
  if (action.kind === 'find' && !h.seen && near(task.target))
    return remember(s, id, { seen: s.day }, 1);
  if (
    action.kind === 'make' &&
    h.seen &&
    !h.solved &&
    near('bench') &&
    [0, 1].includes(action.choice)
  ) {
    const game = challenge(room.host),
      result = runWork(game, action.moves);
    if (result === null || !game.solved(result)) return s;
    let next = remember(
      s,
      id,
      { day: s.day, choice: action.choice, moves: action.moves.length, for: room.caller },
      2
    );
    if (action.choice === 1) next = remember(next, room.caller, { received: s.day, sender: id }, 1);
    return next;
  }
  if (action.kind === 'read' && h.reply && !h.read && near('post')) {
    const next = remember(s, id, { read: s.day }, 1);
    // A display keepsake brings a return gift. Sharing instead gave a
    // friendship point to the actual visitor present when you finished.
    if (h.choice === 0)
      return { ...next, inventory: next.inventory.map((n, i) => n + Number(i === room.host.like)) };
    return next;
  }
  if (
    action.kind === 'invite' &&
    near('table') &&
    h.saved.served !== s.day &&
    friendsToInvite(s).includes(action.guest) &&
    action.guest !== room.caller
  ) {
    return remember(s, id, { guest: action.guest });
  }
  if (action.kind === 'pack') return packTea(s, position, action.board);
  if (action.kind === 'serve' && near('table')) {
    const guest = neighbours[room.caller];
    if (h.saved.served === s.day || record(s, guest.id).studio?.ate === s.day) return s;
    if (action.word !== wares[guest.like]) return s;
    let next = remember(s, id, { served: s.day, shared: guest.id }, 1);
    next = remember(next, guest.id, { ate: s.day, host: id }, 1);
    return next;
  }
  return s;
}
