import{n as b,s as We,l as X,p as je,v as Me,c as qe,h as Oe,w as U,f as Se}from"./town-0X2If44a.js";const Le=[["Acacia","0123",[0,1,-2,2],"commons","pine","shade bench pergola hive","steps"],["Amber","2130",[-2,-1,3,-2],"fan","oak","lantern cabinet hive cart","terrace"],["Apricot","1302",[2,-3,1,3],"grove","clay","press trees trays pergola","terrace"],["Blue Tile","3210",[-2,2,2,-2],"pool","blue","mosaic well bath tiles","canal"],["Bread","0231",[1,-2,-1,3],"cross","brick","oven grain trays cart","steps"],["Caravan","1023",[-3,3,-3,2],"commons","wood","cart canopy water chest","court"],["Cedar","3021",[3,2,1,-1],"grove","pine","saw bench library shade","steps"],["Clay","3201",[2,2,-3,-2],"pool","clay","jugs bath kiln well","canal"],["Copper","2013",[0,-3,2,0],"fan","brick","lantern trays cabinet canopy","court"],["Date","1032",[-2,3,2,-2],"grove","oak","dates cart water trees","court"],["Dove","3012",[1,-3,-2,1],"cross","navy","post shade cart water","steps"],["Fig","1320",[2,1,-2,-3],"commons","plum","trees oven jars press","terrace"],["Garden","3120",[-2,0,2,1],"pool","leaf","glass pergola hive well","canal"],["Indigo","2301",[3,-3,0,-1],"cross","navy","loom dye bath canopy","canal"],["Jasmine","0312",[2,3,-2,-2],"grove","turquoise","pergola jugs shade glass","terrace"],["Lemon","3102",[-3,1,1,-2],"fan","pine","citrus press tea jars","steps"],["Mint","1203",[-1,-2,2,3],"pool","turquoise","tea glass bath shade","canal"],["Olive","2031",[3,2,1,-3],"cross","pine","jars trees press cart","court"],["Orange","1230",[-2,3,3,-3],"grove","brick","trays tea citrus pergola","court"],["Palm","0132",[-3,-1,2,1],"commons","leaf","bench dates saw shade","canal"],["Paper","2103",[1,-2,-1,2],"cross","plum","library post cabinet chest","steps"],["Reed","0321",[0,3,0,-3],"pool","blue","water loom well bath","canal"],["Rose","2310",[2,-1,-3,3],"fan","rose","hive glass jars shade","terrace"],["Salt","3210",[3,-3,-2,2],"commons","navy","salt cart trays well","court"],["Silk","0213",[-1,2,-1,3],"fan","plum","canopy loom dye mosaic","steps"]],Y=Le.map(([t,e,a,o,s,d,g])=>({name:t,order:e,offsets:a,paving:o,tone:s,marks:d.split(" "),grade:g})),ne=(t,e=0)=>{const{order:a,offsets:o}=Y[e],s=a.indexOf(String(t));return[18+41*(s%2)+o[s],13+20*Math.floor(s/2)+ +(o[s]<0)]};function ze(t,e){const a=t%5,{grade:o}=e,s={steps:[0,-1,0,-1,0],court:[1,0,-1,0,1],canal:[-1,0,1,0,-1],terrace:[1,1,0,-1,-1]}[o],d=t%10>=5;return[1+7*a+(d?41:0),(t<10?7:27)+s[d?4-a:a]]}function Fe(t,e,a){return a.grade!=="canal"||t<39||t>40?null:[4,5,12,13,14,23,24,29,30,34,35,36,41].includes(e)?"bridge":e>=16&&e<=21?"square":"channel"}const Ne=[[[-5,1],[-2,3],[2,2],[5,4],[8,1]],[[-7,3],[-4,1],[-2,4],[3,1],[6,3]],[[-8,2],[-3,2],[2,4],[4,2],[7,1]],[[-5,3],[-2,1],[2,2],[5,1],[8,3]]],L=80,re=44,A=(t,e)=>t+L*e,he=t=>[t%L,Math.floor(t/L)],H={left:-1,right:1,up:-L,down:L},at=t=>Object.keys(H).find(e=>H[e]===t),Z=(t,e=t.id)=>je(e,t.day,t.period),ie=t=>b.slice(t*20,t*20+20),le=[{name:"Breakfast cart",stock:[1,0],hours:[0,1]},{name:"The cool jug",stock:[7,3],hours:[1,2]},{name:"Cloth and paper",stock:[5,6],hours:[0,2]},{name:"The garden basket",stock:[4,2],hours:[0,1]}],de=(t,e)=>Z(t,e)===0,Ce=(t,e)=>le[e].hours.includes(t.period),x=new Map;function R(t,e=b[t.id].lane){const a=t.designs[e]??{},o=[0,1,2].includes(a.style)?a.style:e%3,s=[0,1,2].includes(a.trim)?a.trim:e%3,d=[e,t.day%4,t.period,o,s].join("/");if(x.has(d))return x.get(d);const g=new Set,p=[];for(let c=1;c<re-1;c++)for(let w=1;w<L-1;w++)g.add(A(w,c));function n(c,w,f,y,v=1,W=1,q=0,O=0){const r=A(f+O,y),h={key:c+w,type:c,id:w,x:f,y,w:v,h:W,variant:q,pos:r};p.push(h);for(let l=1-W;l<=0;l++)for(let m=0;m<v;m++)g.delete(A(f+m,y+l));return h}const T=ie(e),i=Y[e];for(let c=1;c<re-1;c++)for(const w of[39,40])Fe(w,c,i)==="channel"&&g.delete(A(w,c));const u=T.map((c,w)=>{const[f,y]=ze(w,i),v=(w+o+(w>=10?e%2:0)+Math.floor(w/5))%3,W=v===1?2:1;return n("house",c.id,f,y,v===0?5:v===1?7:6,v===1?7:v===2?8:5,v,W)}),S=[];for(const c of[0,1,2,3]){const[w,f]=ne(c,e),y=i.order.indexOf(String(c)),v=i.marks[y],W=Ne[(e+y+c)%4],q=n("shop",c,w-1,f,3,3,c,1),r=T.filter(P=>Z(t,P.id)===c).map((P,oe)=>n("person",P.id,w+W[oe][0],f+W[oe][1],1,1,c)),h=(y+e+Math.floor(e/6))%6,l=[[4,-6,[-11],[-7,2],9,[-11,10]],[-7,4,[8],[-3,7],-11,[9,-11]],[3,-5,[-10,9],[-6,7],-11,[9,-13]],[-9,5,[10],[-5,3],-11,[9,-13]],[5,-6,[-11,10],[-7,4],-11,[9,-13]],[-6,3,[-11],[-7,6],9,[-11,8]]][h],[m,I,D,ee,Ae,te]=l;S.push({name:We[c],people:r,counter:q,mark:v,lamps:ee,plan:h});for(const P of D)n("palm",p.length,w+P,f,3,4);n("mark",c,w+m,f,4,3,v),n("shelf",c,w+I,f,3,1,c);for(const P of ee)n("lamp",p.length,w+P,f-1,1,2);n("planter",p.length,w+te[0],f+3,3,1,s),n("bench",p.length,w+Ae,f+3,3,1),(h===0||h===1||h===5)&&n("planter",p.length,w+te[1],f,3,1,s);const G=y%2?42:1,ae=G+32;w-G>17?(n("mark",p.length,G,f+2,4,3,i.marks[(y+1)%4]),n("planter",p.length,G+1,f-2,3,1,s)):(n("mark",p.length,ae-2,f+2,4,3,i.marks[(y+3)%4]),n("planter",p.length,ae-2,f-2,3,1,s))}const k=n("project",e,37,19,5,3,e%5,2);for(const c of[6,15,25,36])for(const w of[36,41])n("lamp",p.length,w,c,1,2);for(const c of[36,41])for(const w of[3,21,32,41])n("planter",p.length,c,w,1,1,s);for(const c of[2,12,22,32,45,55,65,75])i.paving==="grove"||c%2===0?n("palm",p.length,c,41,3,3):n("mark",p.length,c,41,4,3,i.marks[(c-45)/10]),n("planter",p.length,c,42,3,1,s);p.sort((c,w)=>c.y-w.y||c.x-w.x);const M=Object.fromEntries(p.map(c=>[c.key,c])),C=new Set([k.pos+L]),B=Object.values(H);for(const c of C)for(const w of B)g.has(c+w)&&C.add(c+w);const z={key:d,lane:e,district:i,name:X[e],trim:s,open:C,objects:p,byKey:M,project:k,groups:S,houses:u};return x.size>16&&x.clear(),x.set(d,z),z}function ot(t,e=t.id){const[a,o]=ne(Z(t,e),b[e].lane);return A(a,o+3)}const rt=t=>["person","house","shop","project","lamp","palm","bench","mark","shelf","planter"].includes(t?.type);function ce(t){if(t.type==="person")return Object.values(H).map(a=>t.pos+a);if(["house","shop","project"].includes(t.type))return[t.pos+L];const e=[];for(let a=0;a<t.w;a++)e.push(A(t.x+a,t.y+1));for(let a=0;a<t.h;a++)e.push(A(t.x-1,t.y-a),A(t.x+t.w,t.y-a));return e}const _=(t,e)=>!!t&&ce(t).includes(e);function se(t,e,a){if(!t.open.has(e))return null;const o=typeof a=="number"?[a]:a?ce(a):[];if(!o.some(g=>t.open.has(g)))return null;const s=[e],d=new Map([[e,null]]);for(const g of s){if(o.includes(g)){const p=[];for(let n=g;n!==e;n=d.get(n))p.unshift(n);return p}for(const p of Object.values(H)){const n=g+p;t.open.has(n)&&!d.has(n)&&(d.set(n,g),s.push(n))}}return null}function Be(t,e,a){const o=b[e];if(!o||b[t.id].lane!==o.lane)return!1;const s=R(t);return s.open.has(a)&&_(s.byKey["person"+e],a)}const fe={shade:["zill","The bench stays in shade while the queue moves."],pergola:["zahra","The gardener trained flowers along the crossbeam."],canopy:["qumash","The striped cloth screens the shop from afternoon sun."],trees:["shajara","These fruit trees share a narrow bed."],citrus:["shajara","The citrus trees have fruit at picking height."],dates:["tamr","The first dates are in a basket under the palms."],jars:["jarra","This glazed jar has a band around its middle."],jugs:["jarra","The potter set the small jars in front."],tea:["shay","Tea is ready for the late shift."],trays:["siniyya","The trays sit in a row so everyone can reach."],well:["bir","The central rope lowers the bucket into the well."],water:["maa","Water flows into a shallow trough."],bath:["hawd","The potters use this basin before they head home."],mosaic:["rasm","This drawing turned into a mosaic."],tiles:["jidar","The blue wall has a chequered border."],loom:["nawl","The loom has a strip of unfinished cloth."],bench:["maqad","A long seat leaves room for friends."],saw:["lawh","The carpenter kept a short plank for the bench."],grain:["qamh","A sample of wheat waits for the miller."],salt:["milh","The salt is ready to pack."],oven:["furn","The oven has a tray at its side."],kiln:["tin","Clay becomes pottery in this kiln."],cart:["araba","A cart is ready for the market run."],press:["mikbas","The fruit growers share this press."],hive:["asal","This is where the bees make honey. Watch from here."],dye:["sibgh","The weaver compares two samples of dye."],library:["kitab","Pick a book from either shelf."],post:["palaceChanceryMail","The mail is sorted by destination."],cabinet:["sunduq","Each little box holds a repair job."],glass:["nabta","A glass panel protects the youngest plant."],lantern:["fanus","Each lantern hangs at a slightly different height."],chest:["sunduq","The big box keeps travelling bundles dry."],lamp:["misbah","The lamp marks one end of the row of flags."],palm:["nakhla","This palm tree shades the market."],flowers:["zahra","The border is in bloom."],pots:["jarra","These jars are waiting for the fair."],baskets:["tamr","The neighbours share dates at the gate."],breakfast:["khubz","Bread for the morning rush."],parcel:["salla","The first basket of dates has arrived."],stallbooks:["kitab","Each book has its own ribbon."],raised:["zahra","A flower for the plant exchange."],house:["bab","The number marks a household door."],project:["khutta","The local plan changes as the neighbours contribute."],counter:["araba","Bread and dates are at the breakfast cart."],jug:["maa","Water is on the second shelf."],cloth:["qumash","Ask for a length of cloth here."],garden:["asal","The apiary sends honey to this stall."]},Pe=[...new Set(Object.values(fe).map(t=>t[0]))];function pe(t){const e=t.type==="mark"?t.variant:t.type==="planter"?["flowers","pots","baskets"][t.variant]:t.type==="shelf"?["breakfast","parcel","stallbooks","raised"][t.variant]:t.type==="shop"?["counter","jug","cloth","garden"][t.id]:t.type,a=fe[e];return a?{word:a[0],line:a[1]}:null}const st=t=>Pe.filter(e=>Number.isInteger(t.civic?.words?.[e]?.day));function nt(t,e,a){const o=pe(e);if(!o||t.civic?.words?.[o.word])return t;const s={...t.civic?.words,[o.word]:{day:t.day,lane:a}};return{...t,civic:{...t.civic,words:s}}}const K=[["Shade at the well","The queue for water stands in the sun. Where should we begin?","Bench under the acacia","maqad","I have room for a seat beside the well.","Neighbours rest beneath the spreading branches.","Striped shade cloth","qumash","We can sew three panels into one canopy.","The bright awning reaches the end of the queue."],["Evening crossing","After dark the little crossing disappears. What would help?","Lantern post","fanus","There is a post at the turn that could hold it.","A row of amber lamps marks the turn.","A map at the corner","kharita","My family knows the short way from the old gate.","The crossing map has two routes home."],["Fruit for the journey","Our softest fruit bruises on the trip to market. What should we try?","A shallow basket","salla","The top layer can sit in a separate basket.","Two shallow baskets ride side by side.","Cotton lining","qutn","We have clean offcuts for the empty spaces.","A soft lining protects the ripe fruit."],["The blue wall","The long courtyard wall is bare. What belongs on it?","A tile drawing","rasm","I kept a sketch of the old fountain.","A blue fountain runs across the tiles.","A painted border","sibgh","There is enough colour left for one long line.","A bright border frames the courtyard."],["Neighbourhood oven","Our oven could feed more people at breakfast. Which job comes first?","A shared tray","siniyya","Pass it through the side window when the loaves are ready.","Hot rolls travel on a shared tray.","The flour shelf","tahin","We can keep the flour close to the mixing table.","The morning crew finds a full shelf."],["Travellers’ stop","Visitors put their bundles down in the road. How can we help?","A luggage cart","araba","There is room for wheels beside the inn.","The cart carries heavy bags through the gate.","A storage box","sunduq","We can label one box for each party.","Numbered boxes keep the path clear."],["Reading porch","The school wants a place to read after class. What would you bring?","A plank for the shelf","lawh","I saved a straight board for the reading porch.","A low shelf holds the first books.","A cushion for the reader","wisada","We can make a long seat from spare cushions.","The story circle meets on cushions."],["A public washstand","The potters carry water all the way home. What can we share?","A basin","hawd","We can set the basin at a useful height.","Clean water collects in the tiled basin.","A spare towel","minshafa","I can arrange a fresh towel for each shift.","A dry rail holds folded towels."],["The repair counter","People wait for repairs without knowing who came first. What might work?","A register","sijill","I can keep the jobs in the order they arrive.","A ledger records each item on arrival.","A label for each tool","adah","I can draw a tag for each tool we take in.","Marked baskets keep the repairs in order."],["Harvest table","The pickers finish at different times. How shall we share lunch?","Plates for the late shift","tabaq","We will set a plate aside before we start.","A covered place waits for every picker.","A pot of lentils","adas","A second pot can stay warm for the last crew.","Everyone returns to a warm meal."],["A quiet lookout","Our bird watchers need a place to write. What do they need most?","Field notebook","daftar","We will keep it on a string under the roof.","Visitors add their sightings to one notebook.","Reed mat","hasir","A soft mat will keep footsteps quiet.","The lookout has a quiet place to sit."],["A fruit stall","A second fig harvest needs a place at the market. Where should we start?","A set of scales","mizan","I can check each basket at the stall.","The stall displays the weight of each basket.","A cloth bag","haqiba","We could collect the empty bags each afternoon.","The stall lends out bags and takes them back."],["The growing beds","Our first shared bed has space for another row. What shall we do?","Sow a seed","badhra","I can ask each household for one seed.","A long line of seedlings reaches the gate.","Refresh the soil","turab","We have a cart ready for fresh soil.","The new bed is ready for planting."],["A teaching loom","Our new class has a loom and little else. Which sample would you send?","A strip of wool","suf","The thick strand shows each crossing clearly.","Wool samples hang beside the lesson board.","A sample of dye","sibgh","We can show how one thread changes colour.","A shaded chart hangs above the loom."],["Scented gateway","A bare frame stands at the end of our lane. What belongs there?","A flower","zahra","A potted climber will reach the rail.","A jasmine vine curls over the gate.","A curtain","sitar","I have a light fabric for the afternoon sun.","The breeze lifts a flowered curtain."],["The drink stand","There is fruit to spare at the stand. What can we offer visitors?","A water jug","jarra","I can fill it from the cool store.","A fresh jug waits beside the fruit.","A honey pot","asal","We will serve the honey on the side.","Visitors can sweeten their own cups."],["Tea in the yard","The mint growers invited everyone for a break. What are we missing?","A tray of tea","shay","We have enough mint for two fresh pots.","Tea reaches the shaded corner of the yard.","A spoon for each cup","milaqa","I found a spare set in the family cupboard.","The tray holds a spoon for every visitor."],["New press day","The olive growers want to show how the press works. Which exhibit comes first?","The first oil","zayt","We will set out a small bottle from each pressing.","Visitors compare the colour of the oil.","A working handle","miqbad","I kept the handle from our old press.","A demonstration model stands near the gate."],["Orchard orders","Orders get mixed up at the orange market. Which sign should go up?","A parcel sign","tard","I can mark a shelf for collections.","Wrapped parcels wait on the collection shelf.","A sign for the cart","araba","I can mark the loading entrance by the gate.","The cart has a clear bay at the entrance."],["Rest in the grove","The long walk to the grove needs a rest stop. What could we offer?","A cup of water","maa","We will keep a fresh supply by the path.","A cool water stand opens at the bend.","A seat in the shade","maqad","We can build it around the tallest palm.","A curved seat surrounds the palm."],["Town archive","The stationers have offered us a corner. Which record shall we keep?","A household book","kitab","Each family could add a page of its own.","The family book fills a whole shelf.","A street map","kharita","I have a drawing of the paths before the bridge.","The old map hangs beside a new one."],["Ferry landing","A queue forms at the first ferry. What would make the wait easier?","A covered shelter","malja","A reed roof can go up before the next crossing.","The shelter keeps the waiting bench dry.","A timetable","jadwal","The boat crews agreed to post the next sailing.","A timetable hangs above the landing."],["Flower exchange","People bring cuttings to share. How should we display them?","A basket for cuttings","salla","The gardeners can sort the cuttings by colour.","Woven baskets display each colour.","A picture of each flower","rasm","I can sketch the plants when they are in bloom.","Picture cards show the flowers in full bloom."],["The store gate","The porters need a place to count the bags. What should go beside the gate?","A loading platform","khashab","There is wood for a raised platform by the wall.","The platform keeps each load clear of the floor.","A marked sack","kis","We can show the usual size beside the register.","A sample sack helps newcomers judge the load."],["The mending table","The weaving hall has offered a corner for small repairs. What shall we put there?","A patch","ruqaa","The offcuts can be sorted into a sample book.","A book of patches opens on the table.","A sewing needle","ibra","I can make a covered case for the sewing things.","A needle case and thread are ready for the next repair."]].map(([t,e,...a])=>({title:t,problem:e,choices:[0,1].map(o=>({name:a[o*4],word:a[o*4+1],answer:a[o*4+2],ending:a[o*4+3]}))})),Ee={Baker:`
My first loaf had my little brother’s thumbprint in it.|He came in at dawn to press the mark himself.
We lost the recipe for Auntie’s soft rolls when we moved.|It was on the back of the rent receipt.
My father used a yellow tile to mark the hot shelf.|I found a matching tile for my apprentice.
I used to save the crusts for the walk to school.|I packed a bag of them for the school hike.
The apricot filling escaped through every seam.|My niece pinched the tops into little purses. That worked.
I learnt to count by setting out tins of twelve.|Now there are numbers baked into the counting buns.
Our old oven door left a blue streak on my sleeve.|The new handle stays cool and clean.
A neighbour once paid for a whole street’s breakfast here.|We laid out breakfast together this time.
I could shape a ring with one hand before I could write.|My left hand finally caught up with my right.
This was a flour store before we put in the oven.|We kept the old name above the new counter.
I grew up eating flatbread under a rolled canvas roof.|A strip of that canvas now shades the queue.
A driver once brought me a loaf all the way from the coast.|I sent our sesame rounds back on the next cart.
For years we sliced bread on a board too small for it.|The new board holds the whole loaf.
My little kitchen had nowhere to cool a tray.|The windowsill rack takes three trays at a time.
My first clay pan split right across the middle.|The two halves now hold the price cards.
The village used to share one round baking stone.|We brought it out for the neighbours’ lunch.
I learnt the sound of a ready loaf from my uncle.|Our apprentice spotted today’s first batch by ear.
My copper scales belonged to a tea seller.|She came to see them weigh their first bag of rye.
We baked dates straight into dough when sugar ran short.|The date twists sold out before the sweet rolls.
I always gave the first slice to the date picker.|Today the whole picking crew sat down to eat.
The little dove on our sign used to point away from the shop.|People find us on the first try now.
I used to wait up for the last coach with warm bread.|We set a late collection basket by the coach stop.
A fig tree once shaded the whole bakehouse yard.|I planted a cutting beside the cooling shelves.
I remember my first burnt batch more than my first sale.|My apprentice made a perfect batch in those same pans.
We used to press herbs into the dough to tell orders apart.|The new labels show a sprig beside each name.
My aunt never wrote down how much water she used.|We measured it together and wrote it inside the cupboard.
I wore a blue apron to every bread fair as a child.|It fits the smallest helper on our stall.
Two of us once carried a loaf longer than this counter.|We made a long loaf again for the street supper.
My old kitchen opened straight onto a jasmine hedge.|A pot of jasmine is blooming by the new door.
I used to read a page of my book while the dough rested.|The queue has its own little bookshelf now.
My lemon cakes sank in the middle at my first fair.|I fill the dip with a curl of peel now.
We had one tin for both savoury pies and sweet buns.|The pie shop next door gave me a second tin.
I missed the mint tea breaks at my first bakery.|We stop for a cup after the morning rush.
Our miller used to scratch the delivery date into wax.|He brought a stack of reusable wooden tags.
Grandmother kept the olive loaf wrapped in two towels.|I made a lined bag that holds the warmth just as well.
I tried opening before sunrise and nobody came.|The early shift now collects breakfast on its way home.
We peeled oranges at this table through a whole winter.|We saved enough peel for the winter rolls.
The tiniest bun in each batch always went to my sister.|She made me one today, barely bigger than a date.
I started on a borrowed bench beside the palm market.|We gave the bench back with a new top.
My father carried the day’s bread in a palm basket.|I found a weaver who still knows that pattern.
Our first bread wrappers were the wrong size for everything.|I folded one sheet into a template for the printer.
My order book still smells of toasted flour.|I copied the old orders onto a board for the new staff.
I took bread to the reed harvest in a flat basket.|The boat crew made a cover to keep the spray off.
A narrow loaf once fell between the slats of the cooling rack.|I put a fine woven mat beneath the small rolls.
My rose-shaped rolls used to come apart in the oven.|Five small folds hold the petals together.
I used to carry a stool for shorter customers.|There is a low counter at the end now.
Once I mixed up two identical sacks in the storeroom.|Each shelf has a different coloured cord now.
I kept my first week’s takings in an empty salt tin.|The tin holds the tokens for our bread collection.
My first bag split on the steps to the weaving hall.|The weavers gave me a bag with a second layer.
I used to finish every loaf with the same straight line.|Someone asked for a leaf today. I managed three.
`,Gardener:`
I planted my first acacia with a spoon from our kitchen.|The spoon hangs in the shed beside a grown tree.
My patch began in a broken washing bowl.|A neighbour gave me room for a whole row of bowls.
The sun used to bleach the names off my seed trays.|We stamped the names into strips of copper.
I saved the yellow flowers from the empty lot.|They have opened along the path to the market.
My apricot sapling used to lean against the wall.|It stands on its own this spring.
I collected the stones from every apricot we ate last summer.|We turned them into counters for the planting calendar.
I laid down a blue tile wherever the garden path flooded.|The tiles now mark the edge of a little rain bed.
I used to lose my place counting the rows of onions.|A strip of bright cloth marks the row I finished.
Our kitchen garden grew from seeds the baker gave me.|The first bunch of herbs went back to the bakery.
I raised a tomato plant in the window above the ovens.|It has a proper bed in the yard now.
When we travelled, I kept a little garden in a box.|The box is on the sill at the travellers’ rest.
I remember arriving here with just a packet of beans.|We have enough beans to fill a shelf.
I once used the old cedar gate as a trellis.|The gate is back on its hinges, with vines above it.
I learnt the garden by touch after dusk.|We made a scented border beside the evening path.
Every clay pot I owned used to dry out at noon.|The pots share a shaded shelf now.
I made plant labels from a cracked saucer.|The potter left me a tray of smooth labels.
A copper watering can was the first thing I bought here.|The repaired handle fits both hands.
I lost a whole bed to feet cutting across the corner.|The shortcut is a proper path now.
I counted the footsteps between our date palms as a child.|We used that distance to set out the new row.
My mother planted a palm for each new house.|I drew a map matching each tree to its door.
I used to watch the doves from the old bench.|We put the bench back under the eaves.
We grew more parsley than anyone knew what to do with.|The community kitchen collects a bunch each morning.
A fig root lifted the paving stone by my gate.|The path bends round it now.
Our fig tree gave us just one fruit in its first year.|This year we carried a bowl to every house.
I was the only person watering the public beds last summer.|The watering rota has seven names on it.
The first seed I ever planted came up in the wrong pot.|I keep a separate tray for surprises now.
The dyers once let me plant behind their workshop.|They have a strip of flowering plants along the whole wall.
My blue flowers were invisible after sunset.|Pale stones make the bed easy to find at night.
A jasmine cutting came to me wrapped in an old letter.|I sent a cutting back with my reply.
I missed the scent of the courtyard where I grew up.|The new jasmine arch smells just like it after rain.
I used to reach the highest lemons with a borrowed pole.|We planted a low row beside the tall trees.
I found an old marble under the roots of a lemon tree.|The neighbour who lost it came to show me his collection.
The mint escaped into my neighbour’s onion bed.|We gave it a great tub of its own.
I labelled three kinds of mint and still mixed them up.|The tea seller helped me sort them by scent.
I gathered fallen olives with my grandfather after school.|His little basket sits beside the harvest register.
The olive grove had nowhere to sit in the rain.|We finished a dry seat under the store roof.
I started a windbreak with six orange trees.|There is a calm little yard behind them now.
The old gardener gave me a single pair of gloves.|I put spare pairs in a box for volunteers.
I learnt to tell the time by the shadow of a palm.|We set small stones where the shadow falls at noon.
I used to carry pruned leaves right across town.|The basket makers collect them at our gate now.
My seed packets used to fall apart in my apron.|The binder made a folder with six pockets.
Someone left me a map of the garden from forty years ago.|We found the old path exactly where it was marked.
Our reed bed used to hide the edge of the path.|A low rail shows where the paving ends.
I grew herbs in the gaps between the paving stones.|We lifted them into a long planter.
I planted my first rose beside the wrong doorway.|The family invited me back to see it bloom.
For years I could only fit two rose pots on this step.|A stepped shelf holds six.
Salt from the coast used to mark my greenhouse panes.|Our school group washed every pane before lunch.
I carried clean soil from the back lane by the bucket.|The neighbours lent a cart for the last load.
The silk merchants gave me scraps to tie up young plants.|Bright knots mark all the new growth.
I promised my teacher a seat among the flowers.|She sat there today and read the whole afternoon.
`,Beekeeper:`
My first hive stood in the shade of a crooked acacia.|We named the first jar from that corner Crooked Tree.
I kept a daily list of whatever was flowering on the lane.|The gardeners pinned my list beside the seed shelves.
I used to compare the colours of honey against the window.|The shop has a row of little sample jars now.
My daughter drew the label on my first amber jar.|She came back with a whole sheet of new labels.
The apricot growers once let me borrow their orchard map.|I marked every flowering corner and brought it back.
I learnt to recognise the end of winter by the first blossom.|The calendar now starts with my sketch of a bud.
My oldest honey pot has a blue tile for a lid.|The potter made a lid that fits right into the rim.
I carried empty jars across the square one at a time.|A padded tray takes the whole set.
The baker bought the first honey I ever sold.|I tried the loaf made with this season’s batch.
I promised to bring breakfast to the early flour delivery.|Warm bread and two jars were waiting when the cart arrived.
I followed my first caravan as far as the hills.|The driver brought back a drawing of the flowering slopes.
The old travelling chest was too deep for my little pots.|A removable shelf keeps the small jars level.
I grew up beside a shed that smelt of cedar and wax.|We saved part of its door for the new shed.
I used to give my surplus wax to one bookbinder.|Three workshops now share a collection box.
My clay jars all looked alike on the high shelf.|Each batch has its own carved lid.
A small chip in a pot taught me how easily a label can hide it.|The potter checks every rim with me now.
My old copper scoop never quite fitted the narrow jars.|I swapped it for a long spoon with a shallow bowl.
I polished the scales so often I wore away the marks.|The metalworker cut fresh lines at each weight.
The date sellers used to save me a place on their bench.|There is room on my new bench for both of them.
I took a honey jar to every family harvest supper.|This time the children carried the jars in a parade.
I used to sketch the birds above the orchard while I waited.|We hung the sketches along the garden fence.
A dove feather once turned up inside my empty notebook.|I copied its shape onto the cover in gold.
I sold my first jar under a fig tree during a downpour.|There is a dry stall on that spot now.
The fig grower always asked which flowers opened first.|We put our two notebooks side by side.
I counted seven kinds of flower in the shared garden.|A visitor found an eighth by the gate.
Our nearest flower bed used to dry up in midsummer.|The garden crew took on the afternoon watering.
Somebody lent me a blue veil on my first day at the orchard.|I finally returned it with the little tear mended.
I once spilt a whole pot of blue ink on my sales book.|The new cover is blue on purpose.
Our courtyard had exactly one jasmine blossom last spring.|This morning the whole porch was white.
I used to recognise returning neighbours by the jars they carried.|Three generations turned up with the same tall jar.
I labelled the lemon grove harvest in my smallest handwriting.|A larger label makes it readable across the counter.
My little brother wanted to know where the lemon road ended.|We walked it together all the way to the well.
I carried a bunch of mint to market with every tray.|The tea stall grows its own mint beside my counter now.
I once sold out of small pots before the first kettle boiled.|We set aside a tray just for the early tea crowd.
A wooden olive spoon was my prize possession as a child.|I found its maker and ordered a second one.
The old olive press had a tiny shelf for our jars.|We saved the shelf when the new press arrived.
I remember orange blossom falling onto my order book.|The pressed petals are still there under the new cover.
I drew an orange on each jar destined for the fruit stalls.|The traders returned my crates painted with orange stripes.
The palm market roof once leaked onto my empty boxes.|A woven screen keeps them dry now.
I inherited a basket lined with soft palm fibre.|We lined the return baskets the same way.
All my early honey labels curled at the corners.|The printer made a band that wraps the whole pot.
I was afraid my handwriting was too untidy for a shop sign.|The sign painter kept every little loop.
The reed merchant showed me how to pack jars without rattling.|Today a cart came back with every jar intact.
Our store cupboard used to hum whenever the wind rose.|A reed strip stopped the loose door from buzzing.
I always drew a rose beside my favourite harvest in the ledger.|A customer recognised the drawing from her garden.
I brought a jar to the rose stall and forgot my change.|They kept the coins in a little envelope for me.
The salt sellers and I used to share a bare wooden table.|We split the shelves and kept one long counter.
A sea breeze once carried my receipt book across the square.|The new stand has a clip on each corner.
My mother tied silk loops round the gift jars.|The weavers found a box of matching thread.
I took a honeycomb drawing to my first weaving lesson.|The pattern made it onto a scarf at the fair.
`,Dyer:`
I cut my first stencil from an acacia leaf.|The print is now the border on our stall.
My workshop began on a step barely wide enough for a bowl.|The neighbours cleared a little courtyard for the vats.
The first yellow I mixed looked brown in the shade.|I hung a sample outside for everyone to compare.
I once had three different shades all called amber.|The cards now say morning, noon and sunset.
My apron took on the colour of an apricot by accident.|A customer asked for exactly that shade today.
I used to borrow the fruit sellers’ line to dry cloth.|The new drying rail leaves their line free.
I spent a month trying to match a single blue tile.|The owner held my cloth against it and nodded.
I used to mistake the front of a tile print for the back.|I added one small square in the corner.
A baker brought me an apron stained beyond recognition.|I turned the whole apron the colour of cinnamon.
My cloth samples once looked exactly like the wrapped loaves.|The bakery and I agreed on different paper bands.
I learnt to dye on the move from a travelling family.|They stopped here to see my first permanent workshop.
My favourite shawl faded on the long road into town.|The faded stripe became the start of a new pattern.
I found a cedar chest full of unfinished cuffs.|We paired the cuffs by colour and finished twelve shirts.
The carpenter taught me to see colour in a strip of wood.|Our new shade chart runs from pine to walnut.
I used to keep my brushes in chipped clay cups.|The potter gave each colour its own tall stand.
A potter once asked for a cloth the colour of wet earth.|She used it to line the first display of autumn bowls.
I spent my first earnings on a copper measuring cup.|Its outline is stamped on every recipe card.
The rain made a pattern on my old shop shutter.|I printed those narrow streaks on a table runner.
A date basket left fine lines across a damp cloth.|The new striped cloth sold out at the harvest.
I saved a ribbon from my first trip to the date market.|My niece matched it with thread from her own stall.
The pigeons always perched above the longest drying line.|I moved the line under a clean awning.
An old neighbour wanted a grey like a dove’s wing.|We found it between the grey and lilac samples.
I kept the cloth from my first fig harvest lunch.|It is a new lining for the family picnic basket.
I tried to draw a fig leaf without looking at one.|The gardener lent me a branch for the next print.
I wore green for years because that was the shade I knew.|Today I put a bright red border on my work coat.
The school garden needed flags for the seedlings.|We finished a different flag for every row.
I remember the day both my sleeves turned blue.|The students now have aprons with long cuffs.
I wrote my indigo notes on the nearest scrap of paper.|The binder stitched the scraps into a proper notebook.
A white flower fell onto my darkest cloth.|I left a pale blossom in the corner of that design.
I offered to mend the curtain above the jasmine gate.|It moves freely again without catching on the latch.
I carried a lemon in my pocket as a colour sample.|We made a painted card that lasts longer.
My sister asked me for the warmest yellow I could find.|Her new shutters have curtains the colour of late sun.
I used to label every green after a different herb.|The cook recognised all but one of the names.
My first mint cloth was too pale for the market stall.|A dark border made the colour stand out.
I worked beside the olive press for half my life.|The press crew hung my cloth above the new counter.
I kept the ends of every green thread in a jar.|The weaver used them all in a patchwork panel.
I tried to copy the stripes inside an orange peel.|The fruit shop ordered a length for its shelves.
The cart driver brought back a strip of brilliant orange cloth.|We matched it just in time for the fair.
Most of my old prints were straight lines.|My first curved palm print is drying on the roof.
The palm weavers asked me to colour a single edge.|The whole row of baskets now has a red rim.
My earliest colour chart was painted on wrapping paper.|We mounted the surviving pieces in a frame.
A paper maker gave me the first sheet from her new press.|I returned it with a print of the workshop.
I learnt the reed pattern from the mat beside our door.|The pattern now runs along both sleeves.
I used to carry damp cloth in a solid crate.|The basket maker left gaps for the air.
My grandmother had seven names for pink.|I put all seven beside the rose samples.
The first rose print was so big it covered an entire sleeve.|I used a smaller flower on the matching cuffs.
I once mixed up two white bundles at the salt market.|The coloured cords make them easy to tell apart.
The salt store had the plainest curtain in town.|We added a blue band to mark the sea road.
The first silk I handled was a scrap smaller than my palm.|I framed it beside the widest panel we have made.
I spent years folding cloth at the end of someone else’s table.|My own table has space for a new apprentice.
`,Courier:`
The acacia roots used to catch the wheels of my cart.|We painted a clear route around the tree.
I brought the very first letter to the new courtyard.|The same family handed me their first reply.
A parcel once arrived addressed to the yellow door. There were six.|The doors have numbers now, even the tiny side one.
My father left me his old brass stamp.|The first mark I made with it was on a letter home.
I carried a crate of ripe apricots over the hill on foot.|The growers now meet the cart halfway.
An apricot seller wrote the directions on a fruit wrapper.|We drew the same little map on the back of our receipt.
I always turned left at the blue wall until someone painted it white.|A little tile marks the turning again.
My first round took three crossings of the same bridge.|The new route fits on one side of the river at a time.
I was late bringing flour on my first morning here.|I take the order the evening before now.
A baker once sent me out with a loaf for every messenger.|We shared breakfast beside the sorting tables.
I grew up counting the wheels at the caravan gate.|Today I managed the arrivals list myself.
Our travellers had no way of knowing a letter was waiting.|There is a message shelf at every inn.
I learnt the cedar path by following my older sister.|She followed me today to learn the shorter route.
I carried a long plank all the way to the wrong house.|The timber yard puts the house number on both ends now.
I was once trusted with a jug taller than my bag.|Its owner sent a drawing of it in the new kitchen.
I lined my first parcel basket with an old coat.|The potters made me a fitted liner from wool.
A single missing coin delayed my first delivery note.|I keep receipts in a separate pocket now.
I memorised every street except the one behind the metal shop.|I walked it twice with the apprentice this morning.
The busiest day I ever had was the date harvest.|We divided the route between three carts this time.
A grower gave me a small cloth bag for my lunch.|I filled it with dates for the next messenger.
My first message was a note about a missing dove.|The family wrote again to say it had come home.
I used to wait for answers on a cold step.|Someone left a folding chair by the gate.
A fig leaf was pressed inside a book I carried years ago.|The owner showed me the tree it came from.
I delivered the same empty basket back and forth for months.|We made a second basket and halved the trips.
A gardener needed a packet from the far side of town before noon.|We put seed deliveries first on the morning round.
I found a lost address book beside the fountain.|The owner recognised a drawing of her old garden.
A leaking ink bottle once turned my letters blue.|My new bag has a pocket just for bottles.
I followed a blue ribbon to a workshop with no name.|The ribbon is part of the shop sign now.
All the doors in the jasmine court smell the same.|I learnt to spot the different door knockers instead.
A note once asked me to collect a cutting for a neighbour.|She invited me back to see it climbing the wall.
I carried lemons and books in the same sack exactly once.|The fruit has its own basket on the cart.
Our old street map stopped at the lemonade stall.|I measured the lane beyond and drew it in.
I used to stop for tea at the busiest time of day.|The tea seller keeps a cup for my quiet hour.
I missed a turn after someone moved the mint stall.|We put a sign on the permanent corner post.
I had never seen so many bottles as on oil pressing day.|The press crew filled the padded crates before I arrived.
My first route ended beside an old olive stump.|A new stone marker stands beside the young tree.
I learnt to stack round fruit from the orange merchants.|The cart took the steep turn without losing a single orange.
A family sent an empty envelope back by mistake.|They slipped the letter in as I reached the gate.
I could only read half the labels under the palm awning.|The new skylight makes the small writing clear.
We used to hang a basket outside each shop for collections.|Every basket has a folding cover for rain now.
I once found three drafts of the same letter in my bag.|The writer gave me just the final copy in a sealed envelope.
The paper merchants needed a way to send a wide sheet flat.|Two light boards did the job.
I followed a whistling reed fence to find a lonely cottage.|The cottage has a proper address by the footbridge.
I dropped my route card between the reeds last winter.|The boatman found it lodged under his seat.
I carried a box of rose petals for a family lunch.|They sent me home with a bag for my own table.
The gardeners asked for their letters before the morning watering.|I leave them in a dry drawer at the gate.
The salt warehouse and the salt shop shared one address.|Both doors have their own stop on my route now.
I once carried a sack so heavy the cart tilted.|The two smaller loads travelled side by side today.
My first silk parcel was tied with an elaborate knot.|I sketched the knot for the wrapping desk.
I grew up behind the silk shop, hearing knocks all day.|Now I am the person making the first knock.
`,Potter:`
A leaf blew into my first bowl while the clay was soft.|I pressed a whole branch pattern into the next set.
My old wheel sat under a tree on uneven ground.|The carpenter fitted a level stand around it.
I kept a golden cup from my teacher’s last exhibition.|I made a smaller cup that fits inside it.
My first glaze was darker than I expected.|The tea seller chose it for every saucer.
I made a dish that held exactly one apricot.|The fruit stall uses it for the day’s sample.
The apricot sellers used to lose juice over the edge of my trays.|A higher lip kept the whole counter clean.
My blue tiles were all slightly different sizes.|A wooden frame keeps the new set even.
I copied a flower from a tile at my grandparents’ house.|My grandmother recognised it on the new water jug.
My first bread plate was too wide for the oven shelf.|It fits the big shared table perfectly.
A baker asked me for a bowl wide enough for two hands.|She mixed the first batch in it this morning.
I used to make cups that rattled on every cart ride.|My new cups nest inside each other.
My father brought home a clay whistle from a journey.|I made a shelf for all the small things he brought back.
The cedar cupboard was full of lids with no pots.|Every lid has a partner again.
I learnt to shape handles from a carpenter’s sketch.|He tried the new jug and asked for another.
My first pot leaned so far that nobody wanted it.|It stands on the workshop sign beside my name.
I built a little clay town as a child.|The school borrowed the tiny houses for its map.
A copper coin left a neat ring in the clay on my bench.|The ring became a border around our measuring bowls.
My old teapot had a handle that was hard to hold.|The wide new loop leaves space for four fingers.
I once made a date bowl in the shape of a leaf.|The harvest crew used it for the first pick.
I counted the ridges on a date stone for a school project.|That drawing is now on the bottom of my jars.
My first white plate showed every mark on the table.|I added a dark rim and a proper foot.
There was a chipped bird bath outside our house for years.|The new basin holds water all afternoon.
A fig leaf was my measuring guide for dessert plates.|We made a smaller size for the little table.
The fig seller wanted a jar that could be opened with one hand.|A raised knob on the lid did it.
I made flowerpots for a garden that had no space left.|We hung them along the sunny wall.
My neighbour watered the same empty corner all summer.|We filled it with a row of planted bowls.
I could never find a blue deep enough for my night plates.|The dyer lent me a strip of cloth to match.
I used to keep little test tiles in my pockets.|The workshop has a whole wall of them now.
A jasmine stem tipped over my narrowest vase.|The next one has a broad foot.
The flower stall asked me for a jug shorter than the blooms.|Our little jugs leave every flower in view.
My sister used to catch lemon seeds with a spoon.|I made her a small strainer to sit on the jug.
I put a yellow stripe on a cup to hide a crooked line.|People keep ordering the striped cups.
Mint leaves stuck inside my old teapot spout.|The tea shop tried my new wide spout today.
I made tiny herb labels from the scraps on my board.|The whole mint bed has names now.
The oil press returned a bottle because it dripped.|The new lip pours a narrow stream.
Our olives used to roll off the flat serving dish.|There is a little ridge all the way round it now.
I drew orange slices in the dust outside my first workshop.|I painted the same circles inside a wide bowl.
My first water jug was too heavy to pass around.|The family table has a pair of lighter jugs.
I used a palm basket as a mould for a large dish.|The woven pattern came out on the underside.
A grower once asked me for a pot as tall as a chair.|He planted a young palm in it at the entrance.
I wrapped my first cups one at a time in writing paper.|The paper shop saved a bundle of offcuts for the next batch.
A neighbour asked for a weight to keep her letters still.|I shaped a little clay roof tile for her desk.
The marks of my reed mat used to annoy me.|I leave them on the serving trays now.
A reed merchant taught me to bundle bowls for the ferry.|The whole stack reached the other bank.
I tried making a vase for a single rose.|The shop put one at each end of the counter.
Our pink bowls all came out different shades.|We arranged them from pale to dark on the shelf.
I used to scoop salt straight from a deep jar.|I made a shallow dish with room for a spoon.
My clay labels once fell off a row of salt pots.|The words are pressed into the pots themselves now.
My mother used a clay ring to hold her silk thread.|I took a box of rings to the weaving school.
The silk sellers admired a set of cups through my window.|Today we drank tea from them together.
`,"Tea seller":`
The old acacia shaded just one chair at noon.|We moved the table and found shade for three.
My first customer brought a cup from home.|I keep a hook for it by the kettle.
I used to judge the tea by its colour in this glass.|I lined up the glasses so customers could choose their strength.
The first table I owned had a wobbly leg.|A little wooden foot put an end to the rattling cups.
My aunt served dried apricots on the smallest plate in town.|I found a whole set of little plates at the market.
We once had more fruit pickers than chairs.|The growers brought a bench for the busy days.
The tea always cooled on the walk to the tile yard.|A covered jug keeps it warm all the way there.
A loose blue tile beneath my stove used to click.|The tile maker replaced it with a square from her workshop.
The baker and I used to open an hour apart.|We now serve the first rolls and tea together.
I carried sweet bread across the lane on a saucer.|The new breakfast tray holds the whole order.
I learnt to welcome travellers at my uncle’s roadside stall.|He visited today and let me serve him.
Our kettle was always empty when the late caravan arrived.|I filled the second pot just as the wheels came into view.
I kept the cedar shelf from the house where I grew up.|It holds every cup at my new stand.
The carpenters used to leave sawdust on my seats.|They made a brush for each table.
A potter offered me a cup with no handle.|It became our little measure for loose tea.
I used to carry hot pots on a thin cloth.|The potter and weaver made a tray with a padded grip.
My copper kettle was a gift to my parents when they opened the shop.|They came to see it polished and back in service.
The metalworkers took their breaks at three different times.|A chalk line on the board tells me when to start each pot.
My first tea stall was a crate beside the date sellers.|I kept that crate as our little book exchange.
People used to reach across the table for dates.|There is a small dish at each end now.
A nesting pair chose the ledge above the quiet table.|We moved the table and left the ledge alone.
I drew a white wing on the cups for the upper terrace.|Even the newest helper knows which cups go upstairs.
My fig leaf trays curled up at the edges.|The potter made me a flat one with a leaf print.
A customer asked for a quiet corner to write in.|We put a desk beneath the fig tree.
The garden team used to arrive with muddy boots.|There is a wash mat beside the tea stand.
I saved a seat for the keeper of the garden gate.|She brought the whole seed club to tea.
The indigo workers used to stain our pale tablecloths.|Blue cloths cover their table now.
I once carried blue cups to the wrong meeting.|The meeting trays have the room names painted on them.
We used to count jasmine flowers while waiting for the water.|The children left a tally board by the window.
A regular customer described a tea shop with an open courtyard.|We opened the doors to the back garden today.
I could never balance lemon slices on the cup rims.|The little dishes keep them in place.
My father asked for less sugar every time he visited.|I started serving it separately for everyone.
I knew the old mint grower before I knew this trade.|She chose the first bunch for my new shop.
The youngest helper once mixed the two mint jars.|We drew a leaf of each kind on the lids.
A dark olive table was the only piece I could afford.|The carpenters extended it with a matching leaf.
Our olives arrived in jars I could barely lift.|The supplier changed to small jars for the counter.
I spent a whole morning peeling oranges for a long meeting.|The peels went into a row of warm fruit drinks.
The fruit sellers used to shout their orders from across the square.|A runner now brings me one tidy list.
I remember the palm shade moving off the seats at midday.|We put the afternoon chairs on the opposite side.
My guest from the hills wanted somewhere to put a walking stick.|The palm workers made a stand by the door.
The paper traders came here to settle their accounts.|We set up a table far from the pouring shelf.
A spilled cup once carried off half my orders.|The new ticket rail keeps them above the counter.
I helped lay the first reed mat outside this stall.|The old mat now lines the cupboard under the cups.
The boat crews always wanted their tea at the same moment.|The landing has a collection shelf of its own.
I planted a rose where the old tea sign stood.|The new sign hangs above the first flower.
My sister drew a different flower for every table.|The rose table is the first one people ask for.
The sea wind used to turn the pages of our menu.|We wrote the short menu on a wooden board.
I used to serve the porters after they had finished the entire load.|They stop for water halfway through now.
A silk ribbon once held our broken cupboard shut.|We kept the bow on the new latch.
My earliest customers were weavers with sore hands.|They asked for big handles. The first set arrived today.
`,Weaver:`
My earliest pattern came from the shadows under the acacia.|The new curtain casts the same shapes at noon.
I brought my first loom here on a borrowed cart.|The cart carried another beginner’s loom today.
I kept a golden strand at the edge of every practice strip.|I joined the strips into a cushion for my teacher.
My little workshop used to go dark long before sunset.|A pale curtain lets the evening light through.
I tried weaving the colour of a split apricot.|The fruit sellers picked that cloth for their counter.
My mother wrapped our harvest lunch in a checked square.|I made matching squares for the whole crew.
I copied the blue courtyard tiles into my first blanket.|The neighbours recognised the missing corner tile.
The pattern on this rug was meant to run straight.|I kept the bend as a map of the street.
The baker saved flour sacks for my first sewing lesson.|We turned the clean cloth into a stack of aprons.
My bread cloth shrank around the first loaf.|The next one has a generous border.
I used to weave the names of stops into a travelling belt.|The guide hung the belt beside the route map.
I spent one summer patching the roof of a caravan tent.|We finished a new cover before the rains.
My loom had a cedar frame and one stubborn corner.|The frame stands square on the new floor.
I kept my best thread in a box too dark to see into.|A pale lining shows the colours clearly.
The potters asked me for a cloth that would stay flat.|I added a heavier edge to their table cover.
I used to put a clay bead on each finished length.|The beads now count the lessons on our workshop wall.
A copper wire once left a spiral in my bundle of thread.|I worked the spiral into the border of a mat.
The metal shop needed a clean place to display bright trays.|A dark runner makes the polished edges stand out.
My palm basket strap wore thin during the date harvest.|The new double strap carried the heaviest basket home.
I made a narrow scarf for my little cousin years ago.|We turned it into a panel for a larger coat.
A dove once took the loose thread from my doorstep.|The short ends go straight into a covered basket now.
I brought a white shawl to a dusty outdoor market.|The shopkeeper made room for it behind glass.
I started weaving leaves after spending a day under the fig tree.|My first leaf border runs across the family table.
The fruit growers asked for baskets that would not bruise figs.|We fitted a soft lining to each one.
I always wanted to weave outdoors among the plants.|The new garden shelter fits a small loom.
I kept losing the end of my green thread in the grass.|A bright spool makes it easy to spot.
The blue yarn arrived in more shades than I had ordered.|We laid them out like the sky at dusk.
I promised to teach a neighbour the pattern on my sleeve.|She finished the second sleeve without my help.
A strand of jasmine snagged on my shawl by the gate.|I embroidered a flower over the tiny snag.
My first white cloth was too fine for a market canopy.|It became the curtain in the reading room.
I once tried to weave a round lemon on a square frame.|Six little steps on each side gave it a curve.
The citrus pickers needed pockets that would stay shut.|We added a folded flap to each apron.
My aunt kept fresh mint wrapped in a damp cloth.|I wove her a stack of little squares with green edges.
A child asked why I count under my breath.|We made a string of beads to keep count together.
I used to buy olive wood spools from the far end of town.|The carpenter next door made a set from offcuts.
Our rug covered the only trapdoor into the store.|I split the pattern into two matching runners.
I made orange pennants for the opening of the fruit stalls.|The smallest one hangs above my loom now.
A parcel of orange thread went missing in my own workshop.|I found it and labelled all the drawers.
My first woven seat sagged before the end of the day.|The palm workers taught me a tighter weave.
I sketched the pattern of our palm roof from below.|The sketch became the centre of a floor mat.
A paper maker showed me how to lift a sheet on a screen.|We wove a fine new screen for her press.
My old pattern book would never lie flat beside the loom.|A pair of ties holds it open at the right page.
I started with reeds because thread was so dear.|I ran a first lesson using nothing but reeds today.
The boatman kept sliding on his smooth wooden seat.|The fitted mat stays in place even on a turn.
I traced a rose from my grandmother’s old tablecloth.|The new tablecloth has one rose for every seat.
I used to hide every knot on the back of my work.|A student asked to see them. We hung a sample backwards.
The salt crews wore through their shoulder cloths every season.|I doubled the weave where the load rests.
My first winter here I shared a blanket with my sister.|We each have a blanket made on the same loom now.
I had never touched silk until I came to this lane.|Today I finished a roll without a single broken strand.
My father drew the shop sign before I owned a loom.|We lifted it into place above the door this morning.
`,Bookbinder:`
My first notebook had a leaf sewn into the spine by mistake.|I drew a little acacia there when I rebound it.
I kept an empty page for every house on this lane.|The last family brought their sketch today.
Sunlight faded the cover of the oldest school register.|A yellow sleeve protects what is left of the colour.
The shop used to have one chair and a stack of books for a table.|We finally put every book back on a shelf.
Apricot juice marked the margin of our family cookbook.|My mother wrote the recipe beside the stain.
I saved a receipt for the first fruit crate we sent north.|The growers added it to their new harvest book.
I found a blue tile sketch inside a torn arithmetic book.|The owner grew up to design our courtyard.
I used to draw my lines by following the gaps in the paving.|A carpenter gave me a ruler as long as the page.
The baker asked for a recipe book that opened with one hand.|The new binding stays open on the flour shelf.
I learnt to fold paper from the way bread was wrapped.|I showed the bakery helpers how I fold a map.
A traveller brought me a diary full of loose leaves.|We set the days in order before binding the pages.
I made my first pocket atlas too big for a pocket.|The smaller edition fits in the guide’s coat.
My father’s cedar box held the records of half this street.|The neighbours offered a dry cupboard for the whole collection.
I saved the shavings from the maker of my first book press.|A handful still scents the drawer where I keep my tools.
A cracked ink pot left a dark line across my desk.|We laid a strip of clay tiles over the mark.
I spent a whole summer cataloguing the potter’s drawings.|She found her earliest design on the very last page.
I found a copper clasp at the market without its book.|The owner recognised the pattern and brought the missing cover.
Our old account books had no room for the final sum.|I added a folding column along the edge.
My first paid work was a register for the date pickers.|They brought it back for a second volume.
I learnt to read the names of farms from crate labels.|The map room has a book of those labels now.
An old neighbour used to bring me notes about visiting birds.|We bound her drawings in the order they arrived.
A lost reader left a feather between two pages.|The bookmark helped us find the right reader.
We used to store the family letters above the fig baskets.|A wooden case keeps them clear of the harvest.
My first picture book was all about a single fig tree.|The school drew a new page for each season.
A gardener asked for pages sturdy enough to use outside.|The sample survived a whole morning beside the watering cans.
I never understood the symbols on the old garden plan.|The gardener sat down and drew me a key.
An indigo cover once marked the pale book beside it.|We made separate jackets for the whole set.
I promised the dyer a place for every sample.|The colour book opens into a long folded strip.
I once found a dried flower at the end of a letter.|The writer’s family put the letter in their album.
The jasmine club had never kept minutes of a meeting.|We started with a page listing every garden.
I used to practise stitching on lists of lemon orders.|The traders have a bound order pad now.
My new shelf was too low for the citrus growers’ atlas.|We made a sloping stand for the largest maps.
I spilt mint tea over the corner of my first journal.|I gave the tea shop a book with a wipeable cover.
A recipe arrived with no title and a drawing of mint.|The cook recognised it and supplied the name.
The olive press kept its accounts on both sides of the same sheet.|We sorted the old sums into two columns.
I copied a grower’s story by hand during the harvest.|He read the finished pages aloud to his family.
A little orange stamp marked the first books I repaired.|A reader brought one back after twenty years.
My shelves had a gap just wide enough for one small book.|I made a tiny volume of street names.
Palm leaves were my first practice pages.|We put a sample beside the paper in the school display.
The old palm grove map tore across the main path.|A thin backing reunited the two halves.
Our printer sent me a stack of pages upside down.|We numbered the corners before folding the next stack.
A neighbour asked for a notebook with no wasted paper.|We made the whole book from trimmed margins.
I made a cover from reeds that kept catching on sleeves.|The weaver finished the rough edge with cloth.
A boatman brought a damp logbook with the dates still legible.|We copied the entries and gave the new book a case.
My mother pressed the first rose of each year between pages.|I made a separate folder for every spring.
An old rose catalogue was missing its middle pages.|The gardener lent us a complete copy to work from.
I used to write the port records beside an open window.|They moved my desk away from the spray.
The salt merchants once measured their ledgers by the armful.|We put a date on every spine.
A single silk thread held the last page of my schoolbook.|The weavers helped me match it for the repair.
My teacher asked for a book that could be passed around a workshop.|Each worker has added a page in a different hand.
`,Carpenter:`
A storm took a branch off the acacia beside my house.|I made a little stool from the sound wood.
My first bench had room for one person and a lunch bag.|We joined it to a longer seat in the shade.
My youngest cousin wanted a step to see over the counter.|The step fits into a slot under the till.
I spent years walking around a post in the middle of my shop.|Shelves around the post made it useful.
I once built a fruit crate too wide for the orchard gate.|The new crate passes through with room for both hands.
Apricot pickers left their baskets in the path outside my door.|They hang on the rack by the gate now.
My square table never lined up with the blue floor tiles.|We found the one crooked row and left the table alone.
A tile maker asked for a frame that could change size.|The first sliding corner worked this morning.
I started with a little wooden board for our kitchen.|The bakery ordered a whole line of them.
The flour chest had a lid too heavy for one person.|The lighter lid swings up with one hand.
I trained at the cart yard when the road was still rough.|My old teacher tried our new cart on the hill.
The caravan rest had no place to set down a long bundle.|We fitted a low platform against the far wall.
I saved one clear cedar board for a special job.|It became the back of the reading bench.
My workroom still has the marks where Father measured my height.|I kept that post when we replaced the wall.
The clay store door used to scrape the ground in winter.|It swings clear after the new hinges went in.
I made a stool exactly the height of the potter’s wheel.|He ordered a lower one for the apprentice.
My first tool chest was held shut with a loop of cord.|The copper shop made a clasp that fits the old holes.
I tried to build a shelf for a row of round trays.|A groove along the edge holds them upright.
I learnt to work quickly during the short date harvest.|We had every crate ready a week early.
The date stall’s low roof once caught the tallest baskets.|A raised section lets the porters walk straight in.
I rescued a little window frame from the old bird loft.|The library put it in a reading nook.
A family asked me for a door quieter than the street outside.|The baby slept through the first delivery.
I measured my first table with a piece of fig string.|The string is still the right length for our new table.
The fruit shop counter was always buried in empty boxes.|I fitted open bays underneath.
The gardeners asked for a bench beside their widest bed.|They tried it out with a tray of seedlings this morning.
I made a sign for a garden path that had no name.|The neighbours chose a name at the opening.
I once delivered a white shelf to an indigo workshop.|A dark top makes the blue marks less noticeable.
The dye store had no place to hang long cloth indoors.|Our new rail spans the whole room.
A jasmine stem grew straight through a gap in my shutters.|We built a small frame outside for the climbing stems.
My aunt wanted a seat in the scent of her flowers.|She chose the corner for the new bench herself.
I built a lemonade stand with my sister from packing boards.|We kept one of the boards for the new sign.
The juice stall needed somewhere to put sticky glasses.|A raised rim keeps the washing tray in place.
I kept tripping over the mint seller’s empty baskets.|A wall rack took them all off the pavement.
A cook asked for a board that would fit across a basin.|She cut the first bunch of herbs on it today.
I used to turn scraps of olive wood into buttons.|The tailor used the last set on a winter coat.
The press house had a draught under its largest door.|A new threshold stopped the leaves coming in.
A round orange once rolled off my market display and down the lane.|The new display has shallow rows.
I kept a box of curved wood too short for a chair.|The fruit sellers used the pieces for handles.
I learnt joinery at a table under the palm roof.|That table now belongs to the evening class.
The palm shop sign used to twist in the wind.|The second bracket keeps the lettering facing the road.
The paper makers needed a flat surface wider than my doorway.|We built their new table inside the workshop.
I put my first set of drawers together in the wrong order.|Each drawer now has a number on its back.
I made a frame for the longest reed mat in the hall.|The weaver filled every corner of it.
The ferry crew had nowhere to store spare seats.|The seats fold flat against the cabin wall.
A rose grower wanted a screen with gaps for the light.|You can see the flowers through every other panel.
I started a carving I thought I would never finish.|The last petal went onto the cupboard door today.
The salt store needed a raised floor before the wet season.|The first delivery went onto dry boards.
I built our first weighing table from two old crates.|A proper stand now holds the scales steady.
The silk merchant wanted a chest with no sharp corners.|The smooth lining passed the finest cloth without a snag.
My first customer paid me with a chair that needed mending.|I finally sat down in it after work.
`},He=Object.fromEntries(Object.entries(Ee).map(([t,e])=>[t,e.trim().split(`
`).map(a=>a.split("|"))])),De=t=>He[t.job][t.lane*2+ +(t.id%20>=10)],j=(t,e)=>t.friends[e]??{points:0},xe=(t,e)=>Number.isInteger(j(t,e).talk),ue=(t,e)=>t.day%28===b[e].birthday,ht=["Leave a card","Wish them well"],Ke=["Neighbour","Friend","Close friend","Trusted friend"],it=(t,e)=>{const a=j(t,e).points;return Ke[a>=20?3:a>=12?2:a>=5?1:0]},F=(t,e,a,o={})=>{const s=j(t,e);return{...t,friends:{...t.friends,[e]:{...s,...o,points:Math.min(20,s.points+a)}}}},Re=t=>Array.isArray(t.civic?.pins)?t.civic.pins.filter(e=>Number.isInteger(e)&&b[e]):[];function lt(t,e){if(!Number.isInteger(e)||!b[e])return t;const a=Re(t),o=a.includes(e)?a.filter(s=>s!==e):[e,...a];return{...t,civic:{...t.civic,pins:o}}}function dt(t,e,a){return!b[e]||!ue(t,e)||j(t,e).wish===t.day||![0,1].includes(a)?t:F(t,e,1,{wish:t.day,card:a})}function ct(t){const e=Me(t,!0);return e!==t&&ue(t,t.id)?F(e,t.id,0,{present:t.day}):e}const we=(t,e)=>{const a=j(t,e),o=Math.max(a.present??-1,a.wish??-1);return o>=0&&o<t.day&&o>(a.read??-1)};function ft(t,e){if(!we(t,e))return t;const a=j(t,e);return F(t,e,0,{read:Math.max(a.present??-1,a.wish??-1)})}function pt(t,e){const a=j(t,e);return(a.present??-1)>=(a.wish??0)?["We shared the dates at the gate.","The bread went straight onto the supper table.","The little honey jar made the rounds at breakfast.","We put out extra cups for tea.","Your flower is on the windowsill.","I chose a border for your cloth.","I read the first page aloud.","We passed the water round after the walk."][b[e].like]:a.card===0?"Your card has a place beside our family letters.":"I told my family you remembered the day."}function me(t,e){const a=b[t],o=t%20,s=(o+1+a.lane%4)%20;return(e===0?a.lane:(a.lane+7*(o-s)+150)%25)*20+s}function E(t,e){const a=j(t,e).project;return!a||![0,1].includes(a.choice)||!Number.isInteger(a.started)?null:a}function N(t,e){const a=E(t,e);return a?Number.isInteger(a.finished)?"done":Number.isInteger(a.carried)?a.carried<t.day?"reply":"tomorrow":"carry":xe(t,e)?"open":"new"}const ge=(t,e)=>me(e,E(t,e)?.choice??0),be=(t,e)=>K[b[e].lane].choices[E(t,e)?.choice??0];function ut(t){const e={carry:[],reply:[],tomorrow:[],done:[],letters:[]};for(const a of Object.keys(t.friends).map(Number)){if(!b[a])continue;const o=N(t,a);e[o]&&e[o].push(a),we(t,a)&&e.letters.push(a)}return e}function ye(t,e){return e!=null&&!["carry","reply","tomorrow"].includes(N(t,e))?t:{...t,civic:{...t.civic,track:e}}}const Ve=t=>{const e=t.civic?.track;return Number.isInteger(e)&&b[e]&&E(t,e)?e:null};function wt(t,e,a){return!b[e]||N(t,e)!=="open"||![0,1].includes(a)?t:ye(F(t,e,1,{project:{choice:a,started:t.day}}),e)}function mt(t,e){const o=[be(t,e).word],s=b[e].lane;for(let g=1;o.length<3&&g<K.length;g++){const p=K[(s+g)%K.length].choices[(e+g)%2].word;o.includes(p)||o.push(p)}const d=(e+ge(t,e)+s)%3;return[...o.slice(d),...o.slice(0,d)]}function gt(t,e,a,o,s){if(!b[e]||N(t,e)!=="carry"||ge(t,e)!==a||!Be(t,a,o)||be(t,e).word!==s)return t;const d=E(t,e),g=F(t,e,1,{project:{...d,carried:t.day}}),p=(j(t,a).introductions||0)+1;return F(g,a,1,{introductions:p})}function bt(t,e){if(t.id!==e||N(t,e)!=="reply")return t;const a=F(t,e,3,{project:{...E(t,e),finished:t.day}});return Ve(t)===e?ye(a,null):a}function yt(t,e){const a=[0,0];for(const p of ie(e))N(t,p.id)==="done"&&a[E(t,p.id).choice]++;const o=a[0]+a[1],s=o===20?4:o>=12?3:o>=5?2:o?1:0,d=+(a[1]>a[0]),g=a[0]>0&&a[1]>0;return{votes:a,total:o,tier:s,preferred:d,merged:g,project:K[e],next:[1,5,12,20,null][s]}}const kt=(t,e)=>De(b[e])[N(t,e)==="done"?1:0],Ge=(t,e)=>N(t,e)==="done"||j(t,e).points>=5,vt=(t,e)=>{for(let a=0;a<=3;a++)for(let o=0;o<3;o++)if(!(!a&&o<t.period)&&de({...t,day:t.day+a,period:o},e))return{day:t.day+a,period:o}};function Ye(t,e,a){if(!b[e]||!Ge(t,e)||!de(t,e))return!1;const o=R(t);return o.open.has(a)&&_(o.byKey["house"+e],a)}function Tt(t,e){const a=b[e].like,o=(t.day+e)%3,s=[a,(a+1)%U.length,(a+5)%U.length];return[...s.slice(o),...s.slice(0,o)]}function It(t,e,a,o){return!Ye(t,e,a)||o!==b[e].like||j(t,e).hosted===t.day?t:F(t,e,1,{hosted:t.day,visits:(j(t,e).visits||0)+1})}function Je(t,e,a){const o=R(t);return o.open.has(e)&&_(o.byKey["shop"+a],e)&&Ce(t,a)}function At(t,e,a,o,s){return!Je(t,e,a)||!le[a]?.stock.includes(o)||!qe[o]?t:Oe(t,o,s)}const Wt=t=>X[b[t].lane]+" Lane · Door "+(1+t%20),_e={width:20},jt=A(9,10),Ue={Baker:["Brick oven","furn","Bread board","khubz","Loaf"],Weaver:["Floor loom","nawl","Weaving table","makkuk","Scroll"],Courier:["Mail pigeonholes","palaceChanceryMail","Dispatch desk","risala","Letter"],Gardener:["Glass cabinet","nabta","Planting bench","zahra","Leaf pot"],Bookbinder:["Binding press","kitab","Binding bench","kitab","Book"],Potter:["Tile kiln","tin","Turning wheel","jarra","Blue vase"],Beekeeper:["Honey cabinet","asal","Packing bench","asal","Honey jar"],Carpenter:["Timber rack","lawh","Joinery bench","lawh","Pebble tray"],"Tea seller":["Tea stove","shay","Tea counter","shay","Teapot"],Dyer:["Drying frame","qumash","Dye basin","sibgh","Cut roses"]};function Qe(t,e=t.id){const a=b[e];if(!a)return null;const o=j(t,e).studio||{},s=Math.floor(t.day/7)%4,d=Number.isInteger(o.guest)&&b[o.guest]&&o.guest!==e?o.guest:me(e,(t.day+e)%2),g=(Math.floor(e/10)+a.lane)%2===1,p=(e+Math.floor(e/10)+2*a.lane)%4,n=Ue[a.job],T=[],i=new Set;for(let f=4;f<11;f++)for(let y=1;y<19;y++)i.add(A(y,f));function u(f,y,v,W,q,O=1,r=1,h=1){g&&(W=_e.width-W-O);const l=A(W+Math.floor(O/2),q),m={key:f,title:y,word:v,x:W,y:q,w:O,h:r,drawHeight:h,pos:l};T.push(m);for(let I=W;I<W+O;I++)for(let D=q-r+1;D<=q;D++)i.delete(A(I,D));return m}u("stock","Supplies","sunduq",1,3,3,1,3),u("craft",n[0],n[1],5,3,3,1,3),u("window","Window garden","nabta",9,3,2,1,3),u("book","Family shelf","kitab",12,3,3,1,3),u("post","Letter box","risala",16,3,3,1,2);const S=p===2?3:p===1?5:4,k=p===3?14:p===1?12:13;u("bench",n[2],n[3],S,7,3,1,2),u("table","Visitor’s table","siniyya",k,7,3,1,2);const M=p%2?2:1;u("seat","Window seat","maqad",M,10,3,1,2),u("shelf","Finished work",n[3],16-M,10,3,1,2),u("lamp","Reading light","misbah",1,7,1,1,2),u("plant","Flower stand","zahra",18,7,1,1,2);const[C,B]=[[S+1,5],[S+2,6],[S-1,5]][t.period];u("host",a.name,null,C,B,1,1,1.5);const[z,c]=[[k+1,6],[k+1,5],[k,6]][t.period];u("guest",b[d].name,null,z,c,1,1,1.5),u("exit","Door to the lane","bab",9,11,2),T.sort((f,y)=>f.y-y.y||f.x-y.x);const w=Object.fromEntries(T.map(f=>[f.key,f]));return{nodes:T,byKey:w,open:i,plan:p,reverse:g,caller:d,host:a,history:o,season:s,craft:n}}function ke(t,e){if(!e)return[];const a=[];if(e.y===3)for(let o=0;o<e.w;o++)a.push(A(e.x+o,4));else{for(let o=0;o<e.w;o++)a.push(A(e.x+o,e.y+1)),a.push(A(e.x+o,e.y-e.h));for(let o=0;o<e.h;o++)a.push(A(e.x-1,e.y-o)),a.push(A(e.x+e.w,e.y-o))}return a.filter(o=>t.open.has(o))}const Xe=(t,e,a)=>ke(t,t.byKey[e]).includes(a);function Mt(t,e,a){if(typeof a=="number")return se(t,e,a);let o=null;for(const s of ke(t,t.byKey[a])){const d=se(t,e,s);d&&(!o||d.length<o.length)&&(o=d)}return o}function qt(t,e,a){return t.nodes.findLast(s=>e>=s.x&&e<s.x+s.w&&a>=s.y+1-s.drawHeight&&a<s.y+1)?.key??A(Math.floor(e),Math.floor(a))}function Ot(t,e,a){const o=t.byKey[a];if(!o)return"up";const[s,d]=he(e);return d===o.y?s<o.x?"right":"left":d<o.y?"down":"up"}function St(t,e,a){const[o,s]=he(e+H[a]);return t.nodes.find(d=>s===d.y&&o>=d.x&&o<d.x+d.w)?.key}const ve=[[0,"shade",0,"A seat in the shade","Hang a scrap of cloth where the first patch of shade touches the square.","People have been pausing there to introduce themselves."],[14,"pergola",2,"The jasmine arch","Mark the last opening flower before the shutters close.","The gardeners left a low stem for a child to measure."],[22,"hive",0,"First honey","Find the stall where a keeper is sharing the first small jar.","A spoonful went round the entire breakfast table."],[2,"trees",1,"Orchard ribbons","Choose a ribbon for the earliest tree to flower.","We counted eleven knots by the end of the street."],[12,"glass",0,"Little green roof","Help a grower label the smallest plant under cover.","The label is taller than its owner."],[19,"bench",1,"Rest a while","Save a place beside the walkers’ basket.","The last walker left a book for the next one."],[6,"library",2,"An open page","Find the book where people have pressed spring leaves.","An acacia leaf has left a fine gold outline."],[16,"tea",0,"Cool cups","Carry the first cup to the stall with the lowest counter.","The mint seller brought enough stems for seconds."],[15,"press",1,"The long squeeze","Check the label on the press before the lemons arrive.","Six families shared the juice from the final basket."],[3,"well",0,"A bucket between us","Find the rope before the early water round.","A knot on the rope marks the level on the hottest morning."],[5,"canopy",1,"The shared awning","Look for the cloth that shades two stalls at once.","A strip of white cloth marks where the stalls meet."],[10,"post",2,"Letters at sundown","Locate the last bundle of post before the evening cart.","Two replies came back on the very same cart."],[11,"trees",0,"The fig line","Find the tree where fruit baskets change hands.","The shortest picker kept the count in a paper book."],[18,"citrus",1,"The orange stall","Choose the fruit tree beneath the sellers’ new flag.","The shopkeeper tied a little flag to the last basket."],[9,"dates",0,"The first dates","Find a harvest basket that reached the market before the sun.","The last handful is reserved for the people cleaning up."],[4,"oven",1,"The open oven","Mark the tray that belongs to the street supper.","The baker cut a loaf long enough to cross two tables."],[17,"jars",2,"The olive circle","Match one of the glazed jars before the press closes.","Every jar has a loop tied by a different grower."],[7,"kiln",0,"Warm clay","Choose a sample for the potter to take into the courtyard.","The sample is marked with the grower’s initials."],[23,"salt",1,"White grains","Help mark the little packages for the kitchen gardens.","The cooks sent back bread with a few grains on top."],[8,"trays",2,"The tray walk","Spot the tray at the head of a line of neighbours.","They kept it level all the way to the supper table."],[21,"loom",1,"The last reeds","Meet the weavers making a mat from the last dry bundle.","Each weaver added a stripe before passing the shuttle."],[20,"library",0,"Under one cover","Find the book that holds everyone’s winter patterns.","The final pattern came folded into a tiny square."],[24,"canopy",1,"Silk over the square","Identify the woven cover before the market opens.","The reflected colours moved across the white wall all morning."],[13,"dye",2,"Night blues","Look for the last blue sample by lantern light.","We chose the shade that still looked blue after dark."],[1,"lantern",2,"Lantern row","Find the lantern that marks the quiet turn.","The lamp keeper saved a second light for the return walk."],[0,"bench",0,"A place beside me","Locate the long seat where neighbours share a blanket.","Two people brought blankets and five came to share."],[3,"mosaic",1,"Tile by tile","Find the drawing that started this year’s tile pattern.","The weavers drew the last square in coloured thread."],[5,"chest",2,"The travelling chest","Choose the box for the cloth that will travel with the morning cart.","Each lane added a scrap for the next town."]],Te=[{title:"The pressed flower",finish:"A tiny white petal slipped between the pages of the street book. In the spring light you can see a drawing of the entire lane through it.",steps:[["window","Begin where the morning light comes in."],["plant","A loose petal fell beside a taller flower."],["book","Look for the page where it came to rest."]]},{title:"The cool corner",finish:"Behind the cushion is a pattern for a shade cloth. A different neighbour tied each corner to make the last sunny seat cool.",steps:[["table","Someone set out a cup for you."],["lamp","Follow the shadow to the reading light."],["seat","Where would a tired visitor stop to rest?"]]},{title:"A harvest to share",finish:"A packing slip lists a second basket for every household. Each has a blank line for the name of someone to share it with.",steps:[["stock","Start where the supplies are stored."],["bench","Someone set a sample by the tools."],["post","The last receipt came in a letter."]]},{title:"The thread at the door",finish:"A thread leads from the sample to a winter border. Twenty small patterns, one for each house, meet at the last knot.",steps:[["book","Look between the family books."],["craft","A length of thread runs to the back work station."],["shelf","Follow it to the display near the door."]]}],Q=t=>t%28;function V(t){const e=Q(t),a=Math.floor(e/7),[o,s,d,g,p,n]=ve[e],T=Number(Y[o].order[Y[o].marks.indexOf(s)]),i=pe({type:"mark",variant:s})?.word,u=o*20+(e*7+d*3)%20;return{index:e,lane:o,street:X[o],key:"mark"+T,mark:s,period:d,title:g,clue:p,reply:n,host:u,word:i,season:a,fair:Se[a]}}const J=ve.map((t,e)=>V(e));function Lt(t){const e=V(t.day),a={...t,id:e.host,period:e.period},o=R(a),s=o.byKey[e.key],d=o.groups[s.id].counter.pos+3*L;return{...a,civic:{...t.civic,target:e.key,festivalDay:t.day,last:{lane:e.lane,pos:d}}}}const Ie=(t,e=Q(t.day))=>{const a=t.civic?.festival?.[e];return Number.isSafeInteger(a)&&a>=0&&a<=t.day&&Q(a)===e?a:null},Ze=t=>Ie(t)===t.day;function zt(t){const e=V(t.day),a=[e.word,J[(e.index+1)%28].word,J[(e.index+4)%28].word,...U],o=[...new Set(a)].slice(0,3),s=(e.period+e.index+1)%3;return[...o.slice(s),...o.slice(0,s)]}function $e(t,e){const a=V(t.day);if(b[t.id]?.lane!==a.lane||t.period!==a.period)return!1;const o=R(t);return o.open.has(e)&&_(o.byKey[a.key],e)}function Ft(t,e,a){const o=V(t.day);if(!$e(t,e)||a!==o.word||Ze(t))return t;const s=j(t,o.host),d={...t.civic?.festival,[o.index]:t.day},g={...t.friends,[o.host]:{...s,points:Math.min(20,s.points+1),fair:t.day}},n=$(t,o.season)?t.civic.trails:{...t.civic?.trails,[o.season]:{host:o.host,index:o.index,step:0}};return{...t,coins:t.coins+4,friends:g,civic:{...t.civic,festival:d,trails:n}}}function $(t,e){const a=t.civic?.trails?.[e];return!a||!Number.isInteger(a.index)||J[a.index]?.season!==e||!Number.isInteger(a.host)||a.host!==J[a.index].host||!Number.isInteger(a.step)||a.step<0||a.step>3||Ie(t,a.index)==null?null:{...a,season:e,...Te[e],done:a.step===3}}const Nt=t=>Te.map((e,a)=>$(t,a)).filter(Boolean);function Ct(t,e,a){const o=$(t,e);if(!o||o.done||o.host!==t.id||!Xe(Qe(t),o.steps[o.step][0],a))return t;const s={host:o.host,index:o.index,step:o.step+1};return{...t,civic:{...t.civic,trails:{...t.civic.trails,[e]:s}}}}function Bt(t,e,a,o,s,d,g,p){const{box:n,line:T,edge:i,disc:u,shade:S,sprite:k,smallPlant:M,books:C,tray:B,arch:z}=t,c=d===2,w=g===3?"pink":g===0?"rose":"orange";S(e+32,a+12,30);const f=a-22;function y(){for(const r of[e+6,e+52])i(r,a,6,14,"wood");i(e+3,a-4,58,12,"wood"),i(e+1,a-5,62,6,"woodLight");for(let r=0;r<6;r++)n(e+6+r*9,a+2,3,2,"gold")}function v(r,h,l){u(r,h,6,7,"outline"),u(r,h,5,6,l),T(r-5,h,11,"gold"),T(r-4,h+1,9,"paper"),i(r-3,h-9,7,6,l),T(r-3,h-7,7,"paper"),n(r-3,h-3,2,2,"linen")}function W(r,h=57){const l=e+32-Math.floor(h/2);i(l-2,f-5,h+4,9,r),n(l,f-3,h,2,"pale");for(let m=0;m<7;m++){const I=l+m*8;i(I,f+2,9,8,m%2?"paper":r),n(I+1,f+8,7,3,m%2?"pale":r)}}function q(r,h,l){i(r-3,h-15,7,16,"wood"),n(r-1,h-14,2,12,"woodLight");for(const[m,I]of[[0,-17],[-6,-21],[6,-21],[-1,-27]])u(r+m,h+I,9,8,"pine"),u(r+m,h+I-2,8,6,"leaf"),u(r+m-2,h+I-4,5,3,"green"),l&&(u(r+m,h+I-1,2,2,l),n(r+m-1,h+I-2,1,1,"paper"))}function O(r,h,l){i(r,h,l,12,"stone"),i(r+1,h-3,l-2,10,"pale"),n(r+3,h-1,l-6,6,"blue"),n(r+4,h,l-8,4,"turquoise");for(let m=0;m<3;m++)T(r+6+m*10+(p+m)%4,h+m,5,"foam")}switch(o){case"shade":case"pergola":case"canopy":if(z(e+4,f,56,s),o==="shade")M(e+13,a+9,13),M(e+49,a+9,10),i(e+18,a-2,28,14,"woodLight"),i(e+16,a+3,32,6,"paper");else if(o==="pergola"){for(let r=0;r<8;r++){const h=e+r*8+4;u(h,f-5,6,4,"pine"),u(h,f-7,5,3,"green"),u(h,f-4+r%3,2,2,w),n(h-1,f,2,4+r%4,"leaf")}M(e+10,a+10,9),M(e+54,a+10,14),i(e+20,a-4,24,15,s),i(e+22,a-2,20,10,"paper"),k(10,e+23,a-16)}else{W(s);for(let r=0;r<4;r++)i(e+11+r*9,f+11,10,15+r%2*4,[s,"rose","blue","orange"][r])}return;case"trees":case"citrus":case"dates":if(i(e+1,a+3,62,11,"woodLight"),n(e+4,a+5,56,3,"wood"),o==="dates"){k(5,e-3,a-38),k(5,e+19,a-38);for(const r of[13,22,35,43])u(e+r,a-13,3,5,"umber"),u(e+r,a-15,2,2,"clay");k(8,e+21,a-3)}else{const r=o==="citrus"?"gold":s==="plum"?"plum":s==="pine"?!1:w;q(e+17,a+6,r),q(e+46,a+3,r),B(e+22,a+4,r||"leaf")}return;case"jars":case"jugs":case"tea":case"trays":if(y(),o==="tea"){v(e+20,a-11,"turquoise");for(const r of[31,41,51])i(e+r,a-11,7,8,"linen"),T(e+r+1,a-9,5,s);M(e+5,a+9,11)}else if(o==="trays"){for(let r=0;r<3;r++)B(e+4+r*17,a-10+r%2,["gold","orange","rose"][r]);k(8,e+50,a-3)}else{for(let r=0;r<4;r++)v(e+11+14*r,a-10-r%2*3,o==="jugs"?"clay":r%2?"gold":s);k(9,e+47,a-2)}return;case"well":case"water":case"bath":if(o==="well")z(e+9,f-2,46,"brick"),i(e+14,a-15,37,4,"oak"),n(e+31,a-13,2,14,"wood"),i(e+27,a-10,10,9,"woodLight"),O(e+9,a,46);else{const r=o==="water";O(e+2,a,r?41:60),i(e+9,a-16,6,16,"oak"),i(e+8,a-16,17,6,"woodLight"),n(e+21,a-10,2,13,"sky"),r?v(e+52,a+4,"clay"):M(e+53,a+9,9)}return;case"mosaic":case"tiles":case"loom":i(e+7,f-6,50,39,"wood"),i(e+10,f-3,44,31,"paper");for(let r=0;r<5;r++)for(let h=0;h<8;h++){const l=Math.abs(r-2)+Math.floor(Math.abs(h-3.5)),m=o==="loom"?[s,"gold","rose","navy","gold"][r]:o==="mosaic"?[s,"gold","turquoise","navy","sky","blue"][l]:[s,"foam"][(h+r)%2];n(e+12+h*5,f+r*5,4,4,m)}if(o==="loom"){for(let r=0;r<2;r++)i(e+4,a-28+34*r,56,6,"woodLight");for(let r=0;r<11;r++)n(e+11+r*4,a+11,1,3,"linen")}else for(const r of[5,51])i(e+r,a+6,9,8,"woodLight");return;case"bench":case"saw":if(o==="bench"){i(e+6,a-12,52,18,"wood");for(let r=0;r<3;r++)i(e+4,a-11+r*5,56,6,"oak")}if(y(),o==="saw"){for(let r=0;r<3;r++)i(e+4+r*2,a-19+r*5,44-r,6,"woodLight");i(e+36,a-18,6,13,"wood"),i(e+29,a-22,20,7,"oak");for(const r of[44,55])u(e+r,a+9,5,5,"pale")}else k(8,e+36,a-15);return;case"grain":case"salt":for(const r of[0,1,2]){const h=e+13+r*18,l=a+4-r%2*8,m=o==="grain"?"gold":"linen";i(h-10,l-9,20,18,"oak");for(let I=0;I<3;I++)T(h-9,l-6+5*I,18,"pale");u(h,l-10,10,4,"umber"),u(h,l-11,8,4,m),u(h,l-13,5,4,m),n(h-3,l-16,2,2,"paper"),n(h+2,l-13,2,2,"pale")}return;case"oven":case"kiln":u(e+23,a-8,19,18,"outline"),u(e+23,a-8,18,17,"clay"),i(e+3,a-8,41,19,"clay"),T(e+4,a-7,39,"woodLight"),u(e+23,a-5,10,9,"wood"),u(e+23,a-5,8,7,"ink"),n(e+15,a-5,17,9,"ink"),n(e+16,a-1,14,4,"orange"),n(e+19,a-3,8,6,"gold"),i(e+1,a+5,45,8,"oak"),o==="oven"?B(e+40,a+4,"gold"):v(e+52,a+3,"clay");return;case"cart":case"press":if(y(),o==="cart"){i(e+5,a-14,53,13,"woodLight");for(let r=0;r<6;r++)i(e+6+r*8,a-19-r%3,10,6,r%2?"clay":s);for(const r of[13,47])u(e+r,a+6,9,9,"outline"),u(e+r,a+6,8,8,"wood"),u(e+r,a+6,6,6,"pale"),n(e+r-7,a+5,15,2,"wood"),n(e+r-1,a-1,2,15,"wood"),u(e+r,a+6,2,2,"gold")}else i(e+6,a-15,30,12,"oak"),i(e+11,a-29,5,16,"wood"),i(e+6,a-29,42,6,"woodLight"),i(e+22,a-25,8,12,"wood"),k(9,e+40,a-19);return;case"hive":case"dye":for(let r=0;r<2;r++){const h=e+18+28*r,l=a+7-r*6;i(h-12,l-18,25,23,"wood");for(let m=0;m<4;m++)i(h-11,l-17+m*5,23,6,o==="dye"?"oak":"gold");o==="dye"?(u(h,l-16,12,4,"outline"),u(h,l-16,10,3,r?"rose":"blue"),n(h-4,l-16,10,12,r?"pink":"sky"),T(h-4,l-7,10,"linen")):(i(h-14,l-20,29,6,"clay"),n(h-4,l-2,9,4,"umber"),k(10,h+3,l-9))}return;case"library":case"post":case"cabinet":i(e+6,a-25,52,36,"wood"),i(e+4,a-27,56,6,"woodLight");for(let r=0;r<2;r++){const h=a-20+r*14;if(i(e+8,h,48,14,"umber"),o==="library")C(e+11,h+12,10);else for(let l=0;l<4;l++){const m=e+10+l*11;o==="post"?(i(m,h+3,11,9,"linen"),n(m+4,h+5,3,3,"brick")):(i(m,h+1,12,12,l%2?s:"oak"),n(m+5,h+6,3,2,"gold"))}}k(o==="post"?8:9,e+43,a-2);return;case"glass":i(e+5,a-20,54,31,"sky"),i(e+4,a-23,56,6,"pine");for(let r=0;r<8;r++)n(e+9+r*6,a-18,2,26,"foam"),r%2===0&&n(e+8+r*6,a-18,2,28,"pine");for(let r=0;r<3;r++)M(e+16+r*15,a+7,6+r%2*3);i(e+2,a+6,60,7,"oak");return;case"lantern":z(e+4,f-5,56,s);for(let r=0;r<3;r++){const h=e+16+r*16,l=a-16-r%2*6;n(h,a-27,1,14,"umber"),i(h-6,l,13,18,"wood"),i(h-5,l+1,11,13,c?"yellow":"gold"),n(h-1,l+1,3,12,c?"linen":"paper"),n(h-1,l+17,3,5,"brick")}return;case"chest":i(e+8,a-19,48,33,"wood"),i(e+6,a-19,52,13,"woodLight");for(const r of[13,45])i(e+r,a-18,5,31,"gold");i(e+26,a-10,11,12,"gold"),n(e+30,a-6,3,5,"wood"),k(8,e+46,a-3)}}const et=[31599,11415,29671,29647,23497,31183,31215,29257,31727,31695];function Pt(t,e,a,o,s){const d=String(o);t.edge(e,a,13,9,s),t.line(e+1,a+1,11,"oak");for(let g=0;g<d.length;g++){const p=et[d[g]];for(let n=0;n<15;n++)p&1<<14-n&&t.box(e+(d.length===1?5:3)+g*4+n%3,a+2+Math.floor(n/3),1,1,"linen")}}export{Tt as $,yt as A,we as B,pt as C,Wt as D,it as E,ue as F,ht as G,dt as H,ft as I,ye as J,lt as K,K as L,wt as M,bt as N,vt as O,de as P,jt as Q,he as R,Nt as S,Ce as T,at as U,Ot as V,Ct as W,Mt as X,St as Y,qt as Z,H as _,j as a,Lt as a0,$ as a1,$e as a2,zt as a3,Ft as a4,re as a5,L as a6,Fe as a7,Pt as a8,_ as a9,ie as aa,le as ab,se as ac,rt as ad,nt as ae,A as af,At as ag,ct as ah,Ye as ai,It as aj,mt as ak,gt as al,Xe as b,J as c,Y as d,ot as e,Ie as f,V as g,kt as h,Be as i,Ze as j,pe as k,Bt as l,xe as m,Ge as n,Z as o,me as p,ut as q,Qe as r,N as s,R as t,Re as u,Ve as v,Pe as w,st as x,be as y,ge as z};
