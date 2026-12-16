const He=[["Food hall",[["Baker","Pack the morning bread","Flatbreads|Fruit loaves|Oven tending","khubz daqiq furn tamr zabib asal"],["Miller","Sort the grain delivery","Grain grading|Stone milling|Flour storage","qamh daqiq mathana tahhan kis hasad"],["Cook","Set out the midday meal","Breakfast|Hot lunches|Evening meals","matbakh wajba ghadaa siniyya qidr milaqa fatur ashaa"],["Tea host","Prepare a welcome tray","Tea service|Date tasting|Guest care","shay tamr dayf siniyya asal maa"],["Grocer","Label the pantry shelves","Dry stores|Fresh produce|Shelf rotation","samaka khubz daqiq tamr zabib asal kis"],["Caterer","Read the courtyard order","Portions|Tray packing|Feast planning","talab siniyya shay dayf wajba fariq"],["Beekeeper","Check the orchard ledger","Hive checks|Flower beds|Wax work","asal sham zahra badhra hadiqa mawsim"]]],["Garden court",[["Farmer","Prepare the planting rows","Sowing|Harvesting|Crop rotation","badhra turab qamh hasad mawsim matar"],["Gardener","Mark out a new bed","Planting|Borders|Shade gardens","nabta zahra hadiqa turab zill birka"],["Orchard keeper","Check the date harvest","Palm care|Fruit sorting|Basket work","tamr nakhla zill salla hasad huzma"],["Irrigator","Trace the water course","Wells|Channels|Pond care","maa bir birka turab wadi matar"],["Herd keeper","Read the pasture notes","Grazing|Water stops|Herd records","qati jamal hisan maa tibn alama"],["Stable hand","Restock the stalls","Feed|Tack|Bedding","hisan tibn maa habl jild kis"],["Weather scout","Update the weather board","Clouds|Rain gauges|Wind charts","sahab matar rih asifa barq raad rutuba"]]],["Workshop",[["Carpenter","Match the timber tags","Shelves|Doors|Tables","khashab najjar lawh bab miqbad tawila"],["Potter","Fill a kiln shelf","Water jars|Clay handles|Mending","tin jarra miqbad shaqq maa islah"],["Weaver","Thread the loom","Wool|Cotton|Patterns","nawl khayt suf qutn sibgh qumash"],["Tailor","Read a fitting slip","Scarves|Alterations|Patches","wishah khayt ibra maqass ruqaa qiyas"],["Builder","Review the house plan","Roofing|Frames|Finishing","bayt saqf bab lawh shaqq khutta"],["Upholsterer","Dress the sitting room","Cushions|Curtains|Blankets","wisada sitar battaniya qumash qutn ibra"],["Repairer","Sort the repair slips","Handles|Fixtures|Seams","islah shaqq thuqb miqbad ruqaa samgh"]]],["Book quarter",[["Bookbinder","Put a volume together","Sewing|Covers|Press work","tajlid ibra ghilaf safha mikbas samgh"],["Librarian","Return a borrowed book","Shelving|Indexing|Loans","maktaba kitab muallif unwan mawdu nuskha"],["Scribe","Copy a formal letter","Ink|Lettering|Signatures","risala waraqa qalam hibr kitaba tawqi"],["Teacher","Arrange the school desk","Reading|Writing|Geometry","madrasa qiraa kitaba tabashir daftar muthallath murabba"],["Translator","Prepare a glossary","Dictionaries|Story notes|Proofreading","mujam kitab qissa muallif safha nuskha"],["Archivist","File the old records","Evidence|Documents|Dates","dalil wathiqa sijill tarikh tawqi ism"],["Illustrator","Lay out the next page","Line work|Colour work|Page design","khatt fursha hibr waraqa mistara safha"]]],["Harbour",[["Pilot","Plot a course","Compass|Horizon|Night routes","shamal janub sharq gharb ufuq najm"],["Sail maker","Check the rigging list","Canvas|Sail repair|Ropes","shiraa qumash habl ibra khayt thuqb"],["Shipwright","Inspect the hull","Planking|Joining|Maintenance","safina lawh khashab islah shaqq rasif"],["Porter","Route incoming goods","Receiving|Weighing|Dispatch","shihna sunduq tard wazn rasif makhzan"],["Guide","Mark the trail","Valleys|Summits|Caravans","wadi qimma wijha tariq rafiq khayma"],["Courier","Plan the next drop","Letters|Parcels|Addresses","tard risala ism bitaqa mahatta wijha"],["Surveyor","Set the boundary markers","Lengths|Angles|Boundaries","qiyas tul watad habl khatt alama"]]],["Town hall",[["Market clerk","Check a receipt","Prices|Invoices|Totals","suq thaman sir fatura majmu dirham"],["Trader","Record a sale","Orders|Exchanges|Terms","talab badil naqd ittifaq shart mizan"],["Medic","Prepare the clinic register","Appointments|Reception|Recovery","tabib iyada mawid intizar siha raha"],["Steward","Allocate a guest room","Arrivals|Room service|Departures","mudif dayf zaair wisada battaniya misbah"],["Planner","Brief the council","Roads|Public halls|Stations","majlis khutta mamarr tariq mahatta bayt"],["Coordinator","Confirm a team meeting","Teams|Timetables|Agreements","fariq khutta mawid ittifaq majlis ism"],["Storekeeper","Check the stockroom","Inventory|Packing|Deliveries","makhzan sunduq shihna kis salla sijill"]]]],N=He.flatMap(([e,t],a)=>t.map(([r,o,s,n])=>({guild:e,district:a,title:r,task:o,specs:s.split("|"),words:n.split(" ")}))),wt=He.map(([e])=>e),bt=[["Baker","Turn the mill’s flour into loaves for the morning queue.","Heat","Dough scraper","Oven timer","Warm proof","Bread for the lane","Miller","Bread oven"],["Miller","Grade harvests, drive the mill and protect its dry stores.","Charge","Grain sieve","Mill gauge","Even grind","Full silo","Farmer","Hand mill"],["Cook","Keep breakfast, lunch and supper moving through one kitchen.","Heat","Mixing bowl","Hob dial","Second simmer","Family supper","Grocer","Preserving stove"],["Tea host","Share tea and dates while the courtyard fills.","Focus","Tea strainer","Copper kettle","First pour","Open courtyard","Orchard keeper","Tea counter"],["Grocer","Keep fresh food moving and count what remains.","Supplies","Scoop","Shelf scale","Refill the shelf","Market morning","Storekeeper","Fruit crate"],["Caterer","Plan portions and seat the guests for a shared meal.","Stamina","Serving tray","Insulated carrier","Reserve tray","Courtyard lunch","Cook","Sideboard"],["Beekeeper","Follow blossoms, check the hives and shape the wax.","Focus","Comb guide","Wax mould","Flower trail","Orchard bloom","Gardener","Honey spinner"],["Farmer","Plan sowings, gather grain and give tired beds a break.","Stamina","Seed basket","Soil gauge","Second row","Shared harvest","Irrigator","Seedling tray"],["Gardener","Make room for shade, colour and new growth.","Supplies","Watering can","Shade screen","Deep roots","Garden opening","Beekeeper","Planter steps"],["Orchard keeper","Look after palms and bring good fruit to the stalls.","Stamina","Palm basket","Sorting frame","Ripe cluster","Fruit caravan","Farmer","Potted date palm"],["Irrigator","Connect wells, channels and ponds to the planting beds.","Charge","Channel gate","Water meter","Open sluice","Flood the beds","Surveyor","Irrigation wheel"],["Herd keeper","Lead a herd between grassland and water without losing the trail.","Stamina","Water flask","Herd register","Quiet crossing","Pasture circuit","Weather scout","Basket of fodder"],["Stable hand","Stock the feed bay and prepare saddles for a long ride.","Supplies","Feed scoop","Saddle rack","Fresh hay","Ready caravan","Herd keeper","Woven hamper"],["Weather scout","Turn cloud and wind records into a forecast for travellers.","Focus","Wind vane","Rain gauge","Cloud break","Clear passage","Pilot","Folding map desk"],["Carpenter","Make shelves, fit doors and build tables from local timber.","Charge","Marking square","Bench clamp","Square the joint","Fitted room","Builder","Carpenter bench"],["Potter","Shape clay into storage jars and repair well-used handles.","Heat","Turning board","Glaze palette","Smooth rim","Kiln opening","Irrigator","Potter wheel"],["Weaver","Choose fibres and set the order of the threads on the loom.","Focus","Warp comb","Pattern frame","Even tension","Long tapestry","Herd keeper","Weaving loom"],["Tailor","Match cloth and measurements for the right fit.","Supplies","Chalk wheel","Fitting form","Basting stitch","Festival linen","Weaver","Tailor table"],["Builder","Connect frames and finish a weatherproof courtyard house.","Charge","Spirit level","Site plan","Plumb line","Open house","Planner","Timber rack"],["Upholsterer","Make cushions, curtains and warm covers for the guest rooms.","Supplies","Fabric card","Stretching frame","Soft lining","Guest suite","Tailor","Bolt display"],["Repairer","Give household goods a longer life by finding what has worn out.","Charge","Parts tray","Inspection lamp","Spare fitting","Repair day","Carpenter","Tool chest"],["Bookbinder","Stitch a volume in order and protect its pages.","Supplies","Folding bone","Book press","New spine","Library edition","Scribe","Bookcase"],["Librarian","Shelve books by subject and match readers to borrowed copies.","Focus","Shelf guide","Index cabinet","Cross reference","Reading room","Bookbinder","Book trolley"],["Scribe","Prepare ink and set out letters from greeting to signature.","Focus","Pen case","Writing board","Clean copy","Letters home","Courier","Writing slope"],["Teacher","Prepare a lesson that joins words, written lines and shapes.","Stamina","Chalk box","Geometry set","Worked example","Open lesson","Librarian","Desk"],["Translator","Check the wording and match passages between editions.","Focus","Glossary","Comparison stand","Second reading","Parallel edition","Teacher","Lectern"],["Archivist","File records by date and reunite documents with their owners.","Supplies","Archive folder","Date index","Missing page","Public record","Scribe","Scroll shelves"],["Illustrator","Draw borders, mix colour and balance a page without figures.","Focus","Brush roll","Colour grid","Fine line","Gallery opening","Bookbinder","Display easel"],["Pilot","Guide harbour boats by landmarks and the night sky.","Fuel","Course card","Signal compass","Bearing check","Harbour convoy","Weather scout","Folding map desk"],["Sail maker","Set out canvas panels and follow the ropes through a sail.","Supplies","Pattern chalk","Rope spool","Reef line","New sails","Weaver","Drying line"],["Shipwright","Match boards, inspect seams and keep the fleet in service.","Charge","Plank template","Dock trolley","Dry seam","Fleet launch","Carpenter","Tool rack"],["Porter","Receive, weigh and deliver the cargo on the landing.","Stamina","Cargo strap","Handcart","Balanced load","Empty dock","Storekeeper","Travel trunk"],["Guide","Lead travellers through valleys, summits and caravan stops.","Stamina","Route card","Survey lens","Known trail","Caravan arrival","Weather scout","Map cabinet"],["Courier","Carry letters and parcels to the right addresses.","Fuel","Letter pouch","Route wheel","Short cut","Last delivery","Scribe","Packing table"],["Surveyor","Compare lengths, angles and boundaries before a building goes up.","Charge","Survey rope","Angle dial","Second measure","District plan","Planner","Folding map desk"],["Market clerk","Match price labels, invoices and receipts for the local stalls.","Focus","Tally board","Counting frame","Running total","Balanced books","Grocer","Desk"],["Trader","Match requests to stock and agree clear terms on exchanges.","Supplies","Trade scales","Order register","Spare stock","Full exchange","Porter","Grain hopper"],["Medic","Keep clinic appointments and quiet rooms in good order.","Focus","Appointment book","Supply cart","Quiet interval","Open clinic","Coordinator","Cabinet"],["Steward","Welcome travellers, stock guest rooms and organise departures.","Stamina","Linen basket","Guest ledger","Ready room","Welcome feast","Caterer","Linen press"],["Planner","Connect neighbourhoods with routes, stations and public halls.","Fuel","District map","Layout board","Short connection","Connected streets","Surveyor","Map cabinet"],["Coordinator","Match teams to jobs and agree a timetable that works for everyone.","Focus","Team board","Shift clock","Relief team","Shared effort","Steward","Desk"],["Storekeeper","Organise the stockroom from delivery door to dispatch shelf.","Supplies","Stock slips","Packing bench","Shelf check","Full storehouse","Porter","Shelves"]],yt=Object.fromEntries(bt.map(([e,t,a,r,o,s,n,i,h])=>[e,{role:t,resource:a,tool:r,instrument:o,signature:s,ultimate:n,partner:i,bench:h}])),S=N.map((e,t)=>{const a=yt[e.title];return{...e,...a,index:t,partnerId:N.findIndex(r=>r.title===a.partner)}}),H={gardening:["Gardening","gardenYield","produce per ripe bed"],cooking:["Cooking","kitchenScraps","compost per hands-on dish"],crafting:["Crafting","workshopYield","workshop yield on first use"],trading:["Trading","shopPremium","coins per shop sale"],learning:["Learning","studyBonus","career XP per commission"],riding:["Riding","travelDiscount","fare discount"],scouting:["Scouting","surveyRange","survey hazard discount"],fishing:["Fishing","surveyRange","survey hazard discount"],care:["Care","careBonus","bond for meeting a need"],industry:["Industry","workshopYield","workshop yield on first use"]},vt=Object.keys(H),Ve=()=>Object.fromEntries(Object.values(H).map(([,e])=>[e,0])),Ct={Baker:"cooking cooking industry",Miller:"gardening industry trading",Cook:"cooking cooking care","Tea host":"cooking gardening care",Grocer:"trading gardening industry",Caterer:"cooking crafting trading",Beekeeper:"care gardening crafting",Farmer:"gardening gardening scouting",Gardener:"gardening crafting care","Orchard keeper":"gardening trading crafting",Irrigator:"industry gardening fishing","Herd keeper":"care riding scouting","Stable hand":"care riding crafting","Weather scout":"scouting gardening fishing",Carpenter:"crafting industry crafting",Potter:"industry crafting care",Weaver:"care gardening crafting",Tailor:"crafting trading care",Builder:"industry crafting care",Upholsterer:"crafting trading care",Repairer:"crafting industry care",Bookbinder:"crafting learning industry",Librarian:"trading learning care",Scribe:"crafting learning trading",Teacher:"learning learning scouting",Translator:"learning scouting care",Archivist:"scouting learning trading",Illustrator:"crafting gardening learning",Pilot:"scouting fishing riding","Sail maker":"industry fishing crafting",Shipwright:"crafting industry fishing",Porter:"trading industry riding",Guide:"scouting scouting riding",Courier:"learning riding scouting",Surveyor:"industry scouting gardening","Market clerk":"trading learning industry",Trader:"trading fishing learning",Medic:"learning care care",Steward:"trading care riding",Planner:"riding industry scouting",Coordinator:"care riding trading",Storekeeper:"industry crafting trading"},ye=(e,t)=>Ct[e.title].split(" ")[t],y=e=>Number.isSafeInteger(e)&&e>=0;function Tt(e){const t=Math.min(10,Math.floor(Math.sqrt(e)));return{rank:t,next:t===10?null:(t+1)**2}}function St(e,t,a){return Math.max(0,Math.floor(a/3)-(e.claimed?.[t]||0))}const Ue=(e,t)=>e.ranks.slice(4*t,4*t+4).reduce((a,r)=>a+r,0);function Rt(e,t){if(!e)return 0;const a=e.completed?.[t]||0,r=Ue(e,t);return a?a>=5&&(r>=20||e.prestige)?2:a>=2||r>=4?1:0:0}function Ke(e,t){const a=Ve();if(e.background===null)return a;for(const[r,o]of Object.entries(e.books)){const s=t[r];s&&s.specs.forEach((n,i)=>{const[,h]=H[ye(s,i)];a[h]=Math.max(a[h],Rt(o,i))})}return a}const Mt=["012 304 210","045 231 140","603 243 713","032 154 203","246 365 416","410 132 530","401 243 102","013 325 421","024 125 420","120 043 354","104 301 205","041 352 504","150 340 510","041 136 230","205 340 520","140 210 352","201 315 405","051 512 410","153 350 425","034 134 230","305 401 254","103 203 405","013 213 510","312 421 514","104 320 654","014 235 451","013 125 320","041 213 534","023 402 520","104 501 210","012 120 354","015 310 243","032 103 452","123 052 325","105 041 450","120 341 432","041 150 340","231 130 532","120 310 241","321 051 421","015 213 340","051 134 230"];function Ft(e,t,a=0){return e.words[Number(Mt[e.index].split(" ")[t][a])]}function Je(e,t){return y(t)&&t<S.length*3&&e[Math.floor(t/3)]?.workshops?.[t%3]?.complete===3}function Pt(e,t){return Array.isArray(e)?Array.from(new Set(e.filter(a=>Je(t,a)))).slice(0,3):[]}function At(e,t){if(!Je(e.books,t))return e;const a=e.shelf||[];return a.includes(t)?{...e,shelf:a.filter(r=>r!==t)}:a.length>=3?e:{...e,shelf:[...a,t]}}const Lt=[["The first ferry","The crew leaves before the bakery opens. Set aside a stack of flat rounds beside the little window.","One deckhand found a crushed round at the bottom. Mark a wider place for the stack on the tray.","The miller has brought two spare boards. Pack a short stack on each so both landings get a share.","Two worn boards now come back across the water before the first ferry.","Wide bread paddle","Dawn crossing"],["A pocket of dates","The teacher wants a loaf that can be shared without a cutting board. Mark a row of fruit pockets.","The end pieces held all the dates. Try a new spacing before the class returns.","One child is away today. Fit a small parcel alongside the class loaf for the walk home.","There is an extra pocket in every class order now.","Date mould","Equal pockets"],["When the brick cools","The tea room wants the last warmth of the oven. Mark the empty stretch after the morning loaves.","A late tray from the next lane took that stretch. Leave room for it on the new card.","The host has two kettles to warm. Match the tray card to the marks on the brick.","The host still taps the warm brick twice on the way past.","Brick gauge","Borrowed warmth"],["A stripe on each sack","Three farms use the same plain sacks. Help the youngest porter recognise the grain at the door.","A splash has blurred the ink on one tag. Check the sample against the sorting slips.","A neighbour has saved three kinds of ribbon. Give every grade a different woven stripe.","The porter recognises the striped sacks before the cart stops.","Sample scoop","Striped delivery"],["The quiet wheel","The reading class meets below the mill. Reserve a quiet stretch in the wheel’s morning round.","A second class has moved in. The baker can collect twice if you divide the work carefully.","The two teachers have chalked the hours outside. Fit both collections between the lessons.","One wheel mark is still shaped like a little open book.","Wheel marker","Reading hour"],["Flour on the sill","Wind lifted a flour label through the window. Find a place for every open batch under the shelf.","The baker needs the oldest batch first. Arrange the bins so the early labels face the aisle.","A new sack fills the last gap. Make a second row without hiding either date.","The window stays open and every label stays put.","Bin divider","Clear shelf"],["Breakfast on the steps","The early market crew eats on the steps. Arrange a breakfast basket that can sit level there.","The bowls are too wide for the shallow step. Pair each one with a smaller plate.","A porter has built a low tray for the bottom step. Lay out the entire breakfast round.","The first empty bowl comes back with a fresh date in it.","Stacking bowl","First setting"],["The noon queue","The carpenters have a short break. Match the lunch pots to their collection slips.","A late delivery means the rice and stew will reach the counter separately. Keep each pair together.","The last worker takes a meal to the yard. Make a clear spot for the carrier at the end.","The yard now sends its own carrier before the noon bell.","Pot collars","Paired lunch"],["Two places by the door","A traveller asked for a quiet table. Leave room beside the door for the luggage.","The next coach is early. A second traveller needs a place without blocking the aisle.","The two guests have offered to share a dish. Balance the bowls on a single long tray.","The table by the door has two hooks for travel bags.","Twin dish tray","Shared supper"],["Tea above the courtyard","The reader upstairs asked for a small pot. Set the cups so the tray clears the narrow stair.","The reader has company. The second set must travel on the same tray.","Send a third cup for the person carrying the letters. The stair is still just as narrow.","A thin brass rail keeps the upstairs cups together.","Brass tray rail","Upstairs service"],["Three little dishes","Two orchard keepers brought dates for the same counter. Keep the samples apart.","A visitor wants to know which dish came from the shady terrace. Trace its orchard slip.","The keeper has brought a third harvest. Lay out the dishes in their order of arrival.","One small place on the counter is always kept for a new harvest.","Tasting dishes","Orchard flight"],["The shaded seat","A guest with a heavy bundle needs the seat closest to the entrance.","The shadow moves off that seat at noon. Find an open place beneath the upper awning.","A family arrives with two more bundles. Keep their seats together and leave the path clear.","The host has put a woven mat in the spot that stays cool longest.","Welcome board","Shaded welcome"],["The last scoop","Three jars look identical from the counter. Mark a place for each scoop on the rack.","A new helper swapped two scoops. The tally at the bottom of the jars will tell you which.","The new order needs a fourth jar. Rearrange the rack without losing the original marks.","Every scoop now has a little notch that matches its jar.","Pantry measure","Matched jars"],["An apricot morning","The fruit stall received soft and firm apricots together. Sort the morning baskets.","The cook asked for the soft ones first. Repack the front of the stall for collection.","A neighbour saved a shallow tray for the last fruit. Set the baskets where both sellers can reach.","The shallow tray returns every apricot morning.","Slatted basket","Early counter"],["Behind the new tins","Yesterday’s tins disappeared behind today’s delivery. Bring the older row back to the front.","A buyer has reserved half that row. Leave a clear strip between held and open stock.","The storekeeper wants the same arrangement on the high shelf. Copy the labels in order.","The oldest tin can be reached without moving a single neighbour.","Shelf runner","Front row"],["A guest more","One more person has arrived for lunch. Recount the portions before the trays go out.","Two table slips disagree. Check the smaller table first and keep a portion in reserve.","The cook saved a serving for the door attendant. Fit it into the final count.","There is a small covered bowl at the door for the last person on duty.","Portion ring","One more place"],["The tilting carrier","The long tray tips to the left when the porter lifts it. Try a more even arrangement.","The deep dishes are gone today. Use the matching shallow pairs on both sides.","Two carriers must cross the courtyard side by side. Keep the handles clear on their inside edges.","A stripe along the tray reminds each porter which edge to hold.","Carrier frame","Level crossing"],["Seven long tables","The courtyard feast has seven tables and one serving hatch. The first arrivals need a clear route.","One table stands beyond the fountain. Save a separate trip for that side of the court.","The last table seats the helpers. Set a time for their meal before closing the hatch.","The helpers’ table has become the first one laid out each year.","Table register","Courtyard feast"]],xt=[["The painted roofs","The keeper counts each hive from the garden path. One painted roof is missing from the sketch.","A second observer counted a spare roof in the store. Check the chalk shapes against the view from the gate.","The garden class wants a chart it can read without leaving the path. Place every roof on the new panel.","Visitors count the little roofs from a bench outside the rail.","Viewing board","Garden lookout"],["A ribbon of flowers","The gardener wants a line of flowering pots beside the orchard wall. Leave space for the cart.","A shaded corner looked empty from the path. Shift the colour bands towards the gate.","A tray of pale blossoms arrived for the open day. Work it into both ends of the border.","From the gate, the whole row looks like a folded ribbon.","Flower carrier","Blossom ribbon"],["The wax letters","A bookbinder needs matching wax impressions for a row of keepsake covers. Choose an even pattern.","The smaller cover has a narrow spine. Save a short version of the pattern for its edge.","One impression was turned around. Match the new set to the bookbinder’s sample.","There is a pressed flower shape on the back of the last cover.","Impression plate","Library seal"],["The first row","The field beside the school is ready for a planting game. Set one seed marker on each square.","A younger class joins tomorrow. Leave a walking strip through the middle for smaller feet.","The teacher wants the two sides to read as one pattern from the window. Complete the missing row.","The children still call the middle strip their little road.","Row board","School plot"],["The shared wagon","Two neighbouring fields share a wagon. Mark a fair share of space for today’s baskets.","The far field has a late harvest. Leave its marked space clear while the early baskets come in.","The driver can make one last trip. Set the final crates beside the right collection slip.","Two colours of chalk still divide the wagon bed.","Harvest tally","Last wagon"],["The resting square","The village map shows a different crop on every plot. Give the smallest square a resting turn.","The storage shed needs a clear entrance this season. Adjust the plan without losing the rest square.","The neighbouring class has borrowed the plan. Mark the next turn so they can continue it.","The resting square has a removable wooden tile on the planning board.","Season wheel","Turning fields"],["The empty window","A pot fits the baker’s empty windowsill. Match the seedling labels to the narrow tray.","The shutters caught the tallest marker. Bring the little labels forward.","The baker saved a second sill for the school. Lay out the pair so both windows look welcoming.","The baker opens both shutters before setting out the first loaves.","Window tray","Two bright windows"],["A bend in the border","The path around the fountain has a sharp bend. Continue the coloured pots around the corner.","A broken tile has left a wider space on the inner curve. Fit a low pot there.","The far corner needs to echo the first. Set the colours in reverse along the return path.","Visitors follow the colours all the way round the water.","Curve template","Returning border"],["The long shadow","The new shade screen casts a moving line across the nursery floor. Mark the sheltered side.","The keeper has moved the bench. Recheck which trays the screen reaches at noon.","A neighbour wants to read there in the evening. Keep one dry corner clear of the trays.","A low shelf now holds a book at the edge of the shade garden.","Shade flags","Quiet corner"],["The palm labels","The oldest palms have narrow copper labels. Match them to the keeper’s sketch of the terrace.","The wind twisted a label towards the wall. The next palm’s mark will help place it.","The gardener has made a map for visitors. Check every row from the lower path.","The copper marks and the visitor map now agree.","Terrace register","Copper row"],["One patch of colour","A fruit seller wants mixed baskets with one bright patch in the middle. Sort the first delivery.","The fruit at the bottom of the cart is paler. Place it around the outside.","A small basket is going to the tea room. Repeat the arrangement in the space available.","The host can recognise the orchard’s basket from across the room.","Grading mat","Orchard colours"],["The round basket","The new fruit basket has a round base and a square place on the cart. Find a steady arrangement.","The cart turns sharply at the upper gate. Give the basket a second woven corner.","The porter needs a matching lid. Carry the edge pattern over the top.","The lid fits with the two pale corners facing the driver.","Basket rim","Woven corners"],["One well, two lanes","The well stands between two waiting lines. Mark a clear return path for people carrying water.","A cart now stops by the west wall. Move the return path around its wheels.","The two lanes are sharing a second bucket. Match the new turn marks to the well board.","The empty buckets come down one side and full ones leave by the other.","Well marker","Two clear lanes"],["A canal under the steps","The channel on the orchard map stops at a flight of steps. Find the section drawn underneath.","The lower garden has added a side gate. The new branch must still reach the old basin.","The gardener wants both routes marked before the stone covers return. Trace one unbroken line.","Two small blue tiles mark the hidden crossing.","Channel ruler","Underpass"],["The reflected post","The pond tally has one post too many. Compare the keeper’s marks with the edge of the water.","A reflection slipped into the second sketch too. Set the bank markers beside the real posts.","The reading class wants to see the difference. Mount both sketches with their matching labels.","The pond board has two rows now, one for land and one for the reflection.","Bank sketch","Still water"],["A quiet crossing","Two grazing routes meet the orchard path. Mark a crossing that leaves the morning walkers room.","A gate near the shade trees will be closed today. Take the longer route around the lower wall.","A neighbour has opened a broad return lane. Join both paths on the herder’s map.","The board at the crossroads has a different stripe for each lane.","Gate chart","Pasture crossing"],["The second trough","A new drinking place has been marked beyond the first. Check the supply line on the yard board.","One line on the plan runs through a bench. Take it round the edge instead.","The two ends share one storage point. Show the yard keeper where both lines return.","The new trough has its own blue marker by the gate.","Yard diagram","Twin supply"],["The missing line","The keeper has two copies of the morning count. Find the entry that only appears once.","The return slips have arrived in a different order. Match them by their printed marks.","The steward wants a clear record for the next keeper. File both counts beside the date card.","The keeper keeps an empty line at the end for late returns.","Count register","Homeward count"],["The labelled bins","The stable has received three closed feed bins. Place the delivery labels where the keeper can see them.","One delivery slip is tucked under a second label. Separate this morning’s order from yesterday’s.","The storekeeper has sent a matching set of lids. Check each lid against its printed mark.","The store cart now unloads each bin beside its matching colour.","Feed labels","Closed stores"],["A hook for every strap","The tack room has a new wooden rack. Match each returned strap to the shapes on its card.","A spare strap came back with a saddle cover. Give it a marked hook at the end.","The carpenter moved the top row down. Recheck the order before the room opens.","Even the spare strap has a place on the picture card.","Tack card","Ordered hooks"],["The clean corner","Fresh bedding bundles have arrived at the stable door. Keep the clean stock in its own corner.","A porter brought a second stack in a different wrap. Match the coloured bands to the shelf marks.","The last stack belongs in the guest yard. Prepare a clear handover for the evening shift.","The new shelf bands are visible even when the bundles cover the labels.","Bundle straps","Fresh corner"],["A gap in the clouds","The hill class has drawn the morning sky on four cards. Match the cloud edges across the gaps.","A fifth card came from the lower terrace. Find its place beneath the older view.","The teacher wants the two levels displayed together. Mark where the pale band continues.","The observation board shows the hill and the terrace side by side.","Cloud cards","Open sky"],["After the shower","The garden class copied three gauge readings. Arrange the slips beside the correct measuring marks.","One slip gives a running total. Separate the last shower from the earlier reading.","The pilot wants a simple record of the day. Place the morning and afternoon slips in order.","A paper strip by the gauge leaves a space for every shower.","Reading strip","Shower record"],["Ribbons on the ridge","The wind ribbons on the model ridge are turning. Mark the direction shown at each lookout.","The newest drawing faces south. Turn its symbols before adding it to the others.","The pilot asked for the whole ridge on one card. Fit the last line between the two towers.","A tiny cloth knot marks the north corner of the chart.","Direction wheel","Ribbon trail"]],Dt=[["The shelf above the taps","The potter needs a shelf above the wash bowls. Reserve one tall space for the blue jugs.","A second jug is wider than the first. Recheck the spaces against the paper templates.","The little cups need a lower place of their own. Fit a second shelf under the first.","The shelf has a blue line where the tall jugs stand.","Shelf story stick","Room for the blue jug"],["The reluctant door","A cupboard door at the library catches on a rolled map. Find the overlap on the joinery plan.","The map is back in its drawer. Check the narrow gap along the bottom edge.","The librarian has added a handle for small hands. Match its place to the companion door.","The cupboard opens far enough for the largest map to lie flat.","Door template","Quiet opening"],["The longer table","The teacher wants two tables to form one long drawing surface. Match the grain across the join.","A board near the end looks darker. Turn the sample to find its closest neighbour.","A third table has arrived from another class. Continue the pattern across the last join.","The children follow one pale line from end to end.","Grain viewer","Unbroken grain"],["The narrow niche","The kitchen has a narrow recess for a water jar. Match its outline to the clay samples.","The new jar fits the recess, but the lid is wider. Leave a little room on either side.","The cook wants the same shape in a smaller size for the table. Compare the two silhouettes.","A pair of matching blue lids marks the kitchen doorway.","Profile comb","Nested silhouettes"],["The left handle","The tea host carries a pot in the left hand. Move the handle to the other side of the sketch.","A second pot will face the first across the tray. Mirror the curve on its card.","The tray has room for one sugar bowl between them. Keep both handles clear of its rim.","Both pots point inward while the handles face their guests.","Handle former","Mirrored handles"],["Five blue pieces","A decorative dish broke into five pieces on the journey. Match the blue line across the breaks.","An edge piece belongs to another dish. Find it by comparing the small white dots.","The potter has a wall frame ready. Fit the last piece in its place for display.","A pale seam still shows where the painted river once stopped.","Shard tray","River restored"],["The undyed bundle","A shepherd brought wool in three natural shades. Find the soft change between the pale and dark bundles.","The middle bundle is shorter. Arrange the warp cards so its stripe reaches both ends.","The shepherd wants a matching strip for the market table. Repeat the shades on the smaller frame.","Three narrow stripes mark the shepherd’s table every market day.","Wool cards","Natural stripe"],["Thread by the window","The tailor wants a cloth that lets the afternoon light through. Match the lighter cotton sample.","A thicker section has appeared at one edge. Balance the remaining thread cards.","The window beside it needs a second length. Set the same spacing on the wider frame.","Two soft squares of light reach the floor at noon.","Cotton winding frame","Filtered light"],["The interrupted border","A teacher found half a woven border in an old chest. Continue the repeating shapes.","The corner turns the pattern on its side. Read the line from the new edge.","One thread colour is no longer available. Repeat the rhythm with a new centre colour.","The two colours meet at a corner the teacher points out to every class.","Repeat chart","Returning thread"],["Wind at the landing","The ferry attendants need scarves that fold neatly under a coat. Match the narrow hem sample.","The second scarf has a longer edge. Repeat the same spacing without stretching the last shape.","The morning and evening teams want different colours. Finish the paired sets with one shared border.","A tiny double stripe links both shifts at the pier.","Hem guide","Two shift scarves"],["The growing sleeve","A school coat needs a little more room at the cuff. Match the folded allowance to the order.","The second sleeve has already been altered. Work from that cuff to keep the pair even.","The family wants the old braid saved. Place it across the new cuff without hiding its edge.","The old braid travels home on a coat with another season in it.","Cuff ruler","Room to grow"],["A patch from home","A traveller saved a square of cloth from home. Match it to the gap on a favourite bag.","A faded fold runs through the middle of the square. Line it up with the bag’s side seam.","A second little gap appeared beneath the handle. Fit the last scrap without covering the first.","Two scraps of home now travel on the outside of the bag.","Patch window","Travelling patch"],["The roof model","The council wants a coloured model of the reading pavilion roof. Set the first row of tiles.","An open section is meant to let in light. Leave its outline clear on the second row.","The model will face the street from the other side. Carry the colours around the back.","Visitors can look straight down through the opening into the tiny reading room.","Model tile rack","Open roof model"],["A frame in the square","The exhibition square needs a display frame. Join the marked corners on the planning table.","The map beside it is wider than expected. Leave a larger central opening.","The council has added a second panel. Tie the two outlines together on the model.","Two maps fit in the frame with a clear strip between them.","Corner jig","Double frame"],["The last strip of blue","An unfinished row of blue tiles ends beside the doorway. Find the missing border pieces.","A repair has changed the corner pattern. Compare it with the opposite door.","The owners saved one bright tile for the very end. Mark its place just above the threshold.","A single bright square shows visitors where the border starts.","Border gauge","Blue threshold"],["A cushion with a corner","The seat in the reading room turns a corner. Fit two cushion shapes to the angled plan.","One reader asked for a smaller cushion near the window. Rebalance the remaining spaces.","Join the two fabrics with a narrow band that follows the bend.","The book club calls that bend the quiet seat.","Cushion form","Reading corner"],["Curtains for the stage","The school has a little stage between two pillars. Match the curtain folds to the opening.","A tall book stand now sits by the right pillar. Move one fold clear of it.","The pupils want a short curtain for the front table too. Repeat the edge on the small sample.","The last fold stops just beside the open book.","Pleat card","Stage opening"],["The blanket chest","The guest house has a shallow chest for blankets. Find a fold that fits its outline.","The steward needs two sizes visible at a glance. Change the edge colour on the smaller fold.","A spare blanket must lie on top. Repeat the wide border across its visible corner.","The steward can tell the sizes without unfolding a single blanket.","Folding board","Visible corner"],["The old drawer pull","The archive has one loose drawer pull and a tray of similar fittings. Find the matching outline.","A small brass mark on the back links it to the middle cabinet. Check the neighbouring pulls.","The archivist wants a drawing kept with the spares. Trace the correct pair on the file card.","A little brass outline now labels the drawer of spare parts.","Fitting stencil","Cabinet match"],["The tilted sign","A stall sign hangs at an angle on the model street. Match the two hanging points on its plan.","A second sign takes the lower opening. Leave a gap between the two outlines.","The stallholder wants both signs to face the morning queue. Turn the display on the model.","The words on both signs can be seen from the end of the queue.","Display square","Double sign"],["An opening in the lining","The courier found a gap in a letter pouch. Follow the line of the old seam across the cloth.","A second row of stitches belongs to the inside pocket. Keep that opening clear.","The courier has saved a strip of matching lining. Use it to complete the pocket edge.","The smallest letters no longer disappear into the lining.","Seam tracer","Pocket kept open"]],Wt=[["Pages before covers","The school has sent a bundle of folded stories. Match the fold marks before the covers go on.","A page from the middle was tucked into the first fold. Follow the little corner numbers to return it.","The teacher saved a blank fold for new endings. Place it between the last story and the cover.","The blank pages hold three different endings already.","Fold cradle","The open ending"],["The cover that opens flat","The map seller needs a cover that opens across a whole table. Set the two boards on the sample.","The map is wider along the river. Move the fold away from that blue line.","A small key must sit inside the front cover. Keep it visible when the map is open.","The river runs straight across the fold into the next district.","Cover square","River spread"],["The patient press","Three neighbours share one book press. Reserve a turn for the smallest volume.","The largest book is taking a second turn. Rearrange the remaining work without losing a place.","The last book is a gift for an evening visitor. Fit it into the collection timetable.","The press has a sliding name board with a place for every turn.","Press timer","Evening edition"],["The low shelf","A young reader cannot reach the story books. Move the first row to a lower shelf.","The longer tales fill two volumes. Keep each pair together as the row grows.","The reader has drawn a picture for the shelf end. Make a space for it beside the first book.","A small picture of a courtyard marks the shelf that children can reach.","Shelf guide tabs","At hand"],["A name in two places","The same storyteller appears under two spellings in the index. Find both printed cards.","A third card lists the title instead. Match it to the same shelf mark.","The translator suggests a reference from one spelling to the other. Place it where either search begins.","Both drawers now lead a reader to the same blue volume.","Reference slips","Two ways in"],["An extra afternoon","A reader needs one more afternoon with an atlas. Check the waiting list for the next opening.","Another reader needs only a single page. Fit a short visit between the two loans.","The courier can return the atlas at sunset. Place the return card in the right slot.","A little afternoon square appears on the atlas calendar each week.","Return clock","Shared atlas"],["The pale line","A copy of the market list has a faded first line. Match the remaining marks to the ink card.","The second copy uses a darker heading. Set aside a sample for the heading alone.","The clerk wants both copies legible under the counter lamp. Compare the final pair.","Two ink marks at the top tell the next copyist which sample to use.","Ink sample tray","Twin headings"],["A long name","A family name reaches the very edge of a narrow notice. Plan the spaces on a practice strip.","A second name must sit beneath the first. Keep the start of both lines aligned.","The notice is moving to a wider frame. Centre the pair while keeping their shared edge.","Two generations read their names on the same board.","Line guide","Names together"],["Room to sign","The council clerk needs one empty space below each section of a record. Find the missing spaces.","The second section runs long. Mark an extra line without covering the closing words.","A witness has asked for a larger blank box. Recheck the spacing on the clean copy.","The finished sheet has three clear places for people to sign themselves.","Margin frame","Clear signature spaces"],["Reading under the stairs","Two groups share a small reading corner. Give the early readers time to finish their page.","One reader follows a line more slowly. Make a longer slot before the next group arrives.","The librarian has lent a second copy. Give both groups a final turn reading together.","Two copies now live in the basket under the stairs.","Page pointer","Shared page"],["The chalk route","The class left a line of chalk boxes unfinished. Continue the order shown on the teacher’s card.","A left-handed pupil wants room at the other end of the bench. Make a second starting place.","The class has chosen a word for the door. Arrange the final practice slips beneath it.","There is a piece of chalk at both ends of the bench.","Chalk guides","Both ends of the board"],["A square from triangles","The class is building a large square from paper triangles. Fill the first corner.","A pupil has turned one triangle the other way. Complete the mirror pattern beside it.","Hang the finished square beside a second one with the colours reversed.","The pupils point out new little squares whenever the papers turn.","Shape tiles","Mirror square"],["A word beside a word","A newcomer wants a small list of market words. Match each entry to a shelf label.","Two labels belong to the same counter. Leave room for a note between them.","The grocer wants an index at the back. Group the words by where a visitor will find them.","The grocer lends the folded list to visitors at the gate.","Gloss cards","Stall glossary"],["One tale, two tellers","Two storytellers remember a courtyard differently. Leave space for both accounts beside the map.","A younger listener remembers a third detail. Place it after the part both tellers agreed on.","The teacher wants the notes read in the order they were heard. Build a new reading timetable.","Two short notes still disagree about the colour of the gate.","Narrator tabs","Parallel accounts"],["A missing market day","A translated notice lists six days where the original has seven. Match the lines side by side.","The last line was folded behind the page. Place it before the closing remark.","The stallholders need a clean copy for each entrance. Compare the new notices once more.","The notices agree even on the half day at the end.","Comparison frame","Seven day notice"],["The source of the map","An old road sketch came without a label. Check its margin marks against the archive index.","Two sketches have the same date. Find the little line that distinguishes the later copy.","The reader wants to see the evidence. Display both marks beside the map without guessing a maker.","The display still leaves a blank where the maker’s name would go.","Margin lens","Source trail"],["The long drawer","A rolled street plan has returned to the wrong room. Find the route to the long drawers.","A trolley blocks the usual aisle. Use a side passage wide enough for the roll.","The plan arrived with a second sheet. Put the two records in adjacent spaces on the shelf map.","The paired drawer labels now show the full width of the street.","Roll cradle","Two sheet return"],["Before the bridge","Three street views show the same bank at different times. Order them by their written dates.","One label gives a season instead of a day. Place it only as closely as the record allows.","A fourth view shows the finished bridge. Add it to the timeline with the original label.","The wall still has a broad space for the picture with no exact day.","Date tabs","The bridge timeline"],["The line through the garden","The gardener wants a drawing of the path from the gate to the fountain. Join the marked bends.","The route passes behind an orchard wall. Leave a gap in the visible line there.","The teacher has requested a second version with the hidden section dotted in.","Two plans explain why a path can disappear and still reach the fountain.","Tracing frame","Hidden path"],["The colours at dusk","The weaver needs the evening colours of the harbour. Arrange the sample cards from light to dark.","The lamps have come on. Find a warm card to place beside the cooler water.","The cloth sample is smaller than the painting. Keep just the strongest pairs in the last strip.","A narrow band of harbour light runs along the edge of the cloth.","Pigment cards","Harbour palette"],["A page for the well","The village guide needs a diagram of the well. Keep the picture clear of the main text.","A second paragraph arrived from the keeper. Fit it beneath the caption.","The index needs a tiny version of the same diagram. Reduce it to the essential shapes.","The guide opens with a blue circle that reappears on the final page.","Page grid","Blue circle index"]],Bt=[["North on the wall","The travel hall has a model harbour turned towards the doorway. Match the compass card to its shape.","A visitor is reading the model from the other side. Give the far edge a second direction marker.","The class wants to trace a trip between the model islands. Connect their marked stops in order.","The model can be read from either side of the room.","Compass overlay","Twin bearings"],["The low horizon","A landscape strip for the harbour room has a break in its skyline. Find the missing section.","An old sketch shows a tower that has since moved. Match the other outlines first.","The keeper wants to show how the view changed. Fit both tower cards above the shared horizon.","Visitors slide the old skyline across the new one to compare them.","Skyline frame","Two horizons"],["Lights on the model","The evening class is building a line of lamps for the tabletop harbour. Match the first light pattern.","Two lamps have swapped places on the model. Restore the line from the painted card.","The last lantern belongs by the model warehouse. Carry the pattern around the corner.","A ring of little lights marks the evening lesson table.","Lamp strip","Evening circuit"],["The broad panel","The harbour stall has ordered a canvas shade. Join the narrow sample strips into a broad panel.","A wall hook sits behind the cloth. Leave a small opening in the sample pattern.","The tea stall wants a shorter shade next door. Continue the stripes over its edge.","The two shades make one long band across the harbour wall.","Panel template","Harbour stripe"],["A small triangle","A display sail has a triangular gap in one corner. Find the spare cloth with the same weave.","The first sample sits across the old border. Turn it until the lines run together.","The school has sent a second miniature sail. Fit the remaining triangle to its display board.","The small patch and the large one share a single stripe.","Canvas lens","Companion patch"],["The basket of coils","The market needs cord for the cloth display. Divide the labelled coils between two stalls.","One stall has added an extra rail. Recount the shorter coils before the doors open.","The last length is going to the school model. Save it beside its matching order card.","The coil basket has a separate pocket for short ends.","Cord measure","Last coil"],["A hull for the hall","The town museum wants a model boat. Match the miniature plank shapes to its paper outline.","Two planks belong on opposite sides. Pair them by their curved ends.","The model will sit above a mirror. Complete the pattern underneath as carefully as the top.","The hull is visible twice in the low glass case.","Model planks","Mirror hull"],["The joining table","A school boat puzzle has lost its middle piece. Connect the outlines on the carpenter’s table.","One end is from a different set. Match the grain across the middle first.","The teacher wants room for a removable deck. Draw its opening on a spare card.","Pupils lift the little deck to see how the pieces meet.","Joint cards","Lift away deck"],["The dock timetable","The paint bench at the model boat club has three waiting hulls. Make a turn for each owner.","An exhibition opens this afternoon. Move the display boat into the morning slot.","The youngest modeller needs a shared turn with a teacher. Find the time both can attend.","The last line on the timetable now leaves room for a learner.","Booking slate","Open dock"],["Which door?","Two vendors share a receiving yard. Sort the delivery notes by the mark above each door.","An unmarked crate has a letter tucked beneath its strap. Compare the address with the open orders.","The last delivery covers both stalls. Split the receipt into two matching records.","Every delivery slip carries a sketch of the right door.","Receiving stamps","Doorway marks"],["The empty handcart","The scale has counted the handcart with the goods. Find the reading for the empty cart.","A second cart has a different tray. Pair each reading with its own delivery.","The market clerk needs the total for the goods alone. Bring the corrected slips together.","Two little cart outlines now appear above the ledger columns.","Cart tally","Clear weight"],["Across the crowded yard","A tall parcel needs a route through the dispatch yard. Leave the low arch for smaller baskets.","The usual passage has filled with empty carts. Find a longer way beside the wall.","The receiver has moved to the next gate. Extend the chalk line to the new meeting place.","A chalk line along the wall still guides the tallest parcels.","Yard pass","Upper gate"],["A name for each bend","The valley class marked three bends on a cloth map. Follow the names in their notebook.","A path behind the orchard was renamed. Place the old and new labels beside each other.","The class is returning from the far end. Trace the names in the opposite order.","The map has two sets of labels facing opposite ends of the table.","Valley index","Homeward names"],["The distant ridge","A visitor drew the hills from the courtyard. Compare the high points with the teacher’s panorama.","The drawing was made from a lower seat. Match the broad ridge before the smaller details.","Another class has sent a second view. Place it beside the first with the same peak in the middle.","The paper ridge now wraps around the classroom corner.","Peak viewer","Shared summit"],["Three rest stops","The caravan has reserved three courtyard stops. Leave space on the board for a water delivery.","The first group arrives later than planned. Move the welcome tea without losing the midday break.","A second guide joins at the final stop. Reserve a handover before the group leaves.","The two guides share a route card folded into three sections.","Stop register","The third courtyard"],["The blue envelope","Two blue envelopes have arrived for the same street. Match the house marks to the delivery slips.","A third envelope belongs to a shop above one of the houses. Add a separate upstairs label.","The scribe has brought a return letter. Put it in the bundle heading back towards the square.","The upstairs shop now has an envelope mark beside its door.","Letter sorter","Separate upstairs round"],["The light parcel","The market clerk has three parcels for a small carrier. Arrange the slips by their printed weights.","A roll of cloth is travelling with them. Leave a space long enough for its label to stay visible.","One parcel is to be collected at the first gate. Place its number at the top of the pile.","The carrier has a clear slot for the next parcel to come out.","Parcel cradle","First off the cart"],["The courtyard behind the shop","A delivery address names a courtyard hidden behind the market. Start at the letter box by the arch.","There are two arches with the same tile. Match the side door to the number on the slip.","A second household shares the courtyard. Draw both short branches on the return card.","The return card shows one long lane ending in two doors.","Address fan","Hidden courtyard"],["The missing span","A cloth plan of the square is too long for the desk. Match its two measured sections at the fold.","The narrow strip overlaps both sections. Count that part only once.","The planner wants the whole span on a single card. Place the corrected marks in order.","A dotted strip shows where the two measurements meet.","Folding measure","One clear span"],["The turning stair","A small model stair turns between two floors. Join the direction marks on its landing.","The upper floor is drawn upside down. Rotate the two cards until the openings match.","A pupil wants to follow the stair from above. Trace the same turn in reverse.","The landing model turns over to show the view from either floor.","Corner dial","Both views"],["The garden line","The school has two copies of a garden plan. Find where their dotted borders stop agreeing.","One drawing includes a new bench. Check the line against the older tree marks.","The gardener would like both versions on the wall. Mark the differences without erasing either one.","Two colours on the garden map keep the old and new lines visible.","Overlay sheet","Garden comparison"]],qt=[["A price in the shade","At noon the light hides the chalk on the fruit stall. Copy the price cards for the shady side.","The crate of half baskets has been moved alongside the full ones. Add a small basket mark to the right card.","A visitor at the back cannot read the marks. Place each sample basket above its own card.","Empty market baskets hang from the awning like a second price list.","Basket stencil","Two sizes in plain sight"],["Two slips for the ferry","A ferryman buys lunch for both crossings. Make a second copy of his order for the return crew.","Water has blurred the bottom of the copy. Compare its last line with the stall book.","The clerk brought a folding case. File the morning bills on one side and the return bills on the other.","A folding case on the ferry keeps the two crews’ bills together.","Twin receipt book","Return copy"],["The empty crate","Every stall sends a wooden crate back at dusk. Count the full crates separately from the empties.","The porter has already carried some empties to the gate. Add his slip to the tally.","One cart is staying for the evening market. Close the day with its load still on the square.","A chalk drawing of a cart now holds a place for late returns.","Crate counter","Square at dusk"],["The last roll of blue","Two tailors share a roll of striped cloth. Leave each a card for their part of the order.","One tailor has sent a shorter measure. Mark the new strip still available on the roll.","A pupil needs a sample of every stripe. Fit the sample inside the cloth left over.","A narrow strip of blue now hangs in the sewing school.","Cloth order reel","Last stripe"],["A place for old jars","An orchard stall exchanges empty jars for clean ones. Arrange a place for the returns.","The small jars keep sliding behind the tall ones. Set out a shallow tray at the front.","The potter has collected a crate. Mark the new count before the orchard cart arrives.","A shallow tray at the orchard stall fills before the tall shelf does.","Jar exchange tray","Empty glass"],["A promise in chalk","A school needs its first box of chalk before assembly. Copy the agreed hour onto the order.","The school door is being painted. Match the new delivery entrance with the teacher’s note.","The school wants a standing order. Save the hour and the new entrance on one card.","A chalk square by the side gate marks the place where school orders arrive.","Terms folder","Side gate agreement"],["The quiet hour","The waiting room is quiet just before the first coach. Reserve that hour for a visitor who asked for it.","A bus arrives earlier on market day. Find a second clear space on the calendar.","The receptionist has made two day cards. Hang the market card beside the ordinary one.","The desk keeps one quiet hour even on market day.","Appointment wheel","Room before the coach"],["Finding the blue desk","A new visitor followed the wrong blue arrow at the hall. Put the welcome cards under the correct sign.","There are two blue desks. Match a second symbol to the one nearest the courtyard.","The painter wants to repeat the symbol on the door. Check the sign from the gate.","A blue square at the gate repeats on the welcome desk.","Welcome card rack","Courtyard welcome"],["The chair by the window","Visitors in the rest room have asked for a little reading shelf. Choose a place beside the window seat.","The curtain brushes the proposed shelf. Try the other side of the chair on the room plan.","The librarian brought a box for finished books. Give it a place on the way out.","A small return box sits by the rest room door.","Reading room plan","Window library"],["One key still out","Two groups reach the guesthouse together. Prepare a rail of room keys in arrival order.","A guest has taken a key on a walk. Leave that hook open until the walker returns.","The walker brought a spare loop for the rail. Put the late key where the night host can find it.","A loop of green thread marks the late key at the guesthouse.","Room key rail","Green loop"],["Breakfast in the court","Set out a guesthouse breakfast run ending at the table under the fig tree.","A laundry cart fills the covered passage. Take the short way past the fountain instead.","The last tray has a second cup. Reserve an empty hand for the courtyard door.","Two cups now wait on the fig tree table every morning.","Breakfast trolley","Last courtyard tray"],["Sent on after the coach","A woven bag is still on the luggage shelf. Compare its label with the morning departure slips.","Two bags carry the same initials. The night host remembers a patch of yellow cloth.","A note from the owner has arrived. Set the bag aside for collection at the front desk.","A strip of cloth on each slip now helps guests recognise their bags.","Luggage tag board","Yellow patch"],["The street that bends","A date palm stands in the middle of the new street model. Sketch a curve around it.","The grocer’s cart will need space to turn. Refine the inside curve on the plan.","The children want a shady walk. Trace a footpath on the palm side of the bend.","A long curved path follows the shade of the old date palm.","Street curve set","Palm bend"],["Four doors for a hall","The public hall hosts a handwork fair. Arrange the stalls around four open doors.","The weaver has a wider frame than expected. Swap two spaces without closing a door.","A teacher wants to show the finished cloth. Set aside a central space for the display.","The centre of the hall stays clear for one large piece of local work.","Hall layout tiles","Open centre"],["Platforms in the rain","A rain shower left passengers searching for cover. Mark the covered walk between platforms.","One sign is hidden from the seats. Place a second sign on the drawing where waiting travellers can see it.","The porter brings a model trolley. Trace a route to the same shelter for the luggage.","A painted line leads from the baggage desk to the covered walk.","Platform tracing sheet","Covered change"],["The missing table","Two groups have volunteered to set up the same table. Match each group to an open task.","A visitor has offered a folding table. Give the new space to the people waiting with samples.","The hall is full. Assign the last shift to the group that can stay and pack up.","A spare table sign has a permanent hook by the volunteers’ door.","Volunteer clips","Everyone has a place"],["Between two whistles","The runner from the quay needs to make both handovers. Mark a gap between the shifts.","The first ferry now comes in later. Slide the quay duty along by one space.","The runner has a substitute on market day. Put the second name into the right gap.","A blank line on the rota gives each runner time to cross the square.","Handover clock","Time to cross"],["Half of the wall","The school and the garden club both want to use the same wall. Mark the space each agreed to share.","The garden club has drawn a tall plan. Turn the dividing line so it fits.","Both groups want a heading. Save the top strip for a title they can share.","A single heading stretches across the school drawings and the garden plan.","Noticeboard pins","Common heading"],["A third box of cups","The shelf book records two boxes of cups. Find a space on the list for a third box just returned.","The third box contains saucers too. Split the count before printing the shelf label.","The tea host has taken one matching set. Check both rows against the shelf again.","Two neat rows on the shelf card keep the cups and saucers together.","Stock card ruler","Matching sets"],["The parcel that rattled","A box of wooden letters rattles on the trolley. Lay the blocks out on a packing mat.","The teacher ordered a second set in smaller type. Reserve a separate opening for each size.","The messenger has a shallow case. Place the two sets side by side under one cover.","The school uses the packing mat as a place to sort its letters.","Letter packing mat","Quiet parcel"],["Through the back lane","The front gate shuts during the street fair. Prepare an afternoon delivery route along the back lane.","A row of stalls reaches the lane. Trace a detour past the old water trough.","The last order is for the stallholders themselves. Make the fair the final stop.","On fair days a handcart comes out of the back lane with the last delivery.","Detour board","Fair day circuit"]],Ot=[...Lt,...xt,...Dt,...Wt,...Bt,...qt].map(([e,t,a,r,o,s,n],i)=>({id:i,title:e,requests:[t,a,r],outcome:o,tool:s,capstone:n})),Gt=(e,t)=>Ot[e.index*3+t],Nt=`
W Divide the morning dough|Ferry portions|Count the rounds|First knead
P Press the flat rounds|Window samples|Read the flour marks|Turn the paddle
L Clear a wider tray|Reserve a landing|Trace the rim|Lift without sliding
F Restack the hot bread|Short stack price|Read the layers|Dawn turn
M Set out two boards|Two crew tickets|Compare board space|Pair the paddles
S Line up fresh batches|Early fare|Log the baking order|Catch the bell
D Match the ferry clock|Late collection|Read the departure dial|Time a double batch
R Turn the bread baskets|Returnable baskets|Mark the ferry side|Swap the loads
C Stamp both wrappings|Crossing receipt|Check window seals|Fold and press
W Balance the last load|Shared crossing|Count spare rounds|Final carry

P Mark the fruit pockets|Class portions|Compare the dents|Press at intervals
W Spread the dates|Date allowance|Count each pocket|Fill both ends
M Stagger the fruit rows|Sharing squares|Trace a centre line|Fold in pairs
L Leave a parcel space|Home portion|Record absences|Slide a strip aside
F Fold a little packet|Wrap to take away|Read the folds|Tuck each corner
S Sort the date trays|Second tray order|Index mould sizes|Set a fruit line
D Turn the loaf moulds|Rotating samples|Read the mould dial|Quarter turns
C Print the sharing marks|Class label|Note missed marks|Repeat the imprint
R Fit the end pieces|Extra end slice|Match the seams|Turn the loaf tin
W Share the last crumbs|Absent pupil card|Check the totals|Finish together

D Reserve the warm brick|Tea room booking|Read the heat card|Last oven turn
L Place a late tray|Carryover order|Trace a clear slot|Slide between loaves
S Queue the oven cards|Second sitting|Record a delay|Leave a pause
M Set kettle spaces|Double tea order|Compare the bases|Pair the trivets
P Match the brick marks|Host receipt|Check the clay stamps|Tap the brick
W Split the tray load|Half tray fee|Read the tallies|Stagger collections
R Turn the timer discs|Extended slot|Follow the dial|Reset between trays
C Flag the empty tiles|Spare place|Map residual marks|Keep a clear strip
F Stack tomorrow’s cards|Reserve the close|Compare the shifts|Wind down
D Set the closing dial|Final kettle|Read the last hour|Pass the warmth

S Line up the sacks|Farm tickets|Read the grain slips|First unloading
C Recover a blurred mark|Sample exchange|Match the ink edges|Press a clean label
R Compare the grain trays|Grading counter|Trace each origin|Rotate samples
M Lay out three ribbons|Ribbon allowance|Sketch the stripes|Turn the swatches
P Mark a woven grade|Porter’s tag|Note stripe spacing|Repeat a border
W Share the sample grain|Small sample price|Count scoopfuls|Level the scoop
D Turn the grade dial|Grade change|Compare the windows|Lock the reading
L Fit a new sack|Late grain|Mark an open bay|Shift the line
F Fold the sample wraps|Sample return|Read the fold code|Reverse the pile
S Group by farm stripe|Collection slips|Audit ribbon colours|Load by grade

D Set the quiet period|Class booking|Read the wheel marks|Pause at the book
W Divide the mill run|Two collections|Count open lots|Split a turn
S Order the flour carts|Baker’s docket|Map the queue|Clear before class
P Stamp the lesson cards|Quiet hour credit|Check the chalk marks|Press between lines
L Leave two class spaces|Second class booking|Record the breaks|Hold the gate
R Turn the mill tokens|Shared wheel time|Read the work ring|Make a short pass
C Mark the silent turns|Unused slots|Trace the marked arc|Pause twice
M Arrange the pickup board|Cart exchange|Compare the arrivals|Time two visits
F Restack the shift book|Afternoon orders|Check reversed pages|Open on time
D Reset the reading clock|Teacher’s copy|Mark the next class|Leave a quiet close

L Rescue the sill label|Shelf lease|Sketch the bin plan|Clear the window
S Present older flour|First batch sale|Read packing dates|Start at the aisle
F Stack the sealed bags|Batch return|Compare label heights|Swap the top row
M Open a lower row|Extra bin space|Draw both shelves|Fit the divider
C Check the facing labels|Aisle receipt|Record hidden marks|Turn each sack
W Portion the loose flour|Partial lot|Read tin counts|Level each bin
P Press the lid cards|Storage tag|Check flour grades|Mark one face
D Turn the date rings|Dated reserve|Index early lots|Reset after pickup
R Rotate spare dividers|Bin exchange|Track storage places|Open a bay
L Clear the last gap|Window stock|Map the new row|Close the shelf

W Balance a breakfast basket|Early market meal|Read the step heights|Fill the base
R Pair bowls with plates|Small plate extra|Compare the rims|Turn the pair
L Place the shallow bowls|Front step service|Measure tray room|Slide a plate
M Set the bottom tray|Porter’s breakfast|Trace a level row|Fit two settings
S Order the market baskets|Step collection|Read stall names|Serve by stall
F Restack the breakfast bowls|Dish return|Count matching sizes|Nest from wide
P Stamp the basket lids|Covered breakfast|Check the stall marks|Press each cover
D Set a breakfast round|Early sitting|Read market hours|Stagger the pots
C Mark the open places|Latecomer’s plate|Note empty settings|Keep a spare bowl
W Share the fresh dates|Last bowl bonus|Tally fruit portions|Finish the tray

S Match pots to tickets|Yard collection|Read the order rail|Start the lunch line
R Turn the stew collars|Stew portion|Compare pot bands|Pair hot dishes
L Reserve the rice space|Split collection|Mark the first carrier|Leave a gap
M Match the meal pairs|Two dish lunch|Check paired slips|Slide trays together
W Fill the yard carrier|Last worker’s share|Count ladles|Balance the handles
P Stamp the filled orders|Noon receipt|Identify open orders|Keep the line moving
D Time two collections|Short break order|Read the yard clock|Ring for pickup
C Check the carrier lids|Carryout ticket|Inspect the top marks|Finish both sides
F Stack the return trays|Carrier return|Read the return list|Clear one end
S Reopen the counter|Afternoon collection|Sort late tickets|Call the next table

L Reserve luggage space|Quiet table|Sketch the door swing|Leave an aisle
M Seat a second traveller|Coach special|Compare the seat plan|Arrange the ends
C Mark the clear aisle|Aisle table|Check the path|Fold an empty place
W Fill the shared bowls|Supper for two|Count the sides|Serve evenly
R Turn a long tray|Combined order|Trace the tray corners|Change the carry
S Arrange evening dishes|Table sequence|Read the supper cards|Time the courses
P Mark the travellers’ bags|Bag check|Record bag loops|Hang at each end
D Set the coach dial|Late arrivals|Read the stop time|Time the last pot
F Fold the door cloths|Fresh settings|Match cloth edges|Close the corner
L Clear a hook for each bag|Luggage receipt|Review free places|Let the door open

M Set cups for the stair|Upstairs tea|Sketch the stair turn|Keep inside the rail
L Add a second saucer|Tea for company|Read the tray edges|Carry two cups
R Turn the little pot|Small pot service|Compare handle sides|Round the corner
W Share a third cup|Letter carrier’s tea|Read the fill lines|Balance the tray
C Fit the brass rail|Tray deposit|Check the rail marks|Align both ends
F Stack the tea cloths|Linen allowance|Read fold positions|Tuck under the pot
P Stamp the stair cards|Floor ticket|Match room stamps|Press and pour
D Time the reading break|Reader’s refill|Mark tea hours|Return with letters
S Arrange the return cups|Empty tray receipt|Index the saucers|Clear downstairs
M Seat a guest upstairs|Balcony service|Compare stair widths|Pass the landing

S Separate two harvests|Orchard samples|Read the growers’ slips|Set one dish apart
L Trace the terrace dish|Shade harvest|Map the serving board|Slide the label
F Recover the bottom slip|Sample return|Check date varieties|Turn the ticket pile
R Receive another harvest|First taste|Note arrival times|Rotate the dishes
M Set out tasting places|Tasting tray|Compare the sample row|Change the display
W Portion the sample dates|Shared basket|Count dates by dish|Refill in turn
P Mark orchard slips|Orchard receipt|Check terrace stamps|Mark the fresh row
C Highlight new arrivals|Trial portion|Record new dishes|Leave room for more
D Set the tasting clock|Afternoon share|Read harvest hours|Time the welcome
S Present in arrival order|Return tasting|Log the final dish|Collect in order

L Reserve a nearby seat|Bundle service|Trace the entrance|Make a short walk
D Follow the moving shade|Noon table|Read the shadow dial|Shift the canopy
M Place the upper awning|Covered service|Sketch cool places|Turn the seating plan
R Group the family seats|Family tea|Count neighbouring places|Pass the seat cards
C Keep the walkway open|Bench by the path|Map the open weave|Lay a cool mat
W Spread the bundles|Luggage shelf|Check basket counts|Balance the bench
S Arrange the guest cards|Welcome ticket|Read the arrival list|Greet by order
F Fold the floor mat|Woven mat hire|Note its shaded side|Unroll by the door
P Mark the longest shade|Cool seat request|Compare sunlight marks|Press the place cards
L Make a path outside|Courtyard table|Check the exit line|Open the gate

S Match the pantry scoops|Jar service|Read the rack slips|Return each scoop
F Read the bottom tally|Scoop exchange|Check the underside|Turn the jars
R Restore the jar pairs|Corrected order|Trace matching handles|Pass the measures
L Add a fourth place|New jar stock|Map the spare hooks|Slide the row
P Match the jar notches|Pantry tag|Compare the notches|Press a new mark
W Divide dry goods|Dry measure price|Read portion counts|Fill to the line
D Turn the lid markers|Lid reserve|Read the stock dial|Reset after use
M Arrange the scoop rack|Rack space|Draw jar positions|Hang two pairs
C Mark the fullest jars|Bulk measure|Estimate remaining stock|Top up the row
S Clear the pantry counter|Closing tally|Audit scoop sizes|Count from left

W Divide the apricots|Morning baskets|Count firm fruit|Share the weight
S Put soft fruit first|Cook’s basket|Read the grade slips|Pack for collection
R Turn the front baskets|Front stall offer|Match firmness tags|Offer a sample
L Slide in the shallow tray|Last fruit sale|Measure counter width|Lower the basket
M Share the stall front|Joint display|Map both reaches|Turn the tray
P Mark the picking cards|Orchard ticket|Compare the colours|Stamp a grade
C Check for empty places|Tray return|Count display gaps|Spread the fruit
F Nest the slatted baskets|Basket credit|Read basket sizes|Turn the low rim
D Schedule a second delivery|Afternoon fruit|Read stall hours|Time the handover
W Balance the apricot tray|Mixed portion|Tally soft halves|Close the display

L Reach behind the tins|Back shelf stock|Read rear labels|Slide a new tin
S Sort by shelf date|Earlier batch|Track delivery slips|Lead with the old
R Turn the shelf runner|Front row price|Compare tin faces|Roll the row
F Restack the back labels|Return ticket|Read a low date|Turn the stack
M Arrange a clear aisle|New shelf space|Sketch a shelf end|Group matching tins
P Mark rotated stock|Stock slip|Check tin stamps|Repeat after filling
C Find the hidden tins|Recovered stock|Record covered labels|Clear old marks
D Reset stock rings|Weekly reserve|Read the rotation dial|Check before closing
W Share a second box|Split case|Count shelf gaps|Balance the rows
S Face every label|Closing inventory|List old dates|Last shelf walk

W Make an extra portion|Guest plate|Count the settings|Stretch the round
M Fit another bowl|One more place|Compare serving sizes|Shift the centre
S Group guests by table|Table meal|Read the place cards|Serve by party
R Turn the portion ring|Second sides|Read the size marks|Fill a short row
L Leave a place open|Late guest|Mark a spare setting|Hold one plate
F Stack the small dishes|Small service|Note return sizes|Collect from the ends
P Mark the guest trays|Head count ticket|Check each stamp|Press serving slips
C Locate unfilled plates|Refill order|Inspect the open marks|Finish both rows
D Time a last helping|Second sitting|Read the host clock|Wait for the signal
W Share the last dish|Extra guest tally|Compare final portions|Serve together

W Balance the carrier|Porter’s load|Count each side|Lift a level tray
M Refit the carrier frame|Tray exchange|Trace the corners|Turn heavy dishes
L Leave room for handles|Covered tray|Measure clear space|Slide to the middle
R Turn the tray supports|Return frame|Compare loaded sides|Swap the ends
C Inspect the tray collars|Covered meals|Check lid marks|Lock in pairs
S Order the light trays|Upper tier service|List dish weights|Load from below
P Mark the level side|Carrier tag|Read the frame marks|Press the last seal
D Time the carry|Long route ticket|Read collection times|Pause at the door
F Nest empty trays|Return allowance|Compare tray sizes|Reverse the stack
W Balance both carriers|Two way service|Record the final loads|Arrive together

M Set the feast layout|Group booking|Trace the long tables|Work in pairs
S Order the table cards|Table tickets|Check guest names|Serve the near row
W Share the platters|Feast portions|Count table groups|Fill from the centre
L Leave a serving lane|Aisle service|Measure the table gap|Shift the end seats
D Set the feast clock|Last sitting|Read service times|Call the courses
P Stamp each place card|Guest receipt|Check table numbers|Mark the head seat
F Fold the long runners|Linen return|Match runner lengths|Gather both ends
C Check the last settings|Spare dishes|Inspect place marks|Walk the rows
R Rotate serving teams|Staff meals|Read the shift ring|Change at the end
S Close the table register|Feast tally|Compare return slips|End with the host
`,jt=`
S Order the roof sketches|Garden tour|Read the paint key|Count from the path
L Leave out the spare|Store ticket|Check the shed sketch|Skip an empty roof
P Copy the roof colours|Class sample|Mark occupied spaces|Stamp a row
M Turn the viewing chart|Path display|Map the class view|Pair roof outlines
C Match the distant marks|Observation sheet|Compare roof patterns|Check both ends
D Set the viewing clock|Visiting hour|Read the observation times|Change observers
F Arrange the path drawings|Print pack|Index roof drawings|Turn the folio
R Group matching colours|Paint card set|Read garden sectors|Rotate colour keys
W Share the tally stones|Counting kit|Compare totals|Pass the counters
S Present the class chart|Return visit|Close the count|Walk the row

M Line the orchard wall|Border display|Map the pot stands|Vary the heights
L Fill the shaded corner|Shade collection|Sketch the view|Slide a pot into sight
C Mark gaps from the path|Garden entrance|Compare open spaces|Turn at the corner
R Place the pale blossoms|Open day sale|Study the colour breaks|Space the pale pots
P Repeat a flower band|Border order|Copy the motif|Mark the ends
W Share the tall vases|Display set|Record pot heights|Balance the row
S Arrange by blossom shade|Mixed tray|Index flower cards|Lead with colour
D Turn the shade wheel|Evening tour|Read wall shadows|Change the display
F Nest the empty carriers|Tray return|Compare carrier sizes|Collect in pairs
M Join the ribbon ends|Orchard welcome|Check the full border|Complete the loop

P Copy the wax impression|Cover sample|Read the imprint|Stamp a matching pair
L Fit the narrow spine|Small edition|Measure free space|Move the impression
M Set out the cover plates|Bound set|Sketch both margins|Change plates
D Turn the misplaced seal|Replacement mark|Check the top edge|Turn a quarter
C Match the letter shapes|Finished cover|Compare filled spaces|Press in sequence
W Divide the wax tokens|Sample pack|Count matching tokens|Share the plate
F Reveal the proof sheets|Proof copy|Check reversed marks|Turn face up
R Rotate the book labels|Binder’s labels|Read cover order|Pass the stamp
S File the impressions|Keepsake series|Index by cover|Close the case
P Finish the last cover|Matching seal|Log the final print|Return the plate

P Mark a row on the board|School kit|Read the plot map|Set a steady spacing
R Turn the younger class cards|Small set|Compare the two keys|Repeat a short row
L Leave a clear end|Spare place|Draw access space|Slide in the marker
M Copy the window view|Shared pattern|Trace both sides|Turn the field board
C Join the planted rows|Two class display|Compare the gaps|Close the centre
W Divide the game counters|Class portions|Check team totals|Share a basket
D Set the lesson dial|Morning session|List class times|Call a change
S Arrange the plot markers|Marker order|Read the ends|Label rows in order
F Fold the field diagrams|Plan copies|Compare front and back|Turn the stack over
P Copy the final row|Window chart|Record the pattern|Mark the far edge

W Split the wagon space|Two field order|Compare basket counts|Alternate farms
D Reserve the late harvest|Return booking|Read the wagon clock|Wait at the far gate
S Queue the field loads|Collection line|List cart stops|Load the near field
L Fit the final basket|Last trip|Mark spare floor space|Slide the line up
M Set the wagon bed|Shared carriage|Trace the corners|Turn paired baskets
C Mark loaded places|Pickup receipt|Check missing loads|Close a row
R Swap the field cards|Adjusted bill|Compare farmer slips|Change at the gate
P Stamp the wagon tally|Signed delivery|Read tally marks|Stamp each return
F Unload the last row|Basket return|Review stacking order|Lift from the back
W Equalise the final load|Wagon account|Add both totals|Clear the yard

M Leave a resting square|Class map|Draw the plot grid|Rotate the farm plan
L Clear the shed entrance|Shed access|Trace the short lane|Move a crop tile
R Change the season cards|New season kit|Read quarter names|Pass the wheel
F Turn the borrowed plan|Loan copy|Check the reverse|Fold for the next class
P Match both plot maps|Classroom print|Compare blank plots|Repeat the marks
D Turn the season wheel|Garden calendar|Note the new date|Change at the boundary
S Restore the crop cards|Crop register|Read line numbers|Set out by season
C Connect the open lane|Access strip|Map resting spaces|Follow the border
W Share the crop counters|Teaching set|List the plot totals|Deal a new row
M Rebuild the next square|Term display|Record the new layout|Turn the corner

L Place a window pot|Bakery order|Measure the sill|Leave shutter space
S Sort the tallest markers|Marker set|Compare pot heights|Grade the row
D Turn the shutter model|Sill fitting|Check opening arcs|Move to one side
M Copy the school window|Second planting|Draw matching corners|Set a second row
C Mark the clear edges|School display|Compare both sills|Check both shutters
W Divide the small pots|Twin order|Count available pots|Balance the tray
P Print the window cards|Plant labels|Copy the leaf marks|Set at intervals
R Turn the window trays|Morning display|Trace light patches|Swap the ends
F Stack the spare markers|Spare packet|Read marker sizes|Gather the short ones
L Set the final pot|Classroom sill|Check the view|Close the shutters

M Curve the fountain border|Corner order|Trace the inner bend|Turn four pieces
L Fit the wider gap|Replacement tile|Sketch the break|Slide the border
W Share the small stones|Patch measure|Read section totals|Even out the turn
R Mirror the far corner|Matching corner|Compare the outlines|Sweep around
P Join the two motifs|Full surround|Check the repeated marks|Stamp the curve
S Sort the border colours|Mixed tile set|Read the pattern key|Alternate the colours
C Fill the blank corners|Edge repair|Locate missing marks|Work towards the middle
D Match the curve templates|Template pair|Read corner angles|Quarter turn
F Flip the tracing cards|Pattern copy|Inspect the reverse|Follow the outside
M Close the stone circle|Fountain finish|Review the outlines|Meet at the bend

D Track a moving shadow|Shade reading|Read the screen dial|Turn with the sun
L Place the moved bench|Bench position|Trace the shadow edge|Slide into shade
C Mark the covered floor|Covered seats|Compare light patches|Follow the dark line
M Arrange a reading corner|Evening seat|Sketch evening shade|Turn the seat plan
P Set out shade flags|Marker kit|Log the longest shadow|Mark the cool side
S Order the shadow cards|Daily chart|Note observation hours|Begin at dawn
W Share the shade cloths|Screen length|Count cloth sections|Space the folds
R Turn the shade markers|Second reading|Read the new line|Change by the hour
F Stack the nursery plans|Plan copies|Compare morning shade|Turn to dusk
L Leave space to read|Reader’s table|Check the view outside|Move the evening flag

S Order the copper labels|Terrace guide|Copy the oldest names|Begin at the lower row
D Face the labels forward|Twisted tag|Check the printed top|Turn towards the path
R Swap label samples|Tag replacement|Compare the copper lines|Line the marks up
M Set the visitor map|Walking chart|Trace the terraces|Turn towards the garden
P Match the palm marks|Guided tour|Record the entry point|Stamp each row
F Open the terrace register|Register copy|Read the earliest line|Turn through the years
L Add the new marker|Extra tag|Locate the empty place|Slide beside the old
C Check the path symbols|Route copy|Compare shaded marks|Cross the terrace
W Share the label bundles|Terrace sets|Count spare labels|Hand out by row
S Close the palm register|Tour notes|Check the order again|Finish at the wall

M Centre the bright patch|Mixed basket|Read the colour card|Turn the middle row
F Reveal the pale layer|Pale selection|Check the lower fruit|Uncover the base
R Alternate the colours|Grade blend|Study the contrast|Turn a bright group
L Arrange the small basket|Tea room order|Measure the tray|Slide into place
W Balance the fruit shares|Tasting basket|Count each colour|Serve in pairs
P Mark the grading mat|Grade slip|Copy the sample patch|Repeat on paper
S Sort the cart slips|Cart account|Review the grades|Unload in order
C Check the pale gaps|Colour sample|Note missing tones|Spot the centre
D Change the display dial|Second showing|Read the stall clock|Refresh the front
M Finish the tea tray|Orchard selection|Compare both patterns|Lift the mat

M Fit a round base|Cart order|Trace the square space|Turn the corner
D Face the rim marks|Turn allowance|Read the gate sketch|Rotate with the cart
L Leave the gate side clear|Narrow place|Map the basket edge|Slide towards the rail
R Fit the matching lid|Lid commission|Check the rim pattern|Turn to close
P Match the woven marks|Finished basket|Read the woven code|Press the sample
W Split the reed bundles|Reed count|Tally spare lengths|Balance the sides
F Fold the rim template|Template copy|Compare the halves|Turn at the seam
S Grade the lid samples|Sample collection|List matching sizes|Try them in order
C Trace the rim openings|Pattern check|Mark clear spaces|Follow the weave
M Load the covered basket|Cart delivery|Compare the base and lid|Clear the upper gate

S Set the two queues|Well tokens|Read the lane cards|Alternate turns
L Reserve a cart space|West wall slot|Trace the cart lane|Keep a gap
W Divide the waiting tokens|Shared turn|Count each queue|Balance the lines
R Pass two bucket markers|Second service|Compare bucket tags|Reverse the turn
D Match the queue dials|Lane schedule|Read collection hours|Switch after every turn
C Mark the open route|Access pass|Map the waiting space|Clear the wall
P Copy the bucket slips|Return slip|Check lane marks|Stamp the second card
F Restack the tally boards|Counter return|Read the lower tally|Turn the boards
M Arrange the well diagram|Square plan|Compare the two sides|Turn towards the lane
S Close the last queue|Final round|Add both totals|Pass the marker

D Trace the buried channel|Plan copy|Find the stair symbol|Turn under the steps
L Add the garden gate|Garden entrance|Mark the new gap|Slide a plan tile
M Turn the lower map|Side route|Trace the new branch|Meet the main line
C Mark both water routes|Twin diagram|Compare covered sections|Follow each bend
P Copy the stone covers|Cover tally|Record boundary marks|Press the outlines
R Arrange the route cards|Orchard plan|Read the path order|Change at the steps
F Fold the canal drawing|Pocket chart|Find the underside|Reverse the crease
W Divide the blue counters|Map key|Count route markers|Place by section
S File the gate notes|Garden copies|Index the drawings|Start at the orchard
D Close the stair diagram|Finished survey|Review the two turns|Face the garden

C Remove the reflected mark|Pond drawing|Read the water line|Check both banks
F Turn over the sketch|Corrected copy|Compare reflected edges|Flip the sheet
W Count the real posts|Bank tally|Add the shore groups|Pass the counters
M Set the class display|Teaching card|Trace the mirror line|Align the drawings
P Print the true outline|Class copies|Check the printed posts|Press along the bank
S Arrange pond observations|Walk record|Note each viewpoint|Walk round in order
D Turn the bank sketches|Second view|Read compass corners|Face across the water
L Fill the missing gap|New sketch|Find the open line|Slide to the shore
R Compare three drawings|Teacher’s choice|List the differences|Turn in sequence
C Mark water and land|Pond key|Audit the final count|Close the display

M Draw a quiet crossing|Orchard map|Trace the two paths|Turn away from the lane
L Avoid the closed gate|Second entrance|Mark a blocked tile|Shift to the open path
D Turn the route markers|Detour card|Read gate arrows|Change at the trees
C Mark the return lane|Neighbour’s copy|Compare lane widths|Cross by the shade
S Set the crossing order|Time slots|Check path notices|Space the arrivals
F Open the gate chart|Chart loan|Read the back legend|Turn to the orchard
W Divide the route tags|Shared route|Compare token totals|Change the lead
P Copy the quiet signs|New signs|Study the path marks|Stamp a pair
R Rotate the entry cards|Return booking|Record the gate order|Finish at the near gate
M Join the broad route|Day route|Review the new crossing|Close the loop

D Point towards both stops|Yard plan|Read direction arrows|Turn at the first
L Clear the bench on paper|Detour drawing|Trace the free space|Slide the route
R Change the yard symbols|Sign set|Compare stop signs|Turn towards the trough
M Share a store marker|Store access|Mark both ends|Meet at the centre
P Repeat the water marks|Wall chart|Read the yard key|Stamp both ends
C Join the stop lines|Route guide|Trace the shared lane|Follow both ways
W Count the map counters|Replacement counters|Check the stop totals|Pair by destination
S Arrange the yard slips|Yard register|Index each route|Start by the store
F Fold the large plan|Pocket copy|Check the rear key|Turn the sheet twice
D Reset the yard arrows|Final plan|Check both routes|Return to the store

C Compare the morning sheets|Count copy|Read the two marks|Check row by row
S File the return slips|Daily register|Index the returns|Line up the cards
F Uncover the missing line|Replacement copy|Study the bottom sheet|Lift a fold
W Reconcile the totals|Signed tally|Compare both sums|Count in groups
P Print a handover sheet|Keeper’s copy|Read the final marks|Repeat the whole line
M Align the two columns|Morning record|Trace the line ends|Set beside each other
L Make room for a note|Late entry|Map the empty line|Move the return card
D Mark the count hour|Time record|Read the shift clock|Change the keeper
R Rotate the file tabs|Register tabs|Check the dates|Move the day marker
S Hand over the register|Closing receipt|Verify the line order|Finish on a fresh page

S Match the closed bins|Delivery record|Compare bin labels|Receive in order
F Unfold the tucked slip|Second receipt|Read both layers|Lift the upper card
L Place the recovered label|Correction slip|Trace the blank space|Slide near the rim
R Turn the matching lids|Lid delivery|Compare lid stamps|Turn in pairs
P Copy the bin numbers|Inventory tags|Check the number marks|Press at the edge
W Divide the stock tokens|Stock tally|Count each group|Pass down the row
M Set the storage map|Store copy|Draw the bin corners|Move into position
C Mark the checked bins|Check sheet|Read remaining gaps|Tick both rows
D Set the delivery marker|Next booking|Read the return time|Reset before pickup
S Close the label file|Keeper’s receipt|Verify the delivery|Return the slips

M Arrange the hook cards|New rack|Trace hook positions|Set in pairs
L Add a spare strap|Spare hook|Mark a gap|Shift the covers
S Separate straps and covers|Return tags|Compare the names|File by use
F Lower the top strip|Rack adjustment|Check the lower line|Turn the pattern
P Mark each new hook|Hook labels|Read the new positions|Stamp a short row
D Turn the strap tags|Tag replacement|Check the front|Face the aisle
C Highlight empty hooks|Spare count|Locate unfilled spaces|Start at the edge
R Sort the small loops|Loop assortment|Read the cover slips|Pass the tags
W Share the label clips|Clip order|Count rack sections|Space the clips
M Complete the tack display|Rack plan|Compare before and after|Finish at the bottom

S Receive wrapped bundles|Door tally|Read each wrap|Unload by row
R Compare the second wrap|Separate lot|Check the two tags|Alternate colours
M Place two distinct stacks|Storage space|Draw the corner|Turn the upper row
L Clear the guest bundles|Guest yard delivery|Mark the way out|Slide towards the door
F Unstack in delivery order|Guest receipt|Note the top bundle|Reverse the pile
P Mark the paper straps|Bundle tags|Compare stamp colours|Press the wraps
W Divide the bundle slips|Porter’s tally|Count wrapped lots|Pass in pairs
C Check the clear corner|Room record|Mark untouched space|Walk both sides
D Book the next cart|Pickup slot|Read arrival times|Set the return
S File the final wrapping|Wrap return|List the empty straps|Clear the door

M Arrange the morning sky|Hill display|Read cloud outlines|Join the corners
L Add a terrace card|New viewpoint|Locate a missing strip|Slide beneath the sky
D Orient the lower sketch|Second viewing|Check the horizon|Turn towards the hill
R Group the two levels|Class handout|Compare the heights|Alternate the cards
C Mark breaks in cloud|Sky chart|Trace the open sky|Follow the edge
F Reveal the earlier layer|Morning copy|Read the older outline|Turn to the first
W Count clear windows|Class tally|Add bright spaces|Share the counters
P Copy the sky symbols|Observation cards|Compare markings|Repeat the outline
S Sort the hourly views|Sky record|Read drawing times|Begin at sunrise
M Align the hill display|Double panorama|Check the full view|Close the horizon

W Combine the gauge tokens|Garden report|Count reading marks|Add from the left
S Find the running total|Correction slip|Compare the columns|Order the readings
F Reveal the first figure|Earlier reading|Check the lower note|Flip the stack
R Assemble the daily record|Pilot’s copy|Read the time bands|Rotate the slips
P Stamp the day chart|Weather sheet|Compare the gauge marks|Press the final line
L Fit the missing interval|Extra reading|Locate a gap in time|Slide a strip
D Set the reading clock|Morning check|Read the hour marks|Change at noon
M Match two record strips|Class report|Trace the scale|Turn one strip
C Clear duplicate marks|Revised tally|Check empty intervals|Work across both rows
W Recount the day|Daily summary|Confirm the total|Return the counters

D Turn the ridge ribbons|Model kit|Read the arrows|Face the model
F Reverse a southern view|South copy|Compare the skylines|Flip to the north
M Align the ridge sketches|Joined drawing|Trace the bend|Turn each summit
C Mark the change points|Wind chart|Locate direction shifts|Follow the ridge
P Copy a single ridge|Pilot’s card|Check repeated arrows|Press a continuous line
S Arrange the ribbon colours|Colour key|List flag positions|Set out by height
L Add the low ridge marker|Extra ribbon|Inspect the gap|Slide into line
W Divide the marker clips|Model supplies|Count ribbon groups|Share the clips
R Compare the three views|Viewing set|Identify matching arrows|Pass the wheel
D Finish the direction dial|Final reading|Check the model key|Face the chart north
`,Et=`
L Set a shelf on the plan|Potter’s order|Mark the bowl line|Slide above the taps
W Allow for the wide jug|Extra span|Read jug widths|Share the space
R Turn the jug handles|Second jug place|Compare handle sides|Fit a pair
M Add the cup shelf|New lower row|Sketch both levels|Turn the corner
S Group the little cups|Cup rail|List vessel sizes|Set the shortest first
P Mark the shelf ends|Shelf label|Check the end marks|Repeat across the face
F Turn the story stick|Pattern copy|Compare the reverse|Read from below
D Face the shelf drawing|Display plan|Check the top edge|Turn to the bowls
C Mark the free spans|Extra shelf space|Trace the open sections|Check the tap side
L Place the last cup|Complete setting|Review the whole shelf|Clear the middle

D Trace the door swing|Library fitting|Read the cupboard plan|Turn away from the map
L Clear a place for the roll|Map drawer|Measure the gap|Slide the map aside
F Close the paper model|Door sample|Check front and back|Fold at the edge
P Mark a lower handle|Small handle|Read the grip marks|Press the second mark
M Compare the two doors|Paired fitting|Draw facing panels|Turn towards each other
W Count the drawer spaces|Extra storage|Read roll widths|Distribute the maps
R Change the door labels|Cabinet tags|Compare reading heights|Turn the labels
C Check the clearance card|Review copy|Mark open areas|Clear both edges
S Arrange the handle samples|Fitting set|List handle heights|Try the smallest first
D Test the model opening|Final drawing|Note the full turn|Return to closed

M Unite the drawing tables|Double desk|Sketch the long top|Turn the ends together
F Turn over a dark board|Grain sample|Compare both faces|Reverse the strips
R Match the light grain|Matched top|Note the colour change|Turn to the light
L Extend the classroom plan|Third desk|Find the free end|Slide the tables apart
S Align the three surfaces|Class commission|Read the grain order|Join in sequence
W Share the drawing spaces|Place allowance|Total the widths|Centre the paper
C Find the hidden joins|Seam check|Trace the joint marks|Move along both edges
D Face the grain viewer|Surface record|Check growth lines|Turn the viewer
P Copy the end marks|Joining labels|Record table numbers|Stamp the pair
M Plan a full drawing lesson|School layout|Check the long edge|Turn the seats out

W Set the jar proportions|Niche sample|Compare jar profiles|Balance the outline
L Leave space for the lid|Wider lid|Measure the opening|Move the profile
D Rotate the lid drawing|Lid study|Read the widest point|Turn the comb
F Scale down the jar card|Table size|Compare paired outlines|Fold the guide
M Match both silhouettes|Kitchen set|Check rounded corners|Turn the sample
P Press a rim impression|Rim pattern|Read the comb lines|Repeat the curve
R Arrange the glaze strips|Colour samples|Compare the two jars|Turn the glaze card
C Trace the recessed shelf|Shelf copy|Mark the empty space|Follow the outline
S Grade the table jars|Small order|Index jar sizes|Start with the shortest
W Match the final pair|Matching vessels|Check the shape ratios|Centre the profiles

D Turn a handle to the left|Tea service pot|Read the carrying side|Face the host
M Set the pots opposite|Matching pot|Trace the tray edges|Mirror the pair
R Turn the spouts aside|Facing set|Compare spout directions|Follow the tray
L Fit a sugar bowl|Tea set addition|Mark the middle|Slide between pots
P Copy both handle forms|Handle pattern|Check left and right|Press the pair
W Share the clay tokens|Sample portions|Compare handle lengths|Pass the counters
S Order handle drawings|Pot catalogue|Index the profiles|Begin with the left
C Mark the open curves|Pattern check|Record empty centres|Trace round the pot
F Reverse the handle card|Facing mould|Read a mirror shape|Turn the template
D Present the handles|Host’s set|Check the final angle|Turn for serving

S Sort the blue fragments|Display set|Read the rim pattern|Work from the edge
R Compare the stray piece|Second dish|Check the blue tone|Rotate the sample
L Leave a place for the gap|Missing piece label|Trace the empty shape|Slide the edge back
M Plan the wall frame|Wall mounting|Sketch the outer shape|Turn the design upright
C Show the missing section|Gallery caption|Mark the broken line|Follow the curve
F Open the shard diagram|Pattern copy|Read the back marks|Flip the reference
D Face the painted rim|Rim display|Compare the angles|Turn the sketch
W Divide the display supports|Frame allowance|Count the sections|Balance the display
P Print a complete outline|Teaching print|Trace the original form|Press the rim
S Record the five pieces|Archive copy|List both origins|Close the tray

S Sort the wool shades|Natural selection|Read the shade scale|Lead with the darkest
W Spread the short bundle|Short length|Count the skeins|Share the middle shade
R Repeat the wool colours|Sample stripe|Compare repeat lengths|Turn at each end
M Set the market strip|Stall runner|Map the weave|Turn the border
F Fold a matching swatch|Shepherd’s sample|Read the underside|Reverse the fold
P Print a shade card|Yarn labels|Check the natural marks|Stamp a sequence
L Add a narrow stripe|Stripe allowance|Find a clear space|Slide a shade in
D Turn the wool cards|Colour display|Compare the faces|Rotate towards daylight
C Check the wool pattern|Finished length|Trace the dark rows|Follow the repeat
S Tie the display bundles|Market pack|Count remaining shades|Pack in order

C Leave spaces for light|Window cloth|Read the open weave|Check against daylight
L Thin the thick edge|Border adjustment|Trace a tight row|Shift a thread
W Balance the cotton lengths|Cotton allowance|Total the spools|Spread the winding
M Match the second window|Twin lengths|Compare both patterns|Turn the cloth
P Repeat the fine stripe|Window set|Read the printed key|Press the guide
R Change the spool order|Spool exchange|Check thread thickness|Turn the winding frame
D Read the winding dial|Frame booking|Note each turn|Stop on the mark
F Fold the cotton panel|Folded sample|Compare the hems|Turn to the light
S Sort the cotton slips|Order docket|Index thread sizes|File by length
C Check the afternoon glow|Final window|Compare clear spaces|Hang both sides

P Copy the surviving half|Chest sample|Read the old motif|Stamp the first band
D Turn the corner motif|Corner strip|Check the upright edge|Quarter turn
F Reflect the woven end|Mirror sample|Study the reverse|Flip the chart
R Replace a missing colour|New shade|Compare old and new|Repeat in a trio
M Unite the two halves|Restored border|Trace the meeting point|Turn the woven tiles
S Order the pattern cards|Teacher’s kit|List the repeats|Start at the old end
W Count the colour changes|Thread order|Share the skeins|Alternate with the border
L Fit a narrow return|Extra edging|Measure the gap|Slide the final strip
C Find the interrupted line|Pattern review|Read the missing marks|Continue the thread
P Record the new repeat|School chart|Compare both borders|Stamp the full turn

F Fold a landing scarf|Crew fitting|Compare folded widths|Turn under the collar
W Balance the long edge|Hem adjustment|Read edge lengths|Share the excess
L Shorten the hanging end|Coat allowance|Trace the overlap|Slide the edge up
S Sort the two shifts|Team order|Read the colour slips|Morning first
M Match the scarf pairs|Ferry set|Map the scarf bands|Turn the evening side
P Stamp the scarf tags|Name labels|Check team marks|Mark each end
R Rotate the colour strips|Shift swap|Compare the stripes|Alternate morning colours
C Check the folded ends|Final hem|Read the edge marks|Follow the fold
D Time the ferry handover|Dock delivery|Read the landing clock|Change at dusk
F Pack the coat scarves|Crew collection|Match the folded sets|Finish with the short edge

L Leave room at the cuff|Sleeve fitting|Read the cuff mark|Slide out the fold
F Open the older sleeve|Alteration check|Trace the old crease|Turn the cuff
W Match sleeve lengths|Paired sleeves|Count the ruler marks|Even the sides
R Save the woven braid|Trim return|Read the braid repeat|Turn that strip aside
M Place the braid again|Restored cuff|Match the seam ends|Turn both sleeves
P Mark the new edge|School fitting|Copy the cuff line|Press two marks
D Turn the fitting card|Second try|Compare the two sides|Check from the back
S Order the coat labels|Collection slips|Index coat sizes|Fold by size
C Check the remaining braid|Spare trim|Trace the open curve|Follow the wrist
L Tuck away the spare fold|Growing room|Record the new margin|Leave a later opening

M Set the traveller’s patch|Pouch repair|Measure the old square|Turn the pattern
F Reveal the faded fold|Fabric sample|Study the worn line|Open the cloth
D Orient the patch window|Matching face|Check the faded side|Turn towards the seam
L Reach under the handle|Second repair|Trace the new opening|Slide the spare strip
C Cover both gaps|Complete patch|Read the visible edges|Work around the handle
W Divide the saved fabric|Cloth allowance|Count small squares|Share between gaps
S Pair the faded colours|Colour match|Index the swatches|Place by shade
P Trace the old square|Pattern copy|Read corner marks|Press on the fold
R Turn a spare corner|Corner patch|Compare three edges|Rotate the strip
M Finish the pouch lining|Traveller’s collection|Inspect both sides|Flat final turn

M Colour the roof model|Council display|Read the pavilion key|Turn model tiles
L Open a patch of light|Open panel|Mark the clear space|Slide the colour row
C Trace the light openings|Reading room plan|Compare dark spaces|Follow the openings
D Face the model to the street|Street view|Check the compass card|Turn the base
F Reverse the roof plan|Opposite view|Read the reverse|Turn towards the square
W Share the model tiles|Tile count|Count by colour|Load both trays
S Arrange the tile samples|Palette order|Index each shade|Grade from pale
P Print a pavilion outline|Model caption|Copy the clear patches|Press the outlines
R Turn the corner colours|Extra colours|Read the stripe key|Alternate the tiles
M Set the street display|Finished model|Check both approaches|Meet at the centre

M Set a display frame|Exhibition place|Trace frame corners|Turn the jig
L Leave room for a map|Wider panel|Read the width marks|Slide on the board
W Balance the two spaces|Extra width|Count layout units|Move the dividing line
R Turn the second panel|Paired display|Compare face widths|Align the ends
C Mark both frame openings|Finished plan|Read the open sections|Check inside lines
D Rotate the display drawing|Viewpoint study|Check the wall direction|Turn to the square
P Stamp the corner guides|Guide set|Match the corner marks|Repeat at the ends
S Sort the display cards|Map labels|Index panel sizes|Lay out in order
F Fold the exhibition map|Visitor copy|Study the centre line|Turn the side panels
M Unite the two panels|Council collection|Review the gap|Face the visitors

S Continue the blue row|Doorway order|Read the tile shades|Lead with pale blue
D Turn the repaired corner|New corner|Compare the changed angles|Reset the guide
L Fit the short section|Gap filling|Measure remaining space|Slide into the bend
R Reserve the bright tile|Feature tile|Study the strongest colour|Turn towards the end
P Mark the final repeat|Complete border|Copy the edge pattern|Press by the door
F Unfold the older drawing|Old plan|Read the earlier repeat|Flip to the repair
W Divide the blue tiles|Tile allowance|Count spare sections|Balance the sides
M Arrange the corner colours|Colour panel|Trace the repaired strip|Turn the squares
C Check for missing blue|Review drawing|Mark clear edges|Follow the opening
S Close the shade order|Owner’s tally|Record the final colour|End at the bright tile

M Fit the corner seat|Reading cushion|Sketch the bend|Turn the cushion form
L Make room by the window|Small cushion|Mark the shorter side|Slide towards the light
W Divide the fabric shapes|Cloth measure|Compare seat widths|Share the length
R Turn the joining band|Edge strip|Trace the seam turn|Align both colours
P Copy the corner motif|Paired cushions|Check the repeated marks|Press from the bend
F Fold a corner sample|Sample cover|Read the reverse|Tuck the narrow seam
D Face the cushion forms|Seat fitting|Read front marks|Turn towards the books
S Sort the fabric cards|Upholstery set|List both textures|Match by touch
C Trace the narrow band|Trim estimate|Follow the join|Check both ends
M Present the reading seat|Window corner|Check the covered area|Finish at the light

W Share the curtain width|Stage pair|Read the pillar gap|Balance the folds
L Allow for a book stand|Shortened side|Mark the right pillar|Slide the opening
D Turn the pleat card|New pleats|Compare the edge folds|Set a new angle
F Fold the short panel|Front curtain|Measure the table drop|Double the hem
M Match stage and table|School set|Trace the two borders|Turn the side pieces
P Repeat the pleat marks|Pleat sample|Read each fold|Press a regular row
C Check the opening line|Stage review|Record clear spaces|Follow both sides
S File the curtain samples|Colour order|Index the lengths|Begin at the table
R Turn the patterned edge|Extra border|Compare the repeats|Change at each corner
W Count the final folds|Hall account|Verify the widths|Close at the centre

F Fold for a low chest|Guest linen|Compare folded heights|Turn the thick end
S Separate blanket sizes|Size labels|Index the two lengths|Lay out by size
M Show both coloured hems|Mixed set|Sketch the visible edges|Turn the top pair
L Leave a spare on top|Extra blanket|Mark the open space|Slide into view
R Place the size tabs|Steward’s labels|Compare identification marks|Turn both out
W Balance the folded stacks|Chest allowance|Count the layers|Build each side
C Trace the visible ends|Linen count|Read covered marks|Check the full row
P Print the blanket key|Guest guide|Record size stamps|Press on the tabs
D Turn the folding board|Fold demonstration|Read the guides|Turn for the next size
F Pack the last blanket|Room delivery|Check spare access|Leave the hem visible

S Find a matching pull|Archive fitting|Read the parts tray|Start by shape
F Uncover the brass mark|Matching spare|Inspect the back|Turn the sample
L Place the cabinet label|Middle drawer|Trace the gap|Slide the tag
P Copy the fitting shape|Reference drawing|Read the stencil|Press the outline
M Arrange drawing and spares|Archive set|Sketch the tray|Turn the drawing upright
W Share the spare fittings|Reserve set|Count by cabinet|Group in pairs
D Face the brass marks|Mark key|Check the stamped side|Turn into view
C Compare the outlines|Verification slip|Trace the negative space|Check both corners
R Rotate cabinet cards|Card exchange|Read the middle file|Sort by drawer
S File the final diagram|Archivist’s copy|Verify the spare list|Close the tray

D Square a tilted model sign|Street model|Read the sign angle|Quarter adjustment
L Fit the lower sign|Second sign|Mark the free opening|Slide below the first
M Align both model panels|Paired signs|Trace the lower edge|Turn the display
R Face the market queue|Stall view|Read the waiting line|Turn frontwards
C Mark visible corners|Street diagram|Check the sight lines|Walk the model street
F Reverse the sign sample|Back panel|Compare both faces|Turn along the fold
P Copy the stall symbol|Matching print|Read the old letters|Stamp on both sides
S Sort the model labels|Sign list|Index the stalls|Set out by street
W Balance the sign cards|Display kit|Count panel spaces|Divide the opening
D Confirm the morning view|Final display|Check the square|Turn towards the queue

C Trace the pouch gap|Courier repair|Read the seam line|Follow the lining
L Separate the inner pocket|Pocket opening|Map the inside|Slide the lining free
R Turn the stitched rows|Seam check|Compare the threads|Change at the pocket
F Fold the matching strip|Lining trim|Read the old fold|Turn the edge in
P Mark the closing line|Pouch finish|Copy the stitch marks|Press along the strip
M Set the lining square|Matching fabric|Trace the corners|Turn the inside out
W Divide spare thread cards|Repair kit|Estimate the rows|Share by length
D Turn the seam tracer|Second check|Compare seam angles|Rotate the guide
S Sort the courier pouches|Collection record|Check label order|Begin with the repaired bag
C Check the hidden opening|Courier’s receipt|Confirm the inner row|Close the lining
`,It=`
S Gather the folded stories|School volume|Read the page marks|Begin with the title
F Open the first fold|Page recovery|Check the inner page|Reverse the fold
L Restore the middle leaf|Insert allowance|Find the missing line|Slide the page home
M Add a blank ending|Extra gathering|Trace the final fold|Turn the blank pair
P Mark the sewing guide|Bound story|Read the guide marks|Repeat the spacing
W Count the folded leaves|Paper tally|Compare gathering sizes|Divide the bundle
R Rotate the page slips|Index tabs|Note the chapter breaks|Turn three leaves
D Face the fold cradle|Bench booking|Read the spine direction|Turn the page block
C Check the empty ending|Class copy|Mark open lines|Follow the bottom edge
S Close the school binding|Return order|Audit the page numbers|Finish with a blank

F Open the table map|Map cover|Study the centre crease|Flatten the two sides
W Allow for the river|Wide panel|Measure the river bank|Share the margin
M Turn the cover squares|Map fitting|Draw the larger outline|Set the corners apart
L Place a map key|Pocket addition|Locate the empty space|Slide inside the cover
P Print the legend frame|Finished atlas|Check the inset marks|Stamp near the edge
D Face the cover north|Map display|Read the compass symbol|Turn the square
S Sort the map inserts|Companion charts|Index river pages|File by section
R Turn the corner patches|Edge finish|Compare the bindings|Rotate to the fold
C Check every visible symbol|Proof copy|Trace hidden labels|Follow the river
F Close the map flat|Seller’s collection|Review the full spread|Fold at the centre

D Time the shared press|Neighbour’s slot|Read the press timer|Turn at the bell
L Reserve a second turn|Large volume|Mark an open hour|Slide the bookings
W Share the pressing blocks|Extra time|Count each turn|Divide the day
S Queue the evening gift|Visitor order|Read the gift card|Set the gift last
F Turn the finished volume|Gift wrapping|Check the outer pages|Fold before dusk
M Arrange press samples|Press display|Compare thicknesses|Turn facing pages
P Mark the pressed books|Claim slips|Read the press marks|Stamp on return
C Locate the spare slots|Late booking|Check unused spaces|Fill the morning
R Rotate the booking tabs|New schedule|Note return times|Change at the hour
D Reset for tomorrow|Close the press|Copy the last reading|End at sunset

L Move stories to a low shelf|Young reader’s choice|Trace the reach line|Slide the row down
S Match both volumes|Two part loan|Read the volume marks|File in pairs
M Arrange the long tales|Shelf set|Compare spine heights|Turn the labels outward
P Print the shelf picture|Reader’s label|Copy the drawing|Stamp the end card
C Check the visible spines|Display review|Look for covered titles|Read across the row
W Share the shelf space|Extra room|Count thick volumes|Balance the rows
F Open the picture guide|Library handout|Check the back panel|Fold by shelf
D Face the shelf tabs|Shelf guide|Read shelf directions|Turn toward the aisle
R Turn the featured books|Story selection|Compare cover colours|Change the display
L Reserve a reader’s place|New arrival|Mark an empty slot|Leave room at the end

S Compare the name entries|Name search|Check two spellings|Read in sequence
L File a title card|Added title|Find the index gap|Slide behind the name
R Group the references|Three card set|Trace the common tale|Turn from name to title
D Set a cross reference|Index revision|Read the linking arrow|Turn to the other entry
P Print linked slips|Translator’s copy|Verify paired marks|Stamp in both places
F Open the older index|Archive loan|Read the reverse entry|Turn to the earlier spelling
W Count the title cards|Index count|Compare both sections|Share the cards
M Arrange two drawers|Drawer plan|Map related entries|Swap the card corners
C Find the unlinked names|Index check|Mark the remaining gaps|Read both rows
S File the storyteller|Final reference|Check every spelling|Close the index

D Extend an atlas loan|Afternoon renewal|Read the loan clock|Set a later hour
L Find the shared page|Page request|Mark the reader’s place|Slide the ribbon
M Lay out the atlas spread|Reading table|Map the page corners|Turn the book aside
R Pass the return slip|Courier booking|Read the pickup window|Hand over at sunset
S Restore the loan order|Return receipt|Check both reader cards|Return the atlas first
W Share the reading hours|Short use|Compare booked intervals|Divide the afternoon
P Stamp a return date|Loan ticket|Match the date blocks|Press the library mark
F Unfold the courier note|Delivery copy|Read the lower half|Turn the slip
C Check the loan shelf|Availability list|Mark free places|Work along the shelf
D Close the return clock|Evening register|Record the final hour|Stop at dusk

P Copy a pale first line|Market list|Trace faded marks|Press the guide
W Balance the ink samples|Ink allowance|Compare light and dark|Share the tones
S Order the dark headings|Second copy|Read the heading sizes|Start with the darkest
D Turn towards the lamp|Counter test|Read the sample angle|Face the writing
C Find faint letters|Legible copy|Compare the two lines|Check each end
F Unfold the market sheet|Reference copy|Read the inner list|Flip towards the light
R Rotate the ink cards|Shade samples|Match three tones|Change the swatch
L Set a testing margin|Sample space|Locate the pale edge|Slide the first row
M Align both versions|Paired lists|Trace the heading line|Turn the copies together
P Finish the clear heading|Clerk’s return|Verify the first entry|Press both slips

L Leave room for a long name|Family notice|Measure the last gap|Move the heading
W Share the two lines|Second name|Compare word lengths|Space each line
P Place the baseline marks|Lettering guide|Read the lower edge|Mark both ends
M Fit the wider frame|New display|Trace the outer margin|Turn the panel
C Check the clear border|Notice proof|Mark the open corners|Follow the frame
F Fold the trial sheet|Practice copy|Compare the halves|Turn to a new line
R Arrange the letter samples|Style options|Study tall strokes|Rotate the sample
D Set the line guide|Frame fitting|Read its upright side|Turn towards the page
S Order the family slips|Name index|Check the sequence|Lay out each name
L Centre the finished notice|Wide notice|Check the empty ends|Return the guide

C Leave a blank after each section|Council form|Check clear spaces|Finish each paragraph
L Move a long section|Second sheet|Mark the overflow|Slide down a line
F Review the page break|Page pair|Read the lower fold|Turn to the continuation
W Widen the empty box|Extra space|Compare margin widths|Share the free lines
P Mark the witness box|Record layout|Read the box corners|Press the frame
M Align the form panels|Blank forms|Sketch the lower section|Turn the layout sheet
S File the blank records|Clerk’s packet|Count the sections|Number the pages
D Orient the margin frame|Form guide|Read the top mark|Turn the guide
R Align the section tabs|Section labels|Check the tab order|Move the last label
C Review the blank lines|Desk copy|Inspect the outer margin|Leave the boxes empty

D Set reading turns|Corner booking|Read the class clock|Change groups
L Leave an extra interval|Longer session|Mark a page pause|Slide the class card
F Turn at the reader’s pace|Reading copy|Check the stopping place|Wait between pages
M Pair the classroom books|Second loan|Compare the page spreads|Turn pages together
P Mark the reading lines|Reader’s guide|Trace the current line|Press a page marker
W Share the quiet time|Group allocation|Count reading intervals|Pass the pointer
S Order the story slips|Story packet|Read the chapter numbers|Take a turn each
C Check covered words|Large copy|Locate the missing spaces|Follow each line
R Pass the reading cards|Reader’s turn|Read three key words|Rotate the groups
D Close the reading session|Library return|Record the final page|Finish together

P Complete a chalk row|Class board|Read box marks|Stamp each gap
L Free the other end|Left end place|Sketch the bench|Slide the chalk box
M Set both writing spaces|Shared bench|Compare elbow room|Turn the guide around
S Assemble the chosen word card|Door label|Review letter order|Lay out the samples
C Check the chalk outlines|Class notice|Read the open shapes|Trace the final word
W Divide the chalk sticks|Supply list|Count the boxes|Pass equal shares
F Turn the writing guides|Practice pack|Read the back grid|Fold a clean edge
R Rotate the chalk colours|Colour set|Match marks to boxes|Change at the border
D Face the doorway|Notice position|Read the guide direction|Turn the board upright
P Copy the door pattern|School copy|Verify the chalk frame|Press the end mark

M Unite the paper triangles|Shape set|Trace the square outline|Turn into corners
D Rotate the odd triangle|Replacement piece|Read the angle mark|Turn to match
L Close the open corner|Full square|Locate the final edge|Slide into place
F Reverse the colour sample|Second display|Compare the two faces|Flip along a diagonal
C Mark opposite colours|Wall pair|Trace the negative shape|Follow alternate edges
W Count the small triangles|Paper tally|Compare the two halves|Share the colours
S Grade shapes by size|Teaching tiles|List side lengths|Build from the smallest
P Copy the square stencil|Geometry sheet|Check paired marks|Stamp the corners
R Turn the shape cards|Display sequence|Review the colour order|Pass the samples
M Hang the finished pair|Class exhibition|Compare both squares|Turn towards the room

S Order the market words|Visitor glossary|Read counter names|Start with a familiar term
R Group two labels|Counter pair|Trace related meanings|Turn to the example
L Leave a place beside each word|Gloss space|Check line lengths|Slide a label
F Open the rear index|Back section|Read the last entry|Turn from the end
P Print the counter tabs|Grocer’s copy|Mark the word groups|Stamp related terms
C Check paired definitions|Glossary proof|Find empty lines|Read across both columns
W Share the word cards|Class list|Count labels per counter|Divide the sets
M Arrange the pocket booklet|Small edition|Trace the page folds|Turn the inside panels
D Face the index arrows|Cross references|Read the margin symbols|Turn to the right page
S Close the market index|Counter booklet|Check alphabetical order|File every slip

M Compare courtyard sketches|Two versions|Map the different corners|Turn each viewpoint
L Insert a listener’s note|Third detail|Locate the open line|Slide between versions
R Turn the narrator tabs|Speaker list|Match each observation|Pass to the next teller
D Match the listening hours|Class record|Read the hour marks|Turn back to the first
S Order the spoken accounts|Reading copy|Read the arrival notes|Present in sequence
F Unfold the first account|Reference sheet|Compare opening lines|Turn to the reply
P Mark the speaker cards|Story labels|Check quoted sections|Stamp the initials
C Highlight shared details|Comparison sheet|Trace the matching parts|Read one row at a time
W Share the reading slots|Lesson plan|Count each speaker’s turns|Reserve a final question
M Set both courtyard views|Class display|Verify the different details|Face the listeners

C Find the missing day|Notice correction|Compare the weekly marks|Work through the list
F Open the hidden fold|Original copy|Read the concealed line|Turn the lower corner
L Fit the seventh day|Added entry|Trace the empty space|Move the closing line
M Align the entrance copies|Two notices|Compare day columns|Turn the page pair
P Print every open day|Stallholder’s sheet|Check the weekly stamps|Press the final row
W Count the market sessions|Week tally|Compare the two totals|Separate morning and evening
R Rotate the weekday cards|Lesson display|Read the weekly cycle|Turn past the last day
D Set the market clock|Opening note|Read the closing hours|Reset for the week
S Order the translated slips|Translation index|Check original order|Read both in sequence
C Confirm a full week|Entrance proof|Mark both copies|Close the comparison frame

L Fit an origin slip|Map record|Find the empty corner|Move the label
S Sort sketches sharing a date|Archive pair|Check the date marks|Group by paper
F Reveal the margin note|Evidence copy|Read the reverse|Lift the corner
M Place the sources together|Reader’s display|Map the matching edges|Turn to the margin
C Show the uncertain lines|Comparison proof|Mark unknown sections|Trace the old road
D Turn the margin lens|Detail view|Check the road angle|Face the label
W Count the matching marks|Source tally|Compare separate clues|Group by origin
P Copy the archive symbols|Shelf label|Read each source mark|Stamp the reference
R Rotate the road sketches|Map sequence|Compare drawing styles|Pass the lens
S File the evidence slips|Reader’s folder|List the open questions|Return the drawings

S Restore a street plan|Archive receipt|Read the drawer labels|File by room
L Clear the trolley aisle|Detour record|Sketch the open aisle|Slide the roll past
R Turn the roll cradle|Plan return|Check drawer directions|Turn at the end
M Keep both sheets together|Double file|Compare sheet corners|Turn into a pair
F Unroll the second sheet|Street extension|Read the inner margin|Reverse the fold
W Divide the drawer space|Storage allotment|Count paper rolls|Share both ends
P Stamp the room card|Return label|Check the shelf number|Press the new mark
C Check the drawer map|Storage guide|Trace occupied spaces|Follow the aisle
D Set the direction tabs|Room index|Read the top arrows|Face the long drawer
S Close the street file|Room tally|Verify sheet order|Return the trolley

S Order the old street views|View series|Read the bank labels|Start with the earliest
D Locate a season on the wheel|Season entry|Compare date ranges|Turn towards the season
L Leave an uncertain interval|Date note|Mark the open span|Slide the likely date
M Place the fourth view|Bridge display|Trace the crossing|Turn the later pair
R Connect the bank changes|History set|Compare three stages|Turn through time
F Open the earliest print|Archive print|Check reverse notes|Turn back a page
W Count pre-bridge records|View tally|Group the dates|Move uncertain cards aside
P Copy the date tabs|Display tabs|Read the partial date|Stamp the known part
C Highlight the changes|Reader’s guide|Trace the new span|Check both banks
S File the finished bridge|Town history|Review the timeline|End at the crossing

D Follow the garden turn|Gate sketch|Read direction marks|Turn towards the fountain
L Continue behind the wall|Hidden section|Mark the break|Slide along the wall
M Fit both sides of the path|Garden drawing|Trace the two ends|Turn the orchard corner
P Mark a dotted passage|Lesson copy|Compare dotted spaces|Press at intervals
C Connect the visible route|Second drawing|Read hidden marks|Finish at the fountain
S Sequence the tracing sheets|Path sequence|List turning points|Begin at the gate
F Turn the tracing frame|Reverse view|Read the back outline|Flip across the wall
W Count the path dashes|Line allowance|Measure the dotted span|Distribute evenly
R Rotate the path samples|Drawing choices|Compare three lines|Turn at each bend
D Trace the whole garden|Final illustration|Check the directions|Return to the gate

S Grade the harbour colours|Evening palette|Read the sky tones|Begin with the palest
C Add the lamp reflections|Night study|Mark the bright spaces|Follow the waterfront
R Alternate dusk colours|Lamp sample|Compare the warm tones|Turn towards the quay
W Reduce to a cloth sample|Small swatch|Count colour shares|Keep the evening balance
M Set out the woven colours|Weaver’s card|Trace the brightest patch|Turn the cloth
D Face the pigment cards|Shade comparison|Check the light angle|Move into shade
F Fold the dusk painting|Colour reference|Read the inner band|Reverse the strip
L Fit one last highlight|Lamp tone|Locate the missing light|Slide towards the water
P Print the harbour key|Palette labels|Review matching marks|Stamp the samples
S Archive the evening shades|Dusk series|Index the lamp colours|Finish with the darkest

M Place the well diagram|Village guide|Trace the page grid|Turn the square
L Leave room for a paragraph|Keeper’s note|Find a free column|Slide the caption aside
W Share the page depth|Text allowance|Count remaining lines|Balance words and drawing
F Fold a smaller proof|Index sample|Compare two scales|Turn to the back
P Stamp the tiny diagram|Index mark|Read the smallest lines|Press in the margin
C Check the white spaces|Page proof|Mark the visible border|Trace the well edge
R Rotate the layout options|Page choices|Compare caption positions|Change the heading
D Orient the little map|Diagram key|Check the top mark|Turn to the path
S Order the guide pages|Village booklet|Review the index order|Finish with the key
M Fit the finished spread|Keeper’s copy|Check both drawings|Turn the final page
`,zt=`
D Orient the harbour model|Hall display|Read the compass rose|Turn towards the door
F Reverse the visitor’s chart|Opposite view|Compare the two edges|Flip across the harbour
M Match both island views|Wall chart|Trace the model islands|Turn towards the visitor
L Place the island markers|Class trip|Mark the open channel|Slide the model boat
C Trace the model crossing|Class map|Check plotted spaces|Follow the tabletop route
S Order the harbour labels|Name key|Read island names|Begin at the wall
W Divide the course counters|Teaching set|Compare the routes|Pass markers in pairs
R Turn the compass cards|Practice charts|Compare north arrows|Rotate the overlay
P Print the island symbols|Hall guide|Read the crossing marks|Press each stop
D Point the wall chart north|Final orientation|Check the top edge|Return to the doorway

L Close a skyline break|Panorama repair|Trace the horizon|Slide the low strip
S Arrange the old towers|Harbour history|Read skyline dates|Show the earlier view
D Find the moved tower|Reference drawing|Compare its bearing|Turn the viewer
M Set the horizons together|Two views|Trace the lower edge|Align the harbour
C Highlight the changed view|Keeper’s display|Mark new outlines|Compare both strips
F Open the skyline guide|Folding panorama|Read the reverse view|Turn to the quay
P Copy the tower profile|Visitor print|Check the high marks|Press the skyline
W Count the distant roofs|Roof tally|Compare the building groups|Share the counters
R Rotate the harbour sketches|View sequence|Identify old landmarks|Pass the frame
L Complete the evening strip|Final panel|Review the skyline|Close the horizon

P Set the model lamp marks|Evening class|Read the light chart|Press at each post
S Restore the lamp order|Lamp set|Compare the numbered tags|Start at the quay
R Turn the light cards|Colour change|Read the colour pattern|Change the middle group
L Place the last lantern|Warehouse model|Trace the free corner|Slide along the shore
C Check the lit windows|Harbour display|Mark the dark gaps|Follow the lamp line
D Turn the model beacons|Lamp display|Read the arrow faces|Turn towards the hall
M Set out the light strip|Night scene|Trace both banks|Pair reflected lights
F Flip the night panel|Daylight view|Read the other face|Turn towards dusk
W Divide the lamp counters|Spare lamps|Count model posts|Share between banks
P Print the harbour lights|Class record|Record the final marks|Finish by the store

W Share the broad canvas|Harbour shade|Read width marks|Even the hang
L Clear the wall hook|Hook allowance|Trace the hidden spot|Slide a fold
P Mark the open corner|Corner sample|Read the chalk marks|Press the template
F Fold a shorter shade|Tea stall order|Compare panel lengths|Fold across the width
M Match the stall panels|Market pair|Trace both edges|Turn the corner strips
S Grade canvas swatches|Cloth samples|Index the weave|Present by weight
D Face the shade drawing|Stall view|Check the outer side|Turn the plan
C Check the curtain gaps|Panel check|Locate empty marks|Trace the outer edge
R Rotate the colour bands|Stripe order|Compare three swatches|Alternate the folds
W Count the spare lengths|Canvas return|Verify the width total|Reserve a matching strip

D Orient the corner sample|Display repair|Read the triangle|Turn the patch
L Move off the border|Border allowance|Trace the old edge|Slide to the corner
M Repeat the coloured seam|Matching trim|Compare both sides|Turn against the edge
F Reduce the sample size|School miniature|Read the fold lines|Turn along the seam
C Match the two corner gaps|Display pair|Map the missing marks|Follow the triangle
S Sort the sail drawings|Teaching pack|Read model sizes|Begin with the smaller
P Print the patch outline|Pattern copy|Check the point|Press into the corner
W Divide the sample canvas|Cloth share|Count pattern pieces|Reserve the smallest
R Turn the border swatches|Colour sample|Compare the stripes|Change at the point
D Face both display sails|School delivery|Review the patch angle|Turn to the hall

W Divide the display cord|Cloth stall order|Read the basket tally|Share the lengths
L Reserve a rail length|Extra rail|Mark the remaining space|Slide the label
R Group matching coils|Paired coils|Compare length tags|Turn the basket
F Fold the paper measure|School sample|Read the short length|Turn at the model mark
S Order the coil slips|Display supply|List the rail names|Send the shortest last
M Arrange the coil basket|Market set|Sketch the rounds|Turn the upper layer
P Mark the measured ends|Cord labels|Check the measure lines|Stamp each card
D Set the cord wheel|Basket record|Read the wheel marks|Reset after a coil
C Identify the spare lengths|Stock return|Mark the unclaimed strips|Follow the basket edge
W Verify the model share|School receipt|Review total lengths|Return the measure

M Lay out a model hull|Museum model|Read the outline|Turn the model sides
R Exchange opposite planks|Matching pair|Read the side marks|Swap at the middle
D Face the coloured sides|Model display|Compare plank angles|Turn the model
F Check the mirror drawing|Mirror base|Trace a reflection|Flip the sketch
C Match the lower colours|Gallery view|Compare the bright marks|Follow the reflection
W Divide the model pieces|Model kit|Count matching groups|Balance the display
S Grade miniature planks|Spare pieces|Read the length labels|File long pieces first
P Print the hull outline|Museum card|Read the lower curve|Press along the drawing
L Place the stand label|Caption space|Mark a clear gap|Slide under the hull
M Arrange the reflected boat|Gallery setting|Inspect both views|Turn to the visitors

L Fit the middle tile|School puzzle|Inspect the empty place|Slide to the centre
S Match the puzzle ends|Replacement set|Read the piece numbers|Sort by set
D Orient the new end|Puzzle insert|Check the joint arrow|Turn towards the centre
F Lift the deck card|Extra deck|Read the underside|Turn the upper layer
M Fit the removable panel|Complete puzzle|Mark the open corners|Turn the middle pair
C Check joint marks|Pattern key|Compare the connecting lines|Follow the edge
W Divide the puzzle pieces|Two kits|Count the spare ends|Share by colour
R Turn the joining cards|Class game|Study three joins|Pass to the next pupil
P Print the answer frame|Teacher’s guide|Copy the finished shape|Stamp the corners
L Return the centrepiece|Puzzle box|Verify the deck space|Slide the lid

S Queue the model hulls|Club booking|Read the waiting list|First hull first
D Reserve exhibition time|Display slot|Read the opening hour|Turn the booking wheel
L Clear an afternoon space|Extra turn|Mark the open hour|Slide the last slot
M Pair pupil and teacher|Shared booking|Check the two cards|Align both places
W Divide the bench time|Club schedule|Count shared turns|Pass the timer
P Stamp the model tags|Collection record|Check the club marks|Mark on return
F Open the booking slate|Visitor list|Read earlier slots|Flip to the afternoon
C Mark unused places|Reserve time|Find free intervals|Start at the next hour
R Rotate the bench cards|Return visit|Check the new sequence|Change after the lesson
D Close the model room|End of exhibition|Record the last turn|Reset the club clock

S Separate the stall orders|Two vendor slips|Read the doors|Unload by vendor
F Uncover the crate letter|Unmarked delivery|Read under the strap|Open the folded note
L Restore a missing tag|Replacement label|Find the blank place|Slide under the loop
W Divide a shared order|Combined load|Count each stall’s share|Pass across the yard
P Stamp both receipts|Vendor copies|Compare the door marks|Press matching pairs
M Arrange the receiving bays|Yard booking|Trace the doorways|Turn the load cards
D Face the order signs|Gate directions|Read the entrance arrows|Turn towards the stalls
C Mark the received goods|Manifest check|Find missing marks|Check both columns
R Exchange the return crates|Crate credit|Read three return labels|Turn at the cart
S File the yard slips|Closing record|Verify each delivery|End at the second stall

W Separate cart and load|Goods only|Read the empty weight|Set the cart aside
S Match the new tray record|Second cart|Compare tray labels|Begin with empty trays
F Reveal the lower reading|Scale slip|Check the original line|Turn to the goods
R Match each net tally|Clerk’s copy|Compare gross totals|Pair the scale cards
P Record the goods total|Weight receipt|Read the deducted marks|Press the final figure
L Reserve an empty cart bay|Return bay|Locate the free scale|Slide the cart card
M Align both tally sheets|Market account|Trace matching rows|Turn the two slips
D Set the scale dial|Scale check|Read zero marks|Reset between carts
C Find duplicate weights|Correction note|Mark counted trays|Check across both carts
W Verify the market weight|Final tally|Add goods shares|Finish at zero

L Fit the tall parcel|Yard ticket|Trace a clear opening|Slide the route piece
M Turn round the parked carts|Detour card|Map the crowded yard|Turn into the side aisle
C Mark the clear passage|Dispatch board|Read blocked spaces|Follow the empty lane
D Face the next gate|New destination|Check gate arrows|Turn at the receiver
S Order the dispatch slips|Gate record|Read collection numbers|Hand over in line
R Rotate the yard passes|Replacement pass|Match gate colours|Change at the stall
P Stamp the parcel ticket|Delivery receipt|Check the gate mark|Press the return slip
W Count the waiting loads|Yard tally|Read parcels per gate|Share the free spaces
F Fold the route sketch|Pocket card|Read the reverse line|Turn at the cart row
L Open the return path|Return trip|Check the final gap|Leave the gate clear

S Name the valley bends|Class guide|Read the cloth labels|Start at the entrance
L Add the renamed path|Orchard update|Locate the old label|Slide the ribbon
R Compare the bend names|Reference list|Trace the shared path|Turn at each label
F Reverse the valley map|Return walk|Read from the far end|Turn back the folds
D Turn towards the entrance|Return direction|Compare the arrows|Face the cloth map
M Arrange the valley panels|Class display|Trace both ends|Match the middle bends
P Print the orchard name|Replacement tag|Review new lettering|Press onto the guide
C Follow the cloth trail|Path record|Mark each bend|Trace around the wall
W Share the stop markers|Group kit|Count the named turns|Pass markers by bend
S Close the valley index|Guide copy|Check the revised names|List in walking order

M Rebuild the courtyard view|Hill drawing|Trace the ridge shape|Turn the outline
L Lower the sight line|Seated view|Read the seat mark|Slide the horizon
D Turn the peak viewer|Visitor’s angle|Check the drawing slope|Face the hill
F Compare a second skyline|Class copy|Read the reverse view|Turn between sketches
C Mark common peaks|Twin panorama|Trace shared ridges|Follow the highest line
R Arrange distant hill cards|View sequence|Compare peak positions|Rotate viewpoints
P Stamp the peak symbols|Class key|Read the labels|Mark each summit
W Count visible peaks|Visitor tally|Add the hill groups|Share the counters
S List the distant ridges|Hill index|Check the skyline order|Begin by the gate
M Combine the two views|Courtyard display|Review both heights|Finish at the ridge

D Reserve courtyard stops|Caravan booking|Read rest times|Set the first arrival
L Allow a later arrival|Revised slot|Mark the free interval|Slide the first group
S Adjust the stop cards|New timetable|Read the arrival notes|Begin at the far court
R Introduce a second guide|Shared tour|Compare the guide cards|Change at the last stop
M Pair the handover slips|Tour record|Trace both routes|Turn the last panel
W Share the rest intervals|Courtyard time|Count spare turns|Balance the breaks
P Stamp the stop register|Guide receipt|Read courtyard marks|Press at every stop
C Mark available courts|Booking check|Find open hours|Follow the rota
F Fold the caravan guide|Traveller’s copy|Read the return route|Flip to the last court
D Confirm the final meeting|Last stop|Check the handover hour|Reset the register

S Separate the blue letters|Street order|Read the two names|Deliver by door
L Add the upstairs envelope|Shop delivery|Mark the upper slot|Slide into the rack
R Turn the street dividers|Grouped post|Compare shop signs|Place the shop last
F Open the return card|Reply service|Read the sending side|Flip the delivery slip
P Stamp the return letter|Scribe’s receipt|Verify return marks|Press both corners
M Arrange the letter sorter|Desk collection|Trace the two levels|Turn the street cards
D Face the house labels|Street guide|Read floor arrows|Turn to the doorway
C Check the empty pigeonholes|Post tally|Mark the cleared spaces|Work across the rack
W Count street deliveries|Route total|Share letters by floor|Pass the bundle
S File the reply slips|End of round|Read collection order|Finish at the scribe

W Share a light load|Market parcels|Read the carrier limit|Balance the cases
M Fit a roll of cloth|Cloth addition|Trace the long space|Turn around the roll
L Leave the first parcel free|Gate pickup|Mark a reachable place|Slide to the edge
S Queue the gate deliveries|Order tickets|Read the stopping order|Pack the first last
F Reveal the pickup label|Gate receipt|Read the visible side|Turn the folded slip
R Rotate the parcel cards|Reordered load|Compare package sizes|Turn to the first gate
P Mark the small carrier|Case tag|Copy the carrier mark|Press the corner
D Set the pickup clock|Collection time|Read the gate hours|Turn towards departure
C Check the carrier spaces|Loading list|Trace the open side|Follow the rim
W Recount the remaining load|Final weigh slip|Subtract the collected parcel|Shift the light cases

D Turn behind the market|Hidden courtyard|Read the address fan|Face the shop
M Compare the tiled arches|Arch drawing|Trace the two entrances|Turn the gate cards
C Mark the correct opening|Route note|Check the shared motif|Follow the inner line
L Add a second household|Shared courtyard|Find a door space|Slide beside the first
S Match both address slips|Delivery pair|Read the house labels|Begin at the near door
F Open the folded address|Inside address|Review the last line|Turn behind the shop
R Turn the arch samples|Street index|Compare small differences|Change at the second arch
W Share the letter bundles|House count|Record each total|Hand over in pairs
P Copy the courtyard mark|Letter stamp|Check the doorway sign|Press one clear symbol
D Set the return direction|Back lane guide|Trace the way out|Face the market

F Fold the long plan|Desk copy|Compare folded spans|Turn at the middle
L Align the overlapping strip|Shared measure|Find the repeating mark|Slide the overlap
W Count the span once|Length record|Read the double section|Pass over repeated units
M Fit the square on a card|Planner’s copy|Trace the outer lines|Turn the plan halves
P Mark the complete length|Pocket scale|Check the interval marks|Press across the join
D Turn the folding measure|Survey card|Read the hinge marks|Face the long edge
S File the span slips|Measure index|Verify section order|Begin at the square
C Find the duplicated line|Correction guide|Mark the common strip|Follow both copies
R Group the measured sections|Plan set|Compare three lengths|Rotate towards the desk
W Total the square|Final span|Check the combined value|Close the measure

D Orient the stair landing|Model plan|Read floor arrows|Turn the corner dial
F Reverse the upper floor|Upstairs drawing|Compare two openings|Flip the card
M Join the landing marks|Stair display|Trace the inside turn|Rotate the upper plan
R View the steps from above|Class model|Compare viewpoints|Turn back towards the base
C Trace the reverse walk|Lesson card|Mark the return turn|Follow the inner edge
S Arrange the step labels|Model key|Read floor numbers|Begin downstairs
L Fit the landing tile|Corner insert|Measure the middle space|Slide the tile home
P Copy the stair arrows|Direction signs|Check the end signs|Press opposite arrows
W Divide the paper steps|Model count|Compare two flights|Share between levels
D Reset the model turn|Teacher’s copy|Verify both directions|Face the lower floor

C Compare dotted boundaries|School plans|Locate the missing marks|Follow the border
L Place the new bench|Revised drawing|Read the tree marks|Slide past the old line
D Align both plan corners|Plan copies|Read the garden arrows|Turn the overlay
M Present matching frames|Wall pair|Trace the original trees|Turn the two sheets
P Mark only the changes|Gardener’s key|Compare the printed marks|Stamp the new line
F Unfold the earlier sheet|Archive view|Check the former edge|Reveal the old bench space
S Order the garden drawings|Plan register|Read revision dates|List the original first
R Turn the colour overlays|Comparison set|Check two boundary colours|Move to the new plan
W Count the changed places|Change tally|Compare garden sections|Separate old and new
C Trace the finished overlays|School display|Confirm both outlines|Close the dotted line
`,Ht=`
P Print a shaded price card|Fruit stall copy|Check the chalk marks|Press beside the crate
W Divide the half baskets|Half size price|Compare portion totals|Share the display
S Sort the basket labels|Size pair|Read the new prices|Begin with the small
L Fit a sample above each sign|Sample display|Map the awning rail|Slide the hook
M Match baskets and cards|Market display|Trace the two rows|Turn the samples
R Turn a shade panel|Stall fitting|Find the bright patch|Follow the sun
C Check for hidden prices|Counter review|Identify pale writing|Trace the lower row
F Open the two price sheets|Visitor sheet|Read the back list|Turn to the small baskets
D Angle the sample board|Second viewpoint|Compare the viewing sides|Turn to the queue
P Copy the full display|Stallkeeper’s record|Verify the size marks|Stamp both sets

F Fold a second receipt|Return crew copy|Read the paired slips|Turn the duplicate
C Recover a blurred line|Correction copy|Trace the remaining marks|Check the bottom row
S Compare the stall entries|Ferry account|Read the bill order|Match line by line
M Arrange the folding case|Two crew set|Map its two halves|Turn one copy outwards
L Fit the return receipt|Afternoon order|Mark a spare pocket|Slide inside
W Count the crew meals|Meal tally|Compare both totals|Share the lunch tickets
P Mark the crossing slips|Crossing record|Read departure marks|Press both copies
D Set the second crossing|Evening bill|Read the ferry clock|Turn for the return
R Change the receipt tabs|Crew handover|Compare time labels|Rotate at the quay
F Close the ferry case|Signed copy|Review both panels|Fold by crossing

W Count full and empty crates|Stall returns|Read the crate tally|Split the counters
S Insert the porter’s slip|Gate receipt|Compare gate counts|Sort by stall
L Restore the missing entry|Corrected balance|Locate the empty line|Slide the gate card
M Leave a space for the cart|Evening record|Trace the square|Turn the cart marker
P Print the evening tally|Late return slip|Read the cart mark|Stamp the pending line
D Close the daytime register|Evening shift|Record closing time|Set the changeover
R Group the empty returns|Return allowance|Check three gate slips|Pass the crate labels
C Find duplicate counts|Square audit|Mark paired entries|Follow both columns
F Open the late ledger|After hours copy|Read the carried line|Turn to the evening
W Reconcile the last cart|Day total|Check outstanding crates|Close at dusk

W Divide the blue cloth|Tailors’ shares|Count the stripes|Pass the reel
L Reserve the unused strip|Spare cloth|Read the changed measure|Slide the order line
S Match the shorter slip|Revised order|Check the two names|File by length
M Fit a sample of each stripe|Pupil’s sample|Trace the narrow piece|Turn the sample
P Copy the stripe pattern|School swatch|Read the colour breaks|Stamp each shade
F Fold the cloth measure|Sample card|Compare folded lengths|Turn the roll
D Reset the order reel|Roll record|Read the final mark|Pause at the sample
R Rotate the stripe cards|Pattern options|Compare repeating groups|Turn towards the tailor
C Mark the remaining cloth|Stock note|Trace the open band|Follow the edge
W Count the last roll|Final allocation|Add sample and orders|Return the reel

M Arrange a return counter|Orchard exchange|Trace the jar spaces|Turn the front row
L Fit a shallow tray|Small jar place|Locate the open strip|Slide to the front
S Grade the empty jars|Size exchange|Read the bottle tags|Short jars first
W Subtract a collected crate|Potter’s slip|Count the remaining jars|Pass the counters
P Mark the new inventory|Cart receipt|Read return marks|Stamp each tray
C Find a clear return space|Spare slot|Identify full shelves|Check the shallow row
F Turn the exchange cards|New lot|Read both sides|Flip after collection
D Book the orchard cart|Pickup hour|Read the cart clock|Set the next exchange
R Change the jar groups|Tray rotation|Review three sizes|Rotate by height
M Set the filled shelves|Final return|Compare both rows|Finish at the tray

D Mark the school hour|Morning commitment|Read the assembly clock|Turn back one slot
L Move the collection point|Side gate order|Locate the new entry|Slide the gate card
S Compare the teacher’s notes|Revised agreement|Check the date sequence|Read the latest first
M Pair time and entrance|Standing order|Trace both headings|Turn the note together
P Copy the chalk square|Gate sign|Read the agreed mark|Stamp beside the time
F Unfold the terms sheet|School copy|Check the other side|Turn to the entrance
W Count the chalk boxes|Order quantity|Compare weekly totals|Divide the sets
R Turn the order tabs|Next collection|Read repeated days|Move one week ahead
C Check the standing notes|Order review|Mark changed lines|Follow the open entries
D Set tomorrow’s delivery|Recurring slot|Confirm the hour|Return to the first bell

D Reserve a quiet interval|Morning appointment|Read the coach clock|Set an early turn
L Move the market booking|Changed appointment|Find the free hour|Slide to a quiet space
S Compare arrival cards|Coach schedule|List arrival times|Start with the earliest
M Pair the two calendars|Desk display|Trace matching hours|Turn the market side
C Mark the quiet spaces|Visitor’s copy|Read the clear intervals|Check both rows
R Rotate the day tabs|Repeat booking|Note the market days|Change the heading
F Unfold the week sheet|Week copy|Read the back panel|Turn to the morning
W Share the desk hours|Staff rota|Count open intervals|Reserve a break
P Print the two day signs|Reception cards|Copy the quiet mark|Press beside the time
D Preserve the early hour|Calendar update|Verify the new time|Reset the appointment wheel

S Match cards and desks|Welcome set|Read the direction signs|Start at the door
M Add a courtyard symbol|Blue desk labels|Compare the symbols|Turn towards the court
L Place a second sign|Desk addition|Trace the route gap|Slide nearer the door
D Face the entrance sign|Gate view|Read the welcome arrow|Turn to visitors
P Copy the blue square|Door print|Verify the matched mark|Stamp both signs
C Check the visible signs|Visitor’s route|Trace the open way|Begin at the gate
F Open the welcome folder|Desk guide|Check the inner map|Turn to the courtyard
W Share the welcome cards|Stock record|Count the desk copies|Divide by entrance
R Turn the route samples|Sign options|Compare three symbols|Pass the cards
S Arrange the welcome rack|Desk collection|List the visible signs|Return the blue cards

L Place a reading shelf|Rest room plan|Map the empty corner|Slide beside the chair
D Follow the curtain arc|Clearance study|Check the window side|Turn towards the seat
M Move the shelf across|Revised plan|Compare chair positions|Turn the corner panel
S Arrange the reading books|Library loan|Read the return labels|Set the low shelf first
C Mark the return path|Exit diagram|Trace clear spaces|Finish at the box
W Count the shelf places|Book allotment|Total the spare spaces|Share the books
F Fold the room plan|Visitor card|Read the lower panel|Turn to the doorway
P Copy the return sign|Box label|Check the printed shape|Stamp the library card
R Rotate the window display|New selection|Read the title cards|Change the front group
L Fit the return box|Library collection|Review the open door|Slide beside the exit

S Arrange the room keys|Group arrivals|Read room numbers|Receive in order
L Keep one hook empty|Reserved key|Locate the walker’s room|Slide the next key
D Set the late arrival|Night desk|Read the return hour|Turn to evening
R Thread the green loop|Late key tag|Check the spare loop|Turn the last card
P Mark the night handover|Guest register|Record the late room|Press the loop symbol
F Open the key ledger|Desk copy|Read the other group|Turn to the late page
M Group the key rails|Guesthouse set|Trace both rows|Turn the lower hooks
W Count returned keys|Key tally|Check the open rooms|Share between hosts
C Check unoccupied hooks|Rail review|Identify missing keys|Follow both levels
S Return the night key|Final handover|Check the room order|Close with the green loop

M Arrange the breakfast trays|Guest breakfast|Trace the court plan|Turn towards the fig tree
L Avoid the laundry cart|Changed route|Mark the blocked space|Slide past the fountain
D Turn at the fountain|Courtyard guide|Read the route arrows|Face the tree
W Share two morning cups|Extra setting|Count tray spaces|Balance the trolley
C Leave the door clear|Last delivery|Trace the free corner|Pass into the court
S Order the guest cards|Room tickets|Check table numbers|Serve by door
R Turn the cup handles|Second cup|Compare handle sides|Turn away from the rim
P Stamp the delivery list|Service record|Mark the final table|Press beside the tree
F Fold the trolley cloth|Linen return|Check clean folds|Turn at the edge
L Return the empty tray|Breakfast collection|Verify the clear way|Leave through the court

S Compare departure slips|Bag check|Read the initials|Begin at the coach
R Match the yellow patch|Owner’s claim|Compare the two bags|Turn the labels
F Open the night note|Desk record|Read the second line|Flip the tag
L Hold a place for collection|Collection shelf|Mark the reserved gap|Slide beside the desk
P Copy the cloth mark|Owner’s receipt|Read the matching sign|Stamp the claim
C Locate unclaimed tags|Shelf review|Trace the open marks|Check both shelves
W Count the luggage slips|Departure tally|Compare claimed bags|Pass the tickets
D Set a pickup hour|Desk appointment|Read the coach time|Turn to the afternoon
M Pair bags and tags|Luggage register|Compare the corners|Face the claim signs
S File the yellow ticket|Final collection|Review the handover|Close the departure book

D Draw the palm bend|Street model|Read curve marks|Turn past the trunk
L Leave space for a cart|Wider curve|Map the inside corner|Slide the path outwards
M Turn the model cart|Grocer’s review|Trace the axle line|Turn around the palm
C Draw a shaded walkway|School path|Mark the cool side|Follow the shadow
P Copy the final curve|Street card|Check edge marks|Press the new route
W Share the model tiles|Model budget|Total the street pieces|Balance the sides
F Open the old street sketch|Archive copy|Read the earlier line|Flip to the curve
S Order the corner samples|Curve set|Compare their widths|Begin with the broadest
R Rotate the road cards|Route options|Study the three bends|Change the middle section
D Finish the palm route|Council design|Verify the model turn|Face the square

M Lay out the handwork fair|Hall booking|Trace four doorways|Turn the layout tiles
L Make room for the loom|Wider stall|Mark the free side|Slide beside the wall
R Exchange the stall cards|Revised places|Read the work labels|Move around the doors
W Share the outer spaces|Display allowance|Count table lengths|Spread the stalls
C Keep the centre open|Class display|Trace both approaches|Check four entrances
S List the stallholders|Exhibition guide|Read the booth numbers|Begin by the weaver
P Stamp the doorway signs|Hall signs|Check opening marks|Repeat at every door
D Turn the central display|Display view|Read the facing arrows|Face the entrance
F Fold the fair plan|Visitor guide|Compare both halves|Turn to the centre
M Check the full hall|Final booking|Trace the open square|Finish with the cloth

C Mark a covered walk|Passenger map|Read the roof line|Follow the shelter
D Turn a station sign|Extra sign|Check the seat view|Face the waiting area
L Place a visible marker|Seat guide|Find the clear space|Slide to the aisle
M Trace the trolley turn|Porter’s plan|Map the baggage desk|Turn into cover
P Copy the painted route|Platform guide|Check the end marks|Press a continuous strip
S Order platform labels|Station index|Read each stop|Begin at the desk
F Open the rain plan|Pocket guide|Inspect both levels|Turn to the covered side
W Share the sign pieces|Supply tally|Count sheltered spans|Divide by entrance
R Rotate the route panels|Wayfinding cards|Compare three views|Turn at the baggage hall
C Join the covered paths|Rain route|Verify the clear line|Finish under shelter

S Separate table assignments|Volunteer rota|Read the task slips|Call each group
L Add a folding table|New place|Mark spare floor space|Slide towards the samples
M Place the sample groups|Shared display|Check table corners|Turn the stands
D Reserve the closing shift|Packing rota|Read departure hours|Turn to the last slot
R Assign the final team|Closing crew|Compare availability|Pass the badges
W Share the table cards|Team supplies|Count open tasks|Divide by group
C Find repeated assignments|Rota review|Trace the duplicate marks|Check both rows
F Unfold the extra table sign|Spare sign|Read its reverse|Turn towards the entry
P Mark the volunteer hooks|Door labels|Check the hook symbols|Stamp each name card
S Close the duty list|Team record|Check every volunteer|Finish by the spare hook

D Leave a handover gap|Runner’s rota|Read the quay clock|Turn before the crossing
L Move the quay duty|Delayed ferry|Find a later interval|Slide past the arrival
R Change the route cards|Revised timetable|Match the two shifts|Rotate before the bell
S File the substitute’s slip|Market cover|Read both names|Start with the market day
C Keep the crossing free|Runner’s copy|Check the blank line|Follow the rota
W Divide the runner turns|Time allowance|Count duty slots|Share the late hours
M Match two timetables|Double rota|Mark the common hours|Turn to the quay
F Open the market schedule|Spare copy|Read the return shift|Flip at the break
P Stamp the handover slips|Shift record|Verify the substitute mark|Press beside the name
D Check the final crossing|Closing schedule|Confirm the gap|Reset for morning

W Divide a notice wall|Display agreement|Read the space shares|Balance both sides
D Turn the dividing line|New layout|Compare the tall plan|Turn to the vertical
M Place both drawings|Paired display|Trace the common edge|Turn the school panel
L Leave a heading strip|Shared title|Measure the upper gap|Slide both panels down
P Print the common title|Wall notice|Check the centre marks|Press above both sides
S Order the club labels|Visitor index|Read the group names|Place by drawing
R Turn the notice pins|Pin set|Compare the top row|Change the corner colours
C Check open margins|Wall review|Identify covered spaces|Follow the heading
F Fold the signed layout|Group copies|Compare both halves|Turn towards the club
W Verify the wall shares|Final agreement|Total the display widths|Finish at the middle

L Add the returned box|Return entry|Find the spare line|Slide below the cups
W Split cups and saucers|Shelf tally|Count each kind|Move the saucer counters
M Place two stock rows|Shelf layout|Trace the boxes|Turn the lower labels
S Remove a matching set|Tea host’s order|Check both stock slips|Take the paired entries
P Print the corrected labels|Shelf cards|Read the remaining marks|Press both lines
F Turn the old stock book|Earlier tally|Check the back entry|Flip to the return
D Record collection time|Pickup register|Read the host’s slot|Turn to the return hour
C Check the shelf spaces|Count review|Trace the empty places|Read both rows
R Rotate the three labels|Box record|Compare their contents|Pass along the shelf
W Recount the last set|Day stock|Verify the cup total|Balance the two lines

M Fit the wooden letters|Class parcel|Read the packing grid|Turn the letter trays
S Separate the smaller type|Second alphabet|Compare block heights|Sort into two sets
L Open a small recess|Letter insert|Trace the block outline|Slide towards the edge
F Unfold the shallow case|Case fitting|Check the cover depth|Turn the mat flat
C Mark both letter spaces|School packing mat|Map the open shapes|Follow the two rows
W Divide the block counters|Packing tally|Count the two sizes|Share by tray
R Rotate the letter strips|Class game|Read the strip order|Turn the small set
D Orient the case label|Delivery face|Check the upright mark|Turn towards the handle
P Print the sorting mat|Teacher’s guide|Verify each recess|Press both outlines
M Close the quiet parcel|Messenger’s receipt|Review the fitted rows|Set the lid square

D Turn into the back lane|Fair day route|Read the closed gate sign|Face the side lane
L Avoid the market stalls|Changed way|Mark the blocked stretch|Slide past the stands
M Go round the old trough|Detour map|Trace the turning space|Turn back towards town
S Put the stallholders last|Final order|Read the fair tickets|Deliver along the lane
C Trace the fair circuit|Route copy|Check the open path|Finish at the square
R Rotate the cart labels|Gate change|Match labels and stops|Change after the trough
W Share the afternoon loads|Cart account|Count market deliveries|Save the final load
P Stamp the stall receipts|Delivery slips|Read the fair marks|Press beside the stand
F Fold the detour board|Pocket plan|Compare the return way|Turn the route over
D Set the return arrows|Closing route|Verify the fair entrance|Wheel home by the lane
`;let ce;const de=new Map;function ve(e){return ce||(ce=[Nt,jt,Et,It,zt,Ht].flatMap(t=>t.trim().split(`

`))),de.has(e)||de.set(e,ce[e].split(`
`).map((t,a)=>({kind:t[0],titles:t.slice(2).split("|"),tier:a}))),de.get(e)}const Vt=["Two extra moves for gold","Three extra trade tokens","One free hint","The first tool use costs no resource"];function Xe(e,t){const a=t%10;if(a===0)return[];const r=Math.floor(t/10),o=1+(Math.floor(e/3**((a-1)%5))+a)%3;return[t-1,(r+o)%4*10+a-1]}function $(e,t){const a=e.learned?.[t];if(a)return new Set(a);const r=new Set;for(let o=0;o<4;o++)for(let s=0;s<e.ranks[t*4+o];s++)r.add(o*10+s);return r}const Qe=(e,t,a)=>Number.isInteger(a)&&a>=0&&a<40&&!t.has(a)&&(a%10===0||Xe(e,a).some(r=>t.has(r)));function xe(e,t,a,r){const o=$(e,a);if(!Qe(t*3+a,o,r))return null;const s=a*4+Math.floor(r/10),n=e.ranks.map((h,l)=>h+ +(l===s)),i={...e.learned,[a]:[...o,r]};return{ranks:n,learned:i}}function Ut(e,t){const a={};for(let r=0;r<3;r++){const o=e.learned?.[r],s=new Set;if(!Array.isArray(o)||o.length>40)continue;const n=e.ranks.slice(r*4,r*4+4);for(const i of o){if(!Qe(t*3+r,s,i))break;n[Math.floor(i/10)]--,s.add(i)}!n.some(Boolean)&&s.size===o.length&&(a[r]=o)}return a}const O=(e,t)=>({kind:"steps",brief:e,words:t.split("|")}),v=(e,t)=>({kind:"weigh",brief:e,noun:t}),A=(e,t)=>({kind:"weave",brief:e,noun:t}),M=(e,t,a)=>({kind:"path",brief:e,via:t,end:a}),G=(e,t,a)=>({kind:"flow",brief:e,source:t,sink:a}),C=(e,t)=>({kind:"inspect",brief:e,noun:t}),B=(e,t,a)=>({kind:"sort",brief:e,noun:t,lanes:a.split("|")}),F=(e,t)=>({kind:"agenda",brief:e,words:t.split("|")}),Kt={Baker:[O("Prepare the first flatbreads","Measure flour|Knead dough|Rest dough|Roll rounds|Bake"),v("Pack the raisin loaves for the café","loaves"),F("Give each batch an oven slot","Pita|Date rolls|Sesame rings|Rye loaves")],Miller:[B("Grade sacks by the mill scale","sack","Fine|Medium|Coarse"),G("Set the water race that turns the mill","Stream","Wheel"),v("Reserve flour for the baker","bags")],Cook:[O("Make a bowl of oat porridge","Measure oats|Simmer|Stir|Add dates|Serve"),F("Plan four lunch deliveries","Soup|Flatbread|Pilaf|Tea"),v("Share the rice between serving bowls","portions")],"Tea host":[O("Serve the first pot of mint tea","Warm pot|Add leaves|Steep|Strain|Pour"),C("Find the mismatched date plates","plate"),M("Bring fresh water to a visitor","Well","Guest room")],Grocer:[v("Move exactly the requested dry stock","sacks"),B("Grade fruit by size for three customers","crate","Snack|Table|Juice"),F("Reserve shelf space in delivery order","Flour|Raisins|Honey|Dates")],Caterer:[v("Seat a party using complete tables","places"),A("Copy the feast tray layout","course"),F("Agree on a meal service order","Tea|Bread|Lentil soup|Fruit")],Beekeeper:[C("Spot the hives whose lids have shifted","lid"),M("Link the flower beds with a clover stop","Clover","Hives"),O("Shape beeswax wraps for the kitchen","Collect wax|Choose cloth|Apply wax|Let it set|Fold wraps")],Farmer:[A("Match the seed plan row by row","seed"),v("Fill the mill delivery from this harvest","bundles"),F("Schedule the next four beds","Wheat|Peas|Carrots|Resting bed")],Gardener:[O("Give the new border a start","Loosen soil|Sow seeds|Cover|Water|Label bed"),A("Copy the courtyard border","flower"),M("Plan a walk entirely through shaded squares","Canopy","Pond")],"Orchard keeper":[G("Carry water to the youngest palms","Cistern","Palms"),B("Separate the fruit crates by size","crate","Gift box|Market|Kitchen"),A("Repeat the reed basket border","weave")],Irrigator:[M("Find a dry route for the water cart","Well","Village"),G("Bring the channel to the orchard","Well","Grove"),C("Spot the pond markers that moved overnight","marker")],"Herd keeper":[M("Lead the herd around closed grazing land","Meadow","Barn"),G("Refill the pasture trough","Tank","Trough"),B("File herd tags in the matching register","tag","North|Central|South")],"Stable hand":[v("Put together the feed delivery","scoops"),C("Compare each numbered saddle tag","saddle"),O("Prepare a stall for the night","Clear stall|Sweep|Spread straw|Refill trough|Close gate")],"Weather scout":[C("Find the changes on the cloud chart","cloud"),v("Combine readings from the rain cups","marks"),M("Deliver a forecast along the sheltered trail","Ridge","Quay")],Carpenter:[v("Select boards that span the shelf","lengths"),C("Find the out-of-line door panels","panel"),A("Match the table’s inlaid border","panel")],Potter:[v("Pack jars into a shipment by capacity","cups"),O("Finish a clay handle in the workshop","Shape clay|Form handle|Join|Smooth|Set aside"),C("Locate the replaced tiles on a vase","tile")],Weaver:[B("Grade wool lots by thread count","lot","Light|Medium|Heavy"),v("Set aside cotton for the tailor","spools"),A("Reconstruct the striped rug pattern","thread")],Tailor:[A("Match the scarf pattern on the order slip","thread"),v("Measure a matching length of hem tape","lengths"),C("Find the patches that need new stitching","patch")],Builder:[A("Restore the roof tile pattern","tile"),G("Connect the model’s timber frame","Post","Beam"),C("Mark the finish differences for the client","finish")],Upholsterer:[v("Divide filling between the cushions","scoops"),C("Spot the mismatched curtain rings","ring"),A("Copy the guest blanket pattern","panel")],Repairer:[C("Match handles to the original design","handle"),G("Align the fittings on the display fountain","Tank","Spout"),O("Close a loose seam on a cover","Mark seam|Match thread|Pin edges|Stitch|Check fit")],Bookbinder:[O("Bind a new notebook","Fold pages|Nest sheets|Align spine|Sew|Trim thread"),A("Set the cover inlay to match the endpapers","inlay"),F("Give four volumes time in the press","Atlas|Reader|Index|Journal")],Librarian:[M("Return a borrowed story to the shelf","Desk","Stories"),B("Route books using their subject codes","volume","Maps|Stories|Crafts"),F("Agree on four collection times","Class set|Atlas|Poetry|Glossary")],Scribe:[v("Match the ink order for the new edition","measures"),A("Copy the geometric letter border","mark"),C("Check the register for changed seal marks","seal")],Teacher:[F("Set out a reading lesson for four groups","Beginners|Readers|Writers|Review"),O("Prepare a line of handwriting practice","Choose example|Rule page|Copy|Compare|Correct"),A("Recreate the class mosaic","shape")],Translator:[B("Route glossary entries by reference code","entry","Travel|Food|Work"),F("Sequence the story references for review","Opening|Journey|Arrival|Return"),C("Mark the changed symbols in the print proof","symbol")],Archivist:[C("Compare the seals on two copied records","stamp"),M("Move a file through the reading archive","Index","Vault"),F("Rebuild the register in chronological order","Survey|Notice|Request|Reply")],Illustrator:[G("Connect the line drawing into one stroke","Ink","Edge"),B("Sort colour swatches by tone value","swatch","Light|Midtone|Dark"),A("Lay out the page border","inlay")],Pilot:[M("Steer the harbour ferry past the channel marker","Buoy","Pier"),C("Find changed signal flags on the horizon","flag"),G("Trace an unbroken line through the night chart","Beacon","Quay")],"Sail maker":[A("Set the stripe order in the sail panels","stripe"),C("Find the missing marks on the patch plan","patch"),v("Select coils for the loft delivery","lengths")],Shipwright:[v("Lay out planks to span the model deck","lengths"),G("Connect the model hull from end to end","Bow","Stern"),F("Book the dry dock for four boats","Ferry|Cutter|Skiff|Barge")],Porter:[B("Assign freight by cargo code","box","Pier|Warehouse|Market"),v("Balance the handcart load","measures"),M("Take a signed delivery to the old warehouse","Quay","Store")],Guide:[M("Show a traveller the valley crossing","Spring","Camp"),C("Spot the new trail signs on the summit map","sign"),F("Plan the caravan departure board","Porters|Water cart|Riders|Cooks")],Courier:[B("Separate letters by district number","letter","Harbour|Garden|Old town"),v("Fit the morning parcels into one basket","measures"),M("Bring a late letter past the post desk","Post desk","Home")],Surveyor:[v("Measure the garden frontage using whole ropes","lengths"),G("Link the corner markers around a model house","Peg","Gate"),C("Check which boundary markers differ","peg")],"Market clerk":[B("Send produce to the correct price table","basket","Small stall|Retail|Bulk"),C("Compare the marks on a pair of receipts","mark"),v("Match the value of the sale","coins")],Trader:[F("Plan collection times with four suppliers","Grocer|Baker|Farmer|Weaver"),v("Exchange an equal measure of grain","measures"),O("Make a clear agreement at the stall","Ask what is needed|Check stock|Agree price|Exchange|Write receipt")],Medic:[F("Give visitors a time at reception","First visit|Review|Supplies|Records"),B("File clinic slips by their printed desk code","slip","Welcome|Records|Rooms"),M("Lead a visitor through the quiet courtyard","Garden","Rest room")],Steward:[F("Allocate the guest house arrival times","Courier|Pilot|Teacher|Porter"),M("Bring fresh blankets from the linen room","Linen","Guest room"),C("Check the room tags before guests depart","tag")],Planner:[G("Join a lane between the market and the school","Market","School"),A("Copy the public hall floor plan","tile"),M("Walk a new connection through the bus network","Square","Station")],Coordinator:[B("Send the work crews to their assigned courtyards","team","West|Central|East"),F("Share the council room during a busy morning","Builder|Teacher|Trader|Guide"),O("Record the council’s agreement","Gather requests|Discuss|Agree terms|Sign record|File copy")],Storekeeper:[C("Locate the shelf changes after the market","box"),v("Choose complete boxes for a shipment","measures"),M("Carry a parcel through the delivery yard","Scale","Gate")]},Ye=S.map(e=>Kt[e.title].map((t,a)=>({...t,spec:a,name:e.specs[a]}))),E=e=>Array.from({length:e},(t,a)=>a);function Jt(e){let t=e>>>0;const a=o=>(t=Math.imul(t,1664525)+1013904223>>>0,Math.floor(t/4294967296*o));function r(o){const s=o.slice();for(let n=s.length-1;n>0;n--){const i=a(n+1);[s[n],s[i]]=[s[i],s[n]]}return s}return{pick:a,shuffle:r}}const oe=(e,t)=>e.every((a,r)=>t[r]===a),$e=(e,t)=>e.slice(t).concat(e.slice(0,t)),De=(e,t,a)=>e.map((r,o)=>o===t?a:r);function ie(e,t){return[e-t,e+1,e+t,e-1].map((a,r)=>a<0||a>=t*t||r===1&&a%t===0||r===3&&e%t===0?null:a)}function K(e,t,a,r){const o=[[a]],s=new Set([a]);for(const n of o){const i=n.at(-1);if(i===r)return n.slice(1);for(const h of ie(i,e))h===null||t.includes(h)||s.has(h)||(o.push([...n,h]),s.add(h))}return null}function Xt(e){return K(e.n,e.blocked,e.position,e.visited?e.goal:e.checkpoint).length}function Qt(e,t){const a=Math.floor(e/2)*e+1+t.pick(e-2),r=e*e-1,o=[];for(const n of t.shuffle(E(r-1).map(i=>i+1))){if(n===a)continue;const i=[...o,n];if(K(e,i,0,a)&&K(e,i,a,r)&&o.push(n),o.length>=e+1)break}const s=K(e,o,0,a).length+K(e,o,a,r).length;return{n:e,goal:r,checkpoint:a,blocked:o,position:0,visited:!1,par:s,size:e*e}}const We=[[0,1,5,6,10,14,15],[0,4,5,9,10,6,7,11,15],[0,1,2,6,5,9,13,14,10,11,15],[0,4,8,9,5,6,10,14,15],[0,1,5,4,8,12,13,14,10,11,15],[0,4,5,6,2,3,7,11,10,14,15]],Be=(e,t)=>1<<ie(e,4).indexOf(t),_e=e=>e<<1&15|e>>3;function Yt(e){const t=[];e.pipes[0]&8&&t.push(0);for(const a of t)for(const[r,o]of ie(a,4).entries())o===null||t.includes(o)||e.pipes[a]&1<<r&&e.pipes[o]&1<<(r+2)%4&&t.push(o);return t}function $t(e){const t=We[e.pick(We.length)],a=Array(16).fill(0);for(const[s,n]of t.entries())a[n]=(s?Be(n,t[s-1]):8)|(s+1<t.length?Be(n,t[s+1]):2);let r=0;return{pipes:a.map((s,n)=>{if(!s)return[3,6,9,12,5,10][e.pick(6)];const i=s===5||s===10?2:4,h=n===0?1:e.pick(i);r+=h;for(let l=0;l<i-h;l++)s=_e(s);return s}),target:a,route:t,par:r,size:16,n:4}}function _t(e,t){let a=0;const r=[],o=E(e).map(()=>{const s=t.shuffle(E(e)),n=1+t.pick(e-1);return r.push($e(s,e-n)),a+=n,s});return{n:e,size:e,target:o,fabric:r,par:a}}function Zt(e,t){const a=e*3,r=E(a).map(()=>t.pick(6)),o=t.shuffle(E(a)).slice(0,e-1),s=r.map((n,i)=>o.includes(i)?(n+1+t.pick(5))%6:n);return{n:e,size:a,before:r,after:s,faults:o,par:o.length}}function ea(e,t){const a=t.shuffle(E(12).map(n=>n+1)).slice(0,e?8:6),r=a.length,o=t.shuffle(a).slice(0,e?4:3).reduce((n,i)=>n+i,0),s=[];for(let n=1;n<1<<r;n++){const i=E(r).filter(h=>n&1<<h);i.reduce((h,l)=>h+a[l],0)===o&&s.push(i)}return{target:o,weights:a,size:r,total:0,solutions:s,par:Math.min(...s.map(n=>n.length))}}function ta(e,t){const a=e.kind==="agenda",r=a?t.shuffle(e.words):e.words,o=a?[r[1]+" follows "+r[0]+" immediately.",r[2]+" comes after "+r[1]+".",r[3]+" is last."]:[],s=t.shuffle(r);return oe(s,r)&&s.reverse(),{clues:o,labels:s,order:r,par:r.length,size:r.length}}function aa(e,t){const a=e?4:3,r=t.shuffle(E(a*3).map(s=>s+1)).slice(0,e?8:6),o=E(3).map(s=>[s*a+1,(s+1)*a]);return{lots:r,span:a,limits:o,size:3,par:r.length}}function ra(e,t,a=0){const r=Ye[e][t],o=Jt((e+1)*73129+(t+1)*3449+a*29171>>>0),s=a>=3,n=s?5:4;let i;switch(r.kind){case"steps":case"agenda":i=ta(r,o);break;case"sort":i=aa(s,o);break;case"inspect":i=Zt(n,o);break;case"weigh":i=ea(s,o);break;case"weave":i=_t(n,o);break;case"path":i=Qt(n,o);break;case"flow":i=$t(o);break;default:throw Error("No table for "+r.kind)}return{...r,...i,round:a,job:e,moves:0,misses:0,chosen:[],done:!1,feedback:"",last:null}}function Ze(e,t){if(!Number.isInteger(t)||t<0||t>=e.size||e.done)return e;const a={...e,last:t,moves:e.moves+1,feedback:""},r=o=>({...a,misses:e.misses+1,feedback:o});switch(e.kind){case"steps":case"agenda":{if(e.chosen.includes(t))return e;const o=e.labels[t];if(o!==e.order[e.chosen.length])return r(e.kind==="agenda"?"The timetable rules out that slot.":"A step is missing before "+o.toLowerCase()+".");a.chosen=[...e.chosen,t],a.done=a.chosen.length===e.order.length;break}case"sort":{const o=e.lots[e.chosen.length],[s,n]=e.limits[t];if(o<s||o>n)return r(o+" is outside "+s+" to "+n+".");a.chosen=[...e.chosen,t],a.done=a.chosen.length===e.lots.length;break}case"inspect":{if(e.chosen.includes(t))return e;if(!e.faults.includes(t))return r("That mark already matches.");a.chosen=[...e.chosen,t],a.done=a.chosen.length===e.faults.length;break}case"weigh":{const o=e.chosen.includes(t);a.chosen=o?e.chosen.filter(s=>s!==t):[...e.chosen,t],a.total=e.total+(o?-1:1)*e.weights[t],a.done=a.total===e.target,a.total>e.target&&(a.feedback="Over by "+(a.total-e.target)+". Tap a highlighted box to take it out.");break}case"weave":{if(oe(e.fabric[t],e.target[t]))return e;a.fabric=De(e.fabric,t,$e(e.fabric[t],1)),a.done=a.fabric.every((o,s)=>oe(o,e.target[s]));break}case"path":{if(t===e.position||e.blocked.includes(t)||!ie(e.position,e.n).includes(t))return e;a.position=t,a.visited=e.visited||t===e.checkpoint,a.done=a.visited&&t===e.goal,!a.visited&&t===e.goal&&(a.feedback="Visit "+e.via+" before finishing.");break}case"flow":{a.pipes=De(e.pipes,t,_e(e.pipes[t])),a.done=!!(a.pipes[15]&2)&&Yt(a).includes(15);break}}return a}function et(e){if(e.done)return null;switch(e.kind){case"steps":case"agenda":return e.labels.indexOf(e.order[e.chosen.length]);case"sort":return Math.floor((e.lots[e.chosen.length]-1)/e.span);case"inspect":return e.faults.find(t=>!e.chosen.includes(t));case"weave":return e.fabric.findIndex((t,a)=>!oe(t,e.target[a]));case"path":return K(e.n,e.blocked,e.position,e.visited?e.goal:e.checkpoint)[0];case"flow":return e.route.find(t=>e.pipes[t]!==e.target[t]);case"weigh":return e.solutions.map(a=>[...e.chosen.filter(r=>!a.includes(r)),...a.filter(r=>!e.chosen.includes(r))]).sort((a,r)=>a.length-r.length)[0][0];default:return null}}const qe=(e,t,a,r=[])=>r.reduce(Ze,ra(e,t,a)),oa={steps:["Checklist","See the step immediately after a named task."],agenda:["Time card","Check a fixed slot in the timetable."],inspect:["Inspection frame","Count corrections left in each row."],sort:["Manifest","Count the remaining lots for each range."],weigh:["Packing slip","See the difference and the smallest number of boxes for a full load."],path:["Trail gauge","Read the shortest distance to the next stop."],weave:["Repeat chart","Read the number of shifts remaining on each row."],flow:["Grid tracing","See the rows used by the workshop plan."]};function er(e){const t=e.chosen.length;switch(e.kind){case"steps":{const a=Math.min(t+1,e.order.length-1);return e.order[a-1]+" comes just before "+e.order[a]+"."}case"agenda":{const a=Math.min(t+1,e.order.length-1);return"The booking for slot "+(a+1)+" is "+e.order[a]+"."}case"weigh":{const a=e.target-e.total;return(a<0?"Remove ":"Add ")+Math.abs(a)+" "+e.noun+". The shortest packing list uses "+e.par+" "+(e.par===1?"box":"boxes")+"."}case"inspect":{const a=[0,0,0];for(const r of e.faults)e.chosen.includes(r)||a[Math.floor(r/e.n)]++;return"Changes left, top to bottom · "+a.join(" / ")}case"sort":{const a=e.lots.slice(t);return e.lanes.map((r,o)=>r+" "+a.filter(s=>Math.floor((s-1)/e.span)===o).length).join(" · ")+" remaining"}case"flow":return"One solution uses these tile counts from top to bottom · "+[1,2,3,4].map(r=>e.route.filter(o=>Math.floor(o/4)===r-1).length).join(" / ");case"weave":return"Shifts remaining, top to bottom · "+e.fabric.map((r,o)=>r.indexOf(e.target[o][0])).join(" / ");case"path":{const a=Xt(e);return(e.visited?e.end:e.via)+" is "+a+(a===1?" step":" steps")+" away by the shortest route."}}}const sa={Baker:["Morning basket","The school receives a covered basket of warm bread before the first lesson.","0024147e81ff7e00","batch"],Miller:["The turning mill","The sluice is open again. The grain bins are full for winter.","8118244299661881","wheels"],Cook:["Three meals together","The long table stays open from breakfast until the last bowl of rice.","240912007e815a3c","rest"],"Tea host":["Courtyard tea service","A second pot of fresh tea is ready by the water jar for late arrivals.","1824187e7f45463c","support"],Grocer:["The pantry shelf","The first oranges are set aside for the children on the lane.","06183c42a981423c","reserve"],Caterer:["Lantern supper","Every table has a tray and the courtyard helpers sit down to eat.","00183c4281ff0018","margin"],Beekeeper:["Cloth for the honey jars","Reusable wax covers replace the old cloth ties at the honey stall.","24669d9942996624","notes"],Farmer:["The resting field","A harvest leaves enough grain to rest two fields until spring.","1225542a54181010","reserve"],Gardener:["The shade walk","A path of deep green runs all the way from the gate to the pond.","3c427e5a3c187e24","rest"],"Orchard keeper":["Fruit for the journey","A new basket of ripe dates hangs from each caravan cart.","6c9218249208183c","batch"],Irrigator:["First water","A line of dark soil reaches the last bed in the orchard.","181824244281423c","wheels"],"Herd keeper":["Grazing circuit","The new register keeps the family herd close to shade and drinking water.","18187e18187e1818","support"],"Stable hand":["An open stall","A sheltered stall and a fresh feed basket wait at each end of the route.","3c428181a581423c","margin"],"Weather scout":["The rain record","The harbour receives a season of rain readings in time for the ferry meeting.","00384c42817e542a","notes"],Carpenter:["The reading table","An inlaid table takes the place of two narrow desks in the library.","007eff0081422424","batch"],Potter:["Clay from the canal","The new public kitchen has a matched set of glazed storage jars.","3c2424428181423c","reserve"],Weaver:["The long runner","The last red stripe reaches the far end of the meeting hall.","aa55ff6699ff55aa","wheels"],Tailor:["Festival scarves","The welcome team ties the matching scarves over the guest house rail.","6336499264489122","notes"],Builder:["First light on the roof","The first family to move in finds a courtyard sheltered from the wind.","182442ff81bdada5","rest"],Upholsterer:["The window seat","A new set of cushions turns the landing into a quiet reading corner.","4266425a5a7e3c24","support"],Repairer:["New life for old goods","The repaired fountain runs beside a row of mended market covers.","0609090e18244830","margin"],Bookbinder:["The journeys edition","An atlas, a reader and a slim journal travel together in a new case.","7e425a427e42627e","wheels"],Librarian:["The travelling shelves","A small shelf of maps, stories and craft books reaches the valley school.","003c24a5a5a5bdff","reserve"],Scribe:["The welcome ledger","Visitors can leave a letter for the next traveller in the new register.","030609122448907f","notes"],Teacher:["The classroom mosaic","Every group contributes a tile and the final pattern fills the school wall.","182442a599422418","support"],Translator:["The facing pages","Two editions open at the same passage for a shared reading lesson.","006699998181995a","rest"],Archivist:["The missing survey","The last sheet of the survey returns to its place beside the council reply.","3c24ff81999981ff","margin"],Illustrator:["Border of the sea","A narrow line of blue tiles in the page margin follows the bends of the harbour.","99663c42c33c6699","batch"],Pilot:["The evening sailing","The final passenger can now cross the harbour after the market closes.","181c1e1918ff423c","wheels"],"Sail maker":["Striped canvas","The ferry can be recognised from shore by the three stripes on its sail.","10181c161b1d1f10","batch"],Shipwright:["A boat for the school","A small passenger boat takes its place at the school landing.","00003c24ff423c99","support"],Porter:["First freight","The old warehouse receives its first cargo by handcart from the new pier.","80403e22241e0a0a","margin"],Guide:["Valley path","A shaded crossing and a recorded spring bring the old valley path back into use.","081422559588ff00","rest"],Courier:["The evening letter","Even the last letter makes it home before the lamps are put out.","00ff815a248181ff","reserve"],Surveyor:["Orchard boundary","A family can plant their last row inside the agreed boundary.","01030509112141ff","notes"],"Market clerk":["The price board","Receipts and shelf prices now agree at every row of stalls.","ff8155ffabff81ff","notes"],Trader:["A fair exchange","The bakery and farm have the same written record of their first grain exchange.","18ff185a99ff183c","margin"],Medic:["The quiet waiting room","Visitors can wait in a shaded courtyard until their appointment.","1818ff818181ff00","rest"],Steward:["Linen for the hostel","The latest arrival finds a made bed and a folded blanket by the door.","8040bc8181ff8181","batch"],Planner:["The school link","A footpath shortens the walk from the bus stop to the school gate.","447c44ff223e2200","wheels"],Coordinator:["A shared timetable","All six courtyards can borrow the same work crew without a clash.","42ff8181bd81ff00","support"],Storekeeper:["The winter store","Every delivery can now reach a labelled shelf by a clear aisle.","ff995a3c241842ff","reserve"]},na={batch:["perfect","tokens for gold"],wheels:["grace","moves for gold"],rest:["shift","shift energy"],support:["partner","tokens with a partner"],reserve:["reserve","resource capacity"],margin:["fee","tokens per commission"],notes:["help","clues without losing gold"]},Oe=S.map(e=>{const[t,a,r,o]=sa[e.title],[s,n]=na[o],i=r.match(/../g).map(h=>parseInt(h,16));return{title:t,story:a,stamp:i,stat:s,effect:n}});function Ce(e){return e?.showcase?Math.min(...e.showcase):0}function ia(e){const t=e.pin,a=Ce(e.books[t]);return a&&Oe[t]?{...Oe[t],tier:a,id:t}:null}function ge(e){return!!((e.earned>=12||e.prestige)&&e.completed.every(Boolean))}const Te=e=>e.focus+(e.exhibit?3:0),Ge=e=>e.exhibit?31+e.shown[e.focus]:e.completed[e.focus]-e.shown[e.focus];function tt(e,t,a,r,o){const s=[["Use "+e.signature+".",r.boost],["Finish without clues, signatures or ultimates.",!r.hints&&!r.boost&&!r.ultimate],["Have "+e.partner+" join the work by earning 3 XP there.",a.joined],["Finish in "+o.par+" moves or fewer.",o.moves<=o.par],["Train four points in "+e.specs[t]+".",a.tier>=4],["Finish without corrections.",o.misses===0]],[n,i]=s[(e.index+t)%s.length];return{goal:n,met:i}}const at=[{title:"Community kitchen",benefit:"Recover 1 energy after every commission.",purpose:"Carry a shared lunch from the mill to the town tables.",orders:[["Miller",1,"Mill the grain"],["Baker",0,"Make the bread"],["Grocer",1,"Sort vegetables"],["Cook",1,"Schedule lunch"],["Tea host",0,"Pour tea"],["Caterer",1,"Pack trays"],["Beekeeper",2,"Wrap leftovers"]]},{title:"Orchard canal",benefit:"Gain 1 extra resource unit after every commission.",purpose:"Bring water to the fruit trees and shelter the returning herd.",orders:[["Weather scout",1,"Compare rainfall"],["Irrigator",1,"Open the canal"],["Farmer",2,"Rotate the beds"],["Gardener",2,"Set out shade"],["Orchard keeper",0,"Reach the palms"],["Herd keeper",1,"Fill water stops"],["Stable hand",2,"Prepare stalls"]]},{title:"Repair courtyard",benefit:"Pay 4 fewer tokens for each new trade tool.",purpose:"Give neighbours a place to mend furniture and cloth.",orders:[["Builder",1,"Fit the frame"],["Carpenter",0,"Build shelves"],["Potter",0,"Supply jars"],["Weaver",1,"Deliver cotton"],["Tailor",2,"Mend cloth"],["Upholsterer",0,"Fill cushions"],["Repairer",0,"Fit handles"]]},{title:"Lending library",benefit:"Use one more clue per commission without losing gold.",purpose:"Take a local book from its first draft to the school shelves.",orders:[["Scribe",1,"Rule the borders"],["Translator",2,"Read proofs"],["Illustrator",2,"Design the page"],["Bookbinder",0,"Sew the book"],["Archivist",1,"File a copy"],["Librarian",0,"Shelve the volume"],["Teacher",0,"Book a reading"]]},{title:"Ferry crossing",benefit:"Allow 2 more moves for gold on every commission.",purpose:"Connect the harbour landing with the inland mail route.",orders:[["Surveyor",2,"Mark the landing"],["Shipwright",1,"Join the hull"],["Sail maker",0,"Set sail colours"],["Pilot",0,"Plot the crossing"],["Porter",2,"Deliver cargo"],["Guide",0,"Show the valley path"],["Courier",2,"Take the first letter"]]},{title:"Travellers’ hostel",benefit:"Earn 2 extra tokens on every commission.",purpose:"Prepare the square to receive travellers from the harbour.",orders:[["Planner",2,"Connect the station"],["Coordinator",1,"Set staff hours"],["Storekeeper",1,"Pack supplies"],["Trader",0,"Arrange arrivals"],["Market clerk",2,"Check totals"],["Medic",0,"Open reception"],["Steward",1,"Welcome guests"]]}].map((e,t)=>({...e,d:t,orders:e.orders.map(([a,r,o])=>({job:S.find(s=>s.title===a),spec:r,task:o}))})),rt=(e,t)=>!!e.books[t.job.index]?.completed?.[t.spec];function tr(e,t){const a=at[t],r=a.orders.map(s=>({...s,done:rt(e,s)})),o=r.filter(s=>s.done).length;return{...a,tasks:r,total:o,complete:o===r.length}}function ha(e){return at.map(t=>t.orders.every(a=>rt(e,a)))}const D={points:120,prestige:3,energy:60,resource:12,XP:12,fee:80},Ne=[["Endurance","Adds 1 shift energy"],["Barter","Adds 1 token to work and orders"],["Practice","Adds 2 study marks to each correct order"],["Rhythm","Adds 2 rest marks to each correct order"]],ot={grace:e=>e+" extra move"+(e===1?"":"s")+" for gold",reserve:(e,t)=>"+"+e+" maximum "+t.resource.toLowerCase(),rest:e=>"recover "+e+" extra energy on completion",recharge:(e,t)=>"recover "+e+" more "+t.resource.toLowerCase()+" on completion",help:e=>e+" clue"+(e===1?"":"s")+" without losing gold",fee:e=>"+"+e+" tokens per commission",partner:(e,t)=>"+"+e+" tokens when "+t.partner.toLowerCase()+" has joined",perfect:e=>"+"+e+" tokens for gold",base:e=>"+"+e+" career XP per commission",bonus:e=>"+"+e+" career XP for gold",refund:(e,t)=>"recover "+e+" "+t.resource.toLowerCase()+" after an ultimate",discount:e=>"reduce ultimate cost by "+e,tolerance:e=>e+" extra correction"+(e===1?"":"s")+" for gold",shift:e=>"+"+e+" energy on a new shift",mentor:(e,t)=>t.partner+" earns "+e+" career XP when helping"},st=[[["grace"],["reserve"],["rest"],["tolerance"],["shift"],["grace"],["partner",2],["reserve"],["rest"],["mentor"]],[["fee"],["perfect"],["partner"],["fee"],["perfect",2],["fee"],["partner",2],["fee"],["perfect",3],["fee",3]],[["help"],["base"],["bonus"],["grace"],["tolerance"],["help"],["base"],["bonus"],["mentor"],["bonus",2]],[["recharge"],["grace"],["reserve"],["rest"],["recharge"],["refund"],["reserve"],["grace"],["refund"],["discount"]]];function ar(e,t){const a=Ye[e.index][t],r=e.index*3+t,o=ve(r);return st.flatMap((s,n)=>s.map(([i,h=1],l)=>{const c=o[l],p=c.titles[n],d=n*10+l,u=n===2&&l===3?oa[a.kind]:null,m=u?u[0]:p,w=n+4*t;return{id:e.index+"."+t+"."+n+"."+l,parent:l?e.index+"."+t+"."+n+"."+(l-1):null,title:m,skill:p,index:d,card:c.titles[0],kind:c.kind,parents:Xe(r,d),field:Vt[n]+" on “"+c.titles[0]+"”.",track:Ne[n][0],tier:l+1,branch:n,slot:w,stat:i,amount:h,effect:Ne[n][1]+" and "+ot[i](h,e)+"."+(u?" "+u[1]:"")}}))}const la=(e,t)=>{const a=Object.fromEntries(Object.keys(ot).map(r=>[r,0]));for(const r of $(e,t)){const[o,s=1]=st[Math.floor(r/10)][r%10];a[o]+=s}return a},nt=e=>Object.values(e.books).reduce((t,a)=>t+(a.prestige||0),0),Se=e=>!!e&&(e.earned>=3||e.prestige>0);function _(e,t,a,r){const o=Ue(t,r),s=Se(e.books[a.partnerId]),n=nt(e),i=la(t,r),h=ha(e),l=ia(e);l&&(i[l.stat]+=l.tier),h[0]&&i.rest++,h[1]&&i.recharge++,h[3]&&i.help++,h[4]&&(i.grace+=2),h[5]&&(i.fee+=2);const c=ye(a,r),p=e.claimed?.[c]||0,d=Tt(p*3),u=H[c][2],m=t.equipped||0,w=Math.min(D.resource,5+ +(e.background===3)+i.reserve+ +(m===2)+Math.min(2,t.prestige||0)),T=Math.min(t.power??2,w),k=$(t,r).has(23),f=t.completed?.[r]||0,q=i.rest+(m===1?1:0),P=f>=6,R=i.grace+2*+(e.background===5)+Number(s)+ +(d.rank>=3),b=f<3?"Apprentice":P?"Master":"Journeyman",L=4-i.discount,g=f>=3||o>=8;return{annotated:k,pin:l,awards:h,skill:i,tier:o,joined:s,seals:n,studied:c,practice:d,perk:u,active:m,cap:w,power:T,personal:f,rest:q,endgame:P,grace:R,level:b,ultimateCost:L,gate:g}}const rr={Heat:"Add a second batch worth 5 extra tokens.",Charge:"Advance two puzzle moves automatically.",Supplies:"Pack spare stock for 3 tokens and 1 extra career XP.",Fuel:"Advance once and allow two extra moves for gold.",Stamina:"Restore 2 energy and mark the next two moves.",Focus:"Mark the next three moves and forgive one correction."},or=["Recover 4 energy and gain 2 career XP.","Restore the whole shift and recover 2 extra resource units.","Earn 8 extra tokens and 1 career XP.","Earn 3 extra career XP.","Earn 5 tokens, restore 3 energy and recover 1 resource unit.","Earn 4 tokens and teach your partner 2 career XP."],sr=["No extra tool fitted.","Restore 1 energy on each commission.","Raise resource capacity by 1 and gain 2 tokens on gold work."],ca=[0,12,24],da=(e,t)=>t===0?0:ca[t]-(e.awards[2]?4:0),J=()=>({earned:0,orders:0,spent:0,tokens:0,sequence:0,study:0,rest:0,gear:[0,0,0],ranks:Array(12).fill(0),completed:[0,0,0],ratings:[0,0,0],exhibit:!1,shown:[0,0,0],showcase:[0,0,0],focus:0,prestige:0,power:2,tools:0,equipped:0,dispatches:{}}),je=()=>({moves:[],hints:0,clue:!1,boost:!1,ultimate:!1,guided:0}),ae=(e,t,a)=>e.map((r,o)=>o===t?a:r),me=180,Ee=(e,t)=>Math.max(0,Math.min(t,D.points-e.earned)),pa=2;function ua(e,t){const a=e.career,r=S[a],o=t.focus,s=_(e,t,r,o);let n=t.dispatches[Te(t)]||je(),i=qe(a,o,Ge(t),n.moves);(i.done||i.moves!==n.moves.length)&&(n=je(),i=qe(a,o,Ge(t)));const h=n.clue||n.guided>0?et(i):null,l=pa,c=t.exhibit?tt(r,o,s,n,i):null;return{job:r,info:s,puzzle:i,run:n,hint:h,cost:l,maximumMoves:me,goal:c}}function ga(e,t,a){const r=S[e.job].resource,{skill:o,grace:s}=a,n=e.par+s+Number(t.boost&&r==="Fuel")*2,i=o.tolerance+Number(t.boost&&r==="Focus"),h=o.help,l=e.misses>i,c=e.moves>n+e.misses,p=t.hints>h;return{stars:3-Number(l||c)-Number(p),limit:n,free:i,allowed:h,missed:l,over:c,help:p}}function ma(e,t,a,r,o,s,n,i){const{job:h,info:l}=r,{skill:c,tier:p,joined:d,endgame:u,rest:m,active:w,practice:T}=l,k=t.focus,f=t.exhibit?tt(h,k,l,s,o):null,q=ga(o,s,l),P=f&&!f.met?Math.min(q.stars,2):q.stars,R=P===3,b=h.resource,L=s.boost?b==="Heat"?5:b==="Supplies"?3:0:0,g=s.ultimate?h.district:-1,j=t.prestige,W=a.basePay+Math.floor(p/4)+P+L+c.fee+(d?1+c.partner:0)+(R?c.perfect+2*+(w===2):0)+(u?2:0)+(g===2?8:g===4?5:g===5?4:0)+j,V=Math.min(D.fee,W+(t.exhibit?2:0)),X=Ke(e,S).studyBonus,Pe=2+Number(d&&e.background===4)+c.base+(R?1+c.bonus:0)+Number(u)+X+Number(s.boost&&b==="Supplies")+ +(T.rank>=6)+(g===0?2:g===2?1:g===3?3:0),ee=Ee(t,Math.min(D.XP,Pe)),he=m+(g===0?4:g===1?a.cap:g===4?3:0),te=1+c.recharge+(s.ultimate?c.refund:0)+(g===1?2:g===4?1:0),U={...J(),...e.books[h.partnerId]},le=Ee(U,(d?c.mentor:0)+(g===5?2:0)),Ae={...t.dispatches};delete Ae[Te(t)];const kt={...t,dispatches:Ae,shown:t.exhibit?ae(t.shown,k,t.shown[k]+1):t.shown,showcase:t.exhibit?ae(t.showcase,k,Math.max(P,t.showcase[k])):t.showcase,spent:Math.max(0,i+1-he),power:Math.min(l.cap,n+te),earned:t.earned+ee,tokens:t.tokens+V,completed:ae(t.completed,k,t.completed[k]+1),ratings:ae(t.ratings,k,Math.max(P,t.ratings[k])),last:{spec:k,exhibit:t.exhibit,goalMet:f?.met??!1,stars:P,xp:ee,tokens:V,moves:o.moves,helping:le,signature:s.boost,ultimate:s.ultimate}},Le={...e.books,[e.career]:kt};return le&&(Le[h.partnerId]={...U,earned:U.earned+le}),{...e,books:Le}}const fa=["move","clue","signature","ultimate","resetProject"];function ka(e,t,a,r,o){const s=ua(e,t),{job:n,info:i,cost:h}=s;let l={...s.run},c=s.puzzle,p=i.power,d=t.spent;const u=()=>({...e,books:{...e.books,[e.career]:{...t,power:p,spent:d,dispatches:{...t.dispatches,[Te(t)]:l}}}});if(r==="resetProject")return l={...l,moves:[],clue:!1,guided:0},u();if(r==="clue")return l.clue||l.guided?e:(l.clue=!0,l.hints++,u());if(r==="ultimate")return!i.gate||l.ultimate||p<i.ultimateCost?e:(p-=i.ultimateCost,l.ultimate=!0,u());if(!a.energy||l.moves.length>=me||c.done)return e;if(r==="signature"){if(l.boost||p<h)return e;if(l.boost=!0,p-=h,n.resource==="Stamina"&&(d=Math.max(0,d-2),l.guided=2),n.resource==="Focus"&&(l.guided=3),!["Charge","Fuel"].includes(n.resource))return u()}else if(r!=="move")return e;const m=r==="signature"&&n.resource==="Charge"?2:1;for(let w=0;w<m&&!c.done&&l.moves.length<me;w++){const T=r==="signature"?et(c):o,k=Ze(c,T);if(k===c)return e;k.misses>c.misses?d++:l.guided>0&&l.guided--,l.clue=!1,l.moves=[...l.moves,T],c=k}return c.done?ma(e,t,a,s,c,l,p,d):u()}const nr={S:["Swap","Swap a tile with the one to its right."],R:["Carousel","Move the last of the three tiles to the front. The first two slide right."],F:["Fold","Reverse every tile from the left edge through the tile you choose."],L:["Slide","Slide a tile into the adjacent gap. No diagonals."],M:["Tray","Turn the four tiles around a corner clockwise."],W:["Portions","Pass one unit to the next stack. The last stack passes to the first."],D:["Dials","Turn this dial and the next forward one step. After 4 comes 1. The last turns with the first."],P:["Print","Stamp or clear this square and its neighbours in the same row."],C:["Cross","Change the chosen square and its neighbours above, below, left and right."]},pe=new Map,fe=e=>e.join(""),it=(e,t)=>Math.abs(e%3-t%3)+Math.abs(Math.floor(e/3)-Math.floor(t/3))===1;function ke(e,t){const a=t.map((r,o)=>o);switch(e){case"S":return a.slice(0,-1);case"R":return a.slice(0,-2);case"F":return a.slice(1);case"L":return a.filter(r=>it(r,t.indexOf(0)));case"M":return a.filter(r=>r<t.length-3&&r%3!==2);case"W":return a.filter(r=>t[r]>0);default:return a}}function ht(e,t,a,r=!1){const o=t.slice(),s=(a+1)%t.length;if(e==="S"||e==="L"){const n=e==="L"?t.indexOf(0):s;[o[a],o[n]]=[t[n],t[a]]}else if(e==="W")o[a]--,o[r?(a+t.length-1)%t.length:s]++;else if(e==="R"||e==="M"){const n=e==="R"?[a,a+1,a+2]:[a,a+1,a+4,a+3];for(const[i,h]of n.entries())o[h]=t[n[(i+(r?1:n.length-1))%n.length]]}else if(e==="F")o.splice(0,a+1,...o.slice(0,a+1).reverse());else if(e==="D")for(const n of[a,s])o[n]=(o[n]+(r?3:1))%4;else for(let n=0;n<t.length;n++)(n===a||it(n,a)&&(e==="C"||Math.floor(n/3)===Math.floor(a/3)))&&(o[n]=1-o[n]);return o}function lt(e,t){const a=e+Number(t);if(pe.has(a))return pe.get(a);const r=["L","M","P","C"].includes(e)||t?6:5,o=Array.from({length:r},(h,l)=>e==="W"?l===0?2:1:e==="L"&&l===5?0:e==="P"||e==="C"?1:e==="D"?0:l+1),s=[[o]],n=new Map([[fe(o),{moves:0,hint:null}]]);for(const h of s){const l=s.length,c=[];for(const p of h)for(const d of ke(e,p)){const u=ht(e,p,d,!0),m=fe(u);if(n.has(m))continue;const w=e==="W"?(d+p.length-1)%p.length:e==="L"?p.indexOf(0):d;n.set(m,{moves:l,hint:w}),c.push(u)}c.length&&s.push(c)}const i={dest:o,levels:s,from:n};return pe.set(a,i),i}const ue=e=>Math.imul(e^712473,2654435761)>>>0;function wa(e,t,a=1){const r=a>=4,{dest:o,levels:s}=lt(e,r),n=Math.min(s.length-1,a),i=s[n],h=i[ue(t)%i.length],l=o.slice();for(let d=o.length-1;d>0;d--){const u=ue(d*d*111+t)%(d+1);(e!=="L"||l[d]&&l[u])&&([l[d],l[u]]=[l[u],l[d]])}const c=o.map((d,u)=>ue(t*13+u*73)>>>29);function p(d){return e==="P"||e==="C"?d.map((u,m)=>(u+c[m])%2):e==="D"?d.map((u,m)=>1+(u+c[m])%4):e==="W"?d:d.map(u=>u?l[u-1]:0)}return{kind:e,start:h,target:p(o),marks:p,par:n,hard:r}}function se(e,t){let a=e.start;for(const o of t){if(!ke(e.kind,a).includes(o))return null;a=ht(e.kind,a,o)}const r=lt(e.kind,e.hard).from.get(fe(a));return{...r,visible:e.marks(a),available:ke(e.kind,a),done:r.moves===0}}function ir(e,t){return e==="M"?t===0?"Turn left block":"Turn right block":e==="F"?"Flip first "+(t+1):e==="R"?"Turn "+(t+1)+" to "+(t+3):e==="S"?"Swap "+(t+1)+" & "+(t+2):e==="W"?"Pass from "+(t+1):(e==="L"?"Slide ":e==="D"?"Turn dial ":"Press ")+(t+1)}const ba=[["margin",2,"Allow two more moves per bench card."],["fee",5,"Earn five extra tokens on dispatch."],["clues",2,"Use two extra hints per card without losing gold."],["battery",2,"Receive two extra resource units at Stock."],["crown",2,"Earn two more career XP on gold shifts."],["endurance",1,"Recover the shift energy at dispatch."],["recall",2,"Allow two extra sign corrections."],["leverage",1,"Advance one more move with each tool."],["reset",3,"Recover three more resource units on dispatch."],["practice",4,"Earn four extra specialism XP per shift."],["perfect",7,"Earn seven extra tokens on gold shifts."],["item",1,"Reduce paid tool uses by one resource unit."],["card",1,"Earn one career XP for each finished card."],["tea",4,"Take four more tokens when you visit the break table."]],ya=[["teach",2,"Teach the other trade two extra XP."],["share",4,"Leave four extra tokens with the other trade."],["refill",3,"Restore three resource units in the other trade."],["relief",3,"Restore three energy in the other trade."],["pass",2,"Gain two extra resource units at handover."],["insight",2,"Earn two extra specialism XP at a joint desk."],["guide",2,"Use two extra hints on a partner card."],["concert",3,"Allow three more moves on a partner card."],["supply",4,"Earn four extra tokens if the other trade has joined."]];function va(e){const t=(e*59+7)%126,a=ba[t%14],r=ya[Math.floor(t/14)];return{benefit:{[a[0]]:a[1],[r[0]]:r[1]},text:a[2]+" "+r[2]}}const hr={Heat:"Earn two extra tokens.",Charge:"Advance a second move if one remains.",Stamina:"Recover one energy on dispatch.",Supplies:"Receive a token and one specialism XP.",Focus:"Allow one more sign correction.",Fuel:"Allow two extra moves on the card."},Ca=[["margin",1,"One extra move per card."],["practice",1,"One extra specialism XP on dispatch."],["clues",1,"One extra hint per card."],["recall",1,"One more sign correction."],["pass",1,"One more resource unit at handover."],["fee",2,"Two extra tokens on dispatch."]],Ta=[["The long table","A shared commission pays five extra tokens.",{fee:5}],["Room to learn","Use two extra hints per card.",{clues:2}],["The borrowed bench","Tool uses cost one resource unit less.",{item:1}],["From hand to hand","The other trade earns three extra career XP.",{teach:3}],["A quiet afternoon","Allow three more moves per card.",{margin:3}],["Double entry","Earn four more specialism XP.",{practice:4}],["The public showing","Gold shifts earn eight extra tokens.",{perfect:8}]],lr=e=>["New hand","Apprentice","Practitioner","Tutor","Master artisan"][[8,20,40,75].filter(t=>e>=t).length],Sa=()=>({complete:0,shifts:0,xp:0,stamps:Array(10).fill(0),week:Array(7).fill(0),visits:0,lastDay:-1,medal:0,attempts:0,team:0,run:null,last:null}),Ra=["chapter","trial","daily","practice"],Ma=[[0],[1,2],[3,4]],Fa=(e,t)=>e?.workshops?.[t]||Sa(),ct=(e,t,a)=>t==="chapter"?e.complete<3:t==="daily"?e.complete>=1:t==="trial"?e.complete===3:t==="practice"&&y(a)&&a<10&&e.stamps[a]>0;function dt(e,t,a){return t==="chapter"?Ma[e.complete]:t==="trial"?[5,6,7]:t==="daily"?[8,9]:[a]}const Re=e=>e.medal>=2||e.attempts>=3,x=(e,t)=>y(e)&&e<=t,Me=e=>x(e,1e9),we=e=>e%7,Pa=(e,t)=>e*3+t,Y=e=>e&&typeof e=="object"&&!Array.isArray(e),Aa=()=>({actions:[],hints:0,toolAt:-1,assisted:!1,advice:!1});function pt(e,t){const a=dt(e,t.mode,t.choice);return[{kind:"stock",station:1,word:0},{kind:"bench",station:2,n:0,card:a[0]},{kind:"handover",station:3,word:1,partner:!0},...a.length>1?[{kind:"bench",station:3,n:1,card:a[1],partner:!0}]:[],...a.length>2?[{kind:"bench",station:4,n:2,card:a[2]}]:[],{kind:"inspect",station:4,word:2},{kind:"send",station:5}]}const Fe=(e,t)=>Pa(e.index,t);function ut(e,t,a,r){const o=Fe(e,t),s=ve(o)[r].kind,n=o*277+a.day*19+r*7+a.attempt*352+a.partner,i=a.mode==="trial"?6:a.mode==="daily"?3+a.day%4:a.mode==="practice"?4:2+Math.floor(r/2);return wa(s,n,i)}function La(e,t,a,r){if(!Y(r)||!ct(a,r.mode,r.choice)||!Me(r.day)||!x(r.partner,S.length-1)||r.partner===e.index||r.attempt!==a.shifts||!x(r.misses,999)||typeof r.duo!="boolean"||!Array.isArray(r.boards))return null;const o=pt(a,r);if(!x(r.step,o.length-1)||r.boards.length!==o.filter(n=>n.kind==="bench").length)return null;const s=[];for(const[n,i]of o.entries()){if(i.kind!=="bench")continue;const h=r.boards[i.n];if(!Y(h)||!Array.isArray(h.actions)||h.actions.length>180||!x(h.hints,999)||!(h.toolAt===-1||x(h.toolAt,h.actions.length-1))||h.actions.some(p=>!x(p,5))||n>r.step&&(h.actions.length||h.hints||h.assisted))return null;const l=ut(e,t,r,i.card),c=se(l,h.actions);if(!c||c.done!==n<r.step)return null;s.push({actions:h.actions,hints:h.hints,toolAt:h.toolAt,assisted:h.assisted===!0,advice:h.hints>0&&h.advice===!0})}return{chapter:a.complete,mode:r.mode,choice:r.mode==="practice"?r.choice:0,day:r.day,partner:r.partner,duo:r.duo,attempt:r.attempt,step:r.step,misses:r.misses,kit:r.kit===!0,tea:r.tea===!0,boards:s}}function xa(e){return!Y(e)||!Ra.includes(e.mode)||!x(e.partner,S.length-1)||!x(e.choice,9)||!["score","tokens","xp","local","help","gift","n","moves","errors","day"].every(t=>y(e[t]))||!x(e.score,3)||e.score===0||!x(e.n,3)?null:{mode:e.mode,choice:e.choice,score:e.score,day:e.day,partner:e.partner,n:e.n,tokens:e.tokens,xp:e.xp,local:e.local,help:e.help,gift:e.gift,moves:e.moves,errors:e.errors,newSeal:e.newSeal===!0,fresh:e.fresh===!0}}function Da(e,t){const a={};for(let r=0;r<3;r++){const o=e?.[r],s=(i,h)=>Array.isArray(i)&&i.length===h&&i.every(l=>x(l,3));if(!Y(o)||!x(o.complete,3)||!s(o.stamps,10)||!s(o.week,7)||!["shifts","attempts","xp","team","visits"].every(i=>y(o[i]))||!(o.lastDay===-1||Me(o.lastDay))||!x(o.medal,3))continue;const n={complete:o.complete,shifts:o.shifts,xp:o.xp,stamps:o.stamps,week:o.week,visits:o.visits,lastDay:o.lastDay,medal:o.medal,attempts:o.attempts,team:o.team};a[r]={...n,run:La(S[t],r,n,o.run),last:xa(o.last)}}return a}function re(e,t){const a=e.slice();for(let r=e.length-1;r>0;r--){t=Math.imul(t,1664525)+1013904223>>>0;const o=(t>>>10)%(r+1);[a[r],a[o]]=[a[o],a[r]]}return a}function Wa(e,t,a){const r=S[a.partner],o=a.attempt+t*2+a.day,s=a.mode==="chapter"?Ft(e,t,a.chapter):e.words[o%e.words.length],n=r.words.filter(d=>d!==s),i=n[(o+e.index)%n.length],h=(d,u,m)=>re([u,...re(d.filter(w=>w!==u),m).slice(0,3)],m+421),l=(o+a.partner)%2?[s,i]:[i,s],c=re(Array.from(new Set([...r.words,...e.words])).filter(d=>!l.includes(d)),o),p=re([l,[l[1],l[0]],[l[0],c[0]],[c[1],l[1]]],o*111);return[{answer:s,choices:h(e.words,s,o+778)},{answer:i,choices:h(r.words,i,o+72)},{answer:l.join("/"),choices:p.map(d=>d.join("/"))}]}function Ba(e,t){return S.filter(a=>a.index!==t.index&&(a.index===t.partnerId||Se(e.books[a.index])))}function z(e,t,a){e[t]=(e[t]??0)+a}function qa(e,t,a,r,o){const s=S[o.partner],n=Se(e.books[o.partner]),i=$(t,t.focus),h=Re(r)?{...va(Fe(a,t.focus)).benefit}:{};if(r.xp>=8&&z(h,"battery",1),r.xp>=20&&z(h,"teach",1),r.xp>=40&&z(h,"clues",1),r.xp>=75&&z(h,"card",1),o.mode==="daily")for(const[l,c]of Object.entries(Ta[we(o.day)][2]))z(h,l,c);if(n){const[l,c]=Ca[s.district];z(h,l,c),a.partnerId===s.index&&z(h,"margin",1)}return{known:i,bonus:h,joined:n}}function Oa(e,t,a,r,o,s,n){const{known:i,bonus:h,joined:l}=qa(e,t,a,r,o);let c=0,p=0,d=0,u=0;const m=s.filter(g=>g.kind==="bench").map(g=>{const j=ut(a,t.focus,o,g.card),W=o.boards[g.n],V=se(j,W.actions),X=W.toolAt!==-1;X&&p++;const ee=i.has(30+g.card)||o.kit&&g.n===0?0:Math.max(0,2-(h.item||0)),he=Number(i.has(g.card))*2+(h.margin||0)+(g.partner&&h.concert||0)+Number(X&&a.resource==="Fuel")*2+ +(t.equipped===1)+Number(!!g.partner&&W.assisted)*2,te=Number(i.has(20+g.card))+(h.clues||0)+(g.partner&&h.guide||0),U=j.par+he;return u+=W.actions.length,c+=Number(i.has(10+g.card))*3,d+=+(W.actions.length>U||W.hints>te),{card:j,log:W,playing:V,usedTool:X,cost:ee,allowance:te,limit:U,lesson:ve(Fe(a,t.focus))[g.card]}}),w=(h.recall||0)+ +(a.resource==="Focus")*p,T=3-+(o.misses>w)-+(d>0),k=o.mode==="daily"&&o.day>r.lastDay,f=k?5:0,q=+(T===3),P=6+c+T*2+f+Number(l)*(2+(h.supply||0))+Number(o.duo)*2+(h.fee||0)+(h.perfect||0)*q+(o.tea&&h.tea||0)+(a.resource==="Heat"?2:a.resource==="Supplies"?1:0)*p+ +(t.equipped===2)*2*q,R=m.length+T+(h.practice||0)+(h.insight||0)+ +(a.resource==="Supplies")*p+(k?3:0),b=m.length+T+(k?2:0)+(h.crown||0)*q+(h.card||0)*m.length,L=e.books[o.partner]||J();return{desks:m,bonus:h,joined:l,free:w,score:T,used:u,freshDay:k,tokens:P,local:R,xp:Math.max(0,Math.min(D.points-t.earned,b)),help:Math.max(0,Math.min(D.points-L.earned,1+Number(o.duo)+(h.teach||0))),gift:1+Number(o.duo)+(h.share||0),energy:(h.endurance||0)+ +(a.resource==="Stamina")*p,power:Math.min(n.cap,n.power+1+(h.reset||0))}}function Ga(e,t){const a=S[e.career],r=t.focus,o=Fa(t,r),s=o.run,n=Gt(a,r),i=_(e,t,a,r),h={job:a,spec:r,r:o,story:n,info:i,master:Re(o)};if(!s)return h;const l=pt(o,s),c=l[s.step],p=Oa(e,t,a,o,s,l,i),d=S[s.partner],u=c.word!=null?Wa(a,r,s)[c.word]:null;return{...h,other:d,run:s,step:c,grade:p,route:l,label:u,desk:p.desks[c.n]}}function Q(e,t,a,r={},o={}){const s={...t.workshops,[t.focus]:a};return{...e,books:{...e.books,...o,[e.career]:{...t,...r,workshops:s}}}}function Na(e,t,a){const{r,run:o,other:s,grade:n,master:i}=a,{score:h,tokens:l,local:c,xp:p,gift:d,help:u}=n,m=r.complete+ +(o.mode==="chapter"),w=r.stamps.slice(),T=r.week.slice();for(const R of a.route)R.kind==="bench"&&(w[R.card]=Math.max(w[R.card],h));o.mode==="daily"&&(T[we(o.day)]=Math.max(T[we(o.day)],h));const k={complete:m,shifts:r.shifts+1,team:r.team+Number(o.duo),xp:r.xp+c,stamps:w,week:T,visits:r.visits+Number(n.freshDay),lastDay:n.freshDay?o.day:r.lastDay,medal:o.mode==="trial"?Math.max(h,r.medal):r.medal,attempts:r.attempts+ +(o.mode==="trial"),run:null};k.last={mode:o.mode,n:m,choice:o.choice,day:o.day,partner:s.index,score:h,tokens:l,xp:p,local:c,help:u,gift:d,moves:n.used,errors:o.misses,newSeal:!i&&Re(k),fresh:n.freshDay};const f=e.books[s.index]||J(),q={...f,tokens:f.tokens+d,earned:f.earned+u,power:Math.min(_(e,f,s,f.focus).cap,f.power+(n.bonus.refill||0)),spent:Math.max(0,f.spent-(n.bonus.relief||0))},P=o.mode==="chapter"&&m===3&&(e.shelf?.length||0)<3?{...e,shelf:[...e.shelf||[],a.story.id]}:e;return Q(P,t,k,{spent:Math.max(0,t.spent-n.energy),power:n.power,tokens:t.tokens+l,earned:t.earned+p},{[s.index]:q})}function ja(e,t,a,r){if(!Y(r))return e;const{type:o,arg:s}=r,n=Ga(e,t),{r:i,job:h,run:l,desk:c,label:p,step:d,grade:u,info:m}=n;if(o==="start"&&!l&&a.energy>=1&&ct(i,s?.mode,s?.choice)&&Me(s.day)&&Ba(e,h).some(b=>b.index===s.partner)){const b=s.mode,L=b==="practice"?s.choice:0,g={chapter:i.complete,mode:b,choice:L,duo:s.duo===!0,day:s.day,partner:s.partner,attempt:i.shifts,step:0,misses:0,kit:!1,tea:!1,boards:dt(i,b,L).map(Aa)};return Q(e,t,{...i,run:g,last:null},{spent:t.spent+1})}if(o==="close"&&!l&&i.last)return Q(e,t,{...i,last:null});if(!l)return e;if(o==="cancel")return Q(e,t,{...i,run:null});const w=(b={},L=m.power)=>Q(e,t,{...i,run:{...l,...b}},{power:Math.min(m.cap,L)});if(o==="kit"&&!l.kit&&i.complete&&l.step<=1&&l.boards[0].toolAt<0)return w({kit:!0});if(o==="tea"&&!l.tea)return w({tea:!0},m.power+2);if(o==="dispatch"&&d.kind==="send")return Na(e,t,n);if(o==="word"&&p?.choices.includes(s)){if(s!==p.answer)return w({misses:Math.min(999,l.misses+1)});const b=d.word===0?1+(u.bonus.battery||0):d.word===1?Number(u.joined)+(u.bonus.pass||0):0;return w({step:l.step+1},m.power+b)}if(!c)return e;const{card:T,playing:k,log:f,usedTool:q,cost:P}=c,R=(b,L)=>{const g={...f,advice:b.actions?!1:f.advice,...b},j=se(T,g.actions).done;return w({step:l.step+Number(j),boards:l.boards.map((W,V)=>d.n===V?g:W)},L)};if(o==="hint"&&!f.advice&&f.hints<999)return R({hints:f.hints+1,advice:!0});if(o==="undo"&&f.actions.length>f.toolAt+1)return R({actions:f.actions.slice(0,-1)});if(o==="reset"&&f.actions.length)return R({actions:[],toolAt:-1});if(o==="assist"&&d.partner&&!f.assisted&&u.joined)return R({assisted:!0});if(o==="use"&&!q&&m.power>=P){const b=f.actions.slice(),L=1+ +(h.resource==="Charge")+(u.bonus.leverage||0);for(let g=0;g<L&&b.length<180;g++){const{done:j,hint:W}=se(T,b);if(j)break;b.push(W)}if(b.length!==f.actions.length)return R({actions:b,toolAt:f.actions.length},m.power-P)}return o==="move"&&f.actions.length<180&&k.available.includes(s)?R({actions:[...f.actions,s]}):e}const Ea="gogo-revamp:careers-v1",gt=[["Caravan helper","Start with 4 extra energy"],["Market runner","Earn 1 extra token per order"],["School assistant","Gain 1 extra point every 4 orders"],["Workshop apprentice","Raise resource capacity by 1 and earn 2 units per correct order"],["Courtyard host","Earn 1 extra career XP on commissions with a partner"],["Trail reader","Allow 2 extra moves for gold on every commission"]],Ia=[["Lunch tin","Raise shift energy by 3"],["Ledger","Earn 2 extra tokens per order"],["Satchel","Double pay on every third order"]],Ie={career:0,background:null,books:{}};function ne(e){return{...J(),...e.books[e.career]}}function za(e){const t={};for(const a of[0,1,2,3,4,5]){const r=e?.[a];!Array.isArray(r?.moves)||r.moves.length>180||r.moves.some(o=>!y(o)||o>=25)||(t[a]={moves:r.moves,hints:y(r.hints)?r.hints:0,clue:r.clue===!0,boost:r.boost===!0,ultimate:r.ultimate===!0,guided:y(r.guided)&&r.guided<=3?r.guided:0})}return t}function Ha(e,t){const a=(o,s,n)=>Array.isArray(o)&&o.length===s&&o.every(i=>y(i)&&i<=n);if(!e||![e.earned,e.orders,e.spent,e.tokens,e.sequence,e.study,e.rest].every(y)||!a(e.ranks,12,10)||!a(e.gear,3,5)||e.gear[2]>1)return null;const r={...J(),...e};"workshops"in e&&(r.workshops=Da(e.workshops,t)),"learned"in e&&(r.learned=Ut(e,t));for(const[o,s]of Object.entries({focus:2,prestige:D.prestige,power:D.resource,tools:3,equipped:2}))(!y(r[o])||r[o]>s)&&(r[o]=J()[o]);return r.equipped&&!(r.tools&r.equipped)&&(r.equipped=0),a(r.completed,3,Number.MAX_SAFE_INTEGER)||(r.completed=[0,0,0]),a(r.ratings,3,3)||(r.ratings=[0,0,0]),(!a(r.shown,3,Number.MAX_SAFE_INTEGER)||r.shown.some((o,s)=>o>r.completed[s]))&&(r.shown=[0,0,0]),a(r.showcase,3,3)||(r.showcase=[0,0,0]),r.showcase=r.showcase.map((o,s)=>r.shown[s]?o:0),r.exhibit=r.exhibit===!0&&ge(r),r.dispatches=za(r.dispatches),r.last&&![r.last.spec,r.last.stars,r.last.xp,r.last.tokens,r.last.moves,r.last.helping].every(y)&&delete r.last,r}function Va(e){try{const t=JSON.parse(e);if(!t||!y(t.career)||!N[t.career]||!(t.background===null||y(t.background)&&gt[t.background])||!t.books||typeof t.books!="object"||Array.isArray(t.books))return Ie;const a={};for(const[r,o]of Object.entries(t.books)){if(!y(+r)||r!==String(+r)||!N[r])continue;const s=Ha(o,+r);s&&(a[r]=s)}return(!y(t.pin)||!Ce(a[t.pin]))&&delete t.pin,"claimed"in t&&(t.claimed=Object.fromEntries(Object.entries(t.claimed||{}).filter(([r,o])=>Object.hasOwn(H,r)&&y(o)))),"shelf"in t&&(t.shelf=Pt(t.shelf,a)),{...t,books:a}}catch{return Ie}}function Ua(e){return wt.map((t,a)=>{const r=N.flatMap((s,n)=>s.district===a&&e.books[n]?[e.books[n]]:[]),o=r.reduce((s,n)=>s+n.orders,0);return{district:t,orders:o,trained:r.filter(s=>s.orders>0).length,bonus:r.filter(s=>s.earned>=27||s.prestige).length}})}function Ka(e){const t=ne(e),a=p=>t.ranks[p]+t.ranks[p+4]+t.ranks[p+8],r=t.sequence%3,o=Math.floor(t.ranks.slice(r*4,r*4+4).reduce((p,d)=>p+d,0)/4),s=Ua(e)[N[e.career].district].bonus,n=_(e,t,S[e.career],t.focus),i=Math.min(6,nt(e)),h=8+s+a(0)+3*t.gear[0]+(e.background===0?4:0)+i+n.skill.shift,l=Math.min(D.energy,h<=40?h:40+Math.floor((h-40)/2)),c=3+a(1)+2*t.gear[1]+(e.background===1?1:0);return{cap:l,raw:h,basePay:c,seals:i,energy:Math.max(0,l-t.spent),premium:o,district:s,pay:c+o,practice:12+2*a(2),recovery:10+2*a(3),spare:Math.max(0,Math.min(120,t.earned)-t.ranks.reduce((p,d)=>p+d,0)),level:Math.min(40,1+Math.floor(t.earned/3))}}function Ja(e){const{words:t}=N[e.career],a=ne(e),r=t[a.sequence%t.length],o=[r],s=Math.floor(a.sequence/t.length);for(let i=0;i<3;i++)o.push(t[(a.sequence+1+(i+s)%(t.length-1))%t.length]);let n=(a.sequence+47)*(e.career+145);for(let i=3;i>0;i--){n=Math.imul(n,1664525)+1013904223>>>0;const h=(n>>>12)%(i+1);[o[h],o[i]]=[o[i],o[h]]}return{options:o,right:r,large:!!a.gear[2]&&a.sequence%3===2}}const ze=(e,t)=>10*(e.gear[t]+1)**2;function cr(e,t,a){if(t==="select"&&Number.isInteger(a)&&N[a])return{...e,career:a};if(t==="start"&&e.background===null&&Number.isInteger(a)&&gt[a])return{...e,background:a};if(e.background===null)return e;if(t==="shelf")return At(e,a);if(t==="take"){const{career:i,focus:h,exhibit:l=!1}=a||{};if(!y(i)||!N[i]||!y(h)||h>2)return e;const c={...e,career:i},p=ne(c);return l&&!ge(p)?e:{...c,books:{...c.books,[i]:{...p,focus:h,exhibit:l===!0}}}}const r=ne(e),o=Ka(e),s=_(e,r,S[e.career],r.focus);if(t==="workshop")return ja(e,r,o,a);if(fa.includes(t))return ka(e,r,o,t,a);let n;if(t==="pin"){if(a===null){const i={...e};return delete i.pin,i}return!y(a)||!Ce(e.books[a])?e:{...e,pin:a}}if(t==="exhibit"&&typeof a=="boolean"&&(!a||ge(r))&&(n={exhibit:a}),t==="focus"&&Number.isInteger(a)&&a>=0&&a<3&&(n={focus:a}),t==="equip"&&Number.isInteger(a)&&a>=0&&a<=2){const i=r.tools&a?0:da(s,a);if(r.tokens<i)return e;n={tools:r.tools|a,equipped:a,tokens:r.tokens-i}}if(t==="claim"){const i=a?.domain;if(!Object.hasOwn(H,i)||!y(a.total)||ye(S[e.career],r.focus)!==i)return e;const h=Math.min(St(e,i,a.total),D.points-r.earned);if(h<=0)return e;const l={...e.claimed,[i]:(e.claimed?.[i]||0)+h};return{...e,claimed:l,books:{...e.books,[e.career]:{...r,earned:r.earned+h}}}}if(t==="prestige"){if(r.prestige>=D.prestige||r.earned<D.points)return e;n={prestige:r.prestige+1,earned:0,ranks:Array(12).fill(0),learned:{},spent:0,study:0,rest:0}}if(t==="rest"&&(n={spent:0}),t==="respec"&&(n={ranks:Array(12).fill(0),learned:{}}),t==="returnSpec"){const i={...r.learned};delete i[r.focus],n={ranks:r.ranks.map((h,l)=>Math.floor(l/4)===r.focus?0:h),learned:i}}if(t==="learn"&&o.spare>0&&(n=xe(r,e.career,r.focus,a)),t==="buy"&&Number.isInteger(a)&&Ia[a]&&r.gear[a]<(a===2?1:5)&&r.tokens>=ze(r,a)&&(n={tokens:r.tokens-ze(r,a),gear:r.gear.map((i,h)=>i+ +(h===a))}),t==="train"&&Number.isInteger(a)&&a>=0&&a<12&&o.spare>0&&r.ranks[a]<10){const i=Math.floor(a/4),h=$(r,i);let l=10*(a%4);for(;h.has(l);)l++;n=xe(r,e.career,i,l)}if(t==="answer"&&o.energy>0){const{options:i,right:h,large:l}=Ja(e);if(!i.includes(a))return e;const c=a===h,p=r.orders+Number(c),d=1+ +(r.study+o.practice>=100)+ +(e.background===2&&p%4===0);n={orders:p,study:(r.study+Number(c)*o.practice)%100,rest:(r.rest+Number(c)*o.recovery)%100,spent:Math.max(0,r.spent+1-Number(c&&r.rest+o.recovery>=100)*2),earned:r.earned>=D.points?r.earned:Math.min(D.points,r.earned+(c?d:0)),power:c?Math.min(s.cap,s.power+(e.background===3?2:1)):r.power,sequence:r.sequence+Number(c),tokens:r.tokens+(c?o.pay*(l?2:1):0)}}return n?{...e,books:{...e.books,[e.career]:{...r,...n}}}:e}const mt="gogo-revamp:practice-v1",Xa="gogo:trade-practice",be=e=>Object.fromEntries(vt.map(t=>[t,y(e?.[t])?e[t]:0]));function ft(e){const t=JSON.parse((e??globalThis.localStorage).getItem(mt)||"null");return{units:be(t?.units),seen:be(t?.seen)}}function dr(e){try{return ft(e).units}catch{return be(null)}}function Qa(e,t,a,r){if(!Object.hasOwn(H,e)||!y(t)||!t)return!1;try{const o=a??globalThis.localStorage,s=ft(o),n=r?t-s.seen[e]:t;if(n<=0)return!1;r&&(s.seen[e]=t);const i=s.units[e]+n;return y(i)?(s.units[e]=i,o.setItem(mt,JSON.stringify(s)),!a&&typeof window<"u"&&window.dispatchEvent(new CustomEvent(Xa,{detail:{domain:e,total:i}})),!0):!1}catch{return!1}}function Ya(e,t,a){return Qa(e,t,a,!0)}function pr(e){try{return Ke(Va((e??globalThis.localStorage).getItem(Ea)),N)}catch{return Ve()}}const ur={Timber:2,Reed:1,Clay:2,Stone:2,Fibre:1,Resin:2,Sand:1,Petals:1,Beeswax:3,Boards:4,Cord:2,Cloth:4,Bricks:4,Tile:5,Glass:3,Varnish:4,Pigment:3,Paper:3},gr={Mushroom:3,Avocado:4,Flour:2,Oil:2,Salt:1,Sugar:2,Butter:3,Milk:3,Egg:2,Honey:4,Yeast:1,Yoghurt:3,Cheese:4,Cream:4,Semolina:2,"Baking powder":1,Bulgur:3,Pasta:3,"Rose water":2,"Orange blossom water":2,Cocoa:3,Coffee:3,Tea:2,"Black tea":2,"Green tea":2,Raisins:2,"Olive oil":3,Tahini:3,"Pomegranate molasses":4,"Dried apricot":3,"Dried fig":3,"Date syrup":3,"Coconut milk":3,"Tomato paste":3,Bread:2,"Rice flour":2,Cornflour:2,Vanilla:2,Olives:3},mr={Timber:10,Reed:8,Clay:6,Stone:4,Fibre:8,Sand:6,Resin:2,Petals:4,Boards:6,Cord:4,Cloth:3,Bricks:3,Tile:2,Glass:2,Beeswax:2},$a=[["Saw boards","Bench",{Timber:2},{Boards:2}],["Twist cord","Loom",{Reed:2},{Cord:2}],["Weave cloth","Loom",{Fibre:3,Cord:1},{Cloth:2}],["Spin wool","Loom",{},{Cloth:3},{Wool:1}],["Fire bricks","Kiln",{Clay:2,Timber:1},{Bricks:2}],["Glaze tiles","Kiln",{Clay:2,Pigment:1},{Tile:2}],["Blow glass","Kiln",{Sand:3,Timber:1},{Glass:2}],["Mix varnish","Bench",{Resin:1,Beeswax:1},{Varnish:2}],["Grind petals","Mill",{Petals:3},{Pigment:2}],["Make paper","Bench",{Fibre:2,Reed:1},{Paper:2}],["Mill flour","Mill",{},{},{Wheat:1},{Flour:3}],["Churn butter","Churn",{},{},{Milk:2},{Butter:2}],["Strain yoghurt","Churn",{},{},{Milk:2},{Yoghurt:2}],["Set cheese","Churn",{},{},{Milk:3},{Cheese:2}],["Separate cream","Churn",{},{},{Milk:2},{Cream:1}],["Press oil","Press",{},{},{"Sunflower seed":1},{Oil:2}],["Grind tahini","Mill",{},{},{Sesame:1},{Tahini:2}],["Dry grapes","Rack",{},{},{"Red grape":1},{Raisins:2}],["Dry figs","Rack",{},{},{Fig:1},{"Dried fig":2}],["Dry apricots","Rack",{},{},{Apricot:1},{"Dried apricot":2}],["Reduce dates","Hob",{},{},{Date:2},{"Date syrup":2}],["Reduce tomatoes","Hob",{},{},{Tomato:2},{"Tomato paste":2}],["Press pomegranates","Press",{},{},{Pomegranate:2},{"Pomegranate molasses":2}],["Mill rice","Mill",{},{},{Rice:1},{"Rice flour":2}],["Press olives","Press",{},{},{Olives:2},{"Olive oil":3}],["Bake bread","Oven",{},{},{Flour:1,Yeast:1},{Bread:3}],["Roll pasta","Bench",{},{},{Flour:1,Egg:1},{Pasta:3}],["Mill semolina","Mill",{},{},{"Durum wheat":1},{Semolina:2}],["Cut bulgur","Mill",{},{},{Wheat:1},{Bulgur:2}]].map(([e,t,a,r,o={},s={}])=>({name:e,station:t,uses:a,makes:r,food:o,produce:s})),Z=e=>Object.entries(e||{}),fr=e=>Z(e).map(([t,a])=>a+" "+t).join(" · ");function _a(e,t,a=1){e[t]=(e[t]||0)+a,e[t]||delete e[t]}const kr=(e,t)=>Z(t).every(([a,r])=>(e[a]||0)>=r),wr=(e,t)=>Object.fromEntries(Z(t).map(([a,r])=>[a,r-(e[a]||0)]).filter(([,a])=>a>0));function br(e,t,a=1){for(const[r,o]of Z(t))_a(e,r,o*a)}const yr=(e,t)=>Z(e).reduce((a,[r,o])=>a+t[r]*o,0),Za=new Set($a.map(e=>e.name)),I=e=>Object.values(e||{}).reduce((t,a)=>t+(Number.isSafeInteger(a)&&a>=0?a:0),0);function vr({market:e,farm:t}){const a=I(Object.fromEntries(Object.entries(t.projects||{}).filter(([r])=>Za.has(r))));return{gardening:I(t.harvested)+I(t.gathered),trading:(t.sold||0)+(e.sold||0),crafting:I(t.projects)-a,industry:a,cooking:I(t.prepared)}}function Cr(e){return{fishing:I(Object.values(e.guide||{}).map(t=>t?.count)),care:I([...e.care||[],...Object.values(e.reserve?.helpers||{})].map(t=>t?.bond))}}function Tr(e){return{scouting:I(Object.values(e.done||{}).map(t=>Number.isInteger(t)?(t&31).toString(2).replaceAll("0","").length:0)),riding:e.mountLegs||0}}function Sr(e){return{learning:e.matched?.length??Object.values(e.seen||{}).filter(t=>t?.[0]===2||t?.[1]===2).length}}function Rr(e,t){for(const[a,r]of Object.entries(e))Ya(a,r,t)}const Mr=e=>Number.isInteger(e)&&e>0?Math.min(2,e):0;export{dr as $,Ye as A,ye as B,H as C,St as D,Ke as E,D as F,vt as G,Tt as H,Gt as I,da as J,sr as K,Ia as L,ze as M,at as N,Rt as O,Ua as P,ar as Q,Re as R,Ne as S,Qe as T,ga as U,oa as V,er as W,or as X,rr as Y,ie as Z,Yt as _,Je as a,Ka as a0,ua as a1,Xa as a2,cr as a3,Ea as a4,Va as a5,gt as a6,Ja as a7,pr as a8,Rr as a9,Tr as aa,Z as ab,fr as ac,kr as ad,wr as ae,ur as af,gr as ag,$a as ah,Mr as ai,Cr as aj,Sr as ak,vr as al,br as am,_a as an,yr as ao,mr as ap,$ as b,Ot as c,tr as d,Oe as e,ir as f,wt as g,Vt as h,Ga as i,S as j,Ta as k,va as l,Ca as m,Se as n,ve as o,Ce as p,dt as q,nr as r,Wa as s,hr as t,Ba as u,lr as v,Ft as w,ne as x,ge as y,ia as z};
