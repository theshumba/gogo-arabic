// Older saves use indices 0 to 7, including the four bee groups.
// Butterfly names from the UK Butterfly Monitoring Scheme https://ukbms.org/species
// Scarab names from UK Beetle Recording https://coleoptera.org.uk/scarabaeoidea/species
// Family sprites are shared. All routes and garden effects are gameplay rules.
export const insectRecords = [
  ['Honey bee'],
  ['Bumblebee'],
  ['Mason bee'],
  ['Leafcutter bee'],
  ['Painted lady', 'Vanessa cardui'],
  ['Red admiral', 'Vanessa atalanta'],
  ['Swallowtail', 'Papilio machaon'],
  ['Small white', 'Pieris rapae'],
  ['Holly blue', 'Celastrina argiolus'],
  ['Common blue', 'Polyommatus icarus'],
  ['Small copper', 'Lycaena phlaeas'],
  ['Monarch', 'Danaus plexippus'],
  ['Orange-tip', 'Anthocharis cardamines'],
  ['Brimstone', 'Gonepteryx rhamni'],
  ['Peacock', 'Aglais io'],
  ['Gatekeeper', 'Pyronia tithonus'],
  ['Meadow brown', 'Maniola jurtina'],
  ['Marbled white', 'Melanargia galathea'],
  ['Ringlet', 'Aphantopus hyperantus'],
  ['Speckled wood', 'Pararge aegeria'],
  ['White admiral', 'Limenitis camilla'],
  ['Wall', 'Lasiommata megera'],
  ['Comma', 'Polygonia c-album'],
  ['Small tortoiseshell', 'Aglais urticae'],
  ['Purple emperor', 'Apatura iris'],
  ['Large skipper', 'Ochlodes sylvanus'],
  ['Chequered skipper', 'Carterocephalus palaemon'],
  ['Brown argus', 'Aricia agestis'],
  ['Small heath', 'Coenonympha pamphilus'],
  ['Mountain ringlet', 'Erebia epiphron'],
  ['Large white', 'Pieris brassicae'],
  ['Wood white', 'Leptidea sinapis'],
  ['Black dune crawler', 'Aegialia arenaria'],
  ['Shingle crawler', 'Psammoporus insularis'],
  ['Dune chafer', 'Anomala dubia'],
  ['Summer chafer', 'Amphimallon solstitiale'],
  ['Brown chafer', 'Serica brunnea'],
  ['Welsh chafer', 'Hoplia philanthus'],
  ['Garden chafer', 'Phyllopertha horticola'],
  ['Rose chafer', 'Cetonia aurata'],
];
export const insects = insectRecords.map(([name]) => name);
export const insectKind = (id) => (id < 4 ? 'Bee' : id < 32 ? 'Butterfly' : 'Scarab');
export const insectRoute = (id) => ({ site: id % 6, plant: (id + Math.floor(id / 6)) % 4 });
export const bugPicture = (id) =>
  id < 4 ? 'bee-flying-animation' : id < 32 ? 'butterfly' : 'scarab-black';
export function followBug(s, id) {
  if (!insects[id] || s.reserve.cup) return s;
  return {
    ...s,
    site: insectRoute(id).site,
    target: null,
    contest: null,
    reserve: { ...s.reserve, bugTarget: id },
  };
}
export function nextInsect(s) {
  const goal = s.reserve.bugTarget;
  if (goal != null && insects[goal] && insectRoute(goal).site === s.site) return goal;
  const local = insects.map((name, i) => i).filter((i) => insectRoute(i).site === s.site);
  const flowers = s.reserve.zones[s.site]?.plots.filter((p) => p?.[1] === 2).map((p) => p[0]) || [];
  const unseen = local.filter((id) => !s.bugs.includes(id));
  const favoured = unseen.filter((id) => flowers.includes(insectRoute(id).plant));
  const pool = favoured.length ? favoured : unseen.length ? unseen : local;
  return pool[(s.turn + s.site) % pool.length];
}
