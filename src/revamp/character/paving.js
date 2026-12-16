// The busiest paving is the first stone on each counter's inside turn.
// Cross the worn corner directly, or keep a clean parcel by going around.
export function wornEdges(stops, open, land) {
  return stops
    .filter((o) => o.kind === 'stall')
    .map((o) => {
      const square = o.position + Math.sign(12 - (o.x % 24));
      return { square, original: land[square] };
    })
    .filter(({ square }) => open.has(square) && land[square] === 'paving');
}
