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
