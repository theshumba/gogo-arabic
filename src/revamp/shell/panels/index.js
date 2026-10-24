// Screens that join the menu once they are useful (manuscript, map, bag and so on).
// Every .jsx file in this folder default-exports { id, order, label, ar, unlocked(opening), Panel },
// and Panel receives { opening, placeId, onClose, sound }. Nothing is listed until unlocked says so.
const modules = import.meta.glob('./*.jsx', { eager: true });

export const PANELS = Object.values(modules)
  .map((m) => m.default)
  .filter((p) => p && p.id && p.Panel)
  .sort((a, b) => (a.order ?? 50) - (b.order ?? 50));

export const panelFor = (id) => PANELS.find((p) => p.id === id) || null;
