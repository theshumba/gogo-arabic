// Local reports are story details in a fictional atlas, not scientific
// guidance. Each family has an observation, a filing decision and a page
// from an earlier expedition. The 20 local variants change the instruments.
const reports = `
Temperate forests|shajara zahra tamr|The last oak in the old boundary line still has a ring of blue paint.|What was painted? File the report under tree.|An old class photograph has a gap in the back row. A pencilled arrow points to the oak behind it.
Taiga|thalj raml tin|A narrow opening in the snow runs between the spruce trunks.|What covers either side of the trail?|The first surveyor marked the trail with a long piece of red wool. Someone has knitted it into a mitten.
Bamboo groves|irtifaa tul sumk|Yesterday’s cut mark is already below the tallest shoot.|Which column records height?|There is a tiny ladder drawn beside each mark. The last one runs off the paper.
Petrified forests|sakhra badhra zahra|The drawing shows growth rings, but the sample is now stone.|File the sample with rock.|A print of the largest ring fits almost exactly over the wheel of the first survey cart.
Rainforests|matar rih dabab|A canopy cup filled during the downpour. The one beneath it stayed empty.|Which weather record needs a new entry for rain?|The first collector made a roof from leaves and forgot to put the cup outside.
Cloud forests|dabab asifa thalj|The mesh hangs in fog. The drops on its lower edge fill a tin.|What is hanging in the trees?|A scrap of mesh has been sewn into a window over a drawing of the hills.
Mangroves|madd shams rih|At the nursery the rising tide has just covered the lowest root.|What change in the water did you see?|Every nursery pool in the old map is named after the shape it takes at low water.
Fungal woodlands|khatam khatt murabba|The new caps have made a perfect circle. The observer lost a ring here while drawing it.|What small object should the keeper look for?|A page of circles gets smaller and smaller until the last fits around a fingerprint.
Salt flats|risala daftar kitab|A scrap of folded paper in the salt shed has a greeting and a signature.|Which item did the night courier leave behind?|There are two lines of writing on the back. One gives the time, the other asks about the tea.
Dune seas|jamal hisan ghanam|The camel tracks curve round the new drift and join the narrow route.|Which animal made the prints?|A length of string pinned to the old plan marks the road before the dunes moved.
Glass deserts|maabar mahatta amud|A wooden crossing lies across the sharpest strip of ground.|Which feature should the guide copy onto the map?|The keeper saved a single green chip inside a folded label. It shines through the paper.
Red canyons|khatt nuqta murabba|There is a long dark line where the flood reached the wall.|Which shape best records that mark?|Every flood mark once carried a family name. They were the people who came back to repaint it.
Oasis belts|qanaa bir birka|The new canal takes the long way round the date grove.|Which waterway needs a longer mark on the chart?|The gardener has drawn the exact place where the evening shade crosses the water.
Badlands|tin milh suf|In the fifth layer the collector finds a streak of red clay.|Which material colours the streak?|A folded sketch of the hillside opens into five coloured strips.
Glaciers|masafa qumash sumk|A space has opened between the old post and the ice edge.|What do the two marks measure? Record distance.|A second page fits over the first. The ice on the older sheet reaches the fold.
Ice caves|maa daw raml|At the back of the chamber the melt stream turns into a narrow fall.|Which sample came from the stream?|The artist painted the falling water with the only colour left in the tin.
Frozen seas|thuqb sath sitar|The observer spots a round hole in the ice from the station window.|Which feature did the observer mark?|Each small circle on this plan has a time beside it. The earliest time is underlined twice.
Snow plateaus|qati ghanam jamal|A reindeer herd crosses the far edge of the plateau.|Which label describes the whole group?|A child made a print of a hoof in clay and labelled its two halves separately.
Geothermal tundra|birka jarra shiraa|Steam rises above a small pond between the sedges.|Which feature lies under the steam?|The water on this page was painted first. Everything else was squeezed into the space left over.
Coral reefs|samaka safina hadid|A clownfish slips out from a sheltered patch of reef.|Which entry should the observer add?|A reef sketch includes a square the size of the viewing window. The frame is crowded with notes.
Kelp forests|masar hadba saqf|The otter moves through the same narrow path between the fronds three times.|Which feature would help another observer follow it?|The path is drawn in one long stroke. The pen only ran out at the very end.
Abyssal trenches|taht fawq yamin|A camera on the station floor points below a narrow ledge.|Where did the camera look?|A strip of numbered frames ends with one frame of the camera housing itself.
Hydrothermal vents|irtifaa jidar shiraa|A pale plume fills three divisions on the upright scale.|Which heading gives the height of the plume?|A hand-drawn scale runs up the inside of the cover so the pages could be changed quickly.
Floating islands|anjar shiraa burghi|A drift platform holds still on a single anchor.|What keeps the platform in place?|A knot in the chart string shows where the platform was on the first day.
Sunken cities|dihliz khayma munhadar|A camera follows a long corridor between the submerged rooms.|Which part of the old plan did the camera trace?|A little ink key beneath the plan identifies an old bakery by the pattern on its floor.
Tidal flats|shati masjid tall|A row of shells lies along the beach above the wet sand.|Where was the row of shells?|Three shell outlines are drawn at their actual size. The smallest one fits inside a letter.
Lava fields|shaqq khatt nafidha|The monitoring camera shows a new crack in the old basalt.|Which entry records the change in the rock?|The first plan used black ink on dark paper. Its maker went back over every line in chalk.
Ash plains|nabta shaqq sakhra|One small plant has come up through the grey layer.|What changed in the sample square?|A leaf has left a pale outline across two pages of the notebook.
Obsidian shores|diffa wadi qimma|The old shore runs in a curve behind the new beach.|What feature did you trace?|A black strip of polished stone reflects the date written on the opposite page.
Sulfur lakes|lawn miqdar maqad|The station compares the colour of two springs through a fixed camera.|Which feature changes from yellow to green?|A visitor has labelled each paint chip by the name of a fruit.
Grasslands|maraa khayma daraj|The herder leaves one pasture empty for the season.|What kind of land appears on the rotation plan?|A square of woven grass has the number of the resting plot stitched into its corner.
Savannas|masar sir makhzan|A wide track marks the path taken by the zebras.|Which entry belongs on the migration map?|The map has two sets of distances. One was measured on foot, one from the returning cart.
Steppes|bir maa maqad|The old watering stop is a well beside a post.|What source did the traveller find?|A drawing of the bucket includes a careful repair to the handle.
Farmland belts|badhra jild qalam|The keeper opens a packet containing a single seed.|What goes into the new planting record?|An empty packet has been cut into a bookmark for the harvest chapter.
Wetlands|qadam janub rih|The crane has left the print of one foot beside the reeds.|Which part made the mark in the mud?|A tracing of three long toes points straight to the page number.
Swamps|lawh shams misbah|A wooden plank on the boardwalk is marked for replacement.|What should the carpenter send?|A dry corner of the page holds a pencil rubbing of the builder’s mark.
Meadows|zahra shajara qati|A honeybee settles on the last flower in the plot.|What did it land on?|The surveyor drew the clover bed by counting petals from the outside in.
Crystal caverns|hajiz madda hibr|The cave route follows the railing beside the crystal wall.|What separates the route from the wall?|A hand-drawn reflection makes the railing look twice as long as it really is.
Bioluminescent caves|daw zalam jidar|A camera in the dark cave picks up a thread of light from the glowworms.|What appeared in the dark frame?|A vellum overlay has pinpricks at the brightest points in the chamber.
Mining depths|sulb nadij mubtall|The sample from the lowest layer feels firm beneath the clamp.|Which description fits the sample?|The last sample was too heavy for the envelope. Only its outline travelled home.
Magma tunnels|miqyas qalam tin|The cooling station has fitted a new measuring tool beside the vent.|Which object has a scale on it?|Someone has drawn a second scale with the numbers large enough to read from the door.
Underground rivers|majra jarra arida|A narrow channel takes the river beneath the lower platform.|Which feature carries the flow?|The tunnel plan folds into a long strip following the bends of the channel.
Cloud cities|risala masdar amud|A courier’s letter has arrived from the roof gardens.|What should be entered in the weather mail log?|The envelope bears three stamps, one for each roof it crossed.
Storm layers|rih matar zill|The ribbon on the cabin roof is streaming towards the east.|Which weather reading does the ribbon help with?|A short piece of ribbon marks the first page of the wind register.
Aurora heights|samaa wadi khalij|A broad band of green crosses the sky above the station.|Which part of the view should the observer sketch?|A strip of green gauze sits loose on the page. Lift it and there are stars underneath.
Wind canyons|shiraa anjar qidr|The glider crew lays a new sail along the shelter wall.|Which part catches the wind?|The old sail plan is drawn on a remnant from the very first wing.
Floating ruins|kharita tajlid khatm|A loose stone covers a map of the upper landing.|Which document was hidden?|The map has a missing corner. The shape of the missing piece matches the landing.
Megacities|ism raqam tariq|The house number is legible but the street name is gone.|Which detail do you need to restore?|The first resident painted the street name inside the letterbox as well as on the wall.
Informal settlements|bir mawqid kursi|A shared well serves the courtyards on both sides of the path.|Which feature needs two approach routes?|A pair of hand-drawn arrows starts at different doors and ends at the same bucket.
Corporate towers|daraj ghurfa khayma|With the lift stopped, the diagram points towards the stairs.|Which part of the plan is still in use?|Every landing is marked with the same potted plant, each in a different shade of green.
Neon markets|fatura taslim mizan|The seller gives the porter a bill for the blue dye.|What should travel with the order?|The total is written twice, once in ink and once in a thumbprint of blue.
Data districts|fihris kitab satr|The last backup contains a complete street index.|Which part of the directory can be restored?|A paper strip lists every street renamed after the first register was printed.
Industrial zones|mahatta rukhsa kabir|The train stops at the smallest station on the line.|Which place is missing from the timetable?|The night clerk used the timetable margin to draw the view from the last carriage.
Orbital stations|hadiqa matbakh maa|The lettuce beds occupy the upper garden.|Which section should the plant keeper inspect?|The planting sheet curves around a drawing of the observation window.
Scrapyards|hadid qumash qutn|One bin is set aside for iron fittings.|Which material does the painted bin collect?|The first four drawer labels are cut from the same tin.
Undercity tunnels|jaaf mubtall tawil|One passage has stayed dry since the rain.|Which condition should go on its sign?|Four damp boot prints on the edge of the page fade before the last turn.
Derelict ship graveyards|safina abbara shiraa|A large ship lies on its side beside the old quay.|What vessel is numbered in the harbour ledger?|The hull number is written beside a drawing of the vessel on its launch day.
Anti-gravity fields|tard salla maqad|A parcel drifts into the catches along the laboratory rail.|What should the porter return to the desk?|The wrapper is covered in arrows pointing in different directions.
Tidal-locked twilight belts|zill layl nahar|The station measures the edge of the shade across the deck.|Which feature is marked by the narrow band?|Someone traced the whole edge with a pencil and dated both ends.
Mirror lakes|inikas barq matar|An upside-down peak appears in the water beside the real one.|Which entry describes the second peak?|The sketch looks complete when you turn it either way up.
Living-metal plains|maabar marhala zahra|A row of flexible panels folds into a crossing.|Which feature connects the platforms?|This paper model opens into a tiny walkway when the cover is raised.
Rust seas|lawn hibr masafa|The station compares the colour of red dust in two trays.|Which property is recorded on a paint chart?|A band of rust-coloured paper shows where the last dust tide stopped.
Ringed moons|zalam shams thalj|The station goes dark as the ring’s shadow passes.|Which condition covers the observation deck?|A dark circle on transparent paper slides across a small drawing of the station.
Asteroid belts|marsa sumk sadaa|The next marked anchorage is sheltered behind a row of rocks.|Where can the survey ship stop?|The first pilot drew each rock from the angle of the approaching ship.
`;
export const fieldNotes = Object.fromEntries(
  reports
    .trim()
    .split('\n')
    .map((line) => {
      const [type, labels, finding, question, page] = line.split('|');
      return [type, { labels: labels.split(' '), finding, question, page }];
    })
);
