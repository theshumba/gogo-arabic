import {careers} from './guilds.js';

// Each trade has a partner, a work surface and two tools. Tool purchases live
// in the same profession book as the original lunch tin, ledger and satchel.
const catalogue=[
  ['Baker','Turn the mill’s flour into loaves for the morning queue.','Heat','Dough scraper','Oven timer','Warm proof','Bread for the lane','Miller','Bread oven'],
  ['Miller','Grade harvests, drive the mill and protect its dry stores.','Charge','Grain sieve','Mill gauge','Even grind','Full silo','Farmer','Hand mill'],
  ['Cook','Keep breakfast, lunch and supper moving through one kitchen.','Heat','Mixing bowl','Hob dial','Second simmer','Family supper','Grocer','Preserving stove'],
  ['Tea host','Share tea and dates while the courtyard fills.','Focus','Tea strainer','Copper kettle','First pour','Open courtyard','Orchard keeper','Tea counter'],
  ['Grocer','Keep fresh food moving and count what remains.','Supplies','Scoop','Shelf scale','Refill the shelf','Market morning','Storekeeper','Fruit crate'],
  ['Caterer','Plan portions and seat the guests for a shared meal.','Stamina','Serving tray','Insulated carrier','Reserve tray','Courtyard lunch','Cook','Sideboard'],
  ['Beekeeper','Follow blossoms, check the hives and shape the wax.','Focus','Comb guide','Wax mould','Flower trail','Orchard bloom','Gardener','Honey spinner'],
  ['Farmer','Plan sowings, gather grain and give tired beds a break.','Stamina','Seed basket','Soil gauge','Second row','Shared harvest','Irrigator','Seedling tray'],
  ['Gardener','Make room for shade, colour and new growth.','Supplies','Watering can','Shade screen','Deep roots','Garden opening','Beekeeper','Planter steps'],
  ['Orchard keeper','Look after palms and bring good fruit to the stalls.','Stamina','Palm basket','Sorting frame','Ripe cluster','Fruit caravan','Farmer','Potted date palm'],
  ['Irrigator','Connect wells, channels and ponds to the planting beds.','Charge','Channel gate','Water meter','Open sluice','Flood the beds','Surveyor','Irrigation wheel'],
  ['Herd keeper','Lead a herd between grassland and water without losing the trail.','Stamina','Water flask','Herd register','Quiet crossing','Pasture circuit','Weather scout','Basket of fodder'],
  ['Stable hand','Stock the feed bay and prepare saddles for a long ride.','Supplies','Feed scoop','Saddle rack','Fresh hay','Ready caravan','Herd keeper','Woven hamper'],
  ['Weather scout','Turn cloud and wind records into a forecast for travellers.','Focus','Wind vane','Rain gauge','Cloud break','Clear passage','Pilot','Folding map desk'],
  ['Carpenter','Make shelves, fit doors and build tables from local timber.','Charge','Marking square','Bench clamp','Square the joint','Fitted room','Builder','Carpenter bench'],
  ['Potter','Shape clay into storage jars and repair well-used handles.','Heat','Turning board','Glaze palette','Smooth rim','Kiln opening','Irrigator','Potter wheel'],
  ['Weaver','Choose fibres and set the order of the threads on the loom.','Focus','Warp comb','Pattern frame','Even tension','Long tapestry','Herd keeper','Weaving loom'],
  ['Tailor','Match cloth and measurements for the right fit.','Supplies','Chalk wheel','Fitting form','Basting stitch','Festival linen','Weaver','Tailor table'],
  ['Builder','Connect frames and finish a weatherproof courtyard house.','Charge','Spirit level','Site plan','Plumb line','Open house','Planner','Timber rack'],
  ['Upholsterer','Make cushions, curtains and warm covers for the guest rooms.','Supplies','Fabric card','Stretching frame','Soft lining','Guest suite','Tailor','Bolt display'],
  ['Repairer','Give household goods a longer life by finding what has worn out.','Charge','Parts tray','Inspection lamp','Spare fitting','Repair day','Carpenter','Tool chest'],
  ['Bookbinder','Stitch a volume in order and protect its pages.','Supplies','Folding bone','Book press','New spine','Library edition','Scribe','Bookcase'],
  ['Librarian','Shelve books by subject and match readers to borrowed copies.','Focus','Shelf guide','Index cabinet','Cross reference','Reading room','Bookbinder','Book trolley'],
  ['Scribe','Prepare ink and set out letters from greeting to signature.','Focus','Pen case','Writing board','Clean copy','Letters home','Courier','Writing slope'],
  ['Teacher','Prepare a lesson that joins words, written lines and shapes.','Stamina','Chalk box','Geometry set','Worked example','Open lesson','Librarian','Desk'],
  ['Translator','Check the wording and match passages between editions.','Focus','Glossary','Comparison stand','Second reading','Parallel edition','Teacher','Lectern'],
  ['Archivist','File records by date and reunite documents with their owners.','Supplies','Archive folder','Date index','Missing page','Public record','Scribe','Scroll shelves'],
  ['Illustrator','Draw borders, mix colour and balance a page without figures.','Focus','Brush roll','Colour grid','Fine line','Gallery opening','Bookbinder','Display easel'],
  ['Pilot','Guide harbour boats by landmarks and the night sky.','Fuel','Course card','Signal compass','Bearing check','Harbour convoy','Weather scout','Folding map desk'],
  ['Sail maker','Set out canvas panels and follow the ropes through a sail.','Supplies','Pattern chalk','Rope spool','Reef line','New sails','Weaver','Drying line'],
  ['Shipwright','Match boards, inspect seams and keep the fleet in service.','Charge','Plank template','Dock trolley','Dry seam','Fleet launch','Carpenter','Tool rack'],
  ['Porter','Receive, weigh and deliver the cargo on the landing.','Stamina','Cargo strap','Handcart','Balanced load','Empty dock','Storekeeper','Travel trunk'],
  ['Guide','Lead travellers through valleys, summits and caravan stops.','Stamina','Route card','Survey lens','Known trail','Caravan arrival','Weather scout','Map cabinet'],
  ['Courier','Carry letters and parcels to the right addresses.','Fuel','Letter pouch','Route wheel','Short cut','Last delivery','Scribe','Packing table'],
  ['Surveyor','Compare lengths, angles and boundaries before a building goes up.','Charge','Survey rope','Angle dial','Second measure','District plan','Planner','Folding map desk'],
  ['Market clerk','Match price labels, invoices and receipts for the local stalls.','Focus','Tally board','Counting frame','Running total','Balanced books','Grocer','Desk'],
  ['Trader','Match requests to stock and agree clear terms on exchanges.','Supplies','Trade scales','Order register','Spare stock','Full exchange','Porter','Grain hopper'],
  ['Medic','Keep clinic appointments and quiet rooms in good order.','Focus','Appointment book','Supply cart','Quiet interval','Open clinic','Coordinator','Cabinet'],
  ['Steward','Welcome travellers, stock guest rooms and organise departures.','Stamina','Linen basket','Guest ledger','Ready room','Welcome feast','Caterer','Linen press'],
  ['Planner','Connect neighbourhoods with routes, stations and public halls.','Fuel','District map','Layout board','Short connection','Connected streets','Surveyor','Map cabinet'],
  ['Coordinator','Match teams to jobs and agree a timetable that works for everyone.','Focus','Team board','Shift clock','Relief team','Shared effort','Steward','Desk'],
  ['Storekeeper','Organise the stockroom from delivery door to dispatch shelf.','Supplies','Stock slips','Packing bench','Shelf check','Full storehouse','Porter','Shelves'],
];
const rows=Object.fromEntries(catalogue.map(([title,role,resource,tool,instrument,signature,ultimate,partner,bench])=>[title,{role,resource,tool,instrument,signature,ultimate,partner,bench}]));
export const jobs=careers.map((career,index)=>{
  const row=rows[career.title];
  return {...career,...row,index,partnerId:careers.findIndex(c=>c.title===row.partner)};
});
