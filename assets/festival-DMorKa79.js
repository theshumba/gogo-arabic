import{n as c,s as je,l as $,p as Me,v as xe,d as qe,h as He,w as U,f as Oe}from"./town-BJ7LA7G5.js";const De=[["Acacia","0123",[0,1,-2,2],"commons","pine","shade bench pergola hive","steps"],["Amber","2130",[-2,-1,3,-2],"fan","oak","lantern cabinet hive cart","terrace"],["Apricot","1302",[2,-3,1,3],"grove","clay","press trees trays pergola","terrace"],["Blue Tile","3210",[-2,2,2,-2],"pool","blue","mosaic well bath tiles","canal"],["Bread","0231",[1,-2,-1,3],"cross","brick","oven grain trays cart","steps"],["Caravan","1023",[-3,3,-3,2],"commons","wood","cart canopy water chest","court"],["Cedar","3021",[3,2,1,-1],"grove","pine","saw bench library shade","steps"],["Clay","3201",[2,2,-3,-2],"pool","clay","jugs bath kiln well","canal"],["Copper","2013",[0,-3,2,0],"fan","brick","lantern trays cabinet canopy","court"],["Date","1032",[-2,3,2,-2],"grove","oak","dates cart water trees","court"],["Dove","3012",[1,-3,-2,1],"cross","navy","post shade cart water","steps"],["Fig","1320",[2,1,-2,-3],"commons","plum","trees oven jars press","terrace"],["Garden","3120",[-2,0,2,1],"pool","leaf","glass pergola hive well","canal"],["Indigo","2301",[3,-3,0,-1],"cross","navy","loom dye bath canopy","canal"],["Jasmine","0312",[2,3,-2,-2],"grove","turquoise","pergola jugs shade glass","terrace"],["Lemon","3102",[-3,1,1,-2],"fan","pine","citrus press tea jars","steps"],["Mint","1203",[-1,-2,2,3],"pool","turquoise","tea glass bath shade","canal"],["Olive","2031",[3,2,1,-3],"cross","pine","jars trees press cart","court"],["Orange","1230",[-2,3,3,-3],"grove","brick","trays tea citrus pergola","court"],["Palm","0132",[-3,-1,2,1],"commons","leaf","bench dates saw shade","canal"],["Paper","2103",[1,-2,-1,2],"cross","plum","library post cabinet chest","steps"],["Reed","0321",[0,3,0,-3],"pool","blue","water loom well bath","canal"],["Rose","2310",[2,-1,-3,3],"fan","rose","hive glass jars shade","terrace"],["Salt","3210",[3,-3,-2,2],"commons","navy","salt cart trays well","court"],["Silk","0213",[-1,2,-1,3],"fan","plum","canopy loom dye mosaic","steps"]],G=De.map(([e,t,a,o,r,s,u])=>({name:e,order:t,offsets:a,paving:o,tone:r,marks:s.split(" "),grade:u})),ne=(e,t=0)=>{const{order:a,offsets:o}=G[t],r=a.indexOf(String(e));return[18+41*(r%2)+o[r],13+20*Math.floor(r/2)+ +(o[r]<0)]};function Se(e,t){const a=e%5,{grade:o}=t,r={steps:[0,-1,0,-1,0],court:[1,0,-1,0,1],canal:[-1,0,1,0,-1],terrace:[1,1,0,-1,-1]}[o],s=e%10>=5;return[1+7*a+(s?41:0),(e<10?7:27)+r[s?4-a:a]]}function ze(e,t,a){return a.grade!=="canal"||e<39||e>40?null:[4,5,12,13,14,23,24,29,30,34,35,36,41].includes(t)?"bridge":t>=16&&t<=21?"square":"channel"}const Ee=[[[-5,1],[-2,3],[2,2],[5,4],[8,1]],[[-7,3],[-4,1],[-2,4],[3,1],[6,3]],[[-8,2],[-3,2],[2,4],[4,2],[7,1]],[[-5,3],[-2,1],[2,2],[5,1],[8,3]]],I=80,he=44,m=(e,t)=>e+I*t,ie=e=>[e%I,Math.floor(e/I)],z={left:-1,right:1,up:-I,down:I},lt=e=>Object.keys(z).find(t=>z[t]===e),X=(e,t=e.id)=>Me(t,e.day,e.period),le=e=>c.slice(e*20,e*20+20),de=[{name:"Breakfast cart",stock:[1,0],hours:[0,1]},{name:"The cool jug",stock:[7,3],hours:[1,2]},{name:"Cloth and paper",stock:[5,6],hours:[0,2]},{name:"The garden basket",stock:[4,2],hours:[0,1]}],ce=(e,t)=>X(e,t)===0,Be=(e,t)=>de[t].hours.includes(e.period),C=new Map;function P(e,t=c[e.id].lane){const a=e.designs[t]??{},o=[0,1,2].includes(a.style)?a.style:t%3,r=[0,1,2].includes(a.trim)?a.trim:t%3,s=[t,e.day%4,e.period,o,r].join("/");if(C.has(s))return C.get(s);const u=new Set,n=[];for(let h=1;h<he-1;h++)for(let l=1;l<I-1;l++)u.add(m(l,h));function i(h,l,d,f,g=1,b=1,W=0,q=0){const S=m(d+q,f),k={key:h+l,type:h,id:l,x:d,y:f,w:g,h:b,variant:W,pos:S};n.push(k);for(let H=1-b;H<=0;H++)for(let A=0;A<g;A++)u.delete(m(d+A,f+H));return k}const v=le(t),y=G[t];for(let h=1;h<he-1;h++)for(const l of[39,40])ze(l,h,y)==="channel"&&u.delete(m(l,h));const w=v.map((h,l)=>{const[d,f]=Se(l,y),g=(l+o+(l>=10?t%2:0)+Math.floor(l/5))%3,b=g===1?2:1;return i("house",h.id,d,f,g===0?5:g===1?7:6,g===1?7:g===2?8:5,g,b)}),M=[];for(const h of[0,1,2,3]){const[l,d]=ne(h,t),f=y.order.indexOf(String(h)),g=y.marks[f],b=Ee[(t+f+h)%4],W=i("shop",h,l-1,d,3,3,h,1),S=v.filter(O=>X(e,O.id)===h).map((O,re)=>i("person",O.id,l+b[re][0],d+b[re][1],1,1,h)),k=(f+t+Math.floor(t/6))%6,H=[[4,-6,[-11],[-7,2],9,[-11,10]],[-7,4,[8],[-3,7],-11,[9,-11]],[3,-5,[-10,9],[-6,7],-11,[9,-13]],[-9,5,[10],[-5,3],-11,[9,-13]],[5,-6,[-11,10],[-7,4],-11,[9,-13]],[-6,3,[-11],[-7,6],9,[-11,8]]][k],[A,B,F,te,Ae,ae]=H;M.push({name:je[h],people:S,counter:W,mark:g,lamps:te,plan:k});for(const O of F)i("palm",n.length,l+O,d,3,4);i("mark",h,l+A,d,4,3,g),i("shelf",h,l+B,d,3,1,h);for(const O of te)i("lamp",n.length,l+O,d-1,1,2);i("planter",n.length,l+ae[0],d+3,3,1,r),i("bench",n.length,l+Ae,d+3,3,1),(k===0||k===1||k===5)&&i("planter",n.length,l+ae[1],d,3,1,r);const R=f%2?42:1,oe=R+32;l-R>17?(i("mark",n.length,R,d+2,4,3,y.marks[(f+1)%4]),i("planter",n.length,R+1,d-2,3,1,r)):(i("mark",n.length,oe-2,d+2,4,3,y.marks[(f+3)%4]),i("planter",n.length,oe-2,d-2,3,1,r))}const x=i("project",t,37,19,5,3,t%5,2);for(const h of[6,15,25,36])for(const l of[36,41])i("lamp",n.length,l,h,1,2);for(const h of[36,41])for(const l of[3,21,32,41])i("planter",n.length,h,l,1,1,r);for(const h of[2,12,22,32,45,55,65,75])y.paving==="grove"||h%2===0?i("palm",n.length,h,41,3,3):i("mark",n.length,h,41,4,3,y.marks[(h-45)/10]),i("planter",n.length,h,42,3,1,r);n.sort((h,l)=>h.y-l.y||h.x-l.x);const L=Object.fromEntries(n.map(h=>[h.key,h])),E=new Set([x.pos+I]),V=Object.values(z);for(const h of E)for(const l of V)u.has(h+l)&&E.add(h+l);const _={key:s,lane:t,district:y,name:$[t],trim:r,open:E,objects:n,byKey:L,project:x,groups:M,houses:w};return C.size>16&&C.clear(),C.set(s,_),_}function dt(e,t=e.id){const[a,o]=ne(X(e,t),c[t].lane);return m(a,o+3)}const ct=e=>["person","house","shop","project","lamp","palm","bench","mark","shelf","planter"].includes(e?.type);function ue(e){if(e.type==="person")return Object.values(z).map(a=>e.pos+a);if(["house","shop","project"].includes(e.type))return[e.pos+I];const t=[];for(let a=0;a<e.w;a++)t.push(m(e.x+a,e.y+1));for(let a=0;a<e.h;a++)t.push(m(e.x-1,e.y-a),m(e.x+e.w,e.y-a));return t}const J=(e,t)=>!!e&&ue(e).includes(t);function se(e,t,a){if(!e.open.has(t))return null;const o=typeof a=="number"?[a]:a?ue(a):[];if(!o.some(u=>e.open.has(u)))return null;const r=[t],s=new Map([[t,null]]);for(const u of r){if(o.includes(u)){const n=[];for(let i=u;i!==t;i=s.get(i))n.unshift(i);return n}for(const n of Object.values(z)){const i=u+n;e.open.has(i)&&!s.has(i)&&(s.set(i,u),r.push(i))}}return null}function Fe(e,t,a){const o=c[t];if(!o||c[e.id].lane!==o.lane)return!1;const r=P(e);return r.open.has(a)&&J(r.byKey["person"+t],a)}const fe={shade:["zill","The bench stays in shade while the queue moves."],pergola:["zahra","The gardener trained flowers along the crossbeam."],canopy:["qumash","The striped cloth screens the shop from afternoon sun."],trees:["shajara","These fruit trees share a narrow bed."],citrus:["shajara","The citrus trees have fruit at picking height."],dates:["tamr","The first dates are in a basket under the palms."],jars:["jarra","This glazed jar has a band around its middle."],jugs:["jarra","The potter set the small jars in front."],tea:["shay","Tea is ready for the late shift."],trays:["siniyya","The trays sit in a row so everyone can reach."],well:["bir","The central rope lowers the bucket into the well."],water:["maa","Water flows into a shallow trough."],bath:["hawd","The potters use this basin before they head home."],mosaic:["rasm","This drawing turned into a mosaic."],tiles:["jidar","The blue wall has a chequered border."],loom:["nawl","The loom has a strip of unfinished cloth."],bench:["maqad","A long seat leaves room for friends."],saw:["lawh","The carpenter kept a short plank for the bench."],grain:["qamh","A sample of wheat waits for the miller."],salt:["milh","The salt is ready to pack."],oven:["furn","The oven has a tray at its side."],kiln:["tin","Clay becomes pottery in this kiln."],cart:["araba","A cart is ready for the market run."],press:["mikbas","The fruit growers share this press."],hive:["asal","This is where the bees make honey. Watch from here."],dye:["sibgh","The weaver compares two samples of dye."],library:["kitab","Pick a book from either shelf."],post:["palaceChanceryMail","The mail is sorted by destination."],cabinet:["sunduq","Each little box holds a repair job."],glass:["nabta","A glass panel protects the youngest plant."],lantern:["fanus","Each lantern hangs at a slightly different height."],chest:["sunduq","The big box keeps travelling bundles dry."],lamp:["misbah","The lamp marks one end of the row of flags."],palm:["nakhla","This palm tree shades the market."],flowers:["zahra","The border is in bloom."],pots:["jarra","These jars are waiting for the fair."],baskets:["tamr","The neighbours share dates at the gate."],breakfast:["khubz","Bread for the morning rush."],parcel:["salla","The first basket of dates has arrived."],stallbooks:["kitab","Each book has its own ribbon."],raised:["zahra","A flower for the plant exchange."],house:["bab","The number marks a household door."],project:["khutta","The local plan changes as the neighbours contribute."],counter:["araba","Bread and dates are at the breakfast cart."],jug:["maa","Water is on the second shelf."],cloth:["qumash","Ask for a length of cloth here."],garden:["asal","The apiary sends honey to this stall."]},Ce=[...new Set(Object.values(fe).map(e=>e[0]))];function we(e){const t=e.type==="mark"?e.variant:e.type==="planter"?["flowers","pots","baskets"][e.variant]:e.type==="shelf"?["breakfast","parcel","stallbooks","raised"][e.variant]:e.type==="shop"?["counter","jug","cloth","garden"][e.id]:e.type,a=fe[t];return a?{word:a[0],line:a[1]}:null}const ut=e=>Ce.filter(t=>Number.isInteger(e.civic?.words?.[t]?.day));function ft(e,t,a){const o=we(t);if(!o||e.civic?.words?.[o.word])return e;const r={...e.civic?.words,[o.word]:{day:e.day,lane:a}};return{...e,civic:{...e.civic,words:r}}}const N=[["Shade at the well","The queue for water stands in the sun. Where should we begin?","Bench under the acacia","maqad","I have room for a seat beside the well.","Neighbours rest beneath the spreading branches.","Striped shade cloth","qumash","We can sew three panels into one canopy.","The bright awning reaches the end of the queue."],["Evening crossing","After dark the little crossing disappears. What would help?","Lantern post","fanus","There is a post at the turn that could hold it.","A row of amber lamps marks the turn.","A map at the corner","kharita","My family knows the short way from the old gate.","The crossing map has two routes home."],["Fruit for the journey","Our softest fruit bruises on the trip to market. What should we try?","A shallow basket","salla","The top layer can sit in a separate basket.","Two shallow baskets ride side by side.","Cotton lining","qutn","We have clean offcuts for the empty spaces.","A soft lining protects the ripe fruit."],["The blue wall","The long courtyard wall is bare. What belongs on it?","A tile drawing","rasm","I kept a sketch of the old fountain.","A blue fountain runs across the tiles.","A painted border","sibgh","There is enough colour left for one long line.","A bright border frames the courtyard."],["Neighbourhood oven","Our oven could feed more people at breakfast. Which job comes first?","A shared tray","siniyya","Pass it through the side window when the loaves are ready.","Hot rolls travel on a shared tray.","The flour shelf","tahin","We can keep the flour close to the mixing table.","The morning crew finds a full shelf."],["Travellers’ stop","Visitors put their bundles down in the road. How can we help?","A luggage cart","araba","There is room for wheels beside the inn.","The cart carries heavy bags through the gate.","A storage box","sunduq","We can label one box for each party.","Numbered boxes keep the path clear."],["Reading porch","The school wants a place to read after class. What would you bring?","A plank for the shelf","lawh","I saved a straight board for the reading porch.","A low shelf holds the first books.","A cushion for the reader","wisada","We can make a long seat from spare cushions.","The story circle meets on cushions."],["A public washstand","The potters carry water all the way home. What can we share?","A basin","hawd","We can set the basin at a useful height.","Clean water collects in the tiled basin.","A spare towel","minshafa","I can arrange a fresh towel for each shift.","A dry rail holds folded towels."],["The repair counter","People wait for repairs without knowing who came first. What might work?","A register","sijill","I can keep the jobs in the order they arrive.","A ledger records each item on arrival.","A label for each tool","adah","I can draw a tag for each tool we take in.","Marked baskets keep the repairs in order."],["Harvest table","The pickers finish at different times. How shall we share lunch?","Plates for the late shift","tabaq","We will set a plate aside before we start.","A covered place waits for every picker.","A pot of lentils","adas","A second pot can stay warm for the last crew.","Everyone returns to a warm meal."],["A quiet lookout","Our bird watchers need a place to write. What do they need most?","Field notebook","daftar","We will keep it on a string under the roof.","Visitors add their sightings to one notebook.","Reed mat","hasir","A soft mat will keep footsteps quiet.","The lookout has a quiet place to sit."],["A fruit stall","A second fig harvest needs a place at the market. Where should we start?","A set of scales","mizan","I can check each basket at the stall.","The stall displays the weight of each basket.","A cloth bag","haqiba","We could collect the empty bags each afternoon.","The stall lends out bags and takes them back."],["The growing beds","Our first shared bed has space for another row. What shall we do?","Sow a seed","badhra","I can ask each household for one seed.","A long line of seedlings reaches the gate.","Refresh the soil","turab","We have a cart ready for fresh soil.","The new bed is ready for planting."],["A teaching loom","Our new class has a loom and little else. Which sample would you send?","A strip of wool","suf","The thick strand shows each crossing clearly.","Wool samples hang beside the lesson board.","A sample of dye","sibgh","We can show how one thread changes colour.","A shaded chart hangs above the loom."],["Scented gateway","A bare frame stands at the end of our lane. What belongs there?","A flower","zahra","A potted climber will reach the rail.","A jasmine vine curls over the gate.","A curtain","sitar","I have a light fabric for the afternoon sun.","The breeze lifts a flowered curtain."],["The drink stand","There is fruit to spare at the stand. What can we offer visitors?","A water jug","jarra","I can fill it from the cool store.","A fresh jug waits beside the fruit.","A honey pot","asal","We will serve the honey on the side.","Visitors can sweeten their own cups."],["Tea in the yard","The mint growers invited everyone for a break. What are we missing?","A tray of tea","shay","We have enough mint for two fresh pots.","Tea reaches the shaded corner of the yard.","A spoon for each cup","milaqa","I found a spare set in the family cupboard.","The tray holds a spoon for every visitor."],["New press day","The olive growers want to show how the press works. Which exhibit comes first?","The first oil","zayt","We will set out a small bottle from each pressing.","Visitors compare the colour of the oil.","A working handle","miqbad","I kept the handle from our old press.","A demonstration model stands near the gate."],["Orchard orders","Orders get mixed up at the orange market. Which sign should go up?","A parcel sign","tard","I can mark a shelf for collections.","Wrapped parcels wait on the collection shelf.","A sign for the cart","araba","I can mark the loading entrance by the gate.","The cart has a clear bay at the entrance."],["Rest in the grove","The long walk to the grove needs a rest stop. What could we offer?","A cup of water","maa","We will keep a fresh supply by the path.","A cool water stand opens at the bend.","A seat in the shade","maqad","We can build it around the tallest palm.","A curved seat surrounds the palm."],["Town archive","The stationers have offered us a corner. Which record shall we keep?","A household book","kitab","Each family could add a page of its own.","The family book fills a whole shelf.","A street map","kharita","I have a drawing of the paths before the bridge.","The old map hangs beside a new one."],["Ferry landing","A queue forms at the first ferry. What would make the wait easier?","A covered shelter","malja","A reed roof can go up before the next crossing.","The shelter keeps the waiting bench dry.","A timetable","jadwal","The boat crews agreed to post the next sailing.","A timetable hangs above the landing."],["Flower exchange","People bring cuttings to share. How should we display them?","A basket for cuttings","salla","The gardeners can sort the cuttings by colour.","Woven baskets display each colour.","A picture of each flower","rasm","I can sketch the plants when they are in bloom.","Picture cards show the flowers in full bloom."],["The store gate","The porters need a place to count the bags. What should go beside the gate?","A loading platform","khashab","There is wood for a raised platform by the wall.","The platform keeps each load clear of the floor.","A marked sack","kis","We can show the usual size beside the register.","A sample sack helps newcomers judge the load."],["The mending table","The weaving hall has offered a corner for small repairs. What shall we put there?","A patch","ruqaa","The offcuts can be sorted into a sample book.","A book of patches opens on the table.","A sewing needle","ibra","I can make a covered case for the sewing things.","A needle case and thread are ready for the next repair."]].map(([e,t,...a])=>({title:e,problem:t,choices:[0,1].map(o=>({name:a[o*4],word:a[o*4+1],answer:a[o*4+2],ending:a[o*4+3]}))})),Ne={Baker:`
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
`},Pe=Object.fromEntries(Object.entries(Ne).map(([e,t])=>[e,t.trim().split(`
`).map(a=>a.split("|"))])),Ye=e=>Pe[e.job][e.lane*2+ +(e.id%20>=10)],Le={Baker:`khubz|Did he recognise his own loaf?|He wanted to take the bread home whole and show both hands to Mum.
waraqa|Where did you look first?|Between the pages of her atlas. She kept every important sheet of paper under Egypt.
color_yellow|Why yellow?|Dad thought of the sun. I thought of the yellow cart we chased after school.
madrasa|Which crust came first?|The twisted end. If I ate slowly I could save the middle for school.
ajin|Did anyone mind the leaks?|My cousins argued over the sticky bit of dough stuck to the tray.
adad|What came after twelve?|I got stuck on thirteen. For weeks I just called that number the spare.
color_blue|Did the mark wash out?|Most of it. My sister stitched a little blue boat over what was left.
fatur|Who arrived for breakfast first?|The cobbler came for breakfast still fastening his sandals. He held the door for everyone after him.
khatam|How big was your first ring?|Small enough to wear as a ring all the way to the oven.
daqiq|What did the old store smell like?|Dry flour and the oranges the clerk used to peel at lunch.
saqf|What do you miss about the canvas?|On a rainy night the roof sounded like a room full of pencils.
sahil|What made that loaf so memorable?|The label. My own street name in the handwriting of somebody on the coast.
tawila|How did two of you manage?|One held up an end above the table and the other tried not to laugh.
siniyya|Where did you put the hot things?|I took every tray next door. They got first pick of the rolls.
num_2|What did the potter say?|He lined up the pieces and said I now had two very small roofs.
sakhra|Who got first turn on the stone?|Whoever woke up with the key. The rock itself belonged to everybody.
udhun|Can you describe that sound?|A soft knock, as if someone tiny was just the other side of my ear.
shay|Did the scales come with anything else?|One last leaf of tea and a list of what everybody owed. All crossed out.
tamr|Whose idea was that filling?|Mine. I was sick of sorting the dates and wanted to hide the wrinkled ones.
nakhla|Why the picker?|From the palm tree she could see when our chimney started smoking. She always waved.
bab|Where did the dove point?|Right at the barber’s door. For a while he handed out our menus.
intizar|How did you pass the time?|I got good at waiting. There are forty little stars in the ceiling border.
zill|Did the whole yard fit under one tree?|Just. By noon we all sat elbow to elbow in the shade.
furn|Who opened the door that day?|I did. We aired out the oven and spent the rest of the morning making sandwiches.
alama|Which herb meant home?|Mint was the mark for ours. I still look for it when I buy bread elsewhere.
maa|How much did she think she used?|She said the water stopped when the bowl started moving with her hand.
suq|What did you keep in the pocket?|A map of the market. I had circled every stall that gave samples.
tul|Did you measure it?|The length of one counter and one extremely proud apprentice.
nafidha|Did the scent come through the kitchen?|Yes, even with the window shut. I used to find petals in my apron pocket.
kitab|Could you really stop after one page?|Once I finished a whole book. That was a very late supper.
tabaq|What did you put in the dents?|A spoonful of cream. Only one made it as far as my own plate.
hulw|Which did you bake first?|Always the sweet buns. One onion bun by mistake was enough.
istiraha|Why were those breaks so good?|It was the one pause when our quietest baker would do impressions of us.
sham|Did you keep the first delivery slip?|I did until the wax met the sunny end of my windowsill.
minshafa|Was the second layer necessary?|The outer towel was for the journey. The inner one became our tablecloth.
fajr|Who finally turned up?|At dawn my mother came to make sure I had brought a coat.
shita|How did you pass that long winter?|We tried peeling in one piece. By winter’s end I could do it with company watching.
hissa|Why the smallest one?|It was the only portion she could finish before our brother asked for a bite.
kursi|What else did you borrow?|A chair for the first customer. She stayed for three hours.
khubz|How did you hear him coming?|The lid squeaked at every step. We could hear our bread coming round the corner.
lifafa|What was the worst fit?|A wrapper so generous the customer thought I had forgotten the bun.
waraqa|Which page do you open most?|The very first sheet of paper. My first order was for a single roll.
hasad|Did everyone stop for lunch together?|For the harvest we ate in shifts. I took the last one by the water.
hafa|Did anybody see it fall?|Only me. I sat on the edge of the step and had a very early lunch.
zahra|Which petal would come loose first?|The middle one. Each flower turned into a little crown.
ataba|Who used the stool most?|My nephew planted it at the threshold and appointed himself the greeter.
makhzan|What finally gave the sacks away?|I found the two labels back in the storehouse, neatly pinned to the wall.
dirham|What did you buy with your first coin?|I spent a dirham coin on a notebook to keep track of the rest.
khutwa|Was anybody there to help?|A whole weaving class. Each person gathered the buns from one step.
khatt|What made you try another pattern?|A child called the line a closed book and asked me to open one.`,Weaver:`shajara|When did you first notice the shapes?|At lunch. The tree laid a perfect pattern over my plain white sleeves.
nawl|How did you get it round the bend?|We had to unload the loom twice. The second time we carried it the rest of the way.
dhahab|Where did you find such fine gold?|It only looked like gold. My brother unwound an old tassel for me.
ghurub|When did you know to stop?|Long before sunset the dark red thread would vanish against my sleeves.
lawn|Was the skin or the flesh harder?|The skin. The colour changes every time I turn the fruit.
murabba|What happened to the lunch cloth?|I keep one square in my workbox. There’s still a little olive stain.
color_blue|How did you remember the tile design?|I counted blue corners on the way to market and repeated the count all the way back.
masar|Where did the pattern end up?|It wanders like the path to the well. I know every bend by heart.
khiyata|Who showed you the first stitch?|The baker’s eldest. We traded an hour of sewing for help sweeping up.
khubz|How tight was it?|I had to serve the bread in its little jacket.
waqfa|Did anyone travel the whole route?|My cousin took that belt from a stop by the mill right through to the sea.
khayma|What colour were the patches?|Everything we had. At noon the tent looked like a basket of fruit.
itar|Could anybody else hear that corner?|Everyone. You could hear the frame complain halfway down the lane.
khayt|How did you tell the shades apart?|I tied a sample of each thread to the outside handle.
jarra|Why did they need a flat cloth?|They wanted to set a jar anywhere without having to hunt for level ground.
adad|What did you do with all the beads?|My niece learnt to write a new number every time I filled a string.
huzma|Did you try straightening it?|I took the whole bundle to the metal shop to ask how to do it again.
siniyya|Which colour did the metalworkers choose?|Dark plum. You can see every curve of a tray against it.
katif|How did you know it was wearing out?|I kept finding short pieces of straw on my shoulder.
wishah|Does your cousin still wear it?|On a wrist now. The scarf fits twice round with room for a knot.
khayt|Did you see where it went?|Over the roof. I watched a bright thread travel across a clear sky.
qumash|Was the shawl still white at noon?|On one side. I showed visitors both sides of the cloth for comparison.
zill|What kept you under the fig tree all day?|First the shade, then a leaf with a different pattern on each side.
naaim|Which lining did the growers like?|A smooth lining with pale stripes. It made counting the figs much easier.
hadiqa|What would you take into the garden?|A little frame and my knitting bag. Everything else I need grows in the garden.
color_green|How did you find the loose end?|My brother sat on it. A very long green line followed him home.
muqarana|Did you choose one shade in the end?|I made a comparison strip. Three neighbours asked to buy the strip itself.
waad|Why did they ask about your sleeve?|I had made a promise to show how a crooked line became a flower.
bawwaba|What happened to the jasmine?|A little sprig came home with me. I put it in water by our gate.
shams|How could you tell it was too fine?|I could count the buttons on my coat by the spots of sun coming through.
muthallath|What shape came off the frame?|A lemon with one corner like a triangle. My father called it a very fresh idea.
tayya|Where did you put the opening?|Inside the top fold. The fruit pickers gave me a pocketful of peels in thanks.
maa|How did she get the mint to market?|She kept a cup of water beside the bundles and a cloth over the top.
adad|What did you tell the child?|Every number has a place in the cloth. We counted the next row together.
tariq|Why travel so far for spools?|I met my oldest friend on that road. We still walk it just for the company.
hafa|Who needed the trapdoor most often?|The grocer. He got very good at flipping the edge of the rug with his foot.
ilan|What did the pennants say?|The announcement was all colour. You could find the oranges from three streets away.
rizma|Where did the parcel turn up?|My aunt found the packet holding a very wobbly table steady.
kursi|Who tried the first seat?|I did. For a long minute I sat in a chair with my knees beside my ears.
saqf|Why sketch it from below?|Through the roof I could see which gaps let in the morning light.
waraqa|How did the paper feel?|Like holding a tiny wet blanket. I kept my first sheet of paper flat for a month.
kitab|What did you use for a weight?|Another book. That solution lasted until somebody wanted to read.
thaman|What did the first reed mat cost?|The price of a walk along the bank and a long afternoon in the shade.
qarib|How did you try out your idea?|We sat in his small boat while it was still on the sand.
zahra|Did your grandmother recognise the rose?|She knew the flower by its missing petal. She had run out of red thread.
uqda|What made you show the back?|A younger weaver wanted to see the knot that held the colours together.
qumash|Which part wore through first?|A curved line through the cloth exactly the width of a basket handle.
battaniya|Did you take turns with the warm side?|We drew a line down the blanket. Every morning it had moved.
nasij|What surprised you about silk?|I had never seen a textile change so much just by turning towards a window.
ism|What name did your father paint?|My own name, very large. He left a little space for whatever came next.`,Courier:`shajara|Did you ever take a different street?|Once. I missed the boy who did his sums under that tree.
risala|How did the first letter get a reply?|The family wrote on the back of the letter and handed it straight back to me.
bab|How did you find the right yellow door?|The sender remembered a loose handle. Just one door had a handle tied on with string.
sham|What did your father’s stamp leave behind?|A little wave in the wax, left over from his days on the coast.
tall|Was the climb the hard part?|Coming down the hill, I could hear each apricot roll to the front.
lifafa|Was the address easy to read?|I had to turn the wrapper round twice to follow the road.
jidar|Did you still turn left that day?|No. I went right round the town and came back to the same wall.
ubur|What took you across the third time?|My hat. A little girl had been holding it up at the crossing for ten minutes.
daqiq|Who noticed you were late?|The baker was sitting on the step with an empty scoop in each hand, waiting for flour.
khubz|Were there enough loaves for everyone?|One messenger was away. We took the spare bread to his grandparents.
bawwaba|Did you count on your own?|My sister watched one side of the gate. We were astonished when our counts matched.
intizar|Where did those letters end up?|A row of shelves beside my desk. One spent a whole winter waiting for its owner.
masar|What did your sister point out first?|A flat stone near the path where we could put down our bags.
lawh|Did you carry it all the way back?|We gave the plank a grand tour. The children labelled both ends with the address.
haqiba|How did you balance that jug?|The jug rode in my arms and a neighbour carried the bag.
qumash|Do you still use that coat?|One pocket of the cloth lining still holds my lunch money.
dirham|Where was the missing coin?|A dirham coin had rolled inside the fold of the note itself.
khalf|What was so hard about that street?|I could never think of it as a street. It was just the space behind the shop.
tamr|Did you get any dates for yourself?|Every door sent me off with a handful of dates. I could hardly lift my satchel.
ghadaa|What did the grower pack the first time?|A cheese roll and two pears. Lunch tasted better when I could sit down for it.
risala|What did the family write about the dove?|The letter gave the bird’s name, its colour and a drawing of their rooftop.
bard|How long did you wait for an answer?|Until the cold crept through my coat. I could hear everyone choosing the last word.
kitab|What did you think of the leaf?|It looked like a map of the whole town folded into a book.
tawsil|Why keep sending an empty basket?|Two cousins took turns delivering lunch. My job was to bring the basket home.
rizma|Did the gardener tell you what was inside?|A packet of labels. The school planting club was coming after lunch.
sahib|How did you find who it belonged to?|The owner had written a reminder to collect a coat. The tailor knew the rest.
color_blue|Could anyone still read the writing?|The blue letters were hard work. The one written in brown ink stood out beautifully.
ribat|Who tied the ribbon in the first place?|An apprentice tired of walking to the corner to collect me. A very practical ribbon.
bab|What helps you find a door there?|The hinges. The last door on the right makes a noise like a kettle.
nabta|Which plant did the neighbour want?|A little sprig from the plant that shaded the courtyard of her old school.
hamidTaste|What happened when you opened that sack?|Even the dictionary smelled sour. The librarian called it our lemon edition.
kharita|How did you find the rest of the town?|I carried a pencil. The stall keeper added a street to my map at every visit.
shay|Why choose the busiest hour?|Everyone else was out delivering things. I could sit and drink tea by the window.
munataf|How far past the turn did you go?|To the next bend. The mint seller was there, just as surprised to see me.
shihna|What was the largest order that day?|A shipment for one kitchen filled the cart. I walked beside it counting the clinks.
nihaya|What did you do at the old stump?|I sat down. The end of my round was the beginning of a long lunch.
tabaq|Where else do you use that trick?|At home. I can fit a whole bag of oranges onto a single plate.
waraqa|Did you go back for the missing note?|Before I reached the corner a child came running with a sheet of paper held high.
zill|What did you do about the other half?|I stood right on the edge of the shade and turned each label towards the light.
bawwaba|Who came up with the baskets?|A grocer who was tired of opening the back gate with both arms full.
haqiba|Which draft did you take to the door?|I took my bag back to the writer. She combined the three into one sentence.
lawh|How did the paper sellers manage it?|We carried a light plank between us. We looked like two people moving a table.
rih|Did you ever find it on a still day?|I waited by a field for a breath of wind. A farmer kindly pointed instead.
shita|How did you finish your round?|I asked each customer where I usually went next. Best tour of the winter.
zahra|Did the petals keep their scent?|Even the empty box smelled like a flower on the way home.
fajr|How early did you start for the gardeners?|At dawn. For the first mile I could hear the town waking up behind me.
makhzan|What was the strangest mix-up?|A whole lorry of salt was due at a desk the size of a small storehouse window.
musaada|Who helped you set it straight?|Help arrived in the form of a porter and a much larger cart.
uqda|Did the customer manage to undo it?|We turned the knot over and found a tiny bow on the underside.
zaair|Did you know who was knocking?|I could tell one visitor by the pause between two knocks. My uncle always wore gloves.`,Gardener:`milaqa|Did the spoon go back to the kitchen?|No. My father put the spoon on a hook with the other garden tools.
nabta|What grew in that old bowl?|A mint plant so vigorous it hid the whole broken side.
shams|How did you tell your trays apart?|I knew the one nearest the sun was parsley. The others were a surprise.
color_yellow|What made you notice them?|In a whole street of grey stone there was one yellow spot at ankle height.
jidar|How did you notice the tree growing?|Every week its top leaf reached a different crack in the wall.
sayf|Who ate the most apricots?|My uncle claimed the title that summer. My little sister demanded a recount.
matar|Did the tiles ever do another job?|After the rain the children hopped from one to another on the way home.
adad|Who kept interrupting your count?|I did. I would see one weed and forget the number as soon as I bent down.
badhra|How did a baker choose what to grow?|A customer had left a seed in every envelope with her weekly order.
nafidha|Could customers see the tomatoes?|One fruit hung so low children could measure it against the bottom of the window.
rihla|Did your garden travel well?|It finished the journey greener than my coat and twice as heavy.
rizma|How many beans did you bring?|Six in the packet. I swapped two for a cup of soil.
bawwaba|How did you get through the gate?|I took the long route. The old gate had been leaning on a wall for years.
masar|Which spot could you recognise straight away?|A bend in the path with two round stones close together underfoot.
maa|Where was the nearest source of water?|The corner shop let me fill my jug with water while we traded news.
alama|Did the labels have words on them?|A tiny mark from the blue border, like a wave, meant the bed nearest the pond.
thaman|Was it an expensive watering can?|Half the price of a new one. The little dent is exactly where my thumb goes.
khutwa|How did you spot the shortcut?|A single muddy step on the clean stones gave the game away.
nakhla|How did that count change as you grew?|Between the gate and the first palm tree I went from twenty steps to eleven.
bayt|Did she remember which she planted first?|She could name the family in every house by looking at the palms.
sukun|What was your favourite time to sit there?|The quiet just before the bakers came through with their carts.
ghadaa|Who took the most parsley?|The school cook. For a week we all had something green with lunch.
sakhra|What did the root bring to light?|A flat red rock with a line across it, just like the ones by the water.
hissa|Who had that one fig?|We made a portion for everyone. My piece was about the size of a raindrop.
musaada|Did you ever ask for company?|I asked for help in the smallest writing on the tallest noticeboard. A mistake.
jarra|How did the seed change pots?|I turned the old jar upside down to check for a label. Out it rolled.
sibgh|What was it like behind the dye shop?|Each day the washing line changed colour. I loved the weeks of red dye.
ghurub|What could you see after dark?|After sunset the white flowers showed up first, then the pale edges of the path.
risala|Could you read any of the letter?|Only the date on the outside. I returned the letter on my next visit.
bayt|Which smell takes you back?|Damp stone and lemon leaves. That is the smell of our first house.
amud|Who lent you the pole?|The awning maker. She asked me to have the pole back before the sun reached her stall.
lawn|What did that marble look like?|The colour of a shallow pool with a single white stripe through it.
zill|Was the neighbour pleased about the mint?|He moved a chair into the shade and suggested we start serving tea.
shay|How did you sort them out in the end?|My aunt made three pots of tea. Even then we disagreed about the last two.
madrasa|Did your grandfather wait for you?|Every afternoon he met me at the school gate with two little baskets.
malja|Where did you go on wet days?|We took shelter under the fruit scales until somebody needed to weigh a crate.
rih|How strong was the breeze there?|A gust of wind once carried my hat all the way to the bakery steps.
khiyata|Did the gloves fit you?|A little sewing helped. Each finger was long enough to hide a bean at the end.
zill|When was it time for your lunch?|When the shade touched the blue pot by the well. My mother moved it once.
tariq|Where did all those leaves go?|Down the road to a weaver who made baskets with very clever lids.
lifafa|What fell out of the first packet?|A trail of peas. I found the wrapper when I got home.
kharita|What had changed most in forty years?|The map shows a little footpath where our whole tool shed stands now.
hafa|Who spotted the hidden edge first?|A child at just the right height to see a line of stones along the edge.
qadam|Did people manage to avoid the herbs?|They learnt to put a foot flat on each stone. You could smell every shortcut.
bab|How did you know it was the wrong entrance?|The owner opened the door to thank me and I had never seen him before.
num_2|Which roses kept their place?|Two pale ones from the first garden I ever tended on my own.
nafidha|Could you see anything through the glass?|Only the outline of the tallest tree. Every window looked like a cloudy morning.
turab|How long did that job take?|Three mornings. The last bucket of soil came with a tiny volunteer tomato.
ribat|Which scrap became your favourite tie?|A thin ribbon the exact colour of a lemon just before it ripens.
waad|What prompted that promise?|She had lent me her chair for the entire school fair. I owed her a promise and a cushion.`,Bookbinder:`kitab|Is that leaf still there?|I check every spring. That book has had one brown leaf for twelve years.
bayt|Which house filled its page first?|The smallest house. Six cousins brought me six versions of the same story.
shams|Could you tell what the cover used to be?|A patch under the label had never seen the sun. It was bright green.
kursi|How did guests share a single chair?|Visitors had the chair. I balanced on the steadiest dictionary.
hashiya|Which recipe got the stain?|A marginal note for plain rice now looks like part of the fruit chapter.
shamal|How far did that first crate get?|Three towns north, where my aunt insisted on signing every receipt herself.
madrasa|Whose was the blue design?|The school caretaker drew it while explaining fractions to my older brother.
khatt|How straight were those lines?|The first line followed the street perfectly. Unfortunately the street bends.
kitab|What did the baker’s other hand do?|It held a spoon the entire time we discussed the book.
tayya|What was the hardest fold to learn?|The last fold that holds everything without a tie. I bought a lot of bread.
musafir|Did you manage to put the pages in order?|The traveller had drawn the sunset at each stop. We followed the coastline.
haqiba|Where did you carry that large atlas?|It fitted nicely in my school bag once I took out my schoolwork.
ism|How did your father organise the box?|By the name of the first child in each family. He taught them all.
nijara|Why keep those shavings?|That little bag of curls smells of my first day in the carpentry shop.
qalam|Did you ever try to hide the line?|I put a pen at one end and told visitors I was still drawing it.
sayf|Which drawing took longest to file?|One that looked like a jug all summer. In September I turned it over and saw a lamp.
suq|Did anyone know what the clasp belonged to?|At the market three people claimed it for three different books.
adad|Where did the last sum go?|The final number went across the flap. You had to shut the book to check it.
tamr|How much did the pickers pay you?|A little money and a great many dates. I shared both with my sister.
qiraa|Which label gave you the most trouble?|Reading the longest one took me all morning. It named every field on the farm.
rasd|What did the neighbour write down?|Every observation began with the weather and ended with what she had for tea.
maktaba|How did the reader get home?|The librarian drew the route from the library on the back of a bookmark.
risala|Which letter always came out first?|A letter from the year the figs arrived a month early. Even the ink looked purple.
shajara|What happened in that first picture book?|A child measured a tree each year. In the last picture the child was taller.
rih|What gave the gardener most trouble?|The wind turned pages faster than he could finish a sentence.
khutta|Which symbol puzzled you longest?|A row of spoons on the plan. They turned out to be little trees.
color_blue|What did the stain look like?|A perfect blue copy of the neighbouring book’s title, backwards.
waad|How many samples did you expect?|When I made the promise I thought a dozen. Then the dyer brought a cart.
zahra|Did the flower still have any colour?|A trace of purple down one side. The paper had kept the shape of the flower.
iltiqa|What was their very first decision?|At the first meeting they agreed to spend less time deciding where to sit.
khiyata|How did the lemon orders help?|Every order had a neat line of dots. I treated them as a sewing pattern.
raff|Where did you keep that atlas?|On a little shelf of its own, lying down like a very grand guest.
shay|Do you remember what you were writing?|A list of things to keep away from my desk. Tea was the second item.
ism|What did you call the nameless recipe?|I left a space for the name and every cook supplied a different one.
waraqa|How did you check both sides?|The clerk held the sheet of paper up and we read a side each.
hikaya|What was the grower’s first sentence?|His story began with a description of the boots he wore on his first day.
alama|How did you choose that stamp?|The fruit seller gave it to me. Her mark was exactly the size of my thumb.
kitab|What did you put in that gap?|A book of very short walks. I could finish one before the kettle boiled.
nakhla|What did you write on the leaves?|The name of every palm tree in our grove. My cousins named them after teachers.
masar|What was missing from the torn part?|A bend in the path beside a well. I walked there with a pencil to check.
tibaa|How did you break the news to the printer?|I wrote a note about the printing and turned the page upside down before signing it.
hasaa|How thin was the finished notebook?|It fitted under a small pebble on the counter and still had space for a year of lists.
khayt|Which sleeve did you catch first?|My own. A red thread ran right from my elbow to the title page.
qarib|Where had the logbook been?|In a small boat with a very leaky basket of wet laundry.
rabiSeason|How did your mother date the roses?|She wrote the year and the first thing we had for breakfast that spring.
nihaya|Was the last page any help?|At the end was a list of every rose, with the grower’s address beside it.
nafidha|What could you see from that desk?|Through the window I saw each ship long before I had to write its name.
haml|Who counted the actual books?|I did, after carrying the same armful twice and getting two different answers.
khayt|What was on that last page?|A timetable. That thread held my entire school week together.
mushtarak|Why did the workshop need one copy?|It was a shared record. Every apprentice got one page to teach the next.`,Potter:`alama|What did the leaf leave behind?|A mark so clear I could count the little veins with my fingertip.
shajara|How did you choose where to set up?|I followed the shade of the tree and forgot to look at the ground.
shay|Have you used your teacher’s cup?|Once a week, for tea with my oldest pupil. She likes to turn it in the light.
lawn|How different was it from what you pictured?|I pictured the colour of milk. I got the colour of very strong tea.
tabaq|Who needed room for just one fruit?|My little nephew wanted his own plate exactly like ours, only smaller.
hafa|How did the fruit sellers tell you?|One drew the edge of a tray in sticky juice right across my counter.
murabba|Did you keep a favourite tile?|An almost perfect square. I keep it next to a ruler to remind myself.
bayt|Did your grandparents notice the copy?|They went round the whole house looking for a missing tile.
raff|How much too wide was it?|The width of a finger. I measured the shelf every morning for a week just in case.
ajin|Why did the baker want so much space?|Her son had started helping. They wanted to fold the dough together.
safar|What did the driver think of the noise?|He said travel felt very odd on the day he took an empty cart home.
rihla|Did your father keep anything else from that trip?|A bus ticket and a drawing of the little shop where the journey ended.
khizana|Did any of the lids fit each other’s pots?|We tried every combination. One fitted the little box of buttons in my wardrobe.
najjar|What exactly did the sketch show?|The carpenter had drawn the space inside a handle and left the handle out.
jidar|Where did that leaning pot end up?|Beside my wall. I put flowers in it that lean the other way.
bayt|Which building did you make first?|Our house, with a front step big enough to seat the whole town.
dirham|Whose coin was it?|My sister’s. She wanted to see if a dirham coin made the same mark on both sides.
shay|How did you pour from the old pot?|Serving tea took two hands and a friend who could hold a cup very still.
tamr|Did the dates stay in place?|Each curve held three dates. My niece filled it like a little counting board.
madrasa|Did the class agree on the count?|At school we had four answers until we realised we were counting different stones.
color_white|What did you serve on that first plate?|Dark olives. Against the white glaze they looked like writing on a page.
hawd|Who watched the birds most often?|My aunt kept a chair facing the basin and a book she rarely got round to reading.
tul|Which leaf did you choose?|One exactly the length of my hand. My hand grew before I finished the set.
jarra|What was the seller holding in the other hand?|A sample fig. She demonstrated with a jar and let me keep the fig.
hadiqa|What did the gardener do with the extras?|The garden acquired a second storey on the windowsills.
sayf|Why water an empty corner?|My neighbour had promised me space for a pot. All summer he was saving my place.
color_blue|Which shade came closest to the sky?|The deep blue on the inside of an old ink bottle.
haqiba|Did the test pieces make it home?|Most of them. I learnt to carry a bag when my coat began leaning to the left.
zahra|Where did the jasmine land?|Across a stack of orders. One customer asked for a flower on every page.
irtifaa|How did you decide the height?|We measured the height of the shortest daisy on the stall.
milaqa|Was your sister fast enough?|She could catch three seeds on one spoon. I was responsible for counting.
color_yellow|Did anyone spot the crooked part?|My teacher did. She asked how I made a yellow road turn so neatly.
nabta|How much mint did you put in?|My brother says enough to grow a whole new plant in the kitchen.
ism|What did you do about long herb names?|I wrote half the name on each side. People had to turn a label like a page.
tabaq|How did the oil merchant show you?|He set it on a white plate and waited. An amber dot appeared between us.
maida|Where did the olives usually go?|Across the dining table to my uncle. He always sat at the lower end.
turab|Why draw in the dust?|The soil was soft and I could make a perfect circle with an upside-down cup.
maa|Who got the first drink?|Whoever was nearest the well. After that the water jug was much easier to move.
nakhla|Did the pattern show on the outside?|Every strip from the palm tree left a line. It looked woven even from up close.
kursi|Did the grower bring measurements?|She brought the actual chair. We sat on it in turns to discuss the order.
waraqa|Where did you get all that paper?|My uncle gave me a sheet of paper for each cup in exchange for the smallest one.
rih|What shape did you choose for the weight?|A folded envelope in clay. No wind was going to take that one.
hasir|What changed your mind about the pattern?|Someone wanted a whole set of plates with the same mat pattern underneath.
abbara|How often did the merchant sail?|Every week on the first ferry. He knew exactly which corner stayed dry.
zahra|How wide was the opening?|Just enough for one flower and the little leaf I could never bear to remove.
muqarana|How did you decide which pink looked best?|I took them outside for comparison. Three shoppers bought three different shades.
jarra|How far down could you reach?|Nearly to the bottom of the jar. The last scoop always belonged to my tall cousin.
kitaba|How did anyone tell the pots apart?|My apprentice remembered the writing by its length and the pots by their handles.
khatam|Where did your mother keep the ring?|A little hook by her workbox. She hung the ring there beside her best scissors.
nafidha|What made them stop at the window?|The cups matched a bolt of silk they were carrying. The window reflected both.`,Beekeeper:`zill|How crooked was that acacia?|At noon the trunk and the tip of its shade were on opposite sides of the path.
zahra|Which flower turned up most often?|A tiny white flower under the water tap. Hardly anyone looked down far enough.
nafidha|What did you put beside the jars?|A white card in the window. Sometimes I could see the whole sunset in one jar.
jarra|What did your daughter put on the label?|A picture of an even smaller jar with a tiny label of its own.
kharita|What did you copy from their map?|All the little shortcuts. The orchard map made my morning walk ten minutes shorter.
shita|Where did you look for the first blossom?|A tree beside the baker’s chimney. Winter always seemed to end there first.
color_blue|Where did you get the blue lid?|A tile maker kept one blue sample in her pocket. We traded it for a spoonful of honey.
num_1|Why carry just a single jar?|I was nervous about my first stall. Moving one jar gave me a reason to walk about.
asal|What did the baker use it for?|The first spoonful of honey went straight onto a warm end of bread for me.
fatur|What did you bring the driver?|Bread and cheese for breakfast and a little pot of honey to take home.
qafila|What made you turn back at the hills?|The caravan had a week of supplies. I had half an apple.
jarra|Which pot disappeared down there?|A little green jar. I was convinced it had gone to market on its own.
sham|What was the first thing you made in the shed?|A shape in some spare wax. I thought it was a boat. My father thought it was bread.
kitab|What did the bookbinder give in return?|A book so small I could tuck it under the ribbon of a gift jar.
raff|Who could tell the jars apart?|My tall neighbour could read the lids without taking anything off the shelf.
alama|What did you notice about the chipped pot?|A little mark showing above the label, like a bite out of a biscuit.
milaqa|What did you use in its place?|A long spoon from our kitchen. I had to return it before soup was served.
qiyas|Did anybody notice the fading lines?|A grocer asked whether the last measurement was a number or my reflection.
tamr|What was special about that seat?|I could see over the pyramid of dates to the bus stop where my friends arrived.
ashaa|Which dish got the honey first?|My aunt’s warm carrots. We would start supper as soon as the jar came round.
sahab|How did you draw something moving so fast?|I drew the clouds first and let a few quick marks stand for the birds.
waraqa|Did you keep the feather?|I tucked it behind the first sheet of paper. It marks where my notes began.
matar|Was the buyer trying to get out of the rain?|We were both sheltering from the rain. He had biscuits and I had honey.
rabiSeason|Did the grower always ask in spring?|In the middle of winter, usually. Talking about spring helped us through the short days.
hadiqa|Did everybody agree there were seven?|A little girl in the garden made a very good case for counting pink and white separately.
sayf|What do you remember about that summer?|The summer dust on my shoes and the long queue for cold lemonade.
color_blue|How did you find the person who lent it?|I asked who had the matching blue bag. It was hanging on the very next peg.
kitaba|What happened to your sales figures?|The writing on the last page survived. Luckily I had put the totals there.
zahra|Did you pick that one blossom?|We left the flower where the whole courtyard could see it. My niece drew it twice.
ruju|Which jar did you spot from furthest away?|A tall red one announced the return of the family who made our picnic rugs.
kitaba|What took up so much label space?|My uncle insisted on naming every grower. Even tiny writing needed two lines.
tariq|Did you ever follow the road with him?|We walked to the end of the road and found he had packed lunch for four.
shay|Why take mint along with your honey?|Tea between deliveries. The tea seller lent us cups with handles that stayed cool.
fajr|Who bought honey that early?|A whole group of walkers came through at dawn with empty lunch baskets.
milaqa|Why did that spoon matter so much?|It was the first spoon with my initials. Nobody could confuse mine with my sister’s.
jarra|How much room did the press give you?|Room for one jar and half a price card. We made very small price cards.
kitab|Did the flowers get in the way?|I closed the book over one blossom. Its outline sits between two very large orders.
suq|How did you mark the jars for home?|An open door instead of an orange. I drew both on the jar I took home from the market.
saqf|How did you discover the leak?|My boxes turned into a row of little ponds just under the highest part of the roof.
nakhla|Who made the soft basket lining?|My grandmother saved the palest strips from a palm tree in her sister’s yard.
hafa|Did any customer mind the curling corners?|One called each rolled edge a little handle for taking the label off.
kitaba|Who persuaded you to try the sign?|The post clerk. He said he knew my writing even from the far side of his counter.
dajij|How did you know when you had it right?|Without the noise of jars I could hear a loose button rolling under the seat.
rih|Did you ever find the source of that hum?|The wind came through a gap behind my tallest empty bottle.
zahra|How many roses are in the ledger now?|One flower in the margin each year. I leave plenty of space for the next.
dirham|Did the stallholder recognise you later?|She kept a dirham coin with a scrap of my label underneath until I came back.
tawila|How did you divide the space?|We drew a line down the table with chalk. The kettle was allowed on either side.
rih|Who was quickest to catch the book?|A tailor pinned it with a roll of cloth before the wind caught the next page.
ribat|Did your mother save the offcuts?|Every short ribbon went into a braid that hung from her market basket.
tasmeem|What did the weaving teacher think?|She turned my design sideways. Suddenly I could see how all the rows fitted.`,Carpenter:`asifa|What do you remember about that night?|We played a word game until the storm passed. In the morning our whole yard looked different.
ghadaa|Who got that first seat?|My teacher. He put his lunch on the seat and sat beside it on the grass.
irtifaa|How did you settle on a height?|My cousin wanted the same height as the tallest person in the queue.
amud|Did you make any use of the post?|By the time I got used to that pole it was wearing three coats and a hat.
bawwaba|What did the orchard keeper say?|He opened the gate as wide as it would go and asked if I wanted to measure again.
masar|How did you get past all those baskets?|I went out the back and followed the path round to the front of my own house.
murabba|Was the trouble with the floor or the table?|One square tile was a fraction wider. I had picked it as my guide.
itar|Why did the maker need so many sizes?|One frame had to show a single tile in the morning and a set after lunch.
lawh|Who asked for that first board?|My mother wanted a short plank for the window. I took the order very seriously.
num_2|Which two people opened it together?|My sister and me. We always arrived at the kitchen door two minutes apart.
tariq|What did the cart drivers teach you?|To walk the road once with an empty cart and listen to everything that moved.
huzma|How long was the longest bundle?|A bundle of folded awnings spanned three doorways and half the courtyard.
lawh|What was special about that board?|A strip of pale wood curved through the plank like a road over a hill.
jidar|How far up the wall did the marks go?|The highest mark on the wall belongs to a cousin who stood on tiptoe.
shita|Could you tell the season by the door?|The first scrape meant winter to me. My father said it meant time for a bigger doormat.
kursi|Did the potter ask to sit so high?|The chair was for a jug in progress. The potter preferred a much lower seat.
habl|Where did the cord come from?|A length of rope from my uncle’s boat. For months the chest smelled of the sea.
siniyya|What made the trays a challenge?|One tray in the middle always turned its plain side towards the shop window.
hasad|Who set the pace at harvest time?|The crate makers. At harvest the smallest one could count boxes faster than I could nod.
saqf|Did the stallholder see the problem?|He showed me a little line of straw hanging from the roof like a fringe.
nafidha|What did you see through the empty frame?|I held it up to the orchard. A window full of figs seemed a good thing to keep.
sukun|What counted as quiet for that family?|Quiet enough to hear the last page of a bedtime story from the next room.
qiyas|Did the customer trust your string?|She kept the string until delivery day. The measurement matched exactly.
suq|Where did customers put their money?|On a small lid from the market that travelled up and down the stack like a lift.
zill|Which way did the bench have to face?|Towards the shade. The gardeners wanted a view of something besides their own work.
ism|What did you put on the sign?|A picture of a watering can. By evening the path had a name after all.
color_white|Did it stay white for long?|Long enough for a little square of white to hide behind the first jar.
qumash|What was the longest piece like?|A single length of cloth the colour of the sea. It filled the room like a wave.
nafidha|Could you still open your shutters?|Only one side. The other half of the window belonged to the flowers for a month.
zahra|Which flower did your aunt like best?|One tiny flower at the far end of the bed. We tried four places for her chair.
thaman|How did you price the lemonade?|We agreed on a price just as the lemons ran out. Our family had tried every batch.
siniyya|How busy did the stall get?|I saw an empty tray fill up while the owner was still trying to tell me.
masar|How much of the path was left?|The width of a cat. I took the long path home more often than I like to admit.
hawd|What did the cook want to do there?|Put the trimmings straight into the basin. Her kitchen was smaller than my worktable.
qutn|Who got the first set of buttons?|My grandfather. He wore them on a cotton shirt so old the collar was a different colour.
bab|How did you find the gap?|I watched a little curl of paper travel towards the door and disappear underneath.
munataf|Did anybody catch the runaway orange?|A fruit seller at the next bend. He sent it back with a price label.
kursi|Why keep all those short pieces?|I pictured the curved back of a chair in every one. My niece pictured boats.
nakhla|What was the light like under the roof?|Each leaf from the palm tree left a stripe of sunlight across my work.
rih|Which side of the sign faced the street?|That depended on the wind. I ended up writing the name on both sides.
arid|How much wider did they need it?|So wide that I had to ask where they expected me to put my elbows.
mulsaq|When did you notice the mix-up?|When every little drawer sticker seemed to be in the wrong place at once.
hasir|How did you measure such a long mat?|We rolled the mat down the hall and asked everyone to stand back for a minute.
abbara|When were all the seats needed?|On the last ferry before the fair. Even the youngest passengers had parcels.
shams|How did the grower describe the gaps?|She wanted spots of sun the size of the coins in her pocket.
tafsil|Which part took the longest?|One curled leaf. I kept adding a detail and losing the shape of the whole branch.
matar|Who was watching the weather?|The storekeeper came by every morning to tell me whether he could smell rain.
tawila|Did anyone recognise the crates?|A customer read the fruit labels underneath the table while looking for a dropped coin.
naaim|How did you know the finish was right?|The merchant brought the smooth end of a silk roll and tried it on every corner.
kursi|What made you accept a broken chair?|I had made up my mind to sit down in a chair of my own after my first sale.`,"Tea seller":`zill|Who got the chair at noon?|Whoever had walked the furthest. Two brothers started taking a longer route for the shade.
bayt|Why bring a cup to a tea shop?|The customer liked the sound of that particular cup being set down. It sounded like the cups in her old house.
lawn|Where did you hold the glass?|Against a white wall. My father could tell the colour from the other end of the room.
tawila|Did anybody offer to fix it?|My first four customers were carpenters. They argued about the table all afternoon.
tabaq|How many apricots fitted on it?|Just three. My aunt made more trips with that plate than anyone made with the kettle.
kursi|What did the last person in do?|Pulled up a crate and offered me the last chair. I remember that kindness.
shay|How long was the walk to the yard?|Just long enough for the tea to lose its steam before I got past the gate.
color_blue|Did the click bother the customers?|One thought I had hidden a clock under the blue tile.
fajr|Which of you opened first?|The baker. At dawn I would see my breakfast cooling on the sill.
khubz|Who was waiting for that saucer?|A teacher marking papers. Her bread always came back as crumbs around a single raisin.
musafir|How did your uncle greet new arrivals?|He asked a traveller where they wanted their bag put before asking what they wanted to drink.
qafila|How did you keep people happy while they waited?|The first driver of the caravan told us everything that had happened since the last visit.
raff|What used to stand on that cedar shelf?|Seven cups in order of size. My brother moved up the shelf with every birthday.
nushara|Did the carpenters notice the mess?|One wrote his name in the sawdust and then swept the whole row of seats.
qumash|What did the potter use instead of a handle?|A little cloth sleeve that slipped round the cup, as neat as the cuff on my coat.
qumash|Who chose the first carrying cloth?|I picked that cloth for its pretty border. My grandmother preferred something much thicker.
bab|Who brought the kettle to your parents?|The family next door came through our door with it wrapped in a bright towel.
istiraha|How did you tell which group was due?|The first pause brought the apprentices. The next group came looking for them.
tamr|How did you find space for the kettle?|The sellers moved a basket of dates to make a little square beside the scales.
maida|Which was the most awkward seat?|The one at the head of the dining table. All you could see was elbows.
sukun|Did you move the quiet table?|The regulars asked for quiet and kept the table exactly where it was.
color_white|Why a white wing for those cups?|A white mark was easy to spot against the very dark glaze from below.
hafa|What did you do with the curled trays?|Each curled edge held a pencil perfectly. I gave them to the order clerks.
qalam|Did the writer become a regular?|Every Thursday, with the same pen and a different stack of envelopes.
turab|How did you know the team was coming?|Little patches of soil on the steps. By the fifth pair I had cups ready.
bawwaba|Did the keeper ever sit down?|For a moment. There was always somebody calling from the gate before the tea had cooled.
mandil|What did the stains look like?|A blue border of elbows all the way around one white tablecloth.
iltiqa|How did you know it was the wrong room?|The meeting I walked into had already ordered twelve green cups from my brother.
maa|What was the highest count you reached?|We reached sixty before the water boiled. I suspect we counted one branch twice.
manzhar|What did that customer like about a courtyard?|The view of everybody arriving, especially old friends who had changed their hats.
tabaq|Did you ever get the lemon to stay put?|I gave each slice its own little plate. One regular used it for a biscuit instead.
aqall|Did your father notice the difference?|He did. By the final visit there was less sugar in his cup than on the spoon.
hadiqa|Where did you meet the mint grower?|On the garden wall. We were both looking for a ball that belonged to neither of us.
jarra|How did the helper explain the mixture?|He wanted to check whether the same jar could hold two different smells.
tawila|What made you choose the dark table?|I could see a reflection of the whole ceiling in that table. It looked twice its size.
jarra|How did you get the olives onto the counter?|The grocer brought each jar right to the counter and stayed to sample a few.
iltiqa|Did the meeting last as long as you expected?|The meeting ended early. The conversation over the orange slices lasted until dusk.
suq|Could you hear the orders clearly?|On a busy market day I could pick out the number of cups but rarely the kind of tea.
nakhla|Who noticed the moving shade first?|A reader who moved his stool round the palm tree one page at a time.
dayf|Did the visitor stay long?|Our guest sat long enough to describe every turn of the mountain road.
waraqa|Where did the traders sit?|At the dry end of the counter, with a clean sheet of paper under every cup.
risala|How did you get the orders back?|I sent a message to every table asking what they had really wanted to order.
hasir|How many people did the mat take?|Three of us carried the mat. Six people supervised from the shade.
taqim|How did you tell the crews apart?|Each crew had a different way of stacking empty cups. One built little towers.
zahra|Could anyone find the shop after that?|People started giving directions to the big red flower. It worked better than the old sign.
zahra|How did your sister choose the flowers?|She asked the first visitor at each table to name a favourite flower and drew it on the spot.
rih|What did the menu usually open to?|The wind seemed very fond of the page with the little almond biscuits.
hammal|Who took the very last cup?|A porter who always counted his team twice before sitting down himself.
ribat|Where did that bright ribbon come from?|A box of almond biscuits. That ribbon lasted much longer than the biscuits.
raha|What did those weavers ask for first?|A rest. I left the teapot beside them and let them choose when to pour.`,Dyer:`shajara|How did you recognise the first print?|One little hole made a white star exactly like the leaf still on the tree.
ataba|How did customers get past the bowl?|They knocked on the wall. I would lift everything off the threshold for a moment.
zill|Where did the colour change most?|At the edge of the shade beside the well. One sleeve looked older than the other.
ism|How did customers order the right amber?|Each shade got a second name. People asked for toast, sand or the last light of day.
lawn|Did you try to match the apron again?|For weeks. I had mixed the perfect colour without looking at the bowl.
qumash|How did you share the washing line?|My cloth had the morning and their apricot sacks had the afternoon.
shahr|Was the tile the same blue every day?|By the end of the month I knew its morning blue and its afternoon blue.
alama|How did you tell the sides apart?|A tiny mark in the corner showed which side faced the window when I printed it.
daqiq|What was the original colour of that apron?|Under the flour and all those jam stains I found one corner of green.
khubz|Did anybody try to buy a bundle for lunch?|A schoolboy asked for bread and pointed to my best red cotton.
rihla|What do you remember about that family?|At the end of every journey they hung a strip in the colours of the last town.
wishah|What shade had you hoped to keep?|My scarf was once as dark as the inside of a fig. Now it matches the skin.
khiyata|Who had started all those cuffs?|A sewing teacher. Every student practised one cuff and she kept them as samples.
najjar|Which piece of wood did the carpenter show you?|The carpenter turned over an old board. The underside was the colour of fresh bread.
lawn|Was there a cup for every brush?|One for each colour until I ran out of cups. Then the blues had to share.
turab|How did you agree on the right brown?|We went outside after the rain and pointed to the same patch of soil.
qiyas|Was the copper cup accurate?|My aunt checked every measurement with her old kitchen cup before she let me use it.
matar|What shape did the rain make?|A row of pale feathers. I sat through the next rain with a notebook ready.
khatt|How did you copy the basket marks?|I traced the first line on paper and let the basket make the rest of the pattern.
ribat|What did you tie that ribbon round?|The handle of my shopping bag. I still know the bag by that ribbon.
saqf|Where did the pigeons sit on wash days?|On the roof of the empty shed, in exactly the same order as before.
sahab|How did your neighbour describe that grey?|Between the clouds before rain and the first patch of clear sky afterwards.
ghadaa|Why was the harvest cloth worth keeping?|Everyone at lunch wrote a name around the edge. I can still tell where we sat.
shajara|Who judged your drawing?|My little cousin ran straight to the tree and brought back a leaf twice as wide.
color_green|When did you try a different colour?|A child asked if I owned the same green coat in every size.
madrasa|What did the children want on their flags?|The school asked for plant names. The children asked for room to add their own.
color_blue|Were the two sleeves the same blue?|One was blue from wrist to elbow. The other had a single thumbprint.
waraqa|How small was the scrap?|One corner of a sheet of paper. The last word bent round to the other side.
zahra|Did you try to keep the flower in place?|I held my breath and sketched the flower before the next breeze could move it.
sitar|What did the curtain need?|A new border. The old curtain had a perfect little gap where a branch came through.
lawn|Did the lemon keep its colour?|By the last day my colour sample was ready for somebody else’s fruit bowl.
color_yellow|What was your sister planning to make?|A yellow cushion to bring a little sun into the back room.
ism|Which herb name did people remember?|Mint. Nobody agreed on the colour, but everyone remembered the name.
suq|Where did that pale cloth look better?|Beside the dark green awning on the far side of the market.
jidar|What came through the wall from the press?|The smell of olives and the lunch orders. We shared a very thin wall.
jarra|How many shades could fit in a jar?|So many that the bottom of the jar looked like a garden seen from a roof.
khatt|Which stripe was hardest to copy?|A thin white line that forked in two just when I thought I had it right.
tariq|Where had the driver found that orange?|At a stall on the coast road where all the awnings were the very same shade.
masar|What made you try a curve?|I saw the footpath from the roof. A straight line would have missed the whole path.
hafa|Which edge did the weavers want coloured?|The edge nearest the door. They wanted a guest to know which way the mat went.
lifafa|Where did you keep that first chart?|I folded the wrapper small enough to carry behind the clasp of my work bag.
waraqa|What did you print on the first sheet?|A small square of each colour I owned. Half the sheet of paper was still blank.
hasir|Who had woven that mat?|A neighbour who came by every day. She recognised the mat in my very first print.
balal|How did you notice the problem with the crate?|A neat square of wetness appeared wherever I set the box down.
ism|Which of the seven names made you smile?|Almost red. She used that name for the last pink before she changed brushes.
zahra|How did the wearer like the huge rose?|She held out her arm and asked for a leaf as big as the flower on the other side.
huzma|How did you find your own bundle?|I noticed the other bundle had a very tidy bow. My bows always lean left.
sitar|What did the salt merchant want instead?|The same plain curtain, only with a little stripe to show where it opened.
naaim|What do you remember about that first scrap?|So smooth that it slipped through my fingers twice before I got it into the box.
tayya|How did you know a piece was finished?|The last fold had to meet the corner of the table exactly. I could do it with my eyes shut.`},_e=Object.fromEntries(Object.entries(Le).map(([e,t])=>[e,t.split(`
`).map(a=>{const[o,r,s]=a.split("|");return{word:o,question:r,answer:s}})])),Re=e=>_e[e.job][e.lane*2+ +(e.id%20>=10)],Ge={Baker:`My brother drew a thumb beside your word. His hands are bigger than mine now.
We tucked your message in Auntie’s atlas. Now we’ll always know where it is.
You remembered the yellow tile. I pointed it out to a new apprentice today.
I took the long way home past the school with a crust in my pocket.
There was jam on my fingers when I opened your note. Perfect timing.
I counted the letters in your word before I counted the tins.
My sister wants to sew your word under the little boat on my sleeve.
We saved a place at breakfast for the cobbler. Both sandals were fastened this time.
My little apprentice held a ring of dough around your word like a picture frame.
That one word brought the smell of the old flour store right back.
I could almost hear the rain on our canvas roof when I read it.
The next loaf I send to the coast will have your word on its label.
My kitchen table made room for your note between two very long loaves.
The neighbours tried to claim your note along with their first pick of the tray.
I showed the potter your message. He says he remembers the two little roofs.
I carried your word back to the old baking stone this morning.
My uncle read it and tapped a loaf for me, just as he used to.
A tea leaf fell onto your note. It looked right at home.
I let my cousins choose the wrinkled dates for our rolls today.
The picker could just see me waving your note from the doorway.
Your word is pinned to our door. The barber read it first.
I counted the ceiling stars again after reading your message. Still forty.
At noon I read your word in the last strip of shade.
Your note arrived in time for the first tray. Nothing burnt today.
The mint left a faint mark on your note. That means it belongs to us.
I heard my aunt’s voice again in that little word for water.
Your message went straight into the pocket where I kept my market map.
My apprentice wanted to know the length of your word in rolls.
I opened the window to the jasmine while I read your note.
You have given me an excellent new bookmark for those long waits.
Today every cake made it to a plate, even the ones with no dents.
My family voted for sweet buns this morning. No onions in sight.
I took a proper pause to read your message with a cup of mint tea.
The miller left a little wax seal on the back, well away from the sun.
We spread the good towel on the table before opening your note.
My mother brought me a scarf at dawn and read your message over my shoulder.
I peeled an orange in one piece for old times’ sake.
My sister saved half her bun for me today. A remarkable change.
My first customer sat down to hear your note. We finished the whole pot of tea.
That basket still squeaks when I lift the lid. I thought of you straight away.
One of my smallest wrappers has finally found a purpose. It fits your note.
I laid your message beside the very first order in my book.
We had lunch down by the reeds again. Your note came with me.
I saved the end of a loaf for another breakfast on the step.
One of today’s flowers turned into a crown just as I read your word.
My nephew stood on his stool and read your message to everyone coming in.
I checked both sacks this morning. Every label was right where it belonged.
Your word is beside the first entry in my little accounts book.
I left a roll for each of the weavers who helped me on those steps.
A child asked for an open book on a loaf again today. I knew just what to do.`.split(`
`),Weaver:`I traced the acacia’s shadow across your message before folding it away.
The loom finally has a place wide enough for two people to sit beside it.
I found one last gold tassel for the corner of your note.
Your word was the last thing I read before the red thread disappeared at dusk.
I put your note between two apricot swatches. Neither quite matches yet.
The olive stain on that old square is still there. I checked for you.
I counted the blue corners on the way to collect your message.
Your word sits at the first bend of my very crooked pattern.
The baker’s eldest read your word while I swept the last patch of flour.
That loaf in its jacket has become a favourite family story.
My cousin recognised every stop on the belt when I showed her your note.
We found space for a new patch on the tent, exactly the colour of a peach.
The cedar frame complained just as I opened your note. It has impeccable timing.
I tied a little sample of thread to your message so I can find it by touch.
The potters gave your note a place on their flattest cloth.
My niece wrote the date on your message without asking for help.
I saved a loop of that spiralling thread to tie your note.
The metalworkers turned a tray over to make a desk for my reply.
A little straw still clings to the first basket strap. I keep it by the loom.
My cousin put your note under the scarf on his wrist and wore it home.
I looked up from your message and found a loose thread on the doorstep.
Your word is written on the clean side of a sample of my white shawl.
I read your note under the fig tree and turned over another leaf.
The fruit growers packed my lunch on their smoothest striped lining.
Your message reached me in the garden, halfway through a new border.
My brother checked his coat for green thread before he came in today.
I had to make a fourth comparison strip. The neighbours keep taking the others.
My neighbour is teaching someone else the flower on my sleeve now.
I tucked your note beside a new sprig of jasmine by the gate.
The sunlight picked out every fold of your message through our canopy.
My father sent me a triangular biscuit to go with your word.
One picker brought back a pocket full of orange peel today, just for me.
My aunt had already wrapped the mint when your word arrived.
The little counter followed a whole row without losing a single number today.
An old friend and I walked to the spool shop for the pleasure of it.
The grocer has perfected that little flick of the rug with his foot.
A fruit seller recognised my pennants from two streets further away this morning.
I checked the table legs before looking for a missing packet today.
We put a cushion on my first seat. I can almost see over the table now.
I looked up at the palm roof and found a new gap for the morning light.
The paper maker tucked a fresh sheet into my bag for this reply.
Your note is just the right size to mark my place beside the loom.
I took a birthday walk along the bank where I found my first reeds.
The boatman offered me a seat for the return trip this time.
Grandmother found a little red thread. We both prefer the rose as it is.
I turned the whole rug over so a visitor could study the last knot.
The salt crew showed me a cloth that lasted through two whole seasons.
My sister says she remembers the line moving the other way.
That little piece of silk still changes colour when I turn towards the window.
Father says he left just enough room on the sign for your word.`.split(`
`),Courier:`The boy beneath the acacia is teaching his little sister sums now.
I turned your message over to write back and thought of my very first delivery.
All six yellow doors have handles now. I miss the one with string.
I pressed my father’s little wave into the seal on this reply.
I walked down that hill again today. My empty crate made barely a sound.
The fruit seller offered to draw the route to your house on another wrapper.
The white wall has a little blue patch near the ground. I still turn there.
I kept my hat firmly in my hand for all three crossings this morning.
The baker was waiting with two full scoops when your note came in.
Every messenger got a roll today. The grandparents had one each.
My sister and I tried counting wheels again. One cart stopped halfway through.
I never let your letters wait on the shelf. This one came straight home.
My sister still puts down her bag on that flat stone.
I checked the address twice before carrying a little board this morning.
The neighbour who carried my bag offered to deliver this reply.
Your message has a place in the old coat pocket beside my lunch money.
I shook the folds of your note out of habit. No coins this time.
You reminded me of the only street I ever had to learn twice.
I brought my largest satchel for the harvest this year and still filled it.
The grower sent me two pears again today. I kept one for tomorrow.
The old drawing of that rooftop is still inside my first delivery book.
I took a cushion for the step today. Choosing my last word took some time too.
Your note marks the page where the little map of a leaf used to be.
The empty basket came back with a handful of biscuits tucked under the handle.
The planting club held up their labels to greet me on the way past.
The tailor remembers the coat too. Apparently it had magnificent buttons.
I chose brown ink for this reply. You know why.
The apprentice who tied the first ribbon runs the workshop now.
I heard the kettle hinge just before I opened your message.
There is a little patch of shade beneath the new cutting already.
I looked up the word in our lemon edition. It still smells faintly of fruit.
Our map finally has a little space for the road past the lemonade stall.
I had the window seat to myself when I opened your message.
The mint seller and I agreed on a fixed meeting spot at last.
A cart went by as I read your word. I found myself counting clinks again.
I stopped at the old stump to write this. Lunch can wait a minute.
I balanced one last orange at the top of the pile in your honour.
This reply is definitely inside the envelope. I checked just before closing it.
I read your word standing half in the shade and half in the sun.
The grocer left a note in the outside basket wishing me a good day.
I managed this reply in a single draft. My satchel feels lighter already.
The paper sellers sent a little board to keep your message perfectly flat.
A breeze came up just as I read your word. I knew exactly where I was.
I let each customer choose my next stop for old times’ sake today.
We found one last rose petal in the corner of that empty box.
The gardeners waved over the hedge as I passed at first light.
The storehouse clerk kept a tiny salt parcel aside for my birthday.
The porter brought the big cart again. All I had was your note.
I tied this reply with a simple bow you can see from either side.
My uncle knocked halfway through your message. I knew that pause at once.`.split(`
`),Gardener:`I hung your message on the same hook as my first little spoon.
A new mint leaf is peeping through the broken side of that bowl.
I moved the parsley labels out of the sun before sitting down to write.
There are yellow dots all along that grey street now.
My little tree has grown past the highest crack in the wall.
My sister is still asking for an official count of those apricots.
The children taught me their blue tile game on my way home.
I finished counting a whole row of onions before pulling the first weed.
Your note reminded me of the seed envelopes. I found one in an old apron.
The youngest customer can reach the window now without standing on a box.
The little garden box is getting ready for another trip.
The first two beans I traded for soil have come back to me as a whole basket.
I took the long way round to see the old gate this morning.
I knew I was near home when I felt those round stones underfoot.
I shared the news of your note on my way to fill the jug.
The little blue wave on the label is now on our garden map too.
That copper handle still fits my thumb better than any new one.
I left a proper gap in the corner for people who like shortcuts.
I made the walk to the first palm in ten steps today.
Mother showed me a new palm by a house with a bright blue door.
I had a quiet hour at the bench and read your message twice.
The school cook turned up with a whole basket for parsley this morning.
I found another red stone with a stripe and put the two together.
I saved a whole fig for myself this time. It felt enormous.
I wrote the next invitation in letters you can read from across the square.
I turned over that old jar again today. A very hopeful thing to do.
The washing line behind the shop was red when I opened your note.
After sunset I followed the white flowers all the way home.
The family sent me a picture of the jasmine from that old letter.
It rained on the lemon leaves today. For a moment I was home again.
The awning maker came by with a bag for her share of the lemons.
I held the marble up to your word and made the letters look enormous.
The neighbour has put two cups out under the onion shed awning.
My aunt made the three teas again. We finally agree on one of them.
I walked past the school gate today with two small baskets of olives.
The scales gave me a dry place to open your note during a shower.
We found my old hat at the bakery again, this time by invitation.
I tucked a spare bean into the long finger of each glove for a joke.
My mother has promised to leave the blue pot exactly where it is.
I carried a basket of palm leaves home inside one of the weaver’s baskets.
A single pea turned up in the apron lining this morning.
I laid your note on the old map where our shed should be.
The child who spotted the stones now towers over the reeds.
I could tell someone had taken a shortcut by the smell on the path.
The rose at the wrong door is the first one I visit each spring.
Both pale roses have buds. This is the day I hoped they would choose.
I drew a little clear circle in the salt to see that tall tree.
The volunteer tomato plant has a label with the name of the back lane.
I tied your note with the ribbon the colour of a young lemon.
My teacher sat among the flowers long enough to finish her whole book.`.split(`
`),Bookbinder:`That little leaf has company now. Your note marks the page beside it.
The six cousins have agreed to let me keep all six versions.
Today I found a second patch of green beneath the old register’s clasp.
We put a cushion on the dictionary while the chair was away for repairs.
Someone has added apricots to the rice recipe at last.
My aunt signed her latest receipt on the exact spot where I had marked north.
The caretaker drew me another tiled fraction for my birthday.
I drew a line along the street and let it follow the bend this time.
The baker opened her book at breakfast without once putting down the spoon.
I folded your note just as the bread seller taught me.
We found one sunset sketched on the back of a page out of order.
The atlas still fits in my bag. I have much less homework now.
Father remembered every child’s name when I opened the cedar box today.
The bag of cedar curls has kept its scent for one more year.
I put a real pen at the end of the old ink line for a visitor.
The potter turned my birthday card upside down before signing it.
Someone brought in a book today with exactly the right gap for that clasp.
I opened and closed the old ledger just to watch the answer appear.
My sister saved the last date for us to share over the register.
I can still read the longest label without taking a second breath.
The first bird note I found today ended with mint tea and a plum.
I borrowed a bookmark with a map on the back for my walk home.
The old fig letter has left a little purple print on the envelope.
I added a drawing of the tree as it looks from my window now.
The gardener brought his book indoors the moment the wind picked up.
I found a row of tiny trees on a second plan and recognised them at once.
A little mirror makes the title of that blue book perfectly clear.
The dyer brought another sample. I had saved exactly the right space.
Your word fits inside the outline of that little dried flower.
The jasmine club managed to sit down before anyone called the meeting to order.
I followed the dots round one last lemon invoice this morning.
Our atlas is still lying down. I gave it a new cover for warmth.
My journal now opens naturally at the page about tea.
Two more cooks have added names to that mint recipe.
The clerk and I tried reading opposite sides again. We both started laughing.
The grower brought those famous boots to my reading this morning.
A child recognised our orange stamp on a book from the next town.
I tried the shortest walk in that book before the kettle boiled today.
My favourite palm still bears the name of my first teacher.
I found the well without checking the map. I have drawn that bend so often.
The printer replied to me sideways. I had to turn the whole book.
The little pebble is polished smooth from a year of lifting it every day.
I tied a piece of red thread between the pages instead of catching it on my sleeve.
The boatman brought his logbook back in a basket of very dry towels.
This year Mother wrote down our breakfast before she went looking for a rose.
Every grower on the last page sent me a different rose name.
I closed the window just long enough to read your message without chasing it.
I counted the books before carrying the next armful. Much simpler.
I gave the old timetable a second silk thread for its birthday too.
The newest apprentice left a little space on the shared page for your word.`.split(`
`),Potter:`I held the first bowl up to a leaf from the courtyard. The veins almost matched.
I tried sitting in that patch of shade today and had to lean sideways.
My oldest pupil poured the tea into our golden cup this morning.
A customer asked for the colour of strong tea. I knew it well.
My nephew filled the tiny plate with one very large apricot.
The juice sellers drew the new edge for me in pencil this time.
I put your word beside the little square and my first ruler.
My grandparents had a good look round the house before accepting another tile.
I measured that shelf again out of habit. Still one finger too short.
The baker’s son now has a little bowl for dough all to himself.
The driver came by with an empty cart and asked where all the noise had gone.
Father tucked your note beside the old ticket from that journey.
One of the lids has finally found a jar to go with the button box.
I drew the space inside my favourite handle on the back of your message.
A straight flower in that leaning pot makes me smile every morning.
I added a second enormous step to the house in my little clay town.
My sister still has the same coin. She brought it over for the occasion.
I can serve the tea alone now. I still ask a friend to stay.
My niece can count the dates in that bowl without touching a single one.
I showed the class one date stone this time. We agreed at once.
The olives made a new little sentence on the white plate at lunch.
My aunt finally finished a chapter while she waited for the birds.
I found a leaf that fits the plate exactly, though my hand is still too large.
The fig seller brought the jar back today with two sample figs.
There are flowers on the highest windowsill of the garden now.
My neighbour pointed out the new pot to everyone who passed our corner.
I held a blue plate up to the evening sky. Just one shade away.
Another tiny tile turned up in my old coat. I wondered where it had gone.
I drew a flower on the first page of every order today.
The shortest daisy stood an inch above the rim of the jug.
My sister caught four seeds in a single scoop this afternoon.
The crooked road on my cup has a little yellow house beside it now.
My brother gave me a proper pot for that mint he always joked about.
One child read the whole row of labels without missing the second sides.
I gave the merchant a plate with one amber dot painted on it.
My uncle still chooses his seat by the direction the olives roll.
I drew a circle in the dust with the very first cup I sold.
My youngest visitor offered to pass the water after the first round.
The weaver had to turn my dish over to believe it was made of clay.
The grower and I sat down on our measuring chair for another good talk.
I sent my uncle a little cup with a fresh sheet of paper inside.
All the other letters stirred in the wind today. Yours stayed right where I put it.
I pressed the mat pattern round the edge of a new serving dish.
The reed merchant saved me the dry corner of the ferry this morning.
I left room for that little leaf in every vase on the shelf.
Three more shoppers came in. They each chose a different pink again.
My tall cousin still gets the last scoop and the first helping at supper.
My apprentice can recognise the pots by their handles with the labels covered.
Mother keeps a little silk loop on the ring to help her find it.
The silk sellers held their cloth beside the cups and called everyone over to look.`.split(`
`),Beekeeper:`I read your message in the crooked acacia’s afternoon shade.
That little flower is still thriving under the tap.
The last jar on the sill turned orange at sunset.
My daughter drew a second tiny label inside the first.
I took the short way through the orchard to collect your note.
The tree beside the chimney surprised us early again.
The blue tile still fits the oldest pot perfectly.
I took a jar across the square just for the conversation.
The baker saved me the warm end again this morning.
The driver came for breakfast carrying yesterday’s empty jar.
I took a whole apple up the hill this time.
My little green pot turned up behind the tea tin.
Father still thinks my wax boat looks like bread.
I tied your word to the smallest notebook I own.
My neighbour read the highest label without even looking up.
I turned the chipped side outwards to show an apprentice.
The long spoon made it back before the soup today.
The scales are bright enough to reflect your message.
I could see the bus arrive from my favourite seat.
My aunt has made her honey carrots for supper.
I left a gap between two clouds for a passing bird.
The feather marks a whole year of little observations now.
My first customer brought those lovely biscuits again.
We talked about spring for an entire winter afternoon.
Our youngest gardener counted the pink flowers separately again.
A jug of lemonade arrived just before the afternoon heat.
The blue bag is still on the very same peg.
The brown ink totals look as clear as ever.
My niece drew a second blossom from memory today.
The family with the picnic rugs brought their red jar.
I managed to fit all the names onto one new label.
My brother packed lunch for exactly two this time.
The tea seller put our favourite cups aside today.
The walkers reached us at dawn with their breakfast already packed.
My initials are almost worn away on that old spoon.
The press has given us room for a whole price card.
One blossom slipped between your note and the order book.
I drew a little open door on this reply.
The boxes under our new roof are perfectly dry.
Grandmother’s basket came with me to collect your message.
I left one little paper curl on my newest label.
The post clerk knew my handwriting before I reached the counter.
We found that loose button under the seat at last.
The humming cupboard has been unusually quiet today.
I drew a little rose beside your word in my ledger.
The stallholder had kept the scrap of label too.
Our kettle is exactly in the middle of the chalk line.
I left a roll of cloth beside the receipts today.
The braid on Mother’s basket has a new green stripe.
I turned the drawing sideways for my newest pupil.`.split(`
`),Carpenter:`We played the same word game again in sunshine.
My teacher gave the bench a second try at lunch.
My cousin can see over the counter without a step now.
Somebody has hung a fourth coat on the old post.
The keeper brought out his widest tape to greet me.
The baskets left me a proper path to my door today.
I put a little pencil dot on the widest tile.
The tile maker filled the whole frame this morning.
Mother has put a flowerpot on her little window board.
My sister reached the kitchen a minute before me.
We listened to an empty cart on the new road.
The longest awning is folded up beside the courtyard now.
I traced the little pale road in that cedar board.
My cousin stood flat for a second measurement today.
The biggest doormat in town arrived for my birthday.
The potter put a tiny jug on my tallest stool.
The old cord still smells faintly of the sea.
I turned the middle tray towards the window myself.
The crate makers counted a whole stack before lunch.
We left a little straw fringe for the customers to see.
I held the old frame up to the orchard again.
The youngest reader finished the story without raising her voice.
That piece of string is tied to the table leg.
Someone finally found the missing coin under the counter.
The gardeners kept both ends free for their book bags.
Someone has painted a watering can beside the new name.
The hidden square behind the jar is still perfectly white.
We hung that blue cloth like a wave again today.
There is jasmine at the second shutter now.
My aunt tried the fourth spot and settled right in.
My sister wrote the lemonade price down before breakfast.
I counted the empty glasses before the tray filled again.
Two people walked past the mint baskets side by side.
The cook sent a basket of herbs from her little kitchen.
Grandfather put on his best old shirt for lunch.
I found that little curl of paper on the other side.
The fruit seller sent another orange with the label attached.
My niece has turned the shortest pieces into a whole fleet.
I worked in stripes of sunlight again this morning.
Both sides of the sign gave the same answer today.
The paper makers left plenty of space for my elbows.
Every sticker finally has a drawer to match.
The mat reaches exactly to the end of the hall.
The youngest passengers saved me a seat on the ferry.
I saw the first coin of sunlight on the roses.
That curled leaf took almost as long as the flower.
The storekeeper came by to tell me the rain had stopped.
The old fruit labels are still underneath the weighing table.
The silk merchant brought another roll to show me.
I sat in the old chair to write this reply.`.split(`
`),"Tea seller":`The brothers arrived from opposite ends of town today.
I listened for the sound of that cup on the counter.
Father recognised the tea before I reached the window.
All four carpenters met for another look at the table.
My aunt put four tiny apricots on the plate today.
The picker saved me a seat between two full baskets.
My cup was still steaming when I reached the tile yard.
I looked under the stove for a clock and smiled.
The baker set my breakfast on the sill before dawn.
The teacher sent her saucer back with two raisins this time.
I found a place for a traveller’s bag before pouring.
The first driver had a whole week of news for us.
My brother took down the tallest cup for himself today.
A carpenter wrote a birthday wish in the sawdust outside.
The little cup has a second sleeve for winter.
Grandmother chose the thickest cloth with the prettiest border.
Our neighbours brought another towel for the kettle.
The apprentices finished their break before anyone came looking.
The date sellers left a little square free for me.
I put a bowl of dates at both ends of the table.
A reader stayed beside the dovecote until the last light.
The white wings were visible all the way from the steps.
The clerks sent a pencil back on the curled tray.
The Thursday writer brought a fresh envelope for this note.
I counted five sets of footprints before the kettle boiled.
Our gatekeeper managed a whole cup without interruption.
We turned the cloth around and started a second border.
Both meetings ended at the same time today.
I marked each jasmine branch I counted with a ribbon.
An old friend in a new hat appeared in the courtyard.
The almond biscuit has a little plate all to itself.
Father asked for his tea exactly as it came today.
We found the owner of the old ball at last.
The helper has given those mint jars new names.
I could see your note reflected in my olive table.
The grocer stayed long enough for a second helping.
The last orange peel made a lovely long spiral.
Somebody called out a tea order perfectly clearly today.
The reader moved three times before finishing one chapter.
Our guest sent a little sketch of the mountain road.
I kept the traders’ end of the desk dry for this reply.
Every table sent the same order back this morning.
All six advisers came to inspect the new mat.
One crew balanced a final cup on top of the tower.
A visitor found us by following the big red flower.
My sister added a flower to the newest corner table.
The sea breeze went straight to the almond biscuits again.
The porter counted twice and then asked for an extra cup.
My cupboard has a proper latch. I kept the silk ribbon.
Today the weavers left the last cup for me.`.split(`
`),Dyer:`The little white star is still in every print I make.
I heard a knock on the wall and remembered that step.
I turned my yellow sleeve towards the light for you.
The last light of day is still the most popular amber.
My oldest apron remains my most difficult colour sample.
The apricot sacks had the washing line to themselves today.
The evening blue on the tile surprised me again.
I found the tiny corner mark without turning the cloth.
The baker asked for that exact shade of green again.
I wrapped the cotton in a shape nobody could mistake for bread.
I added a strip the colour of our own street today.
The faded shawl still matches a fig just picked.
The sewing teacher recognised three cuffs by their stitching.
The carpenter brought another board the colour of fresh bread.
I found a separate cup for the darkest blue.
The potter and I walked past that patch of soil again.
My aunt finally put her own measuring cup away.
The next shower drew another feather across my shutters.
I saved a little print made by the smallest basket.
The ribbon moved to a new bag this morning.
The whole rooftop row moved one place along today.
I found our dove grey just before the sky cleared.
We laid the cloth exactly as we sat that day.
My cousin found a much smaller leaf for comparison.
I wore a different coat to collect your note.
The children wrote their names beside the tallest plants.
My apprentice put a blue thumbprint beside the old one.
I had to turn the scrap around to read that last word.
I sketched the next flower without holding my breath.
The jasmine has found its way back through the gap.
My latest colour sample became lemonade at lunchtime.
My sister put her yellow cushion in the sunny window.
Everybody agreed on one shade of green this morning.
The awning gave my pale mint cloth a perfect frame.
The lunch order came through the wall as I was writing.
I turned the jar over and found a little green garden.
The white line split right where I expected this time.
The driver brought me a picture of those orange awnings.
I followed the curve of the path home today.
A visitor recognised the coloured edge at once.
That first chart still folds up behind my clasp.
I filled one more square on the paper maker’s first sheet.
The neighbour has asked for a print to match her mat.
My new carrying box left no trace on the steps.
Grandmother called my birthday ribbon almost red.
The second sleeve has a leaf to match the enormous rose.
I recognised my own bundle by the crooked bow.
We put the little stripe exactly where the curtain opens.
The tiny silk sample is still tucked inside my work bag.
I made the last fold on my very own table today.`.split(`
`)},Ke=e=>Ge[e.job][e.lane*2+ +(e.id%20>=10)],p=(e,t)=>e.friends[t]??{points:0},Je=(e,t)=>Number.isInteger(p(e,t).talk),Z=(e,t)=>e.day%28===c[t].birthday,wt=["Leave a card","Wish them well"],Ve=["Neighbour","Friend","Close friend","Trusted friend"],mt=(e,t)=>{const a=p(e,t).points;return Ve[a>=20?3:a>=12?2:a>=5?1:0]},T=(e,t,a,o={})=>{const r=p(e,t);return{...e,friends:{...e.friends,[t]:{...r,...o,points:Math.min(20,r.points+a)}}}},Ue=e=>Array.isArray(e.civic?.pins)?e.civic.pins.filter(t=>Number.isInteger(t)&&c[t]):[];function pt(e,t){if(!Number.isInteger(t)||!c[t])return e;const a=Ue(e),o=a.includes(t)?a.filter(r=>r!==t):[t,...a];return{...e,civic:{...e.civic,pins:o}}}function Qe(e,t,a){return!c[t]||!Z(e,t)||p(e,t).wish===e.day||![0,1].includes(a)?e:T(e,t,1,{wish:e.day,card:a})}function yt(e){const t=xe(e,!0);return t!==e&&Z(e,e.id)?T(t,e.id,0,{present:e.day}):t}const me=(e,t)=>{const a=p(e,t),o=Math.max(a.present??-1,a.wish??-1);return o>=0&&o<e.day&&o>(a.read??-1)};function gt(e,t){if(!me(e,t))return e;const a=p(e,t);return T(e,t,0,{read:Math.max(a.present??-1,a.wish??-1)})}function pe(e,t){const a=p(e,t).conversation;return!c[t]||!Number.isSafeInteger(a?.marked)||a.marked<0||a.marked>e.day||![0,1].includes(a.way)?null:Re(c[t]).word}function bt(e,t,a){if(!Number.isInteger(t)||!c[t]||!a||pe(e,t)!==a||!Z(e,t)||p(e,t).cardMemory===e.day)return e;const o=Qe(e,t,0);return T(o,t,0,{cardMemory:e.day})}function kt(e,t){const a=p(e,t),o=$e(e,t);return!Number.isInteger(a.cardMemory)||a.cardMemory!==a.wish||a.present>a.wish||!pe(e,t)?o:o+" "+Ke(c[t])}function $e(e,t){const a=p(e,t);return(a.present??-1)>=(a.wish??0)?["We shared the dates at the gate.","The bread went straight onto the supper table.","The little honey jar made the rounds at breakfast.","We put out extra cups for tea.","Your flower is on the windowsill.","I chose a border for your cloth.","I read the first page aloud.","We passed the water round after the walk."][c[t].like]:a.card===0?"Your card has a place beside our family letters.":"I told my family you remembered the day."}function ye(e,t){const a=c[e],o=e%20,r=(o+1+a.lane%4)%20;return(t===0?a.lane:(a.lane+7*(o-r)+150)%25)*20+r}function D(e,t){const a=p(e,t).project;return!a||![0,1].includes(a.choice)||!Number.isInteger(a.started)?null:a}function j(e,t){const a=D(e,t);return a?Number.isInteger(a.finished)?"done":Number.isInteger(a.carried)?a.carried<e.day?"reply":"tomorrow":"carry":Je(e,t)?"open":"new"}const ge=(e,t)=>ye(t,D(e,t)?.choice??0),be=(e,t)=>N[c[t].lane].choices[D(e,t)?.choice??0];function vt(e){const t={carry:[],reply:[],tomorrow:[],done:[],letters:[]};for(const a of Object.keys(e.friends).map(Number)){if(!c[a])continue;const o=j(e,a);t[o]&&t[o].push(a),me(e,a)&&t.letters.push(a)}return t}function ke(e,t){return t!=null&&!["carry","reply","tomorrow"].includes(j(e,t))?e:{...e,civic:{...e.civic,track:t}}}const Xe=e=>{const t=e.civic?.track;return Number.isInteger(t)&&c[t]&&D(e,t)?t:null};function It(e,t,a){return!c[t]||j(e,t)!=="open"||![0,1].includes(a)?e:ke(T(e,t,1,{project:{choice:a,started:e.day}}),t)}function Tt(e,t){const o=[be(e,t).word],r=c[t].lane;for(let u=1;o.length<3&&u<N.length;u++){const n=N[(r+u)%N.length].choices[(t+u)%2].word;o.includes(n)||o.push(n)}const s=(t+ge(e,t)+r)%3;return[...o.slice(s),...o.slice(0,s)]}function Wt(e,t,a,o,r){if(!c[t]||j(e,t)!=="carry"||ge(e,t)!==a||!Fe(e,a,o)||be(e,t).word!==r)return e;const s=D(e,t),u=T(e,t,1,{project:{...s,carried:e.day}}),n=(p(e,a).introductions||0)+1;return T(u,a,1,{introductions:n})}function At(e,t){if(e.id!==t||j(e,t)!=="reply")return e;const a=T(e,t,3,{project:{...D(e,t),finished:e.day}});return Xe(e)===t?ke(a,null):a}function jt(e,t){const a=[0,0];for(const n of le(t))j(e,n.id)==="done"&&a[D(e,n.id).choice]++;const o=a[0]+a[1],r=o===20?4:o>=12?3:o>=5?2:o?1:0,s=+(a[1]>a[0]),u=a[0]>0&&a[1]>0;return{votes:a,total:o,tier:r,preferred:s,merged:u,project:N[t],next:[1,5,12,20,null][r]}}const Mt=(e,t)=>Ye(c[t])[j(e,t)==="done"?1:0],Ze=(e,t)=>j(e,t)==="done"||p(e,t).points>=5,xt=(e,t)=>{for(let a=0;a<=3;a++)for(let o=0;o<3;o++)if(!(!a&&o<e.period)&&ce({...e,day:e.day+a,period:o},t))return{day:e.day+a,period:o}};function et(e,t,a){if(!c[t]||!Ze(e,t)||!ce(e,t))return!1;const o=P(e);return o.open.has(a)&&J(o.byKey["house"+t],a)}function qt(e,t){const a=c[t].like,o=(e.day+t)%3,r=[a,(a+1)%U.length,(a+5)%U.length];return[...r.slice(o),...r.slice(0,o)]}function Ht(e,t,a,o){return!et(e,t,a)||o!==c[t].like||p(e,t).hosted===e.day?e:T(e,t,1,{hosted:e.day,visits:(p(e,t).visits||0)+1})}function tt(e,t,a){const o=P(e);return o.open.has(t)&&J(o.byKey["shop"+a],t)&&Be(e,a)}function Ot(e,t,a,o,r){return!tt(e,t,a)||!de[a]?.stock.includes(o)||!qe[o]?e:He(e,o,r)}const Dt=e=>$[c[e].lane]+" Lane · Door "+(1+e%20),at={width:20},St=m(9,10),ot={Baker:["Brick oven","furn","Bread board","khubz","Loaf"],Weaver:["Floor loom","nawl","Weaving table","makkuk","Scroll"],Courier:["Mail pigeonholes","palaceChanceryMail","Dispatch desk","risala","Letter"],Gardener:["Glass cabinet","nabta","Planting bench","zahra","Leaf pot"],Bookbinder:["Binding press","kitab","Binding bench","kitab","Book"],Potter:["Tile kiln","tin","Turning wheel","jarra","Blue vase"],Beekeeper:["Honey cabinet","asal","Packing bench","asal","Honey jar"],Carpenter:["Timber rack","lawh","Joinery bench","lawh","Pebble tray"],"Tea seller":["Tea stove","shay","Tea counter","shay","Teapot"],Dyer:["Drying frame","qumash","Dye basin","sibgh","Cut roses"]};function rt(e,t=e.id){const a=c[t];if(!a)return null;const o=p(e,t).studio||{},r=Math.floor(e.day/7)%4,s=Number.isInteger(o.guest)&&c[o.guest]&&o.guest!==t?o.guest:ye(t,(e.day+t)%2),u=(Math.floor(t/10)+a.lane)%2===1,n=(t+Math.floor(t/10)+2*a.lane)%4,i=ot[a.job],v=[],y=new Set;for(let d=4;d<11;d++)for(let f=1;f<19;f++)y.add(m(f,d));function w(d,f,g,b,W,q=1,S=1,k=1){u&&(b=at.width-b-q);const H=m(b+Math.floor(q/2),W),A={key:d,title:f,word:g,x:b,y:W,w:q,h:S,drawHeight:k,pos:H};v.push(A);for(let B=b;B<b+q;B++)for(let F=W-S+1;F<=W;F++)y.delete(m(B,F));return A}w("stock","Supplies","sunduq",1,3,3,1,3),w("craft",i[0],i[1],5,3,3,1,3),w("window","Window garden","nabta",9,3,2,1,3),w("book","Family shelf","kitab",12,3,3,1,3),w("post","Letter box","risala",16,3,3,1,2);const M=n===2?3:n===1?5:4,x=n===3?14:n===1?12:13;w("bench",i[2],i[3],M,7,3,1,2),w("table","Visitor’s table","siniyya",x,7,3,1,2);const L=n%2?2:1;w("seat","Window seat","maqad",L,10,3,1,2),w("shelf","Finished work",i[3],16-L,10,3,1,2),w("lamp","Reading light","misbah",1,7,1,1,2),w("plant","Flower stand","zahra",18,7,1,1,2);const[E,V]=[[M+1,5],[M+2,6],[M-1,5]][e.period];w("host",a.name,null,E,V,1,1,1.5);const[_,h]=[[x+1,6],[x+1,5],[x,6]][e.period];w("guest",c[s].name,null,_,h,1,1,1.5),w("exit","Door to the lane","bab",9,11,2),v.sort((d,f)=>d.y-f.y||d.x-f.x);const l=Object.fromEntries(v.map(d=>[d.key,d]));return{nodes:v,byKey:l,open:y,plan:n,reverse:u,caller:s,host:a,history:o,season:r,craft:i}}function ve(e,t){if(!t)return[];const a=[];if(t.y===3)for(let o=0;o<t.w;o++)a.push(m(t.x+o,4));else{for(let o=0;o<t.w;o++)a.push(m(t.x+o,t.y+1)),a.push(m(t.x+o,t.y-t.h));for(let o=0;o<t.h;o++)a.push(m(t.x-1,t.y-o)),a.push(m(t.x+t.w,t.y-o))}return a.filter(o=>e.open.has(o))}const ht=(e,t,a)=>ve(e,e.byKey[t]).includes(a);function zt(e,t,a){if(typeof a=="number")return se(e,t,a);let o=null;for(const r of ve(e,e.byKey[a])){const s=se(e,t,r);s&&(!o||s.length<o.length)&&(o=s)}return o}function Et(e,t,a){return e.nodes.findLast(r=>t>=r.x&&t<r.x+r.w&&a>=r.y+1-r.drawHeight&&a<r.y+1)?.key??m(Math.floor(t),Math.floor(a))}function Bt(e,t,a){const o=e.byKey[a];if(!o)return"up";const[r,s]=ie(t);return s===o.y?r<o.x?"right":"left":s<o.y?"down":"up"}function Ft(e,t,a){const[o,r]=ie(t+z[a]);return e.nodes.find(s=>r===s.y&&o>=s.x&&o<s.x+s.w)?.key}const Ie=[[0,"shade",0,"A seat in the shade","Hang a scrap of cloth where the first patch of shade touches the square.","People have been pausing there to introduce themselves."],[14,"pergola",2,"The jasmine arch","Mark the last opening flower before the shutters close.","The gardeners left a low stem for a child to measure."],[22,"hive",0,"First honey","Find the stall where a keeper is sharing the first small jar.","A spoonful went round the entire breakfast table."],[2,"trees",1,"Orchard ribbons","Choose a ribbon for the earliest tree to flower.","We counted eleven knots by the end of the street."],[12,"glass",0,"Little green roof","Help a grower label the smallest plant under cover.","The label is taller than its owner."],[19,"bench",1,"Rest a while","Save a place beside the walkers’ basket.","The last walker left a book for the next one."],[6,"library",2,"An open page","Find the book where people have pressed spring leaves.","An acacia leaf has left a fine gold outline."],[16,"tea",0,"Cool cups","Carry the first cup to the stall with the lowest counter.","The mint seller brought enough stems for seconds."],[15,"press",1,"The long squeeze","Check the label on the press before the lemons arrive.","Six families shared the juice from the final basket."],[3,"well",0,"A bucket between us","Find the rope before the early water round.","A knot on the rope marks the level on the hottest morning."],[5,"canopy",1,"The shared awning","Look for the cloth that shades two stalls at once.","A strip of white cloth marks where the stalls meet."],[10,"post",2,"Letters at sundown","Locate the last bundle of post before the evening cart.","Two replies came back on the very same cart."],[11,"trees",0,"The fig line","Find the tree where fruit baskets change hands.","The shortest picker kept the count in a paper book."],[18,"citrus",1,"The orange stall","Choose the fruit tree beneath the sellers’ new flag.","The shopkeeper tied a little flag to the last basket."],[9,"dates",0,"The first dates","Find a harvest basket that reached the market before the sun.","The last handful is reserved for the people cleaning up."],[4,"oven",1,"The open oven","Mark the tray that belongs to the street supper.","The baker cut a loaf long enough to cross two tables."],[17,"jars",2,"The olive circle","Match one of the glazed jars before the press closes.","Every jar has a loop tied by a different grower."],[7,"kiln",0,"Warm clay","Choose a sample for the potter to take into the courtyard.","The sample is marked with the grower’s initials."],[23,"salt",1,"White grains","Help mark the little packages for the kitchen gardens.","The cooks sent back bread with a few grains on top."],[8,"trays",2,"The tray walk","Spot the tray at the head of a line of neighbours.","They kept it level all the way to the supper table."],[21,"loom",1,"The last reeds","Meet the weavers making a mat from the last dry bundle.","Each weaver added a stripe before passing the shuttle."],[20,"library",0,"Under one cover","Find the book that holds everyone’s winter patterns.","The final pattern came folded into a tiny square."],[24,"canopy",1,"Silk over the square","Identify the woven cover before the market opens.","The reflected colours moved across the white wall all morning."],[13,"dye",2,"Night blues","Look for the last blue sample by lantern light.","We chose the shade that still looked blue after dark."],[1,"lantern",2,"Lantern row","Find the lantern that marks the quiet turn.","The lamp keeper saved a second light for the return walk."],[0,"bench",0,"A place beside me","Locate the long seat where neighbours share a blanket.","Two people brought blankets and five came to share."],[3,"mosaic",1,"Tile by tile","Find the drawing that started this year’s tile pattern.","The weavers drew the last square in coloured thread."],[5,"chest",2,"The travelling chest","Choose the box for the cloth that will travel with the morning cart.","Each lane added a scrap for the next town."]],Te=[{title:"The pressed flower",finish:"A tiny white petal slipped between the pages of the street book. In the spring light you can see a drawing of the entire lane through it.",steps:[["window","Begin where the morning light comes in."],["plant","A loose petal fell beside a taller flower."],["book","Look for the page where it came to rest."]]},{title:"The cool corner",finish:"Behind the cushion is a pattern for a shade cloth. A different neighbour tied each corner to make the last sunny seat cool.",steps:[["table","Someone set out a cup for you."],["lamp","Follow the shadow to the reading light."],["seat","Where would a tired visitor stop to rest?"]]},{title:"A harvest to share",finish:"A packing slip lists a second basket for every household. Each has a blank line for the name of someone to share it with.",steps:[["stock","Start where the supplies are stored."],["bench","Someone set a sample by the tools."],["post","The last receipt came in a letter."]]},{title:"The thread at the door",finish:"A thread leads from the sample to a winter border. Twenty small patterns, one for each house, meet at the last knot.",steps:[["book","Look between the family books."],["craft","A length of thread runs to the back work station."],["shelf","Follow it to the display near the door."]]}],Q=e=>e%28;function Y(e){const t=Q(e),a=Math.floor(t/7),[o,r,s,u,n,i]=Ie[t],v=Number(G[o].order[G[o].marks.indexOf(r)]),y=we({type:"mark",variant:r})?.word,w=o*20+(t*7+s*3)%20;return{index:t,lane:o,street:$[o],key:"mark"+v,mark:r,period:s,title:u,clue:n,reply:i,host:w,word:y,season:a,fair:Oe[a]}}const K=Ie.map((e,t)=>Y(t));function Ct(e){const t=Y(e.day),a={...e,id:t.host,period:t.period},o=P(a),r=o.byKey[t.key],s=o.groups[r.id].counter.pos+3*I;return{...a,civic:{...e.civic,target:t.key,festivalDay:e.day,last:{lane:t.lane,pos:s}}}}const We=(e,t=Q(e.day))=>{const a=e.civic?.festival?.[t];return Number.isSafeInteger(a)&&a>=0&&a<=e.day&&Q(a)===t?a:null},st=e=>We(e)===e.day;function Nt(e){const t=Y(e.day),a=[t.word,K[(t.index+1)%28].word,K[(t.index+4)%28].word,...U],o=[...new Set(a)].slice(0,3),r=(t.period+t.index+1)%3;return[...o.slice(r),...o.slice(0,r)]}function nt(e,t){const a=Y(e.day);if(c[e.id]?.lane!==a.lane||e.period!==a.period)return!1;const o=P(e);return o.open.has(t)&&J(o.byKey[a.key],t)}function Pt(e,t,a){const o=Y(e.day);if(!nt(e,t)||a!==o.word||st(e))return e;const r=p(e,o.host),s={...e.civic?.festival,[o.index]:e.day},u={...e.friends,[o.host]:{...r,points:Math.min(20,r.points+1),fair:e.day}},i=ee(e,o.season)?e.civic.trails:{...e.civic?.trails,[o.season]:{host:o.host,index:o.index,step:0}};return{...e,coins:e.coins+4,friends:u,civic:{...e.civic,festival:s,trails:i}}}function ee(e,t){const a=e.civic?.trails?.[t];return!a||!Number.isInteger(a.index)||K[a.index]?.season!==t||!Number.isInteger(a.host)||a.host!==K[a.index].host||!Number.isInteger(a.step)||a.step<0||a.step>3||We(e,a.index)==null?null:{...a,season:t,...Te[t],done:a.step===3}}const Yt=e=>Te.map((t,a)=>ee(e,a)).filter(Boolean);function Lt(e,t,a){const o=ee(e,t);if(!o||o.done||o.host!==e.id||!ht(rt(e),o.steps[o.step][0],a))return e;const r={host:o.host,index:o.index,step:o.step+1};return{...e,civic:{...e.civic,trails:{...e.civic.trails,[t]:r}}}}export{Et as $,Z as A,wt as B,Qe as C,gt as D,ke as E,j as F,N as G,ye as H,It as I,At as J,xt as K,ce as L,pe as M,bt as N,Ye as O,Re as P,rt as Q,St as R,ie as S,Yt as T,Be as U,ht as V,lt as W,Bt as X,Lt as Y,zt as Z,Ft as _,st as a,z as a0,qt as a1,Ct as a2,ee as a3,nt as a4,Nt as a5,Pt as a6,he as a7,I as a8,ze as a9,dt as aa,J as ab,le as ac,de as ad,se as ae,ct as af,ft as ag,m as ah,Ot as ai,yt as aj,et as ak,Ht as al,Tt as am,Wt as an,we as b,K as c,G as d,Y as e,We as f,X as g,Fe as h,Ze as i,Xe as j,ut as k,vt as l,Je as m,ge as n,jt as o,be as p,pt as q,p as r,Ue as s,P as t,me as u,kt as v,Ce as w,Mt as x,Dt as y,mt as z};
