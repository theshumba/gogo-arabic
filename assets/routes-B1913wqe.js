import{al as R}from"./trades-BE5TTxIy.js";const D=e=>Number.isInteger(e)&&e>=1&&e<=255&&(e&63)>0&&(e&63)<=36?e&63:0,z=(e,a,s)=>{const i=e.wires?.scores?.[a]?.[s];return D(i)?i:0},E=(e,a)=>a.sites.some(s=>[0,1,2,3].some(i=>z(e,s.id,i)));function be(e,a){let s=0,i=0,t=0;for(const r of a.sites)for(let n=0;n<4;n++){const h=z(e,r.id,n);h&&(s++,i+=+!!(h&64),t+=+!!(h&128))}return{done:s,letters:i,fast:t,total:a.sites.length*4}}function I(e,a){const s=e.wires?.notes?.[a];return Number.isInteger(s)&&s>=0&&s<8?s:0}const P=(e,a)=>I(e,a)===7,M=(e,a,s)=>Math.max(a,Math.min(s,e)),G={Rain:24,Fog:29,Blizzard:14,"Heat wave":-24,"Dust storm":-23,"Spore cloud":18,"Ash fall":-9,"Electrical storm":13},J={Rain:-.08,Fog:-.05,"Electrical storm":-.05,"Ash fall":-.06,"Spore cloud":-.04,"Dust storm":.05};function U(e,a,s){const i=(a%24+24)%24,t=Math.sin((e.seed%216+a)*2.1),r=Math.cos((i-8.5)*Math.PI/12),n=.5+.385*r+.045*t,h=s==="Heat wave"?.944+.05*t:s==="Blizzard"?.057+.05*t:M(n+(J[s]||0),.02,.98),m=Math.round(e.low+(e.high-e.low)*h),o=M(Math.round(e.humidity+(G[s]||0)-5*r+5*t),2,100);return{temperature:m,humidity:o}}const k=e=>e.trim().split(`
`).map(a=>{const[s,i,t]=a.split("|");return[i,t,s.split(" ")]}),V=k(`
tadhkira rukhsa jawaz|Last seat|The clerk has checked your papers. Which slip is your ticket?
tabur zaair alama|Busy morning|People have been waiting in two lines. Mark the one queue that stays open.
tard shay daftar|One delivery left|The tea has gone cold and the notebook is shut. Tag the parcel.
tawqi qalam masdar|Proof of receipt|The pen is ready. What needs to appear beside the recipient’s name?
battaniya sarir wisada|The cold room|There is a bed and a pillow in the spare room. Ask for a blanket.
fatur ghadaa ashaa|Before departure|Kitchen orders are sorted by meal. The morning team needs breakfast.
muftaraq maslak wijha|Two ways home|Both roads lead home. Label the junction where they meet.
shihna makhzan mina|An extra load|The storehouse is full. Label the cargo that is still waiting.
rukhsa mudif mahatta|Entry papers|The host has sent a permit to the station. Which paper can you show at the gate?
misbah zill sitar|After sunset|The desk is too dark to read the route. Bring the lamp.
daftar khayt fursha|Camp inventory|One small notebook is missing from the writing desk. Find its tag.
sabun maa sabahTime|Wash day|There is water beside the basin. What else do you need to wash your hands?
qafila jamal hisan|Count the travellers|The clerk wants a single entry for the whole caravan.
qahwa shay mawqid|A hot drink|There is already a pot of tea on the stove. Bring coffee for the next table.
qumash maqass khayt|Awnings|The tailor has scissors and thread but no cloth. Read the supply list.
daqiq khubz qamh|Baking day|The grain has been milled. Which bag holds flour?
zabib inab rumman|A travel snack|A guest wants dried grapes for the journey. Choose raisins.
khatam miftah qufl|Lost property|The key and the lock have an owner. Label the ring that nobody has collected.
salla kis tawila|Egg delivery|The eggs arrived in a basket. Find its entry on the returns sheet.
qati ghanam baqara|The herder’s bill|One line covers the whole herd. Which label belongs at the top?
haqiba sunduq khayma|A light load|The traveller brought one bag for the journey. Find the luggage label.
mawid waqt intizar|At the counter|The visitor has booked an appointment. Which entry can you check?
qiyas wazn miqyas|A new uniform|The tailor sent a measurement. Find the slip with that heading.
mizan matbakh dirham|Packing goods|The trader needs to compare two weights. Bring the scales.
naqd fatura hisab|At the till|The bill is correct. The guest would like to pay in cash.
muhla ibta iyab|One more day|A porter asks for extra time to finish the job. Find the request.
fariq raai bahhar|Shared duties|The sailor and the shepherd will work as one team. Which line is for both?
safina abbara rasif|Supply vessel|The ferry has arrived. Label the large ship still out at sea.
jarra bir maa|At the well|The cook wants an empty jar filled. Point out the container.
fanus misbah khayma|The night porter|The porter has asked for the lantern by the tent. Find its label.
`),K=k(`
amud jidar saqf|One post left|The roof and wall are gone. What do you call the upright pole?
shaqq thuqb miqbad|A line in the stone|The jar has a thin crack. Mark the damage on the repair slip.
jidar saqf sitar|Paint under plaster|An old blue band runs along the wall. Where was the pattern found?
saqf ataba bab|Rain indoors|The roof used to keep this room dry. Find it on the old plan.
ataba jidar nafidha|Worn smooth|A stone at the foot of the doorway is shiny from years of steps. Label the threshold.
khashab tin hadid|Beam sample|The carpenter recognises wood in the old frame. Which label belongs on it?
tin khashab milh|Old brick|A potter recognises the clay used for the first houses. Tag a sample.
qadim jadid tawil|Two plans|There is an old plan and a new one. Choose the old plan.
yasar yamin khalf|The second turn|The first passage is blocked. The guide points left. Which word matches?
fawq taht khalf|A high shelf|The mason’s mark is above the arch. Which word describes where to look?
khalf fawq taht|A folded page|The note was tucked behind a loose stone. Which direction did the guide mean?
sakhra raml maa|The foundation|The house stands on rock. Choose the surface the surveyor recorded.
khatt nuqta muthallath|A mason’s guide|A straight line connects the marks. Which shape should you copy?
murabba muthallath khatt|Four sides|The opening is a square. Pick the right shape for the plan.
tarmim qiyas dawaran|The old stair|The council agreed to restore the stairs. Which job is restoration?
miqbad mismar isfin|Stuck door|There is nowhere to grip the door. Find the missing handle.
arida lawh saqf|A heavy timber|The inventory calls this piece a beam. Mark it on the carpenter’s list.
hadid jild qumash|Rust on a hinge|The old hinge is iron. Choose the material.
jild qumash waraqa|A surviving strap|A leather strap held the packet closed. Choose leather.
miftah qufl bab|Missing object|The lock is intact. What do you need to turn it?
naqis kamil nazif|One piece gone|Only half a bowl remains. Label the set incomplete.
tul sumk irtifaa|An old measuring cord|The note asks how long the wall is. Which dimension do you need?
tajwif shajara amud|Inside the wall|There is a hollow between two stones. Identify the cavity.
dihliz ghurfa saqf|Between rooms|A long corridor connects the two halls. Mark it on the plan.
hajiz qadam yasar|Across the landing|A railing ran along the edge of the landing. Which part is missing?
hasaa raml sakhra|Sorting the path|The paving mix contains one smooth pebble. Find its bag.
wasla lawh khayt|Broken chain|The model has two loose ends. Which piece is a link?
hibr tin shams|Writing that survived|The archive wants a sample of the ink. Which material do you send?
burghi miqbad watad|Joinery|The carpenter asked for a screw. Point to the correct drawer.
jadid qadim tawil|Repair notes|Only the new tiles are going back to the yard. Find the right label.
`),Q=k(`
shamal janub gharb|Northbound|Read the sign pointing north for a party that lost its map.
janub sharq shamal|A change of course|The next stop is south of here. Match the compass bearing.
sharq gharb janub|Daybreak|The group sets off towards the sunrise. Find east.
gharb sharq shamal|Last light|The courier heads west. Choose the right direction.
sahab matar barq|The first sign|The sky has filled with clouds but no rain has fallen. What should you log?
rih matar asifa|Wind vane|A flag is stretched out above the tower. Which word goes beside the wind reading?
barq raad sahab|A silver flash|Something bright cuts across the clouds. Which word records lightning?
raad barq matar|The next sound|The observer heard thunder after the flash. Enter the sound.
dabab thalj rih|Low visibility|Fog hides the lower path. Find the correct weather card.
qamar najm shams|The night log|A bright crescent sits above the roof. Record the moon.
ufuq sath samaa|One fine line|The sky meets the distant ground. What do you call that line?
qimma wadi munhadar|High point|A flag marks the summit. Which feature belongs on the chart?
wadi hadba qimma|Between slopes|A valley divides the hills. Choose the mark for the valley.
irtifaa tul sumk|Tower log|The stone line gives the height of the tower. Choose the dimension.
thalj maa matar|White ground|Fresh snow covers the hillside. Which entry describes it?
ghurub fajr layl|The evening watch|The lamp is lit at sunset. Mark the time.
fajr ghurub masa|First call|The watch changes at dawn. Find the right time.
manara shajara marsad|A coastal signal|A lighthouse flashes in the distance. Choose its name for the report.
busula kharita miqyas|Lost bearings|The needle on this instrument points north. Which item is a compass?
madiq khalij jazira|Narrow channel|Two shores squeeze the water into a strait. Read the chart legend.
madd mawj sahil|On the waterline|The rising tide has covered a marker. What is the observer tracking?
inikas uluw tasalsul|Light on glass|A second image appears in the window. Choose reflection.
ihtimal qarar ikhtiyar|Tomorrow’s forecast|Rain is a possibility. Which word keeps the forecast uncertain?
asifa rih sahab|Closing time|The crew received a storm warning. Choose the strongest weather report.
masafa qadam wijha|Between posts|The scout wants to know how far the next post is. Label the distance.
mawqi mawdu muallif|A fresh pin|The guide asks for the location of a sighting. Which heading belongs above it?
rasm kitaba sual|Tower sketch|The observer drew the skyline. File a drawing.
samaa shams ghurub|Above the clouds|The whole sky is in the sketch. Which label covers it?
zalam daw shams|The lamp went out|The room is now in darkness. Find the word that describes the change.
kharita amud dawaran|A visitor at the tower|A traveller needs a map of the next stretch. Choose one from the satchel.
`),Y=k(`
bir birka jarra|A deep shaft|A rope lowers the bucket into a well. Choose the source.
birka bir maa|Still water|A small pond has formed by the bank. Read the right label.
qanaa hawd hadiqa|Between fields|Water follows a canal to the garden. Mark the canal.
badhra turab nabta|The next crop|One seed remains in the packet. What goes into the ground?
turab raml qamh|A fresh bed|The gardener asks for soil. Read the sack labels.
zahra shajara nabta|The first bloom|A flower has opened since yesterday. Which word names the bloom?
nakhla shajara tamr|Shade by the water|The sign names the palm tree itself. Read the more specific label.
matar bard thalj|The rain barrel|A shower filled the barrel. Which entry means rain?
samaka qati jamal|At the surface|A fish flicks its tail in the pool. Find its label.
zill shams jidar|A cool seat|The guide moves the bench out of the sun. What does shade mean on the plan?
hadiqa matbakh masar|A long hose|The last pipe ends in a garden. Which destination should be open?
raai bahhar tabib|The herd is here|Look for the shepherd to help with the flock. Which name is on the duty list?
mawsim waqt shahr|The farmer’s log|The farmer keeps one page for each season. Which heading does he use?
sayf kharif shita|Summer work|The long summer watering rota has arrived. Find summer.
shita rabiSeason sayf|Winter stores|This store is reserved for winter. Mark the door.
rabiSeason kharif sayf|New growth|These notes describe the spring season. Find spring.
kharif rabiSeason shita|Leaf fall|The keeper files this entry under autumn. Which season is that?
nadij tari sulb|Ready to pick|Only ripe fruit goes in this basket. Read the label.
tuffah inab rumman|Among the trees|The planter asks for apples. Choose the right fruit.
inab tamr tuffah|On a vine|A bunch of grapes is ready for picking. Find the correct crate.
rumman inab tamr|Red seeds|The kitchen wants pomegranates. Read the fruit slips.
hasad badhra sabr|End of the season|The seed has grown. It is time for harvest. Label this stage.
baqara ghanam ghazal|At the trough|A cow has arrived for water. Which entry needs a mark?
jamal hisan ghanam|Padded feet|The guide leads a camel to the trough. Choose camel.
bard harrHeat qati|A cold morning|The keeper reports cold. Choose the matching condition.
rutuba asifa maa|A damp day|The weather station records humidity. Label the reading.
masabb khalij madiq|Where the river ends|A marker stands at the river mouth. Find that feature.
jafaf ibtilal ams|A dry bed|The log describes dryness. Choose the condition.
diffa mawj jazira|Landing place|The boat reached the shore. Which mark means shore?
malja shams tariq|A storm approaching|The group is looking for shelter. Find it on the local plan.
`),_=k(`
sijill tawqi khatm|Bound volumes|The keeper wants the register containing every return. Which book do you bring?
wathiqa shahid khabar|A written record|The witness left a document. Which object belongs in the case?
tarikh ism unwan|An empty line|The signature is there but no date appears. Which field is missing?
qalam hibr waraqa|Writing tools|The ink and the sheet are ready. Bring the pen.
muallif qari rawi|Attribution|The library wants to know who wrote the book. Find the author.
mawdu unwan ism|Filing by topic|The catalogue sorts records by subject. Which field should you copy?
nuskha asl safha|For the courier|The original stays in the vault. Send a copy.
asl nuskha kitab|For the keeper|Leave the copy with the courier. File the original.
qissa kitab mujam|A tale for home|One packet is marked as a story. Find that one.
mujam qissa daftar|A missing meaning|Choose the dictionary to look up a word.
fihris tawqi majalla|Quick search|The volume has a page index. Which tab opens it?
taqwim usbu shahr|A year of records|Choose a calendar for the archive wall.
hifz tawzi taslim|An old scroll|The keeper asks for preservation. Which department should receive it?
dalil haqiqa khata|A disputed route|The council wants evidence for a claim. Read the folder labels.
khata sahih kamil|A copied mistake|The scribe found an error in the index. Label it for correction.
kamil naqis qadim|The last page|The missing folio is back. The volume is complete. Choose its status.
ghilaf safha kitaba|Protect the pages|The outside cover has come loose. Order a replacement.
safha juz satr|One leaf|The notes fill a single page. Choose that unit.
satr nuqta safha|A short message|A clerk needs just one line of text. Find line.
nuqta satr lawha|A mark of ink|The tiny dot is visible under the lamp. Find the label for a dot.
khatm tawqi lifafa|Wax impression|The closed packet bears a seal. Enter the mark.
sunduq maktaba ghurfa|Dry storage|Choose the box that will keep the register off the floor.
tawdih sual jawab|A vague entry|The keeper asks for clarification. Which folder should receive the note?
sual jawab tafsil|The missing reply|Only the question survives. Tag what is still there.
tafsil khulasa takid|One small thing|The reporter wants one detail from the account. Which heading fits?
khulasa tafsil khabar|A short account|The clerk needs a summary for the next reader. Label it.
shahid rawi sahib|Who was there?|The witness saw the crossing. Which role belongs beside the name?
dhikra tarikh tawqi|A personal memory|The archivist records a memory from childhood. Choose memory.
muqarana fardiya riwaya|Two old plans|A comparison shows where the roads changed. Which method did the clerk use?
istintaj fardiya ghumud|Last entry|The inquiry ended with a conclusion. Read the label for the finding.
`),X=[V,K,Q,Y,_],Z=[["Orchard Reach","Woodland","Rain|Fog|Heat wave|Electrical storm","wind in leaves, thrushes","1e5363 83ad57 28584a d4e782","Orchard Trust"],["Canopy Sound","Wet forest","Rain|Fog|Spore cloud|Electrical storm","rain on leaves, stream","124865 359976 104843 b9d851","River Keepers"],["Salt Lanterns","Desert","Dust storm|Heat wave|Meteor shower|Fog","moving sand, wind on canvas","126784 dfaa62 925045 fde6a6","Well Wardens"],["Winter Crown","Polar","Blizzard|Fog|Meteor shower|Electrical storm","cracking ice, mountain wind","326ba2 bbdedf 657eac f8ffff","Polar Survey"],["Pearl Sea","Marine","Rain|Fog|Heat wave|Electrical storm","surf, creaking timbers","114479 49acaa 185679 b8f6d7","Harbour Union"],["Ember Road","Volcanic","Ash fall|Heat wave|Dust storm|Electrical storm","wind in vents, loose stones","192545 a4604b 462c41 ffa858","Kiln Cooperative"],["Harvest Chain","Prairie","Rain|Fog|Heat wave|Dust storm","grass in wind, crickets","20627f c5b14f 686035 ffe3a0","Seed Circle"],["Hollow Arch","Underground","Fog|Spore cloud|Rain|Ash fall","drops, hollow echoes","123264 585188 302c5b dca7e9","Lantern Guild"],["Sail Heights","Aerial","Blizzard|Fog|Electrical storm|Meteor shower","wind, sailcloth","4784ae 95cbca 516fa0 fff5cb","Chart House"],["Night Exchange","City","Rain|Fog|Heat wave|Electrical storm","footsteps, shutters","252356 617090 303058 f9bd91","City Assembly"],["Outer Quays","Industrial","Fog|Dust storm|Electrical storm|Ash fall","rail wheels, dock bells","163a51 748986 2e464c ffc578","Dockworkers Union"],["Turning Ring","Orbital","Meteor shower|Dust storm|Electrical storm|Fog","station fans, air locks","311c55 9475a3 513160 ffcc97","Far Shore Survey"]],$=[`Temperate forests|-3 24 70|oak|red fox|acorns|fallen trees|Survey the old oak line
Taiga|-24 14 65|spruce|moose|pine resin|deep snow|Trace a winter corridor
Bamboo groves|9 30 77|bamboo|giant panda|canes|dense stems|Map the new shoots
Petrified forests|6 35 29|juniper|kestrel|agate|shale|Catalogue fossil rings`,`Rainforests|19 34 93|orchids|toucan|latex|flooded land|Count canopy nests
Cloud forests|8 23 98|moss|hummingbird|dew|steep gullies|Mark fog collectors
Mangroves|20 36 85|mangrove|mudskipper|driftwood|rising tides|Count nursery pools
Fungal woodlands|5 26 88|ferns|wood mouse|spores|damp logs|Trace a mushroom ring`,`Salt flats|6 41 25|saltwort|flamingo|salt|glare|Carry the evening letter
Dune seas|3 48 12|acacia|dromedary|silica|shifting dunes|Mark the camel route
Glass deserts|4 45 15|desert thyme|beetle|glass|sharp ground|Map safe crossings
Red canyons|2 39 34|sage|ibex|red clay|loose rock|Read flood marks
Oasis belts|14 43 45|date palms|hoopoe|dates|dry wells|Measure the canal
Badlands|-2 38 21|yucca|roadrunner|ochre|erosion|Catalogue layers`,`Glaciers|-35 -2 61|lichen|Arctic fox|ice|crevasses|Record the retreating edge
Ice caves|-21 0 84|moss|snow bunting|meltwater|slippery floor|Trace the melt stream
Frozen seas|-31 -2 76|ice algae|ringed seal|brine|thin ice|Count breathing holes
Snow plateaus|-27 3 63|dwarf willow|reindeer|wool|whiteout|Follow herd trails
Geothermal tundra|-12 17 82|sedge|ptarmigan|warm water|hot springs|Mark thermal pools`,`Coral reefs|20 30 91|seagrass|clownfish|shells|surf|Count coral gardens
Kelp forests|5 18 93|kelp|sea otter|kelp|currents|Trace a feeding lane
Abyssal trenches|1 5 100|station algae|anglerfish|sediment|pressure|Read depth stations
Hydrothermal vents|2 38 100|station cress|tube worm|mineral crust|plumes|Sample vent trails
Floating islands|16 32 76|reeds|heron|reed fibre|drift|Resurvey the anchorage
Sunken cities|8 24 97|sea lettuce|octopus|pottery|narrow arches|Chart submerged streets
Tidal flats|4 31 79|eelgrass|oystercatcher|sea salt|rising tide|Mark the high water line`,`Lava fields|14 48 16|lichen|raven|basalt|hot ground|Chart cooling seams
Ash plains|5 32 21|fireweed|swift|pumice|ash|Record returning greenery
Obsidian shores|12 39 52|sea thrift|gull|obsidian|sharp stones|Trace the old shoreline
Sulfur lakes|9 36 48|rushes|swallow|sulfur|vapour|Map coloured springs`,`Grasslands|6 28 58|ryegrass|hare|hay|dry brush|Check grazing plots
Savannas|14 39 44|baobab|zebra|fruit|drought|Map migration routes
Steppes|-16 36 29|feather grass|saiga|flax|dust|Find watering stops
Farmland belts|5 31 58|wheat|barn owl|grain|blight|Deliver seed records
Wetlands|6 32 87|rushes|crane|rush fibre|deep pools|Count wading birds
Swamps|13 34 94|cypress|egret|peat|soft ground|Map the boardwalk
Meadows|1 29 72|clover|honeybee|honey|pollen|Survey wildflowers`,`Crystal caverns|7 18 59|lamp moss|bat|quartz|loose crystals|Map echo chambers
Bioluminescent caves|11 22 93|ferns|glowworm|limestone|darkness|Count lights
Mining depths|9 36 51|station mint|house mouse|copper|dust|Record rock strata
Magma tunnels|23 48 24|station basil|bat|volcanic glass|heat|Check cooling stations
Underground rivers|8 17 99|water moss|cavefish|spring water|floods|Trace water flow`,`Cloud cities|-6 21 82|roof gardens|pigeon|rainwater|high wind|Carry the weather mail
Storm layers|-12 17 90|cabin herbs|swift|condensate|gusts|Read the air gauges
Aurora heights|-28 -1 48|lichen|snowy owl|ice crystals|cold|Log the night sky
Wind canyons|-5 31 41|wild thyme|eagle|sandstone|crosswind|Chart gliding lanes
Floating ruins|2 21 70|ivy|falcon|tile fragments|gaps|Copy the stone plan`,`Megacities|5 34 57|plane trees|pigeon|paper|crowds|Find missing addresses
Informal settlements|12 39 47|fig trees|sparrow|reused brick|broken paths|Mark shared wells
Corporate towers|17 25 48|indoor palms|peregrine|glass panels|lifts offline|Carry a corrected plan
Neon markets|4 32 61|potted mint|cat|dye|crowded paths|Deliver market receipts
Data districts|10 30 44|green walls|starling|copper wire|power cuts|Restore the street index`,`Industrial zones|2 38 39|poplar|fox|steel|closed routes|Inspect rail stops
Orbital stations|16 26 49|hydroponic lettuce|quail|filter mesh|power cuts|Inspect the gardens
Scrapyards|1 37 31|thistle|magpie|aluminium|blocked lanes|Sort reusable metal
Undercity tunnels|9 27 75|moss|rat|old maps|tunnel closures|Find a dry passage
Derelict ship graveyards|1 33 68|sea grass|cormorant|planks|rust|Identify abandoned hulls`,`Anti-gravity fields|14 25 46|greenhouse beans|fruit fly|ceramics|drift|Return drifting parcels
Tidal-locked twilight belts|-3 27 49|greenhouse peas|quail|stored heat|thermal fronts|Measure the twilight line
Mirror lakes|3 28 71|water lilies|swan|silica|glare|Chart reflected peaks
Living-metal plains|5 31 37|station thyme|honeybee|flexible alloy|moving panels|Mark folding walkways
Rust seas|-7 32 21|station wheat|silkworm|iron oxide|rust dust|Survey mineral tides
Ringed moons|-23 17 25|station radish|quail|nickel|eclipses|Count shadow crossings
Asteroid belts|-38 19 11|station spinach|fruit fly|iron|debris|Chart safe docks`],ee=$.map(e=>e.split(`
`).map(a=>{const[s,i,t,r,n,h,m]=a.split("|"),[o,d,l]=i.split(" ").map(Number);return{type:s,low:o,high:d,humidity:l,flora:t,fauna:r,resource:n,hazardName:h,activity:m}})),ae="gogo-revamp:expeditions-v1",te="Amber|Woven|Hidden|Verdant|High|Split|Quiet|Distant|Blue|Gilded|Western|Bright|Honey|Little|Silver|Ivory|Lower|Clouded|Old|Eastern|Winter|Northern|Copper|Long|Twin".split("|"),se="Vale|Canopy|Haven|Crown|Tide|Beacon|Harvest|Vault|Spire|Arcade|Port|Orbit".split("|"),re=["micro","small","medium","large","colossal"],ie="Dawn|West|Windward|Glass|Cloud|Upper|Amber|Hidden|Echo|Far|Silver|Night|East|Lower|Twin|Copper|Rain|Long|Quiet|New".split("|"),oe=["Spring","Summer","Autumn","Winter"],x=[["Caravan",0,"Always available"],["Ground mount",1,"Woodland, farm or desert"],["Sea vessel",1,"Marine or wet forest"],["Rail",1,"Cities, industry or tunnels"],["Glider",1,"Gravity below one g"],["Airship",2,"Any clear sky"],["Orbital elevator",1,"Orbital or industrial"],["Jump gate",2,"Previously visited sites"],["Your ship",0,"Build with six samples"]],ne=["Outpost","Ruins","Lookout","Spring","Vault"],F=[["Letter for the outpost","The rider has left the mail at the quay. Which parcel should travel on?",["risala","kitab","khubz"]],["The broken arch","An old plan shows a doorway in this wall. Read the label for door.",["bab","bayt","bir"]],["A chart at night","The observer recorded a star. Which word goes on the chart?",["najm","qamar","shams"]],["Supply stop","A traveller needs drinking water. Pick the right crate.",["maa","khubz","tamr"]],["The missing ledger","A book belongs in the archive. Which label means book?",["kitab","qalam","waraqa"]],["An evening departure","The route is safer after dark. Which sign says night?",["layl","shams","yawm"]],["Track in the dust","A guide left a note under a stone. Find the word for below.",["taht","khalf","fawq"]],["Opening the channel","The garden needs water on the left. Which direction is left?",["yasar","yamin","khalf"]],["Rain register","The roof collected rain. Choose the entry for rain.",["matar","rih","sahab"]],["Provisions","The kitchen has run out of bread. Which order goes to the baker?",["khubz","maa","zabib"]]],c=e=>(e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)>>>0),f=Z.flatMap(([e,a,s,i,t,r],n)=>{const h=ee[n];return Array.from({length:25},(m,o)=>{const d=n*25+o,l=c(27011+d),g=l%5,b=o%h.length,u=h[b],y={id:d,c:n,cluster:e,climate:a,faction:r,seed:l,ambience:i,weather:s.split("|"),palette:t.split(" ").map(p=>"#"+p),name:d===50?"The White Road":te[o]+" "+se[n],scale:re[g],gravity:(35+c(l)%153)/100,day:9+c(l+1)%45,hazard:1+c(l+2)%5,population:(15+c(l+3)%900)*10**g,...u},T=Math.ceil((25-b)/h.length),W=[];for(let p=Math.floor(o/h.length);p<20;p+=T){const v=c(l+p),C=p%5,B=Math.floor(p/5),N=["A free rest at the outpost","Ruins yield extra samples","A lookout earns one extra fare","Visiting the spring restores two provisions","The vault returns two extra samples"][C],j=["Spring","Summer","Autumn","Winter"][B];W.push({id:d+"."+p,world:d,v:p,name:ie[p]+" "+u.type.replace(/\b\w/g,H=>H.toUpperCase()),seed:v,low:u.low+v%Math.min(4,Math.floor((u.high-u.low)/2)),high:u.high-c(v)%Math.min(4,Math.floor((u.high-u.low)/2)),humidity:Math.min(100,Math.max(0,u.humidity+c(v+1)%13-6)),bonus:C,season:j,mechanic:N+". "+j+" surveys of "+u.resource+" yield one extra sample."})}return{...y,sites:W}})}),w=f.flatMap(e=>e.sites),A=new Map(w.map(e=>[e.id,e])),O=e=>A.get(e)||w[0],q=(e,a,s)=>{const i=oe[Math.floor(s/6)%4],t=c(a.seed+s)%10,r=t<5?"Clear":e.weather[(t+s)%4],{temperature:n,humidity:h}=U(a,s,r);return{season:i,weather:r,temperature:n,humidity:h,event:r==="Clear"?"Open trails":r==="Fog"||r==="Spore cloud"?"Obscured landmarks":r==="Meteor shower"?"Rare mineral fall":"Heavy going"}};function he(e){return[[3,3],[9,2],[15,4],[6,8],[14,8]].map(([s,i],t)=>{const r=c(e.seed+t),n=t+5*(r%2),h=X[t],m=f[e.world].sites.findIndex(y=>y.id===e.id),o=e.id==="0.0"?F[n]:e.id==="1.0"?F[t+5*(1-c(w[0].seed+t)%2)]:h[(c(f[e.world].seed+43*t)+Math.max(0,m))%h.length],[d,l,g]=o,b=g[0],u=g.slice();return u.sort((y,T)=>c(r+g.indexOf(y))-c(r+g.indexOf(T))),{x:s+r%3-1,y:i+c(r)%3-1,kind:ne[t],i:t,title:d,question:l,options:u,right:b}})}function le(){return{site:w[0].id,turn:0,fares:4,samples:0,ship:!1,lastJump:-3,done:{},visited:{[w[0].id]:!0},position:-1,health:{},supplies:6}}function we(){try{const e=JSON.parse(localStorage.getItem(ae));if(A.has(e?.site)&&e.done&&e.visited&&e.health&&Number.isInteger(e.turn)&&[-1,0,1,2,3,4].includes(e.position))return e}catch{}return le()}const S=2,de=e=>e===0?2:1,ce=(e,a,s)=>e===0&&!(a&&s&&P(a,s.c))?4:6;function ue(e){return[!0,[0,2,6].includes(e.c),[1,4].includes(e.c),[7,9,10].includes(e.c),e.gravity<1,!0,[10,11].includes(e.c),!0,!0]}function me(e,a,s,i){const t=f[a.world],{weather:r}=q(t,a,e.turn),n=ue(t);n[5]=r==="Clear",n[7]=e.visited[a.id]&&e.turn-e.lastJump>=S,n[8]=e.ship;const[h,m,o]=x[s],d=Math.max(0,m-R(i?.travelDiscount)-Number(E(e,t)));return{why:n[s]?d>e.fares?"Need more fares":null:s===7&&e.visited[a.id]?"Gate recharges on day "+(e.lastJump+S+1)+". Rest, survey or take another route.":o,cost:d,name:h}}const ge=(e,a)=>e.done[a.id]||0,L=e=>e.toString(2).replaceAll("0","").length,ye=e=>Object.values(e.done).reduce((a,s)=>a+L(s),0);function pe(e,a,s){const i=O(e.site);if(i.bonus===0&&a.i===0)return 0;const t=f[i.world],{event:r}=q(t,i,e.turn);return 1+Math.max(0,+(r==="Heavy going")+ +(t.hazard>=4&&a.i===4)-R(s?.surveyRange))}function ke(e,a,s){const i=O(e.site),t=f[i.world],r=ge(e,i),n=e.health[t.id]??3,{season:h,event:m}=q(t,i,e.turn);if(a.type==="rest")return{...e,turn:e.turn+1,supplies:6,health:{...e.health,[t.id]:Math.min(5,n+1)}};if(a.type==="build"&&!e.ship&&e.samples>=6)return{...e,ship:!0,samples:e.samples-6};if(a.type==="travel"){const o=A.get(a.site);if(!o||o.id===e.site||!Number.isInteger(a.mode)||!x[a.mode])return e;const{why:d,cost:l}=me(e,o,a.mode,s);return d?e:{...e,fares:e.fares-l,mountLegs:(Number.isSafeInteger(e.mountLegs)?e.mountLegs:0)+ +(a.mode===1),turn:e.turn+de(a.mode),site:o.id,visited:{...e.visited,[o.id]:!0},lastJump:a.mode===7?e.turn+1:e.lastJump,position:-1,supplies:ce(a.mode,e,f[o.world])}}if(a.type==="survey"){const o=he(i)[a.index];if(!o||a.answer!==o.right||r&1<<o.i||o.i===4&&L(r)<3)return e;const d=pe(e,o,s);if(d>e.supplies)return e;const l=i.bonus===o.i,g=a.collect&&n>1,b=g?1+ +(h===i.season)+ +(m==="Rare mineral fall")+(l&&o.i===1?1:l&&o.i===4?2:0):0;return{...e,position:o.i,turn:e.turn+1,samples:e.samples+b,fares:e.fares+(g?0:1)+Number(l&&o.i===2),supplies:Math.min(6,e.supplies-d+(o.i===0&&l?6:o.i===3&&l?2:0)),health:{...e.health,[t.id]:g?n-1:Math.min(5,n+1)},done:{...e.done,[i.id]:r|1<<o.i}}}return e}function ve(e){const a=e==="biomes",s=a?["Biome","Parent world type","Temperature C","Humidity %","Terrain","Flora","Fauna","Hazards","Resources","Weather","Ambient sound palette","Color palette","Music mood","Unique mechanics","World","Site ID"]:["World","Cluster","Size","Gravity g","Day hours","Climate","Hazard / 5","Population","Dominant faction","Signature resource","Signature creature","Signature activity","Seed"],i=a?w.map(t=>{const r=f[t.world];return[t.name,r.climate,t.low+" to "+t.high,t.humidity,r.type,r.flora,r.fauna,r.hazard+" / 5, "+r.hazardName,r.resource,["Clear",...r.weather].join(", "),r.ambience,r.palette.join(" "),"No music",t.mechanic,r.name,t.id]}):f.map(t=>[t.name,t.cluster,t.scale,t.gravity,t.day,t.climate,t.hazard,t.population,t.faction,t.resource,t.fauna,t.activity,t.seed]);return[s,...i]}function Te(e){return e.map(a=>a.map(s=>'"'+String(s).replaceAll('"','""')+'"').join(",")).join(`\r
`)}export{P as A,E as B,ye as C,ae as D,O as a,D as b,q as c,oe as d,he as e,ee as f,ke as g,be as h,de as i,x as j,ce as k,I as l,c as m,L as n,Z as o,Te as p,S as q,ue as r,z as s,me as t,ve as u,w as v,f as w,ge as x,pe as y,we as z};
