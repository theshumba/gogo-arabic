// Short labels used at the actual object, on the workbench and in the notes.
// Keep the road free of the desk's art and its long reading files.
// Visits start at zero. The two pictures after the last visit use the
// final decision already in the file, including saves from older builds.
export const keptPhase = (visits, choices) => visits + Number(choices.at(-1) === '1');
export const stations = {
  'INQ-01': {
    world: 'Oasis',
    scene: 'grove',
    title: 'At the fifth palm',
    host: 'Omar',
    take: 'Take this to the map',
    invite: 'Follow the crooked row',
  },
  'INQ-02': {
    world: 'Oasis',
    scene: 'rim',
    title: 'At the date counter',
    host: 'Husna',
    take: 'Take this to the store',
    invite: 'Read the old rim',
  },
  'INQ-03': {
    world: 'Oasis',
    scene: 'markers',
    title: 'By the northern stones',
    host: 'Nabil',
    take: 'Take this to the desk',
    invite: 'Read the stones',
  },
  'INQ-04': {
    world: 'Library',
    scene: 'leaf',
    title: 'Basim’s bookstall',
    host: 'Basim',
    take: 'Take this to Basim',
    invite: 'Open at page three',
  },
  'INQ-05': {
    world: 'Library',
    scene: 'teacher',
    title: 'Tasnim’s west garden',
    host: 'Tasnim',
    take: 'Bring it to Tasnim',
    invite: 'Ask who taught Tasnim',
  },
  'INQ-06': {
    world: 'Library',
    scene: 'fish',
    title: 'Dima’s index cabinet',
    host: 'Dima',
    take: 'Bring the slip to Dima',
    invite: 'Follow the little fish',
  },
  'INQ-07': {
    world: 'Marketplace',
    scene: 'seal',
    title: 'Outside Salma’s pottery',
    host: 'Salma',
    take: 'Show it to Salma',
    invite: 'Join the broken seal',
  },
  'INQ-08': {
    world: 'Marketplace',
    scene: 'recipe',
    title: 'The shared kitchen',
    host: 'Sanaa',
    take: 'Take it to Sanaa',
    invite: 'Follow the salt road',
  },
  'INQ-09': {
    world: 'Marketplace',
    scene: 'contract',
    title: 'Rim’s counting table',
    host: 'Rim',
    take: 'Take the slip to Rim',
    invite: 'Find the missing line',
  },
};
