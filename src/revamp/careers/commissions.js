import { jobs } from './occupations.js';

// One authored brief for each existing specialism, in the same order. These
// are small tabletop simulations. Measures, routes and schedules are game data.
const steps = (brief, words) => ({ kind: 'steps', brief, words: words.split('|') });
const weigh = (brief, noun) => ({ kind: 'weigh', brief, noun });
const weave = (brief, noun) => ({ kind: 'weave', brief, noun });
const path = (brief, via, end) => ({ kind: 'path', brief, via, end });
const flow = (brief, source, sink) => ({ kind: 'flow', brief, source, sink });
const inspect = (brief, noun) => ({ kind: 'inspect', brief, noun });
const sort = (brief, noun, lanes) => ({ kind: 'sort', brief, noun, lanes: lanes.split('|') });
const agenda = (brief, words) => ({ kind: 'agenda', brief, words: words.split('|') });

const specs = {
  Baker: [
    steps('Prepare the first flatbreads', 'Measure flour|Knead dough|Rest dough|Roll rounds|Bake'),
    weigh('Pack the raisin loaves for the café', 'loaves'),
    agenda('Give each batch an oven slot', 'Pita|Date rolls|Sesame rings|Rye loaves'),
  ],
  Miller: [
    sort('Grade sacks by the mill scale', 'sack', 'Fine|Medium|Coarse'),
    flow('Set the water race that turns the mill', 'Stream', 'Wheel'),
    weigh('Reserve flour for the baker', 'bags'),
  ],
  Cook: [
    steps('Make a bowl of oat porridge', 'Measure oats|Simmer|Stir|Add dates|Serve'),
    agenda('Plan four lunch deliveries', 'Soup|Flatbread|Pilaf|Tea'),
    weigh('Share the rice between serving bowls', 'portions'),
  ],
  'Tea host': [
    steps('Serve the first pot of mint tea', 'Warm pot|Add leaves|Steep|Strain|Pour'),
    inspect('Find the mismatched date plates', 'plate'),
    path('Bring fresh water to a visitor', 'Well', 'Guest room'),
  ],
  Grocer: [
    weigh('Move exactly the requested dry stock', 'sacks'),
    sort('Grade fruit by size for three customers', 'crate', 'Snack|Table|Juice'),
    agenda('Reserve shelf space in delivery order', 'Flour|Raisins|Honey|Dates'),
  ],
  Caterer: [
    weigh('Seat a party using complete tables', 'places'),
    weave('Copy the feast tray layout', 'course'),
    agenda('Agree on a meal service order', 'Tea|Bread|Lentil soup|Fruit'),
  ],
  Beekeeper: [
    inspect('Spot the hives whose lids have shifted', 'lid'),
    path('Link the flower beds with a clover stop', 'Clover', 'Hives'),
    steps(
      'Shape beeswax wraps for the kitchen',
      'Collect wax|Choose cloth|Apply wax|Let it set|Fold wraps'
    ),
  ],
  Farmer: [
    weave('Match the seed plan row by row', 'seed'),
    weigh('Fill the mill delivery from this harvest', 'bundles'),
    agenda('Schedule the next four beds', 'Wheat|Peas|Carrots|Resting bed'),
  ],
  Gardener: [
    steps('Give the new border a start', 'Loosen soil|Sow seeds|Cover|Water|Label bed'),
    weave('Copy the courtyard border', 'flower'),
    path('Plan a walk entirely through shaded squares', 'Canopy', 'Pond'),
  ],
  'Orchard keeper': [
    flow('Carry water to the youngest palms', 'Cistern', 'Palms'),
    sort('Separate the fruit crates by size', 'crate', 'Gift box|Market|Kitchen'),
    weave('Repeat the reed basket border', 'weave'),
  ],
  Irrigator: [
    path('Find a dry route for the water cart', 'Well', 'Village'),
    flow('Bring the channel to the orchard', 'Well', 'Grove'),
    inspect('Spot the pond markers that moved overnight', 'marker'),
  ],
  'Herd keeper': [
    path('Lead the herd around closed grazing land', 'Meadow', 'Barn'),
    flow('Refill the pasture trough', 'Tank', 'Trough'),
    sort('File herd tags in the matching register', 'tag', 'North|Central|South'),
  ],
  'Stable hand': [
    weigh('Put together the feed delivery', 'scoops'),
    inspect('Compare each numbered saddle tag', 'saddle'),
    steps(
      'Prepare a stall for the night',
      'Clear stall|Sweep|Spread straw|Refill trough|Close gate'
    ),
  ],
  'Weather scout': [
    inspect('Find the changes on the cloud chart', 'cloud'),
    weigh('Combine readings from the rain cups', 'marks'),
    path('Deliver a forecast along the sheltered trail', 'Ridge', 'Quay'),
  ],
  Carpenter: [
    weigh('Select boards that span the shelf', 'lengths'),
    inspect('Find the out-of-line door panels', 'panel'),
    weave('Match the table’s inlaid border', 'panel'),
  ],
  Potter: [
    weigh('Pack jars into a shipment by capacity', 'cups'),
    steps('Finish a clay handle in the workshop', 'Shape clay|Form handle|Join|Smooth|Set aside'),
    inspect('Locate the replaced tiles on a vase', 'tile'),
  ],
  Weaver: [
    sort('Grade wool lots by thread count', 'lot', 'Light|Medium|Heavy'),
    weigh('Set aside cotton for the tailor', 'spools'),
    weave('Reconstruct the striped rug pattern', 'thread'),
  ],
  Tailor: [
    weave('Match the scarf pattern on the order slip', 'thread'),
    weigh('Measure a matching length of hem tape', 'lengths'),
    inspect('Find the patches that need new stitching', 'patch'),
  ],
  Builder: [
    weave('Restore the roof tile pattern', 'tile'),
    flow('Connect the model’s timber frame', 'Post', 'Beam'),
    inspect('Mark the finish differences for the client', 'finish'),
  ],
  Upholsterer: [
    weigh('Divide filling between the cushions', 'scoops'),
    inspect('Spot the mismatched curtain rings', 'ring'),
    weave('Copy the guest blanket pattern', 'panel'),
  ],
  Repairer: [
    inspect('Match handles to the original design', 'handle'),
    flow('Align the fittings on the display fountain', 'Tank', 'Spout'),
    steps('Close a loose seam on a cover', 'Mark seam|Match thread|Pin edges|Stitch|Check fit'),
  ],
  Bookbinder: [
    steps('Bind a new notebook', 'Fold pages|Nest sheets|Align spine|Sew|Trim thread'),
    weave('Set the cover inlay to match the endpapers', 'inlay'),
    agenda('Give four volumes time in the press', 'Atlas|Reader|Index|Journal'),
  ],
  Librarian: [
    path('Return a borrowed story to the shelf', 'Desk', 'Stories'),
    sort('Route books using their subject codes', 'volume', 'Maps|Stories|Crafts'),
    agenda('Agree on four collection times', 'Class set|Atlas|Poetry|Glossary'),
  ],
  Scribe: [
    weigh('Match the ink order for the new edition', 'measures'),
    weave('Copy the geometric letter border', 'mark'),
    inspect('Check the register for changed seal marks', 'seal'),
  ],
  Teacher: [
    agenda('Set out a reading lesson for four groups', 'Beginners|Readers|Writers|Review'),
    steps(
      'Prepare a line of handwriting practice',
      'Choose example|Rule page|Copy|Compare|Correct'
    ),
    weave('Recreate the class mosaic', 'shape'),
  ],
  Translator: [
    sort('Route glossary entries by reference code', 'entry', 'Travel|Food|Work'),
    agenda('Sequence the story references for review', 'Opening|Journey|Arrival|Return'),
    inspect('Mark the changed symbols in the print proof', 'symbol'),
  ],
  Archivist: [
    inspect('Compare the seals on two copied records', 'stamp'),
    path('Move a file through the reading archive', 'Index', 'Vault'),
    agenda('Rebuild the register in chronological order', 'Survey|Notice|Request|Reply'),
  ],
  Illustrator: [
    flow('Connect the line drawing into one stroke', 'Ink', 'Edge'),
    sort('Sort colour swatches by tone value', 'swatch', 'Light|Midtone|Dark'),
    weave('Lay out the page border', 'inlay'),
  ],
  Pilot: [
    path('Steer the harbour ferry past the channel marker', 'Buoy', 'Pier'),
    inspect('Find changed signal flags on the horizon', 'flag'),
    flow('Trace an unbroken line through the night chart', 'Beacon', 'Quay'),
  ],
  'Sail maker': [
    weave('Set the stripe order in the sail panels', 'stripe'),
    inspect('Find the missing marks on the patch plan', 'patch'),
    weigh('Select coils for the loft delivery', 'lengths'),
  ],
  Shipwright: [
    weigh('Lay out planks to span the model deck', 'lengths'),
    flow('Connect the model hull from end to end', 'Bow', 'Stern'),
    agenda('Book the dry dock for four boats', 'Ferry|Cutter|Skiff|Barge'),
  ],
  Porter: [
    sort('Assign freight by cargo code', 'box', 'Pier|Warehouse|Market'),
    weigh('Balance the handcart load', 'measures'),
    path('Take a signed delivery to the old warehouse', 'Quay', 'Store'),
  ],
  Guide: [
    path('Show a traveller the valley crossing', 'Spring', 'Camp'),
    inspect('Spot the new trail signs on the summit map', 'sign'),
    agenda('Plan the caravan departure board', 'Porters|Water cart|Riders|Cooks'),
  ],
  Courier: [
    sort('Separate letters by district number', 'letter', 'Harbour|Garden|Old town'),
    weigh('Fit the morning parcels into one basket', 'measures'),
    path('Bring a late letter past the post desk', 'Post desk', 'Home'),
  ],
  Surveyor: [
    weigh('Measure the garden frontage using whole ropes', 'lengths'),
    flow('Link the corner markers around a model house', 'Peg', 'Gate'),
    inspect('Check which boundary markers differ', 'peg'),
  ],
  'Market clerk': [
    sort('Send produce to the correct price table', 'basket', 'Small stall|Retail|Bulk'),
    inspect('Compare the marks on a pair of receipts', 'mark'),
    weigh('Match the value of the sale', 'coins'),
  ],
  Trader: [
    agenda('Plan collection times with four suppliers', 'Grocer|Baker|Farmer|Weaver'),
    weigh('Exchange an equal measure of grain', 'measures'),
    steps(
      'Make a clear agreement at the stall',
      'Ask what is needed|Check stock|Agree price|Exchange|Write receipt'
    ),
  ],
  Medic: [
    agenda('Give visitors a time at reception', 'First visit|Review|Supplies|Records'),
    sort('File clinic slips by their printed desk code', 'slip', 'Welcome|Records|Rooms'),
    path('Lead a visitor through the quiet courtyard', 'Garden', 'Rest room'),
  ],
  Steward: [
    agenda('Allocate the guest house arrival times', 'Courier|Pilot|Teacher|Porter'),
    path('Bring fresh blankets from the linen room', 'Linen', 'Guest room'),
    inspect('Check the room tags before guests depart', 'tag'),
  ],
  Planner: [
    flow('Join a lane between the market and the school', 'Market', 'School'),
    weave('Copy the public hall floor plan', 'tile'),
    path('Walk a new connection through the bus network', 'Square', 'Station'),
  ],
  Coordinator: [
    sort('Send the work crews to their assigned courtyards', 'team', 'West|Central|East'),
    agenda('Share the council room during a busy morning', 'Builder|Teacher|Trader|Guide'),
    steps(
      'Record the council’s agreement',
      'Gather requests|Discuss|Agree terms|Sign record|File copy'
    ),
  ],
  Storekeeper: [
    inspect('Locate the shelf changes after the market', 'box'),
    weigh('Choose complete boxes for a shipment', 'measures'),
    path('Carry a parcel through the delivery yard', 'Scale', 'Gate'),
  ],
};
export const commissions = jobs.map((job) =>
  specs[job.title].map((s, index) => ({ ...s, spec: index, name: job.specs[index] }))
);
