// Build a private, portable comparison from local stills and the disposable Pages run.
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {homedir} from 'node:os';
import {masterTable as csv} from '../../../src/revamp/expedition/quarters/catalogue.js';
import {chart} from '../../../src/revamp/beacons/match.js';
const release=process.env.GOGO_BUILD||'';
if (!/^[a-f0-9]{7,40}$/.test(release)) throw new Error('Set GOGO_BUILD to the published game revision.');
const dest=join(process.env.GOGO_GALLERY_DIR||join(homedir(),'Desktop'),'GoGo-Arabic-December.html');
const img=path=>'data:image/png;base64,'+readFileSync(path+'.png').toString('base64');
const compare=[
 ['bedroom','Amal’s room'],['downstairs','Mum’s kitchen'],['village-corner','The washing line'],
 ['bakery','Fatima’s oven'],['spring','The upper pool'],['spring-cave','Behind the falls'],
 ['north-road','The road north'],['palm-groves','The palm groves']
];
const places=[
 ['offline','Take it with you','In Settings choose Offline play, then Keep offline. Wait for Ready before closing the game. Removing the download keeps your save.'],
 ['my-story','Before you set out','In My story, choose a family, then pick one of the two memories. Find the object it mentions and visit your family’s harbour stall.'],
 ['room','Wake up','Take the stairs and speak to Mum. Leave the knot for Sakina or inspect it at home.'],
 ['handwriting','Ink or water?','In Letters by hand, find a shape in the words on the rack. Write it, turn the model over, then send a label to the right person.'],
 ['long-table','Sit at the long table','Choose your own starting point. Listen, read or put the letters back in their places.'],
 ['school-board','Where does the L go?','Look for the board beside Tasnim in the Script court. Sort the slips, write six lines and read the note that comes back.'],
 ['date-jar','A mark in the clay','Look at the storage jars in Husna’s date store. Read the rim of one jar from a different angle.'],
 ['old-road','The road that the stones remember','At Nabil’s desk on the Caravan Road, follow three markers that seem to point nowhere.'],
 ['basim-page','A kite over the market','At the Library bookstall, choose the small book. Finish all six visits, then write Basim your own first page. Keep it by downloading it before you go.'],
 ['sister-lesson','One line, two words','Look at the chalk in the west garden of the Script School. When you find out who taught Tasnim, try changing the middle letter for Salim’s sister.'],
 ['river-books','The baker’s apron','At Dima’s index cabinet, follow the little fish and finish six visits. Take a basket of books across the river. Pack in delivery order.'],
 ['weigh-bags','At the little door','Look at the jars in the Makers’ Court. Join Salma’s broken seal. When you return, weigh bags with Iman. Can you prove which one is different?'],
 ['kitchen-window','A window for the oil','In Produce Square, look at the salt in the shared kitchen. Follow the salt road, then run Sanaa’s bread hatch. Each guest has a different order.'],
 ['widad-fire','On not saying it','Search for Widad in All books after reaching Camp. Dima walks around the desk before she points. Whose right is it?'],
 ['widad-card','Tomorrow at the fire','Take Widad’s place while Maha sews. After chapter 28, leave Burhan a name or a blank. Ask him who spoke.'],
 ['basma-gates','The history of a mistake','Reach the Library. In All books search for Basma and follow Dima’s clue. Which part of the city does the courier visit to find water?'],
 ['basma-lamp','The gilded page','At chapter 20 or in the finished copy, compare the same page by lamplight and at the window. In the copyists’ box try Rabab and Marwan.'],
 ['blue-thread','Sakina’s request','After binding the manuscript and coming home to Mum, look at the bedroom bookshelf. Choose Read Sakina’s draft and place a blue thread where the story drags. Turn to the questions to hear what she thinks.'],
 ['village-moved','The village that moved','In Grade Seven Shakir has to move his house uphill by noon. Look for a long pebble on a tray and a stone a neighbour keeps putting back in her wall.'],
 ['rim-pockets','Six Thursdays with Rim','Finish the salt agreement. Open the delivery book. If Salma keeps one half and her baker the other, how many deliveries should you record?'],
 ['four-pebbles','Four of what?','Look at the contracts in Rim’s contract room. Ahmad sends the driver home. His sister sends him back for three more loads.'],
 ['two-ribbons','One story at two lengths','On The long shelf, choose All books and Two complete lengths. Open The index. Read the longer chapter and leave a ribbon of its own.'],
 ['little-hens','Three hens','Open The long shelf after Mum’s first errand. Sit with a book, hide a line and uncover the word you need.'],
 ['first-guest','Someone is late for supper','In Writing room, make eight pages from a single meal. Your own paragraph can stay in a local copy.'],
 ['first-leaf','The page from Nabil','Earn your first page and reopen Manuscript. Try a line, turn on meanings and look for a detail in the picture.'],
 ['last-reader','After the Library closes','Turn the page to see the ribbon on a reader’s desk. The text changes when you solve the mystery of the lending slip.'],
 ['three-roads','The long loaf','After binding the manuscript open Three roads. Set a price at the Oasis bakery and carry the story of two loaves to the Palace.'],
 ['class-day','A cushion by the door','Choose The second circle on the teaching road. Who needs a place before they can begin to read?'],
 ['The-way-home','When you come back','Mum has kept a place for you. Follow the knots in the basket or correct Adil’s memory.'],
 ['case-notes','Three witnesses','In The reading room, a ladder has gone missing. Read all three accounts before deciding where to look.'],
 ['district-bakery','The other order','After taking the loaf home, choose District stories. At Fatima’s counter ask for water. This time you see the cost of mixing up two orders.'],
 ['district-slip','At the oven','Read Fatima’s order for the house by the well. Decide what to take home.'],
 ['letter','A message for Omar','Type what happened or build a reply with the word tray. Continue brings you back to the task. Your draft stays private.'],
 ['register','Find the name pad','Type سجل الحضور to find the story of Noor’s five mornings at school.'],
 ['two-rooms','Was Noor there?','Read the two notes. Look closely at the difference between a school and a classroom. The teachers need your help.'],
 ['knot','A knot for Mum','After taking the basket, choose Promises. Read a line, give someone your word and carry their question into the next town. New Arabic here is draft text.'],
 ['readings','One letter, three readings','Search the Library for سجل البر. Yusra and Tasnim disagree about a word on the door. Can you help the painter?'],
 ['painted','One small mark','Add the vowel that gives the word its meaning. The word tray has all three readings.'],
 ['returned','Two copies on a cart','A reader borrowed one book. Two came back. Find out what happened, then decide where the new book belongs.'],
 ['pottery','A crack in the cup','In the Marketplace, choose The cracked cup. Read two accounts and explain in Arabic what the porter and the potter both saw.'],
 ['harbour-net','A knot made in red','At the Coast find Somebody else’s net. Ask Yunus which net he mended. Choose how to pair the work with its owner and visit the fisher’s house again.'],
 ['council-seat','Too high for the council','A visitor asks for the step by the door. Can you find the missing piece of a carpenter’s present?'],
 ['late-invite','A week and a cake','In the Palace look for the late invitation. A journey from the Coast can leave a second clue on the envelope.'],
 ['talk-date','Who had the last date?','In Conversations open Two speakers. Make a note for a friend who missed the talk. On your return, try to give the other side of the story.'],
 ['blanket','Nobody is cold','In Mountain Village, look for One blanket short. Hana’s guests are warm for now. Who will need a blanket when it gets dark?'],
 ['jaddah','A hole in the roof','In Evening stories, sit with Jaddah. Read her story before you try to tell it back at dawn.'],
 ['ants','The weather, according to ants','Choose Farmland in Evening stories. What did Naim see before the weather changed?'],
 ['high-call','The call across seven terraces','At the Mountain, pass on the message without losing anybody from the count.'],
 ['girls-camel','Two girls and one camel','In the Camp stories open the folded account. Decide which part of it you can pass on in the morning.'],
 ['jaddah-phone','Stop on a word','On a small screen you can follow the story one word at a time.'],
 ['salt-tea','Eleven full cups','Open Salt in the tea in Camp. Find out which word went missing before you send your message.'],
 ['whistle','By the jar or from it?','Open Farmland in The reading room. Look for The jar that hisses. Help Asma tell the cook where the whistle came from.'],
 ['Wardrobe','From the chest','The chest in the bedroom opens the wardrobe. Choose a fabric, change the stitching and try a parcel delivery. Choose Wear outfit to see it on the road.'],
 ['walk-rows','Where is the dry bed?','In Homestead choose Walk the rows. Read a line or reveal its meaning. Follow the right row and column through the field.'],
 ['walking','Tend the garden','After Mum gives you the errand, open Homestead and choose Walk. Tap twice on a plot to use it.'],
 ['joinery','Build a single piece','Under Home choose Edit layout and Joinery. Change the profile and supports or keep a plan for later.'],
 ['cookbook','The brick oven','In the kitchen, find Wheat loaf. Bring the main ingredient, then try baking it by hand.'],
 ['pastries','A tray of pastries','Under Kitchen choose Fit a tray. You can turn a piece or lift the last one off. Leaving the kitchen saves your work.'],
 ['supper','Supper by the window','In Homestead open Kitchen and look for Carrot and tomato soup. Choose Cook by the window. Your finished dish comes home with a little reading game.'],
 ['jugs','Pour a drink','Choose Measure a drink. Pour into the other jugs until the liquid meets every mark.'],
 ['lamps','Fit a reading light','The Aids tab in Wardrobe offers devices for seven parts of your outfit. Choose how you want the lamp to work.'],
 ['loom','A pattern for your hem','In Wardrobe, open Loom. Read the three labels and fit the coloured threads. The maker will know you by your hem.'],
 ['quay','A commission across the water','In Wardrobe, choose Harbour. Carry goods from the counter to the right family. The short road is not always the easiest one.'],
 ['house','Choose a place for the tea table','Under Home, choose a room and walk inside. Invite someone for the day and keep a page from their visit.'],
 ['village-walk','Take a parcel down the street','In Homestead, choose Village. Walk to your neighbour, listen to the request and find the label that matches.'],
 ['letter-room','A house to visit','You can choose the layout and keep a different set of furniture at every address.'],
 ['cooling','The cooling room','Find the bakery in the street diary. Step inside to help the baker and earn flour.'],
 ['Town-square','An evening in town','Meet a neighbour, bring a gift or take a photograph.'],
 ['lane','The street where they live','Walk beneath a washing line or cross the canal to a neighbour’s door. Come back after work to catch them at home.'],
 ['rana','Rana’s first loaf','Visit a neighbour in Town square. Choose Sit and talk, ask a question and find another writer for your family book.'],
 ['weigh-house','Rana needs a packet','Find the brass scales at the market. Read the request, choose the right label, balance the pans and count out the change.'],
 ['shop','A shop of your own','On the Town square screen choose My shop. Set out a tray and help the customer find the right label.'],
 ['Field-guide','By the water','Pick a fishing spot. Change the bait and keep a record of your finds.'],
 ['cast-rod','Before the tide turns','In Field guide choose Shore and Fish with a rod. Move the marker upstream of the drift. Calm mode gives you time to read at each movement.'],
 ['wildlife','Three signs in the grass','Follow a real animal’s tracks. Keep a picture or help a ranger on the trail.'],
 ['crossing','A path for visitors','In Sanctuary, open Ranger station. Mark two places to leave quiet and arrange a way across the water for everyone else.'],
 ['paddock','The reed house','Under Field guide, choose Paddock. Refresh the pool and feed the ducks.'],
 ['evening-paddock','Same view as Mum','Choose Night round. Read the note to find Puddle’s favourite place. A youngster will want to sleep opposite its mother.'],
 ['stable','An errand for the keepers','At the yard, read the slip, collect what it asks for and meet the keeper. Follow tomorrow’s news for another job.'],
 ['keeper','An outing for two','In Field guide, choose League. Ask Moss to wait by the sign before carrying on.'],
 ['brush','The stone tray','In Field guide choose Museum, then Fossils. Brush a square and count across and down. Turn the four pieces of the rubbing to take it to its window.'],
 ['museum','A room of your own','In Museum choose Six windows. Select a case to start a collection, invite a class or turn the lights down for a picture.'],
 ['projection','A seat by the glass','Open Gallery. Follow the current to focus on your own records, or try the practice glass.'],
 ['basket-line','Apples before honey','Read Salma’s order in Expeditions. Send two parcels to her window and leave a note for the next caravan. Headwinds matter. Reading speed does not.'],
 ['survey','The path beyond the outpost','Enter the Field under Expeditions and look beyond the outpost. Your readings at the landmark matter again inside the vault.'],
 ['paths','Cross the islands','Open Expeditions and choose Explore on foot. Follow a path to a marker.'],
 ['port','Take an order','In Expeditions, visit Port and walk to the work yard. Find the reply someone needs and bring it back.'],
 ['quarter','A wall and a memory','Choose Quarter at a landing. Help a keeper put a picture back together or take a task to a neighbour on the back streets.'],
 ['chamber-2','The great wheel','Open Cisterns. Step on the Arabic sign matching the word and guard just as the water rises.'],
 ['glass-room','The glasshouse','Enter from Cisterns. At the spring, fit the heat sleeve and strike the patch of grass with brass corners.'],
 ['glass-bells','The message above the bells','Read what the keeper needs. Aim at a word above the bell and walk within reach to sound it. Return to the middle to bring the water back.'],
 ['fault-room','The book of repairs','In Cisterns, choose Headworks, then Last fault. A new order arrives in Arabic. Try a control to see what else it moves.'],
 ['last-fault','The four districts','Bring a carriage of water to the mill, the dyer, the school and the garden. Each roof lights when you have delivered its share.'],
 ['workshop-post','Mail on the rope','Choose Read the note on any finished repair. Read about the people who wrote to you. If a sentence is hard to follow, underline the words that tell you where to look.'],
 ['waterworks','A boat for one','After restoring the first cistern, choose another route, then Crew operations and Underways. Explore ten waterworks. A crossing can bring home two neighbours.'],
 ['relay','The beacon run','Take a lane, recover stamina and reach two towers first.'],
 ['arena','A side of your own','Visit Team arena in Beacon trials. Draft a team, hold the crossing and keep a replay.'],
 ['club-letter','The borrowed sash','Choose Team arena and The borrowed sash. Agree the rules with Saad. Each meeting leaves a pennant on the quay.'],
 ['club-run','Three against three','The weaving club opens the season. You can choose other terms for the return match.'],
 ['clubs','The Lantern Coast','Four clubs, eighteen districts. Join a team for a season of service, or opt into a contest for the districts.'],
 ['straits','A rescue call','Find the packs, carry them back to the landing and decide what to leave for the next crew.'],
 ['Careers','A shift in town','Choose a background and use the words you know to fill an order.'],
 ['softer','A softer loaf','In Careers, open Workshop and choose Arabic at work. Find out why a customer keeps returning the bread.'],
 ['shop-ribbon','Carry the answer','Walk to the worktop to write it. A second visitor may need what you have just learned.'],
 ['workshop','The first ferry','Open Workshop in Careers. Choose a speciality, learn its tools and earn something for the wall.'],
 ['first-order','A morning shift','Walk to the next station and read the labels. A second player can join in on the same device.'],
 ['long-post','Four replies to Khadija','Choose Long letters from the inbox. Begin at the falls or ask Sami about his hen.'],
 ['falls-post','Khadija’s plant','Find a word in the letter, then send a reply. Khadija will pick up the thread at the place you left it.'],
 ['Letters','A stamp for the first letter','Pass the village trial. Your reply can change a later letter.']
];
const link=(name,values)=>'<a download="'+name+'.csv" href="data:text/csv;charset=utf-8;base64,'+Buffer.from('\ufeff'+values).toString('base64')+'">'+name.replaceAll('-',' ')+'</a>';
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>GoGo Arabic · December</title>
<style>
:root{--night:#181520;--linen:#ffedcf;--sun:#f7c058;--ink:#382436;--soft:#d1bba3}
*{box-sizing:border-box}body{margin:auto;padding:0 4vw 4rem;max-width:1400px;background:var(--night);color:var(--linen);font:16px/1.5 system-ui}
nav,footer{display:flex;align-items:center;gap:20px;flex-wrap:wrap;padding-block:20px}nav{position:sticky;top:0;background:var(--night);z-index:2;border-bottom:1px solid var(--ink)}
a{color:var(--sun);text-underline-offset:4px}nav a:first-of-type{margin-left:auto}
button,a.play{background:var(--sun);color:var(--ink);border:0;border-radius:3px;padding:9px 18px;font-size:16px;text-decoration:none;font-weight:bold;cursor:pointer}
h1,h2,h3{font:normal clamp(25px,4vw,52px)/1.15 Georgia,serif;margin:.6em 0 .3em}h3{font-size:26px}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(460px,100%),1fr));gap:36px 22px}
figure{margin:0}img{cursor:zoom-in;display:block;width:100%;image-rendering:pixelated;background:var(--ink)}
p{color:var(--soft);margin:.25em 0 1em}section{scroll-margin-top:115px}
dialog{background:var(--night);border:0;max-width:98vw;max-height:98vh;padding:6px}dialog img{max-height:86vh;object-fit:contain;cursor:zoom-out}dialog::backdrop{background:var(--night)}dialog button{float:right;margin-bottom:8px}
@media(max-width:640px){nav{gap:10px}nav strong{display:none}nav a:first-of-type{margin:0}main{gap:20px}}
</style>
<nav><strong>GoGo Arabic · December</strong><a href="#places">Places</a><a href="#light">Old and new</a><a class="play" href="https://theshumba.github.io/gogo-arabic/play/?v=${release.slice(0,8)}&amp;quiet">Play quietly</a></nav>
<section id="places"><h1>The empty basket</h1><p>Choose a picture to see it at full size. These are Firefox captures from a disposable save. Later screens use simulated progress.</p>
<main>${places.map(([file,title,text])=>'<figure><img loading="lazy" tabindex="0" alt="'+title+'" src="'+img('/tmp/gogo-release-'+file)+'"><figcaption><h3>'+title+'</h3><p>'+text+'</p></figcaption></figure>').join('')}</main></section>
<footer>Download the game tables ${link('300-worlds',csv('worlds'))} ${link('1280-biomes',csv('biomes'))} ${link('9-routes',csv('routes'))} ${link('24-types',chart.map(r=>r.join(',')).join('\n'))}</footer>
<section id="light"><h2>Old and new</h2>
${compare.map(([file,title])=>'<h3>'+title+'</h3><main>'+['before','after'].map((k,i)=>'<figure><p>'+(i?'New':'Old')+'</p><img loading="lazy" tabindex="0" alt="'+title+' '+k+'" src="'+img('docs/stills-first-light/png/'+file+'-'+k)+'"></figure>').join('')+'</main>').join('')}</section>
<dialog><button>Close</button><img alt=""></dialog>
<script>const dlg=document.querySelector('dialog'),full=dlg.querySelector('img');for(const el of document.querySelectorAll('figure img')){el.onclick=()=>{full.src=el.src;full.alt=el.alt;dlg.showModal()};el.onkeydown=e=>{if(e.key==='Enter')el.click()}}dlg.onclick=()=>dlg.close()</script></html>`;
writeFileSync(dest,html);
console.log(dest);
