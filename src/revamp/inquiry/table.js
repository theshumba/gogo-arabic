import { readDesk, longLimits } from './progress.js';

// The session notice outside already offers Afaf’s case. Put Sadiqa’s
// invitations on her own table and preserve every earlier conversation.
export function deskLooks(place, existing = place.looks) {
  if (place.id !== 'small-council') return [];
  const table = place.objects.find((o) => o.name === 'folio table' && o.kind === 'table');
  if (!table) return [];
  const [, , w, h] = table.frame;
  const squares = place.solid.filter(([x, y]) => {
    const px = x * 16 + 8,
      py = y * 16 + 8;
    return (
      px >= table.x &&
      px < table.x + w &&
      py >= table.y &&
      py < table.y + h &&
      !existing.some((l) => l.squares.some(([a, b]) => a === x && b === y)) &&
      ![...place.people, ...place.doors].some((o) => o.x === x && o.y === y)
    );
  });
  return squares.length
    ? [
        {
          name: 'Sadiqa’s table',
          squares,
          text: 'Three empty spaces in the register. Sadiqa leaves one for each account.',
        },
      ]
    : [];
}
const memories = new Map([
  [
    'palm-groves|date palm',
    [
      'INQ-01',
      'Through the hut window you can see your map hanging beside Omar’s seat. The space for a name is still there. A fine line of green ink follows the bend.',
      'Three white pebbles, each with Salim’s blue line, mark the path by the old washing steps. The tracks of two pairs of sandals go past them in opposite directions.',
    ],
  ],
]);
export function fieldNote(place, name, storage) {
  const row = memories.get(place + '|' + name);
  if (!row) return;
  const [id, ...texts] = row;
  const file = readDesk(storage).log?.files[id];
  if (file?.marks.length !== longLimits[id] || !file) return;
  return texts[Number(file.choices.at(-1))];
}
