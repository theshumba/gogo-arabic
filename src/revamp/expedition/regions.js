// Fictional travel charts. Ranges describe game conditions, never real field measurements.
// The geography, weather pools, creatures and work are authored. A fixed seed scatters each site.
export const clusters = [
  // Name, climate, weather, ambient palette, colour tokens (water, ground, shade, light), sponsor.
  [
    'Orchard Reach',
    'Woodland',
    'Rain|Fog|Heat wave|Electrical storm',
    'wind in leaves, thrushes',
    '1e5363 83ad57 28584a d4e782',
    'Orchard Trust',
  ],
  [
    'Canopy Sound',
    'Wet forest',
    'Rain|Fog|Spore cloud|Electrical storm',
    'rain on leaves, stream',
    '124865 359976 104843 b9d851',
    'River Keepers',
  ],
  [
    'Salt Lanterns',
    'Desert',
    'Dust storm|Heat wave|Meteor shower|Fog',
    'moving sand, wind on canvas',
    '126784 dfaa62 925045 fde6a6',
    'Well Wardens',
  ],
  [
    'Winter Crown',
    'Polar',
    'Blizzard|Fog|Meteor shower|Electrical storm',
    'cracking ice, mountain wind',
    '326ba2 bbdedf 657eac f8ffff',
    'Polar Survey',
  ],
  [
    'Pearl Sea',
    'Marine',
    'Rain|Fog|Heat wave|Electrical storm',
    'surf, creaking timbers',
    '114479 49acaa 185679 b8f6d7',
    'Harbour Union',
  ],
  [
    'Ember Road',
    'Volcanic',
    'Ash fall|Heat wave|Dust storm|Electrical storm',
    'wind in vents, loose stones',
    '192545 a4604b 462c41 ffa858',
    'Kiln Cooperative',
  ],
  [
    'Harvest Chain',
    'Prairie',
    'Rain|Fog|Heat wave|Dust storm',
    'grass in wind, crickets',
    '20627f c5b14f 686035 ffe3a0',
    'Seed Circle',
  ],
  [
    'Hollow Arch',
    'Underground',
    'Fog|Spore cloud|Rain|Ash fall',
    'drops, hollow echoes',
    '123264 585188 302c5b dca7e9',
    'Lantern Guild',
  ],
  [
    'Sail Heights',
    'Aerial',
    'Blizzard|Fog|Electrical storm|Meteor shower',
    'wind, sailcloth',
    '4784ae 95cbca 516fa0 fff5cb',
    'Chart House',
  ],
  [
    'Night Exchange',
    'City',
    'Rain|Fog|Heat wave|Electrical storm',
    'footsteps, shutters',
    '252356 617090 303058 f9bd91',
    'City Assembly',
  ],
  [
    'Outer Quays',
    'Industrial',
    'Fog|Dust storm|Electrical storm|Ash fall',
    'rail wheels, dock bells',
    '163a51 748986 2e464c ffc578',
    'Dockworkers Union',
  ],
  [
    'Turning Ring',
    'Orbital',
    'Meteor shower|Dust storm|Electrical storm|Fog',
    'station fans, air locks',
    '311c55 9475a3 513160 ffcc97',
    'Far Shore Survey',
  ],
];
// Terrain | low high humidity | vegetation | known fauna | materials | local risk | activity
const belts = [
  `Temperate forests|-3 24 70|oak|red fox|acorns|fallen trees|Survey the old oak line
Taiga|-24 14 65|spruce|moose|pine resin|deep snow|Trace a winter corridor
Bamboo groves|9 30 77|bamboo|giant panda|canes|dense stems|Map the new shoots
Petrified forests|6 35 29|juniper|kestrel|agate|shale|Catalogue fossil rings`,
  `Rainforests|19 34 93|orchids|toucan|latex|flooded land|Count canopy nests
Cloud forests|8 23 98|moss|hummingbird|dew|steep gullies|Mark fog collectors
Mangroves|20 36 85|mangrove|mudskipper|driftwood|rising tides|Count nursery pools
Fungal woodlands|5 26 88|ferns|wood mouse|spores|damp logs|Trace a mushroom ring`,
  `Salt flats|6 41 25|saltwort|flamingo|salt|glare|Carry the evening letter
Dune seas|3 48 12|acacia|dromedary|silica|shifting dunes|Mark the camel route
Glass deserts|4 45 15|desert thyme|beetle|glass|sharp ground|Map safe crossings
Red canyons|2 39 34|sage|ibex|red clay|loose rock|Read flood marks
Oasis belts|14 43 45|date palms|hoopoe|dates|dry wells|Measure the canal
Badlands|-2 38 21|yucca|roadrunner|ochre|erosion|Catalogue layers`,
  `Glaciers|-35 -2 61|lichen|Arctic fox|ice|crevasses|Record the retreating edge
Ice caves|-21 0 84|moss|snow bunting|meltwater|slippery floor|Trace the melt stream
Frozen seas|-31 -2 76|ice algae|ringed seal|brine|thin ice|Count breathing holes
Snow plateaus|-27 3 63|dwarf willow|reindeer|wool|whiteout|Follow herd trails
Geothermal tundra|-12 17 82|sedge|ptarmigan|warm water|hot springs|Mark thermal pools`,
  `Coral reefs|20 30 91|seagrass|clownfish|shells|surf|Count coral gardens
Kelp forests|5 18 93|kelp|sea otter|kelp|currents|Trace a feeding lane
Abyssal trenches|1 5 100|station algae|anglerfish|sediment|pressure|Read depth stations
Hydrothermal vents|2 38 100|station cress|tube worm|mineral crust|plumes|Sample vent trails
Floating islands|16 32 76|reeds|heron|reed fibre|drift|Resurvey the anchorage
Sunken cities|8 24 97|sea lettuce|octopus|pottery|narrow arches|Chart submerged streets
Tidal flats|4 31 79|eelgrass|oystercatcher|sea salt|rising tide|Mark the high water line`,
  `Lava fields|14 48 16|lichen|raven|basalt|hot ground|Chart cooling seams
Ash plains|5 32 21|fireweed|swift|pumice|ash|Record returning greenery
Obsidian shores|12 39 52|sea thrift|gull|obsidian|sharp stones|Trace the old shoreline
Sulfur lakes|9 36 48|rushes|swallow|sulfur|vapour|Map coloured springs`,
  `Grasslands|6 28 58|ryegrass|hare|hay|dry brush|Check grazing plots
Savannas|14 39 44|baobab|zebra|fruit|drought|Map migration routes
Steppes|-16 36 29|feather grass|saiga|flax|dust|Find watering stops
Farmland belts|5 31 58|wheat|barn owl|grain|blight|Deliver seed records
Wetlands|6 32 87|rushes|crane|rush fibre|deep pools|Count wading birds
Swamps|13 34 94|cypress|egret|peat|soft ground|Map the boardwalk
Meadows|1 29 72|clover|honeybee|honey|pollen|Survey wildflowers`,
  `Crystal caverns|7 18 59|lamp moss|bat|quartz|loose crystals|Map echo chambers
Bioluminescent caves|11 22 93|ferns|glowworm|limestone|darkness|Count lights
Mining depths|9 36 51|station mint|house mouse|copper|dust|Record rock strata
Magma tunnels|23 48 24|station basil|bat|volcanic glass|heat|Check cooling stations
Underground rivers|8 17 99|water moss|cavefish|spring water|floods|Trace water flow`,
  `Cloud cities|-6 21 82|roof gardens|pigeon|rainwater|high wind|Carry the weather mail
Storm layers|-12 17 90|cabin herbs|swift|condensate|gusts|Read the air gauges
Aurora heights|-28 -1 48|lichen|snowy owl|ice crystals|cold|Log the night sky
Wind canyons|-5 31 41|wild thyme|eagle|sandstone|crosswind|Chart gliding lanes
Floating ruins|2 21 70|ivy|falcon|tile fragments|gaps|Copy the stone plan`,
  `Megacities|5 34 57|plane trees|pigeon|paper|crowds|Find missing addresses
Informal settlements|12 39 47|fig trees|sparrow|reused brick|broken paths|Mark shared wells
Corporate towers|17 25 48|indoor palms|peregrine|glass panels|lifts offline|Carry a corrected plan
Neon markets|4 32 61|potted mint|cat|dye|crowded paths|Deliver market receipts
Data districts|10 30 44|green walls|starling|copper wire|power cuts|Restore the street index`,
  `Industrial zones|2 38 39|poplar|fox|steel|closed routes|Inspect rail stops
Orbital stations|16 26 49|hydroponic lettuce|quail|filter mesh|power cuts|Inspect the gardens
Scrapyards|1 37 31|thistle|magpie|aluminium|blocked lanes|Sort reusable metal
Undercity tunnels|9 27 75|moss|rat|old maps|tunnel closures|Find a dry passage
Derelict ship graveyards|1 33 68|sea grass|cormorant|planks|rust|Identify abandoned hulls`,
  `Anti-gravity fields|14 25 46|greenhouse beans|fruit fly|ceramics|drift|Return drifting parcels
Tidal-locked twilight belts|-3 27 49|greenhouse peas|quail|stored heat|thermal fronts|Measure the twilight line
Mirror lakes|3 28 71|water lilies|swan|silica|glare|Chart reflected peaks
Living-metal plains|5 31 37|station thyme|honeybee|flexible alloy|moving panels|Mark folding walkways
Rust seas|-7 32 21|station wheat|silkworm|iron oxide|rust dust|Survey mineral tides
Ringed moons|-23 17 25|station radish|quail|nickel|eclipses|Count shadow crossings
Asteroid belts|-38 19 11|station spinach|fruit fly|iron|debris|Chart safe docks`,
];
export const families = belts.map((b) =>
  b.split('\n').map((row) => {
    const [type, range, flora, fauna, resource, hazardName, activity] = row.split('|');
    const [low, high, humidity] = range.split(' ').map(Number);
    return { type, low, high, humidity, flora, fauna, resource, hazardName, activity };
  })
);
