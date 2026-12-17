// One answer from a lane once its counter reopens. No new credentials or
// dialogue flags are written to the older neighbours’ stories.
import { guestFor, laneFor } from './archive.js';
export const gifts = ['Striped awning', 'Water for the queue', 'Evening lamps'];
export const progress = [
  'One mark buys shade.',
  'Three marks put out a jug of water.',
  'Six marks light the lamps.',
  'The counter has shade, water and evening light.',
];
export const memories = [
  'The children sit in the stripes of shade and try to guess how far each stripe will move by noon.',
  'Someone has hung a string of amber beads at the corner of the awning. You can hear them tapping against the wood.',
  'Under the cloth, two apricots have dried together. The grocer has left them on the counter like an open book.',
  'The maker of the blue tiles has put a little piece of the pattern on each of the hooks that hold the cloth.',
  'A warm loaf sits on a board in the shade. One end of it is missing. The baker’s little boy is still chewing.',
  'The porters have brought a seat. It is exactly wide enough for one porter and one very large bag.',
  'A little pile of cedar shavings lies under the new post. Someone has written a name in it with a finger.',
  'A row of small cups has turned up beneath the awning. Each has a different fingerprint under the rim.',
  'The mender has left a copper hook for the next awning before anyone has thought to order one.',
  'There are two bowls on the mat. One for dates, one for stones. The second bowl is almost full.',
  'A dove has landed on the pole. The shopkeeper hangs the sign for the morning around the other end.',
  'A leaf has blown onto the cloth. Someone below it is tracing the shape of a fig leaf in the shade.',
  'There are pots on the ledge for anyone who wants to grow something. The smallest one holds a single shoot.',
  'A little patch of blue has rubbed off on the weaver’s thumb. Now there is a blue thumbprint on every parcel.',
  'You smell the jasmine before you turn the corner. Two branches have found their way through the lattice.',
  'The lemon seller hangs an extra weight under a corner of the cloth so the wind cannot turn it up.',
  'A sprig of mint in a damp cloth has stayed green all morning. The tea seller finishes early for once.',
  'The oil seller lifts a bottle against the sunlight. A green reflection trembles across the roof of the stall.',
  'The last orange has a small cross of peel left on top. A note asks you to leave it for the porter.',
  'A palm leaf comes over the top of the awning. Its shadow looks like a comb with three teeth missing.',
  'In the shade, the scribe can see both sides of the paper again. The last line fits.',
  'A strip of reed holds the fabric out over the street. Three people have asked how to make the knot.',
  'A child asks for the smallest fallen rose petal. It fits between the pages of a very small book.',
  'Two sacks stand under the awning. No one need wake the salt seller to tell him about the rain.',
  'The family at the end of the lane has sewn a thin silk line through the hem. It shines when the cloth moves.',
];
export function callback(s, desk) {
  const lane = Math.floor(s.id / 20);
  const slip = desk.receipts.find((r) => guestFor(r.day, r.job) === s.id);
  const lit = desk.funds[lane] === 6;
  const water = desk.funds[lane] >= 3;
  if (slip)
    return (
      'I still have the little label from day ' +
      slip.day +
      '. ' +
      (slip.meal
        ? 'We shared the lunch at this very table.'
        : slip.gift
          ? 'You left a coin in the box for this lane.'
          : 'I knew I could leave the change to you.')
    );
  if (!desk.funds[lane]) return '';
  if (lit && s.period === 2)
    return 'Both lamps are lit. Someone who finishes work late can still read the notice on the counter.';
  if (water && s.period === 1)
    return 'A cup stands beside the water jug. The person at the front of the queue passes it to the person at the back.';
  return memories[lane];
}
export const lanePaid = (desk, day, lane) =>
  desk.receipts.some((r) => r.day === day && laneFor(day, r.job) === lane);
