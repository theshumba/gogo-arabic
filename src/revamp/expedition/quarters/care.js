import { families } from '../regions.js';
import { mix } from '../routes.js';
// What each habitat needs and what a walker will see when the job is done.
// The twentieth site has an individual call sheet just as the first does.
const cards = [
  `Keep the old oak roots clear|A rail diverts the wheelbarrows around the roots.
Mark a quiet winter passage|The freight crews are using the outer track.
Measure an untouched strip of new shoots|The cutters have left a green corridor.
Take a rubbing of a fossil ring|The display uses your copy. The stone stays in place.`,
  `Shade the seedling benches|The leaves have unfurled beneath the new cloth.
Collect the fog before it runs off the rail|A thin stream feeds the nursery trays.
Count the pools between exposed roots|The hand carts take the high path at low tide.
Mark fallen logs to leave in place|The carriers leave the marked logs for the fungi.`,
  `Map the quiet side of the salt pan|The viewing point is well back from the birds.
Keep the pack route off the young trees|The caravan has moved to the bare ridge.
Mark the route around the sharp ground|The school parties now use a raised path.
Copy the old water line|The new storage shelves stand above your mark.
Trace the leak in a palm channel|The water now reaches the last tree.
Keep feet off the crumbling slope|The top layer stays intact beneath a light cover.`,
  `Plot the changing ice front|Two seasons of marks are visible from the shelter.
Map the drip line in the cave|The waiting bench has moved to a dry alcove.
Keep the sea ice observation lane quiet|The surveyors have removed the nearest signs.
Divert the sledges round a herd trail|The old tracks are clear beneath a dusting of snow.
Fence the fragile edges of the warm pools|There are fresh green tips on the sedge.`,
  `Keep the anchor line clear of the reef|The harbour has added a mooring beyond the coral.
Mark a kelp corridor for the small boats|The boats pass through an existing break in the forest.
Read the gauges from the research cabin|The crew can compare two depths without another descent.
Tag a mineral sample already in the lab|The team has cancelled an unnecessary collection trip.
Tie up clear of the reed bed|The heron count continues from the far platform.
Match a loose tile to its underwater street|The diver's sketch has a new doorway.
Mark a turning point before the tide line|A short loop keeps feet clear of the feeding birds.`,
  `Copy the track of the cooling seam|The monitors now have a route over the old rock.
Fence the first shoots after the ash|The young fireweed is easy to spot from the path.
Find an existing gap through the dark stones|A narrow boardwalk crosses without moving the shore.
Read the spring colours from the lookout|The new chart is on display well away from the vapour.`,
  `Give a strip of pasture time to recover|The cutters left a line of tall grass between the fields.
Move water carts away from a crossing|The herd trail leads straight through the gap.
Plot the last full trough|The herders have shared your reading with the next camp.
Sort clean seed from the damaged batch|The nursery has its own tray of checked grain.
Count the waders from the dry bank|The new tally board faces away from the nesting ground.
Divert foot traffic onto the raised boards|Fresh roots are spreading into the damp soil.
Protect flowers on the edge of the cut|A ribbon of clover joins two flowering plots.`,
  `Record crystal shapes from the marked path|The school has a full set of drawings to copy.
Reduce the spill from the work lamps|The small lights in the rock are visible again.
Relabel the old copper collection|The class can study the lower layers at the surface.
Check the rest cabin temperature|The shift desk has shared a cooler break time.
Read a river mark without entering the water|The families can check the level at the upper landing.`,
  `Divide the roof rain between two gardens|Both beds are damp beneath the surface.
Compare the two cabin wind records|The dispatch clerk has pencilled in a sheltered route.
Log light levels on the observation deck|The keeper has dimmed the reading lamps.
Protect the thyme below the launch rail|Visitors now wait on the stone steps.
Copy the old roof plan from the archive|The repair team left the ivy on the older arch.`,
  `Find space around a street tree|The paving crew has lifted a ring of stones.
Label the shared well on the neighbourhood plan|The queue now follows the shaded side of the lane.
Move a planter away from the lift|The wide doors can open fully again.
Measure water for a row of mint pots|A covered jug waits for the next shift.
Read the moisture tags on the planted wall|The upper row has its own watering rota.`,
  `Find a quiet platform for the garden cart|The young poplars are clear of the freight route.
Record a full tray of station lettuce|The kitchen has booked exactly the number of heads ready.
Sort offcuts for use in the garden|Two new trays carry the nursery date.
Mark a dry route to the maintenance bay|A short path goes round the patch of moss.
Check a reused plank against the hull register|The port repaired a seat without another cut.`,
  `Secure a bean tray in the drift room|There are no loose pots on the return cart.
Count pea shoots at the edge of the shade|The growers have moved a cold tray one row nearer the light.
Move a viewing screen away from the lily bed|Visitors can see the reflection without stepping on the bank.
Keep the planter on a fixed panel|The thyme stays level as the walkway folds.
Check the dust cover on the grain bed|The wheat trial has a clean strip for comparison.
Note a shadow crossing over the radish trays|A timer now adjusts their light during the eclipse.
Map the sheltered dock for the fresh greens|The kitchen cart travels entirely inside the station.`,
];
const all = families.flatMap((list, c) =>
  list.map((f, i) => {
    const [task, after] = cards[c].split('\n')[i].split('|');
    return [f.type, { task, after }];
  })
);
export const needs = Object.fromEntries(all);
export const laneNames = ['Northwest', 'Northeast', 'Southeast', 'Southwest'];
export const corners = [
  ['shamal', 'gharb'],
  ['shamal', 'sharq'],
  ['janub', 'sharq'],
  ['janub', 'gharb'],
];
export const conditions = {
  Clear: ['shams', 'Open the sun screen', 'The crossing is open.'],
  Rain: ['matar', 'Cover the paperwork before departure', 'The underpass has filled.'],
  Fog: ['sahab', 'Use the marked route below the cloud', 'The high path is hard to see.'],
  'Spore cloud': [
    'qumash',
    'Cover the nursery trays with cloth',
    'The growers closed the exposed passage.',
  ],
  'Dust storm': [
    'bawwaba',
    'Close the outer gate on the dust',
    'The wind has buried the shortcut.',
  ],
  'Ash fall': ['fursha', 'Clean the tray with a soft brush', 'Ash has covered the new paving.'],
  Blizzard: ['thalj', 'Mark the snow line', 'The new crossing is under snow.'],
  'Electrical storm': ['bayt', 'Wait inside the house', 'The crew closed the sky walk.'],
  'Heat wave': ['maa', 'Set out drinking water', 'The midday path has no shade.'],
  'Meteor shower': ['najm', 'Check the star chart indoors', 'The observation bridge is closed.'],
};
const supplies = [
  ['adah', 'tool', 'Prepare the hand tools'],
  ['kharita', 'map', 'Copy the survey map'],
  ['badhra', 'seed', 'Pack seed for the school'],
  ['qumash', 'cloth', 'Cut a piece of shade cloth'],
];
// Fixed producer and destination, independent from a changing weather brief.
// A storm can change the last instruction without erasing work in transit.
export function callSheet(world, site) {
  const a = mix(site.seed + 73) % 4,
    b = (a + 1 + (mix(site.seed + 123) % 3)) % 4;
  const [word, item, label] = supplies[(a + world.id) % 4];
  return {
    ...needs[world.type],
    from: a + 5,
    to: b + 5,
    word,
    item,
    label,
    station: corners[a],
    delivery: corners[b],
  };
}
