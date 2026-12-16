// The stamp case uses a broken border with a gold corner on the upper left.
// No reliance on colour alone. All four pieces must face their original way.
export function pieces(s, id) {
  return s.reserve.turns?.[id] ?? [1, 2, 3, 1].map((n, i) => 1 + ((n + i * id) % 3));
}
export function rotate(s, id, slot) {
  if (
    !s.excavated.includes(id) ||
    !Number.isInteger(slot) ||
    slot < 0 ||
    slot > 3 ||
    s.reserve.rubbings?.includes(id)
  )
    return s;
  const turns = pieces(s, id).map((n, i) => (slot === i ? (n + 1) % 4 : n));
  const saved = s.reserve.rubbings ?? [];
  return {
    ...s,
    reserve: {
      ...s.reserve,
      turns: { ...s.reserve.turns, [id]: turns },
      rubbings: turns.some(Boolean) ? saved : [...saved, id],
    },
  };
}
