// How much world a screen shows (gogo-world-look skill): a square stays about the same real
// size everywhere, so a bigger screen sees more of the world rather than a bigger picture.
// Phone about 22 squares across, laptop about 30, big monitor about 40; never fewer than
// 20x12 and never more than about 40 across. A phone held upright turns those limits round:
// at least 12 squares across and 20 down, like a DS screen. Zoom is always a whole number.
export const SQUARE = 16;
export const VIEW_LIMITS = { minLong: 20, minShort: 12, maxLong: 40 };

export function targetColumns(long) {
  if (long < 1000) return 22;
  if (long < 1700) return 30;
  return 40;
}

export function zoomFor(width, height) {
  const long = Math.max(width, height), short = Math.min(width, height);
  let zoom = Math.max(1, Math.round(long / (targetColumns(long) * SQUARE)));
  while (zoom > 1 && (long / (zoom * SQUARE) < VIEW_LIMITS.minLong || short / (zoom * SQUARE) < VIEW_LIMITS.minShort)) zoom -= 1;
  while (long / (zoom * SQUARE) > VIEW_LIMITS.maxLong) zoom += 1;
  return zoom;
}

// Centre of the view in world pixels: follow the player, stop at the edges of the place, and
// centre a place that is smaller than the screen. Rounded to whole screen pixels so art stays crisp.
export function viewCentre(player, place, view, zoom) {
  const axis = (p, size, visible) => {
    if (size <= visible) return size / 2;
    return Math.min(Math.max(p, visible / 2), size - visible / 2);
  };
  const x = axis(player.x, place.width, view.width);
  const y = axis(player.y, place.height, view.height);
  return { x: Math.round(x * zoom) / zoom, y: Math.round(y * zoom) / zoom };
}
