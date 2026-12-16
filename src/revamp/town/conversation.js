import { neighbours } from './town.js';
import { record, recollection, stage, met } from './society.js';
import { activity, guestNote, studioStory } from './resident.js';
import { portrait } from './portraits.js';
import { eventFor } from './festival.js';
import { request } from './barter.js';
import { traditions } from './tea.js';
import { conversationLine, tablePlan } from './table/table.js';
import { signature } from './table/shared.js';

// On a first meeting the resident always tells the original memory.
// Later chats can pick up a visit or delivery without losing that memory
// from the family book. These are fictional moments on each trade's rota.
const seasons = {
  Baker: [
    'The first picnic orders came in before I had even bought flour.',
    'I’ve moved the kneading board out of the sun. Put your hand here and feel how cool the wood is.',
    'Everyone asks for a corner from the first tray of date bars. Shall I make four little trays?',
    'The miller stayed to warm both hands on the paper bag. We managed a whole conversation this morning.',
  ],
  Weaver: [
    'The garden crew brought me a sprig instead of a colour sample. I’m trying to match the underside of a leaf.',
    'One open stripe in the weave lets a little breeze through. The stall keepers asked for two.',
    'A basket handle came back in need of a new wrap. The old one smells of oranges.',
    'My youngest helper is weaving a scarf one finger wide. It’s for the handle of a cold jug.',
  ],
  Courier: [
    'There is pressed blossom in every other letter. I have a pocket full of loose petals.',
    'The people at the last door set out a second glass of water. They know someone is walking behind me.',
    'I delivered a whole row of empty jars this morning. I’ll know what they were for on my next round.',
    'We started writing the door numbers a little bigger. That way the evening runner can see them in the dusk.',
  ],
  Gardener: [
    'I gave the children the odd corners to plant. They’re the first places visitors stop.',
    'My watering can leaves a narrow trail across the path. See how quickly it vanishes?',
    'There are still three apples on the highest branch. We’re saving them for the tall porter.',
    'I’ve drawn the beds on a page so we can move the paths around by the fire.',
  ],
  Bookbinder: [
    'A reader brought me a book full of petals and asked me to keep every one in its place.',
    'We’ve hung a second cloth across the porch. You can read all the way to supper without moving your chair.',
    'A family asked me to add a page for this year’s harvest. Both children put their names on it.',
    'I’m binding the little notebooks people filled on their travels. This one still has sand in the fold.',
  ],
  Potter: [
    'Everyone wants a pot for the first cutting. Yesterday a little girl chose a cup with a broken handle.',
    'I’ve made a tall water jar for the crossing and a tiny one for the child who asked for it.',
    'Look at the width of these bowls. The fig sellers asked for just one layer of fruit.',
    'A pot with two handles gives you somewhere warm to put each hand. Our oldest customer suggested that.',
  ],
  Beekeeper: [
    'I’ve been marking the first day of each blossom. The smallest flowers got the biggest page.',
    'People stop to read the orchard names on my jars. One traveller recognised a tree by the bend in the road.',
    'The last jar went to the baker in exchange for enough rolls to feed the whole picking crew.',
    'I brought an empty frame to the reading room. It took two sheets of paper to trace all the little cells.',
  ],
  Carpenter: [
    'The garden asked for a low step. Everyone wants to see what’s happening in the tallest planter.',
    'There is one cool patch under the awning. I’m fitting the longest bench I can under it.',
    'I made a crate short enough to slide under the fruit stall. The seller says that’s where the best pears go.',
    'The library door used to rattle whenever the wind turned. It’s been quiet since breakfast.',
  ],
  'Tea seller': [
    'I’m pouring the first pot by the window. There’s a new green tip on every stem.',
    'Our little shade cloth has grown by two whole tables. Bring a chair if you have one.',
    'Orange peel curls up as it dries. I keep the longest spiral in the clear jar at the front.',
    'The last customer asked for a second cup just to warm the other hand.',
  ],
  Dyer: [
    'I laid six greens on the windowsill. The gardener found a leaf for each one.',
    'The long blue lengths came in dry before we could hang the short ones.',
    'The orange seller brought a bag of peel. We traded it for a ribbon the colour of the fruit.',
    'The drying rack has moved inside. We have to duck under the purple row to reach the kettle.',
  ],
};
export function seasonalLine(s, id) {
  return seasons[neighbours[id].job][Math.floor(s.day / 7) % 4];
}
export function greeting(s, id) {
  const r = record(s, id),
    h = studioStory(s, id),
    m = h.saved;
  if (!met(s, id)) return recollection(s, id);
  if (h.reply && !h.read)
    return 'I wrote to you about our work. You can collect the note at my letter box.';
  if (h.read && m.read === s.day) return portrait(neighbours[id]).letter;
  if (m.packed === s.day && neighbours[m.packedFor])
    return (
      'I told ' +
      neighbours[m.packedFor].name +
      ' the old story, “' +
      traditions[neighbours[id].lane].title +
      '”.'
    );
  if (m.ate === s.day || m.received === s.day) return guestNote(s, id) || recollection(s, id);
  if (s.day > 0 && r.delivery?.day === s.day - 1 && [0, 1, 2].includes(r.delivery.period)) {
    const q = request({ ...s, day: s.day - 1 }, r.delivery.period, neighbours[id].lane);
    if (q.person.id === id) return q.thanks;
  }
  if (s.day > 0 && r.fair === s.day - 1) return eventFor(r.fair).reply;
  if (stage(s, id) === 'done' && r.project.finished >= s.day - 1) return recollection(s, id);
  if (r.talk === s.day && r.firstChat === s.day) return recollection(s, id);
  const line = signature(s, id) || conversationLine(s, id);
  if (line) return line;
  if ((s.day + id) % 3 === 0) return seasonalLine(s, id);
  if ((s.day + id) % 3 === 1 && m.ate != null) return guestNote(s, id) || recollection(s, id);
  return recollection(s, id);
}
export function planFor(s, id, period) {
  const r = record(s, id),
    m = r.studio || {};
  const task = (s.day + id) % 3;
  if (period === task) return tablePlan(s, id, period) || activity(s, id, period);
  if (period === (task + 1) % 3) {
    if (r.delivery?.day === s.day) return 'Unpacking the delivery you brought';
    if (m.served === s.day && neighbours[m.shared])
      return 'Clearing the table with ' + neighbours[m.shared].name;
    if (m.day === s.day) return 'Writing your workroom letter';
    if (m.day === s.day - 1) return 'Checking the post for a visitor';
    if (r.wish === s.day) return 'Writing birthday thank-you notes';
    if (r.fair === s.day) return 'Collecting the pennants after “' + eventFor(r.fair).title + '”';
  }
  return tablePlan(s, id, period) || activity(s, id, period);
}
