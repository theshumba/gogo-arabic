import{r as T,u as wa,j as m,t as Ga}from"./index-DAwATZ__.js";import{a6 as Ua,G as Ot,X as Ja,a0 as Qa,a1 as Va,P as _a,S as Za,a7 as fo,a8 as Xa,a9 as ma,aa as pa,ab as De,ac as ya,W as Qt,ad as Wt,ae as ga,T as eh,U as th}from"./RevampWorld-CrLEfbmx.js";import{a as oh}from"./deckInput-BzAeIJOx.js";import{A as Vt,a as A,p as ah,t as hh,w as rh,g as nh,c as ba}from"./lamp-Bilwz6nZ.js";import{s as sh,w as ih,p as G,l as ce,m as H,a as At,d as k,b as oe,t as Je}from"./arcades-tR-8ANmY.js";const ka=["STO-LIB-1","STO-LIB-2","STO-LIB-3","STO-LIB-4","STO-LIB-5","STO-LIB-6","MAS-LIB"];function lh(o,t,e,h){const a=ka.indexOf(o);if(a===0&&t===4){const i=[["لَا","Don’t"],["أَنَا","I"],["تَأْتِي","come"],["أُمِّي","Mum"],["بِخَيْرٍ","well"]],u=[3,1,4,0,2];return{title:"Leave the paper here and carry the five words over the step.",items:i,next:u[h],note:h+" of 5 · Start with the person he’s writing to.",prompt:h?[0,1].map(d=>u.slice(0,h).map(f=>i[f][d]).join(" ")):void 0,ready:h===5,miss:"Mazin unfolds his hand and counts on his fingers. His mother first, then two words about himself. The warning takes the last two."}}if(a===1&&t===4){const i=[["الْمَاءُ فِي الْبِئْرِ.","The water in the well."],["الْبَيْتُ فِي آخِرِ الطَّرِيقِ.","The house at the end of the road."],["الْجَمَلُ يَشْرَبُ الْمَاءَ.","The camel drinks water."],["الْبِئْرُ قُرْبَ الْبَيْتِ.","The well near the house."]];return{title:"Sew the loose leaves. The last word joins the next first word, even if its final vowel changes.",prompt:[["رَفَعَ رَأْسَهُ الْجَمَلُ.","The camel raised its head."],i[2],i[0],i[3]][h],note:h+5+" of 9 leaves sewn. The thin slip stays loose.",items:i,next:[2,0,3,1][h],ready:h===4,miss:"Rafiq’s camel drinks the well and the well walks home. Unpick the last stitch."}}if(a===2&&t===6)return{marks:!0,title:"Put one mark over the first letter. Use the matching slip, then show Dima why.",items:[["جُ",""],["جَ",""]],next:1,ready:h===1,miss:"Dima tries grammar. Basil goes right back to the cover and asks you to try again."};if(a===3&&t===4)return{title:"Read the order with different dots. Stop at the word that makes sense.",items:[["خُبْزٌ","Bread"],["حِبْرٌ","Ink"],["خَبَرٌ","News"]],next:0,ready:h===1,echo:[null,["وَصَلَ الْحِبْرُ. شُكْرًا لَكُمْ. تَعَشَّيْنَا تَمْرًا.","The ink arrived. Thank you. We had dates for supper."],["وَصَلَ الْخَبَرُ. وَمَتَى يَصِلُ الْعَشَاءُ؟","The news arrived. When will supper come?"]],miss:"Think of the four people on the roof. Which one would they want still warm?"};if(a===4&&t===6){const i=[["الشَّفَقُ","Twilight"],["ظَلَامٌ","Darkness"],["ضَوْءُ الْفَجْرِ","Dawn light"],["فَرَاغٌ","A gap"]],u=e[4]==="1",d=u?[0,3,1,2]:[0,1,3,2];return{title:"Lay out four observations. Leave a blank for the hour of sleep.",items:i,next:d[h],ready:h===4,note:(u?"You missed the first watch. ":"Lamis slept through the second watch. ")+d.slice(0,h).map(f=>i[f][1]).join(" · "),miss:"Check the watch record. Mark the hour nobody observed, even if it spoils the page."}}if(a===5&&t===6)return{title:"File each report according to its source.",items:[["رَأَيْتُ","I saw"],["سَمِعْتُ","I heard"],["لَا نَدْرِي","We don’t know"]],prompt:[["وَقَفْتُ عِنْدَ الْبَابِ وَعَدَدْتُ ثَلَاثَةَ جِمَالٍ.","I stood at the door and counted three camels."],["ثَلَاثُونَ جَمَلًا. لَا اسْمَ عَلَى الْوَرَقَةِ.","Thirty camels. No name on the sheet."],["أَخْبَرَنِي الْخَبَّازُ عَنِ السَّيْلِ.","The baker told me about the flood."]][h],next:[0,2,1][h],ready:h===3,note:h+" of 3 filed",miss:"Who was there? Separate an eyewitness, a second-hand report and an unsigned number."};if(a===5&&t===9&&e[8]==="2")return{title:"Latif has his ruler ready. Point high or low on the wall, or put down the ruler.",items:[["إِلَى رَأْسِي.","Up to my head."],["إِلَى رُكْبَتِي.","Up to my knee."],["لَا أَعْرِفُ.","I don’t know."]],choose:!0,next:0,ready:h>0,note:h===3?"Latif has put the ruler away.":h?"A blue line for your guess. Would you sign beneath it?":"Latif can rub a line out."};if(a===6&&t===8)return{title:"Set one thing beside each line.",items:[["خُبْزٌ","Bread"],["حِبْرٌ","Ink"],["خَبَرٌ","News"]],prompt:[["لَمْ يَبْقَ لِي … وَالصَّفْحَةُ لَمْ تَتِمَّ.","I have no … left and the page is unfinished."],["وَجَاءَتْنِي بِشَيْءٍ مِنَ … وَهُوَ سَاخِنٌ.","She brought me some … while it was hot."],["لَا … مِنَ الْبَيْتِ.","No … from home."]][h],note:h+" of 3 meanings restored",next:[1,0,2][h],ready:h===3,echo:[[["لَمْ يَبْقَ لِي خُبْزٌ وَالصَّفْحَةُ لَمْ تَتِمَّ.","I have no bread left and the page is unfinished."],null,["لَمْ يَبْقَ لِي خَبَرٌ وَالصَّفْحَةُ لَمْ تَتِمَّ.","I have no news left and the page is unfinished."]],[null,["وَجَاءَتْنِي بِشَيْءٍ مِنَ الْحِبْرِ وَهُوَ سَاخِنٌ.","She brought me some ink while it was hot."],["وَجَاءَتْنِي بِشَيْءٍ مِنَ الْخَبَرِ وَهُوَ سَاخِنٌ.","She brought me some news while it was hot."]],[["لَا خُبْزَ مِنَ الْبَيْتِ.","No bread from home."],["لَا حِبْرَ مِنَ الْبَيْتِ.","No ink from home."],null]][h],miss:"Ilyas holds the place with his finger. Try reading the line with another set of dots."}}function dh(o,t,e){const{i:h,at:a}=o;return h===0&&(o.x=a===0||a===3||a===4||a>10?160:a<3?94:a===8||a===9?205:237),h===1&&(o.n=a<4?0:a>4?4:e,o.x=a===4?[121,148,175,202,229][e]:a>5?229:139),h===2&&(o.n=a>=7?3:a===6?2:1,o.x=a===4?t[3]==="0"?251:100:a===5?75:a===7&&t[6]==="0"?240:a===9?[75,156,282][t[8]]:160),h===3&&(o.n=a<4?-1:a===4?e-1:a===5?1:2,o.x=a===3&&t[0]==="1"?91:a===5?64:a===7?254:a===9&&t[8]==="0"?160:201),h===4&&(o.gap=t[4]==="1"?1:2,o.seen=a<4||a===4?1:a===5?3:a===6?e:4,o.x=a===6?61+65*Math.min(3,e):a>6?t[8]==="1"?132:193:158),h===5&&(o.n=a===9&&t[8]==="2"?[0,5,2,0][e]:0,o.x=a===6&&e?[46,254,150][e-1]:a<=2?t[0]==="1"?254:46:a===8?205:160,o.boxes=a<6?0:a===6?e:3),h===6&&(o.used=[1,0,2].slice(0,a<8?0:a===8?e:3),o.x=a===8?[161,206,116,161][e]:a===3?209:a===7?112:161),o}function uh(o,t,e){const{i:h,at:a}=o;return t&&!t.ready?h===3?[64,160,256].map(i=>e(i,112,74,61)):h===5&&a===9?[e(160,22,115,36),e(160,56,115,32)]:h===5?[46,150,254].map(i=>e(i,154,77,62)):h===6?[e(75,134,68,56),e(247,134,68,56),e(160,161,68,56)]:[]:h===0&&a===0?[e(74,91,134,148),e(246,91,134,148)]:h===2&&a===3?[e(268,86,70,68),e(84,61,57,68)]:h===2&&a===6?[e(268,86,70,68),e(160,106,73,58)]:h===3&&a===6?[e(256,112,73,61),e(64,112,73,61)]:h===5&&a===6?[e(150,154,77,62),e(46,154,77,62)]:[]}function fh(o,t,e,h,a){const i=ka.indexOf(o);return i===0&&t===6&&!h&&e[5]!=="0"?{...a,effect:e[5]==="1"?"Rima brings him a glass and sends the other readers back to their tables. This time he wants to say it himself.":"Adil puts the seal back in his pocket. He says he can stay for one more line."}:i===1&&t===10&&h===1&&e[9]==="1"?{...a,effect:"Farid rubs his thumb over the mark and turns the book for you. The last letter of his name trails off into a pool of ink."}:i===2&&t===9&&h===0&&e[8]==="1"?{...a,effect:"He leaves the forty pages in their wrapper, but brings his stand to the window. Nobody else hears Basil ask him to read the book aloud."}:i===2&&t===11&&h===0?{...a,effect:e[9]==="0"?"Nadim lifts a hand. He heard Basil say “I told them.” So did you.":"Basil calls “I told them.” Nadim leans forward and you repeat it once for him."}:i===3&&t===5&&h===0&&e[3]==="2"?{...a,effect:"One ink bottle in the basket. No bread. Yusra runs back for the chalk while Hamid catches the departing baker."}:i===4&&t===9&&h===0&&e[8]==="1"?{...a,effect:"Hani ties the signed sheet to the empty card. Lamis checks the string. Both go to the Archives."}:i===5&&t===9&&h===0&&e[8]==="2"?{...a,effect:"You tell him you were in the groves. He rubs out the blue line on the wall and moves your report to the box in the middle."}:i===6&&t===12&&h===0&&e[11]==="0"?{...a,effect:"Ilyas shifts the pen you left beside the word for ink. Its point falls exactly where the missing dot would be."}:a}const Ia=["STO-MKT-1","STO-MKT-2","STO-MKT-3","STO-MKT-4","STO-MKT-5","STO-MKT-6","MAS-MKT"];function ch(o,t,e,h){const a=Ia.indexOf(o);if(a===0&&t===6){const i=[["وَالْمِلْعَقَةُ؟","And the spoon?"],["وَالشَّمْسُ؟","And the sun?"],["وَالْغِطَاءُ؟","And the cover?"]];return{instead:["قُولِي لَهُ مَا يَفْعَلُ بِالْجَرَّةِ وَاسْمَعِي مَا يَرُدُّ عَلَيْكِ.","Give him the instructions. Check what he says back."],title:"Follow Adil’s gestures. Give all three instructions.",items:[["ضَعْهَا فِي الظِّلِّ.","Keep it in the shade."],["لَا تُحْكِمْ إِغْلَاقَهَا.","Don’t shut it tight."],["أَطْعِمْهَا كُلَّ صَبَاحٍ.","Feed it every morning."]],next:[[2,0,1],[0,1,2],[1,2,0]][e[5]][h],ready:h===3,prompt:i[[[0,1,2],[1,2,0],[2,0,1]][e[5]][h]],note:h+" of 3 carried to "+["Mazhar","Rida","Munawar"][e[5]],miss:"Adil acts it out. A spoon to his hat for feeding. Then his shadow over the jar, the hat loose on top."}}if(a===1&&t===4){const i=e[3]==="0"?1:2,u=[["أَبَدًا","Never"],["فُولًا","Beans"],["الْيَوْمَ","Today"],["نُرِيدُ","We want"],["عَدَسًا","Lentils"]],d=[3,1,2],f=d.slice(0,h);return{instead:["تَذَكَّرِي مَا قَالَهُ بَشِيرٌ.","Recall Bashir’s message."],title:"Ten steps for each word you remember. Then decide what you’ll tell Harun.",items:u,prompt:f.length?[f.map(n=>u[n][0]).join(" "),f.map(n=>u[n][1]).join(" ")]:i===2?["نُرِيدُ فُولًا الْيَوْمَ.","We need beans today."]:void 0,next:d[h],ready:h===3,note:h*10+" of 30 steps across the square",miss:"Bashir points to the beans and shouts, “We want beans today.”"}}if(a===2&&t===4){const i=[["مِسْمَارٌ","Nail"],["مِقْبَضٌ","Handle"],["طِينٍ","Clay"],["مِنْ","Of"],["حَدِيدٍ","Iron"]];return{instead:["ضَرْبَةٌ ثُمَّ كَلِمَةٌ. أَيَّ كَلِمَةٍ سَمِعْتِ؟","A hammer blow, a word. What did you catch?"],title:"Catch each word in the pause.",ask:"Raise a finger",dismiss:"Let him carry on",items:i,next:[1,3,2][h],ready:h===3,note:h+" of 3 words between the blows",prompt:[i[1],i[3],i[2]][h],cover:!0,miss:"You raise a finger. Idris puts the hammer down and repeats the request."}}if(a===2&&t===5)return{title:"Take what each maker asked for to the right bench.",items:[["سَلْمَى","Salma"],["إِدْرِيسُ","Idris"],["هُدَى","Huda"]],prompt:[["مِسْمَارٌ مِنْ حَدِيدٍ","An iron nail"],["مِقْبَضٌ مِنْ طِينٍ","A clay handle"],["رُقْعَةُ قُمَاشٍ","A cloth patch"]][h],next:[2,1,0][h],ready:h===3,note:h+" of 3 requests delivered",miss:"Who asked for it? Huda hangs thread. Idris has a lid. Salma has wet clay."};if(a===3&&t===3){const i=h.toString(2).split("1").length-1;return{title:"Take one coin out of each purse. Touch it again to put the coin back.",mask:!0,items:["First","Second","Third","Fourth"].map(u=>["",u]),ready:i===4,note:i+" on the paper. "+(20-i)+" left with Salma."}}if(a===4&&t===4)return{title:"Wait for the last line before pointing.",items:[["الْمِصْبَاحُ","Lamp"],["الْخَمِيرَةُ","Leaven"],["الْإِبْرِيقُ","Jug"],["أَنْتَظِرُ","Wait"]],prompt:[["أَكْبَرُ إِذَا أَطْعَمْتِنِي.","I grow when you feed me."],["وَأَمُوتُ إِذَا أَغْلَقْتِ بَابِي.","I die when you close my door."],["أَنَامُ فِي جَرَّةٍ.","I sleep in a jar."]][h],instead:["مَنْ أَنَا؟","Who am I?"],next:[3,3,1][h],ready:h===3,note:h===3?"How will you give the answer?":"Line "+(h+1)+" of three",miss:h<2?"Razan holds up a hand. There’s another line.":"A lamp needs feeding too. Which of these sleeps in a jar?"};if(a===5&&t===6){const i=e[4]==="2",u=[["عَرَبَةٌ","Cart"],["كِيسٌ","Sack"]],d=h===0||h===3;return{title:"Replace each pebble. What does Suhayl have on the road?",items:d?u:[u[1],u[0]],next:+(i===d),ready:h===4,note:h+" of 4 loads",prompt:h<4?[["الْحَصَاةُ الْأُولَى","The first stone"],["الْحَصَاةُ الثَّانِيَةُ","The second"],["الْحَصَاةُ الثَّالِثَةُ","The third"],["الْحَصَاةُ الْأَخِيرَةُ","The last"]][h]:void 0,miss:i?"The wax is set. What did Suhayl put on his only cart?":"Rim asked in time. What does Suhayl need three more of?"}}if(a===6&&t===10){const i=[["الْآنَ","Now"],["سَاخِنٌ","Hot"],["وَاحِدٌ","One"],["رَغِيفٌ","Loaf"],["فُتَاتٌ","Crumbs"],["غَدًا","Tomorrow"]],u=[3,2,1,0];return{title:"Give the clerk four words.",items:i,next:u[h],ready:h===4,prompt:h?[0,1].map(d=>u.slice(0,h).map(f=>i[f][d]).join(" ")):void 0,note:h+" of 4 · "+["Name the thing.","How many?","What’s it like?","When?","The clerk tries all four in one breath."][h],echo:[["هَلْ نَبْدَأُ بِالْوَقْتِ؟","Do we start with the time?"],null,null,null,["لِي فِي كُمِّي الْآخَرِ شَيْءٌ مِنْهُ.","I still have some in my other sleeve."],["أَقْرَأُ فَصْلًا آخَرَ إِذَنْ.","Time to read another chapter then."]],miss:"Try the four again. You can look back at the agreement."}}}function wh(o,t,e){const{i:h,at:a}=o;return h===0&&(o.gone=a>=7,o.driver=o.gone&&t[6]==="0"?Number(t[5]):null,o.spilt=t[1]==="2"&&a<5,o.lift=a<=1?2:a<5?6:4,o.x=a===6?[80,146,237][t[5]]:a>=7?211:147),h===1&&(o.steps=a<4?0:a===4?10*e:30,o.x=a<4?79:a===4?70+e*60:a<8?234:a===8?89:160,o.meet=t[4]==="2"||t[9]==="0"),h===2&&(o.x=a===5&&e?[265,160,55][e-1]:[160,56,264,250,160,56,164,246,123,236,56,154,154][a],o.high=a!==4||e===0,o.repaired=[2,1,0].slice(0,a<5?0:a===5?e:3),o.clay=t[3]==="1"||t[10]==="0"),h===3&&(o.placed=a<3?0:a===3?e:15,o.x=a>=6&&t[5]==="0"?231:a<6?159:111),h===4&&(o.gone=a>=9,o.x=a===0||a===1?101:a===5||a===6?t[4]==="1"?183:96:a>6&&a<9&&t[5]==="1"?248:t[4]==="1"?189:100),h===5&&(o.n=a<6?0:a===6?e:4,o.carts=t[4]!=="2",o.seal=t[4]==="2"||a>=7,o.x=a===5&&t[4]==="1"?99:a===6?97+43*Math.min(e,3):160),h===6&&(o.complete=t[0]==="1"||a>14,o.hi=!o.complete&&a>=4&&a<=5,o.x=a===0?154:a===1?106:a===2||a===3?160:a===5?216:a>=14&&t[7]==="0"?155:178),o}function mh(o,t,e){const{i:h,at:a}=o;if(t&&!t.ready){if(h===2&&a===5)return[55,160,265].map(i=>e(i,102,89,75));if(h===4)return[54,100,142].map(i=>e(i,106,42,56));if(h===3)return[103,136,169,202].map(i=>e(i,112,33,56))}return h===0&&a===5?[e(45,138,65,68),e(160,167,56,48),e(270,138,70,68)]:h===1&&a===0?[e(65,63,111,104),e(255,63,111,104)]:h===2&&a===1?[e(265,98,88,73),e(160,98,88,73)]:h===2&&a===3?[e(160,98,88,73),e(55,98,88,73)]:h===4&&a===5?[e(213,139,41,49),e(262,119,55,62),e(100,85,139,106)]:h===6&&a===12?[e(160,110,57,60),e(100,110,57,60)]:h===6&&a===14?[e(220,110,57,60)]:[]}function ph(o,t,e,h,a){const i=Ia.indexOf(o);return i===0&&t===11&&h===0&&e[6]==="1"?{...a,effect:"Sanaa has baked with it and fed her forty. A jar of what’s left travels between sacks of salt. Adil marks it “Bread?”"}:i===0&&t===11&&h===0&&e[5]==="2"?{...a,effect:"Munawar repeats the address, looks at the empty space for the house, then sails with the jar in the shadow of his mast."}:i===1&&t===8&&h===0&&e[7]==="0"?{...a,effect:"Bashir starts explaining. Then he spots Harun’s handwriting on the little packet of lentils. He runs a finger under the line, twice."}:i===1&&t===11&&h===0&&e[9]==="0"?{...a,effect:"Two hands reach for the sack at once. Harun says he hasn’t yet spent his half of the price of the old sign. Bashir has kept his half too."}:i===2&&t===10&&!h&&e[3]==="1"?{...a,effect:"She gives you the first nail, a little bent where the wet clay came away from her bench. You fold clean cloth round it for the Camp."}:i===2&&t===11&&h===0&&e[8]==="2"?{...a,effect:"Nabil works through supper. He has all three repairs but the last plate is empty. Huda sends a loaf over with a note tied round it."}:i===3&&t===9&&e[5]==="3"?{...a,effect:"Adnan counts Kamal’s coins again at the door. Kamal takes them back. Coffee comes to the table after that, a little cold."}:i===4&&t===10&&e[5]==="1"?{...a,effect:"You give Razan your answer from the step. The traveller watches you settle into the seat you kept."}:i===6&&e[0]==="1"&&t===4&&h===0?{...a,effect:"Tahir tells the lad about you. You remembered the word for “now” right at the beginning."}:a}const va=["STO-FRM-1","STO-FRM-2","STO-FRM-3","STO-FRM-4","STO-FRM-5","STO-FRM-6","MAS-FRM"];function Le(o,t,e,h,a,i,u){return{title:t,items:e,next:h[o],ready:h.length===o,prompt:a[o],note:i,miss:u}}function yh(o,t,e,h){const a=va.indexOf(o);if(a===0&&t===6)return Le(h,"Three carrots for Samah. Tap the first bed three times.",[["الْحَوْضُ الْأَوَّلُ","First bed"],["الْحَوْضُ الثَّانِي","Second bed"]],[0,0,0],[["جَزَرَةٌ وَاحِدَةٌ","One carrot"],["جَزَرَتَانِ","Two carrots"],["ثَلَاثُ جَزَرَاتٍ","Three carrots"]],h+" of 3 in the basket","The children will be here tomorrow for the bed on your right.");if(a===1&&t===6)return Le(h,"Three stones on the wall. Lay the rule in order.",[["الْحَقْلُ","Field"],["الْحَجَرُ","Stone"],["الْبُسْتَانُ","Garden"]],[2,1,0],[["مَاذَا نَسْقِي أَوَّلًا؟","What gets water first?"],["مَاذَا يَلْمَسُ الْمَاءُ؟","What does the water touch?"],["وَبَعْدَ ذَلِكَ؟","And then?"]],h+" of 3 stones on the wall","Garden first. Watch the water, then see to the field.");if(a===1&&t===7)return Le(h,"Turn the wheel together. Count up from one.",[["ثَلَاثَةٌ","Three"],["وَاحِدٌ","One"],["عَشَرَةٌ","Ten"],["اِثْنَانِ","Two"]],[1,3,0],[["هَلْ نَبْدَأُ؟","Shall we start?"],["وَاحِدٌ، ثُمَّ...","One, then…"],["اِثْنَانِ، ثُمَّ...","Two, then…"]],["Hanan and Shafi take hold.","One spoke turns.","The left gate lifts.","A stream reaches the fields."][h],"Shafi stops to get his breath. One, two, three.");if(a===2&&t===5)return Le(h,"Match each guest with a jar. Point to the jar or choose below.",[["كُمَّثْرَى","Pear"],["رُمَّانٌ","Pomegranate"],["تُفَّاحٌ","Apple"]],[2,0,1],[["أُحِبُّ الْفَاكِهَةَ الصُّلْبَةَ.","I like firm fruit."],["أُرِيدُ شَيْئًا حُلْوًا لَيِّنًا.","I’d like something sweet and soft."],["مَاذَا عِنْدَكِ مِنَ الْحَامِضِ؟","What have you got that’s sour?"]],h+" of 3 guests served","Remember the pear on the left, pomegranate in the middle and apple on the right.");if(a===3&&t===4)return Le(h,"Take Dawud round the yard. Tap each thing he needs to see.",[["الْحَوْضُ","Trough"],["الْبَابُ","Gate"],["الْأَثَرُ","Track"]],[0,1,2],[["مِنْ أَيْنَ يَخْرُجُ الْمَاءُ؟","Where does the water escape?"],["وَمِنْ أَيْنَ خَرَجَتِ الشَّاةُ؟","Which way did the sheep get out?"],["وَمِنْ أَيْنَ مَرَّتِ الْبَقَرَةُ الْأَخِيرَةُ؟","Which way did the last cow go?"]],h+" of 3 things reported","Water low on the left. A loose gate in the middle and tracks on the ground.");if(a===4&&t===5){const i=[["ذِرَاعِي","My arm"],["ذِرَاعُ عِمْرَانَ","Imran’s arm"],["الرَّغِيفُ","Loaf"],["الْخَيْطُ","String"]][e[3]];return Le(h,"Compare each board with the thread by the oven.",[["أَقْصَرُ","Shorter"],["أَطْوَلُ","Longer"],["مِثْلُهُ","Same length"]],[1,0,2],[["عَلَى الْخَشَبَةِ الْأُولَى أَرْبَعُ زِيَادَاتٍ.","Four notches over on the first board."],["يَنْقُصُ الثَّانِيَةَ شِبْرٌ.","The second is a span short."],["يَلْتَقِي الطَّرَفَانِ هُنَا.","Both ends meet here."]],i[1]+" · "+h+" of 3 boards checked","If it runs past both marks choose longer. Misses one mark? Shorter.")}if(a===5&&t===7){const i=e[1]==="0";return Le(h,i?"Call from the cart. Which team goes to which door?":"Under the tree. Where is each leader taking a team?",[["الْحَظِيرَةُ","Barn"],["الْمَطْبَخُ","Kitchen"],["مَكْتَبَةُ الْبُذُورِ","Seed library"]],i?[0,1,2]:[2,0,1],i?[["حَنَانُ أَوَّلًا.","Hanan first."],["ثُمَّ شَافِي.","Then Shafi."],["نُوحٌ أَخِيرًا.","Nuh last."]]:[["نُوحٌ مَعَ قَمْحِ السَّنَةِ الْقَادِمَةِ.","Nuh with next year’s wheat."],["حَنَانُ فِي الطَّرِيقِ الطَّوِيلِ.","Hanan on the long road."],["شَافِي عَلَى اللَّوْحِ.","Shafi on the plank."]],h+" of 3 leaders ready","Barn on the left for Hanan, kitchen in the middle for Shafi. Nuh will go to the right.")}if(a===5&&t===9){const i=e[7]==="1";return Le(h,i?"Move two shares. Who will take each one and who stays?":"What did the kitchen want in each basket?",i?[["شَافِي","Shafi"],["نُوحٌ","Nuh"],["حَنَانُ","Hanan"]]:[["الْبَصَلُ","Onions"],["الْقَمْحُ","Wheat"],["الْكَيْلُ","Measure"]],i?[1,0,2]:[1,2,0],i?[["لِمَكْتَبَةِ الْبُذُورِ","For the seed library"],["لِلْمَطْبَخِ","For the kitchen"],["مَنْ يَبْقَى؟","Who stays?"]]:[["السَّلَّةُ الْأُولَى","First basket"],["الثَّانِيَةُ","Second"],["الثَّالِثَةُ","Third"]],i?h+" of 3 leaders called.":h+" of 3 baskets packed.",i?"Hanan has her share. Nuh kept back next year’s wheat.":"Read the kitchen slip again. The third basket stayed empty so the cook could put something in it.")}if(a===6&&t===8){const i=e[1]==="1",u=[["ثَلَاثَةٌ","Three"],["اِثْنَانِ","Two"],["أَرْبَعَةٌ","Four"],["وَاحِدٌ","One"]],d=[3,1,0,2];return Le(h,i?"Slide one word at a time under the door. Count from one to four.":"Call the steps to Nuh from one to four.",u,d,[["اِبْدَئِي الْآنَ.","Begin now."],...d.map(f=>u[f])],"On the sill · "+h+" of 10 steps","Move a pebble for each step. You can stop after four.")}}function Lo(o){const t=o[7]==="1"?2:1,e=o[12]==="1"?9:10,h=[];for(let a=1;a<=e;a++){if(a%t)continue;const i=o[4]==="1"?272-21*a:41+21*a,u=a===5||a===6?[0,-8,8][o[9]]:0;h.push([i,u??0])}return h}function gh(o,t,e){const{i:h,at:a}=o;if(h===0&&(o.sacks=t[0]===void 0?null:t[0]==="1",o.x=a===6?85:a===7?229:a===8?255:a===9?102:159,o.picked=a<6?0:a===6?e:3),h===1&&(o.run=a>7||a===7&&e===3,o.fed=a<8||t[10]==="0",o.cloud=a>=4&&t[3]==="1",o.placed=a<6?0:a===6?e:3,o.x=a===9||a===10?181:a===6?125+Math.min(2,e)*33:158,o.wheel=a===7?e:0),h===2&&(o.long=t[6]==="1",o.n=a<3?0:a===3?1:a<=6?2:3,o.x=a===3?69:a===4?251:a===5&&e?[251,69,160][e-1]:160),h===3&&(o.closed=a>4,o.groups=t[9]==="0",o.x=a===4&&e?[97,144,233][e-1]:a===3?229:148),h===4&&(o.long=t[6]==="1",o.finish=a>=8,o.x=a===1||a===4||a===10?198:a===7||a===8?121:153,o.size=a===5?[88,39,60,60][e]:a>5&&!o.long?60:88),h===5){if(o.ended=a>7,o.loads=[0,0,0],a===7)for(const i of(t[1]==="0"?[0,1,2]:[2,0,1]).slice(0,e))o.loads[i]=1;o.ended&&(o.loads=t[7]==="1"&&a<=9?[[3,0,0],[2,0,1],[1,1,1]][a===8?0:Math.min(e,2)]:[1,1,1]),o.x=a>=12&&t[11]==="1"||a<12&&t[1]==="1"?71:160}return h===6&&(o.closed=a<14,o.grown=!1,o.count=a<8?0:a===8?e:a<=10?4:a===11?6:a===12?8:t[12]==="1"?9:10,o.row=Lo(t),o.worker=t[4]==="1"?35:269),o}function bh(o,t,e){const{i:h,at:a}=o;return t&&!t.ready?h===0?[49,271].map(i=>e(i,140,65,76)):h===2?[69,160,251].map(i=>e(i,119,81,70)):h===3?[e(47,140,70,65),e(150,83,120,44),e(214,133,72,52)]:h===5&&a===7?[48,160,272].map(i=>e(i,82,83,125)):[]:h===1&&a===3?[e(268,101,48,42),e(84,73,46,49),e(270,44,50,47),e(213,119,43,47)]:h===1&&a===9?[e(212,168,51,48)]:h===2&&a===3?[e(69,119,81,70),e(251,119,81,70)]:h===2&&a===5?[e(160,119,81,70),e(69,119,81,70)]:h===4&&a===0?[e(201,94,45,44),e(73,64,101,79)]:h===5&&a===1?[e(160,166,91,49),e(41,159,72,66)]:[]}function kh(o,t,e,h,a){if(!a.ok)return a;const i=va.indexOf(o);if(i===0&&t===10&&e[4]==="2")return{...a,effect:a.effect+" There’s a hoe by the gate with your name on it. Your shift ends at the next bell."};if(i===0&&t===10&&e[4]==="1")return{...a,effect:"When you turn the sheet over the witness’s name is still there. Naim slips the agreement into a dry box."};if(i===1&&t===11&&e[3]==="1")return{...a,effect:"The sun disappears. This time Hanan watches the foot of the stone instead of waiting for the shadow to return."};if(i===2&&t===11&&e[6]==="2")return{...a,effect:"The tired traveller sends back the lid. Someone scratched the word for sour into the wood."};if(i===3&&t===8&&e[1]==="1")return{...a,effect:"You cross out the guess in the morning book. Yahya adds a tiny mark beside the ninth notch for her new calf."};if(i===4&&t===9&&e[6]==="1")return{...a,effect:"The next loaf is folded twice. Imran writes the word for “whose” beside the long mark."};if(i===5&&t===11&&e[7]==="1")return{...a,effect:a.effect+" You cut the onion very thin. Even Fathi asks for the names to be called out again."};if(i===6&&t===13){const u=Lo(e).length;return{...a,effect:"The bar lifts. "+u+" little hollows remain. "+["A straight row.","A bend towards the mill.","A bend towards your window."][e[9]]}}return a}const Ta=["STO-CMP-1","STO-CMP-2","STO-CMP-3","STO-CMP-4","STO-CMP-5","STO-CMP-6","MAS-CMP"],Zo=["","STO-LIB-3","STO-MKT-1","MAS-FRM"],Ih=[[["بَابٌ","Door"],["سَلَّةٌ","Basket"],["رَغِيفٌ","Loaf"]],[["كِتَابٌ","Book"],["جَمَلٌ","Camel"],["بَيْتِي","My house"]],[["جَرَّةٌ","Jar"],["خَمِيرَةٌ","Leaven"],["قُبَّعَةٌ","Hat"]],[["طَاحُونَةٌ","Mill"],["عَنْزَةٌ","Goat"],["كُمٌّ","Sleeve"]]];function ke(o,t,e,h,a,i,u){return{title:t,items:e,next:h[o],ready:h.length===o,prompt:a[o],note:i,miss:u}}function vh(o,t,e,h){const a=Ta.indexOf(o);if(a===0&&t===6)return ke(h,"Set two cups where Sahm asks. Keep the third one on the tray.",[["الْأَبْيَضُ","White"],["الْأَحْمَرُ","Red"],["الْأَزْرَقُ","Blue"]],[0,1,2],[["لِأَبِي الْفِنْجَانُ الْأَبْيَضُ.","White for Father."],["وَلِي الْأَحْمَرُ.","Red for me."],["أَيُّهَا لَا نَمَسُّهُ؟","Which one shall we leave untouched?"]],h+" of 3 cups","White for his father. Red for Sahm. One cup stays where it is.");if(a===1&&t===4)return ke(h,"Draw the mark. Follow Rafi’s words.",[["الْقَاعِدَةُ","Base"],["الْخَطُّ الْقَصِيرُ","Short line"],["الْجَانِبُ الْأَيْمَنُ","Right side"],["الْجَانِبُ الْأَيْسَرُ","Left side"]],[3,2,0,1],[["اِصْعَدِي مِنَ الْيَسَارِ.","Up from the left."],["اِنْزِلِي فِي الْيَمِينِ.","Down on the right."],["صِلِي بَيْنَ الطَّرَفَيْنِ.","Join the ends."],["وَالْآنَ خَطٌّ تَحْتَهُ.","Now a line below it."]],h+" of 4 strokes in sand","Two sloping sides and a base, one line underneath. Left side first.");if(a===1&&t===6){const i=e[5]==="1",u=i?6:5;return{title:i?"Wipe the six marks. Count the triangles.":"Wipe the first five. The last belongs to the other herder.",items:["First","Second","Third","Fourth","Fifth","Sixth"].slice(0,u).map(d=>["",d]),mask:!0,markOff:"Wipe",markOn:"Restore mud",note:h.toString(2).split("1").length-1+" of "+u+" marks visible",ready:h===(1<<u)-1}}if(a===2&&t===8)return ke(h,"Tie the strip to the wall. Pass the spools to Haniya.",[["أَحْمَرُ","Red"],["أَزْرَقُ","Blue"],["أَبْيَضُ","White"]],[1,0,2],[["لَوْنُ الْمَاءِ","The colour of water"],["لَوْنُ التُّرَابِ بَعْدَ الْمَطَرِ","The earth after rain"],["الْخَيْطُ الْأَخِيرُ","The last thread"]],h+" of 3 spools","Think of the water first, then the wet earth. Leave white for the final tie.");if(a===3&&t===4){const i=Ih[e[3]];return{...ke(h,e[1]==="1"?"Three words are enough. Give the boy each one as he asks.":"A child takes up your three words. Help him with their order.",[i[2],i[0],i[1]],[1,2,0],[[["مِنْ أَيْنَ خَرَجْتِ؟","Where did you step out?"],["فِي أَيِّ شَيْءٍ؟","In what?"],["مَاذَا حَمَلْتِ؟","What did you carry?"]],[["مَاذَا قَرَأْتِ؟","What did you read?"],["مَاذَا رَأَيْتِ عَلَى الْغِلَافِ؟","What was on the cover?"],["أَيْنَ تَضَعِينَهُ؟","Where will you keep it?"]],[["مَا الَّذِي وَزَنْتِهِ؟","What did you weigh?"],["مَا الَّذِي يَرْتَفِعُ؟","What rises?"],["مَاذَا رَفَعَ عَادِلٌ؟","What did Adil lift?"]],[["أَيُّ بِنَاءٍ رَأَيْتِ؟","Which building?"],["مَنْ أَكَلَتْ؟","Who took a bite?"],["مَاذَا أَكَلَتْ؟","What did she eat?"]]][e[3]],h+" of 3 words on the rug","Husam feeds the fire while you think. "+i.map(u=>u[1]).join(" · ")),instead:["هَلْ أَسْأَلُكِ ثَلَاثَةَ أَسْئِلَةٍ؟","May I ask you three questions?"]}}if(a===3&&t===9)return ke(h,"Each person asks for a joining word. Every question keeps the fire going.",[["لِأَنَّ","Because"],["فَجْأَةً","Suddenly"],["أَوَّلًا","First"],["ثُمَّ","Then"]],[2,3,0,1],[["سَهْمٌ يَسْأَلُ عَنِ الْبِدَايَةِ.","Sahm asks for the start."],["وَمَاذَا حَدَثَ بَعْدَ ذَلِكَ؟","And what happened next?"],["لِمَاذَا؟","Why?"],["بِلَا مُقَدِّمَاتٍ!","Without warning!"]],h+" of 4 questions. No hurry.","First, then, because, suddenly. Burhan’s writing the lot down.");if(a===4&&t===3)return ke(h,"Walk up to the ridge. Read Lamis’s marks as you go.",[["الْغَرْبُ","West"],["الْجَنُوبُ","South"],["الشَّمَالُ","North"],["الشَّرْقُ","East"]],[2,1,0],[["أَيْنَ التَّلُّ؟","Where’s the hill?"],["وَأَيْنَ الْمَاءُ؟","Where’s the water?"],["وَأَيْنَ تَغِيبُ الشَّمْسُ؟","Where does the sun go down?"]],h+" of 3 directions","Up the hill to the north. The water is south of the tent. The sun sets in the west.");if(a===4&&t===8)return ke(h,"Trace the two charts against the light. Name what you see.",[["الْوَادِي","Valley"],["الْمَاءُ","Water"],["التَّلُّ","Hill"]],[2,0,1],[["فِي أَعْلَى الْخَرِيطَةِ","At the top"],["عَلَى أَحَدِ الْجَانِبَيْنِ","To one side"],["فِي الْجَنُوبِ","To the south"]],h+" of 3 features traced","Hill at the top, valley to one side, a little pool below.");if(a===5&&t===4){const i=e[0]==="0";return{...ke(h,"Repeat just your message for three travellers. Each takes one roll.",[["تَغَيَّرَ الْمَوْعِدُ","The time changed"],["تَغَيَّرَتِ الْوِجْهَةُ","The destination changed"],["وَلَمْ يَتَغَيَّرِ الْمَوْعِدُ","And the time did not"],["وَلَمْ تَتَغَيَّرِ الْوِجْهَةُ","And the destination did not"]],i?[0,3,0,3,0,3]:[1,2,1,2,1,2],[["مُرَادٌ، مَا الَّذِي تَغَيَّرَ؟","Murad asks what changed."],["وَمَاذَا بَقِيَ؟","And what stayed?"],["عَزِيزَةُ، أَعِيدِي أَوَّلَهَا.","Aziza asks for the first half."],["وَآخِرَهَا.","And the last."],["نُهَى، مِنَ الْبِدَايَةِ.","Nuha asks you to start again."],["إِلَى النِّهَايَةِ.","Right to the end."]],Math.floor(h/2)+" rolls ready · "+(i?"For those leaving tonight.":"For those expecting the Coast."),"Read your letter again. Start with what changed."),cover:!0,ask:"Remember the voice",dismiss:"Hide the voice"}}if(a===6&&t===10)return ke(h,"Walk Sufyan’s finger through the sand house.",[["النَّافِذَةُ","Window"],["الْمَطْبَخُ","Kitchen"],["الدَّرَجُ","Stairs"],["الْبَابُ","Door"]],[3,1,2,0],[["مَاذَا أَفْتَحُ أَوَّلًا؟","What do I open first?"],["مَا الَّذِي خَلْفَهُ؟","What’s behind it?"],["كَيْفَ أَصْعَدُ؟","How do I go up?"],["مِنْ أَيْنَ أَنْظُرُ إِلَى الطَّرِيقِ؟","Where can I look out at the road?"]],h+" of 4 stops","Through the door, past the kitchen, up the stairs, over to the window.");if(a===6&&t===14)return ke(h,"Describe home one morning sound at a time.",[["حَدِيثٌ","Voices"],["دَجَاجٌ","Hens"],["مِزْلَاجٌ","Latch"]],[1,2,0],[["فِي السَّاحَةِ","In the yard"],["فِي الْبَابِ","At the door"],["تَحْتَ قَدَمَيْكِ","Under your feet"]],h+" of 3 sounds remembered","Hens outside. A click at the door. Talk in the kitchen.")}function Th(o,t,e){const{i:h,at:a}=o;if(h||(o.late=a>6,o.lit=t[4]==="2",o.spilt=t[4]==="1"&&a<=6,o.x=a===5?t[4]==="2"?96:165:a===6&&e?[194,227,260][e-1]:a===3||a===9?259:a>=10?t[9]==="0"?216:122:166),h===1&&(o.lines=a<4?0:a===4?e:4,o.mask=a<6?0:a===6?e:63,o.x=a===1?63:a===6?40+48*Math.min(5,Math.max(0,e.toString(2).length-1)):212),h===2&&(o.style=Number(t[3]??0),o.day=Number(t[4]??0),o.red=t[5]==="1",o.woven=a<=3?0:a===4?1:a===5?2:a<8?3:4,o.x=a===8&&e?[160,107,213][e-1]:a<7?193:143),h===3){o.fuel=a<3?a:a===3?2:a===4?2+e:a<9?5:a===9?Math.min(8,5+e):0;const i=[["Letter","Cloth roll","Loaf"],["Book","Letter","Scroll"],["Honey jar","Loaf","Teacup"],["Spice box","Thread","Cloth roll"]];o.items=(i[t[3]]??[]).slice(0,a===4?e:3),o.rain=a===10||a===11,o.after=a>=12&&!(a>=13&&t[12]==="1"),a>=13&&!o.after&&(o.fuel=7),o.x=a===10||a===11?223:a===6?124:160}return h===4&&(o.east=t[6]==="1",o.n=a<3?0:a===3?e:a===5||a===6?1:3,o.compare=a===8&&e>0,o.peg=!1,o.x=a===9||a===10?221:a===4?100:160),h===5&&(o.east=a<=9,o.packed=a<4?0:a===4?Math.floor(e/2):3,o.gift=t[8]===void 0?void 0:Number(t[8]),o.empty=a>=11,o.late=t[10]==="1",o.x=a===8?212:a===5?210:a>=10&&o.late?106:150),h===6&&(o.parts=a<=1?0:a<4?1:a<=5?2:a===6?3:a<10?4:a<15?5:6,o.stove=t[6]==="1"&&t[7]!=="0",o.room=t[15]==="0",o.x=a===10&&e?[139,185,112,160][e-1]:160),o}function Sh(o,t,e){const{i:h,at:a}=o;if(t&&!t.ready){if(h===0)return[194,227,260].map(i=>e(i,133,33,53));if(h===1&&a===6)return t.items.map((i,u)=>e(40+48*u,124,48,55));if(h===2)return[107,160,213].map(i=>e(i,163,51,50));if(h===4&&a===3)return[e(183,98,40,50),e(241,132,72,47),e(241,65,72,48),e(291,98,39,50)];if(h===4&&a===8){const i=o.compare?160:241;return[e(i+(o.east?33:-33),100,43,50),e(i,132,49,42),e(i,66,71,43)]}return h===6&&a===10?[e(159,80,65,46),e(188,132,51,58),e(107,123,39,50),e(143,134,33,52)]:[]}return h===1&&a===1?[e(53,71,84,58)]:h===3&&a===11?[e(159,113,75,62)]:h===4&&a===6?[e(207,99,64,75),e(272,99,63,75)]:h===5&&a===10?[e(250,101,57,55),e(147,166,71,50)]:h===6&&a===6?[e(153,78,93,48),e(184,130,65,52)]:[]}function Hh(o,t,e,h,a){const i=Ta.indexOf(o);return a.ok?i===0&&t===10&&e[4]==="1"?{...a,effect:"Rania answers before you can. She takes the cloth and wipes up the coffee herself. Sahm gives her the pot."}:i===0&&t===10&&e[4]==="2"?{...a,effect:"Rania picks up the lamp. “Would you like me to read you the sixth line?” Sahm sets the coffee down."}:i===1&&t===11&&e[5]==="1"?{...a,effect:"The keeper copies it while Anis returns the sixth camel. For the next week a set of hoofprints follows you from the well."}:i===2&&t===10&&e[4]==="2"?{...a,effect:"Munim traces three patterns in front of you. At the knot he falls silent and moves his hand to the next stripe."}:i===2&&t===11&&e[4]==="1"?{...a,effect:"Haniya leaves a little of the edge unstitched. “If you ever want to add another day.”"}:i===3&&t===8&&e[6]==="1"&&h===1?{...a,effect:"You get as far as the second object before it all falls. Arwa laughs. Burhan writes both versions in his longer book."}:i===3&&t===12?{...a,effect:h?"That evening the little boy finds four dry sticks beneath his rug. You gather at the next fire.":"The first jar fills. A hand reaches over to turn the water off. You finish your story by the well."}:i===4&&t===11&&e[6]==="1"?{...a,effect:"Your drawing still shows the eastern valley. Lamis pins the words that say west over the fold, to reach Mariam first."}:i===5&&t===11&&e[5]==="1"?{...a,effect:"Hafsa has praised the flat bag to every person in the caravan. You copy the whole message on Murad’s sheet."}:i===6&&t===16&&e[6]==="1"&&e[7]==="1"?{...a,effect:"Sufyan tucks away the drawing with the bed on top of the stove. “I know a line with room for another guest.”"}:a:a}const Ft="STO-OAS-1",_t="STO-OAS-2",tt="STO-OAS-3",No="STO-OAS-4",Yo="STO-OAS-5",ot="STO-OAS-6",Zt="MAS-OAS",Sa=o=>o.toString(2).split("1").length-1,Wh=["Honey","Cloth","Soap"],Ah=o=>Ua[o[5]==="1"?1:0],Xo=[4,5,8],Mh=["أَرْبَعَةُ دَرَاهِمَ","خَمْسَةُ دَرَاهِمَ","ثَمَانِيَةُ دَرَاهِمَ"],Ha=o=>[2,0,1].map(t=>Ah(o)[t]),jh=[["ثَمَنُ الصَّابُونِ خَمْسَةُ دَرَاهِمَ.","Soap is five dirhams."],["ثَمَنُ الْعَسَلِ أَرْبَعَةُ دَرَاهِمَ.","Honey is four dirhams."],["ثَمَنُ الْقُمَاشِ ثَمَانِيَةُ دَرَاهِمَ.","Cloth is eight dirhams."],["ثَمَنُ الصَّابُونِ ثَمَانِيَةُ دَرَاهِمَ.","Soap is eight dirhams."],["ثَمَنُ الْعَسَلِ خَمْسَةُ دَرَاهِمَ.","Honey is five dirhams."],["ثَمَنُ الْقُمَاشِ أَرْبَعَةُ دَرَاهِمَ.","Cloth is four dirhams."]];function Oh(o,t,e,h){if(o.includes("-CMP"))return vh(o,t,e,h);if(o.includes("-FRM"))return yh(o,t,e,h);if(o.includes("-MKT"))return ch(o,t,e,h);if(o.includes("-LIB"))return lh(o,t,e,h);if(o===_t&&t===3){const a=Sa(h);return{title:"Put one pebble at each basket. Tap it again to take it back.",prompt:[["عَشَرَةٌ","Ten"],["تِسْعَةٌ","Nine"],["ثَمَانِيَةٌ","Eight"],["سَبْعَةٌ","Seven"],["سِتَّةٌ","Six"],["خَمْسَةٌ","Five"],["أَرْبَعَةٌ","Four"],["ثَلَاثَةٌ","Three"],["اِثْنَانِ","Two"]][a],note:10-a+" left in your hand · "+a+" placed",items:Array.from({length:8},(i,u)=>["",(u<4?"Left ":"Right ")+(u%4+1)]),ready:a===8,mask:!0}}if(o===tt&&(t===5||t===6))return{title:t===5?"Uncover the wall. Leave the last stone in place until you’ve looked.":"Let the water run.",items:[["أَرْفَعُ حَجَرًا.","Lift a stone"]],next:0,note:h+(t===5?0:2)+" of 3 lifted",ready:h===(t===5?2:1)};if(o===No&&t===10){const a=Ha(e);return{title:e[5]==="1"?"Yesterday’s rumour changed every price. Ask each seller again.":"Check all three sellers before the caller goes round.",prompt:h<3?jh[(e[5]==="1"?3:0)+h]:void 0,note:a.slice(0,h).map((i,u)=>Wh[[2,0,1][u]]+" "+i).join(" · ")||"Start at the soap stall",cover:!0,items:Xo.map((i,u)=>[Mh[u],i+" dirhams"]),next:Xo.indexOf(a[h]),ready:h===3,miss:"Ask the seller to show the coins again. Count each row once."}}if(o===Yo&&t===6)return{title:"Choose each word by its beginning. Notice the dots.",prompt:[["بَاءٌ ثُمَّ أَلِفٌ","Bāʾ then alif"],["خَاءٌ","Khāʾ"],["بَاءٌ ثُمَّ يَاءٌ","Bāʾ then yāʾ"]][h],items:[["خُبْزٌ","Bread"],["بَيْتٌ","House"],["بَابٌ","Door"]],next:[2,0,1][h],ready:h===3,note:h+" of 3 words matched",miss:"Look at the dot on the first letter. The two bāʾ words have different second letters."};if(o===ot&&t===5)return{title:"Point from the compass stone first. Then tell Hafsa in words.",items:[["يَسَارًا","Point left"],["يَمِينًا","Point right"]],choose:!0,next:0,ready:!!h,note:h?"Your hand points "+(h===1?"left":"right")+". Hafsa will trust your words.":""};if(o===Zt&&t===6)return{title:"Help the stranger read his labels.",items:[["أُدِيرُ الْوَرَقَةَ.","Turn the paper"]],next:0,ready:!!h}}function xh(o,t,e){return!Number.isInteger(e)||!o?.items[e]?t:o.mask?t^1<<e:o.ready?t:o.choose?e+1:o.next===e?t+1:t}function ko(o,t,e,h,a=!1){const{id:i,i:u}=o,d={id:i,i:u,at:e};if(i.includes("-CMP"))return Th(d,t,h);if(i.includes("-FRM"))return gh(d,t,h);if(i.includes("-MKT"))return wh(d,t,h);if(i.includes("-LIB"))return dh(d,t,h);if(i===Ft&&(d.flip=e>=2!==a,e>=8&&(d.x=[160,83,232][t[7]])),i===_t&&(d.n=e<=3?Sa(h):8,d.placed=e<=3?h:255,e===3&&(d.x=t[0]==="0"?173:146)),i===tt&&(d.n=e<5?0:e===5?h:e===6?2+h:3),i===Yo&&(d.flip=e<6,d.x=e>4?173:149),i===ot&&e>=5&&(d.flip=e===5?h===1?!0:h===2?!1:void 0:t[5]==="0"),i===No){const[f,n,r]=e>=10?Ha(t):[5,4,8];d.coins=[f,r,n],d.x=e===3||e===4||e===5?236:e===6||e===7?85:160}return i===Zt&&(d.flip=e>=4!==a,d.turn=e===6&&!h),d}const D=(o,t,e=52,h=48)=>[o-e/2,t-h/2,e,h],ea=(o,t,e)=>[D(o,e,70,49),D(o+t,e,70,49)];function Wa(o,t,e,h){if(o.includes("-CMP"))return Sh(e,h,D);if(o.includes("-FRM"))return bh(e,h,D);if(o.includes("-MKT"))return mh(e,h,D);if(o.includes("-LIB"))return uh(e,h,D);if(h&&!h.ready)return h.mask?Array.from({length:8},(a,i)=>[17+(i>>2)*167+i%4*29,91,29,54]):o===tt?[D(159,66)]:o===Zt?[D(160,121)]:o===ot?[D(66,111,84,63),D(214,107,79,70)]:[];if(o===Ft&&(t===1||t===2)||o===Zt&&t===4){const a=o===Ft?ea(102,116,97):ea(121,78,119);return e.flip?a.reverse():a}return o===tt&&t===4?[D(158,51,76,69),D(43,37,68,62),D(277,72,69,58)]:o===tt&&t===5?[D(158,55,64,64)]:o===ot&&t===4?[D(69,100,98,70),D(212,98,85,64)]:o===Ft&&t===7?[D(160,164,60,47),D(54,154,66,56),D(258,154,66,56)]:[]}function Lh(o,t,e,h,a,i){return o.includes("-CMP")?Hh(o,t,e,a,i):o.includes("-FRM")?kh(o,t,e,a,i):o.includes("-MKT")?ph(o,t,e,a,i):o.includes("-LIB")?fh(o,t,e,a,i):o===Ft&&t===9&&a===0?{...i,effect:["Mum takes the whole loaf between her hands and keeps her eyes on you. She heard Hassan’s stomach from the roof.","Mum sets down the half loaf and cuts two pieces from it. She asks whether Hassan got the crust.","The loaf has gone cold. Mum wants to know what Layla saw between the standing stones."][e[7]]+(e[4]==="0"?" She drinks the water before you can sit down.":" She pours two cups.")}:o===_t&&t===9&&a===0&&e[6]==="2"?{...i,effect:"Husna underlines “here” on the sheet. She asks no more about the road."}:o===tt&&t===4&&a===0&&e[0]==="1"?{...i,effect:"Sami holds up his wet sandal. While Khadija was carrying jars he found a way in."}:o===tt&&t===10&&a===0&&e[9]==="1"?{...i,effect:"Sami turns, cups both hands round his mouth and passes the word on to the little gardener."}:o===No&&t===11&&a===0&&e[5]==="1"?{...i,effect:"“Five. It was four until somebody told Maryam.” He puts his finger on the date of yesterday’s card."}:o===Yo&&t===5&&a===0&&e[4]==="2"?{...i,effect:"You call her from the doorway. There’s a long pause, then the scuff of her sandal. She slides back onto the cushion."}:o===ot&&t===11&&a===0&&e[10]==="1"?{...i,effect:"You turn the cup upside down together before setting out at dawn with Suhayb."}:o===_t&&t===8&&e[6]==="1"&&a===0?{...i,text:["أَنَا أَخْطَأْتُ فِي الْعَدِّ.","I counted wrong."],effect:"Salim stops emptying his pockets. Husna crosses out nine and lets him hold the pen."}:o===ot&&t===5&&h&&a+1!==h?{...i,effect:"Hafsa follows the word instead of your hand and returns with sand in her shoes. She repeats the word and points "+(a?"right.":"left.")}:o===ot&&t===6&&a!==2&&Number(e[5])!==a?{...i,ok:!1,effect:"That describes the other road. You sent her "+(e[5]==="0"?"left to the palms.":"right by the tent.")}:i}const{ink:ta,edge:Nh,dark:Bt,night:Io,ochre:Xe,oak:Yt,sand:at,linen:Yh,stone:Fh,limestone:Bh,cream:kt,gold:vo,glint:Aa,shade:It,deepShade:Rh,ray:$e,rust:To,plum:Ma,sea:Ch,jade:ja,leaf:oa,pine:$h,green:Dh,lime:qh,air:Oa}=Ot;function Pt(o,t,e,h){const a=sh(o,t,e,h.at);return a.r(0,0,320,192,Io),a.hero=(i,u,d="up")=>a.person(i,u,"Traveller",h.look??0,d,0,h.fit),a}function de(o,t=Ma,e=!1){const{r:h,box:a,dot:i,line:u,tile:d,place:f}=o;h(8,44,304,140,ta),h(10,47,300,135,Yt);for(let n=0;n<13;n++){const r=50+n*10;for(let s=0;s<8;s++){const l=10+s*40-(n%2?16:0),c=Math.max(l,10),w=Math.min(310,l+39)-c;if(w<1)continue;const p=(n*5+s*3)%7;h(c,r,w,9,p===0?Xe:at),h(c,r,w,9,It),h(c,r,w,1,$e),w>17&&(h(c+3,r+3,4+p,1,It),i(c+w-3,r+6,Nh),h(c+8,r+6,5,1,$e))}}f("Planed cedar boards","ground",8,46,304,138),h(8,4,304,57,ta),a(11,8,298,48,e?Fh:Bh),h(10,53,300,6,Bt),h(10,53,300,2,Yt),h(12,57,296,1,Xe),d(11,10,298,7,1,t,kt),h(11,17,298,2,Xe),h(11,19,298,2,It);for(let n=0;n<38;n++)h(10+8*n,5,7,4,Yt);f("Painted wall and frieze","wall",8,4,304,57);for(const n of[52,268]){ih(o,n,53,24,26,ja,e?vo:Oa);for(let r=0;r<32;r++){const s=n-9+Math.floor(r/2);h(s,59+r,6,1,$e),h(s+7,59+r,5,1,$e),h(s+13,59+r,6,1,$e)}}for(const n of[12,308])h(n-4,56,9,122,Bt),h(n-2,57,2,123,Yt),G(o,n,61,56);for(const n of[81,239])ce(o,n,30,10,e?vo:at);a(8,179,304,6,Bt);for(const n of[17,225])d(n,180,78,4,6,t,Xe);H(o,139,161,42,22,t,kt,2);for(let n=0;n<2;n++)a(132-n*3,180+n*5,56+n*6,6,Yt),h(140,181+n*5,40,3,at),u(150,181+n*5,172,181+n*5,kt);f("Welcome mat and door","step",129,160,62,32)}function Qe(o,t=Yh,e=at){const{r:h,place:a,oval:i,dot:u}=o;h(0,0,320,192,t);for(let d=0;d<58;d++){const f=12+d*101%292,n=5+d*59%182,r=d%12,s=1+d%4;i(f,n,r,s,d%4===0?e:$e)}for(let d=0;d<200;d++){const f=4+d*97%309,n=2+d*71%186;h(f,n,d%3+1,1,d%3?It:kt),u(f+4,n+1,$e)}a("Dust and sunlight","ground",0,0,320,192)}function X(o,t,e,h,a){const{r:i,oval:u,dot:d,place:f}=o;u(t+1,e+1,h,a,It),u(t,e,h,a,$h),u(t-1,e-2,h-2,a-2,oa);for(let n=-h+3;n<h-3;n+=6){const r=Math.round((a-5)*Math.sqrt(1-n*n/(h*h))),s=(n+h)%5;u(t+n,e-r,4,4,s%2?Dh:oa),i(t+n-2,e-r-3,3,1,qh),d(t+n+1,e+1,s%3?vo:Aa)}f("Flowering hedge","plant",t-h,e-a,h*2,a*2+2)}function We(o,t,e,h,a,i=To){const{box:u,r:d,place:f,oval:n}=o,r=Math.floor(h/2);n(t,e-a+r,r+2,r+2,Bt),d(t-r-2,e-a+r,2*r+5,a-r,Bt),n(t,e-a+r,r,r,i),d(t-r,e-a+r,2*r+1,a-r,i),n(t,e-a+r+1,r-3,r-3,Io),d(t-r+3,e-a+r+1,2*r-5,a-r-1,Io);for(const s of[-1,1])u(t+s*(r-1)-3,e-a+r-2,7,4,Xe),d(t+s*(r-1),e-a+r+3,1,a-r-4,kt);u(t-r-4,e-2,h+9,5,at),d(t-r,e+3,2*r,2,Rh),f("Brick arch","wall",t-r-4,e-a-2,h+9,a+7)}function Ve(o,t){const{r:e,oval:h,place:a,dot:i}=o,[u,d,f,n]=t==="sunset"?[Ma,To,Xe,at]:[ja,Ch,Oa,kt];for(const[r,s]of[u,d,f,n].entries())e(0,r*11,320,11,s);h(68,27,10,10,Aa);for(let r=0;r<29;r++)e(4+r*10,r*7%29+5,r%8+7,1,$e);for(let r=0;r<6;r++){const s=10+r*59,l=38-r%3*5;for(let c=-30;c<=30;c++){if(s+c<0||s+c>=320)continue;const w=Math.floor(l+Math.abs(c)*.42);w>=54||(e(s+c,w,1,54-w,c<0?Xe:To),c%3===0&&i(s+c,w,at))}}e(0,52,320,3,It),a("Distant ridge","sky",0,0,320,55)}const{ink:co,edge:Rt,dark:Ee,night:Kh,ochre:Mt,oak:Fe,sand:Ct,linen:Xt,stone:Ie,limestone:eo,cream:$,gold:Te,glint:ue,shade:vt,ray:Tt,rust:ht,red:ut,plum:zt,sea:yt,jade:J,leaf:So,green:to,air:et,water:pt,grey:Fo}=Ot;function xa(o,t,e,h,a,i){const{r:u,box:d,place:f}=o;for(const n of[t+4,t+h-4])G(o,n,e+26,49);d(t-3,e-27,h+7,6,Ee);for(let n=0;n<h;n++){const r=n%12,s=Math.floor(n/12)%2?a:i;u(t+n,e-23,1,20,s),u(t+n,e-22,1,r===0?20:2,r===0?vt:Tt),u(t+n,e-11,1,6,Tt);const l=2+Math.floor(Math.sin(Math.PI*r/12)*4);u(t+n,e-4,1,l+2,co),u(t+n,e-5,1,l+2,s),u(t+n,e-5,1,l+2,vt),u(t+n,e-4,1,1,Tt)}u(t,e+24,h,5,vt),f("Folded suncloth","shelter",t-3,e-27,h+7,31)}function oo(o,t,e,h){const{oval:a,r:i,box:u,place:d}=o;if(a(t,e+1,12,5,vt),a(t,e,12,5,co),a(t,e-1,11,4,$),a(t,e-1,9,3,h?yt:ht),h)u(t+3,e-9,5,7,J),u(t-5,e-10,10,10,et),a(t,e-9,4,2,J),a(t,e-9,3,1,pt),i(t-3,e-7,2,5,ue);else{a(t,e-4,9,5,Ee),a(t,e-5,8,4,Mt),a(t-1,e-6,7,3,Te);for(let f=-5;f<6;f+=4)o.line(t+f,e-8,t+f-2,e-5,$),o.dot(t+f-1,e-4,Fe)}d(h?"Cup of water":"Warm loaf","choice",t-12,e-12,25,17)}function Ph(o,t){const{r:e,oval:h,person:a,put:i,place:u,hero:d,frame:f,box:n}=o;de(o,ht,!0),At(o,199,67,49,[["Blue vase","Honey jar","Scroll"],["Teapot","Teacup","Teacup","Teacup"],["Fruit bowl","Loaf","Loaf"]]),At(o,69,67,49,[["Water jug","Teapot","Teacup"],["Loaf","Loaf","Loaf","Loaf"],["Scroll","Teacup","Teacup"]]),h(159,45,30,21,Rt),h(159,44,28,20,Mt);for(let r=0;r<6;r++)e(134+8*r,39-r%2,7,4,Ct);We(o,159,66,38,34,ht);for(let r=0;r<7;r++){const s=6+(f+r*7)%10;h(146+r*4,62,3,s,ut),h(146+r*4,62,2,s-4,Te)}n(132,65,55,7,Ee),n(137,69,45,8,Fe);for(let r=0;r<4;r++)i("Loaf",141+r*12,69);u("Round bread oven","oven",127,23,63,55),H(o,34,94,252,49,ht,$,2),a(43,83,"Zahra",11,"right"),a(179,92,"Fatima",2),k(o,60,116,199,27,J),i("Teacup",157,99),i("Teapot",168,99,J),oo(o,102,100,!!t.flip),oo(o,218,100,!t.flip),k(o,21,147,47,26),k(o,252,147,47,26);for(const r of[30,40,52])i("Loaf",r,131);oe(o,274,131,0),a(54,167,"Hassan",4,"right"),a(257,166,"Layla",5,"left"),d(t.x??160,144)}function zh(o,t){const{r:e,person:h,put:a,place:i,hero:u,box:d,line:f}=o;Qe(o),Ve(o);for(const n of[38,85,229,278])X(o,n,54,33,12);for(const n of[30,93,222,287])Je(o,n,69+n%4,46,!0);We(o,160,65,52,51,Mt),e(143,32,34,32,Ee);for(let n=0;n<4;n++)d(144+n*8,33,8,31,Fe);d(143,46,33,5,Mt);for(const n of[16,183]){H(o,n,87,121,61,J,$,5);for(let r=0;r<4;r++){const s=n+18+r*28;oe(o,s,115,9,ut),(t.placed==null?(t.n??5)>r+(n===16?0:4):t.placed&1<<r+(n===16?0:4))&&(o.oval(s,131,6,4,Ee),o.oval(s,130,5,3,$),e(s-1,128,4,1,ue),i("Counting pebble","tally",s-6,127,13,8))}}h(67,85,"Omar",9),h(242,84,"Salim",44),h(119,70,"Jaddah",7,"left"),k(o,17,177,87,25,zt),a("Ink pot",27,163),d(41,154,34,10,ue);for(let n=0;n<(t.n??5);n++)f(45+n*3,157,44+n*3,161,Rt);X(o,269,174,42,10),u(t.x??160,139);for(const n of[24,275,231])o.sprig(n,79,6)}function Eh(o,t){const{r:e,person:h,place:a,hero:i,box:u,oval:d,line:f,dot:n,frame:r,sprig:s}=o;Qe(o,to,So);const l=t.n??2;for(let w=0;w<4;w++)for(let p=0;p<8;p++){const y=28+37*p,g=17+20*w;d(y,g,26,14,Ee),d(y,g-2,24,14,w%2?Fo:Ie),d(y-3,g-10,15,3,w%2?Ie:eo),e(y-9,g-8,p%5+6,1,Tt)}a("Rock shelf","wall",0,0,320,85);for(const w of[43,159,277]){const p=w===43?44:w===159?64:85;We(o,w,p,40,38,Ie);const y=[et,ut,Te][[43,159,277].indexOf(w)];e(w+20,p-21,16,3,y),e(w+31,p-21,7,14,y),e(w+32,p-20,2,12,Tt),e(w+29,p-8,10,3,vt),a("Drying cloth","marker",w+20,p-21,19,16)}for(const w of[97,219]){const p=w===97?43:26;e(w-p,65,p*2,27,So),d(w,100,p+19,30,J),d(w,99,p+17,26,yt)}d(160,105,67,27,J),d(160,104,65,25,yt),d(160,104,56,21,pt);for(let w=0;w<54;w++){const p=73+(w*37+r)%168,y=93+w*7%23;e(p,y,3+w%6,1,w%7?et:ue)}a("Cold pool","stream",36,70,230,62);for(const w of[105,205]){const p=w===105?45:21;for(let y=0;y<p;y++){const g=w+y-(p>>1),N=Math.sin((y+r/4)*.5)*3,b=11+N,Y=y%7===0?J:y%5===2?pt:yt;d(g,91+N,4,6,yt),d(g,94+N,3,5,ue),e(g,b,1,91-b,Y),e(g,b,1,4,et),e(g,b+(r*4+y*15)%54,1,y%7+9,pt),y%8===4&&(e(g,b+6,1,63,et),e(g,88+N,1,8,ue))}a("Curtain of water","stream",w-(p>>1),5,p,97)}if(l<=2){if(d(158,41,7,7,$),d(161,39,6,6,Kh),f(157,63,157,49,Te),l>=1)for(let w=0;w<3;w++)f(154,49+w*3,157,51+w*3,$),f(160,49+w*3,157,51+w*3,Te);a("Crescent and wheat","secret",150,34,17,30)}const c=Math.min(3,3-l);l&&(e(153,64,l*5,33,J),e(154,65,l*5-2,31,pt),e(154,71+r%6,l*5-2,9,ue));for(let w=0;w<c;w++){const p=154+w*6,y=74-w%2*7;d(p,y,8,6,co),d(p,y-1,7,5,Ie),d(p-1,y-3,4,2,eo)}for(let w=0;w<21;w++){const p=w*13+17;(p<135||p>188)&&(d(p,136,9,4,Fe),d(p,134,8,4,Xt),n(p-3,132,ue))}if(l===3)for(let w=0;w<28;w++)e(148+w*4,125+w,12,9,J),e(149+w*4,125+w,10,7,pt);for(const w of[38,279])X(o,w,178,35,10);for(const[w,p]of[[17,95],[289,126],[27,148],[230,176],[66,104],[247,84],[36,65]])s(w,p,10);h(61,155,"Sami",19,"right"),h(243,158,"Khadija",10,"left"),u(261,148,16,13,Mt),e(259,147,20,3,Fe),s(269,148,l===3?15:6),a("Thirsty plant","plant",259,132,20,29),i(t.x??154,157)}function Gh(o,t){const{r:e,person:h,place:a,hero:i,box:u,put:d,oval:f}=o;Qe(o);for(let n=0;n<10;n++){const r=n*32;u(r,0,32,45,n%2?Xt:Ct),u(r+4,13,21,28,Fe),e(r+7,15,16,24,Ee),e(r,0,32,5,Ie)}for(const n of[17,112,207]){const r=(n-17)/95,s=[ut,J,zt][r],l=[94,77,105][r],[c,w]=[["Rashida",15],["Hassan",4],["Maryam",12]][r];H(o,n,l-27,95,41,s,$,2),h(n+48,l-24,c,w),k(o,n+4,l,86,28,s);for(let p=0;p<4;p++){const y=n+15+p*16;r===1&&d("Honey jar",y,l-15),r||(u(y-5,l-23,11,7,p%2?et:Xt),e(y-1,l-22,3,5,ht)),r===2&&(u(y-6,l-26,14,12,[ht,et,Te,J][p]),e(y-4,l-21,10,2,$))}xa(o,n,l-50,96,s,$)}if(t.coins){k(o,133,174,54,31);for(let n=0;n<t.coins[2];n++){const r=140+10*(n%5),s=151+(n>=5?7:0);f(r,s,4,3,Rt),f(r,s-1,3,2,Te),e(r-1,s-3,2,1,ue)}a("Honey price","tally",136,148,47,14)}for(let n=0;n<2;n++){const r=n?248:32,s=167;k(o,r-10,s,61,31);const l=t.coins?.[n]??(n?8:5);for(let c=0;c<l;c++){const w=r+c%5*10,p=s-23+Math.floor(c/5)*7;f(w,p,4,3,Rt),f(w,p-1,3,2,Te),e(w-1,p-3,2,1,ue)}a("Laid out price","tally",r-5,s-29,51,15)}i(t.x??160,125)}function Uh(o,t){const{r:e,line:h,box:a,put:i,person:u,hero:d,place:f}=o;de(o,J);for(const n of[97,178])At(o,n,61,43,[["Book","Ink pot","Book"],["Letter","Scroll","Scroll"],["Book","Book","Teapot"]]);ce(o,159,34,8),H(o,53,77,212,78,zt,$,5),H(o,63,84,192,61,J,Te,2);for(const n of[35,235])for(let r=0;r<2;r++){const s=108+48*r;k(o,n,s,49,26),i("Ink pot",n+8,s-14),i("Book",n+20,s-17),i("Scroll",n+35,s-15)}u(196,95,"Layla",5,"left"),u(122,96,"Samira",18,"right"),k(o,140,109,40,31,ht),a(143,74,35,22,Rt);for(let n=0;n<2;n++){const r=145+n*15;a(r,75,16,17,ue,Ie);for(let s=0;s<4;s++){const l=t.flip?r+2:r+2+s%2,c=t.flip?89-s*3:77+s*3;e(l,c,10-s%3*2,1,s===0?ut:Fo)}h(r+6,92,r+6,95,$)}e(t.flip?152:168,t.flip?69:89,4,10,to),f("Layla’s open book","story",143,69,35,30);for(const n of[108,196])u(n,143,"Pupil",n===108?21:44,"up");d(t.x??156,140)}function Jh(o,t){const{r:e,oval:h,box:a,place:i,hero:u,person:d,line:f,put:n}=o;Qe(o),Ve(o,"sunset");for(const r of[95,125,160,193,225])X(o,r,58,27,9);h(158,120,104,35,to),h(158,110,95,38,So),h(158,110,91,35,to);for(let r=0;r<7;r++)X(o,96+r*20,93+r%2*8,16,8);for(let r=0;r<105;r++){const s=54+r,l=1-r/104,c=Math.round(159-165*Math.sin(l*2.4)*.79),w=Math.round(159+86*l);for(const p of[c,w])e(p-15,s,31,1,Ct),e(p-13,s,26,1,$),r%5===3&&e(p+r%11-4,s,3,1,vt),r%11===1&&t.flip===(c===p)&&e(p-2,s,4,2,Fe)}i("Two paths to a well","path",15,54,248,102);for(const r of[76,113,70,34])Je(o,r,r===76?89:r===113?140:r===34?160:119,31,!0);d(94,132,"Suhayb",21,"right"),d(224,127,"Rashid",20,"left"),h(158,64,18,8,Fe),h(158,60,18,8,Ct),h(158,58,15,5,co),h(158,59,12,3,yt);for(const r of[140,176])G(o,r,62,28);a(135,32,46,6,Ee),e(158,38,2,18,Mt),i("Shaft and well","well",134,32,47,42),k(o,255,167,53,32,ut),n("Scroll",266,147),n("Teacup",279,153),xa(o,247,99,60,zt,$);for(let r=0;r<3;r++)a(126+r*3,141+r*3,60-r*6,24-r*3,Ie);for(const r of[-1,1])f(156,159,156+r*15,153,$),f(156+r*15,153,156+r*8,152,$),f(156+r*15,153,156+r*12,157,$);d(184,147,"Hafsa",173,"left"),u(t.x??158,177)}function Qh(o,t){const{r:e,box:h,line:a,person:i,put:u,place:d,hero:f}=o;Qe(o),Ve(o);for(let n=0;n<20;n++){const r=n*16;h(r,53,16,8,Ie),h(r,61,16,8,n%3?eo:Ie)}for(const n of[97,218]){for(let r=0;r<5;r++){const s=16+r%3*3;h(n-s/2,63-r*11,s,12,Ie),e(n-s/2+2,65-r*11,5,7,Tt)}h(n-14,72,29,7,eo),h(n-12,16,24,11,Fe),a(n-5,20,n+5,22,$),a(n,19,n+4,23,Te),d("Standing stone","landmark",n-14,16,29,63)}for(const n of[26,288])Je(o,n,79,37,!0);for(const n of[37,276])X(o,n,103,30,9);e(140,54,40,25,Ct),e(144,54,32,32,Xt),H(o,68,85,184,65,J,$,5),i(161,106,"Stranger",24),k(o,91,138,139,31,zt),oo(o,121,121,!!t.flip),oo(o,199,121,!t.flip),h(151,110,19,13,$);for(let n=0;n<3;n++)e(154,t.turn?119-n*3:113+n*3,10+n%2*3,1,n?Fo:ut);d("Nabil’s labels","paper",151,110,19,13),k(o,24,157,53,28),u("Ink pot",35,142),u("Book",52,142),u("Letter",65,138),f(t.x??160,164)}const Vh=[Ph,zh,Eh,Gh,Uh,Jh,Qh];function _h(o,t,e={},h=0){const a=Pt(o,t,h,e);return Vh[e.i??0](a,e),a.things}const{ink:Bo,edge:wo,dark:Ge,night:Ne,ochre:$t,oak:Se,sand:pe,stone:jt,limestone:Dt,cream:z,gold:rt,glint:qt,shade:Ho,deepShade:Zh,ray:Xh,rust:ie,red:ao,plum:V,sea:La,jade:q,air:er,water:Na,grey:mo,violet:Gt}=Ot;function ho(o,t,e,h,a,i=-1){const{r:u,box:d,place:f,frame:n}=o,r=16*h+5;d(t,e-12*a-2,r,12*a+4,Ge);for(let s=0;s<a;s++)for(let l=0;l<h;l++){const c=t+3+16*l,w=e-12*a+12*s,p=s*h+l===i;if(d(c,w,15,12,(s+l)%3?Se:$t),u(c+3,w+3,9,3,z),u(c+4,w+4,4+(s+l)%4,1,mo),u(c+6,w+7,4,2,Bo),u(c+6,w+7,4,1,rt),p){const y=n%8<4?rt:z;d(c,w,15,10,Ge),u(c+2,w+2,11,7,y);for(let g=0;g<3;g++)u(c+3,w+3+g*2,10,1,Se);d(c,w+7,15,8,$t),u(c+4,w+10,7,2,rt)}}d(t-2,e-12*a-5,r+4,5,pe),d(t-2,e-1,r+4,5,Se),f("Index drawers","fixture",t-2,e-12*a-5,r+4,12*a+9)}function st(o,t,e,h=ie,a=!1,i=!1){const{r:u,box:d,place:f,dot:n}=o,r=i?15:19;u(t-7,e+2,r+1,2,Zh),d(t-9,e-17,r,20,h,wo),d(t-8,e-16,r-2,17,qt,z);for(let s=0;s<4;s++){const l=e-(a?3+s*3:14-s*3),c=r-s%2*4-5;u(t-7,l,c,1,s?mo:h),n(t-7+s*3,l+1,jt)}i||u(t-5,e-16,1,16,Ho),f(i?"Thin lending slip":"Handwritten page","reading",t-9,e-17,r,20)}function Wo(o,t,e){At(o,t,e,52,[["Book","Scroll","Book","Letter"],["Ink pot","Letter","Scroll","Book"],["Book","Book","Book","Book"]])}function Ya(o){for(const t of[31,238])Wo(o,t,66)}function tr(o,t){de(o,q);const{r:e,line:h,box:a,put:i,hero:u,person:d,place:f}=o;Wo(o,30,65),Wo(o,88,65),ho(o,208,57,4,2);for(let n=0;n<3;n++)i(["Teapot","Water jug","Teacup"][n],228+15*n,29);a(155,26,10,146,Se),e(156,92,8,44,Bo),e(153,95,14,38,Dt);for(let n=0;n<7;n++)e(153,97+n*5,14,1,jt);G(o,160,97,74),G(o,160,176,42),f("Worn step between the rooms","step",152,94,16,39),H(o,29,92,103,51,V,pe,1),H(o,186,92,110,51,q,z,0),d(76,95,"Mazin",30),d(244,95,"Rima",27),k(o,39,122,83,31,V),st(o,76,108),i("Ink pot",51,108),i("Letter",94,108),k(o,199,122,81,31,q);for(let n=0;n<4;n++)i(n===1?"Teapot":"Teacup",211+n*16,106,q);for(const[n,r]of[[215,ie],[265,$t]])a(n-9,138,18,12,r),h(n-7,144,n+6,144,z);d(134,154,"Leen",29,"right"),d(187,152,"Layla",5,"left"),u(t.x??94,142)}function or(o,t){const{r:e,box:h,person:a,hero:i,line:u,put:d,place:f}=o;Qe(o),e(0,0,320,50,Dt);for(let n=0;n<15;n++)h(4+n*21,5,18,18,n%2?ie:pe);X(o,41,55,35,10),X(o,276,55,35,10),We(o,160,48,44,44,q);for(const n of[28,195]){G(o,n,64,41),G(o,n+96,64,41),u(n,24,n+96,26,Ge);for(let r=1;r<6;r++){const s=n+r*16;h(s-6,25,13,19,r%2?z:qt,jt),e(s,25,2,3,Bo),e(s-4,40,10,1,pe)}f("Practice sheets on a line","rack",n,25,96,19)}H(o,19,86,281,58,q,z,1),a(71,93,"Farid",33,"right"),a(244,93,"Nasma",34,"left"),a(158,91,"Rafiq",32),k(o,25,129,268,39,ao);for(let n=0;n<9;n++){const r=50+27*n;st(o,r,113,[ie,q,V][n%3],n===6&&t.n<2,n===4),n<5+(t.n??1)&&(e(r-10,96,1,17,V),u(r-10,98,r-15,101,ao))}k(o,233,173,57,27),d("Scroll",244,159),h(253,148,28,12,wo),e(255,150,24,7,z),e(256,153,22,5,V),f("Small press","binding",253,148,28,12),i(t.x??161,158)}function ar(o,t){const{r:e,box:h,person:a,hero:i,put:u,place:d,line:f}=o;de(o,ie,!0);for(let n=0;n<3;n++)ho(o,21+n*94,65,5,4,n===1?4+(t.n??1):-1);for(let n=0;n<2;n++){const r=n===0?80:97;f(r,38,r-10,91,Ge),f(r+1,38,r-9,91,pe)}for(let n=0;n<7;n++)h(79-n*1.5,42+n*7,18,4,Se);d("Leaning ladder","fixture",67,37,32,56),H(o,27,103,265,47,q,z,5),a(84,74,"Dima",37,"up"),a(268,99,"Basil",38,"left"),a(41,91,"Nadim",40,"right"),k(o,33,127,65,29,V);for(let n=0;n<4;n++)h(41,101-n*3,28,7,z,jt);u("Ink pot",79,111),k(o,124,125,72,33,ie),st(o,146,110,V,!1,!0),st(o,168,110,q,!1,!0),k(o,222,126,56,28),u("Book",239,111),u("Letter",252,111),u("Scroll",266,111),e(264,93,1,2,rt),i(t.x??160,144)}function hr(o,t){const{r:e,box:h,person:a,hero:i,put:u,place:d,line:f,oval:n}=o;de(o,V),Ya(o),h(100,17,120,53,Se),h(103,20,114,44,Ne);for(let r=0;r<3;r++){const s=122+37*r,l=49;f(s-13,l-5,s+12,l-5,mo);for(let c=0;c<3;c++)h(s-12+c*9,l-8,7,6,Gt);if(r<=(t.n??1)){const c=r===0?[[9,-12],[0,1],[-9,-12]]:r===1?[[0,1]]:[[9,-12],[0,1]];for(const[w,p]of c)n(s+w,l+p,1,1,qt)}}h(97,64,126,7,pe),e(185,62,11,2,qt),d("Three sets of chalk dots","lesson",96,17,128,54),H(o,59,95,202,50,ie,z,0),a(137,100,"Hamid",44,"right"),a(180,100,"Yusra",46,"left");for(let r=0;r<3;r++){const s=64+96*r;k(o,s-23,128,46,31,r%2?V:q),u(["Loaf","Ink pot","Letter"][r],s-6,110),u("Scroll",s+3,113)}i(t.x??160,147)}function rr(o,t){const{r:e,box:h,oval:a,gem:i,person:u,hero:d,put:f,place:n}=o,r=t.gap??1;e(0,0,320,192,Ne);for(let s=0;s<8;s++)e(0,28+7*s,320,7,[Ne,Ne,Gt,Gt,V,ie,pe,z][s]);a(80,25,13,13,qt),a(86,21,12,12,Ne);for(let s=0;s<41;s++){const l=s*97%305+6,c=s*23%36+5;Math.abs(l-84)<18||(s%6===0?i(l,c,z):e(l,c,1,1,er))}for(let s=0;s<15;s++){const l=s*21,c=65-s%5*3;h(l,c,25,31,Ge),s%3===0&&a(l+11,c,10,7,Ge),s%4!==2&&e(l+9,c+6,4,7,rt)}n("Four night watches","sky",0,0,320,84),e(0,81,320,111,jt);for(let s=0;s<16;s++){const l=s*20;h(l,74,20,12,Dt),s%2===0&&h(l,66,20,12,Dt);for(let c=0;c<6;c++)e(l,87+c*17,19,16,s%5?mo:jt),e(l,87+c*17,19,1,Xh)}H(o,23,118,274,48,Ne,pe,1),u(226,118,"Lamis",166,"left");for(let s=0;s<4;s++){const l=61+65*s;k(o,l-26,151,52,37,q),h(l-15,114,26,24,z),r!==s&&s<(t.seen??4)&&(e(l-13,116,22,20,[ie,Gt,Ne,Na][s]),a(l-3,126,4,4,rt),s===2&&a(l-1,124,3,3,Ne),e(l-13,133,22,3,Se)),n("Observation card","notes",l-15,114,26,24)}for(const s of[14,300])G(o,s,126,51),ce(o,s,90,78);f("Scroll",275,132),d(t.x??158,164)}function nr(o,t){const{r:e,box:h,person:a,hero:i,place:u,put:d}=o;de(o,q,!0),ho(o,24,65,4,4),ho(o,225,65,4,4),h(99,8,121,63,wo),h(102,11,115,57,Dt);for(let n=0;n<7;n++){const r=16+n*7;e(106,r,107,1,Ho),e(114,r-2,1,3,Se);for(let s=0;s<6;s++)e(124+s*14,r-3,(s+n)%6+5,2,Ho)}const f=t.n??2;f&&(e(104,62-f*8,110,2,La),e(104,62-f*8-1,110,1,Na)),u("Latif’s water line","wall",99,8,121,63),H(o,22,93,274,45,V,pe,1),a(161,91,"Latif",53),a(86,88,"Farah",55,"right"),k(o,110,123,106,31,q),st(o,149,106,ao),st(o,171,106,q),d("Ink pot",126,104),d("Letter",190,103);for(let n=0;n<3;n++){const r=46+n*104;h(r-24,146,48,19,Ge),h(r-23,147,46,9,Se),(t.boxes??3)>[0,2,1][n]&&d("Scroll",r,155),e(r-22,155,45,8,[q,ie,V][n]),e(r-9,157,15,4,z),u("Document box","archive",r-24,146,48,19)}i(t.x??160,145)}function sr(o,t){const{r:e,box:h,person:a,hero:i,put:u,place:d,oval:f}=o;de(o,V,!0),Ya(o),We(o,160,60,56,50,pe),h(144,23,33,37,q),e(146,25,28,32,La),e(158,26,2,31,q),e(146,40,28,2,q);for(const n of[103,217])ce(o,n,32,10);H(o,34,90,252,74,V,z,1),H(o,45,99,230,55,Ne,rt,5),a(157,86,"Ilyas",57),k(o,110,120,100,36,ie),st(o,154,104,ie),u("Ink pot",121,104),u("Letter",172,105);for(const n of[57,227])k(o,n-4,87,44,25),u("Book",n+8,74),u("Scroll",n+21,74);for(let n=0;n<3;n++){const[r,s]=[[75,140],[247,140],[160,167]][n],l=[$t,q,ao][n];h(r-17,s-16,34,20,l),e(r-13,s-12,26,12,Ge),e(r-12,s-11,24,10,pe),t.used?.includes(n)||(n!==2?u(n===0?"Loaf":"Ink pot",r,s-5):(f(r,s-10,7,5,wo),f(r,s-10,6,4,$t),h(r-8,s-10,16,9,Se),e(r-7,s-8,14,2,z))),d(["Loaf","Ink bottle","Letter bag"][n],"tray",r-17,s-16,34,20)}i(t.x??161,142)}const ir=[tr,or,ar,hr,rr,nr,sr];function lr(o,t,e={},h=0){const a=Pt(o,t,h,e);return ir[e.i??0](a,e),a.things}const{dark:le,edge:E,oak:j,ochre:Ae,sand:ye,cream:S,glint:St,stone:ft,limestone:Fa,linen:it,shade:fe,ray:ro,gold:_,rust:ee,red:we,plum:ve,violet:aa,charcoal:Ao,grey:gt,night:Ba,jade:K,sea:Ro,water:Co,green:Mo}=Ot;function $o(o){const{r:t,place:e}=o;t(0,0,320,192,ft);for(let h=0;h<18;h++)for(let a=0;a<14;a++){const i=24*a-h%2*12,u=43+h*8,d=Math.max(0,i),f=Math.min(320,i+23)-d;f<2||(t(d,u,f,7,(h*6+7*a)%8?Fa:it),t(d,u,f,1,S),f>12&&(t(d+2,u+4,4,1,fe),t(d+8,u+4,2,1,fe)))}e("Brick paving","ground",0,43,320,149)}function no(o,t,e,h,a,i=ft){const{r:u,box:d,tile:f,place:n}=o;d(t,e,h,a,i),d(t-2,e-4,h+4,7,j),u(t-1,e-3,h+2,2,ye),u(t+1,e+3,h-2,3,fe),f(t+2,e+6,h-4,6,1,we,S),u(t,e+a,h,3,le),u(t,e+a+3,h,5,fe);for(let r=0;r<h/24-1;r++)u(t+3+r*24,e+a-4,10,2,fe),u(t+11+r*24,e+a-11,6,2,fe);n("Market wall","wall",t-2,e-4,h+4,a+12)}function so(o,t,e,h,a){const{r:i,box:u,place:d,line:f}=o;u(t-1,e-2,h+2,5,E),i(t,e+16,h,14,fe);for(let n=0;n<h/10;n++){const r=t+n*10,s=n%2?ye:a;for(let l=0;l<15;l++)i(r+(l>8?0:1),e+l,l>8?10:9,l===14?4:1,s);i(r+1,e+14,8,5,s),i(r+2,e+15,6,6,s),i(r+4,e+6,1,5,ro),i(r,e+13,10,1,S),i(r,e+14,1,4,fe),f(r+1,e+1,r+8,e+1,ro)}d("Striped awning","shade",t-1,e-2,h+2,23)}function jo(o,t,e,h=0,a=ee){const{r:i,oval:u,box:d,place:f}=o;u(t,e,13,3,fe),u(t,e-10,11,11,E),u(t,e-10,10,10,a),d(t-7,e-22,15,6,a),i(t-7,e-14,2,7,ro),i(t+6,e-14,2,7,fe),i(t-9,e-7,19,2,ye),d(t-2,e-13,6,6,S),i(t,e-12,1,4,j),i(t-1,e-11,3,1,_),u(t,e-21,8,3,S),h>0&&(u(t,e-21,7,h,ye),i(t-4,e-22-h,7,h+2,S),i(t+4,e-21,3,3,S));const n=e-24-h;i(t-10,n,21,4,K),i(t-9,n-2,19,2,Ro),i(t-6,n-3,13,2,Co);for(let r=-9;r<=9;r+=6)i(t+r,n+2,2,4,S);f("Jar with a cotton cover","parcel",t-11,n-3,23,30+h)}function dr(o,t,e){const{r:h,line:a,oval:i,box:u,place:d}=o;i(t,e,29,6,fe);for(const f of[-14,14])i(t+f,e-7,8,8,E),i(t+f,e-7,6,6,Ae),a(t+f-4,e-11,t+f+4,e-3,le),a(t+f-4,e-3,t+f+4,e-11,le),i(t+f,e-7,2,2,S);u(t-23,e-23,46,11,j),h(t-22,e-21,44,2,ye);for(let f=0;f<4;f++)u(t-19+f*10,e-25,6,13,j);a(t-37,e-12,t-22,e-17,E),a(t-37,e-11,t-22,e-16,j),u(t-11,e-31,20,6,K),h(t-8,e-29,15,1,S),d("Cart and the last vacant seat","vehicle",t-37,e-31,62,33)}function ur(o,t){const{r:e,box:h,line:a,oval:i,hero:u,person:d,put:f,place:n}=o;$o(o),Ve(o),no(o,6,18,98,53),no(o,216,18,98,53),We(o,57,72,41,46),We(o,264,72,41,46),so(o,11,18,90,we),so(o,220,18,90,K);for(const r of[25,96,225,294])G(o,r,76,38);for(const r of[-1,1]){const s=160+r*35;if(a(s,37,s-20,75,j),a(s,37,s+20,75,j),i(s,75,22,4,le),i(s,74,21,3,Ae),e(s-16,75,33,1,St),r>0)for(let l=0;l<4;l++)h(s-15+l*8,64,7,10,j),e(s-14+l*8,66,5,3,_);else t.gone||jo(o,s,73,t.lift??4)}h(157,22,7,63,E),h(149,77,23,6,j),h(119,32,82,6,E),e(121,33,79,1,_),i(160,34,5,5,le),i(160,34,3,3,S),n("Four brass weights in balance","scale",101,22,119,62),H(o,45,94,229,61,K,S,1),d(102,109,"Iman",62,"right"),d(218,109,"Adil",60,"left"),k(o,115,131,90,29,we),h(140,104,29,14,E),e(142,105,25,11,S),e(154,105,1,11,ft);for(let r=0;r<3;r++)e(144,107+r*3,8,1,j),e(157,107+r*3,8-r,1,j);n("Ledger","book",140,104,29,14),f("Ink pot",178,113),f("Letter",130,115),t.spilt&&(i(157,111,13,5,S),e(148,113,5,7,S),e(162,113,4,10,S));for(const[r,s,l,c]of[[0,45,"Mazhar",65],[1,160,"Rida",66],[2,270,"Munawar",69]]){const w=r===1?176:146;d(s,w,l,c,r===2?"left":"right"),t.driver===r?jo(o,s+19,w-2,2):r!==1&&oe(o,s+16,w-3,r?6:11,r?Mo:_)}X(o,36,168,27,13),X(o,281,168,27,13),u(t.x??151,145)}function fr(o,t){const{r:e,box:h,line:a,oval:i,hero:u,person:d,put:f,place:n}=o;$o(o),Ve(o);for(let s=0;s<2;s++){const l=s===0?64:256,c=s===0?we:K;no(o,l-57,12,114,58,it),We(o,l,71,42,49,Ae),so(o,l-50,33,100,c),h(l-28,14,56,15,j),e(l-26,16,52,11,c);for(let p=0;p<10;p++)e(l-24+5*p,18+p%2,4,5,ro);const w=l+(s?-28:28);for(let p=0;p<4;p++)e(w-3+p%2*2,15+p*3,4,3,ye);k(o,l-46,95,92,31,c),oe(o,l-27,80,11,s?Mo:ee),oe(o,l,80,9,s?_:Mo),oe(o,l+28,80,s?2:7,s?ee:_)}H(o,73,117,174,36,it,Ae,2);for(let s=0;s<30;s++){const l=72+s*6,c=125+s%2*5;e(l,c,4,3,s<(t.steps??14)?E:ft),e(l+3,c-1,1,2,S)}n("Thirty steps between partners","path",72,123,180,14);const r=t.meet;d(r?138:60,112,"Bashir",70,"right"),d(r?182:260,112,"Harun",72,"left"),k(o,121,90,78,27,K),i(158,72,19,8,Ao),i(158,69,16,5,ee);for(let s=0;s<16;s++)e(146+7*s%24,66+s%6,1,1,_);a(166,67,180,58,le),n("Sanaa’s lentil pot","pots",139,60,42,23),d(160,105,"Sanaa",73);for(const s of[32,286])X(o,s,156,28,17),oe(o,s,178,9);for(const s of[-1,1])k(o,160+s*60-22,183,44,28),f("Date plate",160+s*60,165);u(t.x??160,148)}function cr(o,t){const{r:e,box:h,oval:a,person:i,line:u,put:d,hero:f,place:n}=o;$o(o),Ve(o);for(const[s,l,c,w,p]of[[0,55,we,"Salma",77],[1,160,K,"Idris",79],[2,265,ve,"Huda",81]]){no(o,l-48,12,96,56,it),We(o,l,72,51,53,j),so(o,l-45,17,90,c);for(const y of[-39,39])G(o,l+y,80,43);if(H(o,l-46,94,92,43,c,S,0),i(l-22,101,w,p,"right"),k(o,l-32,130,64,34,c),s===0){for(let y=0;y<3;y++)a(l+6,86-y*2,18-y*2,6,E),a(l+6,85-y*2,17-y*2,6,ye);a(l+6,72,9,10,ee),a(l+6,65,7,3,S),a(l+6,65,5,2,E),d("Water jug",l-15,110,Ae),d("Honey jar",l+5,110,ee),n("Wheel, footboard and wet clay","tools",l-13,60,38,33)}else if(s===1){for(let b=0;b<4;b++)h(l-14+b*7,61,7,14,gt);e(l-9,57,19,12,Ba);for(let b=0;b<6;b++){const Y=(b+o.frame)%4;e(l-8+b*3,63-Y,3,6+Y,b%2?_:ee)}h(l+5,85,16,7,Ao),h(l+1,79,23,8,gt),e(l+2,80,21,1,S);const y=t.high??!0,g=l+(y?-16:5),N=y?56:77;u(l-19,88,g,N,j),h(g-5,N-4,11,7,gt),e(g-4,N-3,9,1,S),n("Hammer and anvil","tools",l-22,64,49,31);for(let b=0;b<4;b++)e(l-21+b*9,102,2,9,Ao),e(l-22+b*9,101,4,2,gt)}else{for(let y=0;y<6;y++){const g=l+y*4;u(g,45,g,84,y%2?S:_),e(g,62,4,14,y%2?ve:ee)}h(l-5,42,34,4,j),h(l-5,80,34,4,j),n("Little loom","tools",l-5,42,34,42),d("Letter",l+3,110),d("Thread",l-18,112,K)}t.repaired?.includes(s)&&(d("Scroll",l+19,106),e(l+17,102,5,3,_))}const r=176;k(o,119,r,82,29,K),d("Cloth roll",140,r-17),d("Scroll",158,r-17),d("Water jug",181,r-16),i(99,168,"Nabil",80,"right"),t.clay&&(e(162,r-21,12,2,ee),e(162,r-23,3,6,ee)),f(t.x??160,146)}function Oo(o,t,e){const{oval:h,r:a,place:i}=o;h(t,e+1,4,3,E),h(t,e,4,3,_),h(t,e,2,2,Ae),a(t-2,e-2,4,1,St),i("Dirham","coin",t-4,e-3,9,7)}function wr(o,t){const{r:e,box:h,oval:a,put:i,person:u,hero:d,place:f}=o;de(o,we);for(const n of[-1,1]){const r=160+105*n;At(o,r-30,71,60,[["Book","Book","Scroll","Book"],["Letter","Ink pot","Book","Scroll"],["Scroll","Book","Book","Book"]]),k(o,r-22,136,44,33,K),i("Teacup",r-9,117),i("Coffee pot",r+5,118)}h(108,11,104,41,j),h(110,13,100,37,le);for(let n=0;n<4;n++){e(115,18+n*8,90,1,ye);for(let r=0;r<9;r++)a(119+(r<5?r*7:60+(r-5)*7),18+n*8,3,3,r%3?S:we)}f("Counter beads","bill",108,11,104,41),H(o,85,69,150,96,ee,S,2),u(76,97,"Adnan",85,"right"),u(243,97,"Kamal",86,"left"),k(o,84,154,152,76,ve),h(238,154,58,16,j),e(239,155,56,12,S),e(241,156,51,1,ft);for(let n=0;n<4;n++){const r=103+n*33;i("Blue vase",r,91,n%2?Ro:K),h(r-13,95,26,43,j),e(r-12,96,24,40,it);const s=!!((t.placed??5)&1<<n);for(let l=0;l<(s?4:5);l++)Oo(o,r+(l%2?1:-1)*6,102+13*Math.floor(l/2));s&&Oo(o,249+n*12,162)}h(234,167,66,9,j),e(236,169,62,4,S),d(t.x??160,172)}function mr(o,t){const{r:e,box:h,oval:a,line:i,place:u,person:d,hero:f}=o;de(o,aa,!0),e(187,0,133,192,Ba);for(let n=0;n<5;n++)e(187,14+n*11,133,11,[aa,ve,ee,Ae,ye][n]);a(284,27,10,10,St);for(let n=0;n<6;n++){const r=196+n*20;for(let s=-9;s<=9;s++)e(r+s,52+Math.abs(s),1,25,ve)}e(187,72,133,120,ft);for(let n=0;n<18;n++){const r=72+7*n;r>191||e(189,r,126,1,gt)}X(o,212,62,25,12),X(o,290,66,27,15);for(const n of[187,311])G(o,n,117,111),ce(o,n,57,35);for(let n=0;n<120;n++)e(240+Math.floor(9*Math.sin(n/13))-Math.floor(n/13),72+n,35,1,Fa);u("Road at dusk","street",187,0,133,192);for(const n of[19,84,146])ce(o,n,32,9);H(o,26,76,148,82,ve,_,0),h(23,53,144,13,j),e(27,54,136,6,ve);for(let n=0;n<4;n++)h(32+n*33,57,23,10,n===3?we:K);d(98,78,"Razan",90),d(38,92,"A quiet guest",86,"right"),d(152,88,"A visitor",102,"left"),k(o,35,125,126,28,K),ce(o,54,95,90),jo(o,100,110,1),a(142,105,7,8,E),a(142,105,6,7,K),h(138,92,8,7,K),e(140,94,2,3,Co),e(137,106,11,2,S),u("Jug","riddle",135,92,15,22),t.gone||dr(o,256,135);for(const n of[205,227,286])i(n,158,n-3,180,le),i(n-2,158,n+6,157,j);d(214,149,"A man with a sore foot",101,"left"),f(t.x??99,147)}function ha(o,t,e,h=!0){const{r:a,box:i,oval:u,line:d,place:f}=o;i(t-13,e-12,27,8,j),d(t-19,e-3,t-12,e-8,le);for(const n of[t-7,t+7])u(n,e-4,4,4,E),u(n,e-4,2,2,ye);for(let n=-1;n<2;n++)u(t+n*7,e-15,4,5,h?_:S),a(t+n*7-2,e-20,4,1,j);f(h?"Model grain cart":"Model salt cart","model",t-19,e-21,33,21)}function pr(o,t){const{r:e,box:h,oval:a,line:i,person:u,put:d,hero:f,place:n}=o;de(o,K,!0),H(o,29,59,261,100,K,it,0),h(107,11,107,48,j),e(109,13,103,43,it);for(let r=0;r<41;r++){const s=191-Math.round(Math.sin(r/9)*11);e(s,14+r,210-s,1,Ro)}for(let r=0;r<17;r++){const s=115+r*4,l=36+Math.round(9*Math.sin(r/3));e(s,l,3,2,we),r%5===0&&(h(s-3,l-6,8,6,Ae),e(s,l-4,2,4,le))}n("Map of the salt road","map",107,11,107,48),u(106,82,"Rim",103,"right"),u(216,82,"Suhayl",105,"left"),u(36,103,"Witness",106,"right"),u(278,103,"Witness",109,"left"),k(o,66,149,187,70,we);for(let r=0;r<2;r++)ha(o,103+r*42,106);d("Letter",204,94),d("Ink pot",223,98);for(let r=0;r<4;r++){const s=97+r*43;r<(t.n??1)?t.carts?ha(o,s,132,!1):(a(s,121,7,10,S),e(s-4,113,9,2,E),e(s-3,120,6,2,K)):(a(s,122,6,4,gt),a(s-1,121,5,3,ft),e(s-2,120,4,1,S))}t.seal&&(a(201,94,4,4,we),i(201,96,206,101,ve)),n("Four pebbles for salt","offer",89,112,146,19),f(t.x??160,164)}function yr(o,t){const{r:e,box:h,line:a,oval:i,hero:u,put:d,person:f,place:n}=o;de(o,ve);for(const r of[31,238])At(o,r,73,51,[["Book","Letter","Book"],["Honey jar","Teacup","Leaf pot"],["Letter","Ink pot","Book"]]);h(104,5,114,62,j),h(106,8,110,52,le);for(let r=0;r<2;r++)for(let s=0;s<3;s++){const l=110+s*36,c=13+r*25;h(l,c,31,21,Ae),h(l+2,c+2,27,17,E),r===1&&s===0?(e(l+6,c+10,19,7,Co),e(l+5,c+8,21,1,S),e(l+4,c+7,1,11,St),e(l+26,c+7,1,11,St)):d(["Letter","Blue vase","Teapot","Water jug","Cloth roll","Book"][r*3+s],l+16,c+16)}t.hi&&d("Loaf",165,11),n("Examples of old requests","cupboard",104,5,114,62),H(o,53,81,215,85,ve,_,3),f(159,90,"Tahir",108),k(o,69,141,182,47,K);for(let r=0;r<3;r++){const s=100+60*r;if(i(s,113,20,11,le),i(s,112,18,10,S),i(s,112,16,8,ye),r===0)for(let l=0;l<4;l++)e(s-6+l*4,110+l%2*3,2,2,j);if(r===1){i(s,111,11,5,ee);for(let l=-4;l<=4;l+=4)a(s+l-2,113,s+l+2,109,E)}if(r===2&&(!t.hi||t.complete)){i(s,111,11,5,E),i(s,110,10,5,Ae);for(let l=-4;l<=4;l+=4)a(s+l-2,111,s+l+2,107,S);for(let l=-1;l<=1;l++)e(s+l*6,96+l%2,1,6,St)}n(["Crumbs","Clay bread","Warm loaf"][r],"terms",s-20,101,41,23)}t.complete&&Oo(o,192,111),u(t.x??160,154)}const gr=[ur,fr,cr,wr,mr,pr,yr];function br(o,t,e={},h=0){const a=Pt(o,t,h,e);return gr[e.i??0](a,e),a.things}const{ink:ra,dark:He,edge:M,oak:v,ochre:me,sand:C,cream:F,glint:po,stone:qe,limestone:Do,linen:qo,shade:Ke,ray:Ra,gold:ae,rust:ne,red:bt,plum:io,grey:kr,jade:se,sea:Ye,water:Ut,green:Et,pine:xo,leaf:lo,lime:Ko}=Ot;function uo(o,t,e,h){const{r:a,box:i,place:u}=o;for(const d of[5,11])i(t,e-d,20*h,4,v),a(t+1,e-d+1,h*20-2,1,C);for(let d=0;d<=h;d++)i(t+d*20-2,e-13,5,15,M),a(t+d*20-1,e-12,3,11,v),a(t+d*20-1,e-11,3,1,F);u("Split rail","fence",t-2,e-13,20*h+5,15)}function xt(o,t){const{r:e,place:h,line:a}=o;Qe(o,qo,Do),Ve(o,t),e(0,47,320,21,lo);for(let i=0;i<43;i++){const u=i*7;e(u,49,6,19,i%2?Et:lo),a(u+5,49,u+16,66,i%3?Ko:ae)}e(0,64,320,6,Ke),uo(o,10,69,5),uo(o,210,69,5),h("Fields below the ridge","field",0,47,320,23)}function Ca(o,t,e,h){const{r:a,oval:i,line:u,place:d}=o;i(t,e,7,2,M),a(t-2,e-4,5,5,ne),a(t-1,e-4,2,3,ae);for(const f of[-1,0,1])u(t,e-3,t+f*5,e-8-h,lo),a(t+f*5-1,e-11-h,3,4,f?Et:xo),a(t+f*5-1,e-12-h,1,4,Ko);d("Carrots","bed",t-6,e-14,13,16)}function Ir(o,t,e,h){const{box:a,r:i,oval:u,line:d,place:f}=o;if(u(t,e,22,3,Ke),!h){a(t-19,e-21,39,11,v),i(t-17,e-19,35,1,C);for(const r of[-1,1])u(t+10*r,e-7,7,7,He),u(t+10*r,e-7,5,5,me),d(t+10*r-3,e-10,t+10*r+3,e-4,He),d(t+10*r-3,e-4,t+10*r+3,e-10,He);d(t-28,e-12,t-18,e-17,v)}const n=e-(h?0:20);for(let r=h?0:-1;r<=(h?0:1);r++){const s=t+r*12;u(s,n-7,6,9,M),u(s,n-8,5,8,F),i(s-3,n-16,7,2,v),i(s-4,n-9,8,2,se),i(s-3,n-14,2,4,po)}f(h?"One sack of salt":"Salt cart","freight",t-28,n-18,49,e-n+20)}function vr(o,t){const{r:e,box:h,person:a,put:i,hero:u}=o;if(xt(o),t.sacks!==null)for(let d=0;d<4;d++)Ir(o,44+76*d,87,t.sacks);for(const d of[31,290])Je(o,d,52,26);for(const d of[18,242]){h(d-3,103,66,74,v),e(d,105,60,70,me);for(let f=0;f<3;f++){e(d+3+f*19,106,14,67,Ke);for(let n=0;n<4;n++)(f*4+n>=(t.picked??1)||d>100)&&Ca(o,d+10+f*19,119+n*16,f%2)}}a(110,119,"Naim",112,"right"),a(207,118,"Hajar",111,"left"),k(o,112,139,96,32,se),i("Letter",137,121),i("Ink pot",156,120),i("Scroll",176,121);for(let d=0;d<4;d++)e(130,118+d*2,13,1,v);oe(o,93,159,t.picked??2,ne),oe(o,228,159,10,Et),u(t.x??160,159)}function na(o,t,e,h){const{r:a,line:i,oval:u,box:d,place:f}=o;d(t-4,e-6,9,22,v),u(t,e,13,13,M),u(t,e,10,10,C),u(t,e,8,8,He);for(let n=0;n<6;n++){const r=n*Math.PI/3+(h===!0?.62:h===!1?0:h*.22);i(t,e,t+Math.round(11*Math.cos(r)),e+Math.round(11*Math.sin(r)),F)}u(t,e,4,4,v),u(t,e,2,2,ae),a(t-1,e-1,1,1,po),f("Sluice wheel","gate",t-13,e-13,27,31)}function Tr(o,t){const{r:e,box:h,person:a,hero:i,put:u,oval:d,line:f,place:n}=o;xt(o);const r=t.run??!0;e(148,23,24,86,v),e(151,23,18,86,se);for(let l=0;l<8;l++)e(151+l%3*3,23+l*10,9,1,Ut);for(let l=0;l<2;l++){const c=l===0?16:169,w=135;e(c,91,w,20,He),e(c,93,w,16,l===0===r?Ye:me);for(let p=0;p<10;p++)e(c+1+p*13,96+3*(p%3),7,2,l===0===r?Ut:Ke)}h(227,85,83,38,M),e(229,87,79,34,se),e(231,89,75,30,Ye);for(let l=0;l<7;l++)e(236+9*l,95+7*(l%3),11,1,Ut);d(268,101,9,8,qe),d(268,99,8,6,po),e(263,97,5,2,F),n("White stone at water level","rule",257,91,22,19),h(106,25,108,44,v),h(109,28,102,38,Do),e(102,23,116,7,M);for(let l=0;l<16;l++)e(104+l*7,23,6,5,ne),e(105+l*7,23,5,1,C);h(142,31,36,31,He),h(144,33,32,27,se),e(159,33,2,28,M),e(144,45,32,2,M),n("Lubna’s shutters","house",102,23,116,48),na(o,122,60,t.wheel||r),na(o,198,60,!r);for(const l of[119,193]){h(l-6,87,13,26,v),e(l-3,89,7,22,C);for(let c=0;c<3;c++)e(l-5,92+c*6,11,2,Ke)}for(let l=0;l<6;l++)e(150+3*l,91,4,22,Ye);for(let l=0;l<4;l++)f(18+l*13,136,20+l*14,112,r?se:M);for(let l=0;l<4;l++)for(let c=0;c<2;c++)Ca(o,25+l*14,153+c*19,c);const s=t.fed??!0;for(const l of[238,289])Je(o,l,175,27),s||(e(l-18,137,35,19,Ke),e(l-14,146,17,2,me));s&&(e(280,122,6,11,Ye),e(280,130,22,4,Ye));for(let l=0;l<3;l++)h(72+l*4,69+l*5,30-l*3,7,qe);G(o,81,72,42),t.cloud||f(81,73,94,77,He),h(254,32,33,27,v),h(256,34,29,23,F),d(270,43,7,7,ae),e(263,46,15,4,me),e(269,50,3,3,M),n("Evening bell","rule",254,32,33,27),a(81,130,"Shafi",20,"right"),a(213,131,"Hanan",22,"left"),a(212,170,"Husam",121,"left"),u("Water jug",198,172);for(let l=0;l<3;l++){const c=127+33*l;d(c,130,12,6,M),d(c,128,12,6,l<(t.placed??2)?F:qe)}n("Three tokens","instruction",113,121,93,15),i(t.x??160,159)}function Sr(o,t){const{r:e,oval:h,box:a,hero:i,person:u,put:d,place:f}=o;xt(o);for(let n=0;n<5;n++){const r=32+64*n;Je(o,r,70,37);for(let s=0;s<6;s++){const l=r-12+s*7%24,c=26+7*s%14;h(l,c,2,3,n%2?bt:ae),e(l-1,c-1,1,1,F)}}for(const n of[27,291])G(o,n,145,63),oe(o,n,171,9,bt);e(23,79,272,5,M);for(let n=0;n<30;n++)e(24+9*n,80,8,3,n%2?ae:bt);u(88,112,"Dalia",123,"right"),u(230,112,"Asma",125,"left"),u(135,110,"Salih",130);for(let n=0;n<3;n++){const r=69+n*91,s=[ae,io,ne][n];if(k(o,r-32,149,64,33,n%2?io:se),h(r,119,14,14,M),h(r,119,13,13,s),a(r-11,102,23,6,v),e(r-9,103,19,2,C),e(r-10,112,2,6,Ra),a(r-9,115,19,11,F),n<(t.n??2))for(let l=0;l<3;l++)e(r-6,117+3*l,Math.min(13,4+n*3+(t.long?3:0)),1,v);oe(o,r-21,136,6,s),d("Teacup",r+20,131),f("Fruit jar and label","tasting",r-14,102,29,32)}H(o,98,157,123,26,bt,qo,1),i(t.x??160,169)}function Hr(o,t){const{r:e,box:h,oval:a,person:i,put:u,hero:d,line:f,place:n}=o;xt(o),uo(o,10,103,4),uo(o,230,103,4);for(const s of[93,224])G(o,s,105,54,M);const r=!t.closed;for(const s of[73,88])h(99,s,r?75:122,7,v),e(101,s+1,r?71:118,1,C);for(let s=0;s<4;s++)h(99+s*(r?23:38),67,6,32,v);f(102,94,r?173:219,72,M),f(102,95,r?173:219,73,C);for(let s=0;s<9;s++)e(90,60+s*4+(t.groups?Math.floor(s/3)*3:0),6,2,po);n("Nine notches","tally",87,57,12,45),n("Gate on a loose hinge","fault",98,67,124,33);for(const s of[0,1,2])X(o,32+88*s,46,28,13);for(let s=0;s<8;s++){const l=180+s*9,c=105+s*7+(s%2?5:0);a(l,c,2,2,qe),e(l+3,c-2,2,4,qe)}H(o,99,127,68,37,se,C,3),h(14,112,66,51,He),h(15,113,64,46,qe),h(18,116,58,40,M),e(20,118,54,17,v),e(20,135,54,18,Ye);for(let s=0;s<7;s++)e(21+s*7,138+4*(s%3),10,1,Ut);t.closed||(f(51,154,57,159,ra),f(57,159,54,161,ra),e(55,161,2,8,Ye),a(57,170,7,2,Ye)),n("Half-full trough","fault",14,112,66,52),h(248,51,59,44,v),e(251,54,53,37,F);for(let s=0;s<5;s++)e(260,59+s*6,37-s*3,2,v),e(254,58+s*6,3,3,se);n("Dawud’s list","notes",248,51,59,44),i(116,124,"Yahya",25,"right"),i(205,133,"Dawud",127,"left"),i(263,121,"Sumayya",131,"left"),oe(o,283,175,8,ae),u("Water jug",266,174),d(t.x??148,149)}function sa(o,t,e,h){const{r:a,line:i,oval:u,place:d}=o;u(t,e,22,8,M),u(t,e-1,21,7,me),u(t+(h?11:0),e-1,h?9:18,h?5:6,h?F:C);for(let f=-2;f<=2;f++)i(t-2+f*6,e+1,t+2+f*6,e-4,v);a(t-13,e+3,9,1,Ra),d(h?"Long loaf":"Bread","baking",t-22,e-8,45,17)}function Wr(o,t){const{r:e,box:h,line:a,oval:i,hero:u,person:d,put:f,place:n}=o;de(o,ne,!0),h(19,18,107,82,M),e(21,20,103,78,ne);for(let s=0;s<9;s++)for(let l=0;l<7;l++){const c=23+l*14+s%2*4,w=21+s*8;e(c,w,13,7,s%2?me:ne),e(c,w,13,1,C)}We(o,73,90,62,62,qe);for(let s=0;s<20;s++){const l=49+s*2,c=(s+o.frame)%5;i(l,82-c,3,4,s%3?ne:ae)}h(33,88,80,6,v),e(35,89,76,2,F),n("Oven with measuring ledge","oven",19,18,107,82),h(183,16,116,53,v),h(185,18,112,49,He);for(let s=0;s<5;s++){const l=194+s*20;a(l,24,l+5,57,s%2?F:C),h(l-5,22,11,6,kr),h(l+3,45,7,16,v)}n("Joinery tools","rack",183,16,116,53),H(o,118,70,63,77,ne,ae,2),d(90,129,"Samah",134,"right"),d(201,99,"Imran",135,"left"),k(o,191,141,108,43,se);const r=t.size??69;h(200,104,r,21,v),e(202,106,r-4,17,C);for(let s=0;s<Math.floor(r/7);s++)e(202+s*7,105,1,5,M);t.finish?sa(o,234,115,t.long):f("Thread",216,118,io),n("Cutting board","measure",200,104,r,21),k(o,28,172,96,40,se),h(40,137,71,19,v),e(42,139,67,15,qo),t.finish?sa(o,74,147,t.long):(a(43,146,102,146,io),e(43,143,2,7,bt),e(102,143,2,7,bt)),u(t.x??153,137)}function ia(o,t,e,h){const{line:a,r:i,place:u}=o;for(let d=-3;d<=3;d++){const f=Math.abs(d)+8;a(t-d,e,t+d*2,e-16,me),i(t+d*2-1,e-9-f,2,6,ae),i(t+d*2,e-8-f,1,4,F)}i(t-5,e-9,11,4,M),i(t-4,e-8,9,2,h),u("Tied grain","crop",t-8,e-20,17,21)}function $a(o,t,e,h,a){const{r:i,line:u,box:d,place:f,put:n}=o;d(t-29,e-32,58,34,M),d(t-27,e-31,54,31,Do);for(let r=-37;r<=37;r++){const s=e-53+Math.round(Math.abs(r)*.48);i(t+r,s,1,e-31-s,h),i(t+r,s,1,3,v),i(t+r,s+3,1,1,C)}d(t-10,e-25,21,25,v);for(let r=0;r<4;r++)i(t-8+5*r,e-24,2,23,Ke);u(t-9,e-24,t+9,e-1,C),u(t-9,e-1,t+9,e-24,C),a<3&&(d(t-7,e-40,15,13,F),n(["Spice box","Teapot","Leaf pot"][a],t,e-29,h)),f(["Barn","Community oven","Seed library","Mill"][a],"destination",t-37,e-53,75,56)}function Ar(o,t){const{r:e,box:h,oval:a,person:i,hero:u,put:d,place:f}=o;xt(o,"sunset");const n=[Et,Ye,ne];for(let r=0;r<3;r++){const s=48+112*r;$a(o,s,71,n[r],r),H(o,s-37,97,74,47,n[r],F,0),i(s,99,["Hanan","Shafi","Nuh"][r],140+r);const l=(t.loads??[1,1,1])[r];for(let c=0;c<l;c++)ia(o,s-20+c%3*20,121+Math.floor(c/3)*17,n[r]);l===0&&r===1&&t.ended&&d("Fruit bowl",s,120,ne)}Je(o,41,180,35),h(114,162,93,19,v),e(116,165,89,5,C);for(const r of[132,189])a(r,181,8,8,M),a(r,181,6,6,me),a(r,181,2,2,F);f("Caller’s cart","cart",114,162,93,28),i(102,174,"Fathi",147,"right"),u(t.x??160,166);for(let r=0;r<3;r++)!(t.loads??[1,1,1])[r]&&!t.ended&&ia(o,248+r*20,171,n[r])}function Mr(o,t,e,h,a){const{r:i,oval:u,line:d}=o;if(u(t,e,6,2,M),i(t-1,e-1,3,2,ae),a){const f=6+h%4*2;i(t,e-f,2,f,xo),d(t,e-f+2,t-5,e-f,Et),i(t-6,e-f-2,4,3,lo),d(t,e-f+3,t+6,e-f+1,xo),i(t+2,e-f,5,2,Ko)}}function la(o,t,e,h=!1){if(!t)return;const{line:a,r:i,place:u}=o;let d;for(let f=0;f<t.length;f++){const n=t[f][0],r=t[f][1]+e;d&&a(d[0],d[1],n,r,M),Mr(o,n,r,f,h),f===0&&i(n-2,r-15,2,14,v),d=[n,r]}u(h?"Your row in leaf":"Your sown row","planted",50,e-19,220,39)}function jr(o,t){const{r:e,box:h,oval:a,person:i,put:u,hero:d,line:f,place:n}=o;xt(o),$a(o,272,61,ne,3);for(let s=0;s<4;s++){const l=s*Math.PI*.5+.38;for(let c=5;c<29;c++){const w=272+Math.round(Math.cos(l)*c),p=32+Math.round(Math.sin(l)*c);f(w,p,w+Math.round(4*Math.cos(l+1.57)),p+Math.round(4*Math.sin(l+1.57)),F)}}a(272,32,4,4,M),Je(o,36,66,33),h(29,72,256,65,v),e(31,74,252,61,me);for(let s=0;s<7;s++)e(33,75+8*s,248,3,Ke),e(35,78+8*s,245,1,C);e(153,75,3,12,M),e(153,79,15,2,F),e(166,80,2,6,F),n("Peg and tether","field",152,73,17,16);const r=t.row??[[61,0],[83,0],[105,0],[127,0],[149,7],[171,8],[193,0],[215,0],[237,0]];la(o,r,93,t.grown??!0),la(o,t.other,124,!1),i(t.worker??258,126,"Nuh",140,"left");for(const s of[-1,1]){const l=t.closed?s<0?12:160:s<0?4:298,c=t.closed?148:18;h(l,10,c,131,M);for(let w=1;w<c-1;w+=9)e(l+w,11,7,127,C),e(l+w,11,1,127,F),e(l+w+3,16,3,113,me);for(const w of[20,94,126])h(l,w,c,10,v),e(l+2,w+1,c-4,1,F),e(l+3,w+5,2,2,M),e(l+c-6,w+5,2,2,M);n("Wooden shutter","screen",l,10,c,131)}h(0,140,320,52,v);for(let s=0;s<5;s++)e(2,142+s*10,316,9,C),e(2,142+s*10,316,1,F);h(14,138,293,8,v),e(16,139,287,2,C),H(o,72,150,171,32,se,F,1),i(104,174,"Akram",142,"right"),u("Letter",137,157),u("Spice box",126,157),d(175,173);for(let s=0;s<10;s++){const l=208+10*s;a(l,160,4,3,He),a(l,159,3,2,s<(t.count??9)?ae:qe)}n("Steps counted from inside","tally",200,153,106,14)}const Or=[vr,Tr,Sr,Hr,Wr,Ar,jr];function xr(o,t,e={},h=0){const a=Pt(o,t,h,e);return Or[e.i??0](a,e),a.things}const{ink:Pe,dark:_e,edge:L,oak:B,ochre:Z,sand:Lt,cream:x,glint:Kt,stone:Ht,limestone:nt,linen:Me,shade:Q,deepShade:Lr,gold:te,rust:P,red:Jt,plum:Be,grey:Nr,night:da,jade:he,sea:Ue,air:Da,water:qa}=Ot;function ct(o,t=!1){const{r:e,oval:h,line:a,dot:i,place:u}=o;if(Qe(o,Lt,Z),Ve(o,"sunset"),t){e(0,0,320,31,da),e(0,31,320,5,Be);for(let d=0;d<72;d++){const f=d*117%304+7,n=d*37%28+2;i(f,n,x),d%8===0&&(e(f-1,n,3,1,te),e(f,n-1,1,3,Kt))}h(52,18,8,8,x),h(55,16,7,7,da),e(0,36,320,156,Lr),e(0,46,320,146,Q)}for(let d=0;d<4;d++){const f=41+77*d,n=41+5*(d%2);for(let r=-34;r<=34;r++){const s=n+Math.floor(Math.abs(r)*.34);e(f+r,s,1,61-s,r<1?t?Nr:P:t?_e:B)}a(f-34,n+11,f,n,t?Be:Z),e(f-34,60,69,1,Q)}u("Ridge beyond the camp","land",5,38,304,24)}function lt(o,t,e,h,a,i,u=!1){const{r:d,line:f,box:n,place:r}=o,s=t-h,l=t+h,c=e-a;f(s-7,e,s,c+9,B),f(l+7,e,l,c+9,B),f(s-8,e,s-4,e,Pe),f(l+3,e,l+7,e,Pe),n(s,e-3,2*h+1,4,L);for(let w=s;w<=l;w++){const p=c+Math.floor(12*Math.abs(t-w)/h),y=Math.floor((w-s)/7)%5;u||d(w,p,1,e-p,y===1?B:y===4?i:L),d(w,p,1,c+19-p,y===2?x:i),d(w,p,1,1,Pe),d(w,p+1,1,1,Me)}if(!u)for(let w=-8;w<=8;w++)d(t+w,e-1-(8-Math.abs(w))*2,1,2+(8-Math.abs(w))*2,_e);for(const w of[s,l])G(o,w,e,a-9);n(s-2,c+17,2*h+5,4,i);for(let w=s;w<l;w+=6)d(w,c+20,2,3,w%4===0?te:x);r("Striped shelter","tent",s-7,c,2*h+15,a+2)}function Yr(o,t,e,h,a){const{oval:i,box:u,r:d,place:f}=o;a&&i(t+6,e,12,4,B),i(t,e,11,3,L),i(t,e-1,10,2,x),u(t-6,e-10,13,10,h),d(t-4,e-6,9,2,Kt),i(t,e-10,6,2,x),i(t,e-10,5,1,B),a&&(d(t+4,e-9,2,10,B),d(t+3,e-9,2,6,Z)),f(h===Ue?"Blue cup":"Coffee cup","coffee",t-11,e-12,23,16)}function Fr(o,t){const{r:e,line:h,person:a,hero:i,box:u,place:d,put:f}=o;ct(o,t.late),lt(o,229,112,70,83,x,!0),H(o,166,85,126,39,P,x,1);for(let n=0;n<11;n++)h(168+n*11,77,161+n*11,117,Q);e(41,56,15,76,_e),e(44,58,7,72,B),u(14,22,72,99,L),u(16,24,68,95,B);for(let n=0;n<8;n++){const r=30+11*n;if(e(22,r,53,6,n===5?P:Lt),n===5&&(e(26,r-1,39,2,t.lit?x:Z),e(65,r+4,13,2,P)),n!==5||t.lit)for(let s=0;s<5;s++)e(24+s*9,r+2,5+n%3,1+(s+n)%2,Pe)}d("Welcome post with one painted line","record",14,22,72,110),t.lit&&ce(o,88,87,72),H(o,85,131,82,43,he,Me,2),a(116,126,"Sahm",134,"right"),a(252,108,"Rania",112,"left"),k(o,177,157,117,39,P);for(let n=0;n<3;n++)Yr(o,194+33*n,142,n===2?Ue:n===1?P:nt,t.spilt&&n===0);oe(o,122,157,9),f("Teapot",155,150,Be),f("Water jug",278,106,he),i(t.x??166,172)}function ua(o,t,e,h,a=4){const{line:i,r:u}=o,d=h?[[-13,7,0,-10],[0,-10,13,7],[13,7,-13,7],[-11,11,11,11]]:[[-10,-9,-10,8],[-10,8,10,8],[10,8,10,-9],[10,-9,-10,-9]];for(const[f,n,r,s]of d.slice(0,a))i(t+f,e+n,t+r,e+s,Pe),i(t+f,e+n+1,t+r,e+s+1,B);u(t-1,e,3,2,Q)}function Br(o,t){const{r:e,box:h,person:a,hero:i,place:u,oval:d,put:f}=o;ct(o),lt(o,257,74,46,47,Be);for(let n=0;n<4;n++){const r=27+14*n,s=85-4*n;d(r,s,20,6,Q),d(r,s-8,18,12,L),d(r-2,s-11,16,9,Ht),d(r-4,s-14,10,4,nt)}for(let n=0;n<7;n++)d(97+n*15,65-n%3*5,5,2,Ht),e(95+n*15,64-n%3*5,4,1,x);h(14,101,292,44,B),e(17,104,286,38,Z);for(let n=0;n<6;n++){const r=40+48*n;if(h(r-19,106,38,33,L),h(r-18,107,36,31,Me),(t.mask??31)>>n&1)ua(o,r,122,n!==5);else for(let s=0;s<5;s++)d(r+s%3*5-5,113+s*4,11,7,s%2?B:L);u("Mark "+(n+1),"tally",r-19,106,38,33)}h(125,151,69,36,L),e(128,154,63,30,Lt),ua(o,160,169,!0,t.lines??4),u("Drawing in sand","mark",125,151,69,36),a(106,102,"Anis",115,"right"),a(203,103,"Rafi",132,"left"),f("Water jug",75,169,Ue),f("Cloth roll",258,164),i(t.x??212,176,"left")}function Rr(o,t,e,h,a,i,u,d){const{r:f,line:n}=o;f(t,e,h,a,u),f(t+1,e,2,a,x),f(t+h-3,e,2,a,x),f(t+4,e,1,a,Q);for(let r=8;r<a-2;r+=10){const s=t+Math.floor(h/2),l=e+r;if(i===0)n(s-4,l,s,l-4,te),n(s,l-4,s+4,l,te),n(s-4,l,s,l+4,te),n(s,l+4,s+4,l,te),f(s-1,l-1,2,2,x);else if(i===1)for(let c=-4;c<=4;c+=4)f(s+c-1,l-2+(c?0:3),3,3,x);else n(s-5,l-4,s+5,l+3,Me),n(s-5,l+3,s+5,l-4,Me)}if(d===2){const r=t+Math.floor(h/2);f(r-4,e+34,9,7,_e),f(r-3,e+35,7,5,te),f(r-1,e+37,2,2,P)}}function Cr(o,t){const{box:e,r:h,line:a,person:i,hero:u,put:d,place:f}=o;ct(o),H(o,18,145,284,35,he,Me,2),e(47,32,226,97,_e),h(53,35,214,91,Q);for(let n=0;n<12;n++){const r=54+n*18;for(let l=0;l<4;l++)h(r+l*4,36,1,93,Me);const s=t.woven??4;(n<4||n>=8||n-4<s)&&Rr(o,r,37,17,89,(n===6?t.style:null)??n%3,n>=4&&n<8?t.red||n===5&&t.day===0?Jt:Ue:n%3===0?Be:n%3===1?P:he,n===5?t.day??2:void 0)}t.red&&h(145,39,1,84,qa);for(const n of[46,273])G(o,n,141,118);for(const n of[30,126])e(38,n,243,7,L),h(41,n+1,237,2,Lt);for(let n=0;n<12;n++)a(62+18*n,133,60+18*n,137+n%3,x);f("Strip on the wall loom","fabric",38,23,244,121),i(89,154,"Haniya",121,"right"),i(233,149,"Munim",136,"left");for(let n=0;n<3;n++){const r=107+53*n;e(r-11,155,23,15,B),h(r-7,151,15,22,[Jt,Ue,x][n]);for(let s=0;s<5;s++)h(r-6,152+s*4,13,1,Q);f("Spool","thread",r-11,151,23,22)}d("Thread",33,158,Jt),u(t.x??193,179)}function Ka(o,t,e,h,a){const{r:i,line:u,oval:d,place:f,aureole:n}=o;d(t,e,35,14,_e),d(t,e-1,33,11,Pe);for(let r=0;r<16;r++){const s=r*Math.PI/8,l=t+Math.round(33*Math.cos(s)),c=e+Math.round(12*Math.sin(s));d(l,c,6,4,L),d(l,c-1,5,3,r%3?Ht:nt)}for(let r=0;r<5;r++)u(t-17,e-3+r,t+17,e+4-r,r<3?B:Z),u(t-18,e+3-r,t+20,e-4+r,r<2?B:Z);if(!a){const r=7+h*3;n(t,e-11,41,te);for(let s=-3;s<=3;s++){const l=r+(o.frame+4*s+15)%7-Math.abs(s)*3;for(let c=0;c<Math.max(5,l);c++){const w=e-1-c,p=t+s*4+Math.round(2*Math.sin((c+o.frame+s)/5)),y=c<l/2?4:c<l-4?3:1;i(p-y,w,2*y+1,1,c<4?Kt:c<l*.52?te:s%2?P:Lt)}}for(let s=0;s<5;s++)i(t-13+6*s,e-r-(o.frame+s*13)%12,1,2,s%2?te:x)}f(a?"Cold ring of stones":"Question fire","fire",t-39,e-42,78,60)}function $r(o,t){const{person:e,line:h,r:a,hero:i,put:u,place:d}=o;ct(o,!0),lt(o,72,78,53,52,P),lt(o,248,78,53,49,he);for(const[r,s,l,c,w]of[[15,92,71,54,Jt],[234,92,71,54,Be],[111,57,98,24,he],[100,147,121,39,P]])H(o,r,s,l,c,w,x,1);const f=t.rain||t.after;Ka(o,160,113,t.fuel??4,f);const n=[[68,112,"Yusra",121,"right"],[136,80,"Arwa",125,"down"],[190,78,"Sahm",134,"down"],[247,121,"Burhan",115,"left"],[286,112,"Guest",133,"left"],[67,140,"Husam",131,"right"],[215,152,"Child",138,"up"]];for(let r=0;r<n.length;r++){const[s,l,c,w,p]=n[r];f&&r!==3&&(!t.after||r===4)||e(s,l,c,w,p)}for(let r=0;r<8-(t.fuel??4);r++){const s=44+r*2,l=168-Math.floor(r/2)*5;for(let c=0;c<4;c++)h(s-20,l+c,s+17,l-4+c,c===0?x:c===1?Z:L)}d("Questions yet to ask","wood",19,146,62,28),u("Book",255,135),u("Ink pot",274,135);for(const[r,s]of(t.items??["Letter","Scroll","Book"]).entries())u(s,142+r*19,154,r%2?P:he);if(i(t.x??160,182),t.rain){a(0,0,320,192,Q);for(let r=0;r<105;r++){const s=4+r*127%310,l=(r*137+o.frame*4)%182;h(s,l,s-3,l+6,r%4?Da:qa)}d("Rain in the circle","weather",0,0,320,192)}}function Dr(o,t,e,h){const{r:a,line:i}=o;for(let u=-15;u<=15;u++)a(t+u,e-13+Math.floor(Math.abs(u)*.86),1,14-Math.floor(Math.abs(u)*.86),h);i(t-16,e,t+16,e,L),i(t-4,e-10,t,e-14,x)}function bo(o,t,e,h,a,i,u){const{box:d,r:f,oval:n,line:r,place:s}=o;d(t-56,e-49,113,97,L),f(t-54,e-47,109,93,i?x:nt);for(let l=0;l<6;l++)for(let c=0;c<6;c++)f(t-45+l*18,e-39+c*15,2,1,Q);for(const l of[-1,1])f(t-54,e+43*l,109,1,Z),f(t+50*l,e-45,1,90,Z);if(r(t-3,e+6,t+4,e+6,B),r(t,e,t,e+9,B),a>=1&&Dr(o,t,e-18,P),a>=2){const l=t+(h?30:-30);for(let c=0;c<4;c++)r(l-6+c,e-15,l+4+c,e-3,he),r(l+4+c,e-3,l-4+c,e+9,he),r(l-4+c,e+9,l+c,e+17,Ue)}a>=3&&(n(t,e+27,8,5,L),n(t,e+26,7,4,Ue),f(t-3,e+25,6,2,Da)),u&&(r(t+42,e-45,t+47,e-33,B),n(t+41,e-44,4,3,P)),s("Road chart","paper",t-56,e-49,113,97)}function qr(o,t){const{person:e,hero:h,put:a,box:i,r:u,place:d}=o;ct(o,!0),i(12,36,296,122,L),u(15,39,290,116,B);for(let f=0;f<9;f++)u(15,39+f*13,290,1,Q);bo(o,79,98,!0,3,!1,!1),bo(o,241,98,t.east,t.n??3,!0,t.peg??!0),ce(o,160,60,30),e(72,182,"Siham",112,"right"),e(245,182,"Lamis",127,"left"),h(t.x??160,181),a("Ink pot",158,135),a("Thread",160,122,Be),t.compare&&(bo(o,160,98,t.east,3,!0,t.peg),u(191,85,3,30,Q),u(196,86,3,30,Q),d("Old valley against the lamp","overlay",183,81,20,38))}function Kr(o,t,e,h){const{box:a,r:i,oval:u,line:d,place:f}=o;u(t,e,23,5,Q),a(t-17,e-18,35,19,h);for(let n=-1;n<2;n++)i(t+10*n-2,e-18,4,19,B),i(t+10*n-1,e-17,1,17,te);d(t-14,e-19,t+14,e-19,x),f("Rolled tent","packing",t-17,e-19,35,20)}function Pr(o,t){const{r:e,oval:h,line:a,person:i,hero:u,box:d,put:f,place:n}=o;if(ct(o),!t.empty)lt(o,69,92,48,55,P),lt(o,251,92,48,55,Be);else for(const s of[69,251])Ka(o,s,80,0,!0);for(let s=0;s<16;s++){const l=162+(s%2?1:-1)*(4+s%3*2),c=98+s*4;h(l,c,4,2,Ht),e(l-2,c-1,3,1,Me)}const r=t.east?1:-1;for(let s=0;s<8;s++){const l=162+s*r*6,c=94;if(h(l,c,3,2,_e),h(l,c-1,2,1,nt),s<4)for(const w of[-1,1]){const p=162+r*(40-(s+1)*5);h(p,c+(s+1)*4*w,4,3,L),h(p,c-1+(s+1)*4*w,3,2,Ht)}}if(n("Arrow of stones","path",111,74,102,90),!t.empty){for(let s=0;s<(t.packed??3);s++)Kr(o,38+s*38,127,s%2?he:P);i(71,103,"Murad",115,"right"),i(250,108,"Hafsa",121,"left"),i(199,164,"Nuha",127,"left")}d(230,127,70,47,Ht),e(233,130,64,41,nt),h(245,144,8,8,x),h(248,142,6,6,nt),a(276,162,287,138,B);for(let s=0;s<3;s++)for(const l of[-1,1])a(280+s*3,154-s*6,280+s*3+l*6,150-s*6,Z);t.gift!==void 0&&f(["Thread","Water jug","Letter"][t.gift],258,163,he),n("Moon and wheat stone","keepsake",230,127,70,47),t.late&&i(82,168,"Qudama",139,"right"),u(t.x??151,178)}function zr(o,t){const{r:e,box:h,line:a,person:i,hero:u,put:d,place:f,oval:n}=o;ct(o,!0),lt(o,160,146,136,139,P,!0),H(o,32,71,256,107,he,Me,1),h(65,48,190,116,L),e(67,50,186,112,Z),e(69,52,182,108,Me);const r=t.parts??6;if(r>=1&&(h(130,119,19,26,B),e(132,121,15,22,Lt),e(134,123,11,8,Z),e(144,131,2,2,x)),r>=2){for(const[s,l,c,w]of[[99,99,121,3],[99,100,3,45],[217,100,3,45],[99,144,121,2]])e(s,l,c,w,L);h(176,127,22,18,P),e(179,131,16,12,_e),n(187,139,4,4,te)}if(r>=3&&(a(100,98,160,63,L),a(100,99,160,64,L),a(160,63,219,98,L),a(160,64,219,99,L),h(150,78,20,16,he),e(151,85,18,1,Kt),e(159,79,2,14,Kt)),r>=4){const s=t.stove?187:134,l=t.stove?124:97;e(s-12,l-7,24,8,Be),e(s-11,l-9,7,4,x),e(s-1,l-8,2,7,te)}if(r>=5)for(let s=0;s<5;s++){const l=102+s*5,c=104+s*7;e(l,c,5,3,B),e(l,c+2,2,6,L)}if(r>=6)for(let s=0;s<2;s++)e(155+7*s,129,3,11,L),e(154+7*s,126,5,3,Z);t.room&&(e(220,101,19,44,Q),h(222,117,13,10,Ue),e(236,100,2,45,Pe),e(219,99,19,2,Pe)),i(48,144,"Sufyan",121,"right"),i(273,114,"Hafsa",112,"left"),ce(o,44,52,34),ce(o,274,52,34),d("Scroll",274,154),u(t.x??160,181),f("Plan of the house in sand","drawing",65,48,190,116)}const Er=[Fr,Br,Cr,$r,qr,Pr,zr];function Gr(o,t,e={},h=0){const a=Pt(o,t,h,e);return Er[e.i??0](a,e),a.things}const Ur=[_h,lr,br,xr,Gr];function Jr(){try{const o=Ja();return o.enabled?{fit:o.fit}:{look:Qa().row}}catch{return{look:0}}}let Qr;function Vr(){return Qr??=new Promise(o=>{const t=new Image;t.onload=()=>o(t),t.onerror=()=>o(null),t.src=Va})}function _r({p:o,dispatch:t,swap:e,enabled:h,firstRow:a,delivery:i,clayNail:u,spring:d}){const[f]=T.useState(Jr),n=T.useRef(null),r=wa().reducedMotion,{id:s,story:l,at:c,stage:w,route:p,action:y,answers:g}=o,N=ko(l,p,c,w,e),b=y&&!y.ready,Y=h?Wa(s,c,N,y):[];return T.useEffect(()=>{let R=!0,U;const re=n.current?.getContext("2d");if(re)return Vr().then(je=>{if(!R)return;const O=ko(l,p,c,w,e);s==="STO-FRM-1"&&O.sacks===null&&i!==void 0&&(O.sacks=i==="2"),s==="STO-CMP-5"&&(O.peg=u),s==="MAS-FRM"&&(a&&(O.other=O.row,O.row=Lo(a)),O.grown=!!a||d&&c===l.turns.length);function Re(){if(!R)return;const wt=r?0:Math.floor(performance.now()/182);Ur[l.chapter](re,je,{...O,...f},wt),!r&&["STO-OAS-1","STO-OAS-3","STO-CMP-4"].includes(s)&&(U=setTimeout(Re,180))}Re()}),()=>{R=!1,clearTimeout(U)}},[l,p,c,w,e,f,r,s,a,i,u,d]),m.jsxs("div",{className:"mr-art ep-art",children:[m.jsx("canvas",{width:320,height:192,ref:n,"data-plots":s==="MAS-FRM"?N.closed?"closed":a?"two":d&&c===l.turns.length?"leaf":"sown":void 0,"aria-label":l.title+" · "+l.world}),Y.map(([R,U,re,je],O)=>m.jsx("button",{type:"button",tabIndex:-1,"data-spot":O,style:{left:R/3.2+"%",top:U/1.92+"%",width:re/3.2+"%",height:je/1.92+"%"},"aria-label":b?y.items[O][1]:g[O].text[1],onClick:()=>t(b?"item":"talk",O)},O))]})}function ze({row:o,help:t}){return m.jsxs(m.Fragment,{children:[m.jsx(Vt,{text:o[0],instant:!0}),t&&m.jsx("span",{className:"mr-meaning",children:o[1]})]})}function Zr({story:o,pair:t,help:e,change:h}){const a=wa(),{wordMs:i}=Ga(a),[u,d]=T.useState(!1),[f,n]=T.useState(-1),[r,s]=T.useState(!1),[l,c]=T.useState(!1),w=rh(t[0]),p=w.length-1,y=w.map(Y=>nh(o,Y)),g=y[f],N=/[،؟.!]$/u.test(w[f])?1180:680;T.useEffect(()=>{if(!r)return;const Y=setTimeout(()=>{f===p?s(!1):n(f+1)},N);return()=>clearTimeout(Y)},[f,p,r,N]);function b(Y){s(!1),n(Y),c(!0)}return m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"mr-row",children:[m.jsx(A,{"data-meaning":!0,onClick:h,"aria-pressed":e,children:e?"Fold meaning":"Show meaning"}),m.jsx(A,{"data-help":!0,"aria-expanded":u,onClick:()=>{d(!u),s(!1)},children:"Word help"}),!l&&!a.reducedMotion&&m.jsx(A,{onClick:()=>c(!0),children:"Show all"})]}),m.jsx("p",{lang:"ar",dir:"rtl",className:"mr-ar","data-line":!0,children:w.map((Y,R)=>{const U=R===f?m.jsx("mark",{children:Y}):Y;return m.jsxs("span",{className:l||a.reducedMotion?"":"reply-word",style:{animationDelay:i*R+"ms"},children:[R?" ":"",y[R]?m.jsx("button",{type:"button",className:"mr-term",onClick:()=>b(R===f?-1:R),children:U}):U]},R)})}),g&&m.jsxs("aside",{role:"status",className:"mr-strip",children:[m.jsx("bdi",{dir:"rtl",lang:"ar",children:g.ar})," ",g.say," · ",g.en]}),m.jsx(Za,{ar:t[0],en:t[1],onHelp:()=>s(!1)}),e&&m.jsx("p",{className:"mr-help",children:t[1]}),u&&m.jsxs("div",{className:"mr-inset",children:[m.jsxs("div",{className:"mr-row",children:[m.jsx(A,{"data-pace":!0,"aria-pressed":r,onClick:()=>{(f<0||f===p)&&n(0),c(!0),s(!r)},children:r?"Pause":"Pace words"}),m.jsx(A,{disabled:f<1,onClick:()=>b(f-1),children:"Previous"}),m.jsx(A,{onClick:()=>b(f===p?0:f+1),children:"Next"})]}),m.jsx("small",{children:"Tap an underlined word for help. In these captions the speakers are addressing a girl."}),o.words.map(([Y,R,U])=>m.jsxs("span",{children:[m.jsx("bdi",{lang:"ar",dir:"rtl",children:Y})," ",R," · ",U]},Y))]})]})}function Xr({pair:o,dispatch:t}){const[e,h]=T.useState(!1),[a,i]=T.useState(""),[u,d]=T.useState([]),[f,n]=T.useState(!1),[r,s]=T.useState(""),l=o[0],c=ah(l),w=e?a:u.map(y=>c[y]).join(" ");function p(y){y.preventDefault();const g=ba(w,l);g===-1?t("line",w):s(g===c.length?"Lift the extra word at the end.":"Check word "+(g+1)+". You can leave off the vowel marks.")}return m.jsxs("form",{className:"mr-stack",onSubmit:p,children:[m.jsx("p",{children:o[1]}),!f&&m.jsx("div",{className:"mr-strip","data-model":!0,children:m.jsx(Vt,{text:l,instant:!0})}),m.jsxs("div",{className:"mr-row",children:[m.jsx(A,{onClick:()=>n(!f),children:f?"Show line":"Cover line"}),m.jsx(A,{"data-type":!0,onClick:()=>{h(!e),s("")},children:e?"Choose words":"Type it"})]}),e?m.jsxs("label",{children:["Write the line from the slip. Short vowels are optional.",m.jsx("textarea",{dir:"rtl",lang:"ar",value:a,maxLength:480,rows:3,autoComplete:"off",spellCheck:!1,onChange:y=>{i(y.target.value),s("")}})]}):m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"mr-inset",children:[m.jsxs("small",{children:["Choose words in order · ",u.length," / ",c.length]}),w&&m.jsx(Vt,{text:w,instant:!0})]}),m.jsx("div",{dir:"rtl",className:"mr-row",children:hh(l).map(({word:y,i:g},N)=>m.jsx(A,{first:!N,"data-tile":g,disabled:u.includes(g),onClick:()=>{s(""),d([...u,g])},children:m.jsx("bdi",{lang:"ar",children:y})},g))})]}),r&&m.jsx("p",{role:"status",children:r}),m.jsxs("div",{className:"mr-row",children:[!e&&m.jsx(A,{disabled:!u.length,onClick:()=>{d(u.slice(0,-1)),s("")},children:"Lift last"}),m.jsx(A,{primary:!0,type:"submit","data-send":!0,children:"Keep the note"})]}),m.jsx("small",{children:"Your typed words stay here until you leave. Only the finished step travels with you."})]})}function en({p:o,dispatch:t,help:e}){const{action:h,stage:a}=o,[i,u]=T.useState(!!h.hidden);return m.jsxs("div",{className:"mr-inset","data-work":a,"data-marks":h.marks||void 0,children:[m.jsx("strong",{children:h.title}),h.note&&m.jsx("small",{children:h.note}),h.prompt&&!i&&m.jsx(ze,{row:h.prompt,help:e}),h.cover&&m.jsx(A,{"data-hide":!0,onClick:()=>u(!i),children:i?h.ask||"See quote":h.dismiss||"Cover quote"}),m.jsx("div",{className:h.mask?"ep-count":"mr-row",children:h.items.map(([d,f],n)=>{const r=h.mask?!!(a&1<<n):void 0;return m.jsxs(A,{first:n===0,"data-item":n,"aria-pressed":r,onClick:()=>t("item",n),children:[d&&m.jsx(Vt,{text:d,instant:!0}),(!d||e)&&m.jsx("span",{children:f}),h.mask&&m.jsx("small",{children:r?h.markOn||"Lift":h.markOff||"Place"})]},n)})})]})}function tn({p:o,dispatch:t,help:e,change:h,review:a,swap:i,exchange:u,problem:d}){const{id:f,turn:n,story:r,answers:s,at:l,route:c,action:w}=o,p=n.kind==="line",y=n.kind==="talk",g=w&&!w.ready,N=f==="STO-OAS-1"&&(l===1||l===2)||f==="MAS-OAS"&&l===4,b=Wa(f,l,ko(r,c,l,o.stage,i),w),Y={"STO-MKT-1":"Mazhar is on the left. Rida stands below you. Munawar is to your right.","STO-MKT-2":"Bashir keeps the red stall. The green one belongs to Harun.","STO-MKT-3":"Left to right · Salma, Idris, Huda.","STO-MKT-4":"Tap any of the four purses on the desk.","STO-MKT-5":l===5?"Give the traveller the seat, take it yourself or stay with Razan.":"Tap Wait below until you reach the last line.","MAS-MKT":"Tap a plate or choose below."}[f],R=b.length?Y??(f==="STO-LIB-3"&&l===3?"Tap Dima on the ladder or Basil on the right.":f==="STO-LIB-3"&&l===6?"Tap Basil or the slip on the middle table.":f==="STO-LIB-6"?l===9?"Top or bottom of the ruled wall behind Latif.":"Left to right · Seen, heard, source unknown.":f==="STO-OAS-1"&&l===7?"Tap the door mat, Hassan or Layla.":N?"Tap a tray in the room, or choose a reply below.":f==="STO-OAS-3"&&l===4?"Try any of the three openings. Wind has moved the cloths.":f==="STO-OAS-3"&&l===5&&!g?"Look just below the pale crescent in the middle arch.":f==="STO-OAS-6"?"Tap a road in the picture or point below.":g?"Use the picture or the buttons below.":"Try the picture or answer below."):"",U=f+"-"+l,re=s[c[l]],je=_a(s.flatMap((O,Re)=>O.hidden?[]:[Re]),U);return m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"ep-status",children:[m.jsx("strong",{children:n.speaker}),m.jsxs("small",{children:[y?"Reply":p?"Your slip":"Read"," · ",l+1,"/",r.turns.length]})]}),p&&!a?m.jsx(Xr,{pair:n.text,dispatch:t}):m.jsxs(m.Fragment,{children:[m.jsx(Zr,{story:r,pair:g&&w.instead&&!a?w.instead:n.text,help:e,change:h},g&&w.instead?"intro":"message"),a?m.jsx(m.Fragment,{children:re&&m.jsxs("div",{className:"mr-inset",children:[m.jsx(ze,{row:re.text,help:e}),m.jsx("p",{children:re.effect})]})}):m.jsxs(m.Fragment,{children:[R&&m.jsx("small",{children:R}),d&&m.jsx("div",{className:"mr-strip ep-retry",role:"status","data-miss":!0,children:Array.isArray(d)?m.jsxs(m.Fragment,{children:[m.jsx(ze,{row:d,help:e}),m.jsx("small",{children:w?.miss})]}):d}),g?m.jsx(en,{p:o,dispatch:t,help:e},o.stage):y?m.jsxs(m.Fragment,{children:[w&&m.jsx("small",{children:w.note||"Ready for your answer"}),N&&m.jsx(A,{"data-flip":!0,"aria-pressed":i,onClick:u,children:"Swap the trays"}),m.jsx("div",{className:"ep-answers",children:je.map((O,Re)=>m.jsx(A,{"data-choice":O,first:!Re,onClick:()=>t("talk",O),children:m.jsx(ze,{row:s[O].text,help:e})},O))})]}):m.jsx(A,{first:!0,primary:!0,"data-paper":!0,onClick:()=>t("paper"),children:"Fold the paper"})]})]})]})}const on={"STO-LIB-1":["LIB-3","You added a line to the letter before it left.","You sent Mazin’s words exactly as he wrote them.","You left Mazin to send a blank sheet."],"STO-MKT-1":["MKT-1","You entrusted the jar to Mazhar.","Rida has the jar in your thread.","You asked Munawar to repeat the instructions.","The leaven stayed with Sanaa."],"STO-MKT-3":["MKT-6","You tucked the clay nail into soft wool.","You took an iron nail from Idris.","The clay nail waited on Salma’s shelf."],"STO-MKT-4":["MKT-3","You slipped the change under Kamal’s bill.","You asked for a count in front of the crowd.","Adnan sent Kamal a note."],"STO-MKT-5":["MKT-4","You gave Kamal the seat.","You kept the seat and sent back a blanket.","Neither of you took the place."],"STO-MKT-6":["MKT-2","You asked which measure Naim meant.","You wrote four sacks of salt.","Fadila signed the order."],"STO-FRM-2":["FRM-1","You watched for the water’s first touch.","You watched the shadow on the step.","You left the two gates shut."],"STO-FRM-3":["FRM-3","You wrote what each fruit was for.","You drew a sun and a pot.","Dalia put the same word on all the jars."],"STO-FRM-5":["FRM-4","You measured the oven with string.","You used Imran’s hand.","Nuh included the chimney."],"STO-FRM-6":["FRM-5","At supper you asked Munawar to show you.","You let Munawar’s word stand.","Someone else ruled it out."],"MAS-FRM":["FRM-2","You stretched a string between the pegs.","You followed the old wall.","Akram planted on his own."],"STO-CMP-1":["CMP-2","You let Rania decide when to speak.","You asked Sahm about the blue cup.","He found the cup outside her tent."],"STO-CMP-3":["CMP-5","You gave Haniya a count of hard days.","You showed Haniya the first hard day and the last.","The strip at the edge of the tent is still plain."],"STO-CMP-4":["CMP-1","You kept a line for the next fire.","You told Yusra the last line in the dark.","Yusra confused the basket and the loaf."],"STO-CMP-5":["CMP-3","You marked the direction you were facing.","You sketched the bend from memory.","Lamis walked out for you."],"STO-CMP-6":["CMP-4","You left a spare cord under the stone.","You left your good spoon.","Murad decided what to leave."]};function an(o,t){const e=on[o.active];if(!e)return"";const h=t?.records?.[e[0]];if(!h)return"";const a=h.left?e.at(-1):h.step&&Number.isInteger(h.pick)?e[h.pick+1]:"";return a?"Your thread · "+a:""}const hn=[["STO-MKT-1",9,"STO-LIB-1",10,"From Mazin’s mother",[["أَنْتَظِرُكَ عِنْدَ الْبِئْرِ يَوْمَ تَعُودُ. وَضَعْتُ لَكَ كُرْسِيًّا فِي الظِّلِّ.","I’ll wait by the well on the day you return. I’ve set a chair in the shade for you."],["تَقُولُ إِنَّكَ بِخَيْرٍ. أَحْبَبْتُ أَنْ أَرَى ذَلِكَ بِنَفْسِي. أَيْنَ أَضَعُ حَقِيبَتِي؟","You say you’re well. I thought I’d see for myself. Where can I put my bag?"],["يَا مَازِنُ، وَصَلَنِي شُكْرُكَ. أَمَّا الثَّوْبُ فَقَدْ نَسِيتَهُ عِنْدِي مَرَّةً أُخْرَى.","Your thanks reached me, Mazin. You’ve left that garment at my house again."]]],["STO-MKT-2",9,"STO-MKT-1",6,"A note on Sanaa’s plates",[["أُرْسِلُ مَعَ صَاحِبِ الْجَرَّةِ رَغِيفًا يَأْكُلُهُ بَيْنَ الْقَرْيَتَيْنِ.","I’ll send the man carrying the jar a loaf for the road between the villages."],["مِنْ خَمِيرَتِكِ خَبَزْنَا لِأَرْبَعِينَ ضَيْفًا. تَرَكْتُ لِلُبَابَةَ مِنْهَا قَدْرَ كُوبٍ.","We baked for forty from your leaven. I saved a cupful for Lubaba."]]],["STO-MKT-3",8,"STO-MKT-2",9,"Nabil’s next repair",[["نُرِيدُ أَنْ نَجْمَعَ نِصْفَيِ اللَّوْحِ. بَشِيرٌ وَهَارُونُ.","We want to put the two halves of the sign back together. Bashir and Harun."],["تَحْتَاجُ سَنَاءُ إِلَى مَقْعَدٍ لِضَيْفٍ لَمْ يَكُنْ فِي الْحِسَابِ.","Sanaa needs a seat for a guest she hadn’t counted."]]],["STO-MKT-4",9,"STO-MKT-4",5,"The last line in Adnan’s book",[["أَخَذَ الرَّجُلُ حَقَّهُ وَفِي كُمِّهِ أَرْبَعَةُ دَرَاهِمَ.","The man received what he was owed. Four dirhams in his sleeve."],["أَخَذَهَا الْوَلَدُ بِإِذْنِ صَاحِبِهَا. وَأَمَّا الْعَنْزُ فَلَمْ أَرَهَا.","The boy took them with the owner’s permission. I never saw the goat myself."],["أَرْسَلْنَا مَا بَقِيَ لَهُ فِي طَلَبِهِ الثَّانِي مَعَ وَرَقَةٍ فِي الْجَرَّةِ.","We sent the change in his second order, with a note in the jar."],["عَدَدْنَاهَا مَرَّتَيْنِ عِنْدَ بَابِ الْمَقْهَى وَوَصَلَتْ إِلَى صَاحِبِهَا.","Counted twice at the coffee house door and delivered to the owner."]]],["STO-MKT-5",6,"STO-MKT-4",5,"A whisper across two cushions",[["لَا يَعْرِفُ أَحَدٌ غَيْرُنَا أَيْنَ وَضَعْتُ الدَّرَاهِمَ.","Nobody but us knows where I put the change."],["سَمِعْتُ أَنَّ الْوَلَدَ اشْتَرَى عَنْزًا. وَهَلْ تَعْرِفِينَ أَنَا كَمْ عَنْزًا اشْتَرَيْتُ فِي حَيَاتِي؟","I hear the boy bought a goat. Do you know how many goats I’ve bought in my life?"],["لِي جَرَّةٌ ذَاهِبَةٌ إِلَى الْمِينَاءِ. أَحْسَبُ أَنَّ فِيهَا شَيْئًا.","I have a jar bound for the harbour. I suspect there’s something inside."],["هَلْ يَعُدُّ عَدْنَانُ الْمَالَ مَرَّتَيْنِ لِكُلِّ مَنْ يَعْرِفُهُ؟","Does Adnan count money twice for everybody he knows?"]]],["STO-MKT-6",5,"STO-MKT-1",6,"Suhayl’s cargo list",[["رَحَلَ صَاحِبُ الْجَرَّةِ. مَا بَقِيَ عِنْدَنَا مِنَ الْجَرَّةِ إِلَّا خَيْطٌ.","The carrier has left. A piece of string is all that remains here of the jar."],["كُوبٌ بَيْنَ أَكْيَاسِ الْمِلْحِ. كَتَبَتْ سَنَاءُ عَلَى وَرَقَةٍ صَغِيرَةٍ خُبْزٌ؟","One cup among the salt sacks. On a little card Sanaa’s written “Bread?”"]]],["MAS-MKT",15,"STO-MKT-6",4,"A message for Tahir",[["كَفَانَا سُؤَالٌ وَاحِدٌ أَمَامَ الْمَجْلِسِ لِنَعْرِفَ أَنَّنَا نَحْتَاجُ إِلَى ثَلَاثِ عَرَبَاتٍ أُخْرَى.","One question to the council told us we needed three more carts."],["لَوْ لَمْ تَهْمِسْ فِي أُذُنِي لَمَا عَرَفْتُ أَنَّ سُهَيْلًا يَقْصِدُ الْأَكْيَاسَ.","Without her whisper in my ear I’d never have known Suhayl meant sacks."],["تَرَكْنَا الرَّقْمَ وَحْدَهُ. لَمْ يَبْقَ لَنَا إِلَّا أَنْ نَسْأَلَ نَعِيمًا عِنْدَ وُصُولِ الْعَرَبَةِ.","We left the numeral on its own. We can only ask Naim when the cart arrives."]]],["STO-FRM-1",0,"STO-MKT-6",4,"Rim · at the gate",[["سَأَلْتِ فِي الْمَجْلِسِ. عِنْدَمَا تَصِلُ الْعَرَبَةُ الْأُولَى اِنْتَظِرِي الثَّلَاثَ الْبَاقِيَاتِ.","You asked in council. When the first cart arrives wait for the other three."],["سَمِعْتُ مَا قُلْتِهِ فِي أُذُنِي. جَمَعْنَا مِنَ السُّوقِ أَرْبَعَ عَرَبَاتٍ.","I heard what you whispered. We found four carts at the market."],["تَرَكْنَا الْعَدَدَ وَحْدَهُ. عَلَى عَرَبَةِ سُهَيْلٍ أَرْبَعَةُ أَكْيَاسٍ مِنَ الْمِلْحِ.","We left the number on its own. On Suhayl’s cart there are four sacks of salt."]]],["STO-FRM-2",1,"STO-FRM-1",4,"Naim · between the pages",[["شَكَرْتُهَا لِأَنَّهَا ذَكَرَتْ لِي مَا جَرَى فِي الْمَجْلِسِ.","I thanked her for telling me what happened in council."],["مَا زِلْتُ أَقْرَأُ وَجْهَيِ الْوَرَقَةِ. وَجْهٌ عَلَيْهِ اسْمُهَا وَوَجْهٌ بِلَا اسْمٍ.","I’m still reading both sides of the sheet. Her name on one side, no name on the other."],["وَضَعْتُ مِعْزَقَتَهَا عِنْدَ الْبَابِ. لَنْ أَنْسَى يَوْمَ الْعَمَلِ هَذَا.","I left her hoe at the gate. I won’t forget this day’s work."]]],["STO-FRM-3",3,"STO-FRM-2",10,"Husam · inside a fruit basket",[["جَاءَنِي الْمَاءُ مِنْ جِهَتَيْنِ. تَفَضَّلِي، هَذِهِ أَوَّلُ ثَمَرَةٍ مِنْ آخِرِ شَجَرَةٍ.","The water came from two sides. Here, the first fruit from the last tree."],["بَقِيَ عِنْدِي صَفٌّ بِلَا مَاءٍ. هَذِهِ ثَمَرَةٌ مِنْ أَوَّلِ الْبُسْتَانِ.","I still have a dry row. This piece of fruit comes from the beginning of the orchard."]]],["STO-FRM-4",5,"STO-FRM-3",6,"Asma · on a folded label",[["كَلِمَتَانِ عَلَى الْغِطَاءِ. رُمَّانٌ حَامِضٌ. لَمْ يَسْأَلْنِي أَحَدٌ عَنْهُ.","Two words on the lid. Sour pomegranate. Nobody had to ask me."],["أَعْجَبَتْهُمُ الْجُمْلَةُ الطَّوِيلَةُ، فَوَضَعُوا الْغِطَاءَ عَلَى رَفِّ الْمَطْبَخِ.","They liked the long sentence, so they put the lid up on the kitchen shelf."],["أَعَادَ الْمُسَافِرُ الْغِطَاءَ إِلَيْنَا وَعَلَيْهِ كَلِمَةٌ وَاحِدَةٌ. حَامِضٌ.","The traveller sent the lid back with just one word on it. Sour."]]],["STO-FRM-5",4,"STO-FRM-4",9,"Yahya · back of a tally",[["ثَلَاثٌ وَثَلَاثٌ وَثَلَاثٌ. أَسْتَطِيعُ أَنْ أَعُدَّهَا فِي الظَّلَامِ بِيَدِي.","Three, three, three. I can count them by touch in the dark."],["تَرَكْتُ الْعَلَامَاتِ كُلَّهَا فِي صَفٍّ وَاحِدٍ، وَوَضَعْتُ أُصْبُعِي عَلَى التَّاسِعَةِ.","I left all the marks in one row and rested a finger on the ninth."]]],["STO-FRM-6",6,"STO-FRM-5",6,"Samah · waiting for flour",[["جَاءَتِ الصِّينِيَّةُ عَلَى قَدْرِ الْفَتْحَةِ. أَنْتَظِرُ الْقَمْحَ الْآنَ.","The tray was just the size of the opening. Now I’m waiting for wheat."],["أَرْسِلُوا مَعَ الدَّقِيقِ رَجُلَيْنِ لِيَحْمِلَا الرَّغِيفَ الطَّوِيلَ إِلَى السَّاحَةِ.","Send two men along with the flour to carry the long loaf to the green."]]],["MAS-FRM",2,"STO-FRM-6",7,"Fathi · one last instruction",[["أَحْسَنْتِ حِينَ ذَكَرْتِ الْأَسْمَاءَ. وَالْيَوْمَ يَكْفِيكِ اسْمٌ وَاحِدٌ، نُوحٌ.","It helped when you named everyone. Today you need just one name, Nuh."],["تَذَكَّرِي الْبَصَلَةَ. إِذَا أَرَدْتِ شَيْئًا مِنْ نُوحٍ فَقُولِي لَهُ مَا هُوَ.","Remember the onion. If you want something of Nuh, tell him what it is."]]],["STO-CMP-1",8,"MAS-FRM",9,"A note inside a bag of grain",[["اِنْتَظَرْنَا أَنْ تَمُرَّ الْعَنْزَةُ. وَفِي الْيَوْمِ التَّالِي وَجَدْتُهَا مُنْتَظِرَةً عِنْدَ طَرَفِ الصَّفِّ.","We waited for the goat to pass. Next day I found her waiting at the end of the row."],["يَسْأَلُنِي الطَّحَّانُ لِمَاذَا تَأْتِي النَّبَاتَاتُ نَحْوَهُ ثُمَّ تَعُودُ.","The miller asks why the plants come towards him and turn back."],["مِنَ النَّافِذَةِ أَرَى أَنَّ الصَّفَّ يَقْتَرِبُ مِنِّي فِي الْوَسَطِ. كَأَنَّهُ يَنْظُرُ إِلَيَّ.","From the window I see the middle of the row coming towards me as if it were looking at me."]]],["STO-CMP-2",8,"STO-FRM-4",1,"Yahya · how to count",[["لَمْ تَقُولِي إِلَّا مَا رَأَيْتِهِ عِنْدَ الْحَوْضِ. كَتَبْتُ مِثْلَ ذَلِكَ فِي دَفْتَرِي.","You only said what you saw at the trough. I wrote it that way too."],["حِينَ قُلْتِ إِنَّهَا مَرِيضَةٌ صَدَّقْتُكِ. وَالْيَوْمَ أَعُدُّ عِجْلًا صَغِيرًا مَعَهَا.","When you said she was ill I believed you. Now I count a calf beside her."]]],["STO-CMP-3",9,"STO-CMP-1",4,"On a twist of blue wool",[["شَكَرْتُكِ عَلَى السُّكُوتِ فِي اللَّيْلَةِ الْأُولَى. لَا أَدْرِي إِنْ كُنْتِ سَمِعْتِنِي.","I thanked you for staying quiet the first night. I don’t know if you heard me."],["تَرَكْتُ قِطْعَةَ قُمَاشٍ بِجَانِبِ الدَّلَّةِ إِنْ فَاضَ الْفِنْجَانُ مَرَّةً أُخْرَى.","I’ve left a cloth by the coffee pot in case the cup overflows again."],["رَأَيْتُ اسْمِي فِي ضَوْءِ الْمِصْبَاحِ قَبْلَ أَنْ يَرَاهُ سَهْمٌ.","I saw my name in the lamplight before Sahm did."]]],["STO-CMP-4",8,"STO-CMP-3",4,"Haniya · beside the rug",[["رَأَيْتُ الْخَطَّ الْأَحْمَرَ بَيْنَ الْخُطُوطِ. هَلْ تَحْكِينَ عَنْ ذَلِكَ الْيَوْمِ؟","I saw the red stripe among the others. Will you talk about that day?"],["لَيْسَ عَلَيْكِ أَنْ تَذْكُرِي الْيَوْمَ الَّذِي تَرَكْنَاهُ.","You needn’t mention the day we left out."],["اِطْمَئِنِّي، لَمْ يَسْأَلْنِي أَحَدٌ عَنِ الْعُقْدَةِ.","Don’t worry. Nobody has asked about the knot."]]],["STO-CMP-5",9,"STO-LIB-5",8,"From the roof · a card Lamis kept",[["كَتَبْتِ مَا رَأَيْتِهِ فَقَطْ. سَأَضَعُ عَلَى الْخَرِيطَةِ كُلَّ تَلٍّ تَصِفِينَهُ.","You wrote only what you saw. I’ll put in every hill you describe."],["وَقَّعْتِ عَنِ اللَّيْلِ كُلِّهِ. سَأَمْشِي إِلَى كُلِّ تَلٍّ قَبْلَ أَنْ أُوَقِّعَ.","You signed for the whole night. I’ll walk out to every hill before I sign."],["ذَكَرْتِ السَّاعَةَ الَّتِي فَاتَتْنَا. أَثِقُ بِكَلَامِكِ عَنِ الطَّرِيقِ.","You mentioned the hour we missed. I trust your account of the path."]]],["STO-CMP-6",10,"STO-CMP-4",12,"Husam · last fire",[["عَرَفْنَا النِّهَايَةَ عِنْدَ الْبِئْرِ. بَقِيَ عَلَيْنَا أَنْ نَجِدَ الرَّجُلَ الَّذِي غَادَرَ قَبْلَنَا.","We got the ending at the well. We still have to find the man who left before us."],["وَضَعْنَا لَكِ حَطَبًا تَحْتَ الْبِسَاطِ. لَمْ تَحْتَجِ الْحِكَايَةُ إِلَّا إِلَى عُودٍ وَاحِدٍ.","We left firewood under the rug for you. The story needed just one stick."]]],["MAS-CMP",15,"STO-CMP-6",8,"Aziza’s stone",[["رَأَيْتُ طَرَفَ خَيْطٍ يَخْرُجُ مِنْ تَحْتِ الْحَجَرِ. سَيَجِدُونَهُ بِسُهُولَةٍ.","I saw a thread coming out from under the stone. They’ll find it easily."],["لَا تَخَافِي عَلَى الْجَرَّةِ. دَفَنْتُهَا فِي الرَّمْلِ وَتَرَكْتُ عُنُقَهَا ظَاهِرًا.","Don’t worry about the jar. I buried it in the sand and left the neck showing."],["حَفِظْتُ طَرِيقَ الْبِئْرِ مِنْ وَرَقَتِكِ وَأَنَا أَعْرِفُهُ مِنْ قَبْلُ.","I learned the way to the well from your note and I knew it already."]]]];function rn(o,t){const e=hn.find(([f,n])=>o.active===f&&n===t);if(!e)return null;const[,,h,a,i,u]=e,d=o.records[h]?.route?.[a];return d===void 0||!u[d]?null:{from:i,pair:u[d]}}function nn(o,t){const e=t.facts??{},h=o.active,a=d=>o.records[d]?.route||"",i=a("STO-OAS-1"),u=e.loafShared?"You shared the first loaf with Hassan.":e.loafLayla?"You followed Layla with your loaf.":e.loafHome?"You took the first loaf home.":"";switch(h){case"STO-OAS-1":return[u,e.cup?"Water came first at Fatima’s counter.":""].filter(Boolean);case"STO-OAS-2":return[e.foundRing?"Jaddah’s ring was on the table all along.":"",i[7]==="1"?"In the story Hassan ate in the shade. Someone has already left him dates today.":""].filter(Boolean);case"STO-OAS-3":return[i[4]==="0"?"In your story someone brought a cup to a woman with both hands full. Look at Khadija.":"",e.springFlowing?"You’ve already opened the channel. This is how Sami learnt the way.":""].filter(Boolean);case"STO-OAS-4":return[e.foundBag?"You found Hassan’s lost bag. Today it’s his prices.":""].filter(Boolean);case"STO-OAS-5":return[i[7]==="2"?"You followed Layla up to see the stones in the first story. Listen for your part.":""].filter(Boolean);case"STO-OAS-6":return[a("STO-OAS-3")[10]==="0"?"You gave Sami one word across the water. Hafsa needs a direction too.":""].filter(Boolean);case"MAS-OAS":return[u,i[1]==="1"?"At Fatima’s counter in your story, you took water first. Watch the stranger.":""].filter(Boolean);case"STO-LIB-1":return[a("MAS-OAS")[0]?"Nabil tucked a note for Huda into your empty basket.":""].filter(Boolean);case"STO-LIB-2":return[e.camelFiled?"You already know what became of the book at home. Look for the other half of its slip.":""].filter(Boolean);case"STO-LIB-3":return[e.camelFiled?"Huda has already changed the entry on your road. This story leaves the first meeting with Nadim open for another telling.":"",e.camelPartners?"Nadim promised to read what you bring him.":""].filter(Boolean);case"STO-LIB-4":return[a("STO-LIB-3")[8]==="0"?"Nadim has turned his stand a little closer to Basil.":""].filter(Boolean);case"STO-LIB-5":return[a("STO-LIB-4")[0]?"Hamid sent a basket up to the hungry watch. You found a place here carrying supper.":""].filter(Boolean);case"STO-LIB-6":return[a("STO-LIB-5")[0]?"There is a fresh watch record on the desk. Latif has his finger on one hour.":""].filter(Boolean);case"MAS-LIB":return[a("STO-LIB-4")[0]?"A pupil’s missing dots sent you up to the roof. Here the same three shapes belong to a much older letter.":""].filter(Boolean);case"STO-MKT-1":return[["Adil’s holding a reply to Mazin. His mother has drawn the well where he promised to meet her.","A woman sets a huge bag down on Adil’s foot. She tells him that if Mazin doesn’t want her there, he can tell her to her face.","“He remembered the garment!” Adil had to hear his mother read the three little words at least five times."][a("STO-LIB-1")[10]],a("MAS-LIB")[15]?"Ilyas’s note for Qasim is still here under the knot in your thread.":""].filter(Boolean);case"STO-MKT-2":return[a("STO-MKT-1")[6]==="1"?"Sanaa made bread with the leaven you left her. A jar of the rest is packed with the salt.":"",a("STO-LIB-6")[8]?"A stranger reports an entire sea in the Oasis. A goat rescued the baker. You know who told you, at least.":""].filter(Boolean);case"STO-MKT-3":return[a("STO-MKT-2")[4]==="2"?"Bashir shouts across to Harun. A bent sign needs mending and the makers will hear about it.":""].filter(Boolean);case"STO-MKT-4":return[a("STO-MKT-3")[10]==="0"?"Salma tucked your little clay nail in cloth with the same marks as the four lids.":""].filter(Boolean);case"STO-MKT-5":return[a("STO-MKT-4")[5]==="1"?"The man who raised his voice above everyone in the square just came in through a little door.":"",a("STO-MKT-1")[5]?"You know one thing that can lift a hat without hands.":""].filter(Boolean);case"STO-MKT-6":return[a("STO-MKT-1")[6]==="1"?"A little jar with a question mark waits to travel with the salt sacks.":""].filter(Boolean);case"MAS-MKT":return[a("MAS-OAS")[0]?"At Nabil’s table you had to find out what the stranger meant. Now you are the hungry one.":""].filter(Boolean);case"STO-FRM-1":{const d=a("STO-MKT-6")[4];return[d?d==="2"?"Your council left the number alone. There were four sacks on Suhayl’s cart.":"You helped the council. Suhayl went looking for four salt carts.":"How did the council read the salt order? Choose either telling.",a("STO-MKT-1")[6]==="1"?"Sanaa’s little cup rode here on the edge of a salt sack.":""].filter(Boolean)}case"STO-FRM-2":return[a("STO-FRM-1")[4]==="2"?"You took the hoe with your name on it to help with the morning shift.":""].filter(Boolean);case"STO-FRM-3":return[a("STO-FRM-2")[10]==="0"?"You saw where the water used to go. A strip of green runs to the end of Husam’s orchard.":a("STO-FRM-2")[10]==="1"?"You kept two shares. The last row of Husam’s orchard is turning brown.":""].filter(Boolean);case"STO-FRM-4":return[a("STO-FRM-3")[6]==="2"?"The ink is still wet on the wrong label. Yahya tells you what he saw, slowly.":"",a("STO-OAS-3").length?"Yahya counted fish the first time you met him.":""].filter(Boolean);case"STO-FRM-5":return[a("STO-FRM-1")[7]?"Samah remembers three carrots in a basket, all from the same bed.":"",a("STO-MKT-1")[6]==="1"?"Samah shows you the cup Sanaa sent. The same little question on the lid.":""].filter(Boolean);case"STO-FRM-6":return[a("STO-FRM-5")[6]==="1"?"They’ve cut the long loaf in two to carry it here.":"",a("STO-FRM-2")[7]?"Hanan and Shafi still count to three before they move together.":""].filter(Boolean);case"MAS-FRM":return[a("STO-FRM-6")[11]==="1"?"Nuh brushes the crumbs of your last meal together from his pocket.":"",a("STO-FRM-6")[1]==="1"?"Nuh remembers how to repeat instructions before he sets out.":""].filter(Boolean);case"STO-CMP-1":return[a("STO-MKT-1")[5]==="1"&&a("STO-MKT-1")[6]==="0"?"There’s a jar in the guest tent. Rida had help carrying it in.":"",a("MAS-FRM")[9]==="2"?"On the road here the miller showed you a row that bends towards the shutters.":""].filter(Boolean);case"STO-CMP-2":return[a("STO-OAS-3")[0]?"You needed a word for where the water was at the Spring. Same word today, no water in sight.":"",a("STO-FRM-4")[9]==="0"?"Yahya’s nine notches in groups of three come back to you.":""].filter(Boolean);case"STO-CMP-3":return[a("STO-CMP-1")[11]?"A blue thread from Rania’s scarf is still wound round your finger.":"",a("STO-CMP-2")[5]==="1"?"Haniya has a scrap to mend a tear in someone’s coat.":""].filter(Boolean);case"STO-CMP-4":return[a("STO-LIB-6")[0]?"The little boy before you is telling a story you heard at the archive gate.":"",a("STO-CMP-3")[4]==="2"?"You can leave that knot in the wall unexplained. Your story can be about something else.":"","You can tell the story of your first errand. Other visits give you other things to talk about."].filter(Boolean);case"STO-CMP-5":return[a("STO-LIB-5")[8]==="1"?"You signed for the whole night on the Library roof. Lamis walks to each hill to check it.":a("STO-LIB-5")[8]?"On the roof you left room for a missing hour. Lamis will trust you with the directions.":"",a("STO-MKT-3")[10]==="0"||a("STO-MKT-3")[3]==="1"?"Siham uses the little clay nail you brought from the makers’ court to pin the corner.":""].filter(Boolean);case"STO-CMP-6":return[a("STO-OAS-6")[0]?"Hafsa remembers asking you the way in the Oasis.":"",a("STO-CMP-5")[6]==="1"?"You drew the valley in the east. A note tucked into the map will travel on ahead of you.":""].filter(Boolean);case"MAS-CMP":return[a("STO-CMP-6")[8]?"Before packing up the last tent. Sufyan has a square of sand waiting for you.":"",e.bread?"It started with a little errand for bread. See if Sufyan can draw what you left behind.":""].filter(Boolean);default:return[]}}function I(o,t){const e={...fo[o],turns:[],words:[]};let h;for(const a of t.trim().split(/\n/u)){const i=a.trim();if(!i)continue;const u=i[0],d=i.slice(1).split("|").map(s=>s.trim());if(!d.every(Boolean))throw Error(o+" empty field "+a);const[f,n,r]=d;if(u==="~")e.words.push(d);else if(u==="^"){const s=e.turns.at(-1),[l,c]=f.split(":");if(!/^\d+:\d$/u.test(f)||!(Number(l)<e.turns.length-1)||!e.turns[Number(l)]?.answers[Number(c)]?.ok||!s||!d[3])throw Error(o+" missing branch "+a);h={kind:s.kind,speaker:n,text:[r,d[3]],answers:[],from:Number(l),which:c},(s.variations??=[]).push(h)}else if(u==="@"||u==="#")h={kind:u==="@"?"talk":"paper",speaker:f,text:[n,r],answers:[]},e.turns.push(h);else if(u==="+"||u==="!"){if(!h||h.kind!=="talk")throw Error(o+" orphan reply");h.answers.push({ok:u==="+",text:[f,n],effect:r})}else if(u==="=")h={kind:"line",speaker:f,text:[n,r],answers:[]},e.turns.push(h);else if(u===">")e.coda=[f,n];else throw Error(o+" unknown stage "+a)}return e}function Pa(o,t,e){const h=o.turns[t];return h?.variations?.find(a=>e[a.from]===a.which)??h}const sn=I("STO-OAS-1",`
~سَلَّةٌ|salla|basket
~رَغِيفٌ|raghīf|a loaf
~خُبْزٌ|khubz|bread
~مَاءٌ|māʾ|water
~مَنْ|man|who

@Mum|صَبَاحُ الْخَيْرِ يَا بِنْتِي. هَلْ تَرَيْنَ هَذِهِ السَّلَّةَ؟ ضَعِي فِيهَا يَدَكِ. هَلْ وَجَدْتِ شَيْئًا؟ لَا؟ خُذِيهَا إِلَى فَاطِمَةَ فِي الْفُرْنِ. قُولِي لَهَا إِنَّنَا نَنْتَظِرُ الْخُبْزَ. أَيَّ شَيْءٍ سَتَطْلُبِينَ؟|Good morning, my girl. See this basket? Feel inside. Find anything? No? Take it to Fatima at the bakery. Tell her we’re waiting for bread. What will you ask for?
+خُبْزًا، مِنْ فَضْلِكِ.|Bread, please.|Mum ties the thread with a single loop.
+أُرِيهَا السَّلَّةَ.|I’ll show her the basket.|Mum turns the empty basket so it hangs open.

@Fatima|صَبَاحُ النُّورِ. رَأَيْتُكِ مِنَ النَّافِذَةِ. لَقَدْ عَرَفْتُ سَلَّةَ أُمِّكِ مِنْ لَوْنِ الْخَيْطِ. تَعَالَيْ. أَمَامَكِ شَيْئَانِ. هَذَا خُبْزٌ سَاخِنٌ وَهَذَا مَاءٌ بَارِدٌ. مَاذَا تُرِيدِينَ أَوَّلًا؟|Morning. I saw you from the window. I knew your mother’s basket by the colour of the thread. Come here. Two things in front of you. Here’s hot bread and here’s cold water. Which do you want first?
+أُرِيدُ خُبْزًا.|I want bread.|The loaf rests on your palm for a moment. Fatima takes it back to wrap it.
+أُرِيدُ مَاءً.|I want water.|She fills a cup to the brim. Your basket is still empty.

@Fatima|اِنْتَظِرِي. وَضَعْتُ الْكَأْسَ مَكَانَ الرَّغِيفِ وَالرَّغِيفَ مَكَانَ الْكَأْسِ. لَوْ كُنْتِ أَنْتِ الْخَبَّازَةَ وَجِئْتُكِ أَنَا وَقُلْتُ أُرِيدُ خُبْزًا، أَيَّ شَيْءٍ تَضَعِينَ فِي سَلَّتِي؟|Wait. I’ve switched the cup and the loaf. If you were the baker and I came to you and said I wanted bread, which would you put in my basket?
+هَذَا الرَّغِيفَ.|This loaf.|She turns it over. There’s the print of an ear of wheat.
!هَذِهِ الْكَأْسَ.|This cup.|Fatima pretends to bite the rim. She points to the other plate.

#Orders on the oven wall|إِلَى زَهْرَةَ. إِذَا جَاءَ أَهْلُ الْبَيْتِ الْقَرِيبِ مِنَ الْبِئْرِ فَاسْأَلِيهِمْ عَنِ الْمَاءِ. وَإِذَا جَاءَتْ صَاحِبَةُ السَّلَّةِ ذَاتِ الْخَيْطِ الْأَحْمَرِ فَاسْأَلِيهَا هِيَ عَنِ الْخُبْزِ. لَا تُجِيبِي عَنْهَا.|For Zahra. Ask the household by the well about the water when they come. When the girl with the red thread on the basket comes, ask her about the bread. Don’t answer for her.

@Fatima|فِي الْبَيْتِ مَنْ لَهُ يَدَانِ مَشْغُولَتَانِ بِالنَّارِ وَالْعَجِينِ. أَشْرَبُ كَأْسًا مِنَ الْمَاءِ كُلَّمَا وَقَفْتُ مِثْلَهَا عِنْدَ الْفُرْنِ. أَمَعَكِ مَكَانٌ لِكَأْسٍ صَغِيرَةٍ، أَمْ تَشْرَبِينَ هُنَا؟|Someone at home has both hands busy with fire and dough. Whenever I stand at the oven like her I drink a glass of water. Have you room for a little cup or will you drink here?
+أَحْمِلُهَا إِلَى أُمِّي.|I’ll carry it to Mum.|She closes the cup with a thin wooden lid.
+أَشْرَبُ هُنَا.|I’ll drink here.|You return the empty cup. The rim stays cool.

@Zahra|عَجَبًا لِهَذِهِ الْقَرْيَةِ! شَمَمْتُ رَائِحَةَ الْخُبْزِ وَأَنَا فِي زُقَاقِكُمْ قَبْلَ أَنْ تَفْتَحَ فَاطِمَةُ بَابَهَا. هَلْ قَالَتْ لَكِ أُمُّكِ إِنَّ الْبَيْتَ فَارِغٌ أَمْ إِنَّ السَّلَّةَ فَارِغَةٌ؟|What a village! I smelled bread in your lane before Fatima even opened. Did your mother say the house was empty or the basket?
+السَّلَّةُ فَارِغَةٌ.|The basket is empty.|Zahra laughs. She wipes a line of flour off the order on the wall.
!الْبَيْتُ فَارِغٌ.|The house is empty.|Feel what was on your arm when you left.

@Hassan|يَا لَطِيبَ هَذِهِ الرَّائِحَةِ! مَشَيْتُ طُولَ اللَّيْلِ وَلَمْ أَكُلْ شَيْئًا. وَنَسِيتُ كِيسِي مَرَّةً أُخْرَى. قُولِي لِي أَيْنَ أَجِدُ الْخُبْزَ وَأَنَا أَنْتَظِرُ صَاحِبَ الْكِيسِ الْآخَرِ هُنَا.|What a smell! I’ve walked all night without food and forgotten my bag again. Tell me where to get bread. I’m waiting here for the owner of the other bag.
+عِنْدَ فَاطِمَةَ فِي الْفُرْنِ.|At Fatima’s bakery.|He looks towards the red stripes over her door.
!عِنْدَ الْبِئْرِ.|At the well.|He has water for the whole road. What’s in your basket?

@Layla|أَسْرِعِي! مِنْ هُنَا نَرَى الْحِجَارَةَ الْقَائِمَةَ إِذَا صَعِدْنَا الدَّرَجَ. مَعِي حِكَايَةٌ عَنْهَا تُسَاوِي رَغِيفًا وَنِصْفًا. هَلْ تَأْتِينَ مَعِي أَمْ تَبْقَيْنَ مَعَ حَسَنٍ أَمْ تَرْجِعِينَ إِلَى أُمِّكِ؟|Quick! Up these steps you can see the standing stones. I’ve a story about them worth a loaf and a half. Are you coming with me, staying with Hassan or going back to Mum?
+أَرْجِعُ إِلَى أُمِّي.|I’m going back to Mum.|Ten steps. The loaf is still hot.
+أَقْسِمُ الرَّغِيفَ مَعَ حَسَنٍ.|I’ll split the loaf with Hassan.|He breaks off the smaller half and takes it to the wall to eat.
+أَذْهَبُ مَعَكِ يَا لَيْلَى.|I’m going with you, Layla.|From the top step the stones look like two people listening. She starts her story.

#A smudge by the door|مَنْ عَادَ إِلَى الْبَيْتِ فَلْيَرْفَعِ الْمِزْلَاجَ قَلِيلًا. الصَّغِيرُ نَائِمٌ فِي الدَّارِ الْمُجَاوِرَةِ وَأُمُّهُ عِنْدَنَا. وَمَنْ كَانَتْ يَدَاهُ مَشْغُولَتَيْنِ فَلْيُنَادِ مِنْ عِنْدِ النَّافِذَةِ. سَأَفْتَحُ لَهُ.|If you’re coming home, lift the latch a little. The little one next door is asleep. His mother’s here. If your hands are full, call at the window and I’ll open up.

@Mum|دَعِي السَّلَّةَ هُنَا وَاجْلِسِي بِقُرْبِي. إِنِّي أَرَى دَقِيقًا عَلَى كُمِّكِ وَأَثَرَ الْخَيْطِ عَلَى يَدِكِ. عَرَفْتُ الْآنَ أَيْنَ كُنْتِ. وَلَكِنْ مَنْ لَقِيتِ فِي الطَّرِيقِ عِنْدَ الْبَابِ؟|Leave the basket here. Sit by me. Flour on your sleeve and the mark of a thread on your hand. I know where you’ve been. But who did you meet at the gate?
+لَقِيتُ حَسَنًا وَلَيْلَى.|I met Hassan and Layla.|Mum spreads the checked cloth a little wider.
!لَقِيتُ زَهْرَةَ فِي الْفُرْنِ.|I met Zahra at the bakery.|Mum wants news from the gate, on your way home.

@Mum|رَأَيْتُكِ عِنْدَ الْبَابِ مِنْ فَوْقِ السَّطْحِ فَلَمْ أَسْمَعْ مِنْ حَدِيثِكُمْ إِلَّا كَلِمَةً وَاحِدَةً. عَجِيبٌ أَمْرُ هَذَا الْبَابِ. كُلُّ مَنْ يَقِفُ هُنَاكَ يَقُولُ رَغِيفًا. مَا الَّذِي كَانَ يَنْقُصُ حَسَنًا؟|I saw you by the gate from the roof but heard only one word. Strange gate. Everyone who stops there says “loaf”. What did Hassan need?
+كَانَ جَائِعًا.|He was hungry.|She tears a little strip from something under the cloth.
!كَانَ نَائِمًا.|He was asleep.|No, he walked all night. Think about breakfast.

@Mum|أَخْبِرِينِي بِشَيْءٍ وَاحِدٍ قَبْلَ أَنْ أَرْفَعَ الْغِطَاءَ. لَوْ كَانَ تَحْتَهُ رَغِيفٌ آخَرُ هَلْ تَرْجِعِينَ إِلَى فَاطِمَةَ غَدًا؟ مَاذَا سَتَقُولِينَ لَهَا وَيَدَاكِ فَارِغَتَانِ هَذِهِ الْمَرَّةَ؟|Before I lift this cover, tell me one thing. If there were another loaf under it, would you still go back tomorrow? What would you say to Fatima with empty hands this time?
+صَبَاحُ الْخَيْرِ يَا فَاطِمَةُ.|Good morning, Fatima.|She hangs up the basket and leaves the knot.
+هَلْ تَحْتَاجِينَ إِلَى مُسَاعَدَةٍ؟|Do you need help?|A clean apron appears on the peg next to the basket.

=A first note for the door|لَقِيتُ حَسَنًا وَلَيْلَى عِنْدَ بَابِ الْقَرْيَةِ.|I met Hassan and Layla at the village gate.
>تَحْتَ الْغِطَاءِ رَغِيفٌ. وَعَلَى الْبَابِ خَيْطٌ لَمْ تَحُلَّهُ أُمِّي.|There’s a loaf under the cover. The thread Mum left tied is on the door.
`),ln=I("STO-OAS-2",`
~تَمْرٌ|tamr|dates
~هُنَا|hunā|here
~ثَمَانٍ|thamānin|eight
~حَصَاةٌ|ḥaṣāh|one small stone
~عَدَدْتُ|ʿadadtu|I counted

@Omar|إِذَا بَلَغَ ظِلُّ النَّخْلَةِ طَرَفَ هَذَا الْحَصِيرِ أُغْلِقَ الْبَابُ. عِنْدِي قَلَمٌ وَعِنْدَ سُلَيْمٍ حَصًى وَعِنْدَكِ عَيْنَانِ لَمْ تَرَيَا التَّمْرَ مُنْذُ الصَّبَاحِ. مِنْ أَيِّ طَرَفٍ تَبْدَئِينَ الْعَدَّ؟|When the palm’s shadow reaches the edge of the mat the door closes. I have a pen. Salim has pebbles. Your eyes haven’t been staring at dates since morning. Which end will you start at?
+أَبْدَأُ مِنَ الْيَمِينِ.|I’ll start on the right.|Omar turns the foot of his page to the right mat.
+أَبْدَأُ مِنَ الْيَسَارِ.|I’ll start on the left.|He draws an empty row next to the left mat.

@Salim|لَا حَاجَةَ بِكِ إِلَى ذَلِكَ. عَدَدْتُهَا مَرَّتَيْنِ. فِي الْمَرَّةِ الْأُولَى كَانَتْ سَبْعًا وَفِي الثَّانِيَةِ كَانَتْ عَشْرًا. كُنْتُ فِي الْأُولَى أَمْشِي وَفِي الثَّانِيَةِ أَجْلِسُ. أَيُّ الْعَدَدَيْنِ أَكْبَرُ؟|No need. I counted twice. Seven the first time, ten the second. First I was walking. Then I was sitting. Which number’s bigger?
+عَشْرَةٌ.|Ten.|He lays ten pebbles in your palm.
!سَبْعَةٌ.|Seven.|Salim hands you seven stones, then adds three more.

#On the bench|مِنْ حُسْنَى إِلَى عُمَرَ. اُكْتُبْ عَدَدَ السِّلَالِ الَّتِي سَأَجِدُهَا عِنْدَ بَابِ الْمَخْزَنِ. لَا تَكْتُبْ عَدَدَ السِّلَالِ الَّتِي نَزَلَتْ مِنَ النَّخْلِ. بَيْنَ الشَّجَرِ وَالْبَابِ طَرِيقٌ طَوِيلٌ.|From Husna to Omar. Write the number of baskets I will find by the storehouse door. Leave out the number that came down from the palms. It’s a long way from the trees to the door.

@Omar|أَعْطِينِي مَا بَقِيَ مِنَ الْحَصَى بَعْدَ أَنْ تَضَعِي عِنْدَ كُلِّ سَلَّةٍ حَصَاةً وَاحِدَةً. لَا تُحَرِّكِي السِّلَالَ. أُرِيدُ أَنْ يَرَى سُلَيْمٌ بِعَيْنَيْهِ كَمْ حَصَاةً بَقِيَتْ فِي كَفِّكِ.|Give me the pebbles left when you’ve put one by every basket. Leave the baskets where they are. I want Salim to see for himself how many stones are left in your hand.
+بَقِيَتْ حَصَاتَانِ.|Two are left.|Omar pushes the two spare stones to Salim’s side.
!بَقِيَتْ حَصَاةٌ وَاحِدَةٌ.|One is left.|Ten in the hand to start. Take away the ones on both mats.

@Jaddah|أَقُولُ لَكُمْ إِنَّنَا مَلَأْنَا تِسْعَ سِلَالٍ. أَنَا الَّتِي رَبَطْتُ فِي كُلِّ وَاحِدَةٍ خَيْطًا مِنْ لِيفٍ. وَلَا تَسْأَلُونِي عَنِ الطَّرِيقِ إِلَى الْبَابِ. أَيَّ شَيْءٍ كُنْتُ أَعُدُّ؟|I tell you we filled nine baskets. I’m the one who tied a palm string to each one. And don’t ask me about the road to the door. What was I counting?
+السِّلَالَ تَحْتَ النَّخْلِ.|The baskets under the palms.|She tucks a coil of string back inside her sleeve.
!الْحَصَى فِي كَفِّي.|The pebbles in my hand.|Can you tie a palm string to every pebble?

@Salim|كُنْتُ أَذْهَبُ صَبَاحًا إِلَى الطَّرِيقِ لِأَرَى الْقَافِلَةَ. وَفِي ظِلِّ النَّخْلَةِ الْبَعِيدَةِ تَمْرٌ وَمَاءٌ. يَأْكُلُ الْمُسَافِرُ وَيَشْرَبُ ثُمَّ يَضَعُ السَّلَّةَ الْفَارِغَةَ فِي الظِّلِّ. أَيْنَ رَأَيْتُهَا؟|I used to go out to watch the caravan in the morning. Under the far palm there are dates and water. A traveller eats, drinks and puts the empty basket back in the shade. Where did I see it?
+فِي الظِّلِّ عِنْدَ الطَّرِيقِ.|In the shade by the road.|Salim covers the last two stones with his hand.
!فِي الْمَخْزَنِ.|In the storehouse.|He was outside watching the caravan.

@Omar|هَا ذَا قَلَمِي عِنْدَ السَّطْرِ الْأَخِيرِ. قَالَ سُلَيْمٌ عَشْرًا وَقَالَتْ جَدَّتِي تِسْعًا وَمَعِي مِنَ الْحَصَى اثْنَتَانِ. سَأَكْتُبُ مَا تَقُولِينَ وَأُرْسِلُ الْوَرَقَةَ مَعَهُ. مَاذَا أَكْتُبُ؟|The tip of my pen is at the last line. Salim said ten, Grandmother said nine. I have two stones. I’ll write what you say and send him with the sheet. What should I write?
+ثَمَانِي سِلَالٍ.|Eight baskets.|Omar writes eight and looks at Jaddah for a long time.
+تِسْعُ سِلَالٍ.|Nine baskets.|Omar writes nine. Husna counts again and makes Salim turn out his pockets. His chin shakes.
+هُنَا ثَمَانِي سِلَالٍ.|Here there are eight baskets.|Omar writes the place before the number. Jaddah sets off towards the road.

#Husna’s receipt|وَصَلَ سُلَيْمٌ قَبْلَ أَنْ نُغْلِقَ الْبَابَ. نَقَلْنَا أَرْبَعَ سِلَالٍ إِلَى الدَّاخِلِ ثُمَّ رَجَعْنَا فَحَمَلْنَا أَرْبَعًا أُخْرَى. وَلَمْ يَبْقَ عَلَى الْحَصِيرَيْنِ إِلَّا الْحَصَى. أُرِيدُ أَنْ أَتَأَكَّدَ مِنَ الْعَدَدِ قَبْلَ الْمَسَاءِ.|Salim came before we closed. We took four baskets inside, came back and carried another four. Only the pebbles were left on the two mats. I want to make sure of the number before evening.

@Husna|يَقُولُ هَذَا الْوَلَدُ إِنَّ عِنْدَهُ عَشْرَ حَصَيَاتٍ. سَأَلْتُهُ عَنِ السِّلَالِ فَأَخَذَ يُفَتِّشُ فِي جَيْبِهِ. يَا بِنْتِي، أَنَا لَمْ أَطْلُبْ مِنْهُ حَصًى. مَنْ كَانَ يَعُدُّ مَعَهُ عِنْدَ الْبَابِ؟|This boy says he has ten stones. I asked about baskets and he searched in his pocket. Child, I didn’t ask him for stones. Who was counting with him at the door?
+أَنَا عَدَدْتُ مَعَهُ.|I counted with him.|Husna lays the sheet out in front of you. Salim can sit down.
!هُوَ وَحْدَهُ.|He was alone.|He handed you ten pebbles. Who put them on the mats?

@Husna|أَنَا أَعُدُّ مَا دَخَلَ مِنْ هَذَا الْبَابِ، وَأَنْتِ تَعُدِّينَ مَا كَانَ عِنْدَهُ. نَجْمَعُ الْأَرْبَعَ وَالْأَرْبَعَ ثُمَّ نَضَعُ الْعَدَدَ تَحْتَ مَا كَتَبَ عُمَرُ. مَاذَا تَقُولِينَ لِي؟|I count what came through this door, you count what was by it. Let’s add four and four and put the number under Omar’s line. What do you tell me?
+عِنْدَ الْبَابِ ثَمَانٍ.|Eight by the door.|Husna writes eight. Salim’s pockets can stay full of stones.
!عِنْدَ الْبَابِ عَشْرٌ.|Ten by the door.|Two stones never left your hand. Those don’t have baskets.

@Salim|وَجَدْتُ سَلَّةً فَارِغَةً تَحْتَ النَّخْلَةِ الْبَعِيدَةِ. عَلَى يَدِهَا خَيْطٌ مِنْ لِيفٍ. قَالَتْ لِي جَدَّتِي أَنْ أُعِيدَهَا إِلَى الْبَيْتِ وَلَا أَذْكُرَ اسْمَهَا. مَاذَا نَفْعَلُ بِالْخَيْطِ؟|I found an empty basket under the far palm with string round its handle. Grandmother told me to take it home and keep her name out of it. What shall we do with the thread?
+نَتْرُكُهُ لِغَدٍ.|Leave it for tomorrow.|He ties the basket to the post with it.
+نَرْبِطُ بِهِ كِيسَ الْحَصَى.|Tie the pebble bag with it.|Salim hangs a little bag beside Omar’s pen.

@Omar|جَاءَ مُسَافِرٌ فِي الْمَسَاءِ يُرِيدُ أَنْ يَشْكُرَ مَنْ تَرَكَ لَهُ التَّمْرَ عِنْدَ الطَّرِيقِ. أَرَانِي سُلَيْمٌ الْخَيْطَ ثُمَّ أَشَارَ إِلَى النَّخْلَةِ. لِمَنْ نَتْرُكُ تَمْرَ الْغَدِ؟|A traveller came at dusk to thank whoever put dates out by the road. Salim showed me the string and pointed at the palm. Who shall we leave tomorrow’s dates for?
+لِمَنْ يَمُرُّ بِهَذَا الطَّرِيقِ.|For whoever comes this way.|The line where a name might go stays blank.
!لِصَاحِبِ الْمَخْزَنِ وَحْدَهُ.|For the storekeeper alone.|Who will come off the road hungry?

=Leave the place on the tally|هُنَا عِنْدَ الْبَابِ ثَمَانِي سِلَالٍ مِنَ التَّمْرِ.|Here by the door are eight baskets of dates.
>خَطَّ عُمَرُ سَطْرًا جَدِيدًا لِغَدٍ. جَعَلَ فِي أَوَّلِهِ مَكَانًا لِكَلِمَةٍ صَغِيرَةٍ.|Omar ruled a fresh line for tomorrow. At the start he left room for one little word.
`),dn=I("STO-OAS-3",`
~خَلْفَ|khalfa|behind
~فَوْقَ|fawqa|above
~تَحْتَ|taḥta|under
~شَلَّالٌ|shallāl|waterfall
~سُنْبُلَةٌ|sunbula|ear of grain

@Khadija|الْمَاءُ لَا يَصِلُ إِلَى النَّبْتَةِ. لَقَدْ حَمَلْتُ إِلَيْهَا جَرَّتَيْنِ مُنْذُ الصَّبَاحِ وَهَا هِيَ ذِي تَطْلُبُ الثَّالِثَةَ. اُمْسِكِي بِطَرَفِ ثَوْبِكِ لِئَلَّا يَبْتَلَّ. أَتَبْقَيْنَ مَعِي قَلِيلًا؟|The water doesn’t reach the plant. I’ve carried two jars to it since morning. Here it is asking for a third. Hold up your hem so it stays dry. Will you stay with me a moment?
+أُسَاعِدُكِ.|I’ll help you.|She ties a thin blue strip to your thread and frees both her hands.
+لَا، شُكْرًا.|No, thank you.|She shoulders her jars and walks away. On another morning a wet sandal comes floating out.

@Sami|ذَهَبَتِ الرِّيحُ بِقِطَعِ الْقُمَاشِ فَأَعَدْتُ كُلَّ وَاحِدَةٍ إِلَى مَكَانِهَا. أَعْنِي أَنِّي أَعَدْتُهَا كُلَّهَا. وَوَضَعْتُ الزَّرْقَاءَ حَيْثُ وَجَدْتُ نَعْلِي. هَلْ عَرَفْتِ أَيْنَ النَّعْلُ الْأُخْرَى؟|The wind blew the cloths down. I put each one back in its place. I mean I put them all back. I put the blue one where I found my sandal. Do you know where the other is?
+أَسْأَلُ خَدِيجَةَ عَنِ الْمَكَانِ.|I’ll ask Khadija about the place.|Sami runs ahead on one bare foot.
+أَبْحَثُ عَنِ النَّعْلِ أَوَّلًا.|I’ll look for the sandal first.|The wet print on the bank stops above the pool.

@Khadija|اِبْحَثِي عَنِ الْمَاءِ. أَتَسْأَلِينَ أَيْنَ؟ اِبْحَثِي خَلْفَ الشَّلَّالِ. لَا أَدْرِي هَلْ وَصَلَ صَوْتِي إِلَيْكِ أَمْ لَمْ يَصِلْ. بَيْنِي وَبَيْنَكِ هَذَا الْمَاءُ كُلُّهُ. مَاذَا سَمِعْتِ؟|Look for the water. Where? Look behind the waterfall. I can’t tell if you caught what I said. All this water between us. What did you catch?
+خَلْفَ الشَّلَّالِ.|Behind the waterfall.|She puts down a jar. Who told you?
+أَعِيدِي، مِنْ فَضْلِكِ.|Repeat, please.|She takes you by the sleeve to a quiet spot and traces the same words on stone.

#A wet finger on hot stone|فَوْقَ الْكَأْسِ تَمْرَةٌ فِي يَدِي. آخُذُ الْكَأْسَ فَأَضَعُهَا عَلَى التَّمْرَةِ. الْآنَ صَارَتِ التَّمْرَةُ تَحْتَ الْكَأْسِ. أَضَعُهَا بَيْنِي وَبَيْنَ الْكَأْسِ. أَيْنَ هِيَ مِنْ مَكَانِكِ؟ خَلْفَ الْكَأْسِ.|Above the cup there’s a date in my hand. I put the cup over it. Now the date is under the cup. I put it between me and the cup. Where is it from where you stand? Behind the cup.

@Sami|أَنَا أَرَى مِنْ هُنَا ثَلَاثَ فَتَحَاتٍ. وَوَاحِدَةٌ مِنْهَا بِقُرْبِ نَعْلِي وَوَاحِدَةٌ فِيهَا ضِفْدَعٌ. إِنْ أَرَدْتِ أَنْ تَجِدِي الْمَاءَ فَاذْهَبِي إِلَى الْمَكَانِ الَّذِي قَالَتْهُ خَدِيجَةُ. أَيْنَ هُوَ؟|I see three openings. One near my sandal and one with a frog. For water, go to the place Khadija named. Where is it?
+خَلْفَ الشَّلَّالِ.|Behind the waterfall.|The roar closes over your head like a heavy door.
!فَوْقَ الْبِرْكَةِ.|Above the pool.|Sami is delighted. You’ve found his other sandal.
!تَحْتَ الْحِجَارَةِ.|Under the stones.|A little croak. The cloth above it is in the wrong place.

@Khadija|كُنْتُ أَضَعُ ثَلَاثَةَ أَحْجَارٍ بَيْنَ الْبِرْكَةِ وَالْقَنَاةِ كَيْ لَا يَضِيعَ الْمَاءُ فِي اللَّيْلِ. تَحَرَّكَ الْحَجَرُ الثَّالِثُ. اِرْفَعِي حَجَرَيْنِ فَقَطْ وَانْظُرِي إِلَى الْجِدَارِ. مَا تَحْتَ الْهِلَالِ؟|I used to put three stones between pool and channel to keep the water in at night. The third stone has shifted. Lift just two stones and look at the wall. What’s under the crescent?
+سُنْبُلَةُ قَمْحٍ.|An ear of wheat.|The very mark on the underside of Fatima’s loaf.
!خَيْطٌ أَزْرَقُ.|A blue thread.|Find the pale crescent in the dark arch. Follow the little stem below it.

@Sami|لَوْ رَفَعْنَا الْحَجَرَ الْأَخِيرَ لَمَا رَأَيْنَا الْعَلَامَةَ. سَأَذْكُرُ مَكَانَهَا فَأُرِيهَا لِلَيْلَى حِينَ تَجِيءُ. هَلْ نَضَعُ إِلَى جَانِبِهَا نُقْطَةً بِالطِّينِ أَمْ نَتْرُكُ الْجِدَارَ كَمَا هُوَ؟|Lift the last stone and we won’t see the mark. I’ll remember where it is and show Layla when she comes. Shall we leave a dot of clay beside it or leave the wall as it is?
+نَتْرُكُهُ كَمَا هُوَ.|Leave it as it is.|Sami draws the shape in the palm of his hand.
+نَضَعُ نُقْطَةً بِالطِّينِ.|Leave a dot of clay.|He presses his muddy thumb beside the wheat. Water washes the edge away.

#The back of a jar tag|إِذَا وَقَفَ الْمَاءُ مَرَّةً أُخْرَى فَلَا تَتْبَعُوا لَوْنَ الْقُمَاشِ. الرِّيحُ تَعْرِفُ الْأَلْوَانَ كُلَّهَا وَلَا تَعْرِفُ الطَّرِيقَ إِلَى النَّبْتَةِ. اِنْظُرُوا إِلَى الْمَكَانِ وَاسْأَلُوا مَنْ فَتَحَ الْقَنَاةَ عَنْهُ.|If the water stops again don’t follow the colour of the cloth. The wind knows all the colours and has no idea how to reach the plant. Look at the place and ask whoever opened the channel about it.

@Khadija|هَا هُوَ الْمَاءُ يَدُورُ حَوْلَ سَاقِ النَّبْتَةِ. أَضَعُ جَرَّتَيَّ هُنَا وَأَجْلِسُ سَاعَةً فِي الظِّلِّ. بَقِيَ لِي سُؤَالٌ قَبْلَ أَنْ تَذْهَبِي. أَيْنَ وَجَدْتِ الْمَاءَ؟|The water is circling the stem. I can put my two jars down here and sit in the shade awhile. One thing before you go. Where did you find the water?
+وَجَدْتُهُ خَلْفَ الشَّلَّالِ.|I found it behind the waterfall.|She nods and leaves the blue strip where it is.
!وَجَدْتُهُ عِنْدَ النَّبْتَةِ.|I found it at the plant.|That’s where it went. Where did the noise close over your head?

@Khadija|حَسَنًا. وَإِذَا لَمْ أَكُنْ هُنَا؟ تَأْتِي فِي الْمَسَاءِ بِنْتٌ صَغِيرَةٌ تَسْقِي زُهُورَهَا وَتَرْجِعُ. مَنْ يُعَلِّمُهَا إِذَا وَقَفَ الْمَاءُ وَكُنْتُ أَنَا عِنْدَ أُخْتِي فِي الْقَرْيَةِ؟|Good. And if I’m away? A little girl comes in the evening to water her flowers. Who’ll show her if the water stops and I’m visiting my sister in the village?
+أُعَلِّمُهَا بِالْكَأْسِ وَالتَّمْرَةِ.|I’ll show her with the cup and date.|Khadija puts a date on the rim.
+أُعَلِّمُ سَامِيًا لِيُعَلِّمَهَا.|I’ll teach Sami so he can teach her.|Sami’s face stays turned towards you even as he puts his sandal on.

@Sami|يَا صَاحِبَةَ السَّلَّةِ! رَجَعْتُ إِلَى الْبِرْكَةِ وَحْدِي فَوَجَدْتُ الْمَاءَ وَاقِفًا. نَظَرْتُ فَوْقَ وَنَظَرْتُ تَحْتَ. لَا أَرَى يَدَكِ مِنْ هَذَا الْبَرِّ. قُولِي لِي كَلِمَةً وَاحِدَةً.|Basket girl! I came back to the pool alone. The water’s stopped. I’ve looked above. I’ve looked below. I can’t see your hand from this bank. Give me one word.
+خَلْفَ!|Behind!|One wet sandal disappears. Then a voice from the cave and a stream of water.
!فَوْقَ!|Above!|He waves both sandals. He already tried there.
!تَحْتَ!|Under!|He’s found the frog again. Try the word that’s left.

@Sami|دَعَتْنِي خَدِيجَةُ مِنْ عِنْدِ الْجَرَّتَيْنِ وَسَأَلَتْنِي مَنْ فَتَحَ الْمَاءَ هَذِهِ الْمَرَّةَ. هَلْ أَقُولُ لَهَا إِنِّي وَجَدْتُهُ وَحْدِي أَمْ أَذْكُرُ الْكَلِمَةَ الَّتِي سَمِعْتُهَا مِنَ الْبَرِّ الْآخَرِ؟|Khadija called over from the jars and asked who let the water through this time. Do I tell her I found it alone or mention the word I heard from the far bank?
+اُذْكُرِ الْكَلِمَةَ.|Mention the word.|Sami calls it out before you finish.
+قُلْ إِنَّنَا فَتَحْنَا الْقَنَاةَ مَعًا.|Say we opened the channel together.|He draws two small marks on one wet stone.

=Leave Sami a line|وَجَدْنَا الْمَاءَ خَلْفَ الشَّلَّالِ عِنْدَ الْهِلَالِ.|We found the water behind the waterfall by the crescent.
>سَمِعْتُ صَوْتَ سَامِي يَسْأَلُ صَاحِبَةَ الزُّهُورِ عَنِ التَّمْرَةِ. وَعَلَى حَافَّةِ الْبِرْكَةِ جَرَّتَانِ فَارِغَتَانِ.|I heard Sami asking the little gardener about the date. Two jars stood empty at the edge of the pool.
`),un=I("STO-OAS-4",`
~بِكَمْ|bikam|how much
~قُمَاشٌ|qumāsh|cloth
~صَابُونٌ|ṣābūn|soap
~عَسَلٌ|ʿasal|honey
~ثَمَنٌ|thaman|price

@Hassan|لَا تَضَعِي ذِرَاعَكِ عَلَى الطَّاوِلَةِ. سَالَ الْعَسَلُ مِنْ هَذِهِ الْجَرَّةِ عَلَى بِطَاقَتِي وَلَصِقَتِ الْأَعْدَادُ بِكُمِّي. أَعْرِفُ ثَمَنَ عَسَلِي. أَحْتَاجُ إِلَى ثَمَنِ شَيْئَيْنِ آخَرَيْنِ. أَتَعْرِفِينَ مَاذَا تَبِيعُ مَرْيَمُ؟|Keep your arm off the table. Honey dripped from this jar onto my card. The numbers stuck to my sleeve. I know the price of my honey. I need two other prices. What does Maryam sell?
+تَبِيعُ الْقُمَاشَ.|She sells cloth.|He hands you a strip cut from the cloth over his stall.
!تَبِيعُ الْعَسَلَ.|She sells honey.|That jar and that sleeve belong to Hassan.

@Hassan|وَهَذِهِ قِطْعَةٌ مِنْ صَابُونِ رَشِيدَةَ. سَأَحْتَاجُ إِلَيْهَا لِغَسْلِ الْكُمِّ. يَأْتِينِي النَّاسُ بِأَرْبَعَةِ دَرَاهِمَ فَأُعْطِيهِمْ جَرَّةَ عَسَلٍ. هَلْ تَحْفَظِينَ لِي الْعَدَدَ قَبْلَ أَنْ أَغْسِلَهُ؟|Here’s some of Rashida’s soap. I’ll need it to wash my sleeve. People bring me four dirhams and I give them a jar of honey. Can you remember that number before I wash it off?
+أَرْبَعَةُ دَرَاهِمَ.|Four dirhams.|The figure washes out in the basin.
!ثَمَانِيَةُ دَرَاهِمَ.|Eight dirhams.|That would buy two jars.

#Under a sticky fold|فِي أَوَّلِ النَّهَارِ يَمُرُّ الْمُنَادِي فَيَسْأَلُ كُلَّ بَائِعٍ عَنْ ثَمَنِ سِلْعَتِهِ. يَكْتُبُهُ فِي السَّطْرِ الَّذِي تَحْتَ اسْمِهَا. وَمَنْ سَمِعَ ثَمَنًا مِنْ غَيْرِ صَاحِبِ السِّلْعَةِ فَلْيَسْأَلْ صَاحِبَهَا أَوَّلًا.|At daybreak the caller asks every seller the price of their goods. He writes it on the line below the name. Whoever hears a price second hand should ask the seller first.

@Maryam|مَعَكِ طَرَفُ قُمَاشِي. أَتُرِيدِينَ لِبَاسًا جَدِيدًا أَمْ مِظَلَّةً فَوْقَ بَابِكُمْ؟ هَذَا لَوْنٌ لَا يَتَغَيَّرُ فِي الشَّمْسِ. لِمَ تَنْظُرِينَ إِلَى الدَّرَاهِمِ عَلَى الطَّاوِلَةِ وَلَا تَنْظُرِينَ إِلَى اللَّوْنِ؟|You have a scrap of my cloth. A new dress or perhaps a canopy for the door? This colour won’t fade in the sun. Why are you looking at the coins on the table instead of the colour?
+بِكَمِ الْقُمَاشُ؟|How much is the cloth?|Maryam lays coins on the table in two short rows.
!مَا لَوْنُ الْقُمَاشِ؟|What colour is the cloth?|The scrap tells you that. Hassan wants a number.

@Maryam|ثَمَنُ الْقُمَاشِ ثَمَانِيَةُ دَرَاهِمَ. أَعُدُّهَا لَكِ. خَمْسَةٌ هُنَا وَثَلَاثَةٌ هُنَا. أَنَا أَوَّلُ مَنْ فَتَحَ دُكَّانَهُ الْيَوْمَ. قُولِي لِي الْعَدَدَ مَرَّةً أُخْرَى قَبْلَ أَنْ أَضَعَهَا فِي الصُّنْدُوقِ.|Cloth is eight dirhams. Let me count for you. Five here, three here. I opened first today. Tell me the total again before I put them in the box.
+ثَمَانِيَةُ دَرَاهِمَ.|Eight dirhams.|Maryam closes the lid on the second row.
!خَمْسَةُ دَرَاهِمَ.|Five dirhams.|You’ve counted one row. Add the shorter row too.

@Maryam|إِذًا هِيَ بِطَاقَةُ حَسَنٍ. عَرَفْتُهَا مِنْ أَثَرِ الْعَسَلِ. أَمْسِ أَخَذَ مِنِّي قِطْعَةَ قُمَاشٍ وَتَرَكَ لِي جَرَّةً فِي مَكَانِهَا. وَبِكَمْ يَبِيعُ هُوَ جَرَّةَ الْعَسَلِ الْيَوْمَ؟|So it’s Hassan’s card. The honey stain gave it away. Yesterday he took a length of cloth and left me a jar in its place. And how much is he charging for a jar of honey today?
+اِسْأَلِيهِ، هُوَ هُنَاكَ.|Ask him. He’s over there.|Maryam summons Hassan. They lay yesterday’s bill between them.
+بِأَرْبَعَةِ دَرَاهِمَ.|Four dirhams.|A caller leans out to catch the price. The figures will move tomorrow.
+عُذْرًا، الْأَمْرُ لَهُ.|Pardon me. It’s up to him.|Maryam tucks the bill into her sleeve.

@Rashida|خُذِي هَذِهِ الْقِطْعَةَ وَشُمِّي رَائِحَتَهَا. وَضَعْتُ فِيهَا قَلِيلًا مِنْ زَيْتِ الزَّيْتُونِ. وَهَذِهِ خَمْسَةُ دَرَاهِمَ أَخَذْتُهَا مِنْ صَاحِبِ الْفُرْنِ ثَمَنًا لِقِطْعَةٍ مِثْلِهَا. مَاذَا سَتَكْتُبِينَ؟|Take this piece and smell it. I put a little olive oil in. These five coins came from the baker for one just like it. What will you write?
+ثَمَنُ الصَّابُونِ خَمْسَةُ دَرَاهِمَ.|Soap costs five dirhams.|The price goes beside the little square on the left.
!ثَمَنُ الْقُمَاشِ خَمْسَةُ دَرَاهِمَ.|Cloth costs five dirhams.|Check which stall you’re at. Whose hands smell of olives?

@Rashida|وَحَسَنٌ؟ بِكَمْ يَبِيعُ عَسَلَهُ؟ لَا تَنْظُرِي إِلَيَّ هَكَذَا. إِنَّمَا أَسْأَلُ لِأَنَّ هَذِهِ الْقِطْعَةَ لَهُ وَلَا أَدْرِي هَلْ تَكْفِينِي جَرَّةٌ مِنْهُ ثَمَنًا لَهَا. أَأَذْهَبُ إِلَيْهِ؟|And Hassan? What’s he charging for honey? Don’t look at me like that. This piece is his. I don’t know whether a jar pays for it. Shall I go to him?
+نَعَمْ، اِذْهَبِي إِلَيْهِ.|Yes, go to him.|She takes the soap with her.
+أَدْعُوهُ إِلَيْكِ.|I’ll call him over.|Hassan arrives with one sleeve still dripping.

#The rules of the square|فِي آخِرِ النَّهَارِ نَرْفَعُ بِطَاقَاتِ الْيَوْمِ وَنَتْرُكُ الْأَمَاكِنَ فَارِغَةً لِلصَّبَاحِ. إِذَا تَغَيَّرَ ثَمَنُ شَيْءٍ فَخُذْ وَرَقَةً جَدِيدَةً وَضَعْ فِي أَعْلَاهَا اسْمَ الْيَوْمِ. لَا تَمْحُ وَرَقَةَ الْأَمْسِ.|Take down today’s cards at dusk. Keep their places free for the morning. If a price changes, take a new sheet and put the day at the top. Keep yesterday’s sheet intact.

@Hassan|بَقِيَ لِي مِنْ حِسَابِ الْيَوْمِ شَيْءٌ. صَاحِبَةُ الصَّابُونِ تُرِيدُ ثَمَنَ قِطْعَتِهَا، وَعِنْدِي جَرَّةٌ وَدِرْهَمٌ وَاحِدٌ. إِنْ أَعْطَيْتُهَا الْجَرَّةَ فَمَاذَا يَبْقَى لَهَا عِنْدِي بَعْدَ ذَلِكَ؟|One more sum today. The soap seller wants paying. I have a jar and a single dirham. If I give her the jar, how much do I still owe her?
+دِرْهَمٌ وَاحِدٌ.|One dirham.|Rashida slips the last coin into her purse.
!أَرْبَعَةُ دَرَاهِمَ.|Four dirhams.|The jar is worth four. Take that off five.

@The caller|لَمْ يَبْقَ مِنَ الْأَمْسِ عَلَى الْمِسْمَارِ إِلَّا طَرَفُ وَرَقَةٍ عَلَيْهِ عَسَلٌ. لَا تَعْتَمِدِي عَلَى الْوَرَقَةِ الْقَدِيمَةِ. أَعِيدِي إِلَيَّ مَا سَمِعْتِ قَبْلَ أَنْ أَمُرَّ عَلَى الْبَاعَةِ. أَيَّ بِطَاقَةٍ نَرْفَعُ؟|All that’s left on the nail from yesterday is a sticky corner of paper. Don’t rely on the old sheet. Give me back what you heard before I go round the sellers. Which card should go up?
+بِطَاقَةَ الْيَوْمِ.|Today’s card.|The caller puts a fresh date beside the fold.
!بِطَاقَةَ الْأَمْسِ.|Yesterday’s card.|Check the rule about the name of the day at the top.

@Hassan|هَذَا خَطُّكِ وَهَذِهِ نُقْطَةُ الْعَسَلِ مِنْ جَرَّتِي. وَبَيْنَ الْعَدَدِ وَاسْمِي مَكَانٌ صَغِيرٌ. أَتَدْرِينَ لِمَنْ أَتْرُكُ هَذَا الْمَكَانَ؟ لِمَنْ يَسْأَلُنِي بِنَفْسِهِ. فَكَيْفَ تَسْأَلِينَنِي عَنِ الْعَسَلِ؟|Your writing, a drop of honey from my jar and a small space between the number and my name. Who’s that for? Whoever asks me in person. How would you ask?
+بِكَمْ تَبِيعُ الْعَسَلَ؟|How much are you charging for honey?|At last Hassan can answer for himself.
!بِكَمْ تَبِيعِينَ الْعَسَلَ؟|How much are you charging, ma’am?|Speak directly to Hassan this time. Listen for the shorter ending.

=A note beside the till|نَسْأَلُ صَاحِبَ الْعَسَلِ عَنْ ثَمَنِ الْعَسَلِ.|We ask the honey seller for the price of honey.
>طَوَى حَسَنٌ كُمَّهُ وَنَظَرَ إِلَى الْفَرَاغِ فِي الْبِطَاقَةِ. أَدَارَهَا نَحْوَ السُّوقِ.|Hassan rolled his sleeve and looked at the gap on his card. He turned it towards the market.
`),fn=I("STO-OAS-5",`
~حَرْفٌ|ḥarf|letter
~أَوَّلُ|awwalu|first
~بَيْتٌ|bayt|a house
~بَابٌ|bāb|a door
~مَقْلُوبٌ|maqlūb|upside down

@Samira|تَعَالَيْ فَاجْلِسِي هَاهُنَا وَلَا تُحَرِّكِي الْمِقْعَدَ. تَقْرَأُ لَنَا لَيْلَى مُنْذُ طَلَعَتِ الشَّمْسُ. أَخَّرْنَا دَرْسَ الْحُرُوفِ قَلِيلًا لِنَعْرِفَ كَيْفَ عَادَ الرَّغِيفُ إِلَى بَيْتِهِ. أَتَسْمَعِينَ صَوْتَهَا مِنْ هُنَا؟|Come and sit here. Don’t move the bench. Layla has been reading since sunup. We put letters back a little to find out how the loaf got home. Can you hear her from there?
+نَعَمْ، أَسْمَعُهَا.|Yes, I can hear her.|Samira saves you the end of the bench.
+أَقْتَرِبُ قَلِيلًا.|I’ll get closer.|Samira gives up the cushion at the foot of the stand.

@Layla|فَأَخَذَهُ الْخَبَّازُ وَهُوَ سَاخِنٌ وَوَضَعَهُ فِي سَلَّةِ بِنْتٍ مِنَ الْقَرْيَةِ. وَخَرَجَتِ الْبِنْتُ تَجْرِي وَالرَّغِيفُ يُرِيدُ أَنْ يَبْرُدَ. هَلْ عَرَفَ أَحَدٌ مِنْكُمُ الْبِنْتَ الَّتِي أَقْرَأُ عَنْهَا؟|So the baker took the loaf while it was hot and put it in a village girl’s basket. Off she ran with the loaf wanting to cool down. Has anyone guessed who I’m reading about?
+صَاحِبَةُ السَّلَّةِ أَنَا.|I’m the girl with the basket.|One pupil turns to check your arm for a basket.
!هُوَ الْخَبَّازُ.|It’s the baker.|Layla’s question was about the girl.

#On the page, from your side|خُبْزٌ عِنْدَ بَابِ بَيْتٍ. جَلَسَ الْخَبَّازُ عِنْدَ بَابِ بَيْتِهِ فِي الْمَسَاءِ وَأَخَذَ يَعُدُّ مَا بَقِيَ عِنْدَهُ مِنَ الْخُبْزِ. فَلَمْ يَجِدْ بَيْنَ الْأَرْغِفَةِ رَغِيفًا صَغِيرًا كَانَ قَدْ خَبَزَهُ لِنَفْسِهِ.|Bread by a house door. The baker sat at his own door in the evening. He began to count the bread he had left. He couldn’t find a little loaf he’d baked for himself.

@Samira|قَرَأْتِ مِنْ مَكَانِكِ الْجُمْلَةَ الْأُولَى. وَلَيْلَى تَجْلِسُ فِي الطَّرَفِ الْآخَرِ مِنَ الْكِتَابِ. وَكُلَّمَا قَلَبَتْ وَرَقَةً نَظَرَتْ إِلَى الْبَابِ. مَاذَا لَاحَظْتِ فِي الْكِتَابِ الَّذِي تَقْرَأُ فِيهِ؟|You read the first sentence from where you sit. Layla sits on the other side of the book. Each time she turns a page she looks at the door. What have you noticed about her book?
+هُوَ مَقْلُوبٌ أَمَامَهَا.|It’s upside down for her.|Samira lowers her voice. The pupils lean forward.
!لَيْسَ فِيهِ خُبْزٌ.|There’s no bread in it.|Look at the very first word on your side of the stand.

@Samira|لَمْ تَسْأَلْنِي عَنْ حَرْفٍ وَاحِدٍ مُنْذُ جَلَسَتْ. وَلَيْسَ فِي هَذِهِ الصَّفْحَةِ كَلَامٌ عَنْ سَلَّةٍ وَلَا عَنْ بِنْتٍ. سَتَرْفَعُ لَيْلَى رَأْسَهَا بَعْدَ قَلِيلٍ. مَاذَا تَفْعَلِينَ حِينَ تَنْظُرُ إِلَيْكِ؟|She hasn’t asked me about one letter since she sat down. This page says nothing about a basket or a girl. Layla will look up any minute. What will you do when she sees you?
+أَجْلِسُ إِلَى جَانِبِهَا.|I’ll sit beside her.|Layla shuffles sideways and puts one finger on your line.
+أُدِيرُ الْكِتَابَ فِي هُدُوءٍ.|I’ll turn the book quietly.|You turn it at the same time. It goes all the way round.
+أَقُولُ لَهُمْ إِنَّهُ مَقْلُوبٌ.|I’ll tell them it’s upside down.|She laughs louder than all the others. When the laughter stops, her cushion is empty.

@Samira|الْآنَ أُرِيدُ أُذُنَيْ لَيْلَى. أَنْتِ تَرَيْنَ مَا فِي الْكِتَابِ وَهِيَ تَحْفَظُ مَا تَسْمَعُهُ وَلَوْ مَرَّةً وَاحِدَةً. مِنْ فَضْلِكِ اِطْلُبِي مِنْهَا أَنْ تُعِينَكِ عَلَى قِرَاءَةِ السَّطْرِ الْأَوَّلِ. مَاذَا تَقُولِينَ؟|Now I want Layla’s ears. You can see what’s in the book. She remembers anything she hears once. Ask her to help you read the first line. What do you say?
+يَا لَيْلَى، أَحْتَاجُ إِلَى أُذُنَيْكِ.|Layla, I need your ears.|One ear comes close. Then the other. Layla lifts the corner of the page.
!أَقْرَأُ وَحْدِي.|I’ll read by myself.|Who needs help? Begin with Layla’s name.

@Layla|سَمِعْتُ سَمِيرَةَ تَقُولُ خُبْزًا وَبَابًا وَبَيْتًا. أَسْمَعُ فِي اثْنَيْنِ مِنْهَا صَوْتًا وَاحِدًا فِي الْأَوَّلِ. وَأَنْتِ تَرَيْنَ الْحُرُوفَ. أَيُّ كَلِمَةٍ مِنَ الثَّلَاثِ لَا تَبْدَأُ مِثْلَ أُخْتَيْهَا؟|I heard Samira say bread, door and house. I hear the same sound at the start of two of them. You can see the letters. Which word has a different beginning from the other two?
+خُبْزٌ.|Bread.|Layla draws the first curve with a nail and taps above it.
!بَابٌ.|Door.|Compare the first dot with the first dot in the word for house.
!بَيْتٌ.|House.|Both house and door have a dot underneath.

#The edge of the next leaf|عِنْدَ الْبَابِ وَجَدَ الْخَبَّازُ فُتَاتًا قَلِيلًا. تَبِعَهُ إِلَى بَيْتِ جَارَتِهِ فَدَقَّ الْبَابَ. فَتَحَتْ لَهُ وَفِي يَدِهَا صَحْنٌ فِيهِ نِصْفُ رَغِيفٍ صَغِيرٍ. وَعِنْدَ بَابِهَا كَانَتْ سَلَّةٌ فَارِغَةٌ.|At the door the baker found a few crumbs. He followed them and knocked on his neighbour’s door. She opened with a plate holding half a little loaf. An empty basket stood by her door.

@Layla|وَجَدْتُ السَّلَّةَ! قُلْتُ لَكُمْ إِنَّهَا هُنَا. وَهَاتَانِ كَلِمَتَانِ أَوَّلُهُمَا الْبَاءُ. سَأَقُولُ لَكِ إِحْدَاهُمَا وَأَنْتِ ضَعِي إِصْبَعَكِ عَلَيْهَا. يَدُقُّ عَلَيْهِ الْخَبَّازُ فَتَفْتَحُ جَارَتُهُ. مَا هُوَ؟|I found the basket! I told you it was here. Two words begin with bāʾ. I’ll describe one and you put your finger on it. The baker knocks on it. His neighbour opens. What is it?
+بَابٌ.|A door.|She knocks twice on the bookstand.
!بَيْتٌ.|A house.|Which one is opened?

@Layla|نَظَرْتُ إِلَى الْحَرْفِ الَّذِي بَعْدَ الْبَاءِ فِي الْكَلِمَةِ الْأُخْرَى فَرَأَيْتُ تَحْتَهُ نُقْطَتَيْنِ. هَلْ تُرِينَنِي الْكَلِمَةَ كُلَّهَا حَتَّى أَكْتُبَهَا بِطَرَفِ هَذِهِ السَّعَفَةِ فِي الرَّمْلِ؟|I looked at the letter after bāʾ in the other word. Two dots under it. Will you show me the whole word so I can write it in the sand with the tip of this palm leaf?
+بَيْتٌ.|A house.|Layla scratches two little hollows in the sand.
!بَابٌ.|A door.|That has a tall straight letter after the bāʾ.

@Layla|الْآنَ أَسْتَطِيعُ أَنْ أَقْرَأَ كَلِمَةً وَاحِدَةً وَالْكِتَابُ فِي يَدِي. وَلَكِنَّ فِي رَأْسِي حِكَايَةً طَوِيلَةً عَنِ النِّصْفِ الْآخَرِ مِنَ الرَّغِيفِ. أَيَّ شَيْءٍ نُسَمِّيهِ قِرَاءَةً وَأَيَّ شَيْءٍ نُسَمِّيهِ حِكَايَةً؟|I can read one word with the book in my hand now. But in my head I have a long story about the other half of the loaf. Which do we call reading and which a story?
+نَقْرَأُ الْكَلِمَةَ وَنَحْكِي الْبَاقِي.|We read the word and tell the rest.|Layla shuts the book with the palm leaf in it.
!نَقُولُ إِنَّ الْحِكَايَةَ مَكْتُوبَةٌ هُنَا.|We’ll say the story’s written here.|You saw what was on the page and heard what she made up. Both deserve a name.

@Samira|تَرَكَتْ لَيْلَى هَذِهِ السَّعَفَةَ بَيْنَ الْوَرَقَتَيْنِ. إِذَا رَجَعْنَا غَدًا وَفَتَحْنَا الْكِتَابَ مِنْ هُنَا، أَنَقْرَأُ مَا بَقِيَ مِنْ أَمْرِ الْخَبَّازِ أَمْ نَسْمَعُ خَبَرَ النِّصْفِ الْآخَرِ أَوَّلًا؟|Layla left a palm leaf between two pages. When we open it here tomorrow shall we read the rest about the baker first or hear the news of the other half?
+نَقْرَأُ خَبَرَ الْخَبَّازِ أَوَّلًا.|Read about the baker first.|Samira leaves the book open at the crumbs.
+نَسْمَعُ حِكَايَةَ لَيْلَى أَوَّلًا.|Hear Layla’s story first.|A cushion waits at the centre of the circle.

=For the leaf in your page|عَلَى بَابِ الْبَيْتِ سَلَّةٌ مِنَ الْخُبْزِ.|At the house door is a basket of bread.
>قَالَتْ لَيْلَى فِي أُذُنِي أَلَّا أُخْبِرَ أَحَدًا. ثُمَّ قَرَأَتْ أَوَّلَ كَلِمَةٍ لِكُلِّ مَنْ فِي الْغُرْفَةِ.|Layla whispered that I wasn’t to tell anyone. Then she read the first word to everyone in the room.
`),cn=I("STO-OAS-6",`
~طَرِيقٌ|ṭarīq|road
~حَارٌّ|ḥārr|hot
~ظِلٌّ|ẓill|shade
~يَمِينٌ|yamīn|right
~يَسَارٌ|yasār|left

@Hafsa|أَيَّتُهَا الْبِنْتُ، هَلْ تُرِينَنِي الطَّرِيقَ إِلَى الْمَاءِ؟ سَأَلْتُ رَجُلَيْنِ فَأَشَارَ أَحَدُهُمَا إِلَى الْمَشْرِقِ وَالْآخَرُ إِلَى الْمَغْرِبِ. وَأَنْتِ مِنْ هَذِهِ الْقَرْيَةِ فِيمَا أَظُنُّ. هَلْ سَبَقَ أَنْ سَأَلَكِ أَحَدٌ عَنِ الطَّرِيقِ؟|Young lady, could you show me the way to water? I asked two men. One pointed east, the other west. You’re from this village, I think. Has anyone ever asked you for directions?
+هَذِهِ أَوَّلُ مَرَّةٍ.|This is the first time.|She walks over so you can both face the same way.
+أَنَا الَّتِي أَسْأَلُ عَادَةً.|I’m usually the one asking.|Hafsa waits, with her cup in one hand.

@Rashid|مِنْ هُنَا إِلَى الْبِئْرِ طَرِيقٌ قَصِيرٌ. كُلَّمَا مَرَرْتُ بِهَذِهِ الْحِجَارَةِ سَلَكْتُهُ. فِي بَعْضِ الْأَيَّامِ يَكُونُ الرَّمْلُ حَارًّا جِدًّا. أَشَرْتُ إِلَى جِهَةِ الْخَيْمَةِ. فِي أَيِّ جَانِبٍ هِيَ؟|There’s a short road to the well. I take it whenever I pass these stones. Some days the sand is very hot. I pointed to the tent. Which side is it on?
+عَلَى الْيَمِينِ.|On the right.|The captain plants the end of his stick in the sand to your right.
!عَلَى الْيَسَارِ.|On the left.|The palms stand on the left. Find the striped tent.

#The captain’s three notes|حَرٌّ فِي وَسَطِ النَّهَارِ. وَرِيحٌ إِذَا مَالَتِ الشَّمْسُ. وَمَطَرٌ فِي آخِرِ اللَّيْلِ. مَنْ أَرَادَ أَنْ يَلْحَقَ بِالْقَافِلَةِ فَلْيَنْتَظِرْ عِنْدَ الْخَيْمَةِ قَبْلَ غُرُوبِ الشَّمْسِ. مَعَ رَشِيدٍ كِتَابُ الْأَسْمَاءِ.|Heat at midday, wind when the sun drops and rain late at night. To catch the caravan wait by the tent before sunset. Rashid has the book of names.

@Suhayb|أَتَدْرِينَ لِمَاذَا يَرَى رَشِيدٌ أَنَّ الطَّرِيقَ الْقَصِيرَ أَحْسَنُ؟ لِأَنَّهُ عَلَى فَرَسِهِ وَحَفْصَةُ تَمْشِي! أَمَّا طَرِيقِي فَيَمُرُّ تَحْتَ النَّخْلِ وَيَدُورُ حَوْلَ الْبُسْتَانِ. مَاذَا تُحِبُّ الْمَاشِيَةُ فِي الْحَرِّ؟|Do you know why Rashid thinks the short road is best? He’s on a horse and Hafsa is walking! My road winds under palms around the garden. What does a woman on foot like in the heat?
+تُحِبُّ الظِّلَّ.|She likes the shade.|He puts his hand in the shadow of a palm leaf.
!تُحِبُّ الرَّمْلَ الْحَارَّ.|She likes hot sand.|Suhayb shakes out a shoe and holds it out to you.

@Hafsa|سَمِعْتُ مَا قَالَهُ الرَّجُلَانِ. يَهُمُّنِي أَنْ أَصِلَ إِلَى الْبِئْرِ قَبْلَ أَنْ يَحُلَّ الظَّلَامُ. وَقَدْ تَعِبْتُ مِنَ الْمَشْيِ فِي الشَّمْسِ. لَوْ كُنْتِ مَكَانِي فَأَيَّ طَرِيقٍ تَخْتَارِينَ؟|I heard both men. I want to reach the well before dark. And I’m tired of walking in the sun. Which road would you take in my place?
+أَخْتَارُ طَرِيقَ النَّخْلِ.|I’d take the palm road.|She loosens the straps of her bag for a long walk.
+أَخْتَارُ الطَّرِيقَ الْقَصِيرَ.|I’d take the short road.|She tightens the lid of the jar.

@Hafsa|قِفِي مَعِي عَلَى الْحَجَرِ وَانْظُرِي مَعِي إِلَى الْبِئْرِ. سَأَسْأَلُكِ مَرَّتَيْنِ. دُلِّينِي بِيَدِكِ أَوَّلًا ثُمَّ قُولِي لِي أَيْنَ أَذْهَبُ. عِنْدَ أَوَّلِ الطَّرِيقِ هَلْ أَذْهَبُ يَمِينًا أَمْ يَسَارًا؟|Stand with me on the stone facing the well. I’ll ask twice. Point first, then tell me in words. Right or left at the fork?
+اِذْهَبِي يَسَارًا.|Go left.|Hafsa repeats “left” and sets out towards the palms.
+اِذْهَبِي يَمِينًا.|Go right.|Hafsa repeats “right” and sets out towards the tent.

@Hafsa|مَهْلًا! ذَكَرَ كُلٌّ مِنْهُمَا أَحْسَنَ مَا فِي طَرِيقِهِ. وَأَنَا أُرِيدُ أَنْ أَعْرِفَ أَصْعَبَ مَا فِي الطَّرِيقِ الَّذِي دَلَلْتِنِي عَلَيْهِ. هَلْ تَذْكُرِينَ مَا قَالَاهُ؟ مِمَّ أَحْتَرِسُ؟|Wait! Each man told me the best thing about his own road. I want to know the hardest thing about the road you’ve sent me on. Do you remember what they said? What should I watch out for?
+الطَّرِيقُ طَوِيلٌ.|The road is long.|She asks Suhayb how much daylight is left.
+الرَّمْلُ حَارٌّ.|The sand is hot.|She asks Rashid where the next patch of shade begins.
+لَا أَذْكُرُ.|I can’t remember.|The men fall into step beside her, each talking over the other.

#On the compass stone|إِذَا وَقَفْتَ وَظَهْرُكَ إِلَى الْبِئْرِ كَانَتِ النَّخْلَةُ عَلَى يَمِينِكَ وَالْخَيْمَةُ عَلَى يَسَارِكَ. فَإِذَا اسْتَدَرْتَ وَنَظَرْتَ إِلَى الْبِئْرِ تَبَدَّلَ الْيَمِينُ وَالْيَسَارُ وَلَمْ تَتَحَرَّكِ النَّخْلَةُ مِنْ مَكَانِهَا.|Stand with your back to the well and the palm is on your right, the tent on your left. Turn to face the well and right and left change places. The palm hasn’t moved.

@Suhayb|هَذِهِ صَاحِبَتُكِ عِنْدَ الْبِئْرِ تَرْفَعُ الْكَأْسَ. وَهِيَ الْآنَ تَنْظُرُ إِلَيْنَا. تُرِيدُ أَنْ تَرْجِعَ مِنْ تَحْتِ النَّخْلِ. لَا تَنْسَيْ أَنَّ ظَهْرَهَا إِلَى الْبِئْرِ. فَأَيْنَ النَّخْلُ مِنْهَا؟|There’s your friend raising her cup at the well. Now she’s looking at us. She wants to come back under the palms. Remember the well’s behind her. Which side are the palms on for her?
+عَلَى يَمِينِهَا.|On her right.|From the well she can keep the palms and her cup on the same side.
!عَلَى يَسَارِهَا.|On her left.|That’s your left. Stand in her place at the well.

@Rashid|عَرَفْتُ أَنَّكِ مَعَ حَفْصَةَ فَتَرَكْتُ اسْمَكِ إِلَى آخِرِ الصَّفْحَةِ. نَحْنُ نَرْحَلُ عِنْدَ الْغُرُوبِ وَسُهَيْبٌ يَخْرُجُ مَعَ أَوَّلِ الضَّوْءِ. مَعَ مَنْ تَذْهَبِينَ إِنْ فَاتَتْكِ الْقَافِلَةُ؟|I knew you were with Hafsa so I left your name till the end. We go at sunset. Suhayb leaves at first light. Who will you go with if you miss the caravan?
+مَعَ سُهَيْبٍ.|With Suhayb.|Suhayb leaves space at his side.
!مَعَ رَشِيدٍ.|With Rashid.|By then he’ll already be on the road.

@Hafsa|بَقِيَ عِنْدِي مِنَ الْمَاءِ مَا يَكْفِي لِاثْنَيْنِ. أَرَى آخِرَ الْجِمَالِ وَقَدْ بَلَغَ طَرَفَ الرَّمْلِ. إِنْ أَسْرَعْتِ لَحِقْتِ بِهَا وَإِنْ جَلَسْتِ مَعِي بَاتَتْ عِنْدَنَا حِكَايَةٌ. مَاذَا تَخْتَارِينَ؟|I have water enough for two. The last camel is at the edge of the sand. Hurry and you can catch it. Sit with me and we’ll have a story for the night. What will it be?
+أَلْحَقُ بِالْقَافِلَةِ.|I’ll catch the caravan.|You hear Rashid call the name at the foot of the list.
+أَجْلِسُ مَعَكِ.|I’ll sit with you.|Suhayb arrives at dawn. You’ve both heard the story by then.

@Hafsa|إِذَا رَأَيْتِ كَأْسِي عَلَى حَافَّةِ الْبِئْرِ فَلَا تَظُنِّي أَنِّي نَسِيتُهَا. أَتْرُكُهَا لِمَنْ يَجِيءُ بَعْدِي. وَقَدْ وَضَعْتُهَا مَقْلُوبَةً لِئَلَّا يَدْخُلَ فِيهَا الرَّمْلُ. فَلِمَنْ تَكُونُ؟|When you see my cup at the well, don’t think I forgot it. I’m leaving it for whoever comes next. It’s upside down to keep the sand out. Who is it for?
+لِمَنْ يَجِيءُ بَعْدَكِ.|For the next person who comes.|The scratch on the rim makes it easy to spot.
!لِرَشِيدٍ وَحْدَهُ.|Just for Rashid.|The cup is for anyone who walks to water.

=For a walker facing the well|عَلَى الْيَسَارِ طَرِيقٌ طَوِيلٌ تَحْتَ النَّخْلِ.|On the left a long road runs under the palms.
>عَلَى حَافَّةِ الْبِئْرِ كَأْسٌ مَقْلُوبَةٌ. عَرَفْتُهَا مِنْ خَدْشٍ فِي طَرَفِهَا.|An upside-down cup rests on the rim of the well. I know the little scratch on its edge.
`),wn=I("MAS-OAS",`
~ضَيْفٌ|ḍayf|guest
~جَائِعٌ|jāʾiʿ|hungry
~غَرِيبٌ|gharīb|a stranger
~سَلَامٌ|salām|peace
~أَعِيدِي|aʿīdī|say it again, to one woman

@A stranger|السَّلَامُ عَلَيْكُمْ. رَأَيْتُ بِالْأَمْسِ فِي هَذَا الْمَكَانِ رَجُلًا يُقَالُ لَهُ نَبِيلٌ. وَهَذَا مَكْتَبُهُ كَمَا تَرَيْنَ. أَنَا رَجُلٌ غَرِيبٌ عَنْ هَذِهِ الْقَرْيَةِ. أَتَرُدِّينَ السَّلَامَ عَلَى غَرِيبٍ؟|Peace be upon you. Yesterday I saw a man here called Nabil. This is his desk as you see. I’m a stranger to the village. Will you greet a stranger in return?
+وَعَلَيْكُمُ السَّلَامُ.|And peace be upon you.|He brushes the dust from his feet.
+وَعَلَيْكُمُ السَّلَامُ يَا نَبِيلُ.|And peace be upon you, Nabil.|He looks round for the man you’re addressing.

@A stranger|قَدْ تَشْتَبِهُ عَلَيْكِ الْوُجُوهُ وَأَصْوَاتُ النَّاسِ، وَلَكِنَّ جُوعِي لَا يُشْبِهُ جُوعَ أَحَدٍ. لَمْ آكُلْ مِنْ أَمْسِ. أَرَى أَمَامَكِ شَيْئَيْنِ. سَمِّي لِي أَوَّلًا مَا فِي الْكَأْسِ.|Faces and voices can be alike. Nobody has a hunger like mine. I haven’t eaten since yesterday. There are two things in front of you. Name what’s in the cup first.
+فِي الْكَأْسِ مَاءٌ.|There’s water in the cup.|He leans over and sees the rim reflected in the water.
!فِي الْكَأْسِ خُبْزٌ.|There’s bread in the cup.|He lifts the cup and asks how the loaf got inside.

@A stranger|وَهَذَا الشَّيْءُ وَقَدْ ظَهَرَتْ عَلَيْهِ عَلَامَةُ السُّنْبُلَةِ. شَمَمْتُ رَائِحَتَهُ وَأَنَا فِي آخِرِ الطَّرِيقِ. أَتَحْمِلِينَ مِثْلَهُ إِلَى بَيْتِكُمْ فِي الصَّبَاحِ؟ مَا اسْمُهُ بِلُغَةِ أَهْلِ الْبَيْتِ؟|And this one with the ear of wheat stamped on it? I caught the smell from the far end of the road. Do you carry one home in the morning? What do the people in your house call it?
+هَذَا خُبْزٌ.|This is bread.|He puts his hands out for it.
!هَذَا قُمَاشٌ.|This is cloth.|He offers you the cloth that was round it. What’s left?

@A stranger|وَضَعْتِ الطَّعَامَ وَالشَّرَابَ فَصِرْتُ ضَيْفًا عِنْدَكِ. عِنْدَنَا يَسْأَلُ صَاحِبُ الْبَيْتِ ضَيْفَهُ عَمَّا يُرِيدُهُ قَبْلَ أَنْ يَمُدَّ الضَّيْفُ يَدَهُ. هَلْ تَعْرِفِينَ كَيْفَ تَسْأَلِينَنِي؟|You have set down food and drink. I’m your guest now. At home we ask a guest what he wants before he puts out his hand. Do you know how to ask me?
+مَاذَا تُرِيدُ يَا عَمُّ؟|What would you like, uncle?|He puts down a walking stick with Nabil’s name on it.
!مَاذَا أُرِيدُ؟|What do I want?|He can tell you what he wants, but not what you want.

@A stranger|أُرِيدُ خُبْزًا مِنْ فَضْلِكِ. أَشَكْرُكِ. عَجَبًا! مَا لِي أَرَى السَّمَاءَ فِي خُبْزِكُمْ؟ أَخَذْتُ الْكَأْسَ مِنْ أَمَامِكِ وَأَنَا أَظُنُّ أَنِّي آخُذُ الرَّغِيفَ. هَلْ تَدُلِّينَنِي عَلَيْهِ؟|Bread, please. Thank you. How strange! Why can I see the sky in your bread? I took the cup thinking it was the loaf. Will you point it out?
+تَفَضَّلْ، هَذَا هُوَ الرَّغِيفُ.|Here you are. This is the loaf.|He eats the crust first, as Nabil always does.
!خُذِ الْكَأْسَ.|Take the cup.|He offers it back sadly. He’s still hungry.

#Two labels in his writing|يُؤْكَلُ الْخُبْزُ وَيُشْرَبُ الْمَاءُ. نَضَعُ الرَّغِيفَ فِي السَّلَّةِ وَنَصُبُّ الْمَاءَ فِي الْكَأْسِ. مَنْ تَبَدَّلَ عَلَيْهِ الْأَمْرُ فَلْيَسْأَلْ وَمَنْ سُئِلَ فَلَا يَضْحَكْ حَتَّى يَأْكُلَ ضَيْفُهُ.|Eat the bread and drink the water. Put the loaf in the basket and pour the water into the cup. Anyone who gets them muddled should ask. Anyone asked should hold their laughter till the guest has eaten.

@A stranger|قَرَأْتُ فِي هَذِهِ الْوَرَقَةِ أَنِّي أَشْرَبُ الْخُبْزَ. أَمَا زِلْتِ تَضَعِينَ الْوَرَقَةَ بِهَذِهِ الطَّرِيقَةِ؟ إِنِّي أَرَى الْحُرُوفَ وَأَرْجُلُهَا فَوْقَ رُؤُوسِهَا. مَاذَا أَفْعَلُ لِأَقْرَأَ مَا كَتَبْتِ؟|This says I drink the bread. Are you still holding the paper that way? The letters have their feet over their heads. What should I do to read it?
+أَدِرِ الْوَرَقَةَ.|Turn the paper round.|The sheet spins round. He recognises his own handwriting and says nothing.
!أَغْلِقِ الْبَابَ.|Close the door.|A door would be hard to come by out here.

@A stranger|لَقَدْ شَبِعْتُ وَبَقِيَ نِصْفُ الرَّغِيفِ. أَنَا رَجُلٌ تُؤْلِمُنِي قَدَمَايَ مِنْ طُولِ الطَّرِيقِ وَلَا أُحِبُّ أَنْ أَجْلِسَ فِي الشَّمْسِ. أَيْنَ أَجِدُ مَكَانًا بَارِدًا أَسْتَرِيحُ فِيهِ قَلِيلًا؟|I’m full and there’s half a loaf left. My feet hurt after the long walk. I don’t like to sit in the sun. Where is there a cool place I can rest a little?
+اِجْلِسْ فِي ظِلِّ النَّخْلَةِ.|Sit in the shade of the palm.|He sits with his stick across his knees.
!اِجْلِسْ فِي الشَّمْسِ.|Sit in the sunshine.|He shades his eyes and waits for another idea.

@A stranger|وَجَدْتُ فِي الظِّلِّ سَلَّةً صَغِيرَةً فِيهَا تَمْرٌ وَلَمْ أَجِدْ أَحَدًا أَسْأَلُهُ عَنْهَا. لَوْ أَخَذْتُ تَمْرَةً وَاحِدَةً وَوَضَعْتُ مَكَانَهَا نِصْفَ الرَّغِيفِ فَلِمَنْ يَكُونُ الْخُبْزُ؟|I found a little basket of dates in the shade. Nobody there to ask. If I take one date and put half my loaf there instead, who will the bread be for?
+لِمُسَافِرٍ آخَرَ.|Another traveller.|A half loaf nestles in among the dates.
+أَتْرُكُ الْخُبْزَ لِصَاحِبَةِ السَّلَّةِ.|I’ll leave the bread for the owner of the basket.|He folds it into a clean corner of the wrapping.

@A stranger|هَلْ أَجِدُ قُرْبَ هَذَا الْمَكَانِ بِئْرًا؟ دَلَّنِي رَجُلٌ عَلَى طَرِيقَيْنِ. سَأَلْتُهُ عَنِ الطَّرِيقِ الَّذِي فِيهِ ظِلٌّ فَأَشَارَ إِلَى النَّخْلِ وَقَالَ يَمِينًا. وَأَنَا أَنْظُرُ إِلَى الْبِئْرِ، أَيْنَ النَّخْلُ؟|Is there a well nearby? A man showed me two roads. When I asked for shade he pointed to the palms and said right. If I face the well, where are the palms?
+عَلَى يَسَارِكَ.|On your left.|His left foot makes an arrow in the dust.
!عَلَى يَمِينِكَ.|On your right.|Think of the stone with the striped tent to its right. Where are the trees?

@A stranger|أَعِيدِي مِنْ فَضْلِكِ. لَا أُرِيدُ مِنْكِ الْجُمْلَةَ كُلَّهَا. أَنَا أَعْرِفُ أَنِّي سَأَذْهَبُ يَسَارًا. نَسِيتُ شَيْئًا وَاحِدًا. هَلْ أَصِلُ إِلَى الْبِئْرِ قَبْلَ صَاحِبِي الَّذِي سَلَكَ الطَّرِيقَ الْقَصِيرَ؟|Please repeat. No need for the whole sentence. I know I’m going left. I forgot one thing. Will I arrive before my friend who took the short road?
+لَا، طَرِيقُكَ أَطْوَلُ.|No, yours is longer.|He leaves a little earlier than he meant to.
!نَعَمْ، هَذَا أَقْصَرُ.|Yes, this is shorter.|He walks all round the garden and finds his friend waiting.

#A folded note|إِلَى هُدَى فِي الْمَكْتَبَةِ. سَتَجِيءُ بِنْتٌ مِنْ قَرْيَتِنَا تَسْأَلُ عَنِ الطَّرِيقِ. وَقَدْ سَأَلْتُهَا أَنَا أَوَّلًا فَأَجَابَتْنِي. أَرِيهَا مَكَانَ الْكُتُبِ ثُمَّ اسْأَلِيهَا عَنِ الْكَلِمَةِ الَّتِي حَمَلَتْهَا مِنْ بَيْتِهَا.|To Huda at the Library. A girl from the village will come asking the way. I asked her first and she answered me. Show her where the books are, then ask what word she’s carried from home.

@A stranger|أَضَعْتُ هَذِهِ الرِّسَالَةَ عِنْدَ الْبِئْرِ فَوَجَدْتُهَا فِي جَيْبِي. وَجَدْتُ فِيهِ أَيْضًا خَاتَمًا كُنْتُ أَظُنُّهُ عَلَى الطَّاوِلَةِ. هَلْ تَقْرَئِينَ لِي اسْمَ مَنْ تَنْتَظِرُ هَذِهِ الرِّسَالَةَ؟|I lost this letter by the well and found it in my pocket, along with a ring I thought was on the table. Will you read me the name of the woman expecting this?
+إِلَى هُدَى.|To Huda.|He presses the note flat with an ink-stained thumb.
!إِلَى حَفْصَةَ.|To Hafsa.|Hafsa had the scratched cup. Look at the start of the letter.

@A stranger|وَأَيْنَ أَجِدُهَا؟ أَفِي سُوقِ الْعَسَلِ أَمْ حَيْثُ تُحْفَظُ الْكُتُبُ؟ تَأَخَّرَتْ عَنِّي الْقَافِلَةُ أَمْ لَعَلِّي أَنَا الَّذِي تَأَخَّرْتُ عَنْهَا. دُلِّينِي عَلَى مَكَانِهَا قَبْلَ أَنْ أَنْسَى اسْمَهَا.|Where do I find her? In the honey market or where they keep books? The caravan’s late. Or perhaps it was me. Tell me where she is before I forget her name.
+فِي الْمَكْتَبَةِ.|At the Library.|He makes the shape of a book with his hands.
!عِنْدَ بَائِعِ الْعَسَلِ.|With the honey seller.|He checks his sleeve. No honey. Try the place with books.

@A stranger|قَالَتْ لِي فَاطِمَةُ إِنَّ سَلَّةً فَارِغَةً حَمَلَتْكِ إِلَيْهَا فِي صَبَاحٍ بَعِيدٍ. أَكْتُبُ فِي أَعْلَى الصَّفْحَةِ سُؤَالًا عَنِ الْمَكَانِ. مَا الْكَلِمَةُ الَّتِي أَبْدَأُ بِهَا سُؤَالِي؟|Fatima says an empty basket carried you to her one morning long ago. At the top of the page I’ll write a question about a place. Which word should I start with?
+أَيْنَ؟|Where?|He writes one word across the top.
!مَنْ؟|Who?|That asks about a person. He’s looking for a place.

@A stranger|وَأَتْرُكُ مَكَانًا تَحْتَ السُّؤَالِ لِأَوَّلِ شَيْءٍ طَلَبْتِهِ. أَمَّا سَائِرُ الْوَرَقَةِ فَلِلطَّرِيقِ. أَعَجِبْتِ مِنْ أَنَّ غَرِيبًا مِثْلِي يَعْرِفُ صَاحِبَةَ الْفُرْنِ وَيَعْرِفُ خَطَّ يَدِكِ؟ مَنْ أَنَا؟|I’ll leave a space below the question for the first thing you asked for. The road will need the rest. Surprised a stranger knows the baker and your handwriting? Who am I?
+أَنْتَ نَبِيلٌ.|You’re Nabil.|He turns over his stick to hide the name.
+أَنْتَ ضَيْفِي.|You’re my guest.|His shoulders go up and down under his cloak.

@Nabil|كُنْتُ ضَيْفَكِ الْيَوْمَ وَكُنْتِ أَنْتِ الْخَبَّازَةَ. وَغَدًا تَكُونِينَ أَنْتِ الْغَرِيبَةَ عِنْدَ غَيْرِنَا. إِنْ نَسِيتِ الطَّرِيقَ إِلَى هُدَى فِي زِحَامِ الْبَابِ الْكَبِيرِ، كَيْفَ تَبْدَئِينَ الْكَلَامَ مَعَ مَنْ يَمُرُّ بِكِ؟|Today I was your guest and you were the baker. Tomorrow you’ll be the stranger somewhere else. If you forget the way to Huda in the crowd at the big door, how will you begin with someone passing?
+السَّلَامُ عَلَيْكُمْ. أَيْنَ أَجِدُ هُدَى؟|Peace be upon you. Where can I find Huda?|He folds the letter in half and puts it in the empty basket.
!أَيْنَ أَجِدُ السَّلَّةَ؟|Where can I find the basket?|It’s already on your arm. Ask about Huda.

=On the outside of the fold|أَحْمِلُ رِسَالَةً مِنْ نَبِيلٍ إِلَى هُدَى.|I’m carrying a letter from Nabil to Huda.
>قُلْتُ لَهُ إِنَّنِي عَرَفْتُهُ مِنْ عَصَاهُ. قَالَ إِنَّهُ اسْتَعَارَهَا مِنْ رَجُلٍ يُقَالُ لَهُ نَبِيلٌ.|I told him I knew him by his stick. He said he’d borrowed it from a man called Nabil.
`),mn=I("STO-LIB-1",`
~لَا تَأْتِي|lā taʾtī|don’t come, to a woman
~بِخَيْرٍ|bikhayr|well
~تَعَبٌ|taʿab|tiredness
~أَشْتَاقُ|ashtāqu|I miss
~سَفَرٌ|safar|travel

@Huda|لَوْ طَرَقْتِ بَابَ الْغُرْفَةِ الْيُمْنَى لَسَمِعْتِ صَوْتَ الْمَلَاعِقِ فِي الْكُؤُوسِ. وَفِي الْيُسْرَى لَا نَسْمَعُ إِلَّا صَوْتَ الْوَرَقِ. يَنْتَظِرُكِ مَازِنٌ وَفِي يَدِهِ قَلَمٌ. فِي أَيِّ غُرْفَةٍ تَبْحَثِينَ عَنْهُ؟|Knock on the door to the right and you’ll hear spoons against glasses. In the left room there’s only paper. Mazin’s waiting for you with a pen in his hand. Where would you look?
+فِي الْغُرْفَةِ الْيُسْرَى.|In the left room.|Huda puts one finger to her lips. You sit at the left table.
!فِي غُرْفَةِ الشَّايِ.|In the tea room.|Rima takes the pen from your hand at the door. Which room has paper?

@Leen’s first note|لَا كَلَامَ هُنَا. اِقْرَئِي هَذَا ثُمَّ اُكْتُبِي لِي جَوَابَكِ تَحْتَهُ. كَتَبَ مَازِنٌ كِتَابًا إِلَى أُمِّهِ يَطْلُبُ مِنْهَا أَلَّا تَجِيءَ. هَلْ قَرَأْتِ مِنْ قَبْلُ رِسَالَةً فِي خَمْسِ كَلِمَاتٍ؟|No talking here. Read this and write your answer underneath. Mazin’s written to ask his mother to stay away. Have you ever read a letter five words long?
+أُرِيدُ أَنْ أَقْرَأَهَا.|I’d like to read it.|Leen slides the paper under your wrist.
+لِيَقْرَأْهَا مَازِنٌ مَعِي.|Let Mazin read along with me.|His finger comes down under the first word. No sound.

#Letter and the note in its fold|أُمِّي، أَنَا بِخَيْرٍ. لَا تَأْتِي. كَتَبَهَا مَازِنٌ ثُمَّ طَوَاهَا عَلَى عَجَلٍ. وَكَتَبَ لِي عَلَى وَرَقَةٍ أُخْرَى أَنَّ عَادِلًا يُسَافِرُ الْيَوْمَ وَأَنَّ الطَّرِيقَ إِلَى بَيْتِهِ بَعِيدٌ.|Mother, I’m well. Don’t come. Mazin folded it in a hurry. On another sheet he told me Adil’s going today and it’s a long way to his house.

@Mazin|خَرَجْتُ إِلَى الدَّرَجَةِ لِأَسْمَعَ صَوْتَكِ. كُلَّمَا قَرَأْتُ رِسَالَتِي فِي سِرِّي سَمِعْتُ أُمِّي تَقُولُ لِي إِنَّهَا سَتَجِيءُ مَعَ أَوَّلِ قَافِلَةٍ. أَيُّ كَلِمَتَيْنِ فِي آخِرِ رِسَالَتِي؟|I came out onto the step so I could hear you. Every time I read my letter silently I hear Mum saying she’ll come on the first caravan. What are the last two words I wrote?
+لَا تَأْتِي.|Don’t come.|The sound stops him halfway through reaching for the letter.
!أَنَا بِخَيْرٍ.|I’m well.|His finger’s in the middle. Look further along.

@Mazin|سَأَلَتْنِي لِينٌ أَمْسِ لِمَاذَا أَكْتُبُ ذَلِكَ. أَحْبَبْتُ أَنْ أَشْرَحَ لَهَا فَلَمْ أَسْتَطِعْ فِي غُرْفَتِهَا. عِنْدَ رِيمَا نَتَكَلَّمُ كَمَا نَشَاءُ وَلَا نَدْخُلُ بِكِتَابٍ. هَلْ تَحْفَظِينَ السَّطْرَ كُلَّهُ؟|Leen asked why I was writing that. I wanted to explain but couldn’t in her room. At Rima’s we can talk all we want but we can’t take in a book. Have you got the whole line by heart?
+أُمِّي، أَنَا بِخَيْرٍ. لَا تَأْتِي.|Mother, I’m well. Don’t come.|Mazin folds it into a small square.
!أُمِّي، لَا تَأْتِي بِخَيْرٍ.|Mother, don’t bring anything good.|Who is well? Put Mazin back in his sentence.

@Rima|أَرَى فِي يَدِ مَازِنٍ وَرَقَةً وَأَمَامَهُ كَأْسًا بَارِدَةً. هَذِهِ ثَالِثُ كَأْسٍ تَبْرُدُ الْيَوْمَ وَهُوَ يَنْظُرُ إِلَى الْبَابِ. أَتُرِيدَانِ أَنْ أَسْمَعَ مَا فِيهَا أَمْ أَتْرُكُكُمَا مَعًا؟|Paper in Mazin’s hand. A cold glass in front of him. Third one that’s gone cold today while he watches the door. Shall I listen to what’s on the paper or leave you two to talk?
+أَسْأَلُهُ عَنْ قَصْدِهِ أَوَّلًا.|I’ll ask him what he meant first.|Rima moves the sugar bowl to give his elbows room.
+بِإِذْنِهِ أَقْرَأُ لَكِ مَا كَتَبَ.|With his permission, I’ll read you his words.|He nods. When you reach the last word every glass in the room stops in midair.
+نَدَعُهَا لِعَادِلٍ.|We’ll leave the letter for Adil.|Adil warms the seal in his palm. Mazin asks him to wait for one glass of tea.

@Mazin|مَشَتْ أُمِّي هَذَا الطَّرِيقَ مَرَّةً لِتَحْمِلَ إِلَيَّ ثَوْبًا نَسِيتُهُ. وَصَلَتْ تَضْحَكُ وَبَقِيَتْ يَوْمَيْنِ لَا تَقْدِرُ عَلَى الْمَشْيِ. أَشْتَاقُ إِلَيْهَا وَلَا أُرِيدُ أَنْ تَتْعَبَ. هَلْ قُلْتُ ذَلِكَ فِي الرِّسَالَةِ؟|Mother once walked this road to bring me a garment I’d forgotten. She arrived laughing and couldn’t walk for two days. I miss her and I don’t want her tired out. Did I say that in the letter?
+لَا، سَمِعْتُهُ مِنْكَ هُنَا.|No. I heard it from you here.|He unfolds the note to make sure.
!نَعَمْ، قَرَأْتُهُ فِي آخِرِهَا.|Yes. I read it at the end.|What did the last two words sound like on the step?

#Reverse of the receipt for tea|إِلَى مَازِنٍ مِنْ رِيمَا. جَاءَتْنِي أُمُّكَ يَوْمَ حَمَلَتْ إِلَيْكَ الثَّوْبَ. طَلَبَتْ مِنِّي كَأْسًا ثَانِيَةً لَكَ وَقَالَتْ إِنَّهَا جَاءَتْ تَرَاكَ وَإِنَّمَا كَانَ الثَّوْبُ عُذْرًا. أَيْنَ أَضَعُ الْكَأْسَ الْيَوْمَ؟|To Mazin from Rima. Your mother came to me the day she brought the garment. She ordered a second glass for you. She’d come to see you, she said. The garment was an excuse. Where should I put the glass today?

@Adil|أَمَامَنَا وَقْتٌ لِسَطْرٍ آخَرَ. إِذَا قُلْتَ لِأُمِّكَ لَا تَأْتِي فَقَدْ تَسْأَلُ نَفْسَهَا مَا الَّذِي يَمْنَعُكَ مِنْ لِقَائِهَا. أَيُّ عِبَارَةٍ تُفَسِّرُ لَهَا مَا سَمِعْنَاهُ عِنْدَ رِيمَا؟|Time for one more line. Tell your mother not to come and she might wonder why you can’t see her. What words would explain what we heard at Rima’s?
+أَخَافُ عَلَيْكِ مِنْ تَعَبِ السَّفَرِ.|I worry the journey will tire you.|Mazin tries saying it twice, once at each end of the step.
!أَخَافُ أَنْ تَأْتِي.|I’m afraid you’ll come.|That shuts the door even harder.

^5:1|Adil|تَوَقَّفَ النَّاسُ عَنِ الشُّرْبِ حِينَ سَمِعُوا الْكَلِمَتَيْنِ الْأَخِيرَتَيْنِ. وَقَالَ لِي رَجُلٌ قُرْبَ الْبَابِ إِنَّ مَازِنًا لَا يُرِيدُ أَنْ يَرَى أُمَّهُ. سَأَلْتُهُ إِنْ كَانَ يَعْرِفُهُ فَقَالَ لَا. مَاذَا نَكْتُبُ لِأُمِّهِ حَتَّى لَا تَفْهَمَ مَا فَهِمَ الرَّجُلُ؟|People stopped drinking when they heard the last two words. A man at the door told me Mazin didn’t want to see his mother. I asked if he knew Mazin. He didn’t. What words will help her read it differently?
+أَخَافُ أَنْ يُتْعِبَكِ الطَّرِيقُ.|I’m worried the road will tire you.|The man at the door stirs his tea and asks Mazin’s name.
!أَخَافُ أَنْ أَرَاكِ.|I’m scared to see you.|That would prove the man by the door right.
^5:2|Adil|آخِرُ رِسَالَةٍ حَمَلْتُهَا إِلَى أُمِّهِ كَانَ فِيهَا خَبَرُ مَرَضِهِ. سَأَلَتْنِي أَوَّلًا إِنْ كَانَ يَسْتَطِيعُ أَنْ يَمْشِيَ. ثُمَّ أَخَذَتْ حَقِيبَةً وَسَارَتْ مَعِي. أَمَامَنَا دَقِيقَةٌ قَبْلَ أَنْ أَخْتِمَ الرِّسَالَةَ. بِمَ نُطَمْئِنُهَا؟|The last letter I took his mother said he was ill. She asked if he could walk, picked up a bag and came with me. One minute before the seal goes on. What can we say to put her at ease?
+أَمْشِي كُلَّ يَوْمٍ وَأَخَافُ عَلَيْكِ مِنْ تَعَبِ السَّفَرِ.|I walk every day and I worry the journey will tire you.|Mazin measures that sentence against the space left on the paper.
!لَا تَسْأَلِي عَنِّي.|Don’t ask after me.|Her bag is half packed the minute she sees that.

@Mazin|لَوْ أَضَفْنَا كَلِمَةً وَاحِدَةً إِلَى اسْمِهَا فِي الْأَوَّلِ وَقُلْنَا لَهَا إِنَّنِي لَمْ أَنْسَ يَوْمَ الثَّوْبِ، كَيْفَ أَشْكُرُهَا عَلَى مَا فَعَلَتْ فِي ذَلِكَ الْيَوْمِ الطَّوِيلِ؟|Suppose we added a word beside her name and told her I haven’t forgotten the garment. How could I thank her for what she did that long day?
+شُكْرًا يَا أُمِّي.|Thank you, Mum.|He tries the three words on Rima’s receipt.
!عَفْوًا يَا أُمِّي.|You’re welcome, Mum.|She brought the garment. The thanks should come from him.

@Mazin|هَا هِيَ الرِّسَالَةُ وَهَا هُوَ جَوَابُكِ عَلَى وَرَقَةِ رِيمَا. أُرِيدُ أَنْ أَبْعَثَ إِلَيْهَا بِكَلَامٍ يَخْرُجُ مِنْ فَمِي أَنَا. أَيَّ شَيْءٍ أَضَعُهُ فِي يَدِ عَادِلٍ قَبْلَ أَنْ يَخْتِمَ الْكِتَابَ؟|There’s my letter and here’s your answer on Rima’s paper. I want to send her words that come out of my own mouth. What should I put in Adil’s hand before he seals it?
+نَكْتُبُ السَّبَبَ مَعًا.|Let’s write the reason together.|He uses your sentence and adds the name of the well where he’ll meet her at the end of term.
+نُرْسِلُ السَّطْرَ الْأَوَّلَ وَحْدَهُ.|Let’s send the original line alone.|Adil seals five words. His mother folds a quilt into her biggest bag that same evening.
+نُضِيفُ شُكْرًا وَاسْمَهَا.|Add thanks and her name.|Mazin writes the three words by himself. Adil makes room in the bag for a reply.

@Rima|أَخَذَ عَادِلٌ الرِّسَالَةَ وَنَسِيَ مَازِنٌ قَلَمَهُ عِنْدِي. لَا أَسْتَطِيعُ أَنْ أُنَادِيَهُ وَهُوَ جَالِسٌ بَيْنَ الْقُرَّاءِ. مَاذَا تَصْنَعِينَ لِتُخْبِرِيهِ بِأَنَّ الْقَلَمَ عَلَى الدَّرَجَةِ بَيْنَ الْغُرْفَتَيْنِ؟|Adil took the letter. Mazin left his pen here. I can’t call to him while he’s among the readers. How will you tell him the pen’s on the step between the rooms?
+أَكْتُبُ لَهُ سَطْرًا.|I’ll write him a line.|Leen has a clean strip of paper ready.
!أُنَادِيهِ مِنَ الْبَابِ.|I’ll call from the doorway.|Leen puts one finger to her lips again.

=A note from the step|قَلَمُكَ عَلَى الدَّرَجَةِ بَيْنَ الْغُرْفَتَيْنِ يَا مَازِنُ.|Your pen’s on the step between the two rooms, Mazin.
>بَقِيَتِ الْكَأْسُ الثَّانِيَةُ عَلَى الدَّرَجَةِ. أَزَاحَ مَازِنٌ قَلَمَهُ وَجَلَسَ هُنَاكَ.|The second glass stayed on the step. Mazin moved his pen and sat there.
`),pn=I("STO-LIB-2",`
~وَرَقَةٌ|waraqa|a leaf of paper
~رَقْمٌ|raqm|number
~خَيْطٌ|khayṭ|thread
~آخِرُ|ākhiru|last
~أُعِيدُهُ|uʿīduhu|I return it

@Rafiq|أَمْسِ كَانَ لِي كِتَابٌ تَامٌّ وَالْيَوْمَ لِي بَعْضُهُ وَبَعْضُهُ لِلرِّيحِ. أَخَذَتْهُ مِنْ فَوْقِ الطَّاوِلَةِ وَأَنَا أُرِي أُمِّي كَيْفَ جَمَعْتُ أَوْرَاقَهُ. أَتَرَيْنَ تِلْكَ الصَّفْحَةَ عِنْدَ قَدَمِكِ؟|Yesterday I had a whole book. Today I have a bit and the wind has the rest. It took it off the table just as I was showing Mum how I’d put the pages together. See that sheet by your foot?
+أَرْفَعُهَا لَكَ.|I’ll pick it up for you.|He takes the other corner. A second slip flutters underneath.
+ضَعْ يَدَكَ عَلَى الطَّرَفِ.|Put your hand on the edge.|His hand lands on two kinds of paper at once.

@Nasma|أَعْرِفُ هَذَا الْوَرَقَ. بَاعَنِي إِيَّاهُ رَجُلٌ مِنْ أَهْلِ السُّوقِ وَقَدْ أَعْطَيْتُ رَفِيقًا تِسْعَ وَرَقَاتٍ مِنْهُ. عَدَدْنَا الْآنَ عَشْرًا. كَمْ وَرَقَةً زَادَتْ عَلَى مَا أَعْطَيْتُهُ أَمْسِ؟|I know this paper. A market man sold it to me. I gave Rafiq nine sheets. We’ve just counted ten. How many more than I gave him yesterday?
+وَرَقَةٌ وَاحِدَةٌ.|One sheet.|She holds up the thinnest to see the light through it.
!وَرَقَتَانِ.|Two sheets.|Nine of the ten belong to Rafiq.

#Farid’s practice rule|فِي هَذَا الدَّفْتَرِ عِنْدَ أَسْفَلِ كُلِّ صَفْحَةٍ كَلِمَةٌ. اِبْحَثْ عَنْهَا فِي أَعْلَى الصَّفْحَةِ التَّالِيَةِ. إِذَا وَجَدْتَهَا فَضَعِ الثَّانِيَةَ تَحْتَ الْأُولَى. لَا تُدْخِلِ الْخَيْطَ فِي الْوَرَقِ حَتَّى تَقْرَأَ.|In this exercise book there’s a word at the bottom of each page. Look for it at the top of the next. If you find it, put the second under the first. Read before threading the paper.

@Farid|لَمْ تُصِبِ الرِّيحُ الْأَرْقَامَ فِي أَوَّلِ الْكِتَابِ. وَهَذَا الرَّقْمُ خَمْسَةٌ وَبَعْدَهُ زَاوِيَةٌ مَقْطُوعَةٌ. لَوْ وَصَلْتِ سَائِرَ الْأَوْرَاقِ بِالْكَلِمَاتِ، فَأَيْنَ تَنْظُرِينَ فِي الصَّفْحَةِ الْخَامِسَةِ قَبْلَ أَنْ تَرْفَعِيهَا؟|The wind missed the numbers at the start. Here’s five. After that, a torn corner. If you’re joining the remaining leaves by words, where will you look on the fifth page before lifting it?
+فِي أَسْفَلِ الصَّفْحَةِ.|At the bottom.|The last word is the animal from the caravan.
!فِي أَعْلَاهَا.|At the top.|That joins it to page four. You want page six.

@Nasma|وَضَعْتُ لَكِ أَرْبَعَ وَرَقَاتٍ عَلَى الطَّاوِلَةِ. أَقْرَأُ لَكِ الْكَلِمَةَ الْأَخِيرَةَ وَأَنْتِ دُلِّينِي عَلَى الْأُولَى فِي الْوَرَقَةِ الَّتِي تَلِيهَا. نَصِلُ إِلَى نِهَايَةِ الْكِتَابِ ثُمَّ نَنْظُرُ أَيْنَ انْتَهَى بِنَا الطَّرِيقُ. أَيْنَ نَحْنُ؟|Four sheets on the table. I’ll read you the last word. Show me the first on the next leaf. We’ll reach the end of the book and see where the road has taken us. Where are we?
+عِنْدَ الْبَيْتِ فِي آخِرِ الطَّرِيقِ.|At the house at the end of the road.|Rafiq straightens his back and reads every page aloud.
!عِنْدَ الْبِئْرِ.|At the well.|The well is near the house. Follow the last line home.

@Rafiq|فِي الْمَرَّةِ الْأُولَى جَعَلْتُ الْجَمَلَ يَشْرَبُ الْبِئْرَ ثُمَّ جَعَلْتُ الْبِئْرَ تَمْشِي إِلَى الْبَيْتِ. كَانَتْ أُمِّي تَضْحَكُ حَتَّى سَقَطَتِ الْإِبْرَةُ مِنْ يَدِهَا. مَاذَا شَرِبَ الْجَمَلُ هَذِهِ الْمَرَّةَ؟|First time round I made the camel drink the well. Then I made the well walk home. Mum laughed till the needle fell out of her hand. What did the camel drink this time?
+شَرِبَ الْمَاءَ.|It drank the water.|Rafiq pushes the needle through the last hole.
!شَرِبَ الْبِئْرَ.|It drank the well.|The well stays where it is this time.

@Farid|مَرَّ الْخَيْطُ فِي التِّسْعِ جَمِيعًا وَبَقِيَتْ هَذِهِ. ضَعِي يَدَكِ تَحْتَهَا. أَتَرَيْنَ مِنْ خِلَالِهَا خُطُوطَ كَفِّكِ؟ جَرِّبِي ذَلِكَ فِي وَرَقِ رَفِيقٍ. أَيُّهُمَا أَرَقُّ يَا تُرَى؟|The thread has passed through all nine. This one’s left. Put your hand under it. See the lines of your palm through it? Try that with Rafiq’s paper. Which is thinner?
+هَذِهِ الْوَرَقَةُ الْقَدِيمَةُ.|This old leaf.|The window shows through the fold. So does a crescent.
!وَرَقُ رَفِيقٍ.|Rafiq’s paper.|That sheet hides your palm. Which lets light through?

#Under a crescent and wheat|كِتَابٌ وَاحِدٌ. سَأُعِيدُهُ. كَتَبَتْ لِي صَاحِبَتِي اسْمَهُ فِي أَعْلَى الْوَرَقَةِ وَتَرَكَتْ لِي مَكَانًا أَضَعُ فِيهِ عَلَامَتِي. وَعِنْدَمَا أَعُودُ إِلَى بَيْتِي سَأَضَعُ هَذَا الْوَرَقَ بَيْنَ صَفْحَاتِهِ.|One book. I’ll bring it back. My friend wrote its name at the top and left room for my mark. When I get home I’ll put this paper between its pages.

@Nasma|أَنَا لَا أَعْرِفُ مَنْ كَتَبَتْ هَذَا السَّطْرَ. أَرَى ثَلَاثَةَ أَحْرُفٍ فَوْقَهُ لَا حَرَكَاتِ عَلَيْهَا. وَإِلَى جَانِبِ الْهِلَالِ شَيْءٌ كَأَنَّهُ مِنْ حَقْلٍ بَعِيدٍ. هَلْ رَأَيْتِ مِثْلَهُ قَبْلَ الْيَوْمِ؟|I don’t know who wrote this line. Three letters above it, no vowel marks. Next to the moon, something like a thing from a far field. Have you seen anything like it?
+رَأَيْتُ سُنْبُلَةً عَلَى رَغِيفٍ.|I’ve seen wheat on a loaf.|Nasma brings over the scrap from her lunch.
+أُرِيدُ أَنْ أَسْأَلَ عَنِ الْعَلَامَتَيْنِ.|I’d like to ask about both marks.|She swivels the leaf towards Farid.

@Rafiq|أَعْطَيْتُ مُعَلِّمِي فَرِيدًا الْكِتَابَ لِيَضَعَهُ تَحْتَ لَوْحِهِ الْقَدِيمِ. فَلَمَّا رَأَى الْوَرَقَةَ سَكَتَ وَقَلَبَ اللَّوْحَ لِئَلَّا نَرَى مَا عَلَيْهِ. مَنْ تَسْأَلِينَ عَنْ صَاحِبَةِ الْوَرَقَةِ الرَّقِيقَةِ؟|I gave my book to my teacher Farid for pressing under his old board. When he saw the loose sheet he went quiet and turned the board over so we couldn’t see what was on it. Who will you ask about the owner of the thin leaf?
+آخُذُهَا إِلَى هُدَى.|I’ll take it to Huda.|Huda finds the number of a second slip in her register.
+أَسْأَلُ فَرِيدًا عَنْ سُكُوتِهِ.|I’ll ask Farid why he went quiet.|He turns over the board. His own very first book is bound upside down.
+أَحْتَفِظُ بِهَا الْآنَ.|I’ll keep it for now.|The leaf travels between the folds of your scarf.

@Rafiq|تَرَكَ فَرِيدٌ تَحْتَ اللَّوْحِ دَفْتَرًا صَغِيرًا. وَأَرَى اسْمَهُ عَلَى الْغِلَافِ وَلَكِنِّي لَا أَسْتَطِيعُ أَنْ أَقْرَأَ حَرْفًا فِي الدَّاخِلِ إِذَا جَعَلْتُ اسْمَهُ فِي الْأَعْلَى. هَلْ أَدِيرُ الدَّفْتَرَ؟|Farid’s left a little exercise book under the board. I see his name on the cover but I can’t read a letter inside if I keep the name at the top. Shall I turn it round?
+نَعَمْ، أَدِرْهُ.|Yes, turn it round.|Rafiq puts his thumb over a page number and smiles in recognition.
+نَسْأَلُهُ أَوَّلًا.|Let’s ask him first.|Farid turns it himself. The first word is “camel”.

@Farid|لَا تَقُصَّ الْخَيْطَ يَا رَفِيقُ. سَنَحْتَاجُ إِلَيْهِ فِي الْمَسَاءِ. وَأَنْتِ يَا صَاحِبَةَ الْوَرَقَةِ، إِذَا رَأَيْتِ دِيمَةَ فِي الْقَاعَةِ الْكَبِيرَةِ فَاسْأَلِيهَا عَنِ النِّصْفِ الْآخَرِ. عَنْ أَيِّ شَيْءٍ سَتَسْأَلِينَهَا؟|Leave the thread on, Rafiq. We’ll need it this evening. And you with the slip, if you see Dima in the long hall, ask her about the other half. What will you ask her for?
+عَنْ نِصْفِ الْوَرَقَةِ الْقَدِيمَةِ.|The other half of the old slip.|He leaves the needle threaded in the board.
!عَنْ نِصْفِ الرَّغِيفِ.|Half a loaf.|You’re looking for a match to the thin leaf.

=Beside the tied spine|هَذِهِ الْوَرَقَةُ لَيْسَتْ مِنْ كِتَابِ رَفِيقٍ.|This leaf doesn’t belong to Rafiq’s book.
>مُدَّ الْخَيْطُ بَيْنَ اللَّوْحِ وَالْبَابِ. وَجَلَسَ رَفِيقٌ عَلَى كِتَابِهِ زِيَادَةً فِي الْحِرْصِ.|The thread stretched from the board to the door. Rafiq sat on his book, just to be sure.
`),yn=I("STO-LIB-3",`
~جَمَلٌ|jamal|a camel
~جُمَلٌ|jumal|sentences
~دَلِيلٌ|dalīl|evidence
~غِلَافٌ|ghilāf|cover
~بَيْتِي|baytī|my house

@Nadim|أَرْبَعُونَ صَفْحَةً. هَذِهِ حَصِيلَةُ ثَلَاثِ سَنَوَاتٍ مِنَ الْبَحْثِ فِي كِتَابٍ لَمْ أَرَهُ قَطُّ. أَغْلَبُ ظَنِّي أَنَّهُ كِتَابٌ فِي النَّحْوِ اسْمُهُ الْجُمَلُ. هَلْ سَبَقَ أَنْ رَأَيْتِ هَذِهِ الْبِطَاقَةَ؟|Forty pages. Three years of work on a book I’ve never seen. I suspect it’s a grammar called Sentences. Have you seen this card before?
+رَأَيْتُ وَرَقَةً تُشْبِهُهَا.|I saw a leaf like it.|He watches your fingers as though they’ll produce the missing half.
+أَسْمَعُ صَوْتًا مِنْ آخِرِ الْقَاعَةِ.|I hear a voice at the far end of the hall.|He slides a pen across, thinking you’ve asked for it.

@Basil|جَمَلٌ يَا نَدِيمُ! كَانَ عَلَى الْغِلَافِ جَمَلٌ! آتِي كُلَّ صَبَاحٍ إِلَى هَذِهِ النَّافِذَةِ وَأَقُولُ لَهُ ذَلِكَ. فَيَرْفَعُ يَدَهُ وَيَقُولُ شُكْرًا يَا بَاسِلُ. هَلْ رَفَعَ رَأْسَهُ هَذِهِ الْمَرَّةَ؟|A camel, Nadim! A camel on the cover! Every morning I come to this window and say that. He puts up a hand and says “Thank you, Basil.” Did he lift his head this time?
+رَفَعَ يَدَهُ فَقَطْ.|Just his hand.|Basil waves back, as he does every day.
!قَامَ وَجَاءَ إِلَيْكَ.|He got up and came over to you.|Nadim hasn’t moved from his stand.

#A second piece of thin paper|وَرَقَةُ إِعَارَةٍ. كِتَابٌ وَاحِدٌ. وَعَلَى ظَهْرِهَا بِخَطِّ يَدٍ أُخْرَى كَتَبْتُ لَهَا مَا قَالَتْ لِي. لَا أُحْسِنُ الْقِرَاءَةَ بَعْدُ. تُعْجِبُنِي الصُّورَةُ الَّتِي عَلَى الْغِلَافِ.|A loan slip. One book. On the back, in a second hand, “I wrote down her words for her. I can’t read yet. I like the picture on the cover.”

@Dima|تَصْعَدُ الْبِطَاقَاتُ مَعِي وَتَنْزِلُ مَعِي وَهَذِهِ بَيْنَ أَصَابِعِي مُنْذُ الصَّبَاحِ. تُرِيدِينَ أَنْ أَنْزِلَ فَأَقْرَأَ لَكِ مَا عَلَى ظَهْرِهَا أَمْ تَذْهَبِينَ إِلَى بَاسِلٍ تَسْأَلِينَهُ مَاذَا رَأَى؟|The cards go up and down this ladder with me. This one’s been between my fingers since morning. Shall I come down and read the back to you or will you ask Basil what he saw?
+أَذْهَبُ إِلَى بَاسِلٍ.|I’ll go to Basil.|Up close his voice is surprisingly soft.
+أَقْرَأُ مَعَكِ ظَهْرَ الْبِطَاقَةِ.|I’ll read the back with you.|She turns the card over on the third rung and starts down.

@Basil|اِنْظُرِي إِلَى يَدَيَّ. فِي الْيُمْنَى جَمَلٌ يَحْمِلُ مَا شِئْتِ مِنَ الْكُتُبِ. وَفِي الْيُسْرَى جُمَلٌ لِمَنْ يُرِيدُ أَنْ يَتَعَلَّمَ النَّحْوَ. أَقُولُ جَمَلٌ. أَيَّ يَدٍ أَفْتَحُ لَكِ؟|Look at my hands. In my right, jamal, ready to carry as many books as you like. In my left, jumal for the student of grammar. I say jamal. Which hand shall I open?
+يَدَكَ الْيُمْنَى.|Your right hand.|There’s a little leather strap in it. He kept it from the book.
!يَدَكَ الْيُسْرَى.|Your left hand.|Basil holds out his left hand and says jumal. Watch the small curl above the first letter.

^3:1|Dima on the ladder|ضَعِي إِصْبَعَكِ عَلَى آخِرِ كَلِمَةٍ فِي السَّطْرِ. تَقُولُ إِنَّهَا تُحِبُّ الصُّورَةَ عَلَى الْغِلَافِ. وَالْآنَ اُنْظُرِي إِلَى بَاسِلٍ. رَفَعَ يَدَهُ الْيُمْنَى وَقَالَ جَمَلٌ، ثُمَّ فَتَحَ الْيُسْرَى وَقَالَ جُمَلٌ. فِي أَيِّ يَدٍ تُرِيدِينَ أَنْ نَبْحَثَ عَنِ الصُّورَةِ؟|Put your finger on the last word. She loves the picture on the cover. Look at Basil. He lifted his right hand for jamal. He opened his left for jumal. Which hand should we search for the picture?
+فِي يَدِهِ الْيُمْنَى.|His right hand.|Dima passes you the card. Basil holds the leather strap up to the light.
!فِي يَدِهِ الْيُسْرَى.|His left hand.|Jumal. Does the borrower sound like a student of grammar?

@Nadim|أَفْهَمُ مِنْ كَلَامِكِ أَنَّكِ تُرِيدِينَ قَلَمًا آخَرَ. لَا؟ أَمْهِلِينِي. اُنْظُرِي إِلَيَّ حِينَ تَتَكَلَّمِينَ. إِنَّ مَا يَصِلُنِي مِنْ صَوْتِ بَاسِلٍ فِي هَذَا الْمَكَانِ لَا يَكْفِي لِتَمْيِيزِ حَرَكَةٍ. أَيَّ صَوْتٍ سَمِعْتِ بَعْدَ الْجِيمِ؟|I gather you want another pen. No? Give me a moment. Look at me when you speak. From here I don’t catch enough of Basil’s voice to make out a short vowel. Which sound did you hear after the jīm?
+فَتْحَةً قَصِيرَةً.|A short a sound.|Nadim puts down his pen and opens his palm for the card.
!ضَمَّةً قَصِيرَةً.|A short u sound.|Say the first part of the word in Basil’s right hand.

@Dima|ضَعِي الْحَرَكَةَ فِي مَكَانِهَا عَلَى الْحَرْفِ الْأَوَّلِ. إِنْ أَخْطَأْتِ عَادَتِ الْبِطَاقَةُ إِلَى دُرْجِ النَّحْوِ مَعَ بَقِيَّةِ كُتُبِ نَدِيمٍ. وَإِنْ أَصَبْتِ بَقِيَ عَلَيْكِ أَنْ تُرِيَهُ الدَّلِيلَ. أَيَّ دَلِيلٍ تَخْتَارِينَ؟|Put the mark on the first letter. A mistake sends the card back to grammar with the rest of Nadim’s books. Get it right and you still need to show him why. What evidence will you give him?
+رَأَى بَاسِلٌ صُورَةَ الْجَمَلِ.|Basil saw a picture of the camel.|Nadim carries the card the whole length of the room. Basil opens his hand.
+صَاحِبَةُ الْبِطَاقَةِ لَا تَقْرَأُ بَعْدُ.|The borrower can’t read yet.|He reads the back aloud. This time he stops at “picture”.
!وَرَقُ رَفِيقٍ سَمِيكٌ.|Rafiq’s paper is thick.|That distinguishes the slips from the practice book. It tells Nadim nothing about a title.

#Nadim’s first page|لَمْ أَعْثُرْ فِي الْفِهْرِسِ عَلَى كِتَابٍ فِي النَّحْوِ مِنْ هَذَا الْحَجْمِ. قَدْ يَكُونُ لِلصِّغَارِ. سَمِعْتُ بَاسِلًا يَذْكُرُ شَيْئًا عَنِ الْغِلَافِ. يَنْبَغِي أَنْ أَسْأَلَهُ عَنْ ذَلِكَ غَدًا عِنْدَ فَتْحِ الْبَابِ.|I’ve found no grammar this size in the catalogue. It may be for children. I heard Basil mention something about the cover. I ought to ask him about that tomorrow when the door opens.

@Dima|كَتَبَ نَدِيمٌ هَذَا مُنْذُ ثَلَاثِ سَنَوَاتٍ. وَهُوَ يَنْتَظِرُ مِنْكِ الْآنَ كَلِمَةً عَنْ كُتُبِ الصِّغَارِ وَعَنْ صَفَحَاتِهِ الْأَرْبَعِينَ. هَلْ تُخْبِرِينَهُ وَحْدَهُ أَمْ تَقُولِينَهَا هُنَا أَمَامَ الْقُرَّاءِ؟|He wrote it three years ago. He’s waiting to hear what you have to say about children’s books and his forty pages. Will you tell him alone or here in front of the readers?
+أُخْبِرُهُ وَحْدَهُ.|I’ll tell him alone.|You wait till the other readers file out.
+أَقُولُ ذَلِكَ أَمَامَ الْقُرَّاءِ.|I’ll say it in front of the readers.|Forty pages go back into their wrapper before Dima reaches the floor.
+أُعْطِيهِ الْبِطَاقَةَ وَأَمْضِي.|I’ll hand him the card and walk away.|He follows you to the door with one finger under the first letter.

@Nadim|هَذِهِ صَفَحَاتِي. طَوَيْتُهَا فَصَارَتْ عَلَامَةً مُمْتَازَةً بَيْنَ صَفْحَتَيْنِ إِذَا كَانَ الْكِتَابُ كَبِيرًا جِدًّا. لِي إِلَيْكِ طَلَبٌ. أَتَسْمَعِينَ لِي مَا يَقُولُهُ النَّاسُ مِنْ بَعِيدٍ وَأَقْرَأُ لَكِ مَا يَصْعُبُ عَلَيْكِ؟|Here are my pages. Folded they make a fine bookmark, if the book is very large. A favour. Will you listen for me when people speak from far away? I’ll read whatever gives you trouble.
+نَعَمْ، نَفْعَلُ ذَلِكَ مَعًا.|Yes, let’s do that together.|He turns his stand so he can see you from the window.
+لَا أَسْتَطِيعُ أَنْ أَعِدَكَ.|I can’t promise that.|He nods. The next morning his stand is two steps closer to Basil.

@Huda|أَخْرَجْتُ سِجِلَّ الْإِعَارَةِ. فِيهِ ثَلَاثَةُ كُتُبٍ لِلصِّغَارِ وَاحِدٌ مِنْهَا ذُكِرَتْ عَلَامَتَاهُ هُنَا. هِلَالٌ وَسُنْبُلَةٌ. أَتَذْكُرِينَ الْكُتُبَ الَّتِي إِلَى جَانِبِ سَرِيرِكِ وَالْكِتَابَ الَّذِي فَوْقَهَا؟ أَيْنَ الْكِتَابُ الْآنَ؟|I’ve opened the loan register. Three children’s books. Two marks recorded for one of them, a crescent and wheat. Remember the books beside your bed and the one on top? Where is the book now?
+الْكِتَابُ فِي الْبَيْتِ.|The book’s at home.|Huda waits with her pen over the address.
!لَا أَعْرِفُ بَعْدُ.|I don’t know yet.|Leave this open. At home, examine the pile by your bed. A camel is on the top cover.

@Huda|بَيْتُ مَنْ؟|Whose house?
+بَيْتِي.|My house.|Basil’s voice from the far end. “I told them.”
!بَيْتُهَا.|Her house.|Who woke up beside that pile of books?

=An entry for Huda|كِتَابُ الْجَمَلِ عِنْدِي فِي بَيْتِي إِلَى جَانِبِ السَّرِيرِ.|The camel book’s at my house beside the bed.
>قَالَتْ هُدَى وَهِيَ تَشْطُبُ كَلِمَةً مِنَ السِّجِلِّ إِنَّ الْكِتَابَ لَمْ يَضِعْ. تَأَخَّرَ فَقَطْ.|Huda crossed a word out of the register. The book wasn’t lost, she said. Only late.
`),gn=I("STO-LIB-4",`
~خُبْزٌ|khubz|bread
~حِبْرٌ|ḥibr|ink
~خَبَرٌ|khabar|news
~نُقْطَةٌ|nuqṭa|dot
~سَطْحٌ|saṭḥ|roof

@Hamid|لَوْ وَصَلْتِ قَبْلَ قَلِيلٍ لَرَأَيْتِ أَوَّلَ رِسَالَةٍ كَتَبْتُهَا مِنْ غَيْرِ أَنْ تُرِيَنِي يُسْرَى كَيْفَ أَبْدَأُ. أَرْبَعَةٌ مِنْ أَصْحَابِ الْمَرْصَدِ يَنْتَظِرُونَ طَعَامَهُمْ. هَلْ تَحْمِلِينَ لَهُمْ مَا طَلَبُوا مِنِّي؟|A little earlier and you’d have seen my first letter without Yusra showing me how to begin. Four of the observers are waiting for supper. Will you carry what they asked me for?
+أَرِنِي مَا كَتَبْتَ أَوَّلًا.|Show me what you wrote first.|He holds the slate out at arm’s length.
+أَيْنَ أَجِدُ سَلَّةً؟|Where can I find a basket?|He empties the chalk out of one.

@Yusra|إِذَا نَظَرْتِ إِلَى اللَّوْحِ رَأَيْتِ خَطًّا جَمِيلًا جِدًّا. طَلَبَ مِنِّي حَامِدٌ أَلَّا أَمَسَّهُ فَوَضَعْتُ يَدَيَّ وَرَاءَ ظَهْرِي. أَتَرَيْنَ نُقْطَةً وَاحِدَةً فَوْقَ الْكَلِمَةِ الْأُولَى أَوْ تَحْتَهَا؟|Look at that beautiful writing. Hamid asked me to leave it alone. My hands are behind my back. Can you see even a single dot above or below the first word?
+لَا أَرَى نُقْطَةً.|I can’t see a dot.|Hamid checks the ledge as if the dots might have fallen off.
!أَرَى ثَلَاثَ نُقَطٍ.|I can see three dots.|Those are the three spaces for the letters. The dots go above and below.

#The order on the slate|إِلَى صَاحِبِ الدُّكَّانِ. نُرِيدُ … لِأَرْبَعَةِ أَشْخَاصٍ. سَاخِنًا إِنْ أَمْكَنَ. سَنَبْقَى عَلَى السَّطْحِ إِلَى طُلُوعِ الْفَجْرِ. فَأَرْسِلْهُ فِي سَلَّةٍ مَعَ حَامِدٍ وَضَعْ تَحْتَهُ قِطْعَةً مِنَ الْقُمَاشِ لِئَلَّا يَبْرُدَ.|To the shopkeeper. We’d like … for four people. Warm if possible. We’ll be on the roof till dawn. Send it in a basket with Hamid. Put a cloth underneath to keep it warm.

@Hamid|أُسْرِعُ أَحْيَانًا فَأَكْتُبُ جِسْمَ الْكَلِمَةِ وَأَتْرُكُ النُّقَطَ إِلَى أَنْ أَفْرُغَ مِنَ السَّطْرِ. وَأَمْسِ نَسِيتُ السَّطْرَ كُلَّهُ. أَتَضَعِينَ لِي النُّقَطَ أَمْ تَنْتَظِرِينَ حَتَّى أَضَعَهَا بِنَفْسِي؟|Sometimes I hurry and write the body of a word, saving the dots till I’ve finished the line. Yesterday I forgot the whole line. Will you add the dots or wait while I do it myself?
+أَضَعُهَا أَنَا.|I’ll put them in.|Yusra lets go of the chalk.
+أَنْتَ تَضَعُهَا وَأَنَا أَنْتَظِرُ.|You put them in. I’ll wait.|Hamid rolls a little piece of chalk between his palms to dry it.
+نَحْمِلُ السَّلَّةَ كَمَا هِيَ.|Let’s carry the basket as it is.|At the first stair something rattles under the cloth. A bottle.

@Yusra|أَقْرَأُ لَكُمَا طَلَبَهُمْ ثَلَاثَ مَرَّاتٍ. نُرِيدُ حِبْرًا. نُرِيدُ خَبَرًا. نُرِيدُ خُبْزًا. فِي كُلِّ مَرَّةٍ أُغَيِّرُ نُقْطَةً وَأَتْرُكُ بَقِيَّةَ السَّطْرِ كَمَا هِيَ. أَيُّ كَلِمَةٍ دَلَّتْكُمَا عَلَى الْجَوَابِ؟|Three readings. We want ink. We want news. We want bread. Each time I change one dot and leave the rest of the line alone. Which word gave you the answer?
+سَاخِنًا.|Warm.|Yusra circles it with a broad line.
!أَرْبَعَةِ.|Four.|Four people could want any of these things. Check the cloth.

@Hamid|أَعْرِفُ الْآنَ لِمَاذَا وَضَعَ صَاحِبُ الدُّكَّانِ زُجَاجَةً عَلَى الْمِنْضَدَةِ حِينَ رَأَى خَطِّي. أَظُنُّهُ رَأَى النُّقْطَةَ الَّتِي تَحْتَ الْبَاءِ فَقَطْ. لَوْ كَانَ قَدْ فَعَلَ ذَلِكَ فَمَاذَا قَرَأَ؟|Now I know why the shopkeeper set out a bottle when he saw my writing. He must have seen only the dot under the bāʾ. What would that have made him read?
+حِبْرٌ.|Ink.|Hamid opens a cupboard and finds the order for the copying room.
!خَبَرٌ.|News.|The first letter of news needs a dot above.

@Yusra|هَذِهِ نُقْطَةٌ فَوْقَ الْحَرْفِ الْأَوَّلِ وَهَذِهِ تَحْتَ الثَّانِي. وَتَرَكْتُ الْحَرْفَ الْأَخِيرَ بِلَا نُقْطَةٍ. هَلْ أَحْمِلُ مَا كَتَبْتُ إِلَى صَاحِبِ الْفُرْنِ أَمْ إِلَى مَنْ يَنْتَظِرُ رِسَالَةً مِنْ بَيْتِهِ؟|A dot above the first letter and one under the second. I’ve left the last one bare. Shall I take this to the baker or someone waiting for a letter from home?
+إِلَى مَنْ يَنْتَظِرُ خَبَرًا.|To someone waiting for news.|A chalk dot rolls off the end of her finger.
!إِلَى الْخَبَّازِ.|To the baker.|Add a dot to the last letter first.

#A note tucked under the cork|إِلَى مَنْ أَرْسَلَ إِلَيْنَا الْحِبْرَ لَيْلَةَ أَمْسِ. بَلَغَنَا سَالِمًا وَقَدْ كَتَبْنَا لَكُمْ بِهِ هَذِهِ الرِّسَالَةَ لِنَشْكُرَكُمْ. أَكَلْنَا التَّمْرَ الَّذِي كَانَ مَعَنَا. هَلْ تَسْتَطِيعُونَ أَنْ تُرْسِلُوا خُبْزًا هَذَا الْمَسَاءَ؟|To whoever sent us ink last night. It arrived safely. We’ve used it to write this letter of thanks. We ate the dates we had with us. Could you send bread this evening?

@Hamid|هَذِهِ رِسَالَةُ الْأَمْسِ! كَانَ لِي يَوْمَئِذٍ صَدِيقٌ كَتَبَ مَعِي وَقَالَ إِنَّهُ سَيُتِمُّ النُّقَطَ. أَمَّا الْيَوْمَ فَلَا أَسْتَطِيعُ أَنْ أَقُولَ ذَلِكَ. أَيُّ شَيْءٍ نَحْمِلُ مَعَ الْخُبْزِ إِنْ احْتَاجُوا إِلَى الْكِتَابَةِ؟|Yesterday’s letter! I had a friend writing with me then who promised to finish the dots. I can’t say that today. What could we take along with the bread in case they need to write?
+نَحْمِلُ الْحِبْرَ أَيْضًا.|Take ink as well.|Hamid ties the bottle outside the food basket.
+نَسْأَلُهُمْ أَوَّلًا.|Ask them first.|He puts the bottle aside and sends a question up the stairs.

@Lamis|قَبْلَ أَنْ تَفْتَحَا السَّلَّةَ دَعَانِي أَقْرَأْ مَا عَلَيْهَا. أَرَى نُقْطَةً فَوْقَ الْخَاءِ وَنُقْطَةً تَحْتَ الْبَاءِ. وَعَلَى الْحَرْفِ الْأَخِيرِ شَيْءٌ صَغِيرٌ. هَلْ هُوَ فُتَاتٌ أَمْ نُقْطَةٌ؟|Before you open the basket let me read the label. A dot above khāʾ and one under bāʾ. Something tiny on the last letter. A crumb or a dot?
+نُقْطَةٌ فَوْقَ الزَّايِ.|A dot over zāy.|Lamis opens the lid. The cloth is warm.
!فُتَاتٌ فَوْقَ الرَّاءِ.|A crumb over rāʾ.|She brushes it. It stays put.

@Lamis|كُنَّا نَحْنُ الْأَرْبَعَةَ نَقْسِمُ التَّمْرَ حِينَ سَمِعْنَا وَقْعَ أَقْدَامِكُمَا. حَانَ وَقْتُ الْعَشَاءِ. وَبَعْدَ الْعَشَاءِ نَحْتَاجُ إِلَى مَنْ يَبْقَى مَعِي وَيَصِفُ لِي مَا يَرَى فِي السَّمَاءِ. مَنْ مِنْكُمَا يَبْقَى؟|We four were sharing dates when we heard your steps. Supper time. Afterwards I need somebody to stay with me and describe the sky. Which of you will stay?
+أَبْقَى مَعَكِ.|I’ll stay.|She opens a second mat under the stars.
+أَرْجِعُ بَعْدَ أَنْ أُعِيدَ السَّلَّةَ.|I’ll return after taking the basket back.|Hamid goes down the stairs with you, counting dots on the label.

@Hamid|قَبْلَ أَنْ أَذْهَبَ سَأَتْرُكُ لَكِ هَذِهِ الْوَرَقَةَ. لَا تَظُنِّي أَنِّي نَسِيتُ النُّقَطَ هَذِهِ الْمَرَّةَ. هَذَا سُؤَالٌ لَكِ. فِي أَيِّ كَلِمَةٍ مِنَ الثَّلَاثِ نَحْتَاجُ إِلَى ثَلَاثِ نُقَطٍ؟|Before I go I’ll leave you this sheet. Don’t think I forgot the dots this time. It’s a test. Which of our three words needs three dots?
+فِي كَلِمَةِ خُبْزٍ.|In the word for bread.|He checks his own copy under the light at the door.
!فِي كَلِمَةِ حِبْرٍ.|In the word for ink.|Ink needs one. Count the marks above as well.

=Another supper label|نُرِيدُ خُبْزًا سَاخِنًا لِأَرْبَعَةِ أَشْخَاصٍ عَلَى السَّطْحِ.|We’d like warm bread for four people on the roof.
>عَدَدْتُ ثَلَاثَ نُقَطٍ عَلَى الْوَرَقَةِ وَأَرْبَعَ قِطَعٍ مِنَ الْخُبْزِ عَلَى الْحَصِيرِ.|I counted three dots on the sheet and four pieces of bread on the mat.
`),bn=I("STO-LIB-5",`
~رَأَيْتُ|raʾaytu|I saw
~لَمْ أَرَ|lam ara|I did not see
~قَبْلَ|qabla|before
~بَعْدَ|baʿda|after
~غَفَوْتُ|ghafawtu|I dozed off

@Lamis|هَلْ رَأَيْتِ سَطْحًا أَوْسَعَ مِنْ هَذَا؟ نَبْسُطُ حَصِيرَيْنِ وَنَنْظُرُ إِلَى السَّمَاءِ. أَنَا أَصِفُ لَكِ مَا أَرَى وَأَنْتِ تَخْتَارِينَ لَهُ وَرَقَةً. عِنْدَنَا أَرْبَعُ وَرَقَاتٍ. مَاذَا تَرَيْنَ فِي أَوَّلِ الْمَسَاءِ؟|Ever seen such a wide roof? We lay out two mats and look up. I’ll describe what I see. Find a card for it. There are four cards. What do you see at the beginning of the evening?
+أَرَى الشَّفَقَ.|I see twilight.|She lays an orange card at your elbow.
!أَرَى ضَوْءَ الْفَجْرِ.|I see dawn light.|The sun has just set. Save that one for morning.

@Lamis|فِي الْأَسْفَلِ عَرَبَةٌ تَمُرُّ أَمَامَ دَارِ الْوَرَقِ. أَسْمَعُ عَجَلَتَيْهَا عَلَى الْحِجَارَةِ وَلَا أَرَاهَا. إِذَا سَأَلَكِ هَانِي غَدًا مَتَى رَأَيْتِ الْعَرَبَةَ فِي الزُّقَاقِ، فَمَا جَوَابُكِ؟|A cart’s going past the paper store below. I hear the wheels on stone but can’t see it. If Hani asks tomorrow when you saw the cart in the lane, what do you tell him?
+سَمِعْتُهَا وَلَمْ أَرَهَا.|I heard it and didn’t see it.|Lamis draws a little ear in the margin.
!رَأَيْتُهَا بَعْدَ الْغُرُوبِ.|I saw it after sunset.|A high wall cuts off the view. What reached you over it?

#Hani’s order for the cards|نَضَعُ صُورَةَ الشَّفَقِ أَوَّلًا وَصُورَةَ الْفَجْرِ أَخِيرًا. وَبَيْنَهُمَا سَاعَتَانِ مِنَ اللَّيْلِ نَرْصُدُ فِيهِمَا الْقَمَرَ. مَنْ فَاتَتْهُ سَاعَةٌ فَلْيَدَعْ مَكَانَهَا خَالِيًا. السَّاعَةُ الَّتِي لَمْ نَرْصُدْهَا لَا نَرْسُمُهَا.|Put twilight first and dawn last. Between them two hours of the night to watch the moon. If you miss an hour, leave its place empty. What we didn’t observe we don’t draw.

@Lamis|مَضَتْ سَاعَةُ الشَّفَقِ وَسَكَتَ مَنْ فِي الشَّارِعِ. إِنْ غَلَبَكِ النَّوْمُ قَبْلَ أَنْ نَرَى الْقَمَرَ فَأَعْطِينِي الْقَلَمَ. وَإِنْ غَلَبَنِي أَنَا فَخُذِيهِ مِنْ يَدِي. هَلْ نَجْعَلُ الْقَلَمَ بَيْنَنَا؟|Twilight’s over. The street has gone quiet. If you get sleepy before we see the moon, pass me the pen. If I do, take it out of my hand. Shall we put it between us?
+نَعَمْ، بَيْنَ الْحَصِيرَيْنِ.|Yes, between the mats.|The pen rolls halfway down a tile and stops against a date stone.
+أَضَعُهُ عِنْدَ رَأْسِي.|I’ll put it by my head.|She reaches out to check she can reach it too.

@Lamis|بَدَأَتِ السَّاعَةُ الْأُولَى مِنْ سَاعَتَيِ الْقَمَرِ. سَمِعْتُ مِنْكِ جَوَابًا عَنْ كُلِّ شَيْءٍ حَتَّى الْآنَ. قُولِي لِي هَلْ مَا زِلْتِ تَنْظُرِينَ مَعِي أَمْ أَدَعُكِ تَسْتَرِيحِينَ؟|It’s the first of our two moon watches. You’ve answered everything so far. Are you still watching with me or shall I let you rest?
+أَنَا مَعَكِ. أَرَى الْقَمَرَ.|I’m with you. I see the moon.|You finish the first night drawing. Lamis puts her head down in the second hour.
+أَسْكُتُ قَلِيلًا.|I’ll be quiet for a moment.|Morning. The first night card is missing. Lamis has left you a drawing from the second hour.

@Hani|صَبَاحُ الْخَيْرِ. لَوْ رَأَيْتُمَا السَّطْحَ مِنْ تَحْتُ لَضَحِكْتُمَا. أَرَى مِنَ النَّافِذَةِ قَدَمَيْنِ وَطَرَفَ حَصِيرٍ وَكِتَابًا مَفْتُوحًا. مَنْ صَاحِبَةُ الْخَطِّ الْمَكْتُوبِ تَحْتَ صُورَةِ الشَّفَقِ؟ هَلْ كُنْتِ هُنَا عِنْدَ الْغُرُوبِ؟|Morning. If you could see the roof from below! From my window I see two feet, the end of a mat and an open book. Whose writing is under the twilight picture? Were you here at sunset?
+نَعَمْ، كُنْتُ هُنَا.|Yes, I was here.|Hani puts a little circle round that first line.
!جِئْتُ بَعْدَ طُلُوعِ الْفَجْرِ.|I came after dawn.|You saw twilight and heard a cart on the cobbles.

@Hani|أَرَاكُمَا قَدْ وَضَعْتُمَا وَرَقَةً بَيْضَاءَ فِي وَسَطِ الصُّوَرِ. اُتْرُكَا فِي مَكَانِ السَّاعَةِ الَّتِي فَاتَتْنَا فَرَاغًا وَاحِدًا. أَمَّا آخِرُ صُورَةٍ فَأَنَا رَسَمْتُهَا عِنْدَ نَافِذَتِي. مَا الَّذِي جَاءَ بَعْدَ اللَّيْلِ؟|A white card among your drawings. Leave one gap for the hour we missed. The last picture’s mine. I drew it at my window. What came after the night?
+ضَوْءُ الْفَجْرِ.|Dawn light.|Hani fits his pale card into the last space.
!شَفَقُ الْمَسَاءِ.|Evening twilight.|That was before the two night watches. Which picture ends the night?

#On the back of the empty card|هَذِهِ وَرَقَةٌ تَامَّةٌ وَإِنْ لَمْ يَكُنْ عَلَيْهَا رَسْمٌ. نَضَعُهَا بَيْنَ أَخَوَاتِهَا وَنُثَبِّتُهَا بِخَيْطٍ حَتَّى لَا تَذْهَبَ بِهَا الرِّيحُ. وَمَنْ جَاءَ بَعْدَنَا يَعْرِفُ أَنَّنَا تَرَكْنَاهَا بَيْضَاءَ عَمْدًا.|This is a complete card even with no drawing. Place it among the others and fasten it with thread against the wind. Whoever comes after us will know we left it blank on purpose.

@Lamis|فِي السِّجِلِّ مَكَانٌ لِاسْمَيْنِ. أَخَافُ أَنْ يَقُولَ مَنْ يَقْرَأُهُ إِنَّنَا نِمْنَا طُولَ اللَّيْلِ. إِنْ وَضَعْتِ اسْمَكِ تَحْتَ السَّاعَتَيْنِ لَمْ يَسْأَلْنَا أَحَدٌ عَنْ تِلْكَ الْوَرَقَةِ. مَاذَا تَكْتُبِينَ؟|There’s space for two names. I’m afraid they’ll think we slept all night. Sign both hours and nobody will ask about the empty card. What do you write?
+أَكْتُبُ مَا رَأَيْتُهُ فَقَطْ.|I write only what I saw.|A short entry. The second pen stays where Lamis can reach it.
+أُوَقِّعُ عَنِ اللَّيْلِ كُلِّهِ.|I sign for the whole night.|Two hours of ink, one drawing. The register will travel to the Palace.
+أَذْكُرُ السَّاعَةَ الَّتِي فَاتَتْنَا.|I mention the hour we missed.|Lamis slips a tiny square of white paper between the two names.

^4:1|Lamis|نِمْتِ قَلِيلًا وَغَلَبَنِي النَّوْمُ أَنَا أَيْضًا. لَمَّا فَتَحْتُ عَيْنَيَّ كُنْتِ تَضَعِينَ يَدَكِ تَحْتَ خَدِّكِ. رَسَمْتُ الْقَمَرَ فِي السَّاعَةِ الثَّانِيَةِ. أَمَامَنَا مَكَانٌ لِاسْمَيْنِ وَرَسْمٌ وَاحِدٌ. مَاذَا تَكْتُبِينَ تَحْتَ اسْمِكِ؟|You fell asleep and so did I. When I opened my eyes you had your hand under your cheek. I drew the moon in the second hour. One drawing, two places for names. What goes under yours?
+أَكْتُبُ مَتَى نِمْتُ.|I say when I slept.|Lamis fills out her part of the card.
+أُوَقِّعُ عَنِ اللَّيْلِ كُلِّهِ.|I sign for the whole night.|Lamis looks at your name under her picture. This will go to the Palace.
+أَكْتُبُ أَنَّنَا نِمْنَا مَعًا.|I say we were both asleep.|She copies your line under her own name.

@Hani|إِذَا جَاءَ مَنْ يَطْلُبُ مِنِّي وَصْفًا لِلسَّمَاءِ فِي السَّاعَةِ الْخَالِيَةِ، هَلْ أَصِفُ لَهُ مَا رَأَيْتُهُ فِي اللَّيْلَةِ الْمَاضِيَةِ أَمْ أُرِيهِ الْوَرَقَةَ الْبَيْضَاءَ وَأَدَعُهُ يَسْأَلُ عَنْهَا؟|If someone asks what the sky looked like in the empty hour, shall I describe the night before or show the blank sheet and let them ask?
+أَرِهِ الْوَرَقَةَ الْبَيْضَاءَ.|Show him the blank sheet.|He ties the sheet into the little book.
!صِفْ لَهُ لَيْلَةً أُخْرَى.|Describe another night.|Would that tell the visitor what happened this time?

@Lamis|سَأُثَبِّتُ هَذِهِ الْأَوْرَاقَ بِنَفْسِي. فِي بَعْضِ اللَّيَالِي تَأْخُذُ الرِّيحُ كُلَّ شَيْءٍ عَلَى السَّطْحِ. لَوْ وَجَدْتِ وَرَقَةً مِنْهَا فِي شَجَرَةٍ هَلْ تَذْكُرِينَ لِي مَكَانَهَا عِنْدَمَا تُعِيدِينَهَا إِلَيَّ؟|I’ll tie the drawings down myself. Some nights the wind takes everything off the roof. If you find one in a tree, will you tell me where it was when you bring it back?
+أَصِفُ لَكِ الْمَكَانَ.|I’ll describe the place.|Lamis shows you where she writes the place and hour on every card.
+أُرِيكِ الْمَكَانَ بِنَفْسِي.|I’ll show you myself.|She draws the outline of a tree beside your name.

@Hani|مَنْ نَظَرَ إِلَى السَّمَاءِ فِي أَوَّلِ الْمَسَاءِ رَأَى لَوْنًا لَا يَرَاهُ عِنْدَ طُلُوعِ الْفَجْرِ. أُرِيدُ سَطْرًا لِمَنْ يَتَعَلَّمُ الْفَرْقَ بَيْنَ قَبْلَ وَبَعْدَ. مَتَى رَأَيْتِ الشَّفَقَ؟|The sky at the start of evening has a colour you won’t see at daybreak. Give a beginner a line to show the difference between before and after. When did you see twilight?
+رَأَيْتُهُ قَبْلَ اللَّيْلِ.|I saw it before nightfall.|Hani leaves a line below the first card.
!رَأَيْتُهُ بَعْدَ الْفَجْرِ.|I saw it after dawn.|Go back to the first of the four pictures.

=For the first drawing|رَأَيْتُ الشَّفَقَ قَبْلَ أَنْ يَحِلَّ اللَّيْلُ.|I saw twilight before night fell.
>بَقِيَتْ لَمِيسُ تَنْظُرُ إِلَى الْوَرَقَةِ الْبَيْضَاءِ. ثُمَّ طَلَبَتْ وَاحِدَةً أُخْرَى لَهَا.|Lamis gazed at the blank sheet for a long time. Then she asked for one of her own.
`),kn=I("STO-LIB-6",`
~رَأَيْتُ|raʾaytu|I saw
~أَخْبَرَنِي|akhbaranī|he told me
~سَيْلٌ|sayl|flood
~مَصْدَرٌ|maṣdar|source
~رَغْوَةٌ|raghwa|foam

@Latif|لَا تَضَعِي ثَوْبَكِ عَلَى هَذَا الصُّنْدُوقِ. فِيهِ مِنْ غُبَارِ الطَّرِيقِ مَا يَكْفِي لِسَدِّ بَابِ الدَّارِ. تَعَالَيْ إِلَى الطَّاوِلَةِ. بَقِيَ مِنْ خَبَرِ الْقَافِلَةِ وَرَقَتَانِ. بِأَيِّهِمَا نَبْدَأُ؟|Don’t leave your coat on that box. It holds enough road dust to block the front door. Come to the table. Two accounts left of the caravan. Where do we start?
+بِالَّتِي عَلَيْهَا اسْمٌ.|The one with a name.|He breaks the oldest seal first.
+بِالَّتِي بِلَا اسْمٍ.|The one without a name.|He gives you the thinner sheet.

@Farah|عِنْدَنَا كَاتِبٌ كَانَ يُصْلِحُ بَابَ الْقَرْيَةِ يَوْمَ وَصَلَتِ الْقَافِلَةُ. وَهُوَ الَّذِي فَتَحَ الْبَابَ لَهَا. كَتَبَ أَنَّهُ عَدَّ ثَلَاثَةَ جِمَالٍ. هَلْ نَعْرِفُ أَيْنَ كَانَ صَاحِبُ هَذَا الْعَدَدِ؟|We have a writer who was mending the village gate when the caravan came. He opened it for them. He wrote that he counted three camels. Do we know where the person behind this number was?
+كَانَ عِنْدَ الْبَابِ.|He was at the gate.|Farah copies “at the gate” beneath the entry.
!لَا نَعْرِفُ مَكَانَهُ.|We don’t know where he was.|What did he mend and open?

#In another hand|بَلَغَ عَدَدُ الْجِمَالِ فِي تِلْكَ الْقَافِلَةِ ثَلَاثِينَ جَمَلًا. وَقِيلَ إِنَّهَا حَمَلَتْ مَعَهَا صَنَادِيقَ مِنَ الْوَرَقِ. وَفِي أَسْفَلِ الصَّفْحَةِ مَكَانٌ لِاسْمِ مَنْ عَدَّهَا. لَمْ يُكْتَبْ فِيهِ شَيْءٌ.|The caravan numbered thirty camels. They’re said to have brought chests of paper. At the foot of the page there’s a place for the name of whoever counted them. It’s empty.

@Latif|عَجِبْتُ لِلصَّنَادِيقِ فِي هَذَا الْخَبَرِ. رَأَيْتُهَا أَنَا فِي السُّوقِ فَأَعْرِفُ مِنْ أَيْنَ جَاءَ ذِكْرُهَا. أَمَّا الْجِمَالُ فَلَمْ أَرَهَا. هَلْ أَعْرِفُ مَنْ صَاحِبُ الثَّلَاثِينَ الَّتِي فِي هَذِهِ الْوَرَقَةِ؟|The boxes caught my attention. I saw them myself in the market, so I know where that part comes from. But I didn’t see the camels. Do I know who gave the number thirty on this sheet?
+لَا، غَابَ اسْمُهُ.|No, the name space is empty.|He leaves a little gap in his register too.
!نَعَمْ، أَنْتَ عَدَدْتَهَا.|Yes, you counted them.|He saw the boxes, not what carried them.

@Farah|جَاءَ شَيْءٌ ثَالِثٌ مِنَ الْوَاحَةِ فِي جَيْبِ خَبَّازٍ. يَقُولُ إِنَّ سَيْلًا عَظِيمًا غَطَّى السُّوقَ وَأَنَّ الْمَاءَ دَخَلَ الْبُيُوتَ. وَيَقُولُ إِنَّهُ كَانَ يَوْمَئِذٍ يَخْبِزُ فِي قَرْيَةٍ أُخْرَى. مَنْ نَسْأَلُ؟|A third report arrived from the Oasis in a baker’s pocket. He says a great flood covered the market and entered the houses. That day, he says, he was baking in a different village. Who shall we ask?
+نَسْأَلُهُ مِمَّنْ سَمِعَ ذَلِكَ.|Ask who told him.|Farah turns the sheet over. A child’s sandal is sketched there.
!لَا حَاجَةَ لَنَا بِسُؤَالٍ.|We don’t need to ask anything.|He was in another village. How did he know?

@Latif|قُلْتُ لِلْخَبَّازِ مَنْ أَخْبَرَكَ؟ فَقَالَ غُلَامٌ أَتَانِي بِنَعْلَيْنِ نَظِيفَتَيْنِ لَا أَثَرَ لِلطِّينِ عَلَيْهِمَا. وَكَانَ الْغُلَامُ يَضْحَكُ وَيَصِفُ لِي لَوْنَ الرَّغْوَةِ. مَا الَّذِي يَلْفِتُ نَظَرَكِ فِي هَذَا الْكَلَامِ؟|I asked the baker who told him. A boy came with perfectly clean sandals, not a speck of mud. He laughed and described the colour of the foam. What catches your attention?
+نَظَافَةُ النَّعْلَيْنِ.|The clean sandals.|Latif makes a small mark under “clean”.
+لَوْنُ الرَّغْوَةِ.|The colour of the foam.|He asks Farah for a report from the soap seller.

@Farah|أَمَامَكِ ثَلَاثَةُ صَنَادِيقَ. فِي الْأَوَّلِ مَا رَآهُ صَاحِبُهُ وَفِي الثَّانِي مَا سَمِعَهُ مِنْ غَيْرِهِ. وَالثَّالِثُ لِمَا نَجْهَلُ مَصْدَرَهُ. فِي أَيِّهَا وَضَعْتِ خَبَرَ السَّيْلِ الَّذِي جَاءَ بِهِ الْخَبَّازُ؟|Three boxes. First what the writer saw. Second what they heard from someone else. Third what has no known source. Which took the baker’s flood report?
+فِي الثَّانِي.|In the second.|She ties the sandal sketch to the report.
!فِي الْأَوَّلِ.|In the first.|The boy may have been there. The baker wasn’t.

#From Rashida’s stall|مِلْءُ قِدْرٍ مِنَ الصَّابُونِ سَالَ فِي النَّافُورَةِ حِينَ تَرَكْتُ الْقِدْرَ لِأَفْتَحَ الْبَابَ. وَقَفَ غُلَامٌ عَلَى الْحَافَّةِ وَغَسَلَ نَعْلَيْهِ. لَمْ أَدْخُلِ الْبُيُوتَ وَلَمْ أَرَ مَاءً عَلَى عَتَبَاتِهَا.|A potful of soap ran into the fountain when I went to open the door. A boy stood on the rim and washed his sandals. I didn’t go into the houses or see water on the steps.

@Latif|لِصَاحِبَةِ الصَّابُونِ مَكَانٌ فِي السِّجِلِّ. وَلَكِ أَنْتِ مَكَانٌ آخَرُ. قُلْتِ لِي إِنَّكِ كُنْتِ تَعُدِّينَ السِّلَالَ عِنْدَ بَابِ الْمَخْزَنِ فِي ذَلِكَ الصَّبَاحِ. فَمَاذَا تَشْهَدِينَ أَنَّهُ جَرَى فِي السُّوقِ؟|There’s a place in the register for the soap seller. Another for you. You told me you were counting baskets at the storehouse door that morning. What can you testify happened at the market?
+كُنْتُ فِي الْبَسَاتِينِ. لَمْ أَرَ شَيْئًا.|I was in the groves. I saw nothing.|A short line, placed carefully next to your name.
+سَمِعْتُ خَبَرَ الصَّابُونِ مِنْ رَشِيدَةَ.|I have Rashida’s account of the soap.|He records her name next to yours.
+رَأَيْتُ السَّيْلَ.|I saw the flood.|Latif takes out a ruler, delighted to have an eyewitness. Now he wants a depth.

@Latif|عِنْدَنَا عَلَى الْجِدَارِ خَطٌّ لِكُلِّ سَيْلٍ وُصِفَ لَنَا. إِذَا قَالَ أَحَدٌ إِنَّهُ رَأَى الْمَاءَ سَأَلْتُهُ إِلَى أَيْنَ بَلَغَ. مَا الَّذِي أَسْتَطِيعُ أَنْ أَرْسُمَهُ الْيَوْمَ مِنْ غَيْرِ أَنْ أَزِيدَ شَيْئًا عَلَى الْخَبَرِ؟|A line on the wall for each flood reported. When somebody says they saw water I ask how high. What can I draw today without adding something of my own?
+لَا أَعْرِفُ عُمْقَ الْمَاءِ.|I don’t know the depth.|He puts the ruler down. Your entry has no depth mark.
!اُرْسُمْ خَطًّا عِنْدَ رَأْسِي.|Draw a line level with my head.|He draws it in chalk, then asks when you left the baskets. You can still take it back.

@Farah|جَمِيلٌ أَنْ نَعْرِفَ أَنَّ رَشِيدَةَ رَأَتِ الْغُلَامَ. وَلَكِنَّ هَذَا لَا يُخْبِرُنَا بِمَا كَانَ فِي بَيْتِ جَارِهَا. إِذَا أَرَدْنَا أَنْ نَعْرِفَ مَا كَانَ خَلْفَ الْبَابِ فَإِلَى مَنْ نَكْتُبُ؟|Useful that Rashida saw the boy. That doesn’t tell us what was in her neighbour’s house. To find out what happened behind the door, who should we write to?
+إِلَى مَنْ كَانَ فِي الْبَيْتِ.|To whoever was in the house.|She addresses a question to the household.
!إِلَى بَائِعِ الْوَرَقِ.|To the paper seller.|Who could see inside the house?

@Latif|وَصَلَ مَعَ الْخَبَّازِ خَبَرٌ عَنْ سَيْلٍ وَوَصَلَ مَعَ رَشِيدَةَ خَبَرٌ عَنْ صَابُونٍ. لَا أَرْمِي الْوَرَقَةَ الْقَدِيمَةَ كُلَّمَا جَاءَتْ وَرَقَةٌ جَدِيدَةٌ. أَيْنَ نَجْعَلُ اسْمَ صَاحِبِ كُلِّ خَبَرٍ إِذَا جَمَعْنَاهُمَا؟|The baker brought a report of a flood and Rashida one of soap. I don’t throw the old sheet away each time a new one arrives. Where do we put each person’s name when we join the accounts?
+بِجَانِبِ خَبَرِهِ.|Beside that person’s report.|He leaves one more line under the word “flood”.
!نَتْرُكُ اسْمَيْهِمَا.|Leave both names off.|The next reader would have to start looking for them again.

=The source line|أَخْبَرَنِي الْخَبَّازُ وَلَمْ أَرَ السَّيْلَ بِنَفْسِي.|The baker told me. I didn’t see the flood myself.
>رَجَعَ لَطِيفٌ إِلَى الصُّنْدُوقِ الْأَوَّلِ وَنَفَضَ عَنْهُ الْغُبَارَ. ظَهَرَ تَحْتَهُ اسْمٌ.|Latif went back to the first box and brushed the dust off. A name appeared.
`),In=I("MAS-LIB",`
~حِبْرٌ|ḥibr|ink
~خُبْزٌ|khubz|bread
~خَبَرٌ|khabar|news
~شَكْلٌ|shakl|shape
~سَنَةٌ|sana|a year

@Ilyas|تَعَالَيْ إِلَى الضَّوْءِ. لَا أَفْتَحُ هَذِهِ الرِّسَالَةَ إِلَّا عِنْدَ النَّافِذَةِ. مِنْ هُنَا أَرَى مَكَانَ النُّقْطَةِ وَإِنْ ذَهَبَ لَوْنُهَا. أَمَعَكِ وَقْتٌ لِثَلَاثِ كَلِمَاتٍ يَا صَاحِبَةَ السَّلَّةِ؟|Come to the light. I only open this letter by the window. From here I can see where a dot was even when the colour’s gone. Have you time for three words, basket girl?
+نَبْدَأُ بِوَاحِدَةٍ.|Let’s start with one.|He draws a scrap of cloth across the lower lines.
+أَرِنِي الثَّلَاثَ مَعًا.|Show me all three together.|Three identical shapes peep out from the folds.

@Ilyas|كُنْتُ أَظُنُّ فِي أَوَّلِ الْأَمْرِ أَنَّهَا كَلِمَةٌ وَاحِدَةٌ تَكَرَّرَتْ ثَلَاثَ مَرَّاتٍ. ثُمَّ جَرَّبْتُ أَنْ أَقْرَأَ السُّطُورَ كُلَّهَا بِهَا فَضَحِكَ لَطِيفٌ فِي الْغُرْفَةِ الْأُخْرَى. مَاذَا نَقْرَأُ مَعَ الْكَلِمَةِ؟|At first I thought one word came three times. I read all the lines that way and Latif burst out laughing in the next room. What should we read along with each word?
+مَا قَبْلَهَا وَمَا بَعْدَهَا.|What comes before and after.|He frees a finger’s width on either side.
!أَوَّلَ حَرْفٍ فَقَطْ.|Just the first letter.|All three first letters look alike till the dots go back.

#The first fold|أَكْتُبُ إِلَيْكِ مِنْ مَكَانِي إِلَى جَانِبِ النَّافِذَةِ. أَعْطَتْنِي صَاحِبَتِي هَذَا الْقَلَمَ وَقَدْ وَعَدْتُهَا أَنْ أُتِمَّ الصَّفْحَةَ قَبْلَ أَنْ تَرْجِعَ. وَلَكِنْ لَمْ يَبْقَ لِي … وَالصَّفْحَةُ لَمْ تَتِمَّ.|I’m writing to you from my place by the window. My friend gave me this pen. I promised to finish the page before she got back. But I have no … left and the page is unfinished.

@Ilyas|أَخَذْتُ الْقَلَمَ الْقَدِيمَ مِنْ صُنْدُوقِهَا وَجَرَّبْتُهُ عَلَى وَرَقَةٍ نَظِيفَةٍ. مَرَّ عَلَيْهَا كَمَا تَرَيْنَ وَلَمْ يَتْرُكْ أَثَرًا. إِلَى أَيِّ إِنَاءٍ أَمُدُّ يَدِي لِأَكْتُبَ بِهِ؟|I took the old pen from her box and tried it on clean paper. It ran across without a trace. Which container should I reach for so I can write?
+إِلَى زُجَاجَةِ الْحِبْرِ.|The bottle of ink.|A blue line gathers at the end of the pen.
!إِلَى سَلَّةِ الْخُبْزِ.|The bread basket.|“No bread left and the page unfinished.” He likes the sound of it. But the pen still leaves no trace.

@Ilyas|نَقُولُ حِبْرٌ. تَحْتَ الْبَاءِ نُقْطَةٌ. أَخْبِرِينِي عَنِ الْحَرْفِ الْأَوَّلِ فِي هَذِهِ الْكَلِمَةِ. هَلْ أَضَعُ فَوْقَهُ نُقْطَةً مِثْلَ النُّقْطَةِ الَّتِي فَوْقَ الْخَاءِ فِي خَبَرٍ أَمْ أَتْرُكُهُ خَالِيًا؟|We say ḥibr. One dot below the bāʾ. What about the first letter? Do I add a dot like the one over the khāʾ of khabar or leave it bare?
+اُتْرُكْهُ خَالِيًا.|Leave it bare.|He holds his pen still in the air.
!ضَعْ نُقْطَةً.|Add a dot.|He reads “news” instead of “ink”. The pen’s still dry.

@Ilyas|حَدَّثَتْنِي صَاحِبَةُ هَذَا الْقَلَمِ أَنَّ جَارَتَهَا كَانَتْ تَعْرِفُ كَلِمَةً وَاحِدَةً مِنْ شَكْلِهَا. لَمْ تَكُنْ تَعْرِفُ أَسْمَاءَ الْحُرُوفِ. لَوْ رَأَتِ السَّطْرَ الْأَوَّلَ هَلْ تَعْرِفُ مَا تَحْتَاجُ إِلَيْهِ صَاحِبَتُهُ؟|The pen’s owner told me her neighbour knew one word by its shape. She didn’t know the names of letters. Would she have known what the writer needed by looking at the first line?
+رُبَّمَا قَرَأَتْهَا كَلِمَةً أُخْرَى.|She might have read it as another word.|He draws out a second piece of paper.
!لَا بُدَّ أَنَّهَا عَرَفَتِ الْحِبْرَ.|She must have recognised ink.|A familiar shape can be more than one thing.

#The second fold|تَعْرِفُ جَارَتِي كَلِمَةً وَاحِدَةً مِنْ شَكْلِهَا. نَظَرَتْ فِي وَرَقَتِي فَخَرَجَتْ وَجَاءَتْنِي بِشَيْءٍ مَلْفُوفٍ فِي ثَوْبِهَا. كَانَ … سَاخِنًا بَعْدُ. قَسَمْتُهُ نِصْفَيْنِ وَأَعْطَيْتُهَا نِصْفًا. وَفِي الْمَسَاءِ أَخَذْتُهَا إِلَى الْمَكْتَبَةِ.|My neighbour knows one word by its shape. She looked at my paper, left and came back with something wrapped in her coat. The … was still warm. I broke it in two and gave her half. That evening I took her to the Library.

@Ilyas|إِذَا جَعَلْتُ فِي مَكَانِ الْفَرَاغِ الثَّانِي حِبْرًا صَارَتِ الْمَرْأَةُ الْمِسْكِينَةُ تَحْمِلُ حِبْرًا سَاخِنًا فِي ثَوْبِهَا. أَكْتُبُ ذَلِكَ لِصَاحِبِي لَطِيفٍ فَيَضْحَكُ غَدًا أَمْ عِنْدَكِ شَيْءٌ يُقْسَمُ نِصْفَيْنِ؟|Ink in the second gap leaves the poor woman carrying hot ink in her coat. Shall I write that down for Latif to enjoy tomorrow or have you something you can break in two?
+عِنْدِي رَغِيفٌ.|I have a loaf.|The old man breaks it the way she did.
!عِنْدِي خَبَرٌ.|I have news.|“The news was still warm. She gave her half.” He asks what happened to the other half.

@Ilyas|وَآخِرُ شَيْءٍ فِي الرِّسَالَةِ هَذَا السَّطْرُ. لَا خَبَرَ مِنَ الْبَيْتِ. أَمَامَكِ ثَلَاثَةُ أَشْيَاءَ. لِكُلِّ سَطْرٍ مِنْهَا شَيْءٌ. ضَعِي كُلَّ وَاحِدٍ فِي مَكَانِهِ. لِمَ تَرَكْتِ الْكِيسَ الْفَارِغَ لِلسَّطْرِ الْأَخِيرِ؟|The last thing in the letter is this line. No news from home. You have three objects, one for each line. Set them down in order. Why leave the empty letter bag for the last line?
+لِأَنَّهَا تَنْتَظِرُ خَبَرًا.|Because she’s waiting for news.|The three things sit in a row. Ilyas takes the bag onto his lap.
!لِأَنَّهَا تَنْتَظِرُ خُبْزًا.|Because she’s waiting for bread.|She’s had half a loaf. What normally comes in a courier’s bag?

@Ilyas|لَا خَبَرَ مِنَ الْبَيْتِ. لَقَدْ قَرَأْتُ هَذَا السَّطْرَ كَثِيرًا وَكُنْتُ كُلَّ مَرَّةٍ أَضَعُ بَعْدَهُ نُقْطَةً بِقَلَمِي فِي الْهَوَاءِ. هَلْ تَعْنِي هَذِهِ الْعِبَارَةُ أَنَّ أَهْلَهَا لَمْ يَكْتُبُوا إِلَيْهَا؟|No news from home. I’ve read it so often. I always put a full stop after it with my pen in the air. Does it mean her family never wrote?
+لَا نَعْرِفُ. لَمْ يَصِلْهَا خَبَرٌ.|We don’t know. No news reached her.|He leaves the pen hanging over the empty line.
!نَعَمْ، لَمْ يَكْتُبُوا قَطُّ.|Yes. They never wrote.|A letter might have gone to the wrong place.

@Ilyas|أَخْبَرَتْنِي صَاحِبَةُ الرِّسَالَةِ يَوْمَ رَحَلَتْ أَنَّهَا كَتَبَتْ إِلَى أُخْتِهَا فِي الصَّبَاحِ وَانْتَظَرَتْ عَادِلًا إِلَى الْمَسَاءِ. أَحْتَاجُ إِلَى سَطْرٍ صَادِقٍ فِي السِّجِلِّ. مَاذَا رَأَيْتُ بِعَيْنِي مِنْ ذَلِكَ؟|The day she left, the writer told me she’d written to her sister in the morning and waited for Adil till evening. I need an honest entry. What did I see with my own eyes?
+سَمِعْتَ ذَلِكَ مِنْهَا.|You heard it from her.|He puts “She told me” at the head of the entry.
!رَأَيْتَهَا تَكْتُبُ.|You watched her write.|He was downstairs when she says she wrote.

@Ilyas|أَرِيدُ أَنْ أَحْفَظَ الْكَلِمَاتِ الثَّلَاثَ مَعَ هَذِهِ الرِّسَالَةِ. إِذَا ضَاعَتِ النُّقَطُ بَعْدَ عِشْرِينَ سَنَةً أُخْرَى فَسَيَحْتَاجُ الْقَارِئُ إِلَى شَيْءٍ غَيْرِهَا. مَاذَا نَضَعُ إِلَى جَانِبِ كَلِمَةِ الْحِبْرِ؟|I’d like to keep all three words with the letter. If the dots vanish again in twenty years, a reader will need something else. What can go beside the word for ink?
+نَضَعُ قَلَمًا.|Set down a pen.|He slips the old pen through a loop of string.
+نَكْتُبُ كَلِمَةَ زُجَاجَةٍ.|Write “bottle”.|A second word joins the first in the margin.

@Ilyas|وَإِذَا قَرَأَ شَخْصٌ فِي السَّطْرِ الثَّانِي كَلِمَةَ خَبَرٍ مَكَانَ خُبْزٍ فَسَتَنْقُصُهُ نُقْطَةٌ وَاحِدَةٌ. لَا تَقُولِي لَهُ الْجَوَابَ. دُلِّيهِ عَلَى الْحَرْفِ الَّذِي يَحْتَاجُ إِلَى النُّقْطَةِ. أَيْنَ هُوَ؟|If somebody reads news for bread in the second line they’ll be short of a single dot. Don’t give the answer away. Show where that dot should go.
+فَوْقَ الْحَرْفِ الْأَخِيرِ.|Above the last letter.|He taps the end of the word with a dry pen.
!تَحْتَ الْحَرْفِ الْوَسَطِ.|Below the middle letter.|That dot belongs to both words.

@Ilyas|لَوْ كُنْتُ مَكَانَ تِلْكَ الْجَارَةِ لَأَخَذْتُ الرَّغِيفَ وَالزُّجَاجَةَ مَعًا لِأَسْلَمَ مِنَ الْخَطَإِ. فَمَنْ كَانَ يَسْتَطِيعُ أَنْ يَحْمِلَ الشَّيْءَ الثَّالِثَ فِي كِيسِهِ مِنَ الْبَيْتِ؟|In her neighbour’s place I’d have taken both loaf and bottle to be safe. Who could have brought the third thing in a bag from home?
+عَادِلٌ حَامِلُ الرَّسَائِلِ.|Adil the courier.|He knots the top of the empty bag.
!حَامِدٌ صَاحِبُ اللَّوْحِ.|Hamid with his slate.|Hamid writes supper orders. Who carries letters?

@Ilyas|لِوَاحِدَةٍ مِنْ هَاتَيْنِ الْمَرْأَتَيْنِ مَكْتَبٌ فِي الْقَصْرِ الْيَوْمَ. أَمَّا الْأُخْرَى فَلَمْ يَصِلْنِي عَنْهَا خَبَرٌ. هَلْ تَرَيْنَ عَلَى طَرَفِ الْوَرَقَةِ شَيْئًا يَجْعَلُكِ تُفَكِّرِينَ فِي بَيْتِكِ؟|One of those women has a desk at the Palace now. I’ve heard nothing of the other. Do you see anything on the paper’s edge that makes you think of home?
+أَرَى سُنْبُلَةَ قَمْحٍ.|I see an ear of wheat.|The dent matches the one on the underside of a loaf.
+أَحْتَاجُ إِلَى شَيْءٍ آخَرَ.|I need something more.|He wraps the old pen up carefully and waits for your next visit.

@Ilyas|سَأَضَعُ هَذَا الْكِتَابَ فِي يَدِكِ. لِقَاسِمٍ فِي السُّوقِ سُؤَالٌ عَنِ الْوَرَقِ وَعِنْدِي جَوَابٌ لَهُ. تَخْرُجُ الْعَرَبَةُ بَعْدَ الشَّايِ وَإِنْ فَاتَتْكِ فَالَّتِي تَلِيهَا بَعْدَ الشَّايِ أَيْضًا. لِمَنْ تَأْخُذِينَ هَذَا الْكِتَابَ؟|Take this letter. Qasim in the market has a question about paper. Here’s my answer. The cart goes after tea. If you miss it the next one goes after tea too. Who will you take this to?
+إِلَى قَاسِمٍ فِي السُّوقِ.|To Qasim in the market.|He writes the name on the fold.
!إِلَى عَادِلٍ فِي الْمَكْتَبَةِ.|To Adil in the Library.|Adil isn’t going this way. Whose question did Ilyas answer?

@Ilyas|اِنْتَظِرِي. قَبْلَ أَنْ تَذْهَبِي دَعِي لِي أَثَرًا مِنْ خَطِّ يَدِكِ. إِنْ قَالَ لَطِيفٌ غَدًا إِنَّنِي وَضَعْتُ النُّقَطَ عَلَى هَوَايَ فَسَأُرِيهِ ذَلِكَ السَّطْرَ. مَاذَا صَنَعْتِ الْيَوْمَ بِالرِّسَالَةِ؟|Wait. Leave me some of your handwriting. If Latif says tomorrow I put dots wherever I pleased I’ll show him that line. What did you do with the letter today?
+قَرَأْتُهَا وَصَحَّحْتُهَا.|I read it and put it right.|He makes space for all three words under your line.
!كَتَبْتُهَا كُلَّهَا.|I wrote the whole thing.|The letter was here before you were born. What did you put back?

=Under the old letter|قَرَأْتُ الرِّسَالَةَ وَصَحَّحْتُ مَا فِيهَا مِنَ النُّقَطِ.|I read the letter and put its dots right.
>رَأَيْتُ عَلَى عَتَبَةِ الْبَابِ رَغِيفًا وَزُجَاجَةً وَكِيسًا فَارِغًا. وَرَاءَ كُلِّ شَيْءٍ مِنْهَا سَنَةٌ مِنْ حَيَاةِ امْرَأَةٍ.|Bread, a bottle and an empty bag on the step. A year of a woman’s life behind them.
`),vn=I("STO-MKT-1",`
~مِيزَانٌ|mīzān|a balance or scales
~خَمِيرَةٌ|khamīra|bread leaven
~ظِلٌّ|ẓill|shade
~بَحْرٌ|baḥr|sea
~أَعِدْ|aʿid|repeat, to one man
~جَرَّةٌ|jarra|a jar

@Iman|عِنْدِي لَكِ شَيْءٌ وَصَلَ فِي الصَّبَاحِ. تَعَالَيْ فَانْظُرِي إِلَى الْمِيزَانِ. فِي كِفَّةٍ جَرَّةٌ صَغِيرَةٌ وَفِي الْأُخْرَى أَرْبَعُ قِطَعٍ مِنَ النُّحَاسِ. لَا تَزِيدُ إِحْدَاهُمَا عَلَى الْأُخْرَى. كَمْ قِطْعَةً أَضَعُ لَوْ أَعَدْنَا الْوَزْنَ؟|Something came for you this morning. Look at the balance. A jar in one pan, four brass weights in the other. They’re exactly level. How many weights would you like if we try again?
+أَرْبَعَ قِطَعٍ.|Four weights.|Iman takes the jar off, wipes the brass and replaces it.
!خَمْسَ قِطَعٍ.|Five weights.|That brings one pan down with a clatter. The other flies up. The porters step back.

@Qasim|مُنْذُ سَاعَةٍ كَانَ الثَّوْبُ عَلَى فَمِ الْجَرَّةِ مَشْدُودًا. وَالْآنَ قَامَ فَوْقَهَا مِثْلَ قُبَّعَةِ عَادِلٍ. لَمْ يَتَغَيَّرِ الْوَزْنُ. أُحِبُّ أَنْ تَبْقَى دَفَاتِرِي نَظِيفَةً. أَيْنَ نَضَعُ الْجَرَّةَ حَتَّى نَقْرَأَ الرُّقْعَةَ؟|An hour ago the cloth was stretched over the mouth. Now it stands up like Adil’s hat. The weight hasn’t changed. I do like a clean register. Where can I put it while we read the tag?
+دَعْهَا فِي الظِّلِّ مَعِي.|Leave it with me in the shade.|There’s a wheaten mark on the clay. Someone has wrapped the spoon separately.
+عَلَى رَفِّكَ.|On your shelf.|He clears a place above the register. A small hat appears on the jar.
+أُغْلِقُهَا بِإِحْكَامٍ.|I’ll fasten it tight.|In the night the cover leaps off. Qasim takes a sticky register to the bakery.

#In Khadija’s hand|هَذِهِ خَمِيرَةُ خُبْزٍ لِلُبَابَةَ عِنْدَ الْبَحْرِ. أَطْعِمْهَا كُلَّ صَبَاحٍ. ضَعْهَا فِي الظِّلِّ. لَا تُحْكِمْ إِغْلَاقَهَا. وَهَذِهِ مِلْعَقَتُهَا فِي الثَّوْبِ الصَّغِيرِ. كُنْتُ أَحْمِلُهَا فِي جَيْبِي يَوْمَ كُنْتُ أَعْجِنُ مَعَ أُمِّكَ.|Bread leaven for Lubaba by the sea. Feed it every morning. Keep it in the shade. Never shut it tight. Here’s the spoon, in its little cloth. I carried it in my pocket when I used to knead dough with your mother.

@Adil|لَا تَضْحَكِي. خَدِيجَةُ نَفْسُهَا أَخَذَتْ قُبَّعَتِي مِنْ فَوْقِ رَأْسِي وَأَرَتْنِي مَا أَفْعَلُ بِهَا فِي الطَّرِيقِ. أَنَا أُمَثِّلُ لَكِ الْأَفْعَالَ وَأَنْتِ تَقُولِينَ الْكَلِمَاتِ. أَرْفَعُ الْمِلْعَقَةَ. مَتَى أُطْعِمُهَا؟|Don’t laugh. Khadija herself took the hat off my head and showed me what to do on the road. I’ll do the actions and you supply the words. I lift the spoon. When do I feed it?
+كُلَّ صَبَاحٍ.|Every morning.|He offers a spoonful of air to his hat.
!هَذَا الصَّبَاحَ.|This morning.|Tomorrow the hat will still be hungry.

@Adil|وَالْآنَ أَرُدُّ الْقُبَّعَةَ إِلَى رَأْسِي وَأَقِفُ حَتَّى يَصِيرَ ظِلِّي عَلَى الْجَرَّةِ. وَإِذَا جَاءَتِ الرِّيحُ وَحَرَّكَتِ الثَّوْبَ عَنْ فَمِهَا هَلْ أَشُدُّهُ شَدًّا لَا يَمُرُّ مِنْهُ هَوَاءٌ؟|Now the hat’s back on my head. I stand so my shadow falls on the jar. If the wind lifts the cloth, should I pull it closed so no air gets in?
+لَا تُحْكِمْ إِغْلَاقَهَا.|Don’t close it tight.|He tips his hat to you and leaves it crooked.
!شُدَّهُ جَيِّدًا.|Fasten it well.|Qasim moves the register out of reach.

@Iman|ثَلَاثَةٌ ذَاهِبُونَ إِلَى السَّاحِلِ. مَظْهَرٌ عَنِ الْيَسَارِ يَعْرِفُ الطَّرِيقَ. وَرِضًا فِي الْوَسَطِ لَا يَقُولُ لَا لِأَحَدٍ. وَمُنَوَّرٌ عَلَى الْيَمِينِ لَمْ يَنْطِقْ بِكَلِمَةٍ مُنْذُ الْفَطُورِ. إِلَى مَنْ تَتَوَجَّهِينَ؟|Three men are going to the coast. Mazhar on the left knows the road. Rida in the middle can’t say no to anyone. Munawar on the right hasn’t spoken since breakfast. Who gets the instructions?
+إِلَى مَظْهَرٍ.|Mazhar.|He uncaps his pen. Every word counts.
+إِلَى رِضًا.|Rida.|He’s already offering to carry everybody’s bags.
+إِلَى مُنَوَّرٍ.|Munawar.|He moves his basket out of your way.

@Mazhar|أَعْطِينِي الْمِلْعَقَةَ إِذَنْ. سَأُطْعِمُهَا فِي الصَّبَاحِ حِينَ أَصِلُ إِلَى الْقَرْيَةِ. وَأَضَعُهَا فِي ظِلِّ الْعَرَبَةِ. وَلَا أَشُدُّ الثَّوْبَ عَلَيْهَا. هَذَا عَمَلِي غَدًا. وَمَاذَا أَصْنَعُ فِي صَبَاحِ الْيَوْمِ الَّذِي بَعْدَهُ؟|Give me the spoon. I’ll feed it in the morning when I reach the village. I’ll keep it in the cart’s shadow and leave the cloth loose. That’s tomorrow. What about the morning after?
+أَطْعِمْهَا كُلَّ صَبَاحٍ.|Feed it every morning.|He circles one word twice.
+سَأَتْرُكُهَا لِسَنَاءَ.|I’ll leave it with Sanaa.|She sets the forty plates out while Mazhar gets ready to leave.
!سَتَكْفِيهَا مَرَّةٌ.|Once will be enough.|Khadija wrote a word that means more than once. Find it.
^5:1|Rida|آخُذُ الْجَرَّةَ وَأُطْعِمُهَا كُلَّ صَبَاحٍ وَأَضَعُهَا فِي ظِلِّ شَجَرَةٍ حِينَ أَنْزِلُ وَأَتْرُكُ لِلْهَوَاءِ مَكَانًا وَأُعْطِي كُلَّ جَائِعٍ مِلْعَقَةً صَغِيرَةً مِنْهَا. أَتَرَيْنَ أَنْ أَحْمِلَ مَعِي مِلْعَقَةً كَبِيرَةً؟|I’ll feed it every morning and put it in a tree’s shade at each stop and leave room for air and give a spoonful to every hungry traveller. Do you think I ought to take a bigger spoon?
+دَعْهَا كُلَّهَا لِلُبَابَةَ.|Keep it all for Lubaba.|He promises to share his own provisions instead.
+دَعْهَا عِنْدَ سَنَاءَ لِلْخُبْزِ.|Leave it with Sanaa to bake with.|Rida takes the good news straight to the forty guests.
!لَا مَكَانَ لِلْهَوَاءِ.|No room for air.|There were three things on the tag. He added a fourth.
^5:2|Munawar and Adil|نَعَمْ. قَالَهَا مُنَوَّرٌ وَسَكَتَ. فَقَالَ عَادِلٌ لَقَدْ جَلَسْنَا هُنَا مُنْذُ الصَّبَاحِ وَلَمْ نَسْمَعْ مِنْهُ غَيْرَ هَذِهِ الْكَلِمَةِ. هَلْ فَهِمَ مَا قُلْتِ لَهُ أَمْ أَنَّهُ أَرَادَ أَنْ نَبْتَعِدَ عَنْ سَلَّتِهِ قَلِيلًا؟|Yes. Munawar fell silent. Adil said it was the first word anybody had heard from him all morning. Had he understood, or did he want us to step away from his basket?
+أَعِدْ مِنْ فَضْلِكَ.|Repeat, please.|He gives you all three instructions and adds a spot under his mast.
+سَأَسْأَلُ سَنَاءَ.|I’ll ask Sanaa.|She takes the spoon. Munawar hands her the cloth.
!نَعَمْ.|Yes.|Adil says yes too. We still don’t know what the boatman heard.

#One line under the knot|كَتَبَ عَادِلٌ أَنَّهُ حَضَرَ عِنْدَ تَسْلِيمِ الْمِلْعَقَةِ وَأَنَّ صَاحِبَةَ الْجَرَّةِ تَسْكُنُ عِنْدَ الْبَحْرِ. أَرَادَ أَنْ يَكْتُبَ اسْمَ بَيْتِهَا فَلَمْ يَجِدْ فِي الرِّسَالَةِ مَا يَدُلُّهُ عَلَيْهِ. فَتَرَكَ بَعْدَ اسْمِهَا فَرَاغًا.|Adil witnessed the handing over of the spoon. The owner of the jar lives by the sea. He wanted to put down her house but there was nothing to go on in the note. He left a space after her name.

@Qasim|هَذِهِ لُبَابَةُ الَّتِي تَخْبِزُ فِي شَهْرِ الشِّتَاءِ لِمَنْ يَنْتَظِرُ الْمَرَاكِبَ. كُنْتُ أَعْرِفُ بَابَ دَارِهَا حِينَ كَانَ فِي الْمِينَاءِ سَبْعَةُ أَبْوَابٍ. الْيَوْمَ لَا أَعْرِفُهُ. أَيْنَ نَبْحَثُ عَنْهَا؟|This is the Lubaba who bakes in winter for people waiting for boats. I knew her door when the harbour had seven doors. Today I can’t pick it out. Where should we look?
+عِنْدَ الْبَحْرِ.|By the sea.|He writes the two words and stops.
!عِنْدَ فُرْنِ فَاطِمَةَ.|At Fatima’s oven.|The dough began in the Oasis. The baker is waiting elsewhere.

@Adil|عِنْدِي فِي هَذِهِ الْحَقِيبَةِ جَوَابٌ لِمَازِنٍ. وَأَرَى فِي وَجْهِكِ سُؤَالًا عَنْ أُمِّهِ. هَلْ كَانَ يُرِيدُ فِعْلًا أَنْ تَبْقَى بَعِيدَةً عَنْهُ أَمْ خَافَ عَلَيْهَا طُولَ الطَّرِيقِ؟|Here in my bag I have an answer for Mazin. I see you’re wondering about his mother. Did he want her to stay away or was he worried about the journey?
+خَافَ عَلَيْهَا مِنَ التَّعَبِ.|He was afraid she’d tire herself.|He rests the bag against his knee and asks what you think she wrote.
+مَا الَّذِي قَالَتْهُ لَكَ؟|What did she say to you?|She asked when the next cart leaves for the Library.

@Iman|لَمْ يَبْقَ فِي كِفَّةِ الْمِيزَانِ إِلَّا أَثَرٌ مِنَ الدَّقِيقِ وَفِي الْأُخْرَى أَرْبَعُ قِطَعٍ. قَالَ لِي فَتًى إِنَّ الْجَرَّةَ ثَقُلَتْ حِينَ ارْتَفَعَ الثَّوْبُ. كُنْتِ مَعِي. هَلْ رَأَيْتِ ذَلِكَ؟|A little flour left in one pan. Four brass weights in the other. A boy said the jar got heavier when the cloth rose. You were here. Did you see that?
+بَقِيَ وَزْنُهَا كَمَا كَانَ.|The weight stayed the same.|She ties a knot for you to remember the jar by.
!زَادَ الْوَزْنُ.|It weighed more.|Did you add a fifth weight?

@Adil|لَنْ أُعَلِّقَ الْوَرَقَةَ عَلَى الْجَرَّةِ. آخِرُ وَرَقَةٍ وَضَعْتُهَا عَلَى جَرَّةٍ أَكَلَتْهَا مَاعِزٌ عِنْدَ الْبَابِ. اُكْتُبِي لِي اسْمَ صَاحِبَتِهَا وَالْمَكَانَ فِي سَطْرٍ أَحْفَظُهُ. لِمَنْ هَذِهِ الْجَرَّةُ؟|I won’t hang this paper on a jar. A goat at the gate ate the last one. Write a line I can learn by heart. Who is the jar for?
+لِلُبَابَةَ عِنْدَ الْبَحْرِ.|Lubaba by the sea.|He repeats the line twice without looking.
!لِخَدِيجَةَ فِي الْوَاحَةِ.|Khadija in the Oasis.|That’s the hand on the label. Look for the person it names.

=A label for the journey|هَذِهِ الْجَرَّةُ لِلُبَابَةَ عِنْدَ الْبَحْرِ.|This jar is for Lubaba by the sea.
>ذَهَبَتِ الْجَرَّةُ وَبَقِيَتِ الْعُقْدَةُ فِي خَيْطِي. وَسَارَ عَادِلٌ فِي السُّوقِ بِلَا قُبَّعَةٍ.|The jar went. The knot stayed on my thread. Adil walked through the market without a hat.
`),Tn=I("STO-MKT-2",`
~عَدَسٌ|ʿadas|lentils
~فُولٌ|fūl|fava beans
~الْيَوْمَ|al-yawm|today
~أَبَدًا|abadan|ever or never
~ضَيْفٌ|ḍayf|a guest
~لَوْحٌ|lawḥ|a board

@Sanaa|لِي أَرْبَعُونَ ضَيْفًا. هَذَا عَدَدُ مَنْ قَالَ إِنَّهُ سَيَأْتِي. وَأَمَّا مَنْ سَيَأْتِي مَعَهُ فَلَمْ أَعُدَّهُ بَعْدُ. عِنْدِي مِنَ الْأَرُزِّ مَا يَكْفِي وَمِنَ الْعَدَسِ هَذِهِ الْحَبَّةُ فِي يَدِي. إِلَى مَنْ نَذْهَبُ؟|Forty guests. That’s the number who told me they were coming. I haven’t counted the people coming with them. Plenty of rice. For lentils, I have this one here in my hand. Where do we start?
+نَسْأَلُ بَشِيرًا.|Ask Bashir.|A boy by the counter tells you he can get the answer in one breath.
+نَنْظُرُ فِي دُكَّانِ هَارُونَ.|Look in Harun’s shop.|A boy by the door says you’ll need a word from Bashir. Nobody says why.

@Bashir|لَا عَدَسَ عِنْدِي الْيَوْمَ. لَا، وَلَا حَبَّةٌ. سَلِي الرَّجُلَ الَّذِي وَضَعَ اسْمَهُ عَلَى نِصْفِ اللَّوْحِ وَتَرَكَ لِي النِّصْفَ الْآخَرَ. وَإِيَّاكِ أَنْ تَقُولِي لَهُ إِنَّنِي أَرْسَلْتُكِ. مَتَى قُلْتُ لَكِ إِنَّنِي لَا أَمْلِكُ الْعَدَسَ؟|No lentils today, not one. Ask the man who put his name on half the sign and left me the other half. Don’t tell him I sent you. When did I say I had no lentils?
+الْيَوْمَ.|Today.|He puts his finger across his lips. The boy has already run off to tell Harun.
!أَبَدًا.|Never.|Bashir points out that you bought some last week.

#On the grocer’s wrapping paper|إِلَى مَنْ عِنْدَهُ فُولٌ. نَحْتَاجُ فِي الْمَطْبَخِ إِلَى مَا يَكْفِي أَرْبَعِينَ شَخْصًا. إِنْ لَمْ يَكُنْ عِنْدَكَ عَدَسٌ فَابْعَثْ إِلَيْنَا بِالْفُولِ الْيَوْمَ. وَأَرْسِلْ مَعَهُ الْكِيسَ الْفَارِغَ الَّذِي تَرَكْتُهُ عِنْدَكَ فِي الشِّتَاءِ.|To whoever has beans. The kitchen needs enough for forty. If you have no lentils, send us fava beans today. Send the empty sack I left with you in winter too.

@Bashir|إِنْ حَاوَلْتِ أَنْ تَحْمِلِي هَذِهِ الْوَرَقَةَ فَسَتَأْخُذُهَا الرِّيحُ. وَبَيْنَ دُكَّانِي وَبَابِهِ ثَلَاثُونَ خُطْوَةً فَقَطْ. قُولِي لَهُ هَذِهِ الْجُمْلَةَ. نُرِيدُ فُولًا الْيَوْمَ. هَلْ تَسْتَطِيعِينَ أَنْ تَحْفَظِيهَا إِلَى آخِرِ الطَّرِيقِ؟|The wind would take the paper. It’s only thirty steps between us. Say this to him. We need beans today. Can you carry a sentence that far?
+سَأَحْمِلُ كَلَامَكَ.|I’ll carry your words.|He counts the first three steps for you.
+قُلْهَا لِي مَرَّةً أُخْرَى.|Tell me one more time.|He counts the three words on your palm before you set off.

@Harun|قِفِي بَعِيدًا قَلِيلًا لِأَرَى مَنْ يَقِفُ عِنْدَ الْبَابِ الْآخَرِ. رَأَيْتُهُ يُحَرِّكُ شَفَتَيْهِ وَأَنْتِ تَعُدِّينَ خُطُوَاتِكِ. مَنْ قَالَ لَكِ إِنِّي لَا أَبِيعُ إِلَّا لِمَنْ يَجِيءُ بِكَلَامِهِ؟ مَاذَا تُرِيدُونَ؟|Stand to one side so I can see who’s at the other door. He moved his lips all the way across with you. Who told you I only sell to people carrying his messages? What do you need?
+نُرِيدُ فُولًا الْيَوْمَ.|We need beans today.|Three words, unchanged. Harun opens the biggest bin.
+مِنْ فَضْلِكَ، نَحْتَاجُ إِلَى شَيْءٍ مِنَ الْفُولِ.|Please, we could use some beans.|Harun says it can’t have been Bashir who said please. A lid comes up.
+لَا نُرِيدُ فُولَكَ أَبَدًا.|We never want your beans.|Harun comes out. Bashir comes out. They stop six steps apart.

@Harun|قَالَ لِي فِي الشِّتَاءِ خُذْ نِصْفَ اللَّوْحِ وَاذْهَبْ. فَأَخَذْتُهُ وَفَتَحْتُ هَذَا الدُّكَّانَ. وَالْآنَ لَا يَطْلُبُ شَيْئًا إِلَّا عَنْ طَرِيقِ شَخْصٍ ثَالِثٍ. تَرَيْنَ مَا كُتِبَ فَوْقَ بَابِي. بِأَيِّ حَرْفٍ يَبْدَأُ؟|He told me last winter to take half the sign and go. I did. Now he always has to ask a third person for what he wants. Look at the writing over my door. What letter does it begin with?
+بِالْوَاوِ.|With wāw.|He says the whole sign aloud. “And Harun.”
!بِالْهَاءِ.|With hāʾ.|That’s where his name starts. There’s one more letter before it.
^4:2|Harun and Bashir|أَقَالَ لَكِ هَذَا الرَّجُلُ إِنَّهُ لَا يُرِيدُ مِنِّي شَيْئًا أَبَدًا؟ إِنَّهُ يَطْلُبُ كُلَّ يَوْمٍ شَيْئًا! وَصَاحَ بَشِيرٌ مِنْ مَكَانِهِ أَنَا أَطْلُبُ كِيسِي. إِنَّ اسْمِي مَكْتُوبٌ عَلَيْهِ. وَمَاذَا كَانَ مَكْتُوبًا قَبْلَ اسْمِ هَارُونَ عَلَى لَوْحِنَا؟|Did this man really say he never wants anything? He asks for something every day! Bashir shouts back that he wants his sack. It has his name on it. And what used to come before Harun’s name on their sign?
+وَاوٌ.|A wāw.|Bashir points to the letter. Harun comes close enough to see it.
!هَاءٌ.|A hāʾ.|It joined the two names together. Try the one-letter word for “and”.

#Both halves of the sign|بَشِيرٌ وَهَارُونُ. وَتَحْتَ الْكَلِمَتَيْنِ فِي خَطٍّ صَغِيرٍ جِدًّا نَحْمِلُ إِلَى بَيْتِكَ مَا تَشْتَرِي مِنَّا. مَنْ لَمْ يَجِدْ أَحَدَنَا فِي الدُّكَّانِ فَلْيَسْأَلْ عَنْهُ صَاحِبَهُ فَإِنَّهُ يَعْرِفُ أَيْنَ هُوَ.|Bashir and Harun. In tiny writing below, “We carry your purchases home. If you can’t find one of us, ask his partner. He’ll know where he is.”

@Harun|هَذَا صُنْدُوقُ الْعَدَسِ وَهُوَ فَارِغٌ إِلَّا مِنْ آخِرِ حَفْنَةٍ فِي الزَّاوِيَةِ. كُنْتُ أُبْقِيهَا لِرَجُلٍ يُحِبُّ أَنْ يُلْقِيَهَا فِي قِدْرِ الْفُولِ. وَهَذَا كِيسُهُ. هَلْ تَذْكُرِينَ لَهُ أَمْرَ الْعَدَسِ؟|Here’s the empty lentil bin, except for a handful in the corner. I save it for a man who likes to put a handful in with his beans. That’s his sack. Will you tell him about the lentils?
+أَقُولُ لَهُ إِنَّكَ حَفِظْتَهَا لَهُ.|I’ll say you kept them for him.|Harun folds a scrap of paper round the lentils and writes both names on it.
+لَا أَذْكُرُهَا.|I won’t mention them.|Harun adds the handful to Sanaa’s sack himself.

@Bashir|قُلْتُ لَهُ يَوْمَ غَابَ أَخِي خُذْ نِصْفَ اللَّوْحِ وَاذْهَبْ إِلَى بَيْتِهِ. كَانَ السَّقْفُ يَسْقُطُ. مَا كُنْتُ أَعْرِفُ أَنَّهُ لَمْ يَسْمَعْ آخِرَ جُمْلَتِي. لِمَاذَا أَخَذَ اللَّوْحَ فِي ظَنِّكِ؟|When my brother was away I said take half the board and go to his house. His roof was coming down. I didn’t know Harun had missed the end of my sentence. What did he think I meant?
+ظَنَّ أَنَّكَ تُرِيدُ أَنْ يَذْهَبَ.|He thought you wanted him gone.|Bashir tries saying his sentence and stopping there.
!عَرَفَ أَنَّكَ تَقْصِدُ السَّقْفَ.|He knew you meant the roof.|Then why has he spent a year with half a sign?

@Sanaa|الْقِدْرُ مَمْلُوءَةٌ. أَعْدَدْتُ لَكِ طَبَقَيْنِ لِأَنَّكِ قَطَعْتِ السَّاحَةَ مَرَّتَيْنِ. إِنْ أَكَلْتِ طَبَقًا وَاحِدًا فَقَطْ فَلِمَنْ نَحْمِلُ الثَّانِيَ؟ عِنْدِي مِلْعَقَتَانِ صَغِيرَتَانِ إِنْ كُنْتِ تُرِيدِينَ أَنْ يَجْلِسَ اثْنَانِ عِنْدَ طَبَقٍ وَاحِدٍ.|The pot’s full. Two plates for you. You crossed the square twice. If you only want one, who’s the second for? I have two little spoons if you want two people to share a plate.
+نَضَعُهُ بَيْنَ الشَّرِيكَيْنِ.|Set it between the partners.|They come to the middle and sit with the plate between them.
+نَتْرُكُهُ لِضَيْفٍ آخَرَ.|Leave it for another guest.|The forty-first guest is already at the door.

@Sanaa|نَظَرَ بَشِيرٌ فِي طَبَقِهِ وَقَالَ إِنَّهُ يَعْرِفُ مَنْ وَضَعَ آخِرَ حَفْنَةٍ فِي الْقِدْرِ. وَأَنَا أَعْرِفُ مَا فِي الْكِيسِ الْفَارِغِ. وَرَقَةٌ لَكَاتِبَيْنِ. مَاذَا نَكْتُبُ فِي أَعْلَى الْوَرَقَةِ؟|Bashir knew who’d put the last handful in the pot. I know what’s in the empty sack. A sheet for two writers. What do we put at the top?
+بَشِيرٌ وَهَارُونُ.|Bashir and Harun.|She dips the pen twice so there’s plenty of ink left for the second name.
!بَشِيرٌ أَوْ هَارُونُ.|Bashir or Harun.|Both names are going on it, with the same letter that joined them before.

@Harun|أَيْنَ الْكِيسُ الْآنَ؟ وَضَعْتُهُ عِنْدَ الْبِئْرِ ثُمَّ رَأَيْتُكِ تَحْمِلِينَهُ إِلَى الْمَطْبَخِ. هَلْ أَعَدْتِهِ إِلَى مَكَانِهِ؟ أُرِيدُ أَنْ أَكْتُبَ مَكَانَهُ عَلَى الْوَرَقَةِ لِئَلَّا يَطْلُبَهُ بَشِيرٌ سَنَةً أُخْرَى.|Where’s the sack? I saw you take it from the well to the kitchen. Did you take it back? I want to put its whereabouts on the paper so Bashir won’t have to ask for another year.
+هُوَ عِنْدَ الْبِئْرِ الْآنَ.|It’s by the well now.|Harun heads for the well. Bashir is there looking for it with his pen.
+أَحْمِلُهُ إِلَيْهِ بِنَفْسِي.|I’ll take it to him myself.|After a few steps the two men take a corner each.

=Two names|هَذَا كِيسُ بَشِيرٍ وَهَارُونَ عِنْدَ الْبِئْرِ.|This sack by the well belongs to Bashir and Harun.
>وَجَدْتُ فِي الْغَدِ ثَلَاثَ مَلَاعِقَ فِي طَبَقِي. مَا عَرَفْتُ مَنْ وَضَعَ الثَّالِثَةَ.|Three spoons on my plate next day. I never found out who put the third one there.
`),Sn=I("STO-MKT-3",`
~مِسْمَارٌ|mismār|nail
~حَدِيدٌ|ḥadīd|iron
~رُقْعَةٌ|ruqʿa|a patch
~مِقْبَضٌ|miqbaḍ|a handle
~طِينٌ|ṭīn|clay
~مِطْرَقَةٌ|miṭraqa|a hammer

@Nabil|جَرَّةٌ فِي جَانِبِهَا شَقٌّ وَمِطْرَقَةٌ انْكَسَرَ مِقْبَضُهَا وَثَوْبٌ مَثْقُوبٌ. وَعَدْتُ أَصْحَابَهَا أَنْ يَجِدُوهَا صَالِحَةً عِنْدَ الْمَسَاءِ. كُلُّ صَانِعٍ يَحْتَاجُ إِلَى شَيْءٍ مِنْ صَاحِبِهِ وَلَا يَسْتَطِيعُ أَنْ يَتْرُكَ مَكَانَهُ. أَتَذْهَبِينَ إِلَيْهِمْ؟|One cracked jar, one broken hammer handle and a hole in a garment. I said all three would be ready tonight. Each maker needs something from another and nobody can leave the bench. Can you go?
+أَبْدَأُ مِنْ عِنْدِ سَلْمَى.|I’ll start at Salma’s.|Nabil rubs the cloth with one thumb as though that might close the hole.
+أُرِيدُ أَنْ أَعْرِفَ أَوَّلًا مَنْ يَنْتَظِرُ.|Tell me who’s waiting first.|The baker wants his jar. A mother wants a clean garment before her son wakes. The hammer is Nabil’s.

@Salma|لَا تَمُدِّي يَدَكِ إِلَى يَدِي. إِنْ سَلَّمْتُ عَلَيْكِ صَارَ لَكِ كُفٌّ مِنْ طِينٍ. أُرِيدُ رُقْعَةَ قُمَاشٍ لِأَمْسَحَ بِهَا مَكَانَ الشَّقِّ. لَا أَقْدِرُ أَنْ أَكْتُبَ طَلَبِي. مِمَّنْ تَأْتِينَنِي بِهَا؟|Don’t shake my hand or you’ll have one made of clay. I need a cloth patch to wipe the crack with. I can’t write my request. Who can give you that?
+مِنْ هُدَى.|Huda.|Salma calls out the last word. Huda puts a finger to her lips.
!مِنْ إِدْرِيسَ.|Idris.|He has a little cloth. It’s covered in black dust.

#Huda’s writing|طِفْلٌ نَائِمٌ بَيْنَ الثِّيَابِ عِنْدِي. إِنْ نَادَيْتِنِي اسْتَيْقَظَ. خُذِي الرُّقْعَةَ الَّتِي عَلَى الْمَقْعَدِ. وَأَحْتَاجُ أَنَا إِلَى مِسْمَارٍ مِنْ حَدِيدٍ لِلَّوْحِ الَّذِي أُعَلِّقُ عَلَيْهِ الْخُيُوطَ. أَشِيرِي إِلَيْهِ إِنْ وَجَدْتِهِ.|A child’s asleep in the mending. If you call me he’ll wake. Take the patch on the seat. I need an iron nail for the board where I hang the thread. Point to it if you find one.

@Huda’s second note|رَفَعَ إِدْرِيسُ مِطْرَقَتَهُ الْآنَ. لَنْ يَسْمَعَ صَوْتَكِ وَهُوَ يَعْمَلُ. إِنْ كَانَ عِنْدَكِ مِسْمَارٌ صَغِيرٌ فَضَعِيهِ عَلَى الْحَصِيرِ. إِنْ لَمْ يَكُنْ عِنْدَكِ وَاحِدٌ فَسَلِي أَحَدَ جَارَيَّ. أَيَّهُمَا تَسْأَلِينَ؟|Idris has his hammer up. He won’t hear you while he’s working. If you have a nail put it on the mat. If you don’t, ask one of my neighbours. Which one?
+أَسْأَلُ إِدْرِيسَ.|Ask Idris.|He points to a row of iron nails and taps the place where his own note should be.
+أَسْأَلُ سَلْمَى.|Ask Salma.|Salma makes you a fine little nail. A thin seam of clay still joins it to the bench.

@Idris|بَيْنَ كُلِّ ضَرْبَتَيْنِ كَلِمَةٌ. مِقْبَضٌ. ضَرْبَةٌ. مِنْ. ضَرْبَةٌ. طِينٍ. وَإِنْ أَرَدْتِ أَنْ أَقِفَ فَارْفَعِي إِصْبَعًا وَاحِدًا. أَنْتَظِرُ هَذَا الشَّيْءَ لِغِطَاءِ إِنَاءٍ جَدِيدٍ عِنْدِي. مَا الَّذِي فَهِمْتِهِ مِنْ كَلَامِي؟|One word between each pair of blows. Handle. Blow. Of. Blow. Clay. Raise a finger if you want me to stop. I’m waiting for this for a lid on a new pot of mine. What did you get?
+تُرِيدُ مِقْبَضًا مِنْ طِينٍ.|A clay handle.|He wipes his forehead with his sleeve. The new wooden hammer handle is already on the bench.
!تُرِيدُ مِقْبَضًا لِلْمِطْرَقَةِ مِنْ طِينٍ.|A clay handle for the hammer.|For a lid, says Idris. The handle for the hammer is olive wood.

@Salma|هَذَا مِقْبَضُ الْغِطَاءِ. أَخَذْتُهُ مِنَ الْفُرْنِ أَمْسِ. أَعْطِينِي قِطْعَةَ الْقُمَاشِ. وَخُذِي لِهُدَى الْمِسْمَارَ الَّذِي لَا يَنْكَسِرُ إِذَا أَصَابَتْهُ ضَرْبَةٌ. أَيَّ شَيْءٍ مِنْ هَذِهِ الْأَشْيَاءِ يَبْقَى مَعِي؟|Here’s the lid handle. It came out of my kiln yesterday. Give me the cloth. Take Huda the nail that won’t break at the first blow. Which of these stays with me?
+الرُّقْعَةُ.|The patch.|She wipes the crack. Even the pale threads have gone red.
!الْمِسْمَارُ.|The nail.|Huda’s thread board is leaning against the wall.

@Idris|نَظَرَتْ هُدَى إِلَيَّ وَأَشَارَتْ إِلَى الصَّغِيرِ فِي حِجْرِهَا. وَضَعْتُ الْمِطْرَقَةَ وَبَقِيتُ سَاكِتًا. إِذَا أَعْطَتْكِ الرُّقْعَةَ فَأَعْطِيهَا هَذَا الْمِسْمَارَ وَاسْأَلِيهَا إِنْ كَانَ يَكْفِيهَا. كَيْفَ تَسْأَلِينَهَا؟|Huda pointed at the little one in her lap. I put down the hammer and stayed quiet. Take her this nail for the cloth and ask if it’s big enough. How do you ask?
+أَكْتُبُ لَهَا سُؤَالِي.|I write her a question.|She has a pencil behind each ear. You take one.
+أُرِيهَا الْمِسْمَارَ وَأَنْتَظِرُ.|Show her the nail and wait.|She nods and lifts her head towards a message on the wall.
!أُصِيحُ بِالسُّؤَالِ.|Shout the question.|Huda lifts one finger. The hammer stays on the bench.

#Huda, on the back of the order|وَاحِدٌ يَكْفِي. سَأُتِمُّ الْعَمَلَ عِنْدَمَا تَرْجِعُ أُمُّ الطِّفْلِ لِتَأْخُذَهُ. إِنْ سَأَلَ نَبِيلٌ فَقُولِي لَهُ إِنَّ الثَّوْبَ لَنْ يَكُونَ جَاهِزًا قَبْلَ الْعَشَاءِ إِلَّا إِذَا جَلَسَ هُوَ وَوَضَعَ الصَّغِيرَ فِي حِجْرِهِ.|One is enough. I’ll finish when his mother comes to take him. If Nabil asks, the garment won’t be ready before supper unless he sits here with the baby in his lap.

@Nabil|يَقُولُ الْخَبَّازُ إِنَّ جَرَّتَهُ لَا بُدَّ أَنْ تَكُونَ بِجَانِبِ الْفُرْنِ عِنْدَ الْفَجْرِ. وَأَنَا أَرْجُو أَنْ أَجِدَ مِطْرَقَتِي قَبْلَ أَنْ يُغْلِقَ إِدْرِيسُ الْبَابَ. هَلْ عِنْدَكِ خَبَرٌ عَنِ الثَّوْبِ؟|The baker has to have his jar by the oven at dawn. I’m hoping for my hammer before Idris shuts up shop. Heard anything about the garment?
+سَيَتَأَخَّرُ إِلَى مَا بَعْدَ الْعَشَاءِ.|It’ll be late. After supper.|Nabil sits cross-legged as soon as he sees Huda’s paper.
+أَتَرَكْتَ مَكَانًا لِطِفْلٍ فِي حِجْرِكَ؟|Room for a baby in your lap?|The empty lap fills before you reach the end of your question.
+أَنْتَظِرُ قَلِيلًا قَبْلَ أَنْ أُخْبِرَكَ.|I’ll wait a little before I tell you.|He goes all the way round the yard looking for his hammer.

@Huda|جَاءَتْ أُمُّهُ. لِي أَنْ أَتَكَلَّمَ الْآنَ. أَتَصَدِّقِينَ أَنَّهُ يَنَامُ تَحْتَ ضَرَبَاتِ الْمِطْرَقَةِ وَيَفْتَحُ عَيْنَيْهِ إِذَا سَمِعَ صَوْتِي؟ هَا هُوَ الثَّوْبُ. أَيْنَ كَانَ الثُّقْبُ فِيهِ قَبْلَ أَنْ أُصْلِحَهُ؟|His mother’s here. I can talk. Would you believe he sleeps through every hammer blow but opens his eyes at the sound of my voice? Here’s the garment. Where was the hole before I mended it?
+لَا أَرَى لَهُ أَثَرًا.|I can’t see a trace.|She folds it so the repaired part is right on top.
!مَا زَالَ فِي وَسَطِهِ.|It’s still in the middle.|That little ring is stitched. Try putting a finger through it.

@Salma|لِي فِي هَذَا الرَّفِّ مِسْمَارٌ مِنْ طِينٍ صَنَعْتُهُ لِأَرَى إِنْ كَانَتْ يَدِي تَقْدِرُ عَلَى شَيْءٍ صَغِيرٍ إِلَى هَذَا الْحَدِّ. لَنْ يَثْبُتَ فِي جِدَارٍ. أَتُحِبِّينَ أَنْ تَأْخُذِيهِ مَعَكِ؟|I made a nail out of clay to see whether I could get my fingers to do something that small. It won’t hold anything on a wall. Would you like it?
+أَحْمِلُهُ مَعِي.|I’ll take it with me.|She wraps it in a corner of clean cloth for the road.
+دَعِيهِ عَلَى الرَّفِّ.|Leave it on the shelf.|Salma sets it beside the smallest cup she’s ever made.

@Nabil|مَضَى وَقْتُ الْعَشَاءِ وَبَقِيَ عِنْدَنَا طَبَقٌ وَاحِدٌ وَثَلَاثَةُ أَشْيَاءَ فِي انْتِظَارِ أَصْحَابِهَا. أَشِيرِي لِي إِلَى الشَّيْءِ الَّذِي كَانَ سَبَبًا فِي سُكُوتِ الْحَيِّ كُلِّهِ حِينَ نَامَ الصَّغِيرُ. مَا اسْمُهُ؟|It’s past supper. One plate left and three things waiting for their owners. Point to the thing that fell silent when the little one slept. What’s its name?
+الْمِطْرَقَةُ.|The hammer.|He cuts the last loaf on the plate into three. Then he sees you and cuts it into six.
!الْجَرَّةُ.|The jar.|The thing that spoke with each blow.

=What Huda needed|طَلَبَتْ هُدَى مِسْمَارًا صَغِيرًا مِنْ حَدِيدٍ.|Huda asked for a small iron nail.
>لَمَّا وَضَعَ إِدْرِيسُ مِطْرَقَتَهُ عِنْدَ الْبَابِ سَمِعْنَا طَرْقًا خَفِيفًا. كَانَ الطِّفْلُ يَضْرِبُ الْبَابَ بِمِلْعَقَةٍ.|When Idris laid the hammer by the door we heard a soft tapping. It was the baby, knocking on the door with a spoon.
`),Hn=I("STO-MKT-4",`
~حِسَابٌ|ḥisāb|an account or bill
~دِرْهَمٌ|dirham|a dirham
~زِيَادَةٌ|ziyāda|an extra amount
~دَفَعَ|dafaʿa|he paid
~خَطَأٌ|khaṭaʾ|a mistake

@Adnan|أَعْرِفُ هَذَا الرَّقَمَ. رَأَيْنَاهُ مَعًا عِنْدَ الصَّرَّافِ. عِشْرُونَ دِرْهَمًا. كُنْتُ أَظُنُّ أَنَّ الْخَطَأَ فِي حِسَابٍ وَاحِدٍ. ثُمَّ جَاءَنِي كَمَالٌ يَفْخَرُ بِأَنَّهُ اشْتَرَى أَرْبَعَ جِرَارٍ بِهَذَا الثَّمَنِ. أَتَرَيْنَ الْجِرَارَ عَلَى الطَّاوِلَةِ؟|I know that number. We saw it at the exchange. Twenty dirhams. I thought the mistake was on one bill. Then Kamal came to boast he’d bought four jars for that price. Can you see them?
+أَرَاهَا أَمَامِي.|Right here.|An open purse stands beside each jar.
+أُرِيدُ أَنْ أَعُدَّهَا مَعَكَ.|Count them with me.|Adnan sets them out four fingers apart. A perfect row.

@Adnan|فَتَحْتُ لِكُلِّ جَرَّةٍ كِيسًا وَجَعَلْتُ فِيهِ خَمْسَةَ دَرَاهِمَ. بَقِيَتْ يَدِي فَارِغَةً. ثُمَّ قَالَتْ لِي سَلْمَى إِنَّ ثَمَنَ الْجَرَّةِ أَرْبَعَةُ دَرَاهِمَ. كَمْ دِرْهَمًا أُخْرِجُ مِنْ كُلِّ كِيسٍ؟|I opened a purse per jar and put five dirhams in each. Nothing left. Then Salma said each jar was four. How many do I take out of each purse?
+أَخْرِجْ دِرْهَمًا وَاحِدًا.|Take one dirham.|He puts an empty strip of paper beside you to wrap the extra coins in.
!أَخْرِجْ أَرْبَعَةً.|Take four.|That leaves just one dirham for a whole jar.

#Salma’s bill|بِعْتُ أَرْبَعَ جِرَارٍ. لِكُلِّ جَرَّةٍ غِطَاءٌ مِنَ الْخَشَبِ يَأْخُذُهُ الْمُشْتَرِي مَعَهَا. ثَمَنُ الْجَرَّةِ وَالْغِطَاءِ مَعًا أَرْبَعَةُ دَرَاهِمَ. وَقَعَ غِطَاءٌ عِنْدَ بَابِ الدُّكَّانِ فَجَاءَ بِهِ وَلَدٌ صَغِيرٌ إِلَى الْبَائِعِ.|I sold four jars. Each has a wooden lid that goes with it. Four dirhams for jar and lid together. One lid fell off at the door. A little boy brought it back to the seller.

@Adnan|اُتْرُكِي لَهَا أَرْبَعَةً فِي كُلِّ كِيسٍ وَاجْمَعِي الزِّيَادَةَ عَلَى الْوَرَقَةِ. لَيْسَ عَلَيْكِ أَنْ تَقُولِي شَيْئًا إِذَا صَعُبَ عَلَيْكِ شَرْحُ الْأَمْرِ. دَعِي الدَّرَاهِمَ تَتَكَلَّمُ. وَمَا الَّذِي سَتَقُولُهُ إِذَا عَدَدْنَاهَا؟|Leave Salma four in each purse. Put what’s over on the paper. If the explanation’s difficult let the coins do the talking. What will they say when we count them?
+أَرْبَعَةُ دَرَاهِمَ.|Four dirhams.|Four small circles sit on the paper. Heavier together than you expected.
!خَمْسَةُ دَرَاهِمَ.|Five dirhams.|You took one from each purse. How many purses?

@Kamal|أَتَرَيْنَ الْجِرَارَ؟ اشْتَرَيْتُهَا بِمَا لَا تَشْتَرِينَ بِهِ جَرَّتَيْنِ فِي غَيْرِ هَذِهِ السُّوقِ. قَطَعْتُ الصَّحْرَاءَ أَرْبَعِينَ مَرَّةً وَلَمْ يَغْلِبْنِي فِي حِسَابٍ أَحَدٌ. قُولِي لِصَاحِبِكِ مَا بَقِيَ لِسَلْمَى مِنْ نَقْدِي.|Like the jars? You couldn’t get two for that price anywhere else. Forty desert crossings. Nobody’s ever beaten me in a reckoning. Tell your friend what Salma’s keeping from my payment.
+سِتَّةَ عَشَرَ دِرْهَمًا.|Sixteen dirhams.|He wrinkles the corner of the bill between two fingers.
!عِشْرِينَ دِرْهَمًا.|Twenty dirhams.|That’s what Kamal gave. Count what stayed in the four purses.

@Adnan|اِخْفِضِي صَوْتَكِ قَلِيلًا. إِنْ قُلْتُ لَهُ إِنَّهُ أَخْطَأَ فِي الْعَدِّ سَمِعَنِي مَنْ فِي السَّاحَةِ كُلُّهُمْ. وَإِنْ سَكَتُّ بَقِيَتْ هَذِهِ الدَّرَاهِمُ فِي يَدِي إِلَى الصَّبَاحِ. مَا رَأْيُكِ فِي طَرِيقَةِ رَدِّهَا؟|Keep your voice down. Tell him he counted wrong and everybody in the square will hear. Say nothing and I’ll be holding these till morning. What do you think we should do with them?
+أُرِيهِ الْحِسَابَ بَيْنِي وَبَيْنَهُ.|Show him the bill in private.|Adnan sends the customers to the other counter. Kamal bends over the paper.
+أَقُولُ لَهُ هُنَا إِنَّهُ دَفَعَ أَكْثَرَ مِمَّا عَلَيْهِ.|Tell him here he paid too much.|Three heads appear over the door and one underneath the counter.
+أَضَعُهَا مَعَ طَلَبِهِ الْقَادِمِ.|Put them in his next order.|Adnan tears a little slit in the wrapping and puts the four coins inside.
+أُبْقِيهَا عِنْدِي.|Keep them with me.|Adnan says nothing and writes the date and your name down. The coins remain owed to Kamal.

@Kamal|هَلْ فِي هَذِهِ الْوَرَقَةِ شَيْءٌ لَمْ أَرَهُ؟ إِنَّ عَيْنِي تَقَعُ عَلَى الْعَدَدِ قَبْلَ أَنْ أَقْرَأَ اسْمَ الْبَائِعِ. يَبْدُو لِي أَنَّكِ تُرِيدِينَ أَنْ تُخْبِرِينِي بِشَيْءٍ. أَيْنَ الْخَطَأُ؟|Something on this sheet escape me? I always notice the figure before the name of the seller. You seem to have something to tell me. Where’s the mistake?
+هُنَاكَ خَطَأٌ فِي الْحِسَابِ.|There’s a mistake in the bill.|He checks it with a fingernail and puts four coins into his sleeve. You’re the only person who sees.
!فِي ثَمَنِ الْغِطَاءِ.|In the price of the lid.|Salma didn’t charge separately for the lid.
^5:1|Kamal|أَنَا أَدْفَعُ أَكْثَرَ مِمَّا عَلَيَّ؟ أَبَدًا! أَيْنَ الْوَلَدُ الَّذِي رَدَّ غِطَاءَ الْجَرَّةِ إِلَى سَلْمَى؟ هَذِهِ الدَّرَاهِمُ لَهُ جَزَاءً لَهُ عَلَى أَمَانَتِهِ. هَلْ يَدُلُّنِي أَحَدٌ مِنْكُمْ عَلَيْهِ قَبْلَ أَنْ أَخْرُجَ مِنَ السُّوقِ؟|I paid too much? Never! Where’s the boy who gave Salma back the lid? These coins are a reward for his honesty. Could somebody point him out before I leave the market?
+هُوَ تَحْتَ الطَّاوِلَةِ.|Under the counter.|The boy emerges. On his way home he buys a goat. Half the square hears about it before Kamal reaches the gate.
!هُوَ الَّذِي بَاعَكَ الْجِرَارَ.|He sold you the jars.|Salma made and sold them. Someone smaller turned up at the counter.
^5:2|Adnan|الطَّلَبُ الْقَادِمُ ذَاهِبٌ إِلَى الْمِينَاءِ وَفِيهِ جَرَّةٌ وَاحِدَةٌ فَقَطْ. لَوْ سَمِعَ كَمَالٌ صَوْتَ الدَّرَاهِمِ دَاخِلَ الْجَرَّةِ لَظَنَّ أَنَّهَا قَدِ انْكَسَرَتْ. أَنَضَعُ مَعَهَا رُقْعَةً فِيهَا سَبَبُ رَدِّ الْمَالِ؟|His next order is one jar for the harbour. If Kamal hears coins rattling inside he’ll think the jar’s broken. Shall we put a note with them explaining why we’re returning the money?
+نَكْتُبُ أَنَّ فِي الْحِسَابِ خَطَأً.|Say there’s a mistake in the bill.|Adnan tucks the folded note under the lid.
!نَكْتُبُ أَنَّ فِي الْجَرَّةِ شَقًّا.|Say the jar has a crack.|The rattle of coins would be quite enough to worry him.
^5:3|Adnan|عِنْدِي فِي الدَّفْتَرِ مَكَانٌ لِاسْمِ مَنْ حَمَلَ الدَّرَاهِمَ وَمَكَانٌ لِاسْمِ صَاحِبِهَا. كَتَبْتُ اسْمَكِ فِي الْمَكَانِ الْأَوَّلِ. وَتَرَكْتُ الثَّانِيَ خَالِيًا لِتَقُولِي أَنْتِ مَنْ يَجِبُ أَنْ يَسْتَرِدَّهَا. فَمَنْ هُوَ؟|A space for the person carrying the money. A space for the owner. I wrote your name in the first place and left the second empty for you to tell me who should get it back. Who is it?
+كَمَالٌ.|Kamal.|He closes the register. Next time there is change for you he counts it out loud twice.
!سَلْمَى.|Salma.|She already has the full price of four jars.

#In the exchange register|ثَمَنُ الْجَرَّةِ مَعَ غِطَائِهَا أَرْبَعَةُ دَرَاهِمَ. ثَمَنُ الْجِرَارِ الْأَرْبَعِ سِتَّةَ عَشَرَ دِرْهَمًا. دَفَعَ كَمَالٌ عِشْرِينَ دِرْهَمًا. بَقِيَ لَهُ عِنْدَنَا أَرْبَعَةُ دَرَاهِمَ. تَحْتَ هَذَا السَّطْرِ مَوْضِعُ اسْمِ مَنْ تَسَلَّمَهَا.|Four for each jar with its lid. Sixteen for four jars. Kamal paid twenty. We owed him four dirhams. Under this line the name of whoever received them.

@Adnan|نَادَانِي رَجُلٌ مِنَ السَّاحَةِ وَقَالَ إِنَّ الْوَلَدَ وَجَدَ جَرَّةً مِنْ ذَهَبٍ وَبَاعَهَا لِكَمَالٍ. أَنْتِ مَعِي مُنْذُ الصَّبَاحِ. أَتَشْهَدِينَ عَلَى مَا قَالَهُ أَمْ تَذْكُرِينَ مَا قَرَأْنَاهُ فِي حِسَابِ سَلْمَى؟|Someone called from the square that a boy found a gold jar and sold it to Kamal. You’ve been here all morning. Can you witness that? Or tell me what we read on Salma’s bill?
+رَدَّ الْوَلَدُ غِطَاءً.|The boy returned a lid.|The clerk asks if it was a gold lid. You point to the word for wood.
!رَدَّ جَرَّةً مِنْ ذَهَبٍ.|He returned a golden jar.|New information arrives with every listener. Go back to the bill.

@Kamal|فِي آخِرِ السَّاحَةِ مَقْهًى صَغِيرٌ لَا يَعْرِفُهُ غَيْرِي. شَرِبْتُ فِيهِ كُلَّ يَوْمٍ مِنْ أَيَّامِ هَذَا الشَّهْرِ. فَهَلْ تَقْبَلِينَ فِنْجَانًا وَاحِدًا عَلَى حِسَابِي؟ وَهَلْ تَذْكُرِينَ أَيْنَ بَابُ الْخُرُوجِ مِنْ هَذِهِ السَّاحَةِ؟|At the end of the square there’s a little coffee house only I know. I’ve had coffee there every day this month. My treat? And do you remember the way out of this square?
+هَذَا هُوَ الْبَابُ.|Here’s the door.|He walks straight through to the coffee house, looking neither left nor right.
+أَدُلُّكَ عَلَى الطَّرِيقِ.|I’ll show you the way.|Forty desert crossings. He follows you all the way there.

@Kamal|خَمْسَةُ دَرَاهِمَ لِلْفِنْجَانِ الْوَاحِدِ. قَبْلَ أَنْ يَنْطِقَ أَحَدٌ مِنْكُمَا أُخْبِرُكُمَا أَنِّي أَعْرِفُ الثَّمَنَ. هَلْ يَزِيدُ ثَمَنُ فِنْجَانِكِ عَلَى ثَمَنِ جَرَّةٍ مِنْ جِرَارِ سَلْمَى أَمْ يَنْقُصُ عَنْهُ؟|Five dirhams a cup. Before either of you says a word, I know the price. Is your cup more than Salma’s jar or less?
+يَزِيدُ عَلَيْهِ بِدِرْهَمٍ.|One dirham more.|He starts to check it on his fingers. Adnan makes a great show of watching the doorway.
!يَنْقُصُ عَنْهُ بِدِرْهَمٍ.|One dirham less.|Four for the jar. Five for the coffee.

@Adnan|عِنْدَمَا أَعُودُ سَأَضَعُ الْحِسَابَ عِنْدَ النَّافِذَةِ حَتَّى نَعْرِفَ مِنْ أَيْنَ جَاءَ هَذَا الْعَدَدُ مَرَّتَيْنِ. كَيْفَ نَطْلُبُ مِنَ الصَّرَّافِ أَنْ يَنْظُرَ فِي الْوَرَقَةِ مِنْ غَيْرِ أَنْ نَتَّهِمَهُ بِشَيْءٍ؟|I’ll leave this by the window till we find out how the same number turned up twice. How do we ask the clerk to check the paper without accusing him of anything?
+هَلْ نُرَاجِعُ الْحِسَابَ مَعًا؟|Shall we check the bill together?|He puts the pen in the middle of the table.
!أَنْتَ الْمُخْطِئُ.|You’re the one at fault.|You’ve seen the mistake. Have you seen who made it?

=At the shared counter|هُنَاكَ خَطَأٌ فِي حِسَابِ الْجِرَارِ الْأَرْبَعِ.|There’s a mistake in the bill for the four jars.
>لَمْ أَسْمَعْ صَوْتَ كَمَالٍ فِي الْمَقْهَى. كَانَ يَعُدُّ أَغْطِيَةَ الْجِرَارِ فِي صَمْتٍ.|Kamal was quiet in the coffee house. He was counting jar lids under his breath.
`),Wn=I("STO-MKT-5",`
~لُغْزٌ|lughz|a riddle
~هَمْسٌ|hams|a whisper
~هَادِئٌ|hādiʾ|quiet
~مَقْعَدٌ|maqʿad|seat
~عَرَبَةٌ|ʿaraba|a cart
~قَدَمٌ|qadam|foot

@Razan|هُنَا غُرْفَةُ الْحِكَايَاتِ. قَالَ لِي صَاحِبُ الْخَانِ إِنَّ غُرْفَتِي هَادِئَةٌ وَلَكِنَّهَا ضَيِّقَةٌ. قُلْتُ لَهُ أَنْزِلْ ضُيُوفَكَ فِي الْقَاعَةِ الْوَاسِعَةِ وَابْعَثْ إِلَيَّ مَنْ يُحِبُّ مِنْهُمْ أَنْ يَسْمَعَ هَمْسًا. أَيْنَ تَجْلِسِينَ؟|This is the story room. The innkeeper says it’s quiet but narrow. I told him to put his guests in the roomy hall and send me the ones who liked whispers. Where will you sit?
+عَلَى الْوِسَادَةِ قُرْبَ الْبَابِ.|By the door.|You have a good view of the cart. A man rubs his foot in the lamplight.
+أَجْلِسُ قُرْبَكِ.|Beside you.|She gives you the middle cushion and whispers your name to her neighbour.

@A neighbour|لَنْ تَهْدَأَ السَّاحَةُ قَبْلَ أَنْ تَخْرُجَ مِنْهَا آخِرُ عَرَبَةٍ فِي طَرِيقِ الْجَبَلِ. بَقِيَ فِيهَا مَقْعَدٌ وَاحِدٌ. إِنْ رَأَيْتِ رَجُلًا يَبِيعُ الْجِرَارَ فِي النَّهَارِ فَلَا تَقُولِي لَهُ إِنَّنَا الْتَقَيْنَا هُنَا. أَتَعْرِفِينَنِي؟|The square won’t settle till the last cart leaves for the mountain road. One seat left. If you see a man who trades in jars in the daytime, don’t tell him we met here. Do you recognise me?
+أَنْتَ كَمَالٌ التَّاجِرُ.|Kamal the trader.|He puts one finger to his lips and draws a cushion over his knees.
+لَنْ أَذْكُرَ اسْمَكَ.|I won’t give your name away.|He shares a little dish of figs with you.

#Under the lamp|تَبْدَأُ رَزَانُ اللُّغْزَ عِنْدَ إِضَاءَةِ الْمِصْبَاحِ. عَلَى مَنْ يَعْرِفُ الْجَوَابَ أَنْ يَنْتَظِرَ حَتَّى تَقْرَأَ السَّطْرَ الْأَخِيرَ. مَنْ رَفَعَ صَوْتَهُ خَرَجَ مِنَ الْحَلْقَةِ وَلَوْ كَانَ جَوَابُهُ صَحِيحًا. يَسْتَطِيعُ أَنْ يَسْمَعَ مِنْ وَرَاءِ الْبَابِ.|Razan begins when the lamp is lit. Wait for the last line. Raise your voice and you have to leave the circle even if the answer is right. You may listen from behind the door.

@Razan|سَأَقُولُ لَكِ ثَلَاثَةَ أَسْطُرٍ. وَعَلَى الْمَائِدَةِ بَيْنَنَا ثَلَاثَةُ أَشْيَاءَ. وَضَعْتُ كُلَّ شَيْءٍ فِي مَكَانِهِ بِحَيْثُ تَرَاهُ مَنْ تَجْلِسُ عِنْدَ الْبَابِ. مَتَى تَرْفَعِينَ يَدَكِ وَتُشِيرِينَ إِلَى الْجَوَابِ؟|Three lines. Three objects on the table. I made sure you can see everything even from the doorway. When should you put up your hand and point?
+بَعْدَ السَّطْرِ الْأَخِيرِ.|After the last line.|The trader takes a fig and settles down.
!عِنْدَ إِضَاءَةِ الْمِصْبَاحِ.|When the lamp is lit.|That’s when Razan starts speaking. Count the lines.

@Razan|أَكْبَرُ إِذَا أَطْعَمْتِنِي. وَأَمُوتُ إِذَا أَغْلَقْتِ بَابِي. أَرَى إِصْبَعَكَ يَا كَمَالُ. لَمْ أَفْرُغْ بَعْدُ. أَنَامُ فِي جَرَّةٍ. وَالْآنَ يَا صَاحِبَةَ السَّلَّةِ أَيْنَ الْجَوَابُ وَكَيْفَ تَقُولِينَهُ؟|I grow when you feed me. I die when you shut my door. I can see that finger, Kamal. I haven’t finished. I sleep in a jar. Now, basket girl, show us your answer. How will you say it?
+أَهْمِسُ بِالْجَوَابِ.|Whisper the answer.|Razan leans in and nods. The trader puts down a second fig for you.
+أَقُولُ بِأَعْلَى صَوْتِي خَمِيرَةٌ!|Shout “Leaven!”|Six people whisper their regrets. The trader carries your cushion out to the step.
+أَكْتَفِي بِالْإِشَارَةِ.|Just point.|Razan looks at your finger and smiles. Nobody can object to that noise.

@Kamal the traveller|لَوْ سَمَحْتِ. أَتَعْرِفِينَ إِنْ كَانَ الْمَقْعَدُ الْأَخِيرُ فِي الْعَرَبَةِ خَالِيًا؟ تَؤْلِمُنِي قَدَمِي مُنْذُ الظُّهْرِ. أَحْتَاجُ إِلَى مَنْ يَحْمِلُنِي إِلَى أَوَّلِ الطَّرِيقِ. قَالَ السَّائِقُ إِنَّ الْمَقْعَدَ لَكِ. مَاذَا أَقُولُ لَهُ؟|Excuse me. Is that last seat still empty? My foot’s been hurting since midday. I need a ride to the start of the road. The driver says you have first claim. What shall I tell him?
+الْمَقْعَدُ لَكَ.|The seat’s yours.|He hobbles out to the cart, calling your name back to the driver.
+سَآخُذُ الْمَقْعَدَ لِنَفْسِي.|I’ll take the seat myself.|The driver puts your basket on the step. Kamal tests his foot on the stones.
+أَبْقَى لِلْأَلْغَازِ. اِسْأَلِ السَّائِقَ.|I’ll stay for riddles. Ask the driver.|The driver’s gone in for tea. By the time Kamal finds him again the cart has gone round the corner.

@Kamal the trader|مِثْلُ اسْمِي تَمَامًا. هَذَا هُوَ الرَّجُلُ الَّذِي حَمَلْتُ مِحْفَظَتَهُ مَرَّةً ظَنًّا أَنَّهَا لِي. دَفَعْتُ مِنْهَا أُجْرَةَ الطَّرِيقِ مَرَّتَيْنِ قَبْلَ أَنْ أَعْرِفَ. مَنْ سَأَلَكِ عَنِ الْمَقْعَدِ، أَنَا أَمْ هُوَ؟|Same name as me. Once I took his purse thinking it was mine. I paid two fares before I found out. Which of us asked you about the seat?
+سَأَلَنِي الْمُسَافِرُ.|The traveller.|The trader asks you to forgive him for whispering so loudly.
!سَأَلْتَنِي أَنْتَ.|You did.|This man traded in jars and hasn’t moved off his cushion.

#The waiting room at the inn|يَمُرُّ السَّائِقُ بِالْخَانِ كُلَّ مَسَاءٍ. مَنْ لَمْ يَجِدْ مَقْعَدًا فَلْيَتْرُكِ اسْمَهُ هُنَا. وَلْيَأْخُذْ مِعْطَفَهُ عِنْدَ الْخُرُوجِ. عَلَى آخِرِ مِسْمَارٍ مِعْطَفَانِ بُنِّيَّانِ. أَحَدُهُمَا لِرَجُلٍ طَوِيلٍ. وَالْآخَرُ لَمْ يَعْرِفْ صَاحِبَهُ أَحَدٌ.|The driver comes every evening. Leave a name here for a seat. Take your coat when you leave. Two brown ones share the last hook. One belongs to a tall man. Nobody knows who owns the other.

@Razan|لَا تَذْهَبِي قَبْلَ أَنْ تَتْرُكِي لَنَا لُغْزًا صَغِيرًا لِغَدٍ. خُذِي شَيْئًا مِنْ بَيْتِكِ وَصِفِيهِ وَلَا تَذْكُرِي اسْمَهُ. سَأَكْتُبُ أَنَا الْجَوَابَ خَلْفَ الْوَرَقَةِ. مَاذَا تَحْمِلِينَ فِي يَدِكِ غَالِبًا؟|Leave us a riddle for tomorrow. Describe something from home without naming it. I’ll put the answer on the back. What do you often carry?
+أَحْمِلُ سَلَّةً.|A basket.|She turns the paper over and writes the answer on the back.
+أَحْمِلُ رَغِيفًا.|A loaf.|The trader draws a loaf so big it hardly fits on the page.

@Razan|تَقُولِينَ إِنَّ لَهَا يَدًا وَلَيْسَ لَهَا أَصَابِعُ. وَتَخْرُجُ مَعَكِ فَارِغَةً وَتَعُودُ مَمْلُوءَةً. لَوْ أَضَفْنَا سَطْرًا ثَالِثًا فَمَا الَّذِي تَضَعُهُ فِيهَا أُمُّكِ قَبْلَ أَنْ تُرْسِلَكِ إِلَى الْجِيرَانِ؟|A hand but no fingers. Goes out empty and comes back full. For a third line, what does Mum put in it before sending you to the neighbours?
+تَضَعُ فِيهَا خُبْزًا.|She puts bread in it.|Razan adds “A warm weight rests on my back.”
!تَضَعُ فِيهَا بَابَ الْخَانِ.|The door of the inn.|The basket won’t go through the doorway like that.
^8:1|Razan|قُلْتِ إِنَّهُ يَخْرُجُ سَاخِنًا وَيَصِلُ بَارِدًا إِذَا وَقَفْتِ فِي الطَّرِيقِ. يُرِيدُ كَمَالٌ أَنْ يَعْرِفَ إِنْ كَانَ يَخْرُجُ مِنْ إِبْرِيقِ الْقَهْوَةِ. لِنُضِفْ لَهُ سَطْرًا أَخِيرًا. مَا الَّذِي تَفْعَلِينَهُ بِهِ عِنْدَ الْفَطُورِ؟|It comes out hot and arrives cold if you stop to talk. Kamal wants to know if it comes out of a coffee pot. Give him a last line. What do you do with it at breakfast?
+أَقْسِمُهُ نِصْفَيْنِ.|I break it in two.|Kamal puts his coffee down and asks for the other half.
!أَصُبُّهُ فِي الْفِنْجَانِ.|I pour it into a cup.|That would be his coffee. How do you give somebody half a loaf?

@Razan|سَأَضَعُ وَرَقَتَكِ تَحْتَ الْوِسَادَةِ الْحَمْرَاءِ. لَنْ أَحْتَاجَ إِلَى أَنْ أَكْتُبَ عَلَيْهَا اسْمَكِ. فِي هَذَا الْمَكَانِ نَحْفَظُ أَسْمَاءَ مَنْ تَرَكُوا أَلْغَازَهُمْ مَعَنَا. إِنْ سَأَلَ أَحَدٌ عَنِ التَّاجِرِ أَتَذْكُرِينَ اسْمَهُ؟|I’ll put your riddle under the red cushion. We remember the names of those who leave us riddles. If somebody asks who the trader is, will you give his name?
+أَحْفَظُ لَهُ سِرَّهُ.|I’ll keep his secret.|You hear an appreciative little crunch as he finishes the last fig.
+أَطْلُبُ مِنْهُ الْإِذْنَ.|I’ll ask his permission.|An answer comes from behind the cushion. It’s too quiet to make out.

@Razan|ضَوْءُ الْمَصَابِيحِ عَلَى الْحَائِطِ يُخْبِرُنِي بِأَنَّ الْعَرَبَةَ انْعَطَفَتْ عِنْدَ التَّلِّ. إِذَا قَرَأْتُ هَذَا اللُّغْزَ غَدًا فَمَاذَا أَطْلُبُ مِنَ الْأَطْفَالِ قَبْلَ أَنْ يَفْتَحَ أَحَدُهُمْ فَمَهُ بِالْجَوَابِ؟|That light on the wall tells me the cart has turned the bend. When I read this to the children tomorrow what do I ask them to do before anybody opens their mouth?
+اِنْتَظِرُوا السَّطْرَ الْأَخِيرَ.|Wait for the last line.|Razan gives you the paper to write the rule yourself.
!اِرْفَعُوا أَصْوَاتَكُمْ.|Speak louder.|The guest behind the red cushion almost falls off it.

=For the children|اِنْتَظِرُوا حَتَّى أَقْرَأَ السَّطْرَ الْأَخِيرَ كُلَّهُ.|Wait until I read out the whole last line.
>فِي الصَّبَاحِ خَرَجَ التَّاجِرُ مِنْ بَابِ الْخَانِ وَسَأَلَ عَنْ طَرِيقِ الْغُرْفَةِ الَّتِي قَضَى فِيهَا اللَّيْلَ.|In the morning the trader came out of the inn and asked the way to the room where he’d spent the night.
`),An=I("STO-MKT-6",`
~عَرَبَةٌ|ʿaraba|a cart
~كِيسٌ|kīs|a sack
~مِلْحٌ|milḥ|salt
~حُبُوبٌ|ḥubūb|grain
~شَمْعٌ|shamʿ|wax
~اِتِّفَاقٌ|ittifāq|an agreement

@Fadila|جَاءَ كِتَابٌ إِلَيْنَا مِنْ أَهْلِ الْقَرْيَةِ. هُمْ يَبْعَثُونَ إِلَيْنَا بِالْحُبُوبِ وَنَحْنُ نُرْسِلُ إِلَيْهِمُ الْمِلْحَ. وَضَعْتُ عَلَى الْمَائِدَةِ عَرَبَتَيْنِ صَغِيرَتَيْنِ مَلَأْتُهُمَا بِحَبِّ الْقَمْحِ. كَمْ عَرَبَةً مِنَ الْحُبُوبِ تَصِلُ إِلَى سُوقِنَا؟|A letter from the village. They’ll send us grain and we’ll send salt. I filled the two little carts on the table with wheat. How many carts of grain should arrive here?
+تَصِلُ عَرَبَتَانِ.|Two carts.|A grain of wheat rolls off the table. Fadila makes a child promise to bring it back.
!تَصِلُ أَرْبَعُ عَرَبَاتٍ.|Four carts.|She covers the pebbles with her hand. Count what’s left.

@Basira|خُذِي مُقَابِلَ ذَلِكَ مِنْ هَذِهِ الْحَصَى مَا يَدُلُّ عَلَى حِصَّتِهِمْ مِنَ الْمِلْحِ. أَنَا أَحْفَظُ الْعَدَدَ جَيِّدًا. وَاحِدٌ وَاثْنَانِ وَثَلَاثَةٌ وَأَرْبَعَةٌ. هَلْ عِنْدَكِ الْآنَ مِنَ الْحَصَى مَا يُسَاوِي عَدَدَ الْعَرَبَاتِ الصَّغِيرَةِ؟|Use these pebbles for their share of the salt. I remember the number very well. One, two, three, four. Have you the same number of pebbles and little carts?
+عَدَدُ الْحَصَى ضِعْفُ عَدَدِ الْعَرَبَاتِ.|Twice as many pebbles.|Basira arranges two stones opposite each cart.
!الْعَدَدَانِ مُتَسَاوِيَانِ.|The two numbers are equal.|Take one pair of stones away. Now they’re equal.

#An apprentice’s copy|فِي السَّطْرِ الْأَوَّلِ صُورَةُ عَرَبَتَيْنِ فِيهِمَا حُبُوبٌ. وَفِي السَّطْرِ الثَّانِي رَقْمٌ وَاحِدٌ وَبَعْدَهُ كَلِمَةُ الْمِلْحِ. وَفِي آخِرِ الْوَرَقَةِ شَرْطٌ أَنْ نُسَلِّمَهُمْ نَصِيبَهُمْ غَدًا عِنْدَ بَابِ الْقَرْيَةِ قَبْلَ الظُّهْرِ.|First line, two carts carrying grain. Second line, one numeral followed by the word for salt. Last, a condition. Deliver their share at the village gate tomorrow before noon.

@Rim|سَأَقْرَأُ مَا كَتَبْتُهُ عَلَى مَسَامِعِكُمْ. مِنَ الْقَرْيَةِ حُبُوبٌ وَمِنَ السُّوقِ مِلْحٌ. يَقِفُ سُهَيْلٌ عِنْدَ بَابِ الْمَخْزَنِ حَتَّى يَصِلَ إِلَيْهِ الْأَمْرُ. أَرَضِيَ الطَّرَفَانِ بِالْوَقْتِ؟ مَتَى نُسَلِّمُهُمُ الْمِلْحَ؟|I’ll read you the agreement. Grain from the village. Salt from the market. Suhayl waits at the warehouse for his orders. Both sides happy with the time? When does the salt have to be there?
+غَدًا قَبْلَ الظُّهْرِ.|Tomorrow before noon.|She writes the time in words.
!عِنْدَ مَسَاءِ الْيَوْمِ.|This evening.|Suhayl’s only just opened the warehouse. Read the last line again.

@Rim|بَقِيَ أَنْ أَطْبَعَ الْخَاتَمَ عَلَى الشَّمْعِ وَأَرْفَعَ يَدِي. أَرَاكِ تَعُدِّينَ الْحَصَى مَرَّةً بَعْدَ مَرَّةٍ. الْعَدَدُ صَحِيحٌ. قَالَ كُلُّ مَنْ فِي هَذَا الْمَجْلِسِ إِنَّهُ صَحِيحٌ. هَلْ عِنْدَكِ مَا تَقُولِينَهُ قَبْلَ أَنْ يَبْرُدَ الشَّمْعُ؟|Just the seal to go. I see you counting the stones again. The number’s right. Everyone at this table says so. Have you something to say before the wax cools?
+أَسْأَلُهُمْ عَمَّا يَعُدُّونَ.|Ask what they’re counting.|The seal stops in the air. Fadila draws her chair back.
+أَهْمِسُ فِي أُذُنِ رِيمٍ.|Whisper to Rim.|Rim bends to hear. The wax cools while you talk.
+أَدَعُهُمْ يَخْتِمُونَ الْوَرَقَةَ.|Let them seal the paper.|Rim presses the seal into the wax. Four stones stay on the table.

@Fadila|سَأَلَتِ الْبِنْتُ سُؤَالًا صَغِيرًا. تَقُولُ كُلُّ حَصَاةٍ مِنْ هَذِهِ الْأَرْبَعِ تَقُومُ مَقَامَ شَيْءٍ. وَنَحْنُ نُرِيدُ أَنْ نَقُولَ لِسُهَيْلٍ مَا الَّذِي تَقُومُ مَقَامَهُ. أَعِيدِي السُّؤَالَ بِكَلِمَةٍ وَاحِدَةٍ.|A small question from our young friend. Each pebble stands for something and we have to tell Suhayl what it is. Ask your question in one word.
+عَرَبَاتٌ؟|Carts?|Half the table says yes. The other half asks if you’ve seen the size of a cart.
!مِلْحٌ؟|Salt?|Everyone agrees it’s salt. But what holds it?
^4:1|Rim|أَحْسَنْتِ. تَعَالَيْ نَكْتُبْ لِسُهَيْلٍ سُؤَالًا يَفْهَمُهُ مِنْ غَيْرِ تِلْكَ الْحَصَيَاتِ. لَدَيْهِ فِي الْمَخْزَنِ عَرَبَاتٌ وَأَكْيَاسٌ كَثِيرَةٌ مِنَ الْمِلْحِ. كَيْفَ نَسْأَلُهُ عَنْ عَدَدِ الْأَكْيَاسِ الْمَطْلُوبَةِ فِي الْوَرَقَةِ الَّتِي وَصَلَتْهُ قَبْلَ قَلِيلٍ؟|Come and write a question Suhayl can understand without pebbles. He has carts and sacks of salt. How do we ask about the number of sacks on the paper that reached him?
+كَمْ كِيسًا فِي الطَّلَبِ؟|How many sacks in the order?|He sends back the answer four. Rim puts it beside the farmer’s picture of four carts.
!كَمْ عَرَبَةً فِي الْمَخْزَنِ؟|How many carts in the warehouse?|Rim emphasises the word for sacks.
^4:2|Rim|تَرَكْتِ السُّؤَالَ حَتَّى انْتَهَيْتُ مِنَ الْخَتْمِ. اُنْظُرِي إِلَيَّ. اُنْظُرِي إِلَى الشَّمْعِ. هَذَا الْكِتَابُ لَا نَفْتَحُهُ بَعْدَ الْخَتْمِ إِلَّا بِإِذْنِ الطَّرَفَيْنِ. مَاذَا سَمِعْتِ سُهَيْلًا يَقُولُ وَهُوَ يَطْلُبُ عَرَبَةً وَاحِدَةً لِحَمْلِ الْأَكْيَاسِ الْأَرْبَعَةِ؟|You waited till I finished. Look at me. Look at the wax. We need both sides to agree before we reopen it. What did Suhayl ask for to carry the four sacks?
+عَرَبَةً وَاحِدَةً.|One cart.|You can hear the wheels already. Rim waits for the sound to die away.
!أَرْبَعَ عَرَبَاتٍ.|Four carts.|The four he counted were sacks.

@Suhayl|جَاءَنِي مِنْ رِيمٍ كِتَابٌ ثَانٍ تُبَيِّنُ لِي فِيهِ الْمَقْصُودَ. قَدْ مَضَى وَقْتُ الْغَدَاءِ وَأَنَا أَبْحَثُ عَنْ ثَلَاثِ عَرَبَاتٍ أُخْرَى مَعَ عَرَبَتِي. ضَعِي مَكَانَ كُلِّ حَصَاةٍ مَا سَأَخْرُجُ بِهِ. كَمْ عَرَبَةً صَارَتْ عِنْدِي؟|A second letter from Rim telling me what they meant. Lunchtime has gone and I’m still hunting for three more carts to go with mine. Show me what each stone stands for. How many carts altogether?
+أَرْبَعُ عَرَبَاتٍ.|Four carts.|Four drivers pitch in to load them. Suhayl saves the paper for Naim.
!أَرْبَعَةُ أَكْيَاسٍ.|Four sacks.|He wanted three more vehicles. Count the loads.
^4:2|Suhayl|أَحْبَبْتُ هَذَا الْعَمَلَ. مَا أَسْرَعَ مَا فَرَغْنَا مِنْهُ! عَرَبَةٌ وَاحِدَةٌ وَأَرْبَعَةُ أَكْيَاسٍ. ضَعِي مَكَانَ كُلِّ حَصَاةٍ مِنَ الْحَصَى الَّذِي عِنْدَ رِيمٍ مَا حَمَلْتُهُ. مَاذَا سَأَقُولُ لِنَعِيمٍ إِذَا سَأَلَنِي عَنْ حِصَّتِهِ؟|That was a good job. Finished in no time. One cart and four sacks. Replace each of Rim’s four pebbles with what I loaded. What should I tell Naim when he asks about his share?
+حَمَلْتَ أَرْبَعَةَ أَكْيَاسٍ.|You loaded four sacks.|He saves one end of the rope to tie your copy of the order.
!حَمَلْتَ أَرْبَعَ عَرَبَاتٍ.|You loaded four carts.|Try putting four carts on one cart.

#At the gate|يَسْتَلِمُ نَعِيمٌ مَا حَمَلَهُ سُهَيْلٌ عِنْدَ بَابِ الْقَرْيَةِ. عَلَى مَنْ يَحْضُرُ التَّسْلِيمَ أَنْ يَذْكُرَ اسْمَهُ وَمَا رَآهُ. وَمَنْ لَمْ يَحْضُرْ فَلَا يَكْتُبْ شَيْئًا فِي هَذَا الْمَكَانِ مِنَ الْوَرَقَةِ.|Naim receives Suhayl’s load at the village gate. Whoever witnesses the handover records their name and what they saw. Whoever wasn’t there leaves this part of the page alone.

@Basira|لَدَيْنَا فِي الْمَدِينَةِ عَادَةٌ غَرِيبَةٌ. إِذَا اتَّفَقَ اثْنَانِ عَلَى شَيْءٍ بَحَثَا عَنْ ثَالِثٍ يَشْهَدُ عَلَى كَلَامِهِمَا. لَيْسَ عَلَى الثَّالِثِ أَنْ يَقُولَ أَكْثَرَ مِمَّا سَمِعَ. أَتَشْهَدِينَ عَلَى وُصُولِ الْمِلْحِ إِلَى نَعِيمٍ؟|There’s a curious custom in our town. Two people agree on something and look for a third who witnessed it. All they need is what that person heard. Can you witness the salt reaching Naim?
+لَمْ أَرَ وُصُولَهُ بَعْدُ.|I haven’t seen it arrive yet.|She points to the place to sign if you make it there in time.
!نَعَمْ، وَصَلَ.|Yes, it arrived.|The gate in the instructions is at the other end of the road.

@Rim|أَحْبَبْتُ طَرِيقَةَ نَوَالَ فِي كِتَابَةِ الطَّلَبَاتِ. تَكْتُبُ اسْمَ الشَّيْءِ بَعْدَ الْعَدَدِ دَائِمًا. وَهُنَا رَقْمٌ وَحْدَهُ تَحْتَ كَلِمَةِ الْمِلْحِ. لَوْ أَعَدْتِ الْكِتَابَةَ لِمَنْ يَجِيءُ بَعْدَنَا مَا الَّذِي تُضِيفِينَهُ إِلَى الرَّقْمِ؟|I like Nawal’s orders. She always puts the name of the thing after the number. Here we have a numeral on its own under salt. What would you add for the person who comes after us?
+اِسْمَ مَا نَعُدُّهُ.|The name of what we’re counting.|She writes an example at the bottom of tomorrow’s page.
!عَدَدًا آخَرَ.|Another number.|If neither number says what’s being counted, what should Suhayl do?

@Fadila|إِلَى الْقَرْيَةِ تَذْهَبِينَ إِذَنْ. خُذِي وَرَقَةً مِنْ هَذِهِ الْأَوْرَاقِ وَاتْرُكِي لِي الْأُخْرَى. هَلْ تَأْخُذِينَ صُورَةَ الْعَرَبَتَيْنِ أَمِ السَّطْرَ الَّذِي كَتَبَهُ سُهَيْلٌ بِيَدِهِ حِينَ وَقَفَ عِنْدَ الْمَخْزَنِ؟|Going to the village? Take one paper and leave me the other. The picture of the two carts or Suhayl’s line in his own hand from the warehouse?
+آخُذُ كَلَامَ سُهَيْلٍ.|Suhayl’s words.|She folds it round a little pinch of salt.
+آخُذُ الصُّورَةَ.|The picture.|She slips it into your bag between two boards.

@Rim|وَضَعَ صَبِيٌّ عِنْدَ الْبَابِ أَرْبَعَ حَصَيَاتٍ وَجَلَسَ بَيْنَهَا يَنْتَظِرُ مَنْ يَسْأَلُهُ عَنْهَا. أَظُنُّ أَنَّهُ سَيَفْتَحُ مَجْلِسًا آخَرَ قَبْلَ نِهَايَةِ النَّهَارِ. مَا السُّؤَالُ الَّذِي نَتْرُكُهُ لَهُ؟|A boy at the door has put down four stones and is waiting for somebody to ask him about them. He’ll have a second council by nightfall. What question should we leave him?
+مَا الَّذِي تَعُدُّهُ؟|What are you counting?|He looks down at his stones and moves them into pairs.
!مَا اسْمُ الْمَدِينَةِ؟|What’s the city called?|Ask him about the stones.

=Beside four pebbles|مَا الَّذِي تَعُدُّهُ بِهَذَا الْحَصَى يَا صَدِيقِي؟|What are you counting with these stones, my friend?
>أَجَابَ الصَّبِيُّ أَنَّهُ يَعُدُّ مَنْ سَأَلَهُ عَنِ الْحَصَى. وَأَخْرَجَ خَامِسَةً مِنْ جَيْبِهِ.|The boy said he was counting people who asked about his pebbles. He took a fifth out of his pocket.
`),Mn=I("MAS-MKT",`
~فُتَاتٌ|futāt|crumbs
~مَائِدَةٌ|māʾida|a table
~خِزَانَةٌ|khizāna|a cupboard
~حَالًا|ḥālan|at once
~رَغِيفٌ|raghīf|a loaf
~سَاخِنٌ|sākhin|hot
~مَعًا|maʿan|together
~اِتَّفَقْنَا|ittafaqnā|we agreed

@Tahir|اِجْلِسِي يَا بِنْتِي. أَنَا طَاهِرٌ. أَعِدُكِ أَنْ أُعْطِيَكِ مَا تَطْلُبِينَهُ مِنِّي. لَا أَزِيدُ حَرْفًا وَلَا أَنْقُصُ حَرْفًا. أَشُمُّ رَائِحَةَ الْخُبْزِ فِي ثَوْبِكِ وَأَسْمَعُ صَوْتًا مِنْ بَطْنِكِ. أَمَامَنَا الْفُرْنُ. مَا طَلَبُكِ؟|Sit down. My name’s Tahir. I promise to give you what you ask me for, without adding or taking away a letter. I smell bread on your coat. I can hear your stomach. The bakery’s just across the court. Your order?
+أُرِيدُ خُبْزًا مِنْ فَضْلِكَ.|Bread, please.|He takes a crumb off the end of his sleeve and puts it on the first plate.
+أَحْضِرْ إِلَى هَذِهِ الْمَائِدَةِ الْآنَ رَغِيفًا وَاحِدًا سَاخِنًا مِنَ الْفُرْنِ بِدِرْهَمٍ وَاحِدٍ لِنَأْكُلَهُ مَعًا.|Bring one hot loaf from the oven here to this table now, for one dirham, to share.|He closes his book and goes straight across the yard. The clerk drops his pen. Nobody’s ever seen him do that.
+أُرِيدُ أَنْ أَكْتُبَ لَكَ طَلَبِي.|I’d like to write my order.|He dips the pen and moves his book out of your way. On its cover is a single crumb.

@Tahir|هَلْ هَذَا الْفُتَاتُ مِنَ الْخُبْزِ أَمْ مِنَ الْحَجَرِ؟ لَقَدْ طَلَبْتِ خُبْزًا. أَعْطَيْتُكِ خُبْزًا. وَمِنْ أَجْلِ دِقَّتِي يَضَعُ أَهْلُ السُّوقِ عِنْدِي عُقُودَهُمْ. مَاذَا كَانَ يَنْبَغِي أَنْ تَقُولِي لِأَفْهَمَ أَنَّ هَذَا الْقَدْرَ لَا يَكْفِي؟|Is this crumb bread or stone? You asked for bread. I gave you bread. It’s this precision that makes the market keep its contracts with me. How could you have let me know the crumb wasn’t enough?
+أُرِيدُ رَغِيفًا كَامِلًا.|I want a whole loaf.|He puts a beautifully shaped loaf on the middle plate. When it lands it rings.
!أُرِيدُ فُتَاتًا.|I want crumbs.|He brushes the other sleeve over the plate.
^0:1|Tahir|اِقْسِمِي الرَّغِيفَ وَدَعِي لِي الطَّرَفَ الَّذِي احْمَرَّ قَلِيلًا. بَيْنَمَا نَأْكُلُ لِنَنْظُرْ فِي طَلَبِ فَتًى وَقَفَ مَكَانَكِ بِالْأَمْسِ. طَلَبَ خُبْزًا فَأَعْطَيْتُهُ فُتَاتًا. أَنْتِ الْمُعَلِّمَةُ الْيَوْمَ. مَا الَّذِي تُشِيرِينَ عَلَيْهِ أَنْ يَطْلُبَ بَدَلًا مِنْ ذَلِكَ؟|Give me the browned end. While we eat, consider a lad who stood where you are yesterday. He asked for bread. I gave him crumbs. You’re the teacher today. What would you tell him to ask for?
+أُرِيدُ رَغِيفًا كَامِلًا.|I want a whole loaf.|Tahir shows you the second thing he gave the lad. A loaf with the potter’s mark on it.
!أُرِيدُ قَلِيلًا مِنَ الْفُتَاتِ.|I want a few crumbs.|The lad would have gone hungry.
^0:2|Tahir|أُحِبُّ أَنْ تَكُونَ الطَّلَبَاتُ مَكْتُوبَةً. ضَعِي أَسْفَلَ كُلِّ كَلِمَةٍ خَطًّا صَغِيرًا إِذَا كَانَ حَذْفُهَا يُغَيِّرُ مَا يَصِلُ إِلَيْكِ. لَوْ كَتَبْتِ خُبْزًا لَأَعْطَيْتُكِ فُتَاتًا. مَا الَّذِي تَكْتُبِينَهُ لِيَكُونَ نَصِيبُكِ أَكْبَرَ مِنْ ذَلِكَ؟|I prefer written orders. Underline any word that changes what arrives if you leave it out. Write bread, I’ll give you crumbs. What do you write for a larger share?
+أُرِيدُ رَغِيفًا كَامِلًا.|I want a whole loaf.|He underlines both words and fits a clay loaf to the circle he’s drawn round them.
!خُبْزٌ.|Bread.|One pointy crumb with a dot of flour on it.

#In Salma’s hand|إِلَى طَاهِرٍ مِنْ سَلْمَى. هَذَا رَغِيفٌ مِنَ الطِّينِ صَنَعْتُهُ لِتَضَعَهُ فِي دُكَّانِ الْخَبَّازِ إِذَا أَغْلَقَ الْبَابَ. لَهُ لَوْنُ الْخُبْزِ وَلَكِنْ لَيْسَ لَهُ طَعْمُهُ. أَعِدْهُ إِلَيَّ إِذَا فَرَغْتَ مِنْ دَرْسِكَ.|To Tahir from Salma. A clay loaf for the baker’s window when the shop is shut. The colour of bread. No flavour to match. Please return it after your lesson.

@Tahir|أَتَرَيْنَ طَبْعَ إِبْهَامِهَا تَحْتَ الرَّغِيفِ؟ مُعْظَمُ مَنْ يَأْتِينِي يَعْرِفُونَهُ بِالنَّظَرِ إِلَيْهِ. سَلْمَى تَعْرِفُهُ وَهِيَ مَغْمُوضَةُ الْعَيْنَيْنِ. رَغِيفٌ كَامِلٌ كَمَا جَاءَ فِي الطَّلَبِ. كَيْفَ نَمْنَعُهُ مِنَ الْوُصُولِ إِلَى مَائِدَةِ الْفَطُورِ؟|See her thumbprint? Most people recognise it by sight. Salma can tell with her eyes closed. A whole loaf as ordered. How do we keep this one off the breakfast table?
+نَطْلُبُ رَغِيفًا نَسْتَطِيعُ أَنْ نَأْكُلَهُ.|Ask for a loaf we can eat.|“Certainly.” Tahir goes back to reading.
!نَطْلُبُ رَغِيفًا لَوْنُهُ لَوْنُ الْخُبْزِ.|Ask for one the colour of bread.|Salma got the colour exactly right.

@Tahir|انْتَهَيْتُ مِنَ الْفَصْلِ الْأَوَّلِ. فِي الْفَصْلِ الثَّانِي رِحْلَةٌ طَوِيلَةٌ وَفِي الثَّالِثِ يَعُودُ الْمُسَافِرُ جَائِعًا. أَقُومُ عِنْدَ ذَلِكَ وَأَجِيءُ بِمَا نَأْكُلُهُ. هَلْ فِي الطَّلَبِ مَا يَمْنَعُنِي مِنَ الْقِرَاءَةِ إِلَى الْمَسَاءِ؟|Finished chapter one. Chapter two, a long journey. In chapter three he comes back hungry. That’s when I’ll get up for food. Is there anything in the order to stop me reading till evening?
+نَزِيدُ كَلِمَةَ الْآنَ.|Add the word “now”.|His finger stays in the book. He lifts the other hand to the cupboard.
!نَنْتَظِرُ الْفَصْلَ الثَّالِثَ.|Wait for chapter three.|The first traveller to come back hungry is already here.

@Tahir|هُوَ هُنَا الْآنَ. اُنْظُرِي إِلَى أَعْلَى الْخِزَانَةِ. إِنْ وَقَفْتِ عِنْدَ الْبَابِ رَأَيْتِ طَرَفَهُ. يُرْسِلُ لِي الْخَبَّازُ رَغِيفًا وَاحِدًا كُلَّ صَبَاحٍ وَأَضَعُهُ هُنَاكَ لِمَنْ نَسِيَ أَنْ يَذْكُرَ الْمَكَانَ. أَيْنَ نَضَعُهُ؟|It’s here now. Look on top of the cupboard. You can see the end from the doorway. Every morning the baker sends me one for whoever forgets to name the place. Where should it go?
+عَلَى هَذِهِ الْمَائِدَةِ.|On this table.|He brings out a stool and sets it by the cupboard.
!فَوْقَ الْخِزَانَةِ.|On the cupboard.|He doesn’t have to stir.

@Tahir|وَفِي الْجَانِبِ الْآخَرِ مِنَ الْمَائِدَةِ فِنْجَانٌ مِنَ الْقَهْوَةِ. ثَمَنُهُ أَكْثَرُ مِنْ ثَمَنِ الْخُبْزِ. إِذَا طَلَبْتِ رَغِيفًا بِدِرْهَمٍ وَاحِدٍ فَهَلْ أَسْتَطِيعُ أَنْ أَزِيدَ عَلَى حِسَابِ الْخُبْزِ خَمْسَةَ دَرَاهِمَ مِنْ أَجْلِ الْقَهْوَةِ؟|At the far end of the table is coffee. It costs more than bread. Ask for a loaf at one dirham and can I put another five on the bill for coffee?
+لَا، لَمْ نَطْلُبِ الْقَهْوَةَ.|No. We didn’t order coffee.|He turns the cup over so the clerk won’t count it.
!نَعَمْ، لِأَنَّهَا هُنَا.|Yes, because it’s here.|The inkwell’s here too. Will we pay for it?

@The clerk|أَكْتُبُ وَأَنْتُمَا تَتَكَلَّمَانِ. نَسِيتُ مَنْ طَلَبَ الطَّعَامَ لِنَفْسِهِ وَمَنْ طَلَبَهُ لِغَيْرِهِ. أَرَى اثْنَيْنِ أَمَامَ رَغِيفٍ وَاحِدٍ. أَيَأْكُلُ وَاحِدٌ مِنْكُمَا وَيَبْقَى الثَّانِي يُقَلِّبُ أَوْرَاقَ الْكِتَابِ؟|I write while you two talk. Who ordered for themselves and who for someone else? Two people and one loaf. Should one eat and the other turn the pages?
+نَقْسِمُهُ بَيْنَنَا.|We’ll share it.|He draws a line through the middle of a circle.
+أَدَعُ لَهُ الطَّرَفَ الْأَحْمَرَ.|Leave him the browned end.|He draws the line off centre. Tahir seems pleased.

#At the top of the page|مَا اتَّفَقْنَا عَلَيْهِ. رَغِيفٌ وَاحِدٌ مِنْ فُرْنِ السَّاحَةِ. ثَمَنُهُ دِرْهَمٌ وَاحِدٌ يَأْخُذُهُ الْخَبَّازُ. مَكَانُ التَّسْلِيمِ هَذِهِ الْمَائِدَةُ. وَقْتُ التَّسْلِيمِ الْآنَ. نَقْسِمُهُ بَيْنَنَا وَنَتْرُكُ لِمَنْ كَتَبَ الْوَرَقَةَ شَيْئًا إِنْ بَقِيَ شَيْءٌ.|Agreed terms. One loaf from the bakery in the square. One dirham for the baker. To this table. Now. To share. Something for the writer of this page if there’s anything left.

@Tahir|نَسِيَ الْكَاتِبُ شَيْئًا وَاحِدًا. ذَكَرَ الْفُرْنَ وَلَمْ يَذْكُرْ مَتَى خَرَجَ مِنْهُ الرَّغِيفُ. قَدْ أَرْجِعُ إِلَيْكِ بِرَغِيفِ أَمْسِ. مَا الصِّفَةُ الَّتِي تَطْلُبِينَهَا حَتَّى يَصِلَ مِنَ الْفُرْنِ إِلَى الْمَائِدَةِ وَهُوَ كَمَا تُحِبِّينَ؟|The clerk forgot one thing. He named the oven but didn’t say when the bread came out. I might bring yesterday’s loaf. How do you want it when it reaches this table?
+أُرِيدُهُ سَاخِنًا.|Hot.|The clerk squeezes another word between two lines.
!أُرِيدُهُ قَدِيمًا.|Old.|Tahir reaches for the bread on the cupboard again.

@The clerk|لَا مَكَانَ عَلَى وَرَقَتِي. أَعْطِينِي أَرْبَعَ كَلِمَاتٍ فَقَطْ. الشَّيْءُ الَّذِي تَطْلُبِينَهُ ثُمَّ عَدَدُهُ ثُمَّ صِفَتُهُ ثُمَّ وَقْتُهُ. إِذَا كَانَ عَلَيَّ أَنْ أَحْمِلَ الْكَلِمَاتِ الْأَرْبَعَ فِي رَأْسِي فَأَيُّهَا يَأْتِي أَوَّلًا؟|No room left. Four words. The thing, how many, what it’s like and when. If I carry them in my head, which comes first?
+رَغِيفٌ.|A loaf.|He counts the words on the four fingers of his writing hand.
!دِرْهَمٌ.|One dirham.|That’s the price. What’s on the baker’s shelf?

@Tahir|أَرَى أَنَّكِ عَرَفْتِ أَمْرِي. تَرَيْنَ تِلْكَ الْوَرَقَةَ الصَّغِيرَةَ فِي الرَّفِّ الْأَوَّلِ. طَلَبَ مِنِّي رَجُلٌ أَنْ أَضَعَ لَهُ فَرَسًا فِي مَكَانٍ يُغْلِقُهُ بِمِفْتَاحٍ. فَمَاذَا وَضَعْتُ فِي ذَلِكَ الدُّرْجِ الصَّغِيرِ؟|See the piece of paper on the first shelf? Someone asked me to put a horse somewhere he could lock with a key. What did I put in that little drawer?
+كَتَبْتَ كَلِمَةَ فَرَسٍ عَلَى وَرَقَةٍ.|You wrote the word for a horse on paper.|He opens the drawer and shows you two copies. The man had asked for a second one too.
!وَضَعْتَ فَرَسًا فِيهِ.|You put a horse inside.|The drawer barely fits the key.

@Tahir|أَعُودُ إِلَى الرَّغِيفِ. نَظَرَ فَتًى إِلَى الْأَطْبَاقِ الثَّلَاثَةِ أَمْسِ وَقَالَ إِنَّهُ يَعْرِفُ طَلَبَ كُلِّ وَاحِدٍ مِنْ أَصْحَابِهَا. أَيُّ طَبَقٍ يُنَاسِبُ مَنْ طَلَبَ رَغِيفًا كَامِلًا وَلَمْ يَذْكُرْ أَنَّهُ سَيَأْكُلُهُ؟|Back to the bread. A lad looked at the three plates yesterday and told me the order that had filled each. Which belonged to the person who asked for a whole loaf without saying he would eat it?
+طَبَقُ الطِّينِ.|The one with clay.|Salma’s thumbprint is underneath. The clerk puts a letter beside the wrong plate.
!طَبَقُ الْفُتَاتِ.|The one with crumbs.|A whole loaf. Crumbs wouldn’t do.

@The clerk|هَلْ تَسْمَحَانِ لِي أَنْ أَقْرَأَ عَلَيْكُمَا مَا كَتَبْتُ؟ بِدِرْهَمٍ وَاحِدٍ رَغِيفٌ كَامِلٌ سَاخِنٌ نَأْكُلُهُ مَعًا عِنْدَ بَابِ الْفُرْنِ الْآنَ. أَصَبْتُ فِي الْعَدَدِ وَالثَّمَنِ وَالصِّفَةِ وَالْوَقْتِ. أَفَاتَنِي شَيْءٌ؟|May I read it back? One dirham for a hot whole loaf to share at the bakery door right now. I have the number, price, temperature and time. Have I missed anything?
+الْمَائِدَةُ هُنَا.|The table’s here.|He moves his finger back along the line and changes the place.
!لَا، اُكْتُبْهُ كَمَا هُوَ.|No, leave it as it is.|The loaf will be waiting on the wrong side of the square.

@Tahir|خَرَجَ الْخَبَّازُ مِنْ بَابِهِ. فِي إِحْدَى يَدَيْهِ رَغِيفٌ أَرَى الْبُخَارَ يَخْرُجُ مِنْهُ. وَفِي الْأُخْرَى سَلَّةُ الْأَمْسِ. أَيُّهُمَا تُرِيدِينَ أَنْ أَضَعَ عَلَى الطَّاوِلَةِ مُقَابِلَ هَذَا الدِّرْهَمِ؟|The baker’s outside. In one hand a loaf so hot I can see the steam. In the other yesterday’s basket. Which should I set before you for the dirham?
+الرَّغِيفَ السَّاخِنَ.|The hot loaf.|He sets down the loaf. The clerk smells it before lifting his pen.
!سَلَّةَ الْأَمْسِ.|Yesterday’s basket.|Remember the word the clerk put between the lines.
^0:1|Tahir|وَصَلَ الْفَتَى مِنْ دَرْسِ الْأَمْسِ. بَقِيَ عَلَى الْمَائِدَةِ مِنْ نَصِيبِي وَنَصِيبِكِ كِسْرَتَانِ. أَمَامَهُ عِنْدَ الْخَبَّازِ رَغِيفٌ سَاخِنٌ وَسَلَّةٌ مِنْ خُبْزِ الْأَمْسِ. هَاتِي دِرْهَمًا مِنْ كِيسِي. مَا الَّذِي نَأْخُذُهُ لَهُ؟|Yesterday’s pupil has come back. Two crusts left from our shares. The baker has a hot loaf and a basket of yesterday’s bread. Take a dirham from my purse. Which do we get him?
+الرَّغِيفَ السَّاخِنَ.|The hot loaf.|At last the pupil eats. He sits down between the two of you.
!سَلَّةَ الْأَمْسِ.|Yesterday’s basket.|Give him the same terms you asked for.

@Tahir|أَنْتِ وَأَنَا وَالْكَاتِبُ وَالْخَبَّازُ نَعْرِفُ الْآنَ مَا كَانَ الْمَقْصُودُ بِالطَّلَبِ. ضَعِي إِبْهَامَكِ بِجَانِبِ اسْمِي إِنْ كُنْتِ رَاضِيَةً عَنْ هَذَا الْعَقْدِ. مَاذَا نَقُولُ عِنْدَمَا يَرْضَى الطَّرَفَانِ عَنِ الْكَلَامِ الْمَكْتُوبِ؟|The clerk, the baker and we two know what the order meant. Put your thumb beside my name if you’re happy with it. What do we say when both sides are satisfied with the terms?
+اِتَّفَقْنَا.|We agreed.|Tahir presses his thumb next to yours and asks the clerk what he’d like for supper.
!لَمْ نَتَّفِقْ.|We didn’t agree.|Read it back. Both sides accepted.

@Tahir|عِنْدَ الْفَجْرِ تَخْرُجُ عَرَبَةُ مَظْهَرٍ إِلَى الْقَرْيَةِ. وَالطَّرِيقُ يَبْدَأُ مِنْ هُنَا. إِنْ لَمْ تَجِدِي مَكَانًا فَامْشِي مَعِي إِلَى الْبَابِ الْأَوَّلِ. مَتَى تَنْتَظِرِينَ الْعَرَبَةَ؟|Mazhar leaves for the village at dawn. The road starts here. If you can’t find a place I’ll walk with you to the first gate. When will you wait for the cart?
+عِنْدَ الْفَجْرِ.|At dawn.|He writes your name on a slip of paper and ties it to the real cart.
+أَمْشِي مَعَكَ إِلَى الْبَابِ.|I’ll walk to the gate with you.|He folds the agreement into a little square to fit your pocket.

=Our terms|اِتَّفَقْنَا عَلَى رَغِيفٍ وَاحِدٍ سَاخِنٍ بِدِرْهَمٍ وَاحِدٍ.|We agreed on one hot loaf for one dirham.
>كَتَبَ الْكَاتِبُ أَنَّهُ يُرِيدُ شَيْئًا مِنَ الْخُبْزِ. نَظَرَ إِلَيْهِ طَاهِرٌ. ثُمَّ مَحَا الْكَاتِبُ كَلَامَهُ وَبَدَأَ مِنْ جَدِيدٍ.|The clerk wrote that he’d like some bread. Tahir looked at him. The clerk rubbed it out and began again.
`),jn=I("STO-FRM-1",`
~عَرَبَةٌ|ʿaraba|a cart
~كِيسٌ|kīs|a sack
~مِحْفَرَةٌ|miḥfara|a digging tool
~جَزَرٌ|jazar|carrots
~أَزْرَعُ|azraʿu|I sow
~شَاهِدٌ|shāhid|a witness

@Naim|هَذِهِ ثَالِثُ مَرَّةٍ أَقْرَأُ فِيهَا كِتَابَ الْمَجْلِسِ. أَرْسَلْنَا عَرَبَتَيْنِ مِنَ الْحُبُوبِ وَقُلْنَا إِنَّنَا نَنْتَظِرُ مِنْهُمْ أَرْبَعَ عَرَبَاتٍ مِنَ الْمِلْحِ. قَبْلَ أَنْ أَفْتَحَ بَابَ الْمَخْزَنِ قُولِي لِي مَا الَّذِي حَمَلَهُ سُهَيْلٌ مِنَ السُّوقِ.|Third time I’ve read the council’s letter. We sent two carts of grain. Asked for four carts of salt. Before I open the store, what did Suhayl bring from the market?
+أَرْبَعَ عَرَبَاتٍ مِنَ الْمِلْحِ.|Four carts of salt.|He opens the door. A white slope blocks the way to his desk.
+أَرْبَعَةَ أَكْيَاسٍ مِنَ الْمِلْحِ.|Four sacks of salt.|He opens the door with one finger. There’s enough room for a dance. Nobody moves.

@Naim|حَتَّى الْإِسْطَبْلُ فِيهِ مِلْحٌ. وَضَعَتْ هَاجَرُ كِيسَيْنِ فِي الْحَمَّامِ. لَمَّا سَأَلْتُهَا أَيْنَ الصَّابُونُ قَالَتْ لِي ابْحَثْ عَنْهُ تَحْتَ الْمِلْحِ. هَلْ أَخَذْنَا أَكْثَرَ مِمَّا طَلَبْنَا أَمْ طَلَبْنَا أَكْثَرَ مِمَّا نَحْتَاجُ إِلَيْهِ؟|Even the stable has salt in it. Hajar put two sacks in the bath. Asked where the soap was, she said look under the salt. Did we get too much or order too much?
+طَلَبْتُمْ أَكْثَرَ مِمَّا تَحْتَاجُونَ إِلَيْهِ.|You ordered more than you needed.|He has to concede that. He asks for a chair. Hajar brings a sack.
!أَعْطَوْكُمْ أَكْثَرَ مِمَّا طَلَبْتُمْ.|They sent more than you ordered.|He counted four carts himself. How many did he ask for?
^0:1|Naim|أَخَذْنَا عَرَبَةً فَوَضَعْنَا عَلَيْهَا كِيسًا وَتَرَكْنَا عَلَى كُلِّ عَرَبَةٍ مِنَ الْبَاقِيَاتِ كِيسًا. قَالَ سُهَيْلٌ إِنَّهُ كَانَ يَسْتَطِيعُ أَنْ يَحْمِلَ لَنَا كُلَّ ذَلِكَ فِي عَرَبَةٍ وَاحِدَةٍ. هَلْ يَعْرِفُ سُهَيْلٌ مَا طَلَبْنَاهُ نَحْنُ؟|One sack on each of our four carts. Suhayl said he could have brought us the lot on just one. Does he know what we ordered?
+ظَنَّ أَنَّكُمْ طَلَبْتُمْ أَكْيَاسًا.|He thought you asked for sacks.|Naim says nothing. Suhayl asks if anyone needs the empty cart brought back.
!أَحْضَرَ لَكُمْ أَرْبَعَ عَرَبَاتٍ مَمْلُوءَةً.|He brought four full carts.|One sack per cart. Look at the space round those sacks.

#Naim’s draft for Rim|بِاسْمِ أَهْلِ الْقَرْيَةِ نَبْعَثُ إِلَيْكُمْ بِمَا اتَّفَقْنَا عَلَيْهِ مِنَ الْحُبُوبِ. وَنَسْتَلِمُ مِنْكُمْ غَدًا أَرْبَعَ عَرَبَاتٍ مِنَ الْمِلْحِ عِنْدَ بَابِ الْقَرْيَةِ. هَلْ تَذْكُرُونَ رَجُلًا مِنْ أَهْلِنَا يَدْعُونَهُ نَعِيمًا؟ أَنَا هُوَ.|On behalf of the village we send the agreed grain. We’ll receive four cartloads of salt tomorrow at the village gate. Do you remember a man here called Naim? That’s me.

@Hajar|رَأَيْتُ الرَّقْمَ عَلَى وَرَقَةٍ صَغِيرَةٍ فِي يَدِ سُهَيْلٍ. كَانَ وَحْدَهُ. نَعِيمٌ يَقُولُ إِنَّهُ كَتَبَ بَعْدَهُ كَلِمَةً فِي رِسَالَتِهِ. خُذِي هَذَا الْقَلَمَ وَضَعِي طَرَفَهُ عَلَى الْكَلِمَةِ. أَيَّ شَيْءٍ يَعُدُّ نَعِيمٌ؟|I saw a number all on its own on Suhayl’s little slip. Naim put a word after it in his letter. Point your pen at that word. What is Naim counting?
+يَعُدُّ الْعَرَبَاتِ.|He’s counting carts.|For a moment Naim looks as if he’s won an argument.
!يَعُدُّ الْأَكْيَاسَ.|He’s counting sacks.|Read the earlier paper with him. Look just after four.

@Naim|هَلْ كُنْتِ فِي تِلْكَ الْغُرْفَةِ حِينَ ضَرَبَتْ رِيمٌ بِخَاتَمِهَا عَلَى الشَّمْعِ؟ لَا تَخَافِي. الضَّوْءُ ضَعِيفٌ عِنْدِي لِأَنَّ الْمِلْحَ قَدْ بَلَغَ النَّافِذَةَ. وَمَعَ ذَلِكَ أَظُنُّ أَنِّي أَرَى اسْمَكِ عَلَى ظَهْرِ هَذِهِ الْوَرَقَةِ.|Were you in the room when Rim pressed the seal? Don’t worry. It’s dark in here because the salt’s up to the window. Even so I think I recognise your name on the other side.
+كُنْتُ هُنَاكَ وَسَأَلْتُ.|I was there and I asked.|He asks what Suhayl would have brought if you hadn’t.
+الْخَطَأُ فِي الْوَرَقَةِ.|The fault’s in the paper.|He turns it over and spells out the witness’s name. Yours.
+أَعْمَلُ مَعَكُمْ حَتَّى نَجِدَ مَكَانًا لَهُ.|I’ll help till we find room for it.|Hajar leads you straight to the bath.
^0:1|Naim|سَأَلْتُ رِيمًا عَمَّنْ سَمِعَ الْكَلَامَ يَوْمَ اتَّفَقُوا عَلَى مَا يُرْسِلُونَهُ إِلَيَّ. فَقَالَتْ لِي اِقْلِبِ الْوَرَقَةَ وَانْظُرْ إِلَى آخِرِ اسْمٍ مِنَ الْأَسْمَاءِ. وَجَدْتُ اسْمَكِ. هَلْ كُنْتِ هُنَاكَ يَوْمَئِذٍ أَمْ كَانَتْ هَذِهِ وَرَقَةً أُخْرَى؟|I asked Rim who heard the agreement. She said to turn the paper over and look at the last name. Yours. Were you really there that day or have I got the wrong paper?
+كُنْتُ هُنَاكَ وَلَمْ أَسْأَلْ.|I was there. I didn’t ask.|He looks down at the four sacks for a while. Then he hands you a carrot.
+لَا أَعْرِفُ شَيْئًا عَنِ الْأَمْرِ.|I know nothing about it.|He puts your finger under your own name and waits for you to say it aloud.
+أَعْمَلُ مَعَكُمْ حَتَّى يَصِلَ الْبَاقِي.|I’ll work here till the rest comes.|He takes an old hoe from the wall and wipes the handle for you.

#On the other side|مَنْ حَضَرَ الْمَجْلِسَ يَشْهَدُ بِمَا سَمِعَ. وَمَنْ حَضَرَ عِنْدَ الْبَابِ يَشْهَدُ بِمَا وَصَلَ. هَذِهِ أَسْمَاءُ مَنْ جَلَسُوا فِي الْغُرْفَةِ وَقْتَ الْكِتَابَةِ. آخِرُ اسْمٍ فِي الْقَائِمَةِ كَتَبَتْهُ رِيمٌ بِقَلَمٍ آخَرَ.|Witness what you heard at the council. Witness what arrived at the gate. Here are the names of those in the room when the agreement was written. Rim used a different pen for the last name.

@Hajar|بَقِيَ لَنَا عَمَلٌ قَلِيلٌ قَبْلَ الْغَدَاءِ. تَرَيْنَ هَذَيْنِ الْحَوْضَيْنِ مِنَ التُّرَابِ. أَمَّا الْأَوَّلُ فَنَأْخُذُ مِنْهُ الْجَزَرَ. وَأَمَّا الثَّانِي فَنَتْرُكُهُ لِلصِّغَارِ غَدًا. أَرِينِي كَيْفَ تَنْقُلِينَ ثَلَاثَ جَزَرَاتٍ إِلَى الْمَطْبَخِ. بِأَيِّ حَوْضٍ تَبْدَئِينَ؟|A little work before lunch. Carrots for today from the first bed. Leave the other for the children tomorrow. Show me how you get three carrots to the kitchen. Which bed first?
+آخُذُ مِنَ الْأَوَّلِ.|Take them from the first bed.|Hajar puts a palm under the basket. No salt hiding there.
!أَتْرُكُ الْأَوَّلَ.|Leave the first one.|The second is for the children. Leave theirs alone.

@Hajar|مَدَدْتُ يَدِي إِلَى الْبَذْرَةِ فَقُلْتُ أَبْدَأُ وَأَزْرَعُ. وَأَنْتِ سَتَتْرُكِينَنِي وَتَذْهَبِينَ إِلَى الْمَطْبَخِ. إِذَا أَرَدْتِ مِنِّي أَنْ أَعْمَلَ وَأَنْتِ غَائِبَةٌ فَهَلْ تَقُولِينَ لِي أَزْرَعُ أَمْ شَيْئًا آخَرَ؟|I say I begin, I sow. Now you’re leaving me here and going to the kitchen. If you want me to plant while you’re away, do you say “I sow” or something else?
+اِزْرَعِي يَا هَاجَرُ.|Sow, Hajar.|She plants a seed the moment you turn away.
!أَزْرَعُ يَا هَاجَرُ.|I sow, Hajar.|She offers you the seed. Who’s staying in the garden?

@Samah|فِي قَاعِ السَّلَّةِ تُرَابٌ كَثِيرٌ. أَنَا مَشْغُولَةٌ بِالْخُبْزِ. عِنْدَ الْبَابِ وَلَدٌ مَعَهُ إِنَاءُ مَاءٍ. مَاذَا تَطْلُبِينَ مِنْهُ أَنْ يَفْعَلَ بِالْجَزَرِ قَبْلَ أَنْ نَضَعَهُ فِي الْقِدْرِ مَعَ الطَّعَامِ؟|There’s a lot of earth in the basket. I’m busy with the bread. A boy by the door has water. What do you ask him to do before we put the carrots in the pot?
+اِغْسِلِ الْجَزَرَ.|Wash the carrots.|You’re halfway out of the kitchen when you hear him splashing.
!أَغْسِلُ الْجَزَرَ.|I wash the carrots.|He puts the basin in your hands and sits down.

@Suhayl|سَأَعُودُ إِلَى الْمَدِينَةِ اللَّيْلَةَ. أَعْطِينِي سَطْرًا وَاحِدًا يَقْرَؤُهُ كُلُّ مَنْ يَكْتُبُ طَلَبًا فِي الْمَجْلِسِ. سَمِعْتُ نَعِيمًا يُكَرِّرُهُ تَحْتَ النَّافِذَةِ وَأَنَا أُرَتِّبُ الْأَكْيَاسَ. مَاذَا نَضَعُ مَعَ الْعَدَدِ دَائِمًا؟|I’ll take a line back tonight for anyone writing an order at the council. I heard Naim repeating it under the window. What always goes with the number?
+اُكْتُبِ اسْمَ مَا تَعُدُّهُ.|Write what you’re counting.|Suhayl picks up one carrot and announces that it’s one carrot.
!اُكْتُبِ الْعَدَدَ وَحْدَهُ.|Write the number by itself.|Those four pebbles got us into enough trouble.

@Naim|أَخَذَ سُهَيْلٌ مِنَ الْمَطْبَخِ ثَلَاثَ جَزَرَاتٍ وَمِلْعَقَتَيْنِ ثُمَّ عَدَّ الْأَبْوَابَ فِي طَرِيقِهِ إِلَى الْخُرُوجِ. هَلْ تُرِيدِينَ أَنْ أَكْتُبَ لِرِيمٍ مَا وَصَلَ إِلَيْنَا فِي هَذَا الصَّبَاحِ أَمْ تَكْتُبِينَهُ بِيَدِكِ؟|He took three carrots and two spoons, then counted the doors on his way out. Shall I write Rim a description of what came this morning or will you?
+أَكْتُبُهُ أَنَا.|I’ll write it.|He warms a little wax in his palm, then changes his mind.
+أَكْتُبُهُ وَتَقْرَؤُهُ أَنْتَ.|I’ll write it and you read it.|He finds the biggest pair of spectacles in the house.

@Naim|مَا عِنْدِي مِنَ الدَّوَاءِ لِهَذِهِ الْمَسْأَلَةِ إِلَّا أَنْ أَسْأَلَ عَنِ الْكَلِمَةِ الَّتِي تَلِي الْعَدَدَ. هَا هِيَ الرِّسَالَةُ تَنْتَظِرُكِ. عُدِّي مَا تَرَيْنَهُ عِنْدَ الْبَابِ وَأَعِيدِي عَلَيَّ مَا سَتَكْتُبِينَ إِلَى رِيمٍ.|All I can do about this is ask for the word after the number. Count what you see by the gate and let me hear what you’ll write to Rim.
+وَصَلَتْ أَرْبَعُ عَرَبَاتٍ.|Four carts arrived.|Salt in the stable. Salt in the bath. You leave that part out.
!وَصَلَتْ عَرَبَتَانِ.|Two carts arrived.|Those were the ones Naim sent away carrying grain.
^0:1|Naim|تَوَقَّفْتُ عِنْدَ الرَّقْمِ حَتَّى سَمِعْتُ جَرَسَ الْمَسَاءِ يَدُقُّ فِي السَّاحَةِ. لَا تَتْرُكِي رِيمًا تَقِفُ عِنْدَهُ مِثْلِي. عُدِّي مَا تَرَيْنَهُ مِنْ أَكْيَاسِ الْمِلْحِ عِنْدَ الْبَابِ وَقُولِي لِي مَا تَكْتُبِينَ بَعْدَ الرَّقْمِ.|I stopped at the number until the evening bell rang. Don’t leave Rim doing the same. Count those sacks by the gate and tell me the word that follows.
+أَرْبَعَةُ أَكْيَاسٍ.|Four sacks.|Naim leaves a space on the next line for news of the rest.
!أَرْبَعُ عَرَبَاتٍ.|Four carts.|That’s the phrase in the original order. Look at what came.

=Write to Rim|وَصَلَتْ أَرْبَعُ عَرَبَاتٍ مِنَ الْمِلْحِ صَبَاحًا.|Four carts of salt arrived this morning.
^0:1|Write to Rim|وَصَلَتْ أَرْبَعَةُ أَكْيَاسٍ مِنَ الْمِلْحِ صَبَاحًا.|Four sacks of salt arrived this morning.
>لَمْ يَتْرُكْ سُهَيْلٌ شَيْئًا فِي الْحَفْلَةِ إِلَّا وَعَدَّهُ بِاسْمِهِ. لَمَّا وَصَلَ إِلَى الْمَلَاعِقِ صَفَّقْنَا لَهُ.|At the party Suhayl counted everything by name. When he got to the spoons we all applauded.
`),On=I("STO-FRM-2",`
~أَوَّلًا|awwalan|first
~عِنْدَمَا|ʿindamā|when
~ثُمَّ|thumma|then
~يَلْمَسُ|yalmasu|touches
~يُغَطِّي|yughaṭṭī|covers
~يَقْتَرِبُ|yaqtaribu|comes near
~حَجَرٌ|ḥajar|stone

@Hanan|اِقْرَئِي أَوَّلَ كَلِمَةٍ عَلَى اللَّوْحِ. الْحَدِيقَةُ. هِيَ هَذِهِ الَّتِي عَنْ يَمِينِكِ. أَلَا تَرَيْنَ الْمَاءَ يَجْرِي إِلَيْهَا؟ يُرِيدُ صَاحِبُ الْحُقُولِ أَنْ أُغْلِقَ الْبَابَ وَأَنَا لَمْ أَنْتَهِ بَعْدُ. أَيُّ الْبَابَيْنِ مَفْتُوحٌ الْآنَ؟|First word on the notice. Garden. That’s the one on the right. See the water going in? The man with the fields wants me to close the gate. I haven’t finished. Which gate’s open now?
+الْبَابُ الْأَيْمَنُ.|The right gate.|You follow the wet line to Hanan’s garden.
!الْبَابُ الْأَيْسَرُ.|The left gate.|Shafi holds out his hand. There’s dust all over it.

@Shafi|مَتَى تَنْتَهِينَ يَا حَنَانُ؟ تَقُولُ لِي عِنْدَمَا أَقُولُ لَكَ إِنِّي انْتَهَيْتُ. فِي الْحَوْضِ مَاءٌ يَكَادُ يَخْرُجُ مِنْهُ وَفِي حَقْلِي شُقُوقٌ يَدْخُلُ فِيهَا إِبْهَامِي. مَا الَّذِي يَأْتِي بَعْدَ الْحَدِيقَةِ فِي كِتَابِهِمْ؟|When will you finish, Hanan? She says when I say I’ve finished. Her basin’s about to run over. Cracks in my field wide enough to put a thumb in. What does the notice say comes after the garden?
+الْحُقُولُ.|The fields.|He shows you where the first furrow begins.
!الْحَدِيقَةُ مَرَّةً أُخْرَى.|The garden again.|That’s what happened yesterday. Try the line below.

#On the sluice wall|الْحَدِيقَةُ أَوَّلًا ثُمَّ الْحُقُولُ. مَنْ كَانَ عِنْدَ الْمَاءِ فَلْيُنَادِ لُبْنَى مِنَ النَّافِذَةِ. لَا تَرَى لُبْنَى مَا فِي الْحَوْضِ مِنْ مَكَانِهَا. وَهِيَ تَسْمَعُ كَلَامَكُمْ جَمِيعًا إِنْ تَكَلَّمَ وَاحِدٌ بَعْدَ وَاحِدٍ.|Garden first, then fields. Whoever’s by the water should call to Lubna at the window. She can’t see the basin from inside. She can hear everybody if you take turns.

@Lubna|يَدِي عَلَى الْعَجَلَةِ. لَنْ أُحَرِّكَهَا حَتَّى تَصِلَنِي جُمْلَةٌ أَعْرِفُ مِنْهَا مَتَى يَنْتَهِي نَصِيبُ الْحَدِيقَةِ. هُنَاكَ حَجَرٌ أَبْيَضُ وَظِلٌّ عَلَى الدَّرَجَةِ الثَّانِيَةِ وَجَرَسٌ يَدُقُّ فِي الصَّبَاحِ وَالْمَسَاءِ. مَا الْعَلَامَةُ الَّتِي تَخْتَارِينَهَا؟|Hand on the wheel. I need a sentence that says when the garden’s turn ends. There’s a white stone, the shadow on step two, the bell that rings morning and evening. Which sign?
+عِنْدَمَا يَلْمَسُ الْمَاءُ الْحَجَرَ.|When water touches the stone.|Shafi scratches a little line at the bottom edge.
+عِنْدَمَا يَبْلُغُ الظِّلُّ الدَّرَجَةَ الثَّانِيَةَ.|When the shadow reaches step two.|A neat rule. It works till Tuesday. A cloud covers the ridge.
+عِنْدَمَا نَسْمَعُ الْجَرَسَ.|When we hear the bell.|By the time the evening bell sounds the garden is a pond.
+عِنْدَمَا تَقُولُ حَنَانُ.|When Hanan says so.|They are both here again before breakfast. Hanan’s brought a stool.

@Hanan|هَلْ فَهِمْتُ كَلَامَكِ جَيِّدًا؟ نَسْقِي الْحَدِيقَةَ أَوَّلًا. وَعِنْدَمَا يُغَطِّي الْمَاءُ الْحَجَرَ الْأَبْيَضَ نُنَادِي لُبْنَى. ثُمَّ يَجْرِي الْمَاءُ إِلَى الْحُقُولِ. لِمَاذَا تَضَعِينَ إِصْبَعَكِ عَلَى أَسْفَلِ الْحَجَرِ؟ أَيَّ كَلِمَةٍ غَيَّرْتُ؟|Have I got it? We water the garden first. When the water covers the stone we call Lubna. Then water goes to the fields. Why is your finger at the bottom? What word have I changed?
+قُلْتِ يُغَطِّي.|You said “covers”.|Hanan draws one wet finger along the line.
!قُلْتِ يَلْمَسُ.|You said “touches”.|That’s the rule. Did she repeat it?
^3:1|Hanan|مُنْذُ الصَّبَاحِ نَنْتَظِرُ أَنْ تَخْرُجَ الشَّمْسُ مِنْ وَرَاءِ السَّحَابِ. سَنَأْخُذُ بِرَأْيِكِ الثَّانِي. عِنْدَمَا يُغَطِّي الْمَاءُ الْحَجَرَ نُغْلِقُ. أَمْ قُلْتِ عِنْدَمَا يَلْمَسُهُ؟ مَا الْكَلِمَةُ الَّتِي تَحْذِفِينَهَا مِنْ كَلَامِي؟|All morning we’ve waited for the sun to come out from behind a cloud. Let’s take your second idea. Shut when water covers the stone. Or did you say touches? Which word do we take out?
+نَحْذِفُ يُغَطِّي.|Take out “covers”.|She scratches a cloudy-day mark on the step.
!نَحْذِفُ يَلْمَسُ.|Take out “touches”.|The point is the first wet line at the foot of the stone.
^3:2|Hanan|الرِّيحُ فِي أُذُنِي وَصَوْتُ الْجَرَسِ مِنْ بَعِيدٍ. حَتَّى الْبَصَلُ عِنْدِي يَسْبَحُ. نَأْخُذُ بِالْحَجَرِ غَدًا. قُلْتُ لِلُبْنَى عِنْدَمَا يُغَطِّي الْمَاءُ الْحَجَرَ. أَيَّ كَلِمَةٍ أُبَدِّلُهَا لِيَكُونَ الْأَمْرُ عِنْدَ أَوَّلِ الْمَاءِ؟|Wind in my ears and the bell in the distance. Even the onions are swimming. Tomorrow let’s use the stone. I told Lubna “when the water covers it”. Which word needs changing to get it at the first touch?
+كَلِمَةَ يُغَطِّي.|“Covers”.|The onions go back in the ground.
!كَلِمَةَ الْحَجَرِ.|“Stone”.|The stone is doing its job. How high is the water?
^3:3|Hanan|تَعِبْتُ مِنَ الْجُلُوسِ هُنَا. أَمَامَنَا حَجَرٌ أَبْيَضُ لَا يَغِيبُ عَنِ الْعَيْنِ. سَمِعْتُ مَنْ يَقُولُ يُغَطِّي الْمَاءُ الْحَجَرَ وَمَنْ يَقُولُ يَلْمَسُهُ الْمَاءُ. مَا الَّذِي يَأْخُذُ وَقْتًا أَطْوَلَ وَيُؤَخِّرُ نَصِيبَ الْحُقُولِ؟|I’m tired of sitting here. There’s a white stone anybody can see. Someone says the water should cover it. Somebody else says touch it. Which takes longer and delays the fields?
+أَنْ يُغَطِّيَهُ.|To cover it.|Hanan puts her stool away. Touch will do for her too.
!أَنْ يَلْمَسَهُ.|To touch it.|Which happens when just one edge gets wet?

@Shafi|سَهْلٌ. أَنَا أَحْفَظُهَا. إِذَا اقْتَرَبَ الْمَاءُ مِنَ الْحَجَرِ فَأَغْلِقِي الْبَابَ الْأَيْمَنَ يَا لُبْنَى وَافْتَحِي الْأَيْسَرَ. تَقُولُ حَنَانُ إِنِّي أَنْقَصْتُ مِنْ حَقِّهَا. مَا الَّذِي قُلْتُهُ غَيْرَ الَّذِي سَمِعْتُهُ؟|Easy. I know it. When water comes near the stone shut the right gate, Lubna. Open the left. Hanan says I’ve cut her share. What did I say differently?
+قُلْتَ اقْتَرَبَ.|You said “came near”.|His dry thumb stops a finger’s width from her wet line.
!قُلْتَ الْأَيْسَرَ.|You said “left”.|Left really is the gate to the fields.

@Lubna|أُرِيدُهَا فِي ثَلَاثِ كَلِمَاتٍ أَضَعُ لِكُلِّ وَاحِدَةٍ مِنْهَا حَصَاةً عَلَى الْحَائِطِ. نَبْدَأُ بِالْحَدِيقَةِ وَنَنْتَظِرُ الْحَجَرَ وَنَنْتَهِي بِالْحُقُولِ. هَا هُوَ الْمَاءُ يَلْمَسُهُ. مَا الَّذِي أُغْلِقُهُ قَبْلَ أَنْ أَفْتَحَ الْأَيْسَرَ؟|Three words. I’ll lay a stone for each. Garden first. Wait for the stone. Finish with the fields. Water’s touching it. Which gate do I shut before opening the left?
+أَغْلِقِي الْأَيْمَنَ.|Shut the right.|The garden stops filling, but the fields stay dry.
!اِفْتَحِي الْأَيْسَرَ فَوْرًا.|Open the left straight away.|Both open at once? Close one before you open the other.

@Shafi|الْعَجَلَةُ الْيُسْرَى لَمْ تَتَحَرَّكْ مُنْذُ عَامٍ. طَرَفُ الْحَبْلِ فِي يَدِي وَطَرَفُهُ الثَّانِي فِي يَدِ حَنَانَ. كُنَّا نَعْرِفُ فِي الْوَاحَةِ كَيْفَ نَجْذِبُهُ فِي وَقْتٍ وَاحِدٍ. مَاذَا كُنَّا نَعُدُّ قَبْلَ أَنْ نَجْذِبَ؟|That left wheel hasn’t moved for a year. I hold one end and Hanan has the other. In the Oasis we knew how to pull together. What did we count to?
+إِلَى ثَلَاثَةٍ.|Three.|It goes. The two of them sit down very suddenly on the bank.
!إِلَى ثَلَاثِينَ.|Thirty.|Thirty was the walk across the market. This is quicker.

#On the new board|اِسْقُوا الْحَدِيقَةَ أَوَّلًا. عِنْدَمَا يَلْمَسُ الْمَاءُ الْحَجَرَ الْأَبْيَضَ أَغْلِقُوا الْبَابَ الْأَيْمَنَ. ثُمَّ اِفْتَحُوا الْبَابَ الْأَيْسَرَ لِيَجْرِيَ الْمَاءُ إِلَى الْحُقُولِ. تَحْتَ هَذَا الْكَلَامِ مَكَانٌ خَالٍ يَكْفِي لِسَطْرٍ آخَرَ.|Water the garden first. At the first touch of water on the white stone close the right gate. Then open the left gate for the fields. Below, room for one more line.

@Hanan|سَمِعْتُ صَوْتَ التُّرَابِ يَشْرَبُ الْمَاءَ. لَمْ يَبْقَ أَحَدٌ عَلَى هَذَا الْحَائِطِ غَيْرُ حُسَامٍ. جَرَّتُهُ قُرْبَ قَدَمِهِ كَمَا كَانَتْ فِي الصَّبَاحِ. هَلْ نَذْهَبُ إِلَى الْبُسْتَانِ أَمْ بَقِيَ لَكِ سُؤَالٌ صَغِيرٌ؟|I heard the earth drinking. Nobody on the wall now but Husam. His jar still by his foot exactly as it was this morning. Shall we go on to the orchard or do you have one more little question?
+وَأَنْتَ يَا حُسَامُ؟|And you, Husam?|Husam takes the jar between his knees and looks towards his trees.
+نَذْهَبُ إِلَى الْبُسْتَانِ.|Let’s go to the orchard.|A week later a brown row shows among the green ones. An empty jar waits at the end.

@Husam|كَانَ الْمَاءُ الَّذِي يَفِيضُ مِنْ حَدِيقَةِ حَنَانَ يَأْتِي إِلَى أَشْجَارِي. أَمْرُكُمْ جَمِيلٌ. نَفَعَ الْحَدِيقَةَ وَالْحُقُولَ. وَمِنَ الْيَوْمِ لَا تَصِلُ قَطْرَةٌ إِلَى آخِرِ صَفٍّ فِي بُسْتَانِي. هَلْ لِأَشْجَارِي مَكَانٌ عَلَى اللَّوْحِ؟|The water that ran over the garden used to reach my trees. A fine rule. Good for garden and fields. From today not one drop for the last row of my orchard. Is there room for the trees on your board?
+نَأْخُذُ مِنْ كُلِّ نَصِيبٍ قَلِيلًا لَكَ.|A little from each share for you.|Both hands go up at once. Husam waits. Both come down again.
+أَدَعُ اللَّوْحَ كَمَا هُوَ.|Leave the board as it is.|He picks up his jar and walks down to the well.
^9:1|Husam|أَعْرِفُ هَذِهِ الْجَرَّةَ. تَرَكْتُهَا تَحْتَ آخِرِ شَجَرَةٍ فِي الصَّفِّ يَوْمَ جَفَّ الْمَجْرَى. كَانَ يَأْتِينَا مَا زَادَ عَلَى نَصِيبِ الْحَدِيقَةِ. هَلْ نَرْجِعُ مَعًا إِلَى اللَّوْحِ وَنَسْأَلُهُمَا عَنْ نَصِيبِ الْأَشْجَارِ؟|I know that jar. I left it there the day the channel dried up. We used to get whatever was left after the garden. Will you come back to the board with me to ask about the trees?
+نَطْلُبُ مِنْهُمَا قَلِيلًا لِلْأَشْجَارِ.|Ask for a little from both of them.|Lubna has a new strip of chalk. A little water finds the last tree.
+نَتْرُكُ الْأَمْرَ كَمَا هُوَ.|Leave it as it stands.|The brown line is still there when you leave.

@Lubna|إِذَا كَانَ غَدًا يَوْمُ غَيْمٍ فَمَنْ يَعْرِفُ مَتَى يَنْتَهِي نَصِيبُ الْحَدِيقَةِ؟ أَنَا سَأَكُونُ خَلْفَ هَذِهِ النَّافِذَةِ أَيْضًا. أَبْقِي لِي الْكَلِمَةَ الَّتِي اتَّفَقْتُمْ عَلَيْهَا فِي أَوَّلِ السَّطْرِ. مَتَى أُغْلِقُ؟|What if it’s cloudy tomorrow? I’ll be behind this window again. Leave the word you agreed on at the head of the line. When do I shut the gate?
+عِنْدَمَا يَلْمَسُ الْمَاءُ الْحَجَرَ.|When the water touches the stone.|She fixes a little row of three pebbles under your words.
!عِنْدَمَا يَقْتَرِبُ مِنَ الْحَجَرِ.|When it comes near the stone.|Shafi tried that one. Hanan says to try once more.

=Chalk for the wall|عِنْدَمَا يَلْمَسُ الْمَاءُ الْحَجَرَ أَغْلِقِي الْبَابَ.|When water touches the stone, shut the gate.
>عُدْتُ عِنْدَ الْمَسَاءِ فَوَجَدْتُ عَلَى الْحَائِطِ بِخَطِّ صَبِيٍّ الْحَدِيقَةُ ثُمَّ الْحُقُولُ ثُمَّ مَنْ؟|That evening in a boy’s hand on the wall. Garden, then fields, then who?
`),xn=I("STO-FRM-3",`
~فَاكِهَةٌ|fākiha|fruit
~حُلْوٌ|ḥulw|sweet
~حَامِضٌ|ḥāmiḍ|sour
~طَرِيٌّ|ṭariyy|soft
~صُلْبٌ|ṣulb|firm
~نَاضِجٌ|nāḍij|ripe
~رُمَّانٌ|rummān|pomegranate

@Dalia|ثَلَاثُ جِرَارٍ وَثَلَاثُ بِطَاقَاتٍ. وَضَعْتُ عَلَى كُلِّ جَرَّةٍ بِطَاقَةً وَكَتَبْتُ عَلَيْهَا فَاكِهَةٌ. هَلْ كَذَبْتُ فِي شَيْءٍ مِمَّا كَتَبْتُ؟ قَالَتْ أَسْمَاءُ إِنَّ الْمُشْتَرِيَ يَسْتَطِيعُ أَنْ يَقُولَ لِي مَا فِيهَا قَبْلَ أَنْ أَكْتُبَ. مَا رَأْيُكِ؟|Three jars, three labels. I wrote “fruit” on every one. Untrue? Asma says a buyer could have told me that before I picked up the pen. What do you think?
+كَلَامُكِ صَحِيحٌ.|It’s true.|She goes on writing the fourth label. You watch Asma slide the other jars out of reach.
+لَا أَعْرِفُ أَيَّهَا أَخْتَارُ.|I wouldn’t know which to choose.|She uncovers the jars and gives you a spoon.

@Asma|الَّذِي يَأْتِي إِلَى هَذِهِ السُّوقِ يَأْكُلُ قِطْعَةً قَبْلَ أَنْ يَشْتَرِيَ. أَمَّا الَّذِي يَنْتَظِرُ فِي بَيْتِهِ عَلَى الْجَبَلِ فَلَا يَرَى إِلَّا الْكَلِمَةَ الْمَكْتُوبَةَ. أَعْرِفُ كَلِمَةً تَبِيعُ كُلَّ شَيْءٍ. مَا ضِدُّ حَامِضٍ؟|In this market a buyer tastes a piece. Somebody waiting on the Mountain sees only the label. I know a word that sells everything. What’s the opposite of sour?
+حُلْوٌ.|Sweet.|She copies it on a scrap of the wrapper to try it for size.
!صُلْبٌ.|Firm.|You could have a firm fruit with a sour taste. Asma is asking about flavour.

#Salih’s three samples|فِي الْجَرَّةِ الصَّفْرَاءِ قِطَعٌ مِنَ الْإِجَّاصِ الطَّرِيِّ. وَفِي الْوُسْطَى حَبُّ الرُّمَّانِ الَّذِي قَطَفْنَاهُ أَمْسِ. وَفِي الْجَرَّةِ الْحَمْرَاءِ شَرَائِحُ مِنَ التُّفَّاحِ الصُّلْبِ. لِكُلِّ جَرَّةٍ مِلْعَقَةٌ تَجِدِينَهَا فِي كَأْسٍ عِنْدَهَا.|Yellow, soft pear pieces. Middle, pomegranate seeds picked yesterday. Red, slices of firm apple. There’s a spoon in a cup beside each jar.

@Salih|ذُوقِي مَا فِي الْأُولَى. تَسْتَطِيعِينَ أَنْ تَقْسِمِي الْقِطْعَةَ بِطَرَفِ الْمِلْعَقَةِ. وَفِي آخِرِ الْكَأْسِ شَرَابٌ حُلْوٌ لَمْ نَضَعْ فِيهِ سُكَّرًا. لِمَاذَا تَخْتَارِينَ هَذَا النَّوْعَ لِمَنْ يُحِبُّ الْفَاكِهَةَ اللَّيِّنَةَ؟|Try the first. You can divide it with the tip of the spoon. The juice in the bottom’s sweet without any sugar. Why choose this one for somebody who likes soft fruit?
+لِأَنَّهُ طَرِيٌّ وَحُلْوٌ.|Because it’s soft and sweet.|The piece slides off the spoon into your cup.
!لِأَنَّهُ صُلْبٌ.|Because it’s firm.|One touch of the spoon and you had two pieces.

@Salih|وَالْآنَ اقْسِمِي شَرِيحَةً مِنَ التُّفَّاحِ بِالْمِلْعَقَةِ نَفْسِهَا. أَرَى أَنَّكِ تَحْتَاجِينَ إِلَى يَدَيْكِ مَعًا. قَدْ تَمَّ نُضْجُهُ وَبَقِيَ صُلْبًا. لِمَاذَا تَخْتَارِينَهُ لِرَجُلٍ يُحِبُّ أَنْ يَسْمَعَ صَوْتًا حِينَ يَأْكُلُ؟|Break an apple slice with that spoon. Both hands this time. It’s ripe and it’s still firm. Why might a man who likes a crunch choose it?
+لِأَنَّهُ نَاضِجٌ وَصُلْبٌ.|Because it’s ripe and firm.|Asma hears the crunch and fetches another slice for herself.
!لِأَنَّهُ لَمْ يَنْضَجْ بَعْدُ.|It isn’t ripe yet.|Firm doesn’t mean unripe. Look at Salih’s words again.

@Dalia|تَمَهَّلِي مَعَ الرُّمَّانِ. جَرَّبْتُهُ فِي الصَّبَاحِ فَأَغْمَضْتُ عَيْنَيَّ وَبَقِيَتَا كَذَلِكَ حَتَّى ضَحِكَ صَالِحٌ. دَعِينِي أَخْتَبِرْ مَا حَفِظْتِهِ. أَدُلُّكِ عَلَى الطَّعْمِ وَتَدُلِّينَنِي عَلَى الْجَرَّةِ. أَيُّهَا أَشَدُّ حُمُوضَةً؟|Careful with the pomegranate. I tried it this morning. My eyes stayed screwed shut till Salih laughed. I’ll give you a taste word. Point to the jar. Which fruit is sourest?
+الرُّمَّانُ.|Pomegranate.|Salih makes a face before the spoon gets near him.
!الْإِجَّاصُ.|Pear.|Try starting with yellow again. Sweet even in the bottom of the cup.

@Asma|يَحْمِلُ هَذِهِ الْجَرَّةَ رَجُلٌ لَا أَعْرِفُ اسْمَهُ إِلَى بَيْتٍ لَا أَعْرِفُ مَنْ فِيهِ. اِنْظُرِي إِلَى حَبِّ الرُّمَّانِ. كَأَنَّهُ قِطَعٌ مِنَ الزُّجَاجِ الْأَحْمَرِ. لَوْ كَتَبْنَا حُلْوٌ عَلَى الْبِطَاقَةِ لَمْ يَعْتَرِضْ أَحَدٌ هُنَا. مَاذَا نَكْتُبُ؟|A man whose name I don’t know takes this jar to people we’ve never met. Look at the seeds. Little pieces of red glass. Nobody here will object if we write sweet. What goes on the label?
+رُمَّانٌ حَامِضٌ.|Sour pomegranate.|Asma writes the two words and looks at you.
+رُمَّانٌ حَامِضٌ يُحْسِنُ طَعْمَ الْعَدَسِ.|Sour pomegranate, good with lentils.|She rules a longer line to fit your extra words.
+رُمَّانٌ حُلْوٌ.|Sweet pomegranate.|It sells before the lid goes on. The man tucks it under his coat for the climb.

#On a small square from the Mountain|نُرِيدُ طَعَامًا لِبَيْتٍ فِيهِ رَجُلٌ عَادَ مِنَ الطَّرِيقِ بَعْدَ سَفَرٍ طَوِيلٍ. نَطْلُبُ شَيْئًا حُلْوًا لَهُ وَشَيْئًا حَامِضًا لِقِدْرٍ مِنَ الْعَدَسِ. مَنْ يَعْرِفُ طَعْمَهُمَا فَلْيَكْتُبْ لَنَا عَلَى الْجَرَّةِ.|One of our household is back from a long journey. Something sweet for him and something sour for the lentil pot. Whoever knows the taste, please write on the jar.

@Salih|فِي الْمَسَاءِ يَأْكُلُونَ فِي ضَوْءِ مِصْبَاحٍ وَاحِدٍ. لَا أَحْسَبُ أَنَّهُمْ يَرَوْنَ لَوْنَ الْوِعَاءِ كَمَا نَرَاهُ نَحْنُ هُنَا. فَإِنْ قَرَأَ فَوْزِيٌّ مَا كَتَبْتِهِ لِلرُّمَّانِ فَإِلَى أَيْنَ يَحْمِلُهُ؟|There’s only one lamp at supper. They won’t see the colour as we do. If Fawzi reads what you wrote on the pomegranate, where will he take it?
+إِلَى الْقِدْرِ.|To the pot.|Salih wraps your jar in a scrap of paper and ties it twice.
!إِلَى الرَّجُلِ التَّعِبِ.|To the tired man.|The label says sour. Read his request again.
^6:2|Salih|بَعْدَ أَنْ خَرَجَ الرَّجُلُ نَظَرْتُ فِي النُّسْخَةِ الَّتِي بَقِيَتْ عِنْدَ أَسْمَاءَ. أَنْتِ تَعْرِفِينَ طَعْمَ الرُّمَّانِ وَأَنَا أَعْرِفُهُ. وَلَكِنَّ فَوْزِيًّا لَمْ يَذُقْهُ بَعْدُ. إِذَا صَدَّقَ مَا عَلَى الْبِطَاقَةِ فَلِمَنْ يُقَدِّمُهُ؟|After the man left, I looked at Asma’s copy. You know what the pomegranate tastes like. So do I. Fawzi doesn’t. If he believes your label, who gets it?
+يُقَدِّمُهُ لِلرَّجُلِ التَّعِبِ.|The tired traveller.|Salih keeps his finger under the word sweet. Neither of you can see the road from here.
!يَضَعُهُ فِي الْقِدْرِ.|He puts it in the pot.|The cook won’t know which one’s sour. What did you write?

@Dalia|لَا أَزَالُ أَكْتُبُ كَلِمَةَ فَاكِهَةٍ عَلَى الْبِطَاقَةِ. وَلَكِنِّي جَعَلْتُ تَحْتَهَا مَكَانًا لِمَنْ يَذُوقُهَا أَوَّلًا. يَأْتِي يَحْيَى بَعْدَ الظُّهْرِ. إِنْ كَانَتْ لِي كَلِمَةٌ وَاحِدَةٌ أَسْأَلُهُ عَنْهَا فَمَا هِيَ؟|I’m still writing fruit. But I’ve left a space underneath for whoever tries it first. Yahya comes this afternoon. If I’m to ask him for one word what shall it be about?
+عَنِ الطَّعْمِ.|The taste.|She puts a clean spoon beside his chair.
+عَنِ الرَّائِحَةِ.|The smell.|She puts a lid on each cup till he arrives.

@Yahya|أَذُوقُ قِطْعَةً مِنَ التُّفَّاحِ وَتَحْتَ يَدِي الْجَرَّةُ. سَأَلَتْنِي دَالْيَا عَنْ كَلِمَةٍ وَاحِدَةٍ. هَلْ تَنْفَعُهَا كَلِمَةٌ تَصِفُ لَوْنَ الْجَرَّةِ مِنَ الْخَارِجِ أَمْ أَصِفُ لَهَا مَا ذُقْتُهُ؟|I taste a piece of apple. The jar’s under my hand. Dalia asked me for one word. Would a word describing the colour of the outside help or should I describe what I tasted?
+صِفْ لَهَا الطَّعْمَ.|Describe the taste.|He tastes a second piece before deciding. Dalia waits with the pen in the air.
!صِفْ لَهَا اللَّوْنَ.|Describe the colour.|He offers her a second spoon to see for herself.
^9:1|Yahya|لَا تَفْتَحِي لِي الْجِرَارَ. اِفْتَحِي هَذِهِ الْكَأْسَ وَحْدَهَا. أَعْرِفُ رَائِحَةَ التُّفَّاحِ مِنْ آخِرِ الْبُسْتَانِ. لَوْ أَرَدْتُ أَنْ أَشْرَحَ لَهَا مَا شَمَمْتُ هَلْ أَصِفُ لَهَا لَوْنَ الْجَرَّةِ أَمْ مَا فِيهَا؟|Don’t open the jars for me. Just this cup. I know the smell of an apple from the far end of the orchard. Should I describe the colour of the jar or what’s inside it?
+صِفْ لَهَا مَا فِيهَا.|Describe what’s inside.|He says one word. Dalia writes it under hers.
!صِفْ لَهَا اللَّوْنَ.|Describe its colour.|The colour didn’t carry down the orchard.

@Dalia|سَقَطَتِ الْبِطَاقَةُ الْأَخِيرَةُ مِنَ الْجَرَّةِ وَبَقِيَتِ الْجَرَّةُ عِنْدِي. لَمْ يَقْرَبْهَا أَحَدٌ. هَلْ تَكْتُبِينَ لِي سَطْرًا عَنِ الرُّمَّانِ الَّذِي ذُقْنَاهُ مَعًا لِأَضَعَهُ فِي دَفْتَرِي عِنْدَ تَارِيخِ هَذَا الْيَوْمِ؟|The last label’s fallen off and nobody will go near the jar. For my own book, what did you think of the pomegranate we tasted? I want to put it beside today’s date.
+كَانَ شَدِيدَ الْحُمُوضَةِ.|It was very sour.|She opens the book. The lid stays on the jar.
!كَانَ حُلْوًا جِدًّا.|Very sweet.|Salih puts down the spoon with a shudder.

=Dalia’s tasting book|ذُقْنَا الرُّمَّانَ الْيَوْمَ فَكَانَ شَدِيدَ الْحُمُوضَةِ.|Today we tasted very sour pomegranate.
>كَتَبَتْ دَالْيَا كَلِمَةً وَاحِدَةً عَلَى آخِرِ جَرَّةٍ. مَجْهُولٌ.|Dalia wrote one word on the last jar. Unknown.
`),Ln=I("STO-FRM-4",`
~حَوْضٌ|ḥawḍ|a trough
~شَقٌّ|shaqq|a crack
~مَفْتُوحٌ|maftūḥ|open
~وَحْدَهَا|waḥdahā|on her own
~عِجْلٌ|ʿijl|a calf
~أُبَلِّغُ|uballighu|I report

@Yahya|أَوَّلَ مَرَّةٍ رَأَيْتُكِ فِيهَا كُنْتُ أَعُدُّ السَّمَكَ عِنْدَ الْعَيْنِ. وَأَنَا هُنَا أَيْضًا أَعُدُّ. عَلَى هَذَا الْعَمُودِ خَطٌّ صَغِيرٌ لِكُلِّ بَقَرَةٍ خَرَجَتْ مِنَ الْبَابِ. لَا تَسْأَلِي سُمَيَّةَ. عُدِّيهَا لِي أَنْتِ. كَمْ وَجَدْتِ؟|I was counting fish at the Spring the first time we met. Still counting. One small line on that post for each cow that went through. Don’t ask Sumayya. Count them yourself. How many?
+تِسْعُ بَقَرَاتٍ.|Nine cows.|Yahya rubs his thumb down the line of cuts to check.
!ثَلَاثُ بَقَرَاتٍ.|Three cows.|Count the first three, then keep going down the post.

@Yahya|مَرَّتْ ثَمَانٍ مِنْهَا بِالْحَوْضِ. وَقَفَتِ التَّاسِعَةُ عِنْدَ بَابِ الْحَظِيرَةِ وَحْدَهَا. لَمْ تَشْرَبْ مَعَ الْبَقِيَّةِ. أَرَى أَثَرَ أَقْدَامِهَا فِي التُّرَابِ وَلَا أَرَى شَيْئًا مِنَ الْمَاءِ عَلَى الْأَرْضِ هُنَاكَ. مَا الَّذِي رَأَيْنَاهُ؟|Eight came to the trough. The ninth stood apart at the barn door. She didn’t drink with them. I can see her tracks. No water on that patch of ground. What did we see?
+وَقَفَتْ وَحْدَهَا وَلَمْ تَشْرَبْ.|She stood alone and didn’t drink.|He repeats the two things exactly.
+هِيَ مَرِيضَةٌ.|She’s ill.|Dawud hears. By the time you get to the gate he’s taken the others to the far field.

#Dawud’s morning list|عُدَّ الْبَقَرَ عِنْدَ الْخُرُوجِ. اُنْظُرْ فِي الْحَوْضِ وَاذْكُرْ لِي مِقْدَارَ مَا فِيهِ مِنَ الْمَاءِ. إِنْ وَجَدْتَ شَقًّا فِي الْحَوْضِ أَوْ شَيْئًا مَكْسُورًا فِي الْبَابِ فَأَخْبِرْنِي قَبْلَ أَنْ تَشْرَعَ فِي إِصْلَاحِهِ.|Count the cows as they leave. Tell me how much water is in the trough. Report any crack or break in the gate before starting a repair.

@Sumayya|لَا تَقِفِي فِي الْفَتْحَةِ. إِذَا خَرَجَتْ شَاةٌ مِنْ هُنَا لَحِقَتْ بِهَا الْبَقِيَّةُ. نَادَيْتُ يَحْيَى فَجَاءَ بِحَبْلٍ وَوَقَفَ يَنْتَظِرُ. مَاذَا يَفْعَلُ قَبْلَ أَنْ يَرْبِطَ الْبَابَ بِالْعَمُودِ؟|Mind the gap. One sheep out, the others follow. Yahya brought a rope and now he’s waiting. What comes before he ties the gate to the post?
+يُبَلِّغُ دَاوُدَ.|He reports it to Dawud.|Yahya turns round, already halfway through the report.
!يُصْلِحُ الْبَابَ.|He mends it.|Read the last line of the list first.

@Dawud|أَبْدَأُ مِنَ الْحَوْضِ. أَرَى أَنَّ الْمَاءَ بَلَغَ نِصْفَهُ وَأَنَّ الْقَطَرَاتِ تَخْرُجُ مِنْ مَكَانٍ وَاحِدٍ تَحْتَهُ. ثُمَّ أَنْظُرُ إِلَى الْبَابِ ثُمَّ إِلَى أَثَرِ الْبَقَرَةِ الْأَخِيرَةِ. دُلِّينِي عَلَى كُلِّ مَكَانٍ. مَا مِقْدَارُ الْمَاءِ؟|Start with the trough. Water halfway up. Drops coming out underneath it in one place. Next the gate. Then the last cow’s tracks. Point each out to me. How much water?
+الْحَوْضُ نِصْفُهُ مَمْلُوءٌ.|The trough’s half full.|He marks the level. Sumayya closes the gap in the gate.
!الْحَوْضُ فَارِغٌ.|The trough’s empty.|A blue line is visible from the step.

@Dawud|اِقْتَرِبِي مِنِّي قَلِيلًا. يَحْيَى يُخْبِرُنِي عَنْ كُلِّ مَا يَرَاهُ قَبْلَ أَنْ أَتَنَاوَلَ فَطُورِي. وَمَا أَكْتُبُهُ لَهُ فِي اللَّيْلِ أَجِدُهُ فِي مَكَانِهِ صَبَاحًا لَمْ تَمَسَّهُ يَدٌ. لَا يَقْرَأُ قَائِمَتِي، أَلَيْسَ كَذَلِكَ؟|A quiet word. Yahya tells me everything he sees before I’ve had breakfast. Every list I leave at night is still there in the morning untouched. He can’t read it, can he?
+اِسْأَلْهُ أَنْتَ.|Ask him yourself.|Dawud takes the paper down and goes to sit by Yahya.
+لَمْ أَرَهُ يَقْرَؤُهَا.|I’ve never seen him read it.|Dawud asks whether you’ve ever seen anybody teach him.
+أَقْرَؤُهَا لَهُ مَا دُمْتُ هُنَا.|I’ll read it to him while I’m here.|You agree to come to the gate before the others wake.
+لَعَلَّهُ كَانَ مَشْغُولًا.|Maybe he was busy.|Dawud puts the list up in the same place that evening.

@Yahya|جَلَسَ دَاوُدُ عِنْدِي وَقَالَ لِي مَا الَّذِي تَصْنَعُهُ بِوَرَقَتِي؟ قُلْتُ أَحْفَظُهَا مِنَ الْهَوَاءِ حَتَّى تَأْتِيَ وَتَقُولَ مَا فِيهَا. ضَحِكَ قَلِيلًا. أَتَقْرَئِينَ لِي أَوَّلَ سَطْرٍ حَتَّى أَرَى أَيْنَ تَقَعُ كَلِمَةُ الْبَقَرِ؟|Dawud asked what I did with his paper. I said I keep it safe from the wind till you get here to tell me what’s on it. He laughed a little. Read me the first line so I can find the word for cows?
+عُدَّ الْبَقَرَ عِنْدَ الْخُرُوجِ.|Count the cows as they leave.|His finger stops on the second word.
!اِفْتَحِ الْبَابَ.|Open the gate.|That doesn’t tell him what to count.
^5:1|Yahya|هَلْ رَأَيْتِنِي أَقْرَأُ؟ سَأَلَنِي دَاوُدُ هَذَا السُّؤَالَ وَأَنَا أَعُدُّ الْبَقَرَ. لَمْ أُجِبْهُ حَتَّى انْتَهَيْتُ مِنَ الْعَدِّ لِئَلَّا أَبْدَأَ مِنْ جَدِيدٍ. تَعَالَيْ أَرِينِي الْكَلِمَةَ الَّتِي تَدُلُّ فِي السَّطْرِ الْأَوَّلِ عَلَى مَا أَعُدُّهُ كُلَّ صَبَاحٍ.|Ever seen me read? That’s what Dawud asked while I was counting cows. I waited till I’d finished counting so I wouldn’t have to start again. Point to what I count in the first line.
+الْبَقَرَ.|The cows.|He copies the word on the gatepost above the first cut.
!الْبَابَ.|The gate.|There’s only one gate.
^5:2|Yahya|جِئْتِ قَبْلَ الْفَجْرِ كَمَا وَعَدْتِ. أَرَى ضَوْءَ مِصْبَاحِكِ عَلَى الْحَائِطِ. هَلْ تَضَعِينَ الْوَرَقَةَ بَيْنَنَا وَنَقْرَأُ كَلِمَةً وَاحِدَةً كُلَّ صَبَاحٍ؟ أُرِيدُ أَنْ أَعْرِفَ مِنْ أَيِّ مَكَانٍ تَبْدَئِينَ وَمَا هِيَ الْكَلِمَةُ الَّتِي تَأْتِي بَعْدَ عُدَّ.|You came before dawn as promised. I see your lamp on the wall. Let’s do one word each morning with the paper between us. Where do you start and what comes after “count”?
+الْبَقَرَ.|The cows.|He copies it on the back and turns it over to compare.
!الشَّاةَ.|The sheep.|Sumayya keeps count of those.
^5:3|Yahya|بَقِيَتْ وَرَقَةُ دَاوُدَ عَلَى الْحَائِطِ وَنَزَلْتُ أَنَا إِلَى الْبُسْتَانِ. تَكْتُبُ دَالْيَا كَلِمَةً وَاحِدَةً عَلَى كُلِّ جَرَّةٍ. قُلْتُ لَهَا عَلِّمِينِي كَلِمَةً وَاحِدَةً مِنْ أَوَّلِ سَطْرٍ فِي وَرَقَتِهِ. أَتَعْرِفِينَ مَا الَّذِي أَعُدُّهُ كُلَّ صَبَاحٍ؟|Dawud’s sheet stayed on the wall. I went down to the orchard. Dalia puts a single word on each jar. I asked her for a single word from his first line. What do I count each morning?
+الْبَقَرَ.|The cows.|You recognise Dalia’s hand on a big label above his tally.
!الْجِرَارَ.|Jars.|He’s still the keeper of the yard.

#In a large hand|عِنْدَ بَابِ الْحَظِيرَةِ تِسْعُ عَلَامَاتٍ. تَحْتَ كُلِّ ثَلَاثِ عَلَامَاتٍ فَرَاغٌ صَغِيرٌ. أَعْرِفُ الْآنَ إِنْ نَسِيتُ وَاحِدَةً مَكَانَ الَّتِي نَسِيتُهَا. أَكْتُبُ هَذَا إِلَى مَنْ يَأْتِي إِلَى الْبَابِ بَعْدِي.|Nine marks on the barn door. A little space after each three. Now if I miss one I know where it should go. A note for whoever takes my place.

@Sumayya|خَرَجَتْ مِنْ وَرَاءِ الْحَظِيرَةِ بَقَرَةٌ وَمَعَهَا عِجْلٌ صَغِيرٌ. تِلْكَ الَّتِي رَأَيْنَاهَا وَحْدَهَا. أَمَّا الْآنَ فَلَا نَرَاهَا إِلَّا وَهُوَ يَتْبَعُهَا. إِنْ سَأَلَ دَاوُدُ عَمَّا كَانَ قَبْلَ الْفَجْرِ فَبِمَ نُجِيبُ؟|A cow came out from behind the barn with a little calf. The one we saw on her own. Now he follows her everywhere. What do we tell Dawud we saw before dawn?
+كَانَتْ وَحْدَهَا.|She was on her own.|He writes those words in the left margin.
!رَأَيْنَا الْعِجْلَ.|We saw the calf.|That was later.

@Yahya|أَيُّهُمَا أَسْهَلُ لِمَنْ يَقِفُ فِي هَذَا الْمَكَانِ غَدًا؟ أَتْرُكُ الْخُطُوطَ التِّسْعَةَ كَمَا هِيَ فِي صَفٍّ وَاحِدٍ أَمْ أَجْعَلُ بَيْنَ كُلِّ ثَلَاثَةٍ وَالَّتِي بَعْدَهَا فَرَاغًا قَدْرَ إِصْبَعٍ كَمَا فِي الْوَرَقَةِ؟|What’s easier for tomorrow’s keeper? Nine cuts in a line or the width of a finger after each group of three like the note suggests?
+ثَلَاثَةٌ ثُمَّ ثَلَاثَةٌ ثُمَّ ثَلَاثَةٌ.|Three, three, three.|Yahya spaces the marks down the post.
+أَتْرُكُهَا فِي صَفٍّ وَاحِدٍ.|Keep one line.|He leaves room underneath for a second line next season.

@Dawud|عِنْدَ بَابِي رَسَائِلُ مِنْ عَشَرَةِ أَشْخَاصٍ وَكُلُّهَا تَصِفُ مَا كَانَ فِي الْحَظِيرَةِ. وَاحِدَةٌ فَقَطْ تَذْكُرُ مَا رَأَتْهُ صَاحِبَتُهَا عِنْدَ الْحَوْضِ. لَوْ تَرَكْتِ لِي سَطْرًا عَنْهُ مَا الَّذِي تَكْتُبِينَهُ؟|Ten accounts of the barn at my door. Just one gives an observation about the trough. What would you put down for the trough?
+رَأَيْتُ فِي الْحَوْضِ شَقًّا.|I saw a crack in the trough.|He opens the repairs book.
!الْبَقَرَةُ مَرِيضَةٌ.|The cow’s ill.|Something you saw in the trough itself.

@Yahya|سَأَتْرُكُ لَكِ الْقَلَمَ. أُرِيدُ مِنْكِ جُمْلَةً أَسْتَطِيعُ أَنْ أَقْرَأَهَا لِدَالْيَا عِنْدَ الزِّيَارَةِ الْمُقْبِلَةِ. اُكْتُبِي لِي مَا فَعَلَتِ الْبَقَرَةُ وَمَا لَمْ تَفْعَلْهُ. هَلْ شَرِبَتْ مَعَ الْبَقَرِ؟|You take the pen. I’d like a line to read to Dalia next time I’m there. What the cow did and what she didn’t do. Did she drink with the others?
+لَمْ تَشْرَبْ مَعَهَا.|She didn’t drink with them.|He sits down to watch your pen.
!شَرِبَتْ مَعَهَا.|She did.|Eight came to the trough. What about the ninth?

=Two things you saw|وَقَفَتِ الْبَقَرَةُ وَحْدَهَا وَلَمْ تَشْرَبْ مَعَ الْبَقَرِ.|The cow stood apart and didn’t drink with the others.
>كَتَبَ يَحْيَى كَلِمَةَ الْبَقَرِ مَرَّةً أُخْرَى تَحْتَ كَلَامِي. مَلَأَتِ الْكَلِمَةُ السَّطْرَ كُلَّهُ.|Yahya wrote “the cows” one more time below my words. It filled the entire line.
`),Nn=I("STO-FRM-5",`
~صِينِيَّةٌ|ṣīniyya|a tray
~ذِرَاعٌ|dhirāʿ|an arm or an arm’s length
~خَيْطٌ|khayṭ|thread or string
~أَطْوَلُ|aṭwal|longer
~أَقْصَرُ|aqṣar|shorter
~عَرْضٌ|ʿarḍ|width

@Samah|لِعِمْرَانَ فِي طَرَفِ هَذِهِ السَّاحَةِ دُكَّانٌ تَدْخُلُهُ رَائِحَةُ خُبْزِي كُلَّ صَبَاحٍ. وَلِي فِي هَذَا الطَّرَفِ فُرْنٌ أَسْمَعُ عِنْدَهُ صَوْتَ مِنْشَارِهِ. عِنْدِي طَلَبٌ لَهُ الْيَوْمَ. أَيَسْتَطِيعُ أَنْ يُعِدَّ لِي صِينِيَّةً تَدْخُلُ فِي فُرْنِي؟|Imran’s shop at the far end of the court gets the smell of my bread. At my end I hear his saw. Can he prepare a tray that fits this oven?
+أَسْأَلُهُ عَنِ الصِّينِيَّةِ.|I’ll ask him about the tray.|She offers you a floury hand. The other one’s even flourier.
+دُلِّينِي عَلَى مَكَانِهَا.|Show me where it goes.|She shows the two sides of the opening. There’s a mark from the corner of the old tray.

@Imran|أَنَا لَا أَتْرُكُ هَذَا الْمَكَانَ قَبْلَ أَنْ أُتِمَّ عَمَلِي. وَالْفُرْنُ لَا يَأْتِي إِلَيَّ يَمْشِي. فَلَا بُدَّ مِنْ شَيْءٍ يَأْتِينِي بِقَدْرِ الْفَتْحَةِ بَيْنَ الْحَجَرَيْنِ. أَتُحْضِرِينَ لِي عَرْضَ الْفُرْنِ أَمْ عَرْضَ الْمَطْبَخِ؟|I can’t leave this bench till I’ve finished. The oven isn’t going to walk over. Something has to bring me the distance between the two stones. Do I want the width of the oven or the kitchen?
+عَرْضَ الْفُرْنِ.|The width of the oven.|He puts down his pencil and pushes his sleeve up.
!عَرْضَ الْمَطْبَخِ.|The width of the kitchen.|Nobody could carry a tray that big.

#On the old tray|صُنِعَتْ هَذِهِ الصِّينِيَّةُ لِفُرْنٍ غَيْرِ هَذَا الْفُرْنِ. رَدَّهَا الْخَبَّازُ مَرَّتَيْنِ لِأَنَّهَا أَعْرَضُ مِنَ الْبَابِ. وَقَطَعَ صَاحِبُهَا مِنْ طَرَفِهَا حَتَّى صَارَتْ أَضْيَقَ مِنْ رَغِيفٍ وَاحِدٍ. نَضَعُ عَلَيْهَا الْمَلَاعِقَ الْآنَ.|Made for a different oven. Twice the baker sent it back because it was too wide. Its owner shortened it till it was narrower than a loaf. Now we put spoons on it.

@Samah|أَمَامَكِ أَرْبَعُ طُرُقٍ. ذِرَاعُكِ مَعَكِ. وَهَذَا رَغِيفٌ مِنْ خُبْزِ الْأَمْسِ. وَهُنَا خَيْطٌ تَرَكَهُ عِمْرَانُ عِنْدَنَا. وَعَلَى الْبَابِ خَطٌّ بِطُولِ ذِرَاعِهِ وَضَعَهُ بِنَفْسِهِ. بِأَيِّ شَيْءٍ تَقِيسِينَ الْفَتْحَةَ؟|You have your arm. A loaf from yesterday. Imran’s string. And a line the length of his arm on the door. How will you measure it?
+بِذِرَاعِي.|My arm.|An arm and a bit. Samah records the bit with a mark on a scrap.
+بِذِرَاعِ عِمْرَانَ.|Imran’s arm.|The old mark reaches the opposite stone exactly.
+بِالرَّغِيفِ.|The loaf.|You put a mark in the flour. A small boy asks for a piece.
+بِالْخَيْطِ.|The string.|You stretch it between the stones, tie a knot and put it down for a moment.

@Imran|أَتَقُولِينَ ذِرَاعًا وَقَلِيلًا؟ ذِرَاعِي أَنَا تُسَاوِي ذِرَاعَكِ وَزِيَادَةَ كَفٍّ. لَوْ رَسَمْتُ عَلَى الْخَشَبَةِ خَطًّا عَلَى قَدْرِ ذِرَاعِي وَزِدْتُ عَلَيْهِ ذَلِكَ الْقَلِيلَ، مَاذَا يَحْدُثُ لِلصِّينِيَّةِ؟|An arm and a bit? My arm is a hand longer than yours. Suppose I put down the length of my arm and add your bit on the end. How would the tray come out?
+أَطْوَلَ مِمَّا نُرِيدُ.|Longer than we want.|He draws a cross over the end of his line.
!أَقْصَرَ مِمَّا نُرِيدُ.|Shorter than we want.|The longer arm is his. Put your hand beside his.
^3:1|Imran|رَأَيْتِ الْخَطَّ الَّذِي عَلَى الْبَابِ إِذَنْ. رَسَمْتُهُ يَوْمَ جَاءَ نُوحٌ يُرِيدُ لَوْحًا طُولُهُ ذِرَاعٌ. سَأَلْتُهُ عَنْ صَاحِبِ الذِّرَاعِ فَذَهَبَ فِي طَلَبِهِ وَلَمْ يَعُدْ. ذِرَاعُ مَنْ تَجِدِينَ فِي خَطِّ الْبَابِ؟|Saw my line, then. The day Nuh asked for a board an arm long I asked him whose arm. He went to find the owner and never came back. Whose arm did you find in the door mark?
+ذِرَاعُكَ أَنْتَ.|Your arm.|He fits his arm along the board and puts down a mark.
!ذِرَاعُ نُوحٍ.|Nuh’s arm.|That’s the one he went out looking for.
^3:2|Imran|هَذَا نِصْفُ رَغِيفٍ. وَعَلَى فَمِ الصَّبِيِّ فُتَاتٌ. هَلْ قِسْتِ الْفَتْحَةَ بِالرَّغِيفِ قَبْلَ أَنْ يَأْكُلَ مِنْهُ أَمْ بَعْدَ ذَلِكَ؟ إِنْ كَانَ الرَّغِيفُ تَامًّا وَقْتَ الْقِيَاسِ فَلَا بُدَّ لَنَا مِنْ رَغِيفٍ آخَرَ لَهُ مِثْلُ طُولِهِ.|Half a loaf. Crumbs round that boy’s mouth. Did you measure before he started eating or after? If it was whole we’ll need another just as long.
+قَبْلَ أَنْ يَأْكُلَ مِنْهُ.|Before he started.|The boy brings you a loaf a little longer than yesterday’s.
!بَعْدَ أَنْ أَكَلَ.|After.|Then who made the long mark in the flour?
^3:3|Imran|أَيْنَ الْخَيْطُ؟ كُنْتُ أَرَى مِثْلَهُ فِي يَدِ سُمَيَّةَ وَهِيَ تَذْهَبُ إِلَى الْحَظِيرَةِ. قَالَتْ إِنَّهَا سَتَرْبِطُ بِهِ عَنْزًا قَلِيلًا حَتَّى تُصْلِحَ الْبَابَ. لَوْ أَعَادَتْهُ إِلَيْكِ بِعُقْدَتَيْنِ فَأَيَّتُهُمَا عُقْدَتُكِ؟|Where’s the string? Sumayya had one on the way to the barn. Something about tying a goat for a moment while the gate’s mended. If it comes back with two knots, how will you know which is yours?
+أَقِيسُهُ مَرَّةً أُخْرَى.|Measure it again.|You find the first knot by holding both ends to the two marks.
!آخُذُ الْأَخِيرَةَ.|Use the last knot.|That would fit a goat.

@Imran|اُنْظُرِي إِلَى اللَّوْحِ. أَمَامَكِ خَطَّانِ عَلَى قَدْرِ الْفَتْحَةِ. أَنَا أُحَرِّكُ اللَّوْحَ حَتَّى يَكُونَ أَوَّلُهُ عِنْدَ الْخَطِّ الْأَوَّلِ وَتَقُولِينَ أَنْتِ إِنْ كَانَ طَوِيلًا أَوْ قَصِيرًا. مَتَى أَتَوَقَّفُ؟|Two marks show the opening. I’ll line up the start of each plank with the first mark. Tell me too long or too short. When do I stop?
+عِنْدَمَا يَصِلُ طَرَفُهُ إِلَى الْخَطِّ الثَّانِي.|When it reaches the second mark.|He lays it on a low bench and traces the end.
!عِنْدَ الْخَطِّ الْأَوَّلِ.|At the first mark.|That’s the near end.

@Samah|لَدَيْنَا الْآنَ قِيَاسَانِ. مَا وَجَدَهُ عِمْرَانُ عَلَى الْمَقْعَدِ وَمَا حَمَلْتِهِ إِلَيْهِ فِي الْمَرَّةِ الْأُولَى. أُحِبُّ أَحْيَانًا أَنْ يَبْقَى طَرَفٌ صَغِيرٌ خَارِجَ الْفُرْنِ. أَنَأْخُذُ الصِّينِيَّةَ الَّتِي تُنَاسِبُ الْفَتْحَةَ أَمِ الطَّوِيلَةَ؟|Two measures now. Imran’s bench and your first message. Sometimes I quite like having a little bit sticking out. Shall we take the tray that fits the opening or the long one?
+نَأْخُذُ الَّتِي تَدْخُلُ كُلُّهَا.|Take the one that fits.|Samah slides it in. Daylight vanishes from the far edge.
+الطَّوِيلَةَ.|The long one.|A hand’s width stays outside. It’s plenty of room for a name.

#In the kitchen book|وَرَدَتْ مِنْ عِنْدِ عِمْرَانَ صِينِيَّةٌ جَدِيدَةٌ. وَضَعَتْ سَمَاحُ عَلَيْهَا رَغِيفًا وَاحِدًا عَلَى قَدْرِ طُولِهَا. مَنْ أَرَادَ أَنْ يَعْرِفَ كَيْفَ كَانَ خُبْزُ هَذَا الْيَوْمِ فَلْيَسْأَلْ عَنِ الْوَلَدِ الَّذِي أَكَلَ نِصْفَ الرَّغِيفِ الْأَوَّلِ.|New tray from Imran. Samah made one loaf to run its length. Anyone wanting to know how today’s bread turned out should ask the boy who ate half the first loaf.

@Samah|رَفَعْتُ الرَّغِيفَ عَنِ الصِّينِيَّةِ وَقَلَبْتُهُ أَمَامَ الْوَلَدِ. نَظَرَ إِلَى الطَّرَفَيْنِ ثُمَّ سَأَلَنِي أَلَيْسَ عِنْدَكِ غَيْرُ هَذَا اللَّوْنِ؟ الرَّغِيفُ كُلُّهُ بِلَوْنٍ وَاحِدٍ. هَلْ بَقِيَ مِنْهُ شَيْءٌ بَيْنَ الْبَابِ وَالْحَائِطِ؟|I turned the loaf over. The boy looked at both ends and asked whether that was the only colour. Same brown from end to end. Was any of it left outside?
+دَخَلَ كُلُّهُ.|It all went in.|He takes the end he likes.
!بَقِيَ نِصْفُهُ.|Half stayed out.|Then the colour might have changed at the door.
^6:1|Samah|رَأَيْتُ فِي هَذَا الْمَطْبَخِ أَرْغِفَةً كَثِيرَةً. وَمَا رَأَيْتُ قَطُّ رَغِيفًا لَهُ طَرَفٌ بُنِّيٌّ وَطَرَفٌ أَبْيَضُ مِثْلُ هَذَا. خَطَرَ لِي اسْمٌ لَهُ. الرَّغِيفُ الطَّوِيلُ. أَيُّ الطَّرَفَيْنِ كَانَ خَارِجَ الْفُرْنِ؟|Never had a loaf in this kitchen that was brown at one end and white at the other. I’ve thought of a name. The long loaf. Which end was outside?
+الطَّرَفُ الْأَبْيَضُ.|The white end.|She puts it back to finish baking, then writes the new name beside the old price.
!الطَّرَفُ الْبُنِّيُّ.|The brown end.|That end spent the whole time in the heat.

@Nuh|سَمِعْتُ أَنَّ صَاحِبَ الْمِنْشَارِ لَا يَقْبَلُ طَلَبًا مِنْ أَحَدٍ إِذَا قَالَ لَهُ ذِرَاعًا وَسَكَتَ. حَمَلْتُ إِلَيْهِ لَوْحًا وَقُلْتُ لَهُ أُرِيدُ مِثْلَ هَذَا. فَبِأَيِّ شَيْءٍ يَسْأَلُنِي إِنْ ذَكَرْتُ الذِّرَاعَ؟|They say he won’t take an order if all you ask for is an arm’s length. I just brought him a board and said another like it. What will he ask if I mention an arm?
+ذِرَاعُ مَنْ؟|Whose arm?|He looks at both arms and then behind him.
!أَيْنَ الْخُبْزُ؟|Where’s the bread?|The bread question is yours.

@Imran|أُرِيدُ أَنْ أَتْرُكَ لَكِ أَثَرًا هُنَا. يَأْتِي أُنَاسٌ مِنَ الْجَبَلِ يَسْأَلُونَنِي عَنْ قَدْرِ الصِّينِيَّةِ وَيَعُودُونَ بِرَغِيفٍ. إِنْ وَضَعْتُ عَلَى الْبَابِ خَطًّا بِطُولِ ذِرَاعِكِ فَمَاذَا نَضَعُ عِنْدَهُ حَتَّى نَعْرِفَهُ؟|Leave a trace here. People come from the Mountain asking about a tray and go home with a loaf. If I mark your arm on this door what shall we put beside it to remember?
+تَارِيخَ الْيَوْمِ.|Today’s date.|He marks the day under yours and puts the year beside it.
+عَلَامَةَ سُنْبُلَةٍ.|An ear of wheat.|He carves one little ear leaning towards your line.

@Samah|وَهَذَا طَلَبِي إِلَى مَنْ يَأْتِي مِنْ بَعْدِكِ. نَقِيسُ الْفَتْحَةَ أَوَّلًا. لَا نَحْمِلُ الْفُرْنَ إِلَى عِمْرَانَ وَلَا نَطْلُبُ مِنْهُ أَنْ يَحْمِلَ دُكَّانَهُ إِلَيْنَا. مَاذَا يَفْعَلُ النَّجَّارُ بَعْدَ ذَلِكَ؟|Instructions for the next visitor. First measure the opening. Don’t bring Imran the oven and don’t ask him to bring his shop over here. What does the carpenter do next?
+ثُمَّ يُعِدُّ النَّجَّارُ الصِّينِيَّةَ.|Then the carpenter prepares the tray.|She underlines the first word.
!يَنْقُلُ الْفُرْنَ.|He moves the oven.|Samah shakes her head.

=The order of work|نَقِيسُ الْفَتْحَةَ ثُمَّ يُعِدُّ النَّجَّارُ الصِّينِيَّةَ.|We measure the opening, then the carpenter prepares the tray.
>قَالَ لِي عِمْرَانُ بَعْدَ ذَلِكَ إِنَّ رَجُلًا جَاءَهُ مِنَ الْجَبَلِ وَمَعَهُ ذِرَاعَانِ مِنَ الْخَيْطِ.|Imran told me later a man came from the Mountain carrying two arm-lengths of string.
`),Yn=I("STO-FRM-6",`
~حَصَادٌ|ḥaṣād|harvest
~حِصَّةٌ|ḥiṣṣa|share
~حَظِيرَةٌ|ḥaẓīra|barn or enclosure
~فَرِيقٌ|farīq|team
~بُحَّةٌ|buḥḥa|hoarseness
~أَخِيرًا|akhīran|lastly

@Nuh|تَعَالَيْ وَانْظُرِي إِلَى فَتْحِي. يَرْفَعُ قُبَّعَتَهُ إِلَى أَعْلَى وَيَفْتَحُ فَمَهُ ثُمَّ يَضَعُهَا عَلَى رَأْسِهِ. وَالَّذِينَ فِي الْحَقْلِ يَرْفَعُونَ قُبَّعَاتِهِمْ لَهُ وَيَعُودُونَ إِلَى الْعَمَلِ. هَلْ سَمِعْتِ صَوْتَهُ؟|Come and look at Fathi. He raises his hat and opens his mouth, then puts it back on his head. The people in the field raise their hats to him and go back to work. Did you hear him?
+مَا سَمِعْتُ شَيْئًا. أَصَابَتْهُ بُحَّةٌ شَدِيدَةٌ.|I heard nothing. He’s very hoarse.|Nuh brings a pencil.
!نَعَمْ، قَالَ لَنَا أَنْ نَرْفَعَ قُبَّعَاتِنَا.|Yes, he told us to raise our hats.|You saw him lift his hat. Did you hear anything?

@Fathi · in pencil|لِي ثَلَاثُ فِرَقٍ، وَلِكُلِّ فَرِيقٍ حَقْلٌ يَحْجُبُهُ عَنِ الْآخَرَيْنِ سُورٌ مِنَ الْقَصَبِ. هَلْ تَقِفِينَ مَكَانِي عَلَى الْعَرَبَةِ، أَمْ تَجْمَعِينَ رُؤَسَاءَ الْفِرَقِ الثَّلَاثِ تَحْتَ الشَّجَرَةِ؟|I have three teams, each in a field screened from the other two by a wall of reeds. Will you take my place on the cart or gather the three leaders under the tree?
+أَقِفُ عَلَى الْعَرَبَةِ وَأُنَادِي.|I’ll stand on the cart and call.|Carry each message all the way across.
+أَدْعُو الرُّؤَسَاءَ إِلَى هُنَا.|I’ll call the leaders over here.|Teach each one to call it back.

#One measure · Fathi’s folded note|لَنَا مِنَ الْحَصَادِ ثَلَاثُ حِصَصٍ مُتَسَاوِيَةٍ. حِصَّةٌ لِلْحَظِيرَةِ، وَحِصَّةٌ لِلْمَطْبَخِ، وَحِصَّةٌ لِمَكْتَبَةِ الْبُذُورِ. وَعَلَى بَابِ كُلِّ حَقْلٍ كَيْلٌ مِنَ الْخَشَبِ مِثْلُ الَّذِي تَحْتَ قَدَمَيْكِ تَمَامًا.|We have three equal shares of the harvest. A share for the barn, a share for the kitchen and a share for the seed library. At each field gate is a wooden measure exactly like the one under your feet.

@Nuh|سَأَكُونُ أُذُنَكِ فِي الطَّرَفِ الْبَعِيدِ. أَنْتِ تَقِفِينَ هُنَا وَأَنَا أَقِفُ هُنَاكَ بِقُرْبِ الْقَصَبِ. مَاذَا تُرِيدِينَ مِنِّي إِذَا وَصَلَ إِلَيَّ نِصْفُ الْكَلَامِ فَقَطْ؟|I’ll be your ear at the far end. You stand here and I’ll stand over there by the reeds. What shall I do if only half the words reach me?
+أَعِدْ مَا سَمِعْتِ وَقِفْ.|Repeat what you heard and stop.|He takes up his post.
!أَكْمِلْهُ مِنْ عِنْدِكَ.|Make up the rest yourself.|If he guesses right you’ll never know where the sound cuts out.
^1:1|Nuh|هُمَا هُنَا فِي الظِّلِّ وَأَنَا ثَالِثُهُمَا. سَأَذْهَبُ إِلَى أَبْعَدِ حَقْلٍ. مَاذَا تَطْلُبِينَ مِنِّي الْآنَ قَبْلَ أَنْ أَعُودَ إِلَى أَصْحَابِي الْمُنْتَظِرِينَ خَلْفَ الْقَصَبِ؟|Those two are here in the shade and I’m the third. I’m going to the farthest field. What do you want of me now before I go back to my friends waiting behind the reeds?
+أَنْ تُعِيدَ الْجُمْلَةَ أَمَامِي.|To repeat the sentence in front of me.|He repeats the whole question back to you.
!أَنْ تُنَادِيَ بَعْدَ ذَهَابِكَ.|To call out after you leave.|Then you’ll be too far apart to check the wording.

@Hanan|هَذَا طَرِيقُ الْحَظِيرَةِ، وَهُوَ أَبْعَدُ الطُّرُقِ. وَضَعْتُ عَلَى الْكَيْلِ قِطْعَةَ خَيْطٍ أَزْرَقَ لِئَلَّا يَخْتَلِطَ عَلَيَّ الْأَمْرُ. أَبِي وَاقِفٌ هُنَاكَ وَيَقُولُ إِنَّهُ يَسْتَطِيعُ حَمْلَ الْكَيْلِ وَحْدَهُ، وَهُوَ يَقُولُ ذَلِكَ كُلَّ عَامٍ. مَتَى نَتَحَرَّكُ نَحْنُ فِي الْحَقْلِ الْأَوَّلِ؟|This is the road to the barn, the longest road. I tied a piece of blue string to the measure so I wouldn’t muddle things. Father’s standing there saying he can carry the measure on his own. He says that every year. When do we leave in the first field?
+أَوَّلًا، يَحْمِلُ فَرِيقُ حَنَانَ حِصَّةَ الْحَظِيرَةِ.|First, Hanan’s team carries the barn’s share.|A blue thread runs through the call.
!أَخِيرًا تَخْرُجُونَ إِلَى الطَّرِيقِ.|You go out on the road last.|You’d keep them waiting for the longest walk.

@Shafi|بَيْنِي وَبَيْنَ الْمَطْبَخِ خَنْدَقٌ، وَفَوْقَ الْخَنْدَقِ لَوْحٌ ضَيِّقٌ. لَا يُمْكِنُنَا أَنْ نَمُرَّ وَحَنَانُ آتِيَةٌ مِنَ الْجَانِبِ الْآخَرِ. أَمْسِ الْتَقَيْنَا فِي مُنْتَصَفِ اللَّوْحِ، فَجَلَسْنَا لِنَأْكُلَ مَا فِي السَّلَّةِ ثُمَّ عُدْنَا مِنْ حَيْثُ أَتَيْنَا. مَتَى يَخْرُجُ فَرِيقِي بِالْحِصَّةِ الثَّانِيَةِ؟|There’s a ditch between me and the kitchen and a narrow board over it. We can’t cross with Hanan coming the other way. Yesterday we met halfway across and sat down to eat what was in the basket before going back the way we came. When does my team take the second share out?
+ثُمَّ يَأْتِي فَرِيقُ شَافِي بِحِصَّةِ الْمَطْبَخِ.|Then Shafi’s team comes with the kitchen’s share.|He taps the plank.
!مَعَ حَنَانَ فِي وَقْتٍ وَاحِدٍ.|At the same time as Hanan.|Try a word that keeps the board clear.

@Nuh|بَقِيَتْ حِصَّةٌ، وَهِيَ مِنْ أَجْوَدِ مَا عِنْدَنَا. لَوْ وَضَعْنَاهَا فِي الْمَطْبَخِ عِنْدَ الْبَابِ لَأَكَلْنَا فِي لَيْلَةٍ وَاحِدَةٍ قَمْحَ السَّنَةِ الْقَادِمَةِ. إِلَى أَيْنَ نَذْهَبُ بِهَا؟|One share left, and some of the best we have. If we put it by the kitchen door we’d eat next year’s wheat in a single night. Where shall we take it?
+أَخِيرًا، يَذْهَبُ فَرِيقُ نُوحٍ إِلَى مَكْتَبَةِ الْبُذُورِ.|Last, Nuh’s team goes to the seed library.|He folds a packet around three grains.
!إِلَى الْمَطْبَخِ مَعَ شَافِي.|To the kitchen with Shafi.|Leave something to sow.

@Fathi · in pencil|اِجْمَعِيهَا فِي نِدَاءٍ وَاحِدٍ. هَبَّتْ رِيحٌ وَسَمِعْتُ رَجُلًا يَسْأَلُ صَاحِبَهُ عَمَّنْ يَحْمِلُ الْحِصَّةَ الْأُولَى. أَعِيدِي عَلَيْهِمْ أَوَّلَ كُلِّ جُمْلَةٍ وَدَعِيهِمْ يُكْمِلُونَهَا.|Put it together in one call. The wind rose and I heard a man asking his friend who was carrying the first share. Repeat the beginning of each sentence for them and let them finish it.
+حَنَانُ أَوَّلًا، ثُمَّ شَافِي، وَأَخِيرًا نُوحٌ.|Hanan first, then Shafi, and last Nuh.|A different voice answers each name.
+إِلَى الْحَظِيرَةِ أَوَّلًا!|To the barn first!|They all set out for the barn.

#Kitchen slip · pinned with a spoon|أَرْسَلْنَا إِلَيْكُمْ ثَلَاثَ سِلَالٍ. رُدُّوا فِي وَاحِدَةٍ مِنْهَا قَمْحَ الْمَطْبَخِ، وَفِي الثَّانِيَةِ الْكَيْلَ الَّذِي اسْتَعَرْتُمُوهُ، وَاتْرُكُوا لَنَا فِي الثَّالِثَةِ مَكَانًا لِلْبَصَلِ الَّذِي جَاءَ مِنَ الْبُسْتَانِ.|We sent you three baskets. Send back the kitchen wheat in one, the measure you borrowed in the second, and leave us room in the third for the onions from the orchard.

@Nuh|وَصَلَ كُلُّ فَرِيقٍ إِلَى بَابِهِ. بَقِيتُ أَنَا هُنَا بِجَانِبِ الْقَصَبِ لِأَسْمَعَ مَا يَقُولُونَ. وَاحِدٌ مِنْهُمْ يَسْأَلُ كَيْفَ قَسَمْنَا الْحَصَادَ. بِمَاذَا أُجِيبُهُ؟|Each team reached its door. I stayed here by the reeds to hear what they were saying. One of them asks how we divided the harvest. What shall I tell him?
+قَسَمْنَاهُ إِلَى ثَلَاثِ حِصَصٍ مُتَسَاوِيَةٍ.|We divided it into three equal shares.|Three baskets return from three directions.
!أَخَذَ الْأَوَّلُ أَكْثَرَ مِنَ الْآخَرَيْنِ.|The first took more than the other two.|All the measures hold the same amount.
^7:1|Nuh|وَصَلَتْ ثَلَاثُ حِصَصٍ إِلَى الْحَظِيرَةِ، وَالطَّبَّاخُ يَقْطَعُ بَصَلَةً صَغِيرَةً لِلْجَمِيعِ. أَنَا لَا أُحِبُّ الْبَصَلَ هَكَذَا. مَا الَّذِي سَقَطَ مِنَ النِّدَاءِ فِي الرِّيحِ؟|Three shares reached the barn and the cook is cutting up a little onion for everyone. I don’t like onions that way. What fell out of the call in the wind?
+أَسْمَاءُ مَنْ يَحْمِلُونَ الْحِصَصَ.|The names of the people carrying the shares.|Nuh goes to fetch the seed. Shafi collects the kitchen share in time for breakfast.
!اِسْمُ الْحَظِيرَةِ.|The name of the barn.|It’s the one name everyone heard.

@Fathi · in pencil|أَمَامِي فِي دَفْتَرِي مَكَانٌ لِسَطْرٍ وَاحِدٍ لِلسَّنَةِ الْقَادِمَةِ. أَخْشَى أَنْ أَنْسَى أَنَّ الْأَسْمَاءَ تَتَغَيَّرُ. اِسْمُ أَبِي مَا زَالَ فِي أَوَّلِ الْقَائِمَةِ، وَهُوَ فِي بَيْتِهِ مُنْذُ سَنَتَيْنِ. مَاذَا أَكْتُبُ بَدَلًا مِنْهَا لِتَبْقَى الْقِسْمَةُ نَفْسُهَا؟|I have room in my book for one line for next year. I’m afraid I’ll forget that the names change. Father still heads the list, and he’s been at home two years. What shall I write instead to keep the same division?
+رَقْمَ كُلِّ فَرِيقٍ وَاسْمَ مَكَانِهِ.|Each team’s number and its destination.|He holds the page down with the pencil.
!اِسْمَ فَتْحِي فَقَطْ.|Just Fathi’s name.|He already has it on the cover.

@Nuh|مَرَّ أَهْلُ الْقَرْيَةِ جَمِيعًا مِنْ هُنَا يَحْمِلُونَ أَطْبَاقَهُمْ إِلَى السَّاحَةِ. هَلْ تَأْتِينَ فَتَقِفِينَ مَعِي هُنَا قَلِيلًا؟ قُلْتِ لِي فِي الصَّبَاحِ أَنْ أَقِفَ وَلَمْ تَقُولِي شَيْئًا بَعْدَ ذَلِكَ.|The whole village passed here carrying their dishes to the green. Will you come and stand with me a while? In the morning you told me to stand and you never said anything after that.
+اِنْتَهَى الْعَمَلُ يَا نُوحُ، تَعَالَ نَأْكُلْ.|Work’s done, Nuh. Come and eat.|He strides past the reeds before you can change your mind.
+أَقِفُ مَعَكَ حَتَّى يَبْرُدَ الطَّبَقُ.|I’ll stand with you until the dish cools.|You eat together under the tree.
^1:1|Nuh|إِنَّنِي أَسْمَعُ كَلَامَكِ فِي أَصْوَاتٍ مُخْتَلِفَةٍ. مَرَّ صَغِيرٌ يَحْمِلُ صَحْنًا، فَقَالَ لِإِخْوَتِهِ عِنْدَ اللَّوْحِ الضَّيِّقِ مَا قُلْتِهِ لَنَا تَحْتَ الشَّجَرَةِ. هَلْ نَذْهَبُ وَرَاءَهُمْ؟|I hear your words in different voices. A little boy carrying a plate came by and said to his brothers at the narrow plank what you said to us under the tree. Shall we follow?
+نَعَمْ، نَمْشِي وَاحِدًا بَعْدَ وَاحِدٍ.|Yes, we’ll walk one after another.|Nuh tries to put you first. You let him.
+لِنَأْكُلْ هُنَا فِي الظِّلِّ.|Let’s eat here in the shade.|The three leaders sit down under the tree.

=The first two teams|الْفَرِيقُ الْأَوَّلُ لِلْحَظِيرَةِ وَالثَّانِي لِلْمَطْبَخِ.|The first team for the barn and the second for the kitchen.
>فِي الْحَصَادِ التَّالِي سَمِعْتُ صَوْتَ فَتْحِي مِنْ بَعِيدٍ. كَانَ يُنَادِي بِالْأَرْقَامِ، وَكَانُوا يُجِيبُونَهُ بِالْأَسْمَاءِ.|At the next harvest I heard Fathi’s voice from afar. He called out the numbers and they answered with names.
`),Fn=I("MAS-FRM",`
~مِصْرَاعٌ|miṣrāʿ|one leaf of a door or shutter
~صَفٌّ|ṣaff|row
~وَتَدٌ|watad|peg
~خُطْوَةٌ|khuṭwa|step
~مِعْزَقَةٌ|miʿzaqa|hoe
~عُمْقٌ|ʿumq|depth
~عَنْزَةٌ|ʿanza|she-goat

@Akram|أَغْلِقِ الْمِصْرَاعَيْنِ يَا نُوحُ، وَخُذْ مَعَكَ هَذَا الْكِيسَ. وَلَكِ أَنْتِ كِيسٌ مِثْلُهُ أَضَعُهُ هُنَا أَمَامَكِ. لَا اسْمَ عَلَيْهِ. مَاذَا تَعْرِفِينَ عَنْ هَذِهِ الْبُذُورِ؟|Close both shutters, Nuh, and take this bag with you. For you there’s another just like it. I’ll put it here in front of you. It has no name on it. What do you know about these seeds?
+أَعْرِفُ عَدَدَهَا فَقَطْ.|I know only how many there are.|Akram slides ten counters to your end of the sill.
!أَعْرِفُ اِسْمَهَا مِنَ الْكِيسِ.|I know their name from the bag.|The cloth is plain on both sides.

@Nuh|هَا أَنَا خَلْفَ الطَّاحُونَةِ. يَدِي عَلَى الْمِعْزَقَةِ، وَالْكِيسُ فِي جَيْبِي، وَعِنْدَ قَدَمِي حَجَرٌ مُسَطَّحٌ أَضَعُ عَلَيْهِ أَوْرَاقَكِ. هَلْ أَنْتَظِرُ الْوَرَقَ أَمْ أُصْغِي إِلَيْكِ؟|Here I am behind the mill. My hand’s on the hoe, the bag’s in my pocket and at my feet there’s a flat stone to lay your notes on. Shall I wait for a note or listen to you?
+اِسْمَعْنِي مِنْ خَلْفِ الْخَشَبِ.|Listen to me through the wood.|The loose catch rattles as he leans in.
+سَأَدُسُّ الْوَرَقَ تَحْتَ الْبَابِ.|I’ll slip the notes under the door.|A corner of paper slides back to show where.

@Akram|تَرَيْنَ الْآنَ مِنَ الْحَقْلِ مَا أَرَاهُ أَنَا، أَيْ لَا شَيْءَ. لَوْ كُنْتِ فِي مَكَانِ نُوحٍ لَنَظَرْتِ حَوْلَكِ قَبْلَ أَنْ تَمُدِّي يَدَكِ إِلَى الْبُذُورِ. مَاذَا تَفْعَلِينَ مِنْ هُنَا؟|You see as much of the field as I do now, which is nothing. In Nuh’s place you’d look around before reaching for the seeds. What will you do from here?
+مَاذَا تَرَى يَا نُوحُ؟|What can you see, Nuh?|He paces out a small circle.
!اِبْدَأْ فِي أَيِّ مَكَانٍ.|Start anywhere.|The blade taps stone.

#Nuh’s sketch · a single line|جِدَارٌ عَنْ يَسَارِي وَعَصًا مَغْرُوسَةٌ فِي الْأَرْضِ عَنْ يَمِينِي. وَبَيْنَ الْجِدَارِ وَالْعَصَا عَشْرُ خُطُوَاتٍ. فِي الْوَسَطِ عَنْزَةٌ تَأْكُلُ مِنْ كُمِّي إِذَا اقْتَرَبْتُ مِنْهَا.|A wall to my left and a stick planted in the ground to my right. Ten steps between wall and stick. A goat in the middle who chews my sleeve if I come near her.

@Nuh|وَضَعْتُ فِي كُلِّ طَرَفٍ حَجَرًا لِئَلَّا أَفْقِدَ مَكَانِي إِذَا نَزَعْتُ الْعَصَا. عِنْدَ أَيِّ حَجَرٍ أَضَعُ الْمِعْزَقَةَ قَبْلَ أَنْ أَفْتَحَ الْكِيسَ؟|I put a stone at either end so I won’t lose my place if I pull out the stick. At which stone shall I put the hoe before I open the bag?
+عِنْدَ الْجِدَارِ.|At the wall.|He touches the wall with his left hand.
+عِنْدَ الْعَصَا.|At the stick.|The stick casts a thin shadow on his right boot.

@Nuh|يَدِي عَلَى الْجِدَارِ، وَأَنَا أَسْتَطِيعُ أَنْ أَدُورَ حَوْلَهُ فَأَصِلَ إِلَى مَطْبَخِ الطَّحَّانِ، أَوْ أَنْ أَمْشِيَ فِي الْحَقْلِ وَالْجِدَارُ خَلْفِي. أَيَّ طَرِيقٍ أَسْلُكُ؟|My hand is on the wall. I can go round it to the miller’s kitchen or walk into the field with the wall behind me. Which way?
+سِرْ نَحْوَ الْعَصَا.|Go towards the stick.|The tip of the hoe scratches a short arrow.
!دُرْ حَوْلَ الْجِدَارِ.|Go round the wall.|The miller calls down to say the kitchen is paved.
^4:1|Nuh|يَدِي عَلَى الْعَصَا، وَفِي هَذَا الطَّرَفِ مَمَرٌّ يَنْزِلُ إِلَى الْقَنَاةِ مِنْ بَابٍ صَغِيرٍ. هَلْ أَسْلُكُ الْمَمَرَّ أَمْ أَتَّجِهُ إِلَى الطَّرَفِ الْآخَرِ مِنَ الْحَقْلِ؟|My hand’s on the stick and at this end a path goes down to the canal through a little gate. Shall I take the path or go towards the other end of the field?
+سِرْ نَحْوَ الْجِدَارِ.|Go towards the wall.|He faces the mill.
!اِنْزِلْ إِلَى الْقَنَاةِ.|Go down to the canal.|That would take the row right out of the field.

@Akram|فِي قَاعِ الْكِيسِ عُودٌ قَصِيرٌ عَلَيْهِ خَطٌّ أَحْمَرُ. اِنْظُرِي إِلَى مَا بَيْنَ الْخَطِّ وَطَرَفِ الْعُودِ. هَذَا هُوَ الْعُمْقُ الَّذِي اخْتَارَهُ صَاحِبُ الْبُذُورِ لِتَجْرِبَتِهِ. كَيْفَ تَصِفِينَهُ؟|There’s a short twig with a red line at the bottom of the bag. Look between the line and the tip. That’s the depth the seed owner chose for the trial. How will you describe it?
+اِحْفِرْ إِلَى الْخَطِّ الْأَحْمَرِ عَلَى الْعُودِ.|Dig as far as the red line on the twig.|Nuh finds the same mark on his twig.
!اِحْفِرْ حَتَّى تَخْتَفِيَ الْعَصَا.|Dig until the stick disappears.|Two pieces of wood. The stick marks a place, the twig a depth.

@Nuh|فِي يَدِي عَشْرُ بَذَرَاتٍ، وَفِي الْحَقْلِ مَكَانٌ لِعَشْرِ خُطُوَاتٍ. أَتُرِيدِينَ الصَّفَّ كُلَّهُ الْيَوْمَ، أَمْ أَتْرُكُ بَيْنَ كُلِّ بَذْرَتَيْنِ مَكَانًا لِنَضَعَ فِيهِ شَيْئًا غَدًا؟|Ten seeds in my hand and room in the field for ten steps. Shall I fill the whole row today or leave room between each pair of seeds for something tomorrow?
+فِي كُلِّ خُطْوَةٍ بَذْرَةٌ.|One seed at every step.|He opens his whole hand.
+فِي كُلِّ خُطْوَتَيْنِ بَذْرَةٌ.|One seed every two steps.|He puts five back in the bag.

@Nuh|دَخَلْتُ الْحَقْلَ وَرَفَعْتُ قَدَمِي الْيُمْنَى، ثُمَّ تَوَقَّفْتُ. قُولِي لِي عَدَدَ الْخُطُوَاتِ الَّتِي أَمْشِيهَا قَبْلَ أَنْ أَصِلَ إِلَى مُنْتَصَفِ الطَّرِيقِ. عُدِّي مَعِي إِلَى أَرْبَعَةٍ.|I stepped into the field, lifted my right foot and stopped. Tell me how many steps I’m to take before I reach the middle. Count to four with me.
+وَاحِدٌ، اِثْنَانِ، ثَلَاثَةٌ، أَرْبَعَةٌ. قِفْ.|One, two, three, four. Stop.|He drags the hoe to rest at his heel.
!عَشَرَةٌ.|Ten.|That would put him at the far end.

@Nuh|تَوَقَّفْتُ. وَقَفَتْ مَعِي الْعَنْزَةُ. لَوْ مَشَيْتُ خُطْوَةً أُخْرَى لَوَضَعْتُ قَدَمِي عَلَى حَبْلِهَا. هِيَ تَنْظُرُ إِلَى كُمِّي الْآخَرِ الْآنَ. هَلْ نَطْلُبُ مِنْ صَاحِبِهَا أَنْ يَأْخُذَهَا؟|I’ve stopped. So has the goat. One more step and I’d put my foot on her rope. Now she’s looking at my other sleeve. Shall we ask her owner to take her?
+نَعَمْ، وَانْتَظِرْ حَتَّى يَخْلُوَ الطَّرِيقُ.|Yes, and wait until the way is clear.|The rope rustles free of the peg.
+دُرْ حَوْلَهَا مِنْ جِهَةِ الطَّاحُونَةِ.|Go round her on the mill side.|He makes a bend towards the mill.
+دُرْ حَوْلَهَا مِنْ جِهَتِي.|Go round her on my side.|A blade scrapes close to the shutters.

#Nuh’s tally · slid under the door|أَرْبَعُ خُطُوَاتٍ مَضَتْ، وَبَقِيَتْ سِتٌّ. وَالْخُطْوَةُ الَّتِي أَخُطُوهَا إِلَى الْجَانِبِ لَا أَعُدُّهَا مَعَ السِّتِّ. أَنَا أَعُدُّ الْخُطُوَاتِ الَّتِي تَقُودُنِي إِلَى طَرَفِ الْحَقْلِ الْآخَرِ فَقَطْ.|Four steps gone, six to go. Any step I take sideways I leave out of the six. I count only those leading me towards the other end of the field.

@Nuh|بَلَغْتُ الْخَامِسَةَ وَالسَّادِسَةَ. أَسْمَعُ الطَّحَّانَ يَعُدُّ أَكْيَاسَهُ، وَيَخْتَلِطُ عَلَيَّ صَوْتُهُ بِصَوْتِي. يَقُولُ خَمْسِينَ وَسِتِّينَ، وَقَدْ حَمَلَنِي الضَّحِكُ عَلَى أَنْ أَقُولَ مِثْلَهُ. مَا بَعْدَ السَّادِسَةِ؟|I’ve reached the fifth and sixth. I hear the miller counting his sacks and his voice gets mixed up with mine. He says fifty and sixty and I’m laughing so hard I’m saying the same. What comes after the sixth?
+السَّابِعَةُ، ثُمَّ الثَّامِنَةُ.|The seventh, then the eighth.|Two more counters turn over.
!سَبْعُونَ وَثَمَانُونَ.|Seventy and eighty.|The miller thanks you for your help.
^1:1|Nuh|قَرَأْتُ فِي أَعْلَى وَرَقَتِكِ «خَمْسَةٌ، سِتَّةٌ». أَمَّا أَسْفَلُ الْوَرَقَةِ فَقَدْ وَقَعَ فِي الطِّينِ، فَلَمْ يَبْقَ مِنَ الْكَلِمَتَيْنِ إِلَّا نُقَطٌ. اُكْتُبِيهِمَا لِي مَرَّةً أُخْرَى.|I read “five, six” at the top of your note. The bottom fell in the mud, leaving only dots of the next two words. Write them for me once more.
+سَبْعَةٌ، ثَمَانِيَةٌ.|Seven, eight.|He reads the clean copy twice.
!تِسْعَةٌ، عَشَرَةٌ.|Nine, ten.|That leaves a gap after six.

@Akram|حَرَّكْتُ ثَمَانِيَ حَصَيَاتٍ مِنْ طَرَفِ اللَّوْحِ إِلَى طَرَفِهِ الْآخَرِ. بَقِيَتْ حَصَاتَانِ. أَيُبْقِي نُوحٌ خُطْوَةً فَارِغَةً لِيَدْخُلَ مِنْهَا صَاحِبُ الْحَقْلِ، أَمْ يَبْلُغُ النِّهَايَةَ؟|I’ve moved eight pebbles from one end of the board to the other. Two left. Should Nuh leave a step free for the owner to enter or go all the way?
+خُطْوَتَيْنِ أُخْرَيَيْنِ إِلَى النِّهَايَةِ.|Two more steps to the end.|The tenth pebble turns.
+خُطْوَةً وَاحِدَةً، ثُمَّ قِفْ.|One step and then stop.|The tenth pebble stays behind.

@Nuh|وَضَعْتُ الْمِعْزَقَةَ عَلَى الْأَرْضِ. لَوْ خَطَوْتُ خُطْوَةً وَاحِدَةً إِلَى الْوَرَاءِ لَرَأَيْتُ الصَّفَّ كُلَّهُ. وَلَكِنَّكِ لَمْ تَطْلُبِي مِنِّي أَنْ أَنْظُرَ إِلَيْهِ. مَاذَا بَقِيَ عَلَيَّ؟|I’ve set down the hoe. One step back and I could see the whole row. But you never asked me to look at it. What else shall I do?
+اِنْتَهَيْنَا. اِفْتَحِ الْمِصْرَاعَيْنِ.|We’re done. Open the shutters.|The wooden bar lifts.
!اِنْتَظِرْ حَتَّى أَرَى الصَّفَّ.|Wait until I see the row.|You still have a faceful of wood.

@Akram|هَذَا صَفُّكِ. تَدُلُّكِ الْحُفَرُ الصَّغِيرَةُ عَلَى مَكَانِ كُلِّ بَذْرَةٍ. أَسْتَطِيعُ أَنْ أَتْبَعَ أَثَرَ قَدَمَيْهِ مِنْ أَوَّلِ الْحَقْلِ إِلَى آخِرِهِ. مَاذَا حَدَثَ فِي الْوَسَطِ؟|There’s your row. The little hollows tell you where each seed is. I can follow his footprints from one end of the field to the other. What happened in the middle?
+اِنْتَظَرْنَا حَتَّى مَرَّتِ الْعَنْزَةُ.|We waited for the goat to pass.|Akram lays a straight twig against the sill.
!عُدْنَا إِلَى الْبِدَايَةِ.|We went back to the start.|His tracks keep going.
^9:1|Akram|أَرَى خَطًّا يَقْتَرِبُ مِنَ الطَّاحُونَةِ قَلِيلًا ثُمَّ يَعُودُ إِلَى طَرِيقِهِ. لَوْ نَظَرْتُ إِلَيْهِ وَحْدَهُ لَقُلْتُ إِنَّ فِي الْوَسَطِ صَخْرَةً مَدْفُونَةً. مَا الَّذِي كَانَ هُنَاكَ؟|I see a line edging towards the mill then resuming its course. Seeing only that I’d say there was a buried rock in the middle. What was there?
+حَبْلُ الْعَنْزَةِ. دَارَ نُوحٌ حَوْلَهُ.|The goat’s rope. Nuh went round it.|Akram points to the empty peg.
!حَجَرُ الطَّاحُونَةِ.|The millstone.|That’s still turning in the mill.
^9:2|Akram|كَأَنَّ الْبَذَرَاتِ اقْتَرَبَتْ مِنَّا فِي وَسَطِ الْحَقْلِ لِتَسْمَعَ كَلَامَكِ. سَيَسْأَلُنِي الطَّحَّانُ لِمَاذَا انْحَنَى الصَّفُّ عِنْدَ هَذَا الْوَتَدِ ثُمَّ اسْتَقَامَ بَعْدَهُ. مَا الْجَوَابُ؟|It’s as if the seeds edged closer in the middle of the field to hear you. The miller will ask why the row bent at this peg and then straightened. What’s the answer?
+دَارَ نُوحٌ حَوْلَ الْعَنْزَةِ مِنْ جِهَتِنَا.|Nuh went round the goat on our side.|Akram draws a matching curve in flour.
!لَمْ يَنْحَنِ الصَّفُّ.|The row didn’t bend.|Look in the middle near the peg.

@Nuh|عِنْدَ الْبَابِ كِيسٌ آخَرُ لِمَنْ يُرِيدُ أَنْ يُجَرِّبَ مَرَّةً ثَانِيَةً. إِذَا عُدْتِ لَنْ أَمَسَّ هَذَا الصَّفَّ. أَتَذْكُرِينَ مَا كُنْتِ تَطْلُبِينَهُ عِنْدَ بَابِ بَيْتِكِ يَوْمَ بَدَأْتِ؟|There’s another bag at the door for anyone who wants a second try. If you come back I won’t touch this row. Do you remember what you used to ask for at your own door when you began?
+كُنْتُ أَسْأَلُ عَنْ كَلِمَةٍ أَفْتَحُ بِهَا الْبَابَ.|I’d ask for a word to open the door with.|He holds out the twig with the red mark.
+كُنْتُ أَطْلُبُ مِنْ أُمِّي أَنْ تُعِيدَ الْكَلِمَةَ.|I’d ask Mum to repeat the word.|He asks you for one word to take home to her.

@Akram|اِقْرَئِي هَذَا مَعِي قَبْلَ أَنْ أَتْرُكَهُ لِصَاحِبِ الْحَقْلِ. «أَوْصَتِ الزَّائِرَةُ نُوحًا أَنْ يَتْرُكَ بَيْنَ كُلِّ بَذْرَتَيْنِ مَكَانًا لِبَذْرَةٍ أُخْرَى». هَلْ هَذِهِ عِبَارَتُكِ أَمْ فَاتَنِي شَيْءٌ؟|Read this with me before I leave it for the owner. “The visitor told Nuh to leave room for another seed between every pair.” Was that what you said or did I miss something?
+بَلْ طَلَبْتُ بَذْرَةً فِي كُلِّ خُطْوَةٍ.|Actually I asked for a seed at every step.|He changes the spacing in his sketch.
!هَذَا مَا طَلَبْتُهُ.|That’s what I asked for.|Look at the small gaps. Did you leave space?
^7:1|Akram|اِقْرَئِي هَذَا مَعِي قَبْلَ أَنْ أَتْرُكَهُ لِصَاحِبِ الْحَقْلِ. «أَوْصَتِ الزَّائِرَةُ نُوحًا أَنْ يَضَعَ بَذْرَةً فِي كُلِّ خُطْوَةٍ مِنْ خُطُوَاتِهِ». أَأَكْتُبُ هَذَا أَمْ شَيْئًا آخَرَ؟|Read this with me before I leave it for the owner. “The visitor told Nuh to put a seed at every step.” Shall I write that or something else?
+بَلْ فِي كُلِّ خُطْوَتَيْنِ.|Actually every two steps.|Akram asks the owner to bring a second bag for the gaps.
!نَعَمْ، فِي كُلِّ خُطْوَةٍ.|Yes, every step.|The holes have space between them.

=What the miller will read|زَرَعَ نُوحٌ هَذَا الصَّفَّ وَأَنَا وَرَاءَ الْبَابِ.|Nuh planted this row with me behind the door.
^1:1|What the miller will read|قَرَأَ نُوحٌ أَوْرَاقِي ثُمَّ زَرَعَ هَذَا الصَّفَّ.|Nuh read my notes then planted this row.
>جِئْتُ يَوْمًا فِي طَرِيقِ الْعَوْدَةِ فَوَجَدْتُ الْخُطُوَاتِ فِي دَفْتَرِ أَكْرَمَ، وَتَحْتَهَا رَسْمُ كُمٍّ مَقْطُوعٍ.|Coming back one day I found the footsteps in Akram’s book and underneath, a drawing of a torn sleeve.
`),Bn=I("STO-CMP-1",`
~وِشَاحٌ|wishāḥ|scarf
~عَمُودٌ|ʿamūd|post
~مَسَاءٌ|masāʾ|evening
~يَسْتَرِيحُ|yastarīḥ|he rests
~يَفِيضُ|yafīḍ|it overflows
~خَطٌّ|khaṭṭ|line of writing

@Rania|اِرْفَعِي طَرَفَ الْقُمَاشِ قَلِيلًا لِأَرَى الْبِئْرَ مِنْ هُنَا. هَذَا هُوَ الْمَكَانُ الَّذِي أُحِبُّهُ. لَا تَضَعِي الْمَاءَ عَلَى الْبِسَاطِ الْجَدِيدِ. جَعَلَ قُدَامَةُ تَحْتَ إِحْدَى زَوَايَاهُ حَجَرًا حَتَّى لَا يَرْفَعَهُ الْهَوَاءُ. أَتَرَيْنَ الْخَشَبَةَ الَّتِي عِنْدَ رَأْسِي؟|Lift the corner of the cloth a little so I can see the well from here. This is the spot I love. Don’t put the water on the new rug. Qudama weighted one corner with a stone so the wind wouldn’t lift it. See the board beside my head?
+أَضَعُ الْمَاءَ عَلَى الْخَشَبَةِ.|I’ll set the water on the board.|She steadies the cup with two fingers.
!أَضَعُهُ عَلَى الْبِسَاطِ.|I’ll put it on the rug.|The cloth’s still stiff from the loom.

@Rania|فِي الْجَانِبِ الْآخَرِ مِنَ السَّاحَةِ عَمُودٌ كَتَبَ عَلَيْهِ أَبُو سَهْمٍ أَسْمَاءَ الْعَائِلَاتِ كُلِّهَا. كَانَ عَلَيَّ أَنْ أَرْفَعَ رَأْسِي كَثِيرًا لِأَقْرَأَ السَّطْرَ السَّادِسَ. مَا لَوْنُهُ الْيَوْمَ؟|Across the square there’s a post. Sahm’s father wrote all the families’ names on it. I used to have to tilt my head a long way back to read the sixth line. What colour is it today?
+أَحْمَرُ بَيْنَ سَطْرَيْنِ فَاتِحَيْنِ.|Red between two pale lines.|She measures the height on her forearm.
!أَزْرَقُ مِثْلُ الْفِنْجَانِ.|Blue like the cup.|Start at the top. Pass five lines.

#A visitor’s slip · tucked under the jug|لِضَيْفِنَا فِي هَذَا الْمُخَيَّمِ ثَلَاثُ أُمْسِيَاتٍ. نُقَدِّمُ لَهُ الْمَاءَ وَالطَّعَامَ وَمَكَانًا يَسْتَرِيحُ فِيهِ. وَإِذَا جَاءَ الْمَسَاءُ الثَّالِثُ جَلَسْنَا إِلَيْهِ فَإِنْ أَحَبَّ أَنْ يُحَدِّثَنَا أَصْغَيْنَا إِلَيْهِ.|In this camp our guest has three evenings. We offer water, food and a place to rest. When the third evening comes we sit beside our guest and listen if they wish to speak.

@Rania|الِاسْمُ الَّذِي تَحْتَ اللَّوْنِ الْأَحْمَرِ اسْمِي. كُنْتُ أَسْكُنُ هُنَا. تَرَكْتُ هَذَا الْمَكَانَ قَبْلَ أَنْ تُولَدَ ابْنَةُ قُدَامَةَ. دَعِينِي أَجْلِسْ ثَلَاثَ أُمْسِيَاتٍ قَبْلَ أَنْ أَقُولَ لِسَهْمٍ شَيْئًا. أَتَفْهَمِينَنِي؟|The name under the red paint is mine. I lived here. I left before Qudama’s daughter was born. Let me sit here for three evenings before I say anything to Sahm. Do you understand?
+تُرِيدِينَ أَنْ تَتَكَلَّمِي بِنَفْسِكِ.|You want to speak for yourself.|She takes her fingers off the cup.
!تُرِيدِينَ مِنِّي أَنْ أُخْبِرَهُ الْآنَ.|You’d like me to tell him now.|She holds up three fingers.

@Sahm|شُكْرًا لَكِ. قَالَ لِي قُدَامَةُ إِنَّكِ اِخْتَرْتِ الْعَمُودَ الطَّوِيلَ لِلظِّلِّ. مَا أَلْطَفَ هَذَا الْوِشَاحَ! لَمْ أَرَ مِثْلَ هَذَا اللَّوْنِ عِنْدَنَا مُنْذُ زَمَنٍ طَوِيلٍ.|Thank you. Qudama says you chose the long pole for the shade. What a lovely scarf! I haven’t seen that colour here for a long, long time.
+هِيَ تَسْتَرِيحُ. سَلْهَا فِي الْمَسَاءِ الثَّالِثِ.|She’s resting. Ask her on the third evening.|Sahm counts the cups instead of the names.
+هِيَ صَاحِبَةُ الِاسْمِ السَّادِسِ يَا سَهْمُ.|It’s the woman whose name is sixth, Sahm.|He keeps pouring until the coffee runs over.
+أَضَعُ الْمِصْبَاحَ عِنْدَ الْعَمُودِ.|I’ll put the lamp beside the post.|The ridges in the old letters catch the light.

@Sahm|تَقُولِينَ إِنَّهَا تَسْتَرِيحُ. حَسَنًا. وَأَنَا لَا أَسْأَلُكِ عَنْهَا. أَعْطِينِي مِنْ فَضْلِكِ فِنْجَانَيْنِ. أَبِي يَشْرَبُ فِي الْأَبْيَضِ، وَأَنَا أَشْرَبُ فِي الْأَحْمَرِ. أَيُّهُمَا تُنَاوِلِينَنِي أَوَّلًا؟|You say she’s resting. Very well. I’m not asking you about her. Two cups please. My father takes the white one and I take the red. Which will you hand me first?
+الْأَبْيَضَ لِوَالِدِكَ.|The white one for your father.|He passes it behind him to a hand coming out of the tent.
!الْأَزْرَقَ لَكَ.|The blue one for you.|He covers it with his palm.
^4:1|Sahm|هَلْ مَعَكِ قِطْعَةُ قُمَاشٍ؟ كَانَ الْفِنْجَانُ الْأَبْيَضُ فَارِغًا وَكَانَتِ الدَّلَّةُ مَلْأَى. لَا أَدْرِي كَيْفَ وَصَلَتِ الْقَهْوَةُ إِلَى نَعْلِي. أَيُّ فِنْجَانٍ فَاضَ؟|Have you a cloth? The white cup was empty and the pot was full. I don’t know how the coffee got all the way to my sandal. Which cup overflowed?
+فَاضَ الْفِنْجَانُ الْأَبْيَضُ.|The white cup overflowed.|Rania turns her back to the lamp.
!فَاضَ الْأَزْرَقُ.|The blue one did.|He hasn’t touched it.
^4:2|Sahm|هَلَّا رَفَعْتِ الْمِصْبَاحَ قَلِيلًا؟ أَحْتَاجُ إِلَى ضَوْئِهِ لِأَقْرَأَ سَطْرًا قَدِيمًا. هَذَا خَطُّ أَبِي، أَعْرِفُهُ مِنَ النُّقْطَةِ الَّتِي يَضَعُهَا فَوْقَ الْحَرْفِ. أَيُّ سَطْرٍ هَذَا؟|Could you raise the lamp a little? I need its light to read an old line. This is Father’s hand. I know it by the dot he puts above the letter. Which line is this?
+السَّادِسُ مِنْ فَوْقُ.|The sixth from the top.|He reads with his lips closed.
!الْأَوَّلُ مِنْ تَحْتُ.|The first from the bottom.|There are two lines beneath this one.

@Qudama|جِئْتُ أُصْلِحُ الْحَبْلَ فَقَالَ لِي سَهْمٌ أَنْ آخُذَ فِنْجَانًا لِنَفْسِي. أَمَامِي ثَلَاثَةُ فَنَاجِينَ، وَهُوَ يَقُولُ إِنَّ فِي الْمَكَانِ اثْنَيْنِ فَقَطْ. أَعُدُّهَا بِأَصَابِعِي وَهُوَ يَعُدُّهَا بِأَصَابِعِهِ ثُمَّ نَخْتَلِفُ. أَيُّهَا أَتْرُكُهُ؟|I came to mend the rope. Sahm said to take a cup for myself. I see three and he says there are only two here. We both count on our fingers and still disagree. Which one should I leave alone?
+دَعِ الْأَزْرَقَ مَكَانَهُ.|Leave the blue one where it is.|Qudama lifts the red one. He brings it back washed.
!دَعِ الْأَحْمَرَ وَخُذِ الْأَزْرَقَ.|Leave the red one and take the blue.|Sahm quietly moves it out of reach.

#Under the tray · a child’s writing|أَعَدْتُ الْفِنْجَانَ الْأَزْرَقَ إِلَى مَكَانِهِ. وَجَدْتُ فِي قَاعِهِ تَارِيخًا قَدِيمًا وَعَلَى حَافَتِهِ أَثَرَ خَيْطٍ مِنْ صُوفٍ أَزْرَقَ مِثْلِ الصُّوفِ الَّذِي تَسْتَعْمِلُهُ أُمِّي فِي نَسْجِ الْأَوْشِحَةِ.|I put the blue cup back. An old date on the bottom. A trace of blue wool on the rim like the wool Mum uses to weave scarves.

@Rania|اِنْقَضَى مَسَاءٌ وَجَاءَ آخَرُ. سَمِعْتُ خُطُوَاتِ سَهْمٍ فِي الرَّمْلِ مَرَّتَيْنِ. هُوَ يَمْشِي إِلَى الْبِئْرِ مِنَ الطَّرِيقِ الْبَعِيدِ حَتَّى لَا يَمُرَّ بِي. هَلْ جَاءَ وَقْتُ الْكَلَامِ؟|An evening passed and another came. I heard Sahm’s steps twice in the sand. He takes the long way round to the well to avoid passing me. Is it time to speak?
+بَقِيَ لَكِ مَسَاءٌ وَاحِدٌ.|You have one evening left.|She puts another date in your hand. Still two guests in the shade.
+نَجْلِسُ مَعًا إِلَى الْمَسَاءِ الثَّالِثِ.|Let’s sit together till the third evening.|You stay till Sahm comes round the short way.

@Rania|وَضَعَ الْيَوْمَ عِنْدَ الْبِئْرِ صَحْنًا مِنَ التَّمْرِ. فِي وَسَطِهِ فِنْجَانٌ مَقْلُوبٌ. هُنَاكَ عَادَةٌ فِي بَيْتِنَا أَنْ نَقْلِبَ الْفِنْجَانَ لِنَمْنَعَ عَنْهُ الرَّمْلَ. هَلْ تَمْشِينَ مَعِي؟|Today he put a plate of dates by the well. Upside down in the middle is a cup. At home we turn the cup over to keep sand out. Walk with me?
+أَمْشِي مَعَكِ حَتَّى الْبِئْرِ.|I’ll walk with you as far as the well.|She runs a thumb around the rim.
+أَنْتَظِرُكِ هُنَا.|I’ll wait here.|She leaves one end of the scarf in your hand.

@Sahm|هَذَا فِنْجَانُهَا. صَنَعَهُ لَهَا رَجُلٌ كَانَ يَمُرُّ مِنْ هُنَا فِي أَوَّلِ كُلِّ صَيْفٍ. وَأَنْتِ يَا رَانِيَا، أَتُرِيدِينَ الْقَهْوَةَ الْآنَ أَمْ بَعْدَ التَّمْرِ؟|This is her cup. A man who passed here at the start of every summer made it for her. And you, Rania, would you like coffee now or after the dates?
+أَتْرُكُ لِرَانِيَا أَنْ تُجِيبَ.|I’ll leave it to Rania to answer.|“After the dates.” She pours for Sahm first.
!هِيَ لَا تُرِيدُ شَيْئًا.|She doesn’t want anything.|Rania’s holding out her cup.

@Rania|هَذَا طَرَفُ الْوِشَاحِ الَّذِي كَانَ فِي يَدِي حِينَ قُمْتُ. خُذِي مِنْهُ خَيْطًا إِنْ شِئْتِ. وَاكْتُبِي لِي مَتَى جَلَسْنَا جَمِيعًا إِلَى هَذَا الصَّحْنِ، فَأَنَا أَخَافُ أَنْ أَخْلِطَ بَيْنَ اللَّيَالِي.|Here’s the end of the scarf I held when I rose. Take a thread if you like. Write down when we all sat round this plate. I’m afraid I’ll muddle the nights.
+فِي الْمَسَاءِ الثَّالِثِ.|On the third evening.|She winds the thread around your finger.
!فِي اللَّيْلَةِ الْأُولَى.|On the first night.|Count the first two nights of waiting.

=On the back of the visitor’s slip|جَلَسْنَا عِنْدَ الْبِئْرِ فِي الْمَسَاءِ الثَّالِثِ.|We sat by the well on the third evening.
>كَانَ الْفِنْجَانُ أَزْرَقَ مِنَ الْخَارِجِ وَأَبْيَضَ مِنَ الدَّاخِلِ. بَعْدَ الْقَهْوَةِ رَأَيْتُ التَّارِيخَ الَّذِي وَصَفَتْهُ الصَّغِيرَةُ.|The cup was blue outside and white inside. After coffee I saw the date the little girl had described.
`),Rn=I("STO-CMP-2",`
~قَطِيعٌ|qaṭīʿ|herd
~مُثَلَّثٌ|muthallath|triangle
~عَلَامَةٌ|ʿalāma|mark
~وَحْلٌ|waḥl|mud
~خَلْفَ|khalfa|behind
~يَعَضُّ|yaʿaḍḍu|he bites

@Sahla|اِجْلِسِي عَلَى هَذَا الْحَجَرِ دَقِيقَةً. كُنْتُ أَنْتَظِرُ خَمْسَةَ جِمَالٍ لِأُعِدَّ لَهَا الْعَلَفَ، فَإِذَا بِي أَمَامَ قَطِيعَيْنِ وَرَجُلَيْنِ يَرْفَعُ كُلٌّ مِنْهُمَا يَدَيْهِ. أَحَدُهُمَا أَخِي وَأَنَا لَا أَسْتَطِيعُ أَنْ أُفَرِّقَ بَيْنَهُمَا فِي هَذَا الضَّوْءِ. كَمْ جَمَلًا طَلَبْنَا؟|Sit on this stone a moment. I was expecting five camels to get their feed ready. Now I have two herds and two men both waving their hands at me. One of them’s my brother and even I can’t tell them apart in this light. How many camels did we ask for?
+خَمْسَةَ جِمَالٍ.|Five camels.|Sahla counts out enough measures for five.
!قَطِيعَيْنِ.|Two herds.|That’s what arrived. What was she expecting?

@Anis|كَانَ آخِرُ مَنْ رَآهَا وَلَدًا مِنْ أَهْلِ الْعَيْنِ. قَالَ لِي إِنَّكِ تَعْرِفِينَ الْكَلِمَةَ الَّتِي تَصِفُ مَكَانَهَا. لَمْ أَرَ شَيْئًا لِأَنَّ صَخْرَةً كَبِيرَةً حَجَبَتْهَا عَنِّي. أَيْنَ الْقَطِيعُ؟|The last person to see them was a boy from the Spring. He said you know the word for where they were. I couldn’t see a thing. A great rock blocked my view. Where’s the herd?
+الْقَطِيعُ خَلْفَ الصَّخْرَةِ.|The herd’s behind the rock.|He makes for the far side.
!الْقَطِيعُ أَمَامَ الصَّخْرَةِ.|The herd’s in front of the rock.|He’d have seen them from here.

#Sahla’s board · before the rain|عَلَى حَبْلِ كُلِّ جَمَلٍ مِنَ الْخَمْسَةِ قِطْعَةُ خَشَبٍ صَغِيرَةٌ. عَلَى كُلِّ قِطْعَةٍ مُثَلَّثٌ وَخَطٌّ قَصِيرٌ تَحْتَهُ. أَمَّا حِبَالُ جِمَالِ جِيرَانِنَا فَعَلَيْهَا قِطَعٌ بِاللَّوْنِ نَفْسِهِ وَعَلَى كُلِّ قِطْعَةٍ مُرَبَّعٌ.|On the rope of each of the five is a little piece of wood. On each piece, a triangle with a short line below. Our neighbours’ camels have pieces of the same colour and each bears a square.

@The other herder|أَيَّ قَطِيعٍ تَعْنِينَ؟ عِنْدِي خَمْسَةٌ أَعْرِفُهَا وَاحِدًا وَاحِدًا وَهِيَ الْخَمْسَةُ الَّتِي تَبْحَثِينَ عَنْهَا، أَنَا عَلَى يَقِينٍ مِنْ ذَلِكَ. قَبْلَ أَنْ نَغْسِلَ الْوَحْلَ عَنِ الْخَشَبِ، مَا شَكْلُ الْعَلَامَةِ؟|Which herd do you mean? I have five I know one by one and they’re the five you’re looking for, I’m certain. Before we wash the mud off the wood, what’s the shape of the mark?
+فِي الْعَلَامَةِ مُثَلَّثٌ وَخَطٌّ.|There’s a triangle and a line in the mark.|He turns the handle of his stick towards you.
!مُرَبَّعٌ بِلَا خَطٍّ.|A square without a line.|That’s the neighbours’ mark. What do you expect to see?

@Rafi|رَسَمَ الرَّجُلُ مُرَبَّعًا فِي الرَّمْلِ وَجَلَسَ يَنْتَظِرُ. هَذَا مَكَانٌ فَارِغٌ بَيْنَ قَدَمَيْهِ. اُرْسُمِي فِيهِ مَا تَقُولِينَ، ثُمَّ ضَعِي الْعَصَا عَلَى الْأَرْضِ. أَيْنَ نَضَعُ الْخَطَّ الْقَصِيرَ؟|He drew a square in the sand and sat down to wait. There’s an empty place between his feet. Draw what you’re saying there, then lay the stick down. Where does the short line go?
+تَحْتَ الْمُثَلَّثِ.|Under the triangle.|He draws the same mark beside your foot without looking up.
!فَوْقَهُ.|Above it.|He turns the drawing round. The point would be on the ground.

@The other herder|وَضَعْتُ أَمَامَكِ سِتَّ قِطَعٍ. أَنَا أَعْرِفُ أَنَّ السَّادِسَةَ لِي. وَأَنْتِ تَقُولِينَ إِنَّ لَكِ خَمْسًا. قَدْ أُخْطِئُ وَقَدْ تُخْطِئِينَ. أَنَغْسِلُ سِتًّا لَكِ أَمْ خَمْسًا؟|I’ve laid out six pieces. I know the sixth one’s mine. You say you have five. I might be wrong, you might be wrong. Shall we wash six for you or five?
+خَمْسًا فَقَطْ. لَا أَعْرِفُ السَّادِسَةَ.|Only five. I don’t know the sixth.|He puts the last piece in his sleeve.
+أَظُنُّ أَنَّ السِّتَّ لَنَا.|I think all six are ours.|He hands you the sixth with a great deal of pleasure.

@Sahla|عِنْدِي مَاءٌ فِي الْجَرَّةِ وَقِطْعَةُ قُمَاشٍ عَلَى كَتِفِي. خُذِي الْقُمَاشَ مُبَلَّلًا وَامْسَحِي مَا ادَّعَيْنَاهُ مِنَ الْقِطَعِ. اِنْظُرِي إِلَى الْعَلَامَةِ فِي كُلِّ مَرَّةٍ. كَمْ مُثَلَّثًا ظَهَرَ؟|Water in my jar and a cloth on my shoulder. Take the wet cloth and wipe the pieces we claimed. Look at each mark as you go. How many triangles appeared?
+ظَهَرَتْ خَمْسَةُ مُثَلَّثَاتٍ.|Five triangles appeared.|He puts his square beside your five triangles.
!ظَهَرَتْ سِتَّةُ مُثَلَّثَاتٍ.|Six triangles appeared.|Count the points facing up.

#Rafi · what the keeper records|فِي يَدِ الرَّاعِي مِنَ الْمُخَيَّمِ الْآخَرِ خَشَبَةٌ مِنْ لَوْنِ خَشَبِنَا تَمَامًا. حِينَ تَغْرُبُ الشَّمْسُ لَا يَسْتَطِيعُ أَحَدٌ أَنْ يُفَرِّقَ بَيْنَهُمَا إِلَّا إِذَا لَمَسَ مَا حُفِرَ فِي الْخَشَبِ.|The herder from the other camp has wood exactly the colour of ours. Once the sun sets nobody can tell them apart except by feeling what’s been cut into the wood.

@The other herder|لَمْ تَأْخُذِي السَّادِسَ وَلَوْ عَرَضْتُهُ عَلَيْكِ بِغَيْرِ ثَمَنٍ. سَأَمُرُّ بِأَهْلِ الْجَبَلِ غَدًا وَأُخْبِرُهُمْ أَنَّكِ قُلْتِ لَا أَعْرِفُ. وَمَاذَا نَقُولُ لِمَنْ يَسْأَلُ عَنِ اللَّوْنِ؟|You didn’t take the sixth even when I offered him free. I’ll see the people of the Mountain tomorrow and tell them you said you didn’t know. What shall we say to anyone who asks about the colour?
+اللَّوْنُ وَاحِدٌ وَالْعَلَامَةُ مُخْتَلِفَةٌ.|The colour’s the same but the mark is different.|He repeats this all the way up the ridge.
!اللَّوْنُ مُخْتَلِفٌ.|The colour’s different.|He puts both pieces in a patch of sunlight.
^5:1|The other herder|وَالْآنَ هُوَ يَتْبَعُكِ. أَرَأَيْتِ أَثَرَ أَسْنَانِهِ فِي طَرَفِ ثَوْبِي؟ أَعْطَيْتُكِ السَّادِسَ بِكُلِّ سُرُورٍ وَلَكِنَّ عَلَى حَبْلِهِ مُرَبَّعًا. مَا الْفَرْقُ بَيْنَ هَذِهِ الْخَشَبَةِ وَتِلْكَ؟|Now he’s following you. See his teeth marks on the edge of my coat? I was very happy to give you the sixth but there’s a square on his rope. What’s different about the two pieces of wood?
+اللَّوْنُ وَاحِدٌ وَالْعَلَامَةُ مُخْتَلِفَةٌ.|Same colour, different mark.|“You have my camel,” he tells the people on the Mountain road, waving the torn coat.
!لَوْنُ الْخَشَبِ.|The colour of the wood.|Feel the lines cut into them.

@Anis|أَخَذَ الرَّاعِي قِطْعَتَهُ وَرَجَعَ إِلَى مُخَيَّمِهِ. وَهَذِهِ الْحِجَارَةُ الصَّغِيرَةُ الَّتِي وَضَعْتُهَا لَكِ تَبْدَأُ عِنْدَ مَكَانٍ نَمْلَأُ مِنْهُ الْجِرَارَ وَتَنْتَهِي عِنْدَ الصَّخْرَةِ. مِنْ أَيْنَ نَبْدَأُ؟|The herder took his wooden piece back to his camp. The little stones I set out for you start where we fill our jars and end at the rock. Where shall we start?
+نَبْدَأُ مِنَ الْبِئْرِ.|We start at the well.|Anis takes a stone from his pocket and fills the last gap.
!نَبْدَأُ مِنَ الصَّخْرَةِ.|We start at the rock.|That takes you to the water. Which way is the herd?

@Sahla|إِذَا غِبْتُ صَبَاحَ غَدٍ فَهُنَاكَ مَنْ يَسْتَطِيعُ أَنْ يُعِدَّ الْعَلَفَ لِلْخَمْسَةِ. لَكِنَّ أَخِي الصَّغِيرَ لَا يَعْرِفُ اسْمَ الشَّكْلِ. أَتَكْتُبِينَ لَهُ مَا يَنْطِقُ بِهِ أَمْ تَرْسُمِينَهُ؟|If I’m away tomorrow morning someone else can prepare feed for the five. But my little brother doesn’t know the shape’s name. Will you write what he should say or draw it for him?
+أَكْتُبُ الْكَلِمَةَ.|I’ll write the word.|He finds the first letter on Rafi’s board.
+أَرْسُمُهُ فِي الرَّمْلِ.|I’ll draw it in the sand.|He joins the two sides at the top.

@Rafi|لِلسِّجِلِّ سَطْرٌ أُرِيدُ أَنْ يَقْرَأَهُ آخِرُ مَنْ يَمُرُّ بِهَذَا الْبَابِ فِي اللَّيْلِ. عَدَدُ الْجِمَالِ مَعْرُوفٌ، فَلَا تَذْكُرِيهِ. اُكْتُبِي لَنَا أَيْنَ وَجَدْنَاهَا. أَتَذْكُرِينَ الْمَكَانَ؟|There’s a line in the register for the last person who passes this gate at night. They know the number of camels. Leave it out. Write where we found them. Remember the place?
+وَجَدْنَاهَا خَلْفَ الصَّخْرَةِ.|We found them behind the rock.|The keeper copies your line for the morning.
!وَجَدْنَاهَا عِنْدَ الْبِئْرِ.|We found them at the well.|Follow the stones right to the other end.

=For the last keeper|وَجَدْنَا الْقَطِيعَ خَلْفَ الصَّخْرَةِ عِنْدَ الْغُرُوبِ.|We found the herd behind the rock at sunset.
>فِي الصَّبَاحِ وَجَدْتُ عَلَى حَجَرٍ صَغِيرٍ مُثَلَّثًا تَحْتَهُ خَطَّانِ. وَاحِدٌ لِسَهْلَةَ وَآخَرُ لِأَخِيهَا.|I found a triangle with two lines under it on a little stone in the morning. One for Sahla and one for her brother.
`),Cn=I("STO-CMP-3",`
~شَرِيطٌ|sharīṭ|strip
~نَوْلٌ|nawl|loom
~عُقْدَةٌ|ʿuqda|knot
~خَيْطٌ|khayṭ|thread
~أَكْثَرُ|akthar|more
~أَقَلُّ|aqall|less
~بَكَرَةٌ|bakara|spool

@Haniya|مُنْذُ اللَّيْلَةِ الْأُولَى وَأَنَا أَحْفَظُ لَكِ مَكَانًا فِي هَذَا الْجِدَارِ. نَفْعَلُ ذَلِكَ فِي خَيْمَتِنَا لِمَنْ يَبِيتُ عِنْدَنَا ثَلَاثَ لَيَالٍ. أَتَرَيْنَ الْفَرَاغَ بَيْنَ هَذَيْنِ الشَّرِيطَيْنِ؟|Since the first night I’ve been keeping a place for you in this wall. We do that in our tent for anyone who spends three nights with us. See the gap between these two strips?
+أَرَاهُ فِي الْوَسَطِ.|I see it in the middle.|She pinches the two edges together.
!أَرَاهُ فِي طَرَفِ الثَّوْبِ.|I see it at the hem of the dress.|She stretches out an arm. The whole wall is cloth.

@Munim|هَذَا شَرِيطِي. لَا تَضْحَكِي. اِحْتَجْتُ إِلَى كُرْسِيٍّ لِأَبْلُغَ الطَّرَفَ الَّذِي أَلْمَسُهُ الْآنَ وَأَنَا جَالِسٌ. نَسَجَتْهُ لِي هَانِيَةُ عِنْدَمَا كُنْتُ أَصْغَرَ مِنْكِ. أَرْبَعَةُ خُطُوطٍ زُرْقٍ وَخَطٌّ أَحْمَرُ رَفِيعٌ كَالشَّعْرَةِ. أَيُّ اللَّوْنَيْنِ أَكْثَرُ فِيهِ؟|That’s my strip. Don’t laugh. I used to need a chair to reach the edge I can touch sitting down now. Haniya wove it for me when I was younger than you. Four blue stripes and a red one fine as a hair. Which colour is there more of?
+الْأَزْرَقُ أَكْثَرُ.|More blue.|He says the thin stripe took him all day to explain.
!الْأَحْمَرُ أَكْثَرُ.|More red.|One red hair among four wide stripes.

#Tied to the loom|تَحْكِي الضَّيْفَةُ عَنْ طَرِيقِهَا وَأَنَا أَنْسُجُ. لِكُلِّ يَوْمٍ خَطٌّ وَاحِدٌ. لِلْيَوْمِ السَّهْلِ خَيْطٌ أَزْرَقُ وَلِلْيَوْمِ الصَّعْبِ خَيْطٌ أَحْمَرُ. وَلِلضَّيْفَةِ أَنْ تَسْكُتَ عِنْدَ أَيِّ خَطٍّ تَشَاءُ.|Our guest tells me about her journey as I weave. One stripe to a day. A blue thread for an easy day and a red one for a hard day. The guest can stay silent at any stripe she likes.

@Haniya|اِبْدَئِي بِيَوْمٍ سَهْلٍ. لَا أُرِيدُ أَسْمَاءَ النَّاسِ وَلَا أَسْمَاءَ الْأَمَاكِنِ. أُرِيدُ شَيْئًا يَسْتَطِيعُ مُنْعِمٌ أَنْ يَرْسُمَهُ لِي عَلَى لَوْحِهِ الصَّغِيرِ. لَوْ أَعْطَيْتِهِ اسْمًا لَكَتَبَهُ وَنَسِيَ أَنْ يَرْسُمَ شَيْئًا. مَاذَا تَخْتَارِينَ؟|Start with an easy day. I don’t want people’s names or place names. I want something Munim can draw for me on his little board. Give him a name and he’ll write it down and forget to draw anything. What do you choose?
+نَافِذَةً يَدْخُلُ مِنْهَا الضَّوْءُ.|A window with light coming in.|Munim tips his square till it stands on one corner.
+ثَلَاثَ حَبَّاتٍ مِنَ التَّمْرِ.|Three dates.|He sets three dots in a little triangle.
+عَصَوَيْنِ عَلَى ظَهْرِ عَرَبَةٍ.|Two sticks on the back of a cart.|He crosses one stick over the other.

@Haniya|وَضَعْتُ الْأَزْرَقَ فِي أَوَّلِ الشَّرِيطِ. وَضَعْتِ يَدَكِ عَلَى الْأَحْمَرِ ثُمَّ رَفَعْتِهَا. هُنَاكَ يَوْمٌ فِي الطَّرِيقِ لَا تُحِبِّينَ أَنْ تَذْكُرِيهِ. أَأَجْعَلُ لَهُ مَكَانًا بَعْدَ الْأَزْرَقِ؟|I put blue at the start of the strip. Your hand went to the red and came away. There’s a day on the road you don’t like to talk about. Shall I make room for it after the blue?
+ضَعِي خَطًّا أَحْمَرَ لِيَوْمٍ صَعْبٍ.|Put in a red stripe for a difficult day.|She hands you the end of the red thread.
+اِتْرُكِي ذَلِكَ الْيَوْمَ.|Leave that day out.|She slides the next day along to meet the first.
+اِعْقِدِي عُقْدَةً وَلَا تَسْأَلِينِي.|Tie a knot and don’t ask me.|She lays her thumb over the knot.

@Munim|فِي يَدِي بَكَرَةٌ مِنَ الْخَيْطِ الْأَحْمَرِ، وَأُخْرَى مِنَ الْخَيْطِ الْأَزْرَقِ. قَالَتْ لِي هَانِيَةُ إِنَّ مَا عِنْدَهَا مِنَ الْأَحْمَرِ يَكْفِي لِجِدَارٍ كَامِلٍ. كَمْ تَحْتَاجِينَ مِنَ الْخَيْطِ الْأَحْمَرِ؟|I’m holding a spool of red thread and one of blue. Haniya says she has enough red for an entire wall. How much red thread do you need?
+أَحْتَاجُ إِلَى خَيْطٍ أَحْمَرَ أَقَلَّ.|I need less red thread.|He winds the red back round two fingers.
+أَحْتَاجُ إِلَى خَيْطٍ أَحْمَرَ أَكْثَرَ.|I need more red thread.|The loose end runs away across the loom.

@Munim|أَهَذَا مَا كُنْتِ تُرِيدِينَهُ؟ أَسْتَطِيعُ أَنْ أَرَى رَسْمِي الصَّغِيرَ مِنْ هُنَا. وَلَوْ وَقَفْتُ عِنْدَ الْبَابِ لَرَأَيْتُهُ أَيْضًا. كَيْفَ نَصِفُ حَظَّ الْأَحْمَرِ مِنْ شَرِيطِكِ؟|Is this what you wanted? I can see my little design from here. If I stood at the door I’d still see it. How much of your strip is red?
+أَقَلُّ مِنَ الْأَزْرَقِ.|Less than the blue.|He carries the spare red back to the dye tent.
!الْأَحْمَرُ يَمْلَأُ الشَّرِيطَ.|Red fills the strip.|Look across your four stripes.
^5:1|Munim|حَدِيثٌ جِدًّا! سَأَضَعُ شَرِيطِي الْقَدِيمَ بِجَانِبِهِ. هَلْ قُلْتِ أَكْثَرَ أَمْ أَقَلَّ؟ تَبْقَى مِنَ الْأَزْرَقِ شَعْرَةٌ وَاحِدَةٌ أَرَاهَا إِذَا اقْتَرَبْتُ كَثِيرًا مِنَ الْجِدَارِ. مَا الَّذِي حَدَثَ؟|Very modern! I’ll put my old strip next to it. Did you say more or less? There’s one hair of blue left that I can see if I get right up close to the wall. What happened?
+قُلْتُ أَكْثَرَ فَغَلَبَ الْأَحْمَرُ.|I said more, so the red took over.|He insists he meant the compliment.
!قُلْتُ أَقَلَّ.|I said less.|Wait. Munim unwinds another armful of red at your feet.

#Munim’s pattern card|نَبْدَأُ بِلَوْنِ الْمَاءِ ثُمَّ نَأْخُذُ لَوْنَ التُّرَابِ بَعْدَ الْمَطَرِ. أَمَّا الْخَيْطُ الْأَبْيَضُ فَنَتْرُكُهُ إِلَى الْآخِرِ لِنَرْبِطَ بِهِ طَرَفَ الشَّرِيطِ حِينَ نَرْفَعُهُ عَنِ النَّوْلِ.|Start with the colour of water. Then take the colour of earth after rain. Leave white till the end to tie up the edge when we lift the strip off the loom.

@Haniya|سَنَرْبِطُ شَرِيطَكِ بِالْجِدَارِ الْآنَ. أَعْطِينِي الْبَكَرَاتِ الثَّلَاثَ وَاحِدَةً بَعْدَ وَاحِدَةٍ عَلَى تَرْتِيبِهَا فِي بِطَاقَةِ مُنْعِمٍ. لَا أَسْتَطِيعُ أَنْ أُدِيرَ رَأْسِي لِأَرَى يَدَكِ. أَيُّ لَوْنٍ يَأْتِي أَخِيرًا؟|We’ll fasten your strip to the wall now. Hand me the three spools one at a time in the order on Munim’s card. I can’t turn my head to see your hand. Which colour comes last?
+الْأَبْيَضُ لِرَبْطِ الطَّرَفِ.|White for fastening the edge.|Haniya tightens the last turn with her teeth.
!الْأَزْرَقُ لِلْمَاءِ.|Blue for water.|Water came first on his card.

@Haniya|عِنْدِي شَرِيطٌ آخَرُ لِضَيْفَةٍ سَوْفَ تَصِلُ يَوْمَ الرَّحِيلِ. أُرِيدُ أَنْ تَنْسُجِي لَهَا أَوَّلَ خَطٍّ. تَعَلَّمْتِ ثَلَاثَةَ أَشْكَالٍ، وَلَكِنَّكِ لَمْ تَلْقَيْهَا بَعْدُ. بِأَيِّ شَيْءٍ تَبْدَئِينَ؟|There’s another strip for a guest who’ll arrive the day we leave. I’d like you to weave the first stripe. You know three patterns but you haven’t met her. Where will you start?
+أَسْأَلُهَا عَنْ طَرِيقِهَا.|I’ll ask her about her journey.|Haniya leaves the first thread loose.
!أَخْتَارُ لَهَا يَوْمًا صَعْبًا.|I’ll choose a difficult day for her.|Whose road are you weaving?

@Munim|حِينَ تَأْتِينَ مَرَّةً أُخْرَى سَتَرَيْنَ أَنَّ الشَّمْسَ قَدْ أَخَذَتْ شَيْئًا مِنْ لَوْنِ الطَّرَفِ الَّذِي يَلِي الْبَابَ. كَيْفَ تَعْرِفِينَ شَرِيطَكِ إِذَا تَغَيَّرَ لَوْنُهُ فِي الطَّرِيقِ؟|When you come again you’ll see how the sun has taken some colour off the edge nearest the door. How will you know your strip if it changes colour on the way?
+أَعْرِفُهُ مِنَ الشَّكْلِ الَّذِي رَسَمْتَهُ.|By the shape you drew.|He copies the pattern on a card for you.
+أَعُدُّ الْخُطُوطَ تَحْتَ أَصَابِعِي.|I’ll count the stripes under my fingers.|He shows you how to feel the joins.

@Haniya|خُذِي هَذَا الْخَيْطَ الْقَصِيرَ لِسَلَّتِكِ. وَقَدْ تَرَكْتُ لَكِ مَكَانًا لِسَطْرٍ وَاحِدٍ خَلْفَ الْبِطَاقَةِ. هَلْ أَكْتُبُ أَنَّنِي اخْتَرْتُ لَكِ الطَّرِيقَ الَّذِي تَرَيْنَهُ عَلَى الْجِدَارِ؟|Take this short thread for your basket. There’s space for a line on the back of the card too. Shall I write that I chose the road you see on the wall for you?
+بَلْ أَنَا وَصَفْتُهُ وَأَنْتِ نَسَجْتِهِ.|I described it and you wove it.|She pins the card to your side of the wall.
!نَعَمْ، أَنْتِ اخْتَرْتِهِ.|Yes, you chose it.|Haniya asks who knew what happened on the road.

=Behind the pattern|وَصَفْتُ الطَّرِيقَ لِهَانِيَةَ فَنَسَجَتْهُ فِي الْجِدَارِ.|I described the road to Haniya and she wove it into the wall.
>عِنْدَ الرَّحِيلِ لَفُّوا الْجِدَارَ كُلَّهُ. كَانَ طَرِيقِي يُسَافِرُ عَلَى ظَهْرِ جَمَلٍ وَأَنَا أَمْشِي وَرَاءَهُ.|When it was time to go they rolled the whole wall up. My road travelled on a camel’s back and I walked behind it.
`),$n=I("STO-CMP-4",`
~حَطَبٌ|ḥaṭab|firewood
~رَاوٍ|rāwin|storyteller
~فَجْأَةً|fajʾatan|suddenly
~ضَحِكَةٌ|ḍaḥika|a laugh
~شَاهِدٌ|shāhid|witness
~سَطْرٌ|saṭr|a line of text
~نِهَايَةٌ|nihāya|ending

@Husam|قَبْلَكِ هَذَا الْغُلَامُ. يَقُولُ إِنَّ عَمَّهُ رَأَى السَّيْلَ فِي الْوَاحَةِ وَإِنَّ الْمَاءَ بَلَغَ رَأْسَ النَّخْلَةِ. كُلُّ مَنْ يَسْأَلُ سُؤَالًا يَضَعُ عُودًا عَلَى النَّارِ. لَكِ أَنْ تَسْأَلِي.|This boy goes before you. He says his uncle saw the flood in the Oasis and the water reached the top of the palm. Whoever asks a question puts a stick on the fire. You may ask.
+كَمْ كَانَ عُمْقُ الْمَاءِ؟|How deep was the water?|“It came up to his knees.” The boy plants his first stick.
+أَيُّ نَخْلَةٍ يَا صَاحِبِي؟|Which palm, my friend?|“The little one I planted myself.” He puts in a stick.
+أُفَكِّرُ قَلِيلًا.|I’ll think a moment.|Husam adds a stick himself. “Good stories breathe.”

@Sahm|هَذَا هُوَ الْمَسَاءُ الثَّالِثُ. صَبَبْتُ لَكِ الْقَهْوَةَ وَأَنْتِ تَسْمَعِينَ كَلَامَنَا. الْآنَ أَضَعُ الدَّلَّةَ وَأَجْلِسُ. لَوْ سَمَحْتِ لِي بِسُؤَالٍ، مَنْ أَنْتِ وَكَيْفَ وَصَلْتِ إِلَيْنَا؟|It’s the third evening. I’ve poured you coffee while you listened. Now I’ll put the pot down and sit. If I may ask, who are you and how did you reach us?
+أَنَا بِنْتٌ مِنَ الْوَاحَةِ. جِئْتُ مِنْ جِهَةِ الْحُقُولِ.|I’m a girl from the Oasis. I came from the fields.|He empties the bottom of the coffee pot and settles down to listen.
+أَعْرِفُ ثَلَاثَ كَلِمَاتٍ لِحِكَايَتِي.|I know three words for my story.|Sahm makes space on the rug for three things.
+دَعُوا يُسْرَى تَبْدَأْ عَنِّي.|Let Yusra start for me.|She says you fought a lion. Arwa’s hand is already in the air.

#Burhan’s page · in the margin|سَأَكْتُبُ كُلَّ سُؤَالٍ أَسْمَعُهُ وَأُدِيرُ الْوَرَقَةَ إِلَيْكِ لِتَرَيْهُ. إِذَا كَثُرَتِ الْأَسْئِلَةُ وَقَفْتُ عِنْدَ أَوَّلِ سُؤَالٍ. لِي دَفْتَرٌ ثَانٍ لِمَا تُضِيفُهُ يُسْرَى إِلَى حِكَايَاتِ النَّاسِ.|I’ll write each question I hear and turn the page for you to see it. If there are too many I’ll stop at the first. I have a second notebook for what Yusra adds to people’s stories.

@Arwa|أَسْتَطِيعُ أَنْ أَسْأَلَكِ عَنِ الطَّرِيقِ كُلِّهِ. لَكِنَّ الْغُلَامَ يُرِيدُ شَيْئًا وَاحِدًا مِنْ سَلَّتِكِ يَبْنِي عَلَيْهِ سُؤَالَهُ. مَا الَّذِي حَدَثَ لَكِ وَتُحِبِّينَ أَنْ تَحْكِيَهُ لَنَا؟|I could ask about your whole journey. But the boy wants just one thing from your basket to build his question round. What’s something that happened to you that you’d like to tell us?
+أَحْكِي لَكُمْ عَنِ الرَّغِيفِ.|I’ll tell you about the loaf.|The little boy folds his hands into a basket.
+أَحْكِي لَكُمْ عَنْ كِتَابِ الْجَمَلِ.|I’ll tell you about the camel book.|Arwa turns over the lending slip.
+أَحْكِي لَكُمْ عَنِ الْجَرَّةِ فِي السُّوقِ.|I’ll tell you about the jar in the market.|You set a small cup upside down on the rug.
+أَحْكِي لَكُمْ عَنْ عَنْزَةٍ خَلْفَ الطَّاحُونَةِ.|I’ll tell you about a goat behind a mill.|Burhan draws a straight line. You lay a twig across it.
^1:2|Arwa|اِنْتَظِرِي يَا يُسْرَى. هَلْ كَانَ الْأَسَدُ يَحْمِلُ سَلَّةً كَهَذِهِ؟ أَرَى أَنَّ ضَيْفَتَنَا تُرِيدُ أَنْ تَقُولَ شَيْئًا. دَعِينَا نَسْأَلْهَا مَا الَّذِي حَدَثَ لَهَا بِالْفِعْلِ.|Wait, Yusra. Was the lion carrying a basket like this? I think our guest wants to say something. Let’s ask what actually happened to her.
+لَمْ يَكُنْ هُنَاكَ أَسَدٌ. كَانَ هُنَاكَ رَغِيفٌ.|No lion. A loaf.|The little boy folds his hands into a basket.
+بَلْ جَمَلٌ فِي كِتَابٍ.|It was a camel in a book.|Arwa turns over the lending slip.
+مَا رَأَيْتُ إِلَّا جَرَّةً.|All I saw was a jar.|You set a little cup upside down on the rug.
+عَنْزَةٌ يَا يُسْرَى، عَنْزَةٌ!|A goat, Yusra. A goat!|Burhan draws a straight line. You lay a twig across it.

@The boy|أُمِّي تُرْسِلُنِي إِلَى الْخَبَّازِ، فَأَرْجِعُ وَعَلَى طَرَفِ الرَّغِيفِ أَثَرُ أَسْنَانِي. أَقُولُ لَهَا إِنَّنِي وَجَدْتُهُ هَكَذَا. هَلْ كُنْتِ تَحْمِلِينَ الرَّغِيفَ فِي يَدِكِ أَمْ فِي شَيْءٍ آخَرَ؟|Mum sends me to the baker. I come back with teeth marks on the edge of the loaf and say I found it like that. Did you carry yours in your hand or something else?
+فِي سَلَّةٍ مَعِي.|In a basket I had with me.|“That would keep my teeth out.” He gives the fire a stick.
!فِي بَطْنِ الْأَسَدِ.|In the lion’s stomach.|Only Yusra is nodding.
^3:1|The boy|كِتَابٌ وَجَمَلٌ وَبَيْتُكِ. هَلْ فِي الْكِتَابِ جَمَلٌ أَمْ عَلَى ظَهْرِ الْجَمَلِ كِتَابٌ؟ تَقُولُ يُسْرَى إِنَّ الْجَمَلَ قَرَأَ الْكِتَابَ ثُمَّ أَعَادَهُ إِلَى الْمَكْتَبَةِ. أَيْنَ كَانَ الْجَمَلُ؟|A book, a camel and your house. A camel in a book or a book on a camel? Yusra says the camel read the book then gave it back to the library. Where was the camel?
+عَلَى غِلَافِ الْكِتَابِ.|On the cover of the book.|Everyone tries to hold the lending slip the right way up at once.
!عِنْدَ مَكْتَبِ الْإِعَارَةِ.|At the lending desk.|“Who was his teacher?” asks Yusra.
^3:2|The boy|تَقُولُ يُسْرَى إِنَّ فِي السُّوقِ جَرَّةً تَأْكُلُ كُلَّ يَوْمٍ وَتَلْبَسُ قُبَّعَةً مِثْلَ قُبَّعَتِي. سَأَلْتُ أَبِي فَقَالَ إِنَّ لِي أَنْ أَسْأَلَكِ. مَا الَّذِي كَانَ يَرْتَفِعُ فِيهَا؟|Yusra says there’s a jar that eats every day and wears a hat like mine. Father says I can ask you about it. What was rising inside it?
+خَمِيرَةُ الْخُبْزِ.|Bread leaven.|The boy lifts his hat an inch to show you.
!مَاءُ الْبِئْرِ.|Well water.|He tries to remember what water eats.
^3:3|The boy|أَعْرِفُ تِلْكَ الْعَنْزَةَ. كَادَتْ تَأْكُلُ كُمَّ أَخِي الصَّغِيرِ مَرَّةً. وَهُوَ يَقُولُ إِنَّهُ لَمْ يَرَهَا إِلَّا حِينَ مَدَّتْ رَأْسَهَا مِنْ خَلْفِهِ. أَنْتِ أَيْنَ كُنْتِ؟|I know that goat. Once she nearly ate my little brother’s sleeve. He says he only saw her when she poked her head round from behind him. Where were you?
+وَرَاءَ الْمِصْرَاعَيْنِ.|Behind the shutters.|He shuts two hands over his eyes.
!فَوْقَ الطَّاحُونَةِ.|On top of the mill.|“Could you see her then?” You couldn’t see anything.

@Yusra|وَمَاذَا حَدَثَ بَعْدَ ذَلِكَ؟ رَأَيْتُ الصَّغِيرَ يَفْتَحُ فَمَهُ لِيَسْأَلَكِ لِمَاذَا، وَأَنَا أُرِيدُ أَنْ أَسْبِقَهُ. بِأَيِّ كَلِمَةٍ تَبْدَئِينَ الْجُمْلَةَ التَّالِيَةَ إِذَا أَرَدْتِ أَنْ تَذْكُرِي مَا جَاءَ بَعْدَهُ؟|And what happened next? I saw the little one open his mouth to ask why. I want to get there first. What word starts the next sentence if you want to tell us what came after?
+ثُمَّ.|Then.|Yusra puts a stick on. A man in a brown cloak leans closer.
!لِأَنَّ.|Because.|“That’s mine,” says the boy.

@Arwa|أَسْمَعُ فِي صَوْتِكِ ضَحِكَةً صَغِيرَةً. أَتَذْكُرِينَ كَلِمَةً أَخْطَأْتِ فِيهَا فِي أَوَّلِ الطَّرِيقِ؟ أَنَا مَرَّةً طَلَبْتُ مِنْ أَبِي أَنْ يَضَعَ الْبَابَ دَاخِلَ الْبَيْتِ فَحَمَلَهُ إِلَى غُرْفَتِي.|I hear a little laugh in your voice. Do you remember a word you got wrong at the beginning of your journey? I once asked Father to put the door inside the house. He carried it into my room.
+اِحْتَجْتُ إِلَى مَنْ يُسَاعِدُنِي.|I needed someone to help me.|The man at the back laughs like a rusty gate. Everyone laughs at the laugh.
+فَهِمْتُ كُلَّ شَيْءٍ مِنْ أَوَّلِ مَرَّةٍ.|I understood everything the first time.|Burhan dips his second pen. A laugh like a rusty gate comes from the back.
+أُرِيدُ أَنْ أَسْمَعَ ضَحِكَةَ ذَلِكَ الرَّجُلِ مَرَّةً أُخْرَى.|I want to hear that man laugh again.|He tries to oblige. All you hear is a cough.

#Burhan · questions on the first page|لِمَاذَا تَوَقَّفَتْ فِي مُنْتَصَفِ الْجُمْلَةِ؟ هَلْ كَانَتْ تَحْمِلُ شَيْئًا فِي تِلْكَ اللَّحْظَةِ؟ مَاذَا قَالَتْ حِينَ فَهِمَتِ الْكَلِمَةَ؟ وَأَيْنَ نَجِدُ الْبَابَ الَّذِي صَدَرَ عَنْهُ ذَلِكَ الصَّوْتُ الْعَجِيبُ؟|Why did she stop halfway through the sentence? Was she holding something at the time? What did she say when she understood the word? Where can we find the door that made that extraordinary sound?

@Arwa|أَنَا مِثْلُكِ. قَدْ أَحْفَظُ الْكَلِمَةَ وَأَنْسَى الْيَدَ الَّتِي دَلَّتْنِي عَلَى الشَّيْءِ. هَلْ شَكَرْتِ مَنْ سَاعَدَكِ أَمْ ذَهَبْتِ تَبْحَثِينَ عَمَّنْ تَقُولِينَ لَهُ الْكَلِمَةَ الْجَدِيدَةَ؟|I’m like you. I may remember a word and forget the hand that pointed the thing out. Did you thank whoever helped you or run off to find someone to say the new word to?
+شَكَرْتُ مَنْ سَاعَدَنِي.|I thanked the person who helped me.|Arwa passes you the next stick for a question of your own.
+جَرَيْتُ أَبْحَثُ عَنْ أُمِّي.|I went looking for Mum.|The boy gets up to find his own mother.
^6:1|Arwa|فَهِمْتِ مِنْ أَوَّلِ مَرَّةٍ. إِذَنْ أَنْتِ تَذْكُرِينَ كُلَّ شَيْءٍ. بِأَيِّ يَدٍ كُنْتِ تَحْمِلِينَ مَا مَعَكِ؟ وَفِي أَيِّ يَدٍ كَانَ الْقَلَمُ الَّذِي كَتَبْتِ بِهِ الْكَلِمَةَ؟|You understood the first time. Then you remember everything. Which hand were you carrying your things in? And which hand held the pen you wrote the word with?
+لَا أَذْكُرُ. كُنْتُ أَحْتَاجُ إِلَى مَنْ يُسَاعِدُنِي.|I forget. I did need someone to help me.|Burhan crosses out one line in his first book. You can still read it.
+كُلُّ شَيْءٍ فِي يَدِي الْيُمْنَى.|Everything in my right hand.|Yusra brings in three things and a pen and asks you to show her.
^6:2|Husam|بِقَدْرِ مَا يُحَاوِلُ هَذَا الرَّجُلُ أَنْ يَضْحَكَ يَزْدَادُ سُعَالُهُ. مَنْ يَسْأَلُهُ أَنْ يَضْحَكَ لَنَا؟ وَمَنْ يَتْرُكُهُ حَتَّى يَسْمَعَ شَيْئًا يُضْحِكُهُ مِنْ تِلْقَاءِ نَفْسِهِ؟|The harder he tries to laugh the more he coughs. Who wants to ask him to laugh for us and who wants to let him wait until he hears something funny?
+لِنَدَعْهُ يَسْتَمِعْ.|Let’s let him listen.|The little boy imitates the gate. The real one answers.
+أَسْأَلُهُ عَنِ الْبَابِ.|I’ll ask him about the door.|A second little cough. Someone brings him water.

@Yusra|هُوَ الْآنَ يُرِيدُ النِّهَايَةَ أَكْثَرَ مِنِّي. بَقِيَتْ لَكِ جُمْلَةٌ وَاحِدَةٌ. لَوْ جَاءَ شَيْءٌ لَمْ تَكُونِي تَنْتَظِرِينَهُ فِي آخِرِ الْحِكَايَةِ فَبِأَيِّ كَلِمَةٍ تُقَدِّمِينَهُ لَنَا؟|Now he wants the ending more than I do. You have one sentence left. If something you weren’t expecting happened at the very end, what word would you use to introduce it?
+وَفَجْأَةً...|And suddenly…|The man leans so far forward the edge of his cloak brushes the stones.
!وَكُلَّ صَبَاحٍ...|And every morning…|He straightens up. He’s expecting the unexpected.

@A voice in the rain|وَبَعْدَ ذَلِكَ؟ وَبَعْدَ ذَلِكَ؟ مَنْ أَخَذَ بِسَاطِي؟ أَنَا تَحْتَ بِسَاطِ أَرْوَى وَهِيَ تَحْتَ بِسَاطِ حُسَامٍ. لَا أَرَى النَّارَ. هَلْ رَأَيْتِ رَجُلًا يَحْمِلُ وَرَقَةً وَيَجْرِي إِلَى خَيْمَةِ السِّجِلِّ؟|And then? AND THEN? Who’s taken my rug? I’m under Arwa’s rug and she’s under Husam’s. I can’t see the fire. Did you see a man running to the record tent with a sheet of paper?
+بُرْهَانُ. أَلْحَقُ بِهِ.|Burhan. I’ll catch up with him.|His sleeves are dripping but the paper’s dry.
!سَهْمٌ وَمَعَهُ الدَّلَّةُ.|Sahm with the coffee pot.|“He’s under my rug,” calls the boy.

@Burhan|لَا تَقُولِي لِي كَيْفَ انْتَهَتْ. لَنْ أَرْفَعَ يَدِي عَنِ السَّطْرِ الْأَخِيرِ. هَذَا مَكَانُهُ فِي الدَّفْتَرِ، وَمَكَانُ الْحِكَايَةِ بَيْنَ النَّاسِ. أَيْنَ يَجْتَمِعُونَ فِي الصَّبَاحِ؟|Don’t tell me how it ended. I’m keeping my hand on the last line. This is its place in the book and a story belongs among people. Where do they gather in the morning?
+عِنْدَ الْبِئْرِ.|At the well.|He finds a dry corner for your rug.
!دَاخِلَ دَفْتَرِكَ.|Inside your book.|“Yusra’s in there often enough.” His second book is four times as thick as the first.

@The boy · by the well|غَادَرَ صَاحِبُ الضَّحِكَةِ عِنْدَ الْفَجْرِ فِي طَرِيقِهِ إِلَى الْقَصْرِ. أَمَّا نَحْنُ فَمَعَنَا مِنَ الْوَقْتِ مَا يَكْفِي حَتَّى تَمْتَلِئَ هَذِهِ الْجِرَارُ كُلُّهَا. هَلْ نَسْمَعُ النِّهَايَةَ الْآنَ؟|The man with the laugh left at dawn on the Palace road. As for us, we have as long as it takes to fill every one of these jars. Can we hear the ending now?
+أُتِمُّهَا لَكُمْ هُنَا.|I’ll finish it for you here.|The first jar fills and overflows before anybody moves.
+فِي اللَّيْلَةِ الْقَادِمَةِ عِنْدَ النَّارِ.|At the next fire.|The boy puts your place aside. A pile of dry sticks waits beneath it.

@The boy · the ending|بِمَا أَنَّنِي صَاحِبُ السُّؤَالِ الْأَوَّلِ فَأَنَا صَاحِبُ السُّؤَالِ الْأَخِيرِ. أُرِيدُ أَنْ أَعْرِفَ كَيْفَ عُدْتِ مِنْ عِنْدِ الْخَبَّازِ وَمَا كَانَ فِي يَدِكِ. أَمِنْ مَكَانٍ بَعِيدٍ جِئْتِ؟|I asked the first question so I get the last one. I want to know how you came back from the baker’s and what you had in your hand. Did you come far?
+كَانَتِ الطَّرِيقُ قَصِيرَةً وَكَانَتِ السَّلَّةُ ثَقِيلَةً.|The road was short and the basket was heavy.|He asks for a basket of his own to try the journey.
+عَدْتُ وَأَنَا أَعْرِفُ كَيْفَ أَطْلُبُ رَغِيفًا.|I came back knowing how to ask for a loaf.|He asks you to teach him the exact words.
^3:1|The boy · the ending|أَعْرِفُ الْآنَ أَنَّ فِي الْمَكْتَبَةِ رَجُلًا كَانَ يَبْحَثُ عَنْ كِتَابٍ مُنْذُ ثَلَاثِ سَنَوَاتٍ. هَلْ كَانَ يَبْحَثُ فِي الْمَكَانِ الصَّحِيحِ؟ وَمَا الَّذِي أَضَاعَ عَلَيْهِ هَذَا الْوَقْتَ؟|Now I know a man in the Library had been looking for a book for three years. Was he looking in the right place? What cost him all that time?
+كَانَ يَبْحَثُ عَنِ الْجُمَلِ وَالْكِتَابُ عَنِ الْجَمَلِ.|He was searching for sentences and the book was about a camel.|Four children say both words at once. Yusra wants to go and tell the man.
+لَوْ نَظَرَ إِلَى الْغِلَافِ لَرَأَى الْجَمَلَ.|Had he looked at the cover he’d have seen the camel.|The boy presses the lending slip against his chest as a book cover.
^3:2|The boy · the ending|أَرَفَعَتِ الْخَمِيرَةُ غِطَاءَ الْجَرَّةِ أَمْ بَقِيَتْ مَكَانَهَا؟ أَعْرِفُ أَنَّ الْخَبَّازَ يَسْتَيْقِظُ قَبْلَنَا، وَلَكِنِّي لَمْ أَسْمَعْ قَطُّ أَنَّ عَلَيْهِ أَنْ يُطْعِمَ خُبْزَهُ قَبْلَ أَنْ يُطْعِمَنَا.|Did the leaven lift the lid or stay where it was? I know the baker gets up before us but I’ve never heard that he has to feed his bread before he feeds us.
+اِرْتَفَعَتْ فِي الْجَرَّةِ وَكَانَ عَلَيْنَا أَنْ نُطْعِمَهَا.|It rose in the jar and we had to feed it.|Yusra writes “Give the bread its breakfast” on her palm.
+سَأَلْنَا عَنْ طَعَامِهَا قَبْلَ طَعَامِنَا.|We asked about its food before ours.|He gives the upside down cup a crumb.
^3:3|The boy · the ending|أَمَّا أَنَا فَمَا زِلْتُ أُفَكِّرُ فِي نُوحٍ وَالْعَنْزَةِ. هَلْ أَخَذَتْ مِنْهُ الْكِيسَ كَمَا أَخَذَتْ مِنْ أَخِي طَرَفَ كُمِّهِ أَمْ بَقِيَتْ لَهُ بَذَرَاتٌ يَضَعُهَا فِي الْأَرْضِ؟|I’m still thinking about Nuh and the goat. Did she take his bag as she took the end of my brother’s sleeve or did he have seeds left for the ground?
+زَرَعَ نُوحٌ صَفًّا وَبَقِيَ الْكِيسُ مَعَهُ.|Nuh planted a row and kept his bag.|He plants a row of date stones beside his rug.
+فَتَحْنَا الْمِصْرَاعَيْنِ فَرَأَيْنَا الصَّفَّ.|We opened the shutters and saw the row.|Four people rush to hold the edges of two imaginary shutters.

=Burhan’s blank line|أَخَذَ الْمَطَرُ آخِرَ جُمْلَةٍ مِنْ حِكَايَتِي.|The rain took the last sentence of my story.
>حِينَ عُدْتُ إِلَى الْبِئْرِ سَمِعْتُ صَرِيرَ الْبَابِ. ذَهَبْتُ لِأَرَى مَنْ وَرَاءَهُ. لَمْ يَكُنْ هُنَاكَ غَيْرُ الْبَابِ.|Returning to the well I heard the gate creak. I went to see who was behind it. This time there was only the gate.
`),Dn=I("STO-CMP-5",`
~خَرِيطَةٌ|kharīṭa|map
~تَلٌّ|tall|hill
~وَادٍ|wādin|valley
~شَمَالٌ|shamāl|north
~غَرْبٌ|gharb|west
~شَرْقٌ|sharq|east
~أَظُنُّ|aẓunnu|I think

@Siham|جَاءَتْنِي اِمْرَأَةٌ تَمْشِي عَلَى قَدَمٍ وَاحِدَةٍ وَتَحْمِلُ نَعْلَهَا فِي يَدِهَا. قَالَتْ إِنَّ خَرِيطَتِي أَخَذَتْهَا فِي الطَّرِيقِ الطَّوِيلِ. لَمْ أَصْعَدِ التَّلَّ قَطُّ. زُرْتُهُ فِي حِكَايَاتِ النَّاسِ مِئَةَ مَرَّةٍ وَأَنَا جَالِسَةٌ فِي مَكَانِي. هَلْ تَصِفِينَ لِي مَا فَوْقَهُ؟|A woman came to me hopping on one foot with a sandal in her hand. She said my map took her the long way round. I’ve never climbed the hill. I’ve been up there a hundred times in other people’s stories without moving from my seat. Will you describe what’s up there?
+أَصْعَدُ مَعَ لَمِيسَ ثُمَّ أَصِفُهُ لَكِ.|I’ll go up with Lamis and describe it to you.|Siham takes out two pieces of paper.
+أَرْسُمُ لَكِ مَا تَقُولِينَهُ أَوَّلًا.|First I’ll draw what you tell me.|She turns her back and pushes a sheet over her shoulder.

@Siham|سَنَتَدَرَّبُ قَبْلَ أَنْ تَذْهَبِي. ضَعِي نُقْطَةً فِي وَسَطِ الْوَرَقَةِ. هَذَا مَكَانُ الْخَيْمَةِ. فَوْقَ النُّقْطَةِ خَطٌّ قَصِيرٌ يَدُلُّ عَلَى الشَّمَالِ. إِذَا وَقَفْتِ وَوَجْهُكِ إِلَى الشَّمَالِ فَأَيْنَ الشَّرْقُ؟|We’ll practise before you go. Dot in the middle of the page for the tent. A short line above it shows north. If you stand facing north, where’s east?
+عَنْ يَمِينِي.|On my right.|She puts your drawing next to hers. They’re both quite dreadful.
!عَنْ يَسَارِي.|On my left.|She asks you to turn your page so the short line’s at the top.

#Lamis’s ridge card|وَقَفْنَا وَوُجُوهُنَا نَحْوَ الشَّمَالِ. فِي الْجَنُوبِ مَاءٌ عِنْدَ سَفْحِ التَّلِّ. رَأَيْنَا فِي الْوَادِي خُطُوَاتِ الْمَرْأَةِ تَتَّجِهُ نَحْوَ غُرُوبِ الشَّمْسِ. وَعَلَى الْجَانِبِ الشَّرْقِيِّ مِنَ التَّلِّ أَرْضٌ مُسَطَّحَةٌ.|We faced north. Water to the south at the foot of the hill. In the valley we saw the woman’s tracks heading towards the setting sun. Flat land on the eastern side of the hill.

@Lamis|اِبْقَيْ هُنَا حَتَّى تَرَيْ أَيْنَ تَغِيبُ الشَّمْسُ. فِي يَدِي رَسْمٌ لِغُرُوبِ أَمْسِ، وَأَنَا مُتَأَكِّدَةٌ مِنْهُ لِأَنَّنِي كُنْتُ هُنَا بِنَفْسِي. إِلَى أَيِّ جِهَةٍ تَتَّجِهُ خُطُوَاتُ الْمَرْأَةِ؟|Stay here till you see where the sun sets. I have a drawing of yesterday’s sunset. I’m certain of it because I was here myself. Which way are the woman’s tracks going?
+تَتَّجِهُ إِلَى الْغَرْبِ.|They head west.|You walk a little way beside the prints. One goes deep, the next hardly shows.
!تَتَّجِهُ إِلَى الشَّرْقِ.|They head east.|Her tracks run towards sunset.

@Siham|عُدْتِ وَبَقِيَ فِي الْمِصْبَاحِ قَلِيلٌ مِنَ الزَّيْتِ. سَأَضَعُ الْوَرَقَةَ الْقَدِيمَةَ عَنْ يَسَارِي وَأَرْسُمُ الْجَدِيدَةَ عَنْ يَمِينِي. قَبْلَ أَنْ أَبْدَأَ، عَلَى أَيِّ شَيْءٍ نَعْتَمِدُ؟|You’re back and there’s a little oil left in the lamp. Old sheet on the left, new one on the right. Before I begin what shall we go by?
+أَصِفُ لَكِ مَا رَأَيْتُهُ.|I’ll describe what I saw.|Siham puts the old sheet face down for a moment.
+أَقُولُ لَكِ مَا أَظُنُّهُ.|I’ll tell you what I think.|She leaves space for a small question beside the path.
+أَقْرَأُ لَكِ مَا فِي الْخَرِيطَةِ الْقَدِيمَةِ.|I’ll read you what’s on the old map.|She copies a little tear in the paper by mistake.

@Siham|سَأَلْتُكِ عَنِ التَّلِّ فَرَفَعْتِ يَدَكِ إِلَى أَعْلَى. مَنْ يَرَى يَدَكِ مِنْ وَرَاءِ ظَهْرِهِ؟ ضَعِي الْجِهَةَ فِي جُمْلَةٍ وَاحِدَةٍ. أَيْنَ التَّلُّ إِذَا خَرَجْتُ مِنْ خَيْمَتِي؟|I asked about the hill and you lifted your hand. Who can see that behind their back? Give me the direction in a sentence. Where’s the hill when I leave my tent?
+التَّلُّ شَمَالَ هُنَا.|The hill is north of here.|A little peak rises at the top of the page.
!التَّلُّ جَنُوبَ هُنَا.|The hill is south of here.|That puts the peak at the water hole.

@Siham|لَا تُدِيرِي الْوَرَقَةَ. قَلَمِي الْآنَ عِنْدَ التَّلِّ. تَحْتَهُ الْخَيْمَةُ، وَأَسْفَلَ مِنْهَا مَكَانٌ لِلْمَاءِ. أَيْنَ أَرْسُمُ ذَلِكَ الْوَادِي الَّذِي سَارَتْ فِيهِ الْمَرْأَةُ إِلَى أَنْ بَلِيَتْ نَعْلُهَا؟|Don’t turn the paper. My pen’s at the hill. Under it the tent and still lower a place for water. Where shall I put that valley the woman walked through till her sandal wore out?
+الْوَادِي غَرْبَ هُنَا.|The valley is west of here.|The pen turns towards sunset.
+الْوَادِي شَرْقَ هُنَا.|The valley is east of here.|She draws a beautiful valley at sunrise. No footprints.
^4:2|Siham|أَمُرُّ بِإِصْبَعِي عَلَى خَطٍّ قَدِيمٍ يَهْبِطُ مِنْ يَمِينِ التَّلِّ. كَتَبَ صَاحِبُ الْخَطِّ إِلَى جَانِبِهِ كَلِمَةَ الْوَادِي. هَلْ أَتْرُكُهُ حَيْثُ وَجَدْتُهُ أَمْ أَنْقُلُهُ؟|My finger’s following an old line down from the right of the hill. Whoever drew it wrote “valley” next to it. Do I leave it where I found it or move it?
+اِنْقُلِيهِ إِلَى الْغَرْبِ.|Move it west.|She lifts her pen over the peak.
+دَعِيهِ فِي الشَّرْقِ.|Leave it in the east.|No difference between those two sides of the old and new sheets.

#Note pinned to the corner|لِمَنْ يَسِيرُ فِي طَرِيقِ الْجَبَلِ. ضَعِ الرَّسْمَيْنِ أَحَدَهُمَا فَوْقَ الْآخَرِ وَارْفَعْهُمَا إِلَى الضَّوْءِ. إِذَا رَأَيْتَ وَادِيَيْنِ فَاسْأَلْ لَمِيسَ عَنْ أَثَرِ الْقَدَمِ الَّذِي رَأَتْهُ مِنْ فَوْقِ التَّلِّ.|For anyone taking the Mountain road. Put one drawing over the other and hold them to the light. If you see two valleys ask Lamis about the footprint she saw from the hill.

@Lamis|أَعْرِفُ هَذَا الضَّوْءَ. كُنَّا نَرْفَعُ إِلَيْهِ صُوَرَ الْقَمَرِ. فِي الْوَرَقَتَيْنِ الْآنَ وَادِيَانِ وَاحِدٌ عَنْ يَمِينِي وَالْآخَرُ عَنْ يَسَارِي. أَيُّهُمَا تَتْبَعُ مَرْيَمُ فِي طَرِيقِ الْجَبَلِ؟|I know this light. We held our moon drawings up to it. There are two valleys on the sheets now, one on my right and one on my left. Which one will Mariam follow on the Mountain road?
+الَّذِي عَنْ يَسَارِكِ وَأَنْتِ تَنْظُرِينَ شَمَالًا.|The one on your left as you face north.|She finds the footprint at exactly that bend.
!الْوَادِي الشَّرْقِيَّ.|The eastern valley.|Lamis remembers the flat ground on that side.
^6:1|Lamis|أَرَى وَادِيًا وَاحِدًا عَلَى الْوَرَقَتَيْنِ. اِرْفَعِي الْقَدِيمَةَ وَحْدَهَا. أَرَى الْوَادِيَ فِي الْمَكَانِ نَفْسِهِ. وَلَكِنِّي رَأَيْتُ تُرَابًا مُسَطَّحًا هُنَاكَ. إِلَى أَيِّ جِهَةٍ أُرْسِلُ مَرْيَمَ؟|I see just one valley through both sheets. Lift the old one alone. The valley’s in the same place, but I saw flat ground there. Which way shall I send Mariam?
+إِلَى الْغَرْبِ مَعَ أَثَرِ الْقَدَمِ.|West with the footprint.|Lamis slips the ridge card into the fold beside your eastern valley.
!إِلَى الشَّرْقِ كَمَا فِي الرَّسْمِ.|East as in the drawing.|The two drawings agree with each other. Do they agree with the ground?

@Siham|هَذِهِ وَرَقَةٌ لِلطَّرِيقِ وَهَذِهِ نُسْخَةٌ لِي. لَمْ أَلْقَ مَرْيَمَ بَعْدُ. إِذَا احْتَاجَتْ إِلَى شَاهِدٍ عَلَى مَا فِيهَا، أَأَكْتُبُ اسْمِي أَنَا أَمِ اسْمَ مَنْ صَعِدَتِ التَّلَّ؟|One for the road and a copy for me. I haven’t met Mariam yet. If she needs someone who saw what’s on the sheet, should I put my name or the name of someone who climbed the hill?
+اُكْتُبِي اسْمَ لَمِيسَ.|Write Lamis’s name.|Siham leaves a tiny square for her mark.
+اُكْتُبِي اسْمِي.|Write my name.|In the corner she draws a tiny gloved hand pointing west.

@Lamis|لِي بِنْتُ أُخْتٍ تَقْرَأُ كُلَّ شَيْءٍ وَتُدِيرُ الْوَرَقَةَ كُلَّمَا وَصَلَتْ إِلَى مُنْعَطَفٍ. أُرِيدُ لَهَا عِبَارَةً قَصِيرَةً تَعْرِفُ مِنْهَا مَا يَكُونُ فِي أَعْلَى هَذِهِ الْخَرِيطَةِ دَائِمًا.|My niece reads everything and turns the sheet each time she comes to a bend. I want a short phrase to tell her what’s always at the top of this map.
+الشَّمَالُ فِي الْأَعْلَى.|North at the top.|She underlines the first word.
!مَكَانِي فِي الْأَعْلَى.|My position at the top.|Your position changes each time you move.

@Siham|آخِرُ شَيْءٍ قَبْلَ أَنْ أُطْفِئَ الْمِصْبَاحَ. لَوِ اخْتَفَى حِبْرُ الْوَادِي وَبَقِيَتْ لَنَا هَذِهِ الْبِطَاقَةُ فَقَطْ، أَيَّ جُمْلَةٍ تَضَعِينَ فِي آخِرِهَا لِنَجِدَ الطَّرِيقَ؟|Last thing before I put out the lamp. If the ink of the valley faded and we had only this card, what sentence would you put at the end so we could find the way?
+غَابَتِ الشَّمْسُ فِي جِهَةِ الْوَادِي.|The sun set on the side of the valley.|She keeps your words beside the map.
!الشَّمْسُ فِي السَّمَاءِ.|The sun is in the sky.|That’s a fine sentence for a cloudless day. Which way?

=Under the valley|رَأَيْنَا أَثَرَ الْقَدَمِ فِي الْوَادِي غَرْبَ التَّلِّ.|We saw the footprint in the valley west of the hill.
>فِي الصَّبَاحِ وَجَدَتْ سِهَامٌ رَسْمِي فِي جَيْبِهَا. سَأَلَتْنِي عَنِ النُّقْطَةِ الَّتِي تَمْشِي. قُلْتُ لَهَا هَذِهِ أَنَا.|Siham found my drawing in her pocket the next morning. She asked what the moving dot was. I told her it was me.
`),qn=I("STO-CMP-6",`
~مَوْعِدٌ|mawʿid|appointed time
~وِجْهَةٌ|wijha|destination
~رَحِيلٌ|raḥīl|departure
~تَغَيَّرَ|taghayyara|it changed
~غَدًا|ghadan|tomorrow
~حِمْلٌ|ḥiml|load
~مِلْعَقَةٌ|milʿaqa|spoon

@Murad|عَلَى هَذَا الْحِمْلِ كَلِمَةُ السَّاحِلِ، وَعَلَى ذَاكَ كَلِمَةُ الْجَبَلِ. سَمِعْتُ سُفْيَانَ يَذْكُرُ الْجَبَلَ فَقُلْتُ لِحَفْصَةَ إِنَّنَا ذَاهِبُونَ إِلَى السَّاحِلِ. لَا تَسْأَلِينِي كَيْفَ. سَأَلَتْنِي عَنِ الْبَحْرِ فَأَشَرْتُ إِلَى أَعْلَى قِمَّةٍ فِي الْغَرْبِ. مَاذَا أَصْنَعُ؟|One load says Coast. The other says Mountain. I heard Sufyan say Mountain and told Hafsa we’re off to the Coast. Don’t ask me how. She asked where the sea was. I pointed to the highest peak in the west. What shall I do?
+نَسْأَلُ نُهَى عَنْ مَوْعِدِنَا.|Let’s ask Nuha about our time.|Nuha opens the first of the two letters.
+نَسْأَلُ نُهَى عَنْ وِجْهَتِنَا.|Let’s ask Nuha about our destination.|Nuha opens the second letter.

@Nuha|تَقُولُ الْوَرَقَةُ الْأُولَى إِنَّ مَنْ كَانَ يَنْوِي الرَّحِيلَ إِلَى الْجَبَلِ اللَّيْلَةَ لَنْ يَرْحَلَ حَتَّى صَبَاحِ غَدٍ. هُمْ ذَاهِبُونَ إِلَى الْجَبَلِ كَمَا كَانُوا يَنْوُونَ. مَا الَّذِي تَغَيَّرَ؟|First letter. Those who meant to leave for the Mountain tonight won’t leave until tomorrow morning. They’re still going to the Mountain as planned. What’s changed?
+الْمَوْعِدُ وَحْدَهُ.|Just the time.|She folds the letter into a sleeve.
!الْوِجْهَةُ وَحْدَهَا.|Just the destination.|Mountain in the first line and Mountain in the last.
^0:1|Nuha|تَقُولُ الْوَرَقَةُ الثَّانِيَةُ إِنَّ مَنْ كَانَ يَنْوِي الرَّحِيلَ إِلَى السَّاحِلِ صَبَاحَ غَدٍ يَذْهَبُ مَعَنَا إِلَى الْجَبَلِ فِي الْمَوْعِدِ نَفْسِهِ. مَا الَّذِي تَغَيَّرَ لِهَؤُلَاءِ الْقَوْمِ؟|Second letter. Those expecting to leave for the Coast tomorrow morning will come with us to the Mountain at that same time. What’s changed for them?
+الْوِجْهَةُ وَحْدَهَا.|Just the destination.|She strokes the word Mountain where Coast used to be.
!الْمَوْعِدُ وَحْدَهُ.|Just the time.|Tomorrow morning in both plans.

#Nuha · for those waiting tonight|تَغَيَّرَ الْمَوْعِدُ وَلَمْ تَتَغَيَّرِ الْوِجْهَةُ. نَضَعُ الْأَحْمَالَ أَمَامَ خَيْمَةِ الْمَجْلِسِ اللَّيْلَةَ وَنَأْخُذُهَا بَعْدَ فَجْرِ غَدٍ. يَسِيرُ مُرَادٌ فِي أَوَّلِ الْقَافِلَةِ وَتَسِيرُ حَفْصَةُ وَالضَّيْفَةُ مَعًا.|The time has changed and the destination hasn’t. Loads outside the council tent tonight, collect them after dawn tomorrow. Murad leads the caravan. Hafsa and our guest go together.
^0:1|Nuha · for those expecting the Coast|تَغَيَّرَتِ الْوِجْهَةُ وَلَمْ يَتَغَيَّرِ الْمَوْعِدُ. خُذُوا أَحْمَالَكُمْ بَعْدَ فَجْرِ غَدٍ كَمَا اتَّفَقْنَا. وَمَنْ كَانَ مِنْكُمْ يَنْتَظِرُ عِنْدَ طَرِيقِ السَّاحِلِ فَلْيَتْبَعْ مُرَادًا إِلَى طَرِيقِ الْجَبَلِ.|The destination has changed and the time hasn’t. Collect your loads after dawn tomorrow as agreed. Those waiting on the Coast road should follow Murad to the Mountain road.

@Murad|إِذَا رَفَعْتُ يَدِي نَحْوَ الْقَمَرِ فَأَنَا أَعْنِي الْوَقْتَ، وَإِذَا أَشَرْتُ إِلَى الطَّرِيقِ فَأَنَا أَعْنِي الْمَكَانَ. هَا أَنَا أُشِيرُ إِلَى الْقَمَرِ. هَلْ هَذَا مَا تَغَيَّرَ؟|If I lift my hand to the moon I mean time. If I point along the road I mean place. I’m pointing at the moon. Is that what changed?
+نَعَمْ، تَغَيَّرَ الْمَوْعِدُ.|Yes, the time changed.|He loosens one of his bundles again.
!لَا، تَغَيَّرَتِ الْوِجْهَةُ.|No, the destination changed.|The first letter is for people who’d been going tonight.
^0:1|Murad|إِذَا رَفَعْتُ يَدِي نَحْوَ الْقَمَرِ فَأَنَا أَعْنِي الْوَقْتَ، وَإِذَا أَشَرْتُ إِلَى الطَّرِيقِ فَأَنَا أَعْنِي الْمَكَانَ. هَا أَنَا أُشِيرُ إِلَى الْقَمَرِ. هَلْ هَذَا مَا تَغَيَّرَ؟|If I lift my hand to the moon I mean time. If I point along the road I mean place. I’m pointing at the moon. Is that what changed?
+لَا، أَشِرْ إِلَى الطَّرِيقِ.|No, point to the road.|He slips the Coast label off the roll.
!نَعَمْ، تَغَيَّرَ الْمَوْعِدُ.|Yes, the time changed.|The second letter kept the time.

@Aziza|لَا أَسْتَطِيعُ أَنْ أُخْرِجَ يَدِي مِنْ تَحْتِ الْحِمْلِ لِآخُذَ الْوَرَقَةَ مِنْكِ. أَعِيدِي عَلَيَّ صَدْرَ الْجُمْلَةِ ثُمَّ آخِرَهَا. أَيْنَ تَقَعُ كَلِمَةُ الْوِجْهَةِ؟ فِي النِّصْفِ الْأَوَّلِ أَمِ الثَّانِي؟|I can’t get a hand out from under this load to take your letter. Repeat the beginning of the sentence and then the end. Where does destination come? In the first half or second?
+فِي النِّصْفِ الثَّانِي.|Second half.|She repeats it to someone behind the roll.
!فِي النِّصْفِ الْأَوَّلِ.|First half.|What changed comes first.
^0:1|Aziza|لَا أَسْتَطِيعُ أَنْ أُخْرِجَ يَدِي مِنْ تَحْتِ الْحِمْلِ لِآخُذَ الْوَرَقَةَ مِنْكِ. أَعِيدِي عَلَيَّ صَدْرَ الْجُمْلَةِ ثُمَّ آخِرَهَا. أَيْنَ تَقَعُ كَلِمَةُ الْوِجْهَةِ؟ فِي النِّصْفِ الْأَوَّلِ أَمِ الثَّانِي؟|I can’t get a hand out from under this load to take your letter. Repeat the beginning of the sentence and then the end. Where does destination come? In the first half or second?
+فِي النِّصْفِ الْأَوَّلِ.|First half.|She repeats it to someone behind the roll.
!فِي النِّصْفِ الثَّانِي.|Second half.|What changed comes first.

@Hafsa|أَوَّلُ مَنْ وَصَلَ إِلَيَّ مُرَادٌ، ثُمَّ عَزِيزَةُ، ثُمَّ رَجُلٌ لَا أَعْرِفُهُ يَحْمِلُ حَبْلًا وَلَا يَعْرِفُ أَيْنَ طَرَفُهُ. هَلْ مَعَكِ الْخَبَرُ كَمَا قَالَتْهُ نُهَى؟|First Murad got to me, then Aziza, then a man I don’t know holding a rope and looking for the end. Have you the news just as Nuha gave it?
+تَغَيَّرَ الْمَوْعِدُ وَلَمْ تَتَغَيَّرِ الْوِجْهَةُ.|The time changed and the destination didn’t.|Hafsa makes up two beds by the door.
+تَغَيَّرَتِ الْوِجْهَةُ وَلَمْ يَتَغَيَّرِ الْمَوْعِدُ.|The destination changed and the time didn’t.|You’ve turned it round. Hafsa takes her bags straight to the Mountain road.
^0:1|Hafsa|قَالَ لِي مُرَادٌ إِنَّنِي لَنْ أَرَى الْبَحْرَ غَدًا، ثُمَّ ذَهَبَ قَبْلَ أَنْ أَسْأَلَهُ عَنِ السَّبَبِ. أَنْتِ آخِرُ مَنْ جَاءَ مِنْ خَيْمَةِ الْمَجْلِسِ. مَاذَا قَالَتْ نُهَى؟|Murad told me I wouldn’t see the sea tomorrow and left before I could ask why. You’re the last to come from the council tent. What did Nuha say?
+تَغَيَّرَتِ الْوِجْهَةُ وَلَمْ يَتَغَيَّرِ الْمَوْعِدُ.|The destination changed and the time didn’t.|She turns to lay her bag by yours.
+تَغَيَّرَ الْمَوْعِدُ وَلَمْ تَتَغَيَّرِ الْوِجْهَةُ.|The time changed and the destination didn’t.|The two halves are reversed. She heads off to wait on the Coast road.

@Hafsa|كُنْتُ أَقُولُ لِقُدَامَةَ إِنِّي أَعْرِفُكِ مِنْ قَبْلُ. كَانَتْ لِي رِحْلَةٌ إِلَى قَرْيَتِكِ، وَكُنْتُ أَسْأَلُ الصِّغَارَ كَيْفَ أَصِلُ إِلَى مَا أُرِيدُ. هَلْ نَمْشِي غَدًا مَعًا؟|I was telling Qudama I’ve met you before. I made a journey to your village and asked the children the way to the places I wanted. Shall we walk together tomorrow?
+غَدًا مَعًا بَعْدَ الْفَجْرِ.|Tomorrow together after dawn.|“I keep my promises.” She tucks her sandals into the fold by the bed.
!بَعْدَ ظُهْرِ الْيَوْمِ.|This afternoon.|Half the loads are still open.
^5:1|Hafsa|اِنْظُرِي إِلَى هَاتَيْنِ الْحَقِيبَتَيْنِ. جَلَسْتُ عَلَى إِحْدَاهُمَا حَتَّى صَارَتْ مُسَطَّحَةً مِثْلَ الْخُبْزِ. جَاءَنِي قُدَامَةُ يَسْأَلُنِي لِمَاذَا لَا أَنَامُ فِي الْخَيْمَةِ مَعَكُمْ. مَتَى نَذْهَبُ وَإِلَى أَيْنَ؟|Look at these bags. I sat on one till it was flat as bread. Qudama came by to ask why I wasn’t sleeping in the tent with you all. When are we going and where?
+إِلَى الْجَبَلِ غَدًا بَعْدَ الْفَجْرِ.|To the Mountain after dawn tomorrow.|She ties the right letter to your sleeve. You’ll be hearing about that flat bag for a while.
!إِلَى السَّاحِلِ اللَّيْلَةَ.|To the Coast tonight.|She opens both letters. Find what the new plans agree on.

#Under a stone marked with a moon and an ear of wheat|لِمَنْ يَجِيءُ بَعْدَنَا. مِلْعَقَةٌ مِنَ الْخَشَبِ مَا زِلْتُ أَسْتَعْمِلُهَا مُنْذُ كُنْتُ صَغِيرًا. تَصْلُحُ لِتَحْرِيكِ الْعَدَسِ. إِذَا أَخَذْتَهَا فَضَعْ شَيْئًا نَافِعًا مَكَانَهَا وَاتْرُكِ الْحَجَرَ مَكْشُوفًا.|For whoever comes next. A wooden spoon I’ve had since I was little. Still works for stirring lentils. If you take it, leave something useful in its place. Leave the stone uncovered.

@Aziza|تَحْتَ هَذَا الْحَجَرِ مَا تَرَكَهُ آخِرُ مَنْ خَيَّمَ هُنَا. فِي أَوَّلِ رِحْلَةٍ لِي تَرَكْتُ فِي هَذَا الْمَكَانِ إِبْرَةً. لَمْ أَجِدْهَا فِي الْعَامِ التَّالِي. مَاذَا تَتْرُكِينَ؟|What the last people who camped here left behind is under that stone. On my first journey I left a needle here. It wasn’t here the next year. What will you leave?
+بَكَرَةَ خَيْطٍ صَغِيرَةً.|A small spool of thread.|The end sticks out just far enough to catch someone’s eye.
+جَرَّةَ الْمَاءِ الصَّغِيرَةَ.|My little water jar.|Aziza finds you a cork so it won’t fill with sand.
+وَرَقَةً تَدُلُّ عَلَى الْبِئْرِ.|A note with directions to the well.|You wrap the directions in oiled cloth.

@Qudama|مَا زِلْتُ فِي وَسَطِ عَمَلٍ. قَالُوا لِي إِنَّ آخِرَ مَنْ يَرْحَلُ يَضَعُ حِجَارَةً فِي الرَّمْلِ عَلَى شَكْلِ سَهْمٍ. لَنْ يَجِدَنَا الرَّاجِعُونَ فِي هَذَا الْمَكَانِ. فِي أَيِّ جِهَةٍ أَضَعُ رَأْسَهُ؟|I’m still in the middle of something. They said the last one to leave lays stones in an arrow on the sand. Travellers coming back won’t find us here. Where shall I put the point?
+نَحْوَ الْغَرْبِ فِي طَرِيقِ الْجَبَلِ.|West along the Mountain road.|Qudama changes the direction of two stones.
!نَحْوَ الشَّرْقِ فِي طَرِيقِ السَّاحِلِ.|East along the Coast road.|Check both letters. Where are we going in the end?

@Hafsa|لَكِ عِنْدِي مَكَانٌ فِي أَوَّلِ الطَّرِيقِ. إِذَا بَقِيتِ تُسَاعِدِينَ قُدَامَةَ فَسَأَتْرُكُ لَكِ فِي كُلِّ مُنْعَطَفٍ حَجَرًا فَوْقَ حَجَرٍ. أَتَأْتِينَ الْآنَ أَمْ أَنْتَظِرُكِ عِنْدَ السَّفْحِ؟|I have a place for you at the head of the trail. If you stay to help Qudama I’ll leave a stone on another stone at every bend. Coming now or shall I wait at the foot of the hill?
+أَمْشِي مَعَكِ الْآنَ.|I’ll walk with you now.|She takes the right handle of your basket.
+أَبْقَى مَعَ قُدَامَةَ قَلِيلًا.|I’ll stay with Qudama a little.|He hasn’t finished. You roll the last rug up together.

@Murad|عِنْدَ آخِرِ حَجَرٍ رَجَعْتُ أُفَتِّشُ عَنْ وَرَقَتِي. كَانَتْ عَزِيزَةُ قَدْ كَتَبَتْ عَلَيْهَا مَا تَغَيَّرَ وَمَا بَقِيَ. هَلْ نَحْتَاجُ إِلَى الْوَرَقَتَيْنِ إِذَا أَرَدْنَا أَنْ نُخْبِرَ مَنْ تَأَخَّرَ؟|At the last stone I went back to look for my page. Aziza had written on it what changed and what stayed the same. Do we need both letters for the people coming late?
+يَكْفِيهِمُ الْمَوْعِدُ الْجَدِيدُ وَالْمَكَانُ.|The new time and place will do.|Murad offers you the clean back of the sheet.
!نَقُولُ لَهُمْ إِنَّ شَيْئًا تَغَيَّرَ.|We’ll tell them something changed.|They still won’t know when to go or which way.

=For anyone still packing|نَرْحَلُ غَدًا بَعْدَ الْفَجْرِ إِلَى الْجَبَلِ.|We leave tomorrow after dawn for the Mountain.
>حِينَ أَدَرْتُ رَأْسِي لَمْ أَرَ الْخِيَامَ. بَقِيَتْ دَوَائِرُ الْحِجَارَةِ وَسَهْمٌ يَدُلُّ عَلَيْنَا.|When I looked back there were no tents left. Just the stone circles and an arrow pointing after us.
`),Kn=I("MAS-CMP",`
~بَيْتٌ|bayt|house or home
~خَيْمَةٌ|khayma|tent
~فَوْقَ|fawqa|above
~تَحْتَ|taḥta|under
~خَلْفَ|khalfa|behind
~مِزْلَاجٌ|mizlāj|latch
~دَرَجٌ|daraj|stairs
~مَوْقِدٌ|mawqid|stove

@Sufyan|هَذَا بَيْتِي. أَنْظُرُ إِلَيْهِ وَهُمْ يَطْوُونَهُ فِي الصَّبَاحِ فَأَعْرِفُ كُلَّ جُزْءٍ مِنْهُ. عِشْتُ ثَمَانِينَ سَنَةً تَحْتَ الْقُمَاشِ. وَأَنْتِ، كَيْفَ يَكُونُ بَيْتُكِ حِينَ تَخْرُجِينَ مِنْهُ؟|This is my house. I watch them folding it in the morning and I know every part of it. I’ve lived eighty years under cloth. What becomes of your house when you go out of it?
+يَبْقَى فِي مَكَانِهِ.|It stays where it is.|He smooths the sand in front of him.
+تَبْقَى أُمِّي فِيهِ.|Mum stays in it.|He leaves a small space beside his hand.

@Sufyan|خُذِي نِصْفَ هَذَا الْمُرَبَّعِ مِنَ الرَّمْلِ. اِحْكِي لِي وَأَنَا أَرْسُمُ. لَنْ أَزِيدَ عَلَى مَا تَقُولِينَ شَيْئًا. لَوْ سَبَقْتُكِ إِلَى الْوَاحَةِ فَبِأَيِّ شَيْءٍ أَعْرِفُ أَنَّنِي قَدْ وَصَلْتُ؟|Take half this square of sand. Tell me and I’ll draw. I won’t add anything to what you say. If I get to the Oasis ahead of you, what will tell me I’ve arrived?
+هُنَا بَابٌ مِنْ خَشَبٍ.|There’s a wooden door here.|A door stands up by itself in the sand.
+أَرَى فِي الْبَابِ مِزْلَاجًا صَغِيرًا.|I see a little latch on the door.|He draws a door just large enough for a latch.

#Hafsa’s scrap of cloth|عَلَى بَابِ بَيْتِنَا حَلْقَةٌ مِنْ حَدِيدٍ نَطْرُقُ بِهَا. أَخَذْنَاهَا مَعَنَا فِي السَّفَرِ. يَعْرِفُ أَبِي أَنَّنِي عُدْتُ مِنْ صَوْتِهَا. أَمَّا أُخْتِي فَتَطْرُقُ بِأَصَابِعِهَا فَقَطْ.|There’s an iron ring on our door that we knock with. We took it with us on our journey. Father knows I’ve come back by the sound of it. My sister knocks with just her fingers.

@Sufyan|هُوَ بَابٌ جَمِيلٌ. أَفْتَحُهُ وَأَدْخُلُ، ثُمَّ أَدُورُ حَوْلَهُ وَأَجِدُ نَفْسِي فِي الطَّرِيقِ مَرَّةً أُخْرَى. مَا الَّذِي يَمْنَعُ الرِّيحَ أَنْ تَدْخُلَ مِنْ جَانِبَيِ الْبَابِ؟|It’s a fine door. I open it and go in, walk round it and I’m back on the road. What stops the wind coming in on either side of the door?
+الْبَابُ فِي جِدَارٍ.|The door is in a wall.|He draws a wall around the door.
!الْمِزْلَاجُ فِي الْبَابِ.|The latch is in the door.|He points to the open space on each side.

@Hafsa|أَذْكُرُ رَائِحَةَ الْخُبْزِ فِي حَيِّكِ. خَرَجْتُ مِنْ عِنْدِ الْخَبَّازِ وَمَشَيْتُ حَتَّى بَلَغْتُ بَابَكُمْ وَالرَّائِحَةُ مَعِي. مَاذَا أَجِدُ خَلْفَ الْبَابِ إِذَا دَخَلْتُ فِي أَوَّلِ النَّهَارِ؟|I remember the smell of bread in your neighbourhood. I left the baker’s and walked all the way to your door with it. What will I find behind the door if I come in early in the morning?
+مَطْبَخًا فِيهِ مَوْقِدٌ.|A kitchen with a stove.|Sufyan rounds off the top of a little stove.
+أُمِّي عِنْدَ الْمَوْقِدِ.|Mum by the stove.|He leaves a place for her to stand.

@Sufyan|هُنَا الْمَطْبَخُ وَهُنَا الْبَابُ. لَوْ هَطَلَ الْمَطَرُ اللَّيْلَةَ لَدَخَلَ فِي قِدْرِكُمْ قَبْلَ أَنْ تَضَعُوا فِيهَا شَيْئًا. مَاذَا تُحِبِّينَ أَنْ أَرْسُمَ بَيْنَ هَذِهِ الْغُرْفَةِ وَالسَّمَاءِ؟|Kitchen here and door here. If it rained tonight the rain would be in the pot before you’d put a thing into it. What shall I draw between this room and the sky?
+غُرْفَتِي ثُمَّ سَقْفَ الْبَيْتِ.|My room and then the roof.|A second floor, an opening and a roof.
!عَتَبَةَ الْبَابِ.|The doorstep.|At the top? Hafsa tries to imagine getting her bags up there.

@Sufyan|هَذِهِ غُرْفَتُكِ إِذَنْ. وَأَمَّا هَذَا الْعُودُ الْقَصِيرُ فَهُوَ سَرِيرُكِ. لَمْ تُخْبِرِينِي أَيْنَ أَضَعُهُ. ضَعِي إِصْبَعَكِ عَلَى الْمَكَانِ الَّذِي تَنَامِينَ فِيهِ وَصِفِيهِ لِي.|Your room then. This short twig is your bed. You haven’t told me where to put it. Point to the place you sleep and describe it to me.
+فَوْقَ الْمَطْبَخِ فِي الْغُرْفَةِ الْعُلْيَا.|Above the kitchen in the upper room.|He puts it beside the window.
+فَوْقَ الْمَوْقِدِ.|On top of the stove.|He balances your bed on the stove. Hafsa asks where the pot goes.

@Hafsa|إِذَا فَتَحْتِ عَيْنَيْكِ وَمَدَدْتِ يَدَكِ وَأَنْتِ عَلَى السَّرِيرِ، أَتَصِلِينَ إِلَى النَّافِذَةِ؟ أُرِيدُ أَنْ يَعْرِفَ سُفْيَانُ الْفَرْقَ بَيْنَ فَوْقَ الْمَطْبَخِ وَعَلَى ظَهْرِ الْمَوْقِدِ.|If you open your eyes and stretch out a hand from bed can you reach the window? I want Sufyan to know the difference between above the kitchen and on top of the stove.
+أَرَى النَّافِذَةَ مِنْ سَرِيرِي.|I can see the window from bed.|He runs a fingernail along the floor to show what separates the two rooms.
+أَقُومُ وَأَمْشِي إِلَيْهَا.|I stand up and walk to it.|He leaves you a narrow passage between bed and window.
^6:1|Hafsa|لَا أَسْتَطِيعُ أَنْ أَنَامَ فِي بَيْتِكِ وَأَنَا أَخَافُ أَنْ تَطْلُبَ مِنِّي أُمُّكِ أَنْ أَرْفَعَ السَّرِيرَ لِتَضَعَ الْقِدْرَ. أَنُصْلِحُ الرَّسْمَ أَمْ نَحْتَفِظُ بِهِ لِسُفْيَانَ؟|I can’t sleep at your house if I’m worried your mother will ask me to lift the bed so she can put the pot on. Shall we fix the drawing or keep it for Sufyan?
+اِنْقُلِيهِ إِلَى الطَّابِقِ الْأَعْلَى.|Move it to the upper floor.|She eases the twig up to the window.
+اِحْتَفِظِي بِهَذِهِ النُّسْخَةِ فَقَطْ.|Keep just this version.|Sufyan says he’s always wanted a house nobody can live in.

#Sufyan’s first plan|بَابٌ فِي جِدَارٍ. خَلْفَ الْبَابِ مَطْبَخٌ. فَوْقَ الْمَطْبَخِ غُرْفَةٌ صَغِيرَةٌ، وَفَوْقَهَا سَقْفٌ. مَا زِلْتُ أَنْتَظِرُ مِنْ صَاحِبَةِ الْبَيْتِ أَنْ تَقُولَ لِي كَيْفَ تَصْعَدُ إِلَى غُرْفَتِهَا.|A door in a wall. A kitchen behind the door. A little room above the kitchen and a roof above it. I’m still waiting for the lady of the house to tell me how she gets up to her room.

@Sufyan|رَسَمْتُ لَكِ طَرِيقًا مِنَ الْبِئْرِ إِلَى الْبَابِ وَتَوَقَّفْتُ. فِي خَيْمَتِي أَخْطُو خُطْوَتَيْنِ فَأَبْلُغُ فِرَاشِي. فِي بَيْتِكِ أَرَى بَيْنِي وَبَيْنَ النَّافِذَةِ سَقْفًا. كَيْفَ أَصْعَدُ؟|I drew a path from the well to the door and stopped. In my tent I take two steps to reach my bedding. In your house I see a ceiling between me and the window. How do I get up?
+اِصْعَدِ الدَّرَجَ عِنْدَ الْجِدَارِ.|Go up the stairs by the wall.|He makes five steps with the blunt end of the twig.
!اِفْتَحِ النَّافِذَةَ مِنْ هُنَا.|Open the window from here.|He can barely reach the ceiling with his hand.

@Sufyan|سَأَمْشِي الْآنَ بِأُصْبُعِي فِي بَيْتِكِ كَمَا أَمْشِي بِنَفْسِي. أَفْتَحُ الْبَابَ وَأَمُرُّ بِالْمَطْبَخِ ثُمَّ أَصْعَدُ الدَّرَجَ. حِينَ أَقِفُ عِنْدَ النَّافِذَةِ أَيْنَ يَكُونُ الْمَطْبَخُ؟|I’ll walk my finger through your house as I’d walk myself. Open the door, pass the kitchen, climb the stairs. When I stop at the window where’s the kitchen?
+تَحْتَ قَدَمَيْكَ.|Under your feet.|He taps the floor with one finger. Hafsa answers from below with another.
!فَوْقَ رَأْسِكَ.|Above your head.|You’ve climbed past it.

@Sufyan|الْآنَ أَعْرِفُ كَيْفَ أَدْخُلُ وَأَيْنَ أَضَعُ نَعْلَيَّ. وَأَرَى مَكَانًا لِلْجُلُوسِ عِنْدَ الْبَابِ. بَقِيَ لِي سُؤَالٌ وَاحِدٌ قَبْلَ أَنْ أَرْفَعَ يَدِي عَنِ الرَّمْلِ. مَنْ فِيهِ؟|Now I know how to get in and where to put my sandals. I see a place to sit by the door. Just one question before I take my hand off the sand. Who’s in it?
+أُمِّي، وَمَعَهَا اِمْرَأَةٌ تُحَدِّثُهَا.|Mum and a woman talking to her.|He presses two seeds into the kitchen floor for two people.
+أُمِّي. أَسْمَعُ صَوْتَهَا مِنْ فَوْقُ.|Mum. I hear her from upstairs.|He holds his hand flat to the sand and waits.

@Hafsa|إِذَا أَغْلَقْتُ عَيْنَيَّ عَرَفْتُ أَنِّي فِي الْمُخَيَّمِ مِنْ صَوْتِ الْحَبْلِ حِينَ تَشُدُّهُ الرِّيحُ. إِذَا اسْتَيْقَظْتِ فِي غُرْفَتِكِ قَبْلَ أَنْ تَفْتَحِي عَيْنَيْكِ، مَا الَّذِي تَسْمَعِينَهُ مِنَ السَّاحَةِ؟|With my eyes shut I know I’m in camp by the sound of the rope the wind pulls taut. When you wake in your room before you’ve opened your eyes, what comes from the yard?
+صَوْتُ الدَّجَاجِ.|The hens.|Hafsa remembers one pecking at her sandal.
!صَوْتُ السَّرِيرِ.|The bed.|That would come from inside.

@Sufyan|اِسْمَعِي هَذَا الصَّوْتَ. أَضْرِبُ الْعُودَ بِحَافَةِ الْفِنْجَانِ ضَرْبَةً وَاحِدَةً. أَهُوَ صَوْتُ شَيْءٍ فِي بَابِكُمْ أَمْ صَوْتُ الْمَاءِ فِي الْقِدْرِ حِينَ يَبْدَأُ فِي الْغَلَيَانِ؟|Imagine this sound. I strike the twig just once against the edge of the cup. Something in your door or the water in the pot beginning to boil?
+صَوْتُ الْمِزْلَاجِ فِي الْبَابِ.|The latch on the door.|He makes a notch for the latch.
!صَوْتُ الْمَاءِ.|Water.|The sound is very short. Only one click.

@Sufyan|وَضَعْتُ حَبَّتَيْنِ مِنَ الْقَمْحِ إِحْدَاهُمَا بِجَانِبِ الْأُخْرَى. تَقُولِينَ إِنَّ فِي الْمَطْبَخِ صَوْتَيْنِ يَصِلَانِ إِلَيْكِ مِنْ تَحْتِ الْأَرْضِ الَّتِي تَقِفِينَ عَلَيْهَا. لِمَنِ الصَّوْتَانِ؟|I put two grains of wheat side by side. You say there are two voices in the kitchen that reach you from beneath the floor you’re standing on. Whose voices?
+لِامْرَأَتَيْنِ تَتَحَدَّثَانِ فِي الْمَطْبَخِ.|Two women talking in the kitchen.|He sketches two little strokes beside the stove.
!لِرَجُلٍ وَاحِدٍ.|One man.|He holds a grain between each finger and thumb.

@Sufyan|طَالَ اللَّيْلُ وَلَمْ يَطْلُعِ الْفَجْرُ بَعْدُ. عِنْدِي فِي طَرَفِ الْمُرَبَّعِ مَكَانٌ لِغُرْفَةٍ لَيْسَتْ فِي بَيْتِكِ. لَوْ أَرَدْتِ أَنْ تُضِيفِي شَيْئًا لِضَيْفٍ مِثْلِي، مَاذَا تَضَعِينَ هُنَا؟|It’s been a long night and still no dawn. I have room at the edge of the square for a room you don’t have. If you were adding something for a guest like me, what would you put here?
+غُرْفَةً بِجَانِبِ الْمَطْبَخِ.|A room beside the kitchen.|He fits a little guest room inside the remaining square.
+أَتْرُكُ مَكَانًا لِخَيْمَتِكَ.|I’d leave a place for your tent.|He lays the folded edge of his own tent beside the drawing.

@Hafsa|قَالَ لِي سُفْيَانُ إِنَّ لَهُ بَيْتًا مِنَ الشِّعْرِ يَحْفَظُهُ مُنْذُ صِغَرِهِ. سَأَلْتُهُ كَمْ بَابًا لَهُ فَضَحِكَ. كَيْفَ أَفْهَمُ كَلِمَةَ بَيْتٍ إِذَا كَانَ يُحَدِّثُنِي عَنْ قَصِيدَةٍ؟|Sufyan says he knows a bayt of poetry by heart from childhood. I asked him how many doors it has and he laughed. What does bayt mean if he’s talking about a poem?
+سَطْرًا مِنَ الشِّعْرِ.|A line of poetry.|“I’ve lived in a few of those too,” says Sufyan.
!غُرْفَةً فِي الْخَيْمَةِ.|A room in the tent.|This one he carries in his head.

=The fifth page|وَصَفْتُ لَهُ بَيْتِي فَرَآهُ فِي الرَّمْلِ.|I described my house to him and he saw it in the sand.
>نَسَخَ سُفْيَانُ الرَّسْمَ فِي الصَّفْحَةِ وَوَضَعَ نُقْطَةً عِنْدَ الْبَابِ. قَالَ هُنَا خَلَعْتُ نَعْلَيَّ.|Sufyan copied the drawing onto the page and put a dot at the door. “Here’s where I took off my sandals.”
`),Pn=[sn,ln,dn,un,fn,cn,wn,mn,pn,yn,gn,bn,kn,In,vn,Tn,Sn,Hn,Wn,An,Mn,jn,On,xn,Ln,Nn,Yn,Fn,Bn,Rn,Cn,$n,Dn,qn,Kn],zn=Object.fromEntries(Pn.map(o=>[o.id,o]));function dt(o,t,e){if(!ya(o)||!De.includes(e))return!1;const{chapter:h,i:a,master:i}=fo[e],u=o.facts,d=Qt[h],f=!!(u.boundManuscript||u[d.master.fact]);return i?f||d.districts.every((n,r)=>Wt(t,"STO-"+e.slice(4)+"-"+(r+1))):f||!!(a?u[d.districts[a-1].fact]:!h||u[d.readyFact]||u[Qt[h-1].master.fact])||!!u[d.districts[a].fact]}function En(o,t,e){let h=Xa(),a=!1;try{const i=(e??globalThis.localStorage).getItem(ma),u=i===null?h:JSON.parse(i);pa(u)?h=u:a=!0}catch{a=!0}return dt(o,h,t)?h={...h,active:t}:dt(o,h,h.active)||(h={...h,active:De[0]}),{s:h,locked:a}}function Gn(o,t){try{return pa(o)?((t??globalThis.localStorage).setItem(ma,JSON.stringify(o)),!0):!1}catch{return!1}}function Po(o,t=null){const e=o.active,h=zn[e],a=o.records[e]??ga(),i=a.route,u=t??i.length,d=Pa(h,u,i),f=t==null?a.stage:0,n=Oh(e,u,i,f),r=d?.answers.map((s,l)=>e==="STO-CMP-4"&&u===3&&i[3]===void 0&&Zo[l]&&!Wt(o,Zo[l])?{...s,hidden:!0,ok:!1}:Lh(e,u,i,f,l,s));return{id:e,story:h,at:u,turn:d,stage:f,route:i,action:n,answers:r}}function fa(o,t,e,h){if(t==="go")return dt(h,o,e)?{...o,active:e}:o;const{id:a,turn:i,stage:u,route:d,action:f,answers:n}=Po(o);if(!i)return o;const r=s=>({...o,records:{...o.records,[a]:s}});if(t==="item"){const s=xh(f,u,e);return s===u?o:r({route:d,stage:s})}return f&&!f.ready||t!==i.kind||t==="talk"&&(!Number.isInteger(e)||!n[e]?.ok)||t==="line"&&(typeof e!="string"||ba(e,i.text[0])!==-1)?o:r({route:d+(t==="talk"?e:"0"),stage:0})}function Un(o,t){const e=a=>dt(o,t,a)&&!Wt(t,a),h=De.indexOf(t.active);return[...De.slice(h+1),...De.slice(0,h)].find(e)}function Jn({o,s:t,go:e}){return m.jsxs(m.Fragment,{children:[m.jsx("h3",{children:"District stories"}),m.jsx("p",{children:"Meet people again as you travel. Each story remembers where you stopped. Your first journey stays as it happened."}),Qt.map((h,a)=>{const i=De.map(d=>fo[d]).filter(d=>d.chapter===a);if(!i.length)return null;const u=i.some(d=>dt(o,t,d.id));return m.jsxs("section",{className:"mr-stack",children:[m.jsx("strong",{children:h.en}),u?i.map(d=>{const{id:f,master:n,i:r,title:s,object:l}=d,c=dt(o,t,f);return m.jsxs(A,{first:t.active===f,"data-entry":f,disabled:!c,onClick:()=>e(f),children:[n?"Master":r+1+" · "+h.districts[r].en,m.jsx("strong",{children:c?s:n?"Finish all six stories or pass the world trial":"Reach this district"}),c&&m.jsxs("span",{children:[Wt(t,f)?"Kept":t.records[f]?"Resume":"Visit"," · ",l]})]},f)}):m.jsx("small",{children:"Travel here to hear its stories."})]},h.id)})]})}function Qn({s:o,o:t,p:e,help:h,go:a,visit:i,browse:u,again:d}){const f=a&&Un(t,o),{story:n,route:r}=e,s=n.turns.flatMap((l,c)=>l.answers.filter(w=>w.ok).length>=2?[Po(o,c).answers[r[c]].effect]:[]);return m.jsxs(m.Fragment,{children:[m.jsx("h3",{children:n.title}),m.jsx("div",{className:"mr-inset","data-end":!0,children:m.jsx(ze,{row:n.coda,help:h})}),m.jsxs("div",{className:"mr-row",children:[f&&m.jsxs(A,{primary:!0,first:!0,"data-next":!0,onClick:()=>a(f),children:["Next · ",fo[f].title]}),m.jsx(A,{first:!f,onClick:u,children:a?"Other stories":"Return to my path"})]}),n.id==="MAS-FRM"&&m.jsx("p",{children:a?"Your first row stays in the field. Try another path to plant the empty strip beside it.":"The plants behind Nuh are from your first visit. The nearer row is this practice plot."}),m.jsx("strong",{children:"What happened here"}),s.map(l=>m.jsx("p",{children:l},l)),n.turns.map((l,c)=>Pa(n,c,r)).filter(l=>l.kind==="line").map(l=>m.jsx("div",{className:"mr-strip",children:m.jsx(ze,{row:l.text,help:h})},l.speaker)),m.jsxs("div",{className:"mr-row",children:[m.jsx(A,{"data-read":!0,onClick:()=>i(0),children:"Read again"}),m.jsx(A,{"data-again":!0,onClick:d,children:"Try a different path"})]}),m.jsx("small",{children:"Trying another path leaves your first answers in the book. This story doesn’t replace the district word trial."})]})}function ca({s:o,n:t,help:e}){const h=rn(o,t);return h?m.jsxs("div",{className:"mr-strip","data-carry":!0,children:[m.jsx("strong",{children:h.from}),m.jsx(ze,{row:h.pair,help:e})]}):null}function Vn({opening:o,entry:t,onSection:e,onClose:h}){const[a]=T.useState(()=>En(o,t)),[i,u]=T.useState(a.s),d=T.useRef(i),[f,n]=T.useState(a.locked),[r,s]=T.useState(!o.profile||o.profile==="beginner"),[l,c]=T.useState(t==="home"||!!(t&&!dt(o,i,t))),[w,p]=T.useState(null),[y,g]=T.useState(null),N=T.useRef(i),[b,Y]=T.useState(!1),[R,U]=T.useState(""),[re,je]=T.useState(!1),[O,Re]=T.useState(!0),wt=T.useRef(null),mt=T.useRef(null),ge=Po(i,w),{id:Oe,story:Nt,route:yo,at:be}=ge,[za]=T.useState(()=>eh()),zo=[an(i,za),...nn(i,o)].filter(Boolean),Eo=Wt(i,Oe),xe=w!=null;function Ze(){p(null),c(!1),g(null),U(""),je(!1)}function Go(W){!b&&!a.locked&&n(!Gn(W)),d.current=W,u(W)}function Uo(W){b||(Ze(),Go(fa(d.current,"go",W,o)))}function Ea(){Ze(),b||(N.current=i),Y(!0);const W={...i,records:{...i.records,[Oe]:ga()}};d.current=W,u(W)}function go(){const W=N.current;Ze(),Y(!1),d.current=W,u(W)}function Jo(){l||xe||y?Ze():b?go():h()}function Qo(W,Ce){if(l||xe||y||i!==d.current)return;const _o=fa(i,W,Ce,o);if(_o===i){U(W==="talk"?ge.answers[Ce].effect:ge.action?.echo?.[Ce]||ge.action?.miss||"Try a different one.");return}Go(_o),U(""),W!=="item"&&W!=="talk"&&je(!1),W==="talk"&&g({before:ge,i:Ce})}const Vo=[Oe,be,l,w,!!y,b].join("-");return th(wt,{onBack:Jo,onKey:W=>W.target?.matches?.("input,textarea,select")?(W.code==="Escape"&&W.target.blur(),!0):W.target?.matches?.("button:not([data-nav]),summary")&&["Space","Enter"].includes(W.code)}),oh(wt,!0,Jo),T.useEffect(()=>{e?.(Oe)},[e,Oe]),T.useLayoutEffect(()=>{if(!mt.current)return;ge.stage||(wt.current.scrollTop=0,mt.current.scrollTop=0),(mt.current.querySelector("[data-nav-first]:enabled")||mt.current.querySelector("[data-nav]:enabled"))?.focus({preventScroll:!0})},[Vo,ge.stage]),T.useLayoutEffect(()=>{R&&mt.current?.querySelector("[data-miss]")?.scrollIntoView({block:"nearest"})},[R]),m.jsx("div",{role:"dialog","aria-modal":"true",className:"screen-dim mr-wrap","aria-label":"District stories",children:m.jsxs("section",{className:"ppanel mr-panel ep-panel"+(O?" mr-wide":""),ref:wt,children:[m.jsxs("header",{children:[m.jsxs("strong",{children:[Nt.world," · ",Nt.master?"Master story":Nt.title]}),m.jsxs("div",{className:"mr-row",children:[m.jsx(A,{className:"mr-expand",onClick:()=>Re(!O),children:O?"Fold room":"Room"}),b?m.jsx(A,{"data-original":!0,onClick:go,children:"Return to my path"}):m.jsx(A,{"data-list":!0,onClick:()=>l?Ze():c(!0),children:l?"Back":"Stories · "+De.filter(W=>Wt(i,W)).length+"/"+De.length}),m.jsx(A,{"data-close":!0,onClick:h,children:"Close"})]})]}),f&&m.jsx("p",{role:"alert",children:"District stories cannot be saved here. You can continue for this visit."}),m.jsxs("div",{className:"mr-room",children:[m.jsxs("div",{className:"mr-window",children:[m.jsx(_r,{p:y?.before??ge,clayNail:i.records["STO-MKT-3"]?.route?.[3]==="1"||i.records["STO-MKT-3"]?.route?.[10]==="0",delivery:i.records["STO-MKT-6"]?.route?.[4],firstRow:b&&Oe==="MAS-FRM"?N.current.records[Oe]?.route:null,spring:Oe==="MAS-FRM"&&!!(o.facts?.boundManuscript||o.facts?.[Qt[4].districts[0].fact]||i.records["STO-CMP-1"]?.route),dispatch:Qo,swap:re,enabled:!l&&!y&&!xe&&!Eo}),m.jsx("div",{className:"ep-track","aria-label":"Story progress",children:Nt.turns.map((W,Ce)=>m.jsx("span",{className:Ce<yo.length?"ep-ink":Ce===yo.length?"ep-point":""},Ce))}),m.jsxs("small",{children:[b?"Another path · not saved":"Draft Arabic · Quiet captions"," ·"," ",Nt.title]})]}),m.jsx("main",{className:"mr-stack",ref:mt,"data-episode":Oe,"data-at":be,children:l?m.jsx(Jn,{s:i,o,go:Uo}):y?m.jsxs("div",{className:"mr-stack","data-receipt":!0,children:[m.jsxs("strong",{children:["Your reply to ",y.before.turn.speaker]}),m.jsx("div",{className:"mr-inset",children:m.jsx(ze,{row:y.before.answers[y.i].text,help:r})}),m.jsx("p",{children:y.before.answers[y.i].effect}),m.jsx(ca,{s:i,n:y.before.at,help:r}),m.jsx(A,{"data-continue":!0,first:!0,primary:!0,onClick:Ze,children:"Continue"})]}):Eo&&!xe?m.jsx(Qn,{s:i,o,p:ge,help:r,go:b?null:Uo,visit:p,browse:b?go:()=>c(!0),again:Ea}):m.jsxs(m.Fragment,{children:[!be&&!xe&&zo.length>0&&m.jsxs("aside",{className:"mr-inset",children:[m.jsx("strong",{children:"What happened before"}),zo.map(W=>m.jsx("p",{children:W},W)),m.jsx("small",{children:"Tell this story your way. The first journey stays as it happened."})]}),xe&&m.jsxs("div",{className:"mr-row",children:[m.jsx(A,{"data-return":!0,first:!0,primary:!0,onClick:Ze,children:"Back to my place"}),m.jsx(A,{disabled:!be,onClick:()=>p(be-1),children:"Previous"}),m.jsx(A,{disabled:be+1>=yo.length,onClick:()=>p(be+1),children:"Next"})]}),m.jsx(tn,{p:ge,dispatch:Qo,help:r,change:()=>s(!r),review:xe,swap:re,exchange:()=>je(!re),problem:R}),xe&&m.jsx(ca,{s:i,n:be,help:r}),!!be&&!xe&&m.jsx(A,{"data-review":!0,onClick:()=>p(be-1),children:"Look back"})]})},Vo)]})]})})}function os(o){return ya(o.opening)?m.jsx(Vn,{...o}):m.jsx("button",{onClick:o.onClose,children:"Return to your first errand"})}export{os as default};
