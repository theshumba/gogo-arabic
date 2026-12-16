import { jobs } from './occupations.js';

// Milestones use the same completion record as endorsements. Nothing to
// spend or claim twice, and changing jobs or refunding points keeps the work.
export const districtPlans = [
  {
    title: 'Community kitchen',
    benefit: 'Recover 1 energy after every commission.',
    purpose: 'Carry a shared lunch from the mill to the town tables.',
    orders: [
      ['Miller', 1, 'Mill the grain'],
      ['Baker', 0, 'Make the bread'],
      ['Grocer', 1, 'Sort vegetables'],
      ['Cook', 1, 'Schedule lunch'],
      ['Tea host', 0, 'Pour tea'],
      ['Caterer', 1, 'Pack trays'],
      ['Beekeeper', 2, 'Wrap leftovers'],
    ],
  },
  {
    title: 'Orchard canal',
    benefit: 'Gain 1 extra resource unit after every commission.',
    purpose: 'Bring water to the fruit trees and shelter the returning herd.',
    orders: [
      ['Weather scout', 1, 'Compare rainfall'],
      ['Irrigator', 1, 'Open the canal'],
      ['Farmer', 2, 'Rotate the beds'],
      ['Gardener', 2, 'Set out shade'],
      ['Orchard keeper', 0, 'Reach the palms'],
      ['Herd keeper', 1, 'Fill water stops'],
      ['Stable hand', 2, 'Prepare stalls'],
    ],
  },
  {
    title: 'Repair courtyard',
    benefit: 'Pay 4 fewer tokens for each new trade tool.',
    purpose: 'Give neighbours a place to mend furniture and cloth.',
    orders: [
      ['Builder', 1, 'Fit the frame'],
      ['Carpenter', 0, 'Build shelves'],
      ['Potter', 0, 'Supply jars'],
      ['Weaver', 1, 'Deliver cotton'],
      ['Tailor', 2, 'Mend cloth'],
      ['Upholsterer', 0, 'Fill cushions'],
      ['Repairer', 0, 'Fit handles'],
    ],
  },
  {
    title: 'Lending library',
    benefit: 'Use one more clue per commission without losing gold.',
    purpose: 'Take a local book from its first draft to the school shelves.',
    orders: [
      ['Scribe', 1, 'Rule the borders'],
      ['Translator', 2, 'Read proofs'],
      ['Illustrator', 2, 'Design the page'],
      ['Bookbinder', 0, 'Sew the book'],
      ['Archivist', 1, 'File a copy'],
      ['Librarian', 0, 'Shelve the volume'],
      ['Teacher', 0, 'Book a reading'],
    ],
  },
  {
    title: 'Ferry crossing',
    benefit: 'Allow 2 more moves for gold on every commission.',
    purpose: 'Connect the harbour landing with the inland mail route.',
    orders: [
      ['Surveyor', 2, 'Mark the landing'],
      ['Shipwright', 1, 'Join the hull'],
      ['Sail maker', 0, 'Set sail colours'],
      ['Pilot', 0, 'Plot the crossing'],
      ['Porter', 2, 'Deliver cargo'],
      ['Guide', 0, 'Show the valley path'],
      ['Courier', 2, 'Take the first letter'],
    ],
  },
  {
    title: 'Travellers’ hostel',
    benefit: 'Earn 2 extra tokens on every commission.',
    purpose: 'Prepare the square to receive travellers from the harbour.',
    orders: [
      ['Planner', 2, 'Connect the station'],
      ['Coordinator', 1, 'Set staff hours'],
      ['Storekeeper', 1, 'Pack supplies'],
      ['Trader', 0, 'Arrange arrivals'],
      ['Market clerk', 2, 'Check totals'],
      ['Medic', 0, 'Open reception'],
      ['Steward', 1, 'Welcome guests'],
    ],
  },
].map((p, d) => ({
  ...p,
  d,
  orders: p.orders.map(([title, spec, task]) => ({
    job: jobs.find((j) => j.title === title),
    spec,
    task,
  })),
}));
const completed = (state, o) => Boolean(state.books[o.job.index]?.completed?.[o.spec]);
export function districtReport(state, index) {
  const plan = districtPlans[index];
  const tasks = plan.orders.map((o) => ({ ...o, done: completed(state, o) }));
  const total = tasks.filter((o) => o.done).length;
  return { ...plan, tasks, total, complete: total === tasks.length };
}
export function honours(state) {
  return districtPlans.map((p) => p.orders.every((o) => completed(state, o)));
}
