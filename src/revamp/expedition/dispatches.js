// Field orders use existing learning IDs only. The first label fulfils the
// order. Display order is shuffled separately with the chart seed.
const rack = (text) =>
  text
    .trim()
    .split('\n')
    .map((line) => {
      const [labels, title, question] = line.split('|');
      return [title, question, labels.split(' ')];
    });

const outpost = rack(`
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
`);
const ruins = rack(`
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
`);
const lookout = rack(`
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
`);
const spring = rack(`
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
`);
const vault = rack(`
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
`);
export const orders = [outpost, ruins, lookout, spring, vault];
