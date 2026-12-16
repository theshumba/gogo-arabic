// Original short replies adapted from RETURN 02–09, indexed in 11 List 1 story order.
// Each line is [heading, three word ids (target first), request, reply A, result A, reply B, result B].
// Keep the first six districts per world in story order. Saved choices are keyed by trial id.
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { MANUSCRIPT_PAGES } from '../story/manuscript.js';

const cards = [
  [
    'Half a loaf',
    'khubz maa daqiq',
    'Fatima baked an extra loaf today. Hassan is waiting by the gate. Who gets the other half?',
    'Share with Hassan',
    'He gives you his last date. Mum counts the crumbs in your basket.',
    'Bring it home',
    'Mum tears it in two and sends you back out with half.',
  ],
  [
    'A private tally',
    'num_8 num_9 num_10',
    'Nine baskets picked. One left in the shade for passing travellers. Omar needs a count.',
    'Count what is here',
    'Eight go in the book. Jaddah keeps her little secret.',
    'Record both numbers',
    'Omar adds a line for the road basket. Tomorrow he will fill it.',
  ],
  [
    'A second keeper',
    'khalf fawq taht',
    'The spring runs behind the falls. Khadija wants Sami to find it when she is away.',
    'Walk him there',
    'Sami walks back alone with two jars and wet cuffs.',
    'Draw the way',
    'Your little map goes under a stone beside the plant.',
  ],
  [
    'The honey card',
    'asal sabun qumash',
    'Maryam gives you her price for cloth. She wants Hassan’s price for honey in return.',
    'Send her to Hassan',
    'The two traders spend lunch haggling. The card stays the same.',
    'Share the price',
    'By dusk every price has moved. Hassan hands you a fresh card.',
  ],
  [
    'A better ending',
    'kitab waraqa qalam',
    'Layla tells a wonderful story from a book she is holding upside down.',
    'Turn it quietly',
    'She picks up the printed ending. A child asks for the old one.',
    'Read beside her',
    'You find the letters. She gives them a voice. The pupils ask for both endings.',
  ],
  [
    'Two roads to water',
    'zill shams harr',
    'Hafsa wants water before dark. One road is short and hot. The other winds under palms.',
    'Mark the shady way',
    'She arrives at sunset with cool water left in her flask.',
    'Explain the short way',
    'She fills her flask first and reaches the well in time to draw for others.',
  ],

  [
    'A line for home',
    'risala qalam ghurfa',
    'Mazin wants his mother to rest. His note just says she should stay away.',
    'Ask him to add why',
    'He writes about the long road. Her reply smells of tea.',
    'Send it as written',
    'His mother arrives with a bag and asks him what is wrong.',
  ],
  [
    'The loose leaf',
    'safha ghilaf mikbas',
    'The page corners are gone. Each last word matches the next first word, except on one leaf.',
    'Ask Farid about it',
    'He takes back his own page with a relieved smile.',
    'Set it aside for Huda',
    'Huda slips the leaf into a folder for lost work.',
  ],
  [
    'A tiny mark',
    'bitaqa fihris muallif',
    'One vowel on a catalogue card has hidden a book for years. Nadim is still looking.',
    'Tell him in private',
    'Nadim reads the card twice, then goes straight to the shelf.',
    'Invite Basil to read it',
    'Basil says the word out loud. Half the hall runs for the book.',
  ],
  [
    'Supper without dots',
    'nuqta satr shakl',
    'Hamid left the dots off the supper order. It might say bread or ink. The watch asks for it warm.',
    'Show Hamid the clue',
    'He adds the dots. Four warm loaves go upstairs.',
    'Send up ink',
    'The watch eats dates. Their thank you note is beautifully written.',
  ],
  [
    'The missing hour',
    'layl nahar sabahTime',
    'You slept through an hour on the roof. Lamis and you share a single log.',
    'Mark your gap',
    'The record has a blank hour and your name beside it.',
    'Ask Lamis what she saw',
    'She supplies half the missing hour. Both names go into the log.',
  ],
  [
    'A flood of soap',
    'masdar dalil haqiqa',
    'The baker heard about a flood from a boy with very clean sandals. You were in the groves.',
    'Name the source',
    'Latif files a report under the baker’s name.',
    'Ask at the fountain',
    'Someone has emptied soap into the water. Latif starts a new folder.',
  ],

  [
    'The rising cloth',
    'wazn mizan tard',
    'The jar weighs four measures. An hour later the cloth bulges, but the weight is unchanged.',
    'Give it a shady shelf',
    'The bread starter bubbles quietly under a loose cloth.',
    'Leave a note for Qasim',
    'Qasim takes the morning feed and lends you his best jar.',
  ],
  [
    'Across the square',
    'adas ruzz milh',
    'Bashir and Harun stopped speaking. Sanaa needs both stalls to feed forty guests. One order is missing lentils.',
    'Carry the exact order',
    'Harun spots the gap and sends a question back across the square.',
    'Mention the lentils',
    'Both partners rush out with a sack. They meet in the middle.',
  ],
  [
    'At the bench',
    'mismar miqbad ruqaa',
    'Three repairs are due by sunset. Idris can hear you only between blows. Salma has wet clay on both hands.',
    'Ask Idris for a nail',
    'The hammer stops. He passes you an iron nail and asks for a patch.',
    'Ask Salma for a handle',
    'She shapes the clay. Nabil tells one customer to come tomorrow.',
  ],
  [
    'Four coins back',
    'fatura hisab naqd',
    'Kamal paid twenty for a bill of sixteen. Adnan has the extra coins.',
    'Show him the bill quietly',
    'Kamal pockets the change and leaves the price neatly corrected.',
    'Call him across the square',
    'Kamal gives the change away before anyone can count it.',
  ],
  [
    'The last seat',
    'maqad qaa fanus',
    'The cart has one seat. Kamal is rubbing his foot. A riddle contest begins inside.',
    'Offer him the seat',
    'Kamal climbs aboard. You hear the first riddle through the door.',
    'Take the cart',
    'Kamal settles near the door and wins the first riddle in a whisper.',
  ],
  [
    'Wax still warm',
    'araba humula naql',
    'Two carts of grain for four of salt. Four pebbles lie on the table. Four of what?',
    'Ask before they sign',
    'Rim writes carts beside the four. The seal goes down.',
    'Let them sign',
    'The paper leaves with a bare number. Nobody checks the unit.',
  ],

  [
    'Salt at the gate',
    'num_2 salla haql',
    'Naim has sent two carts of grain. He wants to check the promised salt against the delivery.',
    'Read the agreement aloud',
    'The witnesses gather and repeat the terms together.',
    'Count at the gate',
    'The driver draws every load in chalk before leaving.',
  ],
  [
    'At the sluice',
    'hawd qanaa hadiqa',
    'The garden goes first, then the fields. Hanan and Shafi need a signal to change over.',
    'Use the white stone',
    'Water reaches the stone in the basin. Shafi opens his channel.',
    'Use the gatepost shadow',
    'A cloud hides the shadow. Hanan has to call across the wall.',
  ],
  [
    'A sharp surprise',
    'hamidTaste hulw sulb',
    'Dalia labels every jar fruit. One batch makes you screw up your mouth. What goes on its label?',
    'Write sour',
    'A mountain cook orders two for a stew.',
    'Write fruit',
    'A family opens one at breakfast. The next jar comes back with a question.',
  ],
  [
    'At the trough',
    'ulahiz uslih araa',
    'A cow stands apart. She has not drunk. Dawud wants a report before breakfast.',
    'Describe what you saw',
    'Dawud checks the trough and asks Yahya to stay nearby.',
    'Bring Dawud to see',
    'He notices the empty basin. Yahya fills it while you wait.',
  ],
  [
    'Whose arm?',
    'siniyya lawh kis',
    'Samah wants a tray as wide as her oven. Imran measures in arm lengths.',
    'Carry a measured cord',
    'The new tray slides in with room to spare.',
    'Use Imran’s arm',
    'The tray catches at the door. Imran planes the edges again.',
  ],
  [
    'Three shares',
    'fariq taqsim hasad',
    'Fathi has lost his voice. Three teams need to hear where their shares go.',
    'Call each team by name',
    'Barn, kitchen and seed library each receive one load.',
    'Send coloured markers',
    'The barn team waits for a key to the colours. Your sketch travels field to field.',
  ],

  [
    'Three quiet nights',
    'wishah ism dayf',
    'Rania needs three evenings before telling her story. Sahm remarks on her scarf.',
    'Talk about the weave',
    'He asks Haniya about the thread. Rania drinks her water in peace.',
    'Offer more water',
    'Sahm takes the pitcher and gives everyone a second cup.',
  ],
  [
    'Under the mud',
    'alama qati khatt',
    'Two herders claim the same five camels. Dried mud covers the marks.',
    'Ask for both shapes first',
    'One draws a square, the other a triangle. Washing settles it.',
    'Wash the marks first',
    'Both men remember triangles. A herder brings the old tally.',
  ],
  [
    'A place on the wall',
    'khayt suf nawl',
    'Haniya gives each guest a stripe for every day of travel. Which days should stand out?',
    'Give hard days more thread',
    'A broad dark stripe marks the longest climb.',
    'Give good days more thread',
    'A bright band stretches across the tent entrance.',
  ],
  [
    'One more story',
    'hikaya rawi shahid',
    'Yusra needs the fire to last until her turn. You have reached the end of your story too early.',
    'Tell an old mistake',
    'The children supply the word you once forgot. Yusra starts with it.',
    'Invite Yusra in now',
    'She picks up your last sentence. The circle shifts closer.',
  ],
  [
    'From the ridge',
    'gharb sharq shamal',
    'Siham draws what she hears. The valley lies west. The old chart puts it east.',
    'Send a correction',
    'She moves the valley and draws a line through the old path.',
    'Walk the ridge together',
    'Siham draws the bend herself and adds a resting place.',
  ],
  [
    'Same place, later',
    'wijha takhir rahil',
    'Nuha says the caravan will leave later for the same destination. Hafsa can barely hear in the crowd.',
    'Repeat both details',
    'Hafsa keeps the route and brings fresh water for the wait.',
    'Write the new time',
    'She checks the route with Nuha before packing.',
  ],

  [
    'The last bend',
    'dhiraa zahr rukba',
    'Kamal wants to reach the top on his own feet. Mahir is coming down with a donkey.',
    'Offer a forearm',
    'Kamal sets the pace. At the top he lets go first.',
    'Ask Mahir to take the bag',
    'The donkey carries the load. Kamal takes the last steps alone.',
  ],
  [
    'A quiet message',
    'risala zaair intizar',
    'Ruqayya says she feels better. Badr is pacing outside. She is still resting.',
    'Pass on her own words',
    'Badr sits down and writes a short reply.',
    'Ask before bringing him in',
    'She asks for a little longer. Badr leaves tea at the door.',
  ],
  [
    'Through the steam',
    'amal niyya takhtit',
    'Salwa’s family missed lunch. Fawzi says there is hope. There is only one pot.',
    'Lay out smaller bowls',
    'Every bowl gets a little. Someone brings bread to share.',
    'Ask what he meant',
    'He points at the shelf. There is a jar to stretch the stew.',
  ],
  [
    'Clear above the terraces',
    'asifa barq raad',
    'Widad’s records suggest a storm today. Husam saw a clear sky. Only one warning can go down.',
    'Say a storm is possible',
    'The workers keep an eye on the sky and finish the terrace.',
    'Say it is certain',
    'Tools stay indoors through a clear afternoon. Tomorrow they want two reports.',
  ],
  [
    'A knock after dark',
    'dif dajij sitar',
    'The room has just warmed up. Someone taps the door. Samir is finally still.',
    'Ask what they need',
    'A voice asks for a blanket. You pass one through the gap.',
    'Open the door wide',
    'A visitor steps inside. Samir pulls the curtain back in place.',
  ],
  [
    'The flooded stones',
    'mamarr ubur mahatta',
    'Mariam has changed the route through the pass. Husam nods before hearing the change.',
    'Ask him to say it back',
    'He starts with the old route. You point out the change together.',
    'Hand him the new chart',
    'Husam folds it into his coat and asks the next guide to read it.',
  ],

  [
    'The quay register',
    'wusul rihla rasif',
    'Fadil records arrivals. A faded line from an earlier crossing has room for a second name.',
    'Ask who witnessed it',
    'Fadil sends for the porter and leaves the space open.',
    'Enter only your own arrival',
    'He dates a fresh line and keeps the old one untouched.',
  ],
  [
    'A split plank',
    'lawh shiraa mafsil',
    'The night boat has a split plank. Yasir keeps the repair account. You saw the damage at dawn.',
    'Describe the damage',
    'The carpenter collects a plank and takes measurements.',
    'Pass Yasir the pen',
    'He fills in the time of the crossing before naming the repairs.',
  ],
  [
    'Waiting since dawn',
    'taghyir iltiqa tasjil',
    'The captain’s meeting moved to evening. A traveller has sat on her bag since morning.',
    'Sit and explain the change',
    'She moves her bag so you can share the shade.',
    'Point to the notice',
    'She says she knows where the board is. She takes her bag away.',
  ],
  [
    'Two people called Layla',
    'maalam maslak hasaa',
    'The fisher has your letter for another Layla. Mays needs a landmark to find her.',
    'Sketch the school gate',
    'Mays recognises the teacher’s route. The letter reaches her desk.',
    'Draw the fisher’s quay',
    'You return to the fisher for tea and another set of directions.',
  ],
  [
    'Paper in the lining',
    'muhtawa lifafa ribat',
    'Suhaila finds a paper inside the wet basket. She records the contents of every parcel. You have never opened it.',
    'Say you do not know',
    'She writes sealed paper and hangs the lining to dry.',
    'Explain the promise',
    'She keeps the fold intact and lets you wrap it again.',
  ],
  [
    'Seven crossings',
    'rakib rais marsa',
    'Zaki has a ticket. He talks of seven crossings and grips the post with both hands.',
    'Ask about his first trip',
    'He admits he has never boarded. You sit together on the quay.',
    'Find the captain quietly',
    'Safiya shows him a seat by the rail and gives him time to choose.',
  ],

  [
    'A turn for the trees',
    'palaceArrivalPetition palaceArrivalMargin palaceArrivalClerk',
    'Husam wants the last of the canal water for his trees. The clerk asks for a written petition.',
    'Write his exact request',
    'He recognises his words and signs at once.',
    'Include the canal rule',
    'The clerk pins both pages together for the next session.',
  ],
  [
    'Three people called Nabil',
    'palaceChanceryEnvelope palaceChanceryGreeting palaceChanceryDraft',
    'A thank you note names only Nabil. A scholar, a maker and a traveller all answer to it.',
    'Ask the sender',
    'The letter waits while a rider brings back a fuller address.',
    'Send three copies',
    'Three grateful replies arrive. Raif finds another shelf.',
  ],
  [
    'Two versions',
    'palaceGalleryDiacritics palaceGalleryWording palaceGalleryComparison',
    'The same words tell two different stories of who fell into the fountain. Only the small marks differ.',
    'Compare the marks',
    'Husayn puts the two readings side by side for the pupils.',
    'Leave the name open',
    'The caption describes a splash. Both witnesses are asked to return.',
  ],
  [
    'Beyond the hedge',
    'palaceGardensWatering palaceGardensInspection palaceGardensPriority',
    'Hazim has two beds to water. He fills a third bucket and walks behind the hedge.',
    'Ask him in private',
    'He shows you a seedling that has yet to appear on the plan.',
    'Offer to carry it',
    'He hands you the bucket and clears a path to the new bed.',
  ],
  [
    'A seat at the back',
    'palaceCouncilOpinion palaceCouncilObjection palaceCouncilDiscussion',
    'One session remains. Sadiqa wants separate groups. Afaf wants beginners to hear readers. Each must explain the other’s opinion.',
    'Pair readers with beginners',
    'The two groups share a book and take turns listening.',
    'Divide the hour',
    'Beginners have time to ask questions before the readers join.',
  ],
  [
    'The last account',
    'tasalsul dalil palaceAudienceOutcome',
    'Rafid wants the journey in sequence. Some details were given to you in confidence.',
    'Name the gaps',
    'He leaves spaces between the lines. The people who trusted you understand.',
    'Tell only your part',
    'The room hears a shorter journey. Rafid files it under your name alone.',
  ],
];

const districts = [
  'village groves spring souk scholars caravan',
  'libraryEntrance binders catalogue script observatory archives',
  'marketArrival provisions makers exchange evening council',
  'farmVillage canal orchard animalCare farmWorkshops harvest',
  'campWelcome campHerds campWeavers campStories campStars campDeparture',
  'mountainArrival mountainHealer mountainHearth mountainWeather mountainShelter mountainPass',
  'coastalArrival coastalBoatyard coastalTravel coastalIslets coastalDeliveries coastalVoyage',
  'palace_arrival palace_chancery palace_gallery palace_gardens palace_council palace_audience',
].flatMap((ids) => ids.split(' '));

// Only recall a reply if the player actually sent it and both districts are open.
const memories = {
  caravan: [
    'village',
    'Hassan has tucked a handful of dates into Hafsa’s bag.',
    'Mum has wrapped a half loaf for the road.',
  ],
  libraryEntrance: [
    'scholars',
    'Layla’s upside-down story now has two endings.',
    'Layla suggests reading the letter together, as you did with her.',
  ],
  script: [
    'binders',
    'Farid has lent Hamid a page to practise on.',
    'Huda has put an empty folder aside for loose supper orders.',
  ],
  archives: [
    'observatory',
    'Latif respects the space you left in your night log.',
    'Latif recognises both signatures from the roof.',
  ],
  exchange: [
    'souk',
    'Adnan remembers that Hassan trusted you with a price.',
    'Adnan remembers how fast a price once travelled.',
  ],
  farmVillage: [
    'council',
    'Your question made all the difference. Four full carts have come.',
    'The agreement just says four. The driver brought four sacks.',
  ],
  canal: [
    'spring',
    'Sami has brought the same two jars from the spring.',
    'Your map of the spring has reached the sluice house.',
  ],
  farmWorkshops: [
    'makers',
    'Idris sends a small box of nails.',
    'Salma has set aside a pair of clay handles.',
  ],
  campStories: [
    'campWeavers',
    'Someone points to the dark stripe and asks about the climb.',
    'The bright band at the door catches the firelight.',
  ],
  mountainArrival: [
    'evening',
    'Kamal remembers that you gave up the last seat for him.',
    'Kamal tells you the riddle that won him the contest.',
  ],
  mountainHearth: [
    'orchard',
    'The sour jar you labelled is open beside the stove.',
    'A jar marked fruit sits beside a puzzled cook.',
  ],
  mountainPass: [
    'campStars',
    'The revised chart now gives the valley its proper place.',
    'Mariam has spotted Siham’s resting place on the bend.',
  ],
  coastalArrival: [
    'mountainPass',
    'Husam has come by the new route. He tells the porter exactly where to turn.',
    'Husam sends word that the guide helped him at the turn.',
  ],
  coastalDeliveries: [
    'marketArrival',
    'The starter you kept in the shade has made it to the coast.',
    'Qasim’s best jar has arrived with a loose cloth on top.',
  ],
  palace_arrival: [
    'canal',
    'Husam draws your white marker stone beside the request.',
    'Husam asks what to do when clouds hide the gatepost shadow.',
  ],
  palace_gallery: [
    'archives',
    'The baker’s name is still on the report in the archive.',
    'Latif has sent your record of the soap in the water.',
  ],
  palace_gardens: [
    'groves',
    'That extra bucket reminds you of the missing basket in the grove.',
    'Omar’s separate tally for travellers comes to mind.',
  ],
  palace_audience: [
    'observatory',
    'The blank hour on the roof still bears your name.',
    'Lamis has sent the log with both your signatures.',
  ],
};
export const letters = cards.map(([title, words, prompt, a, aa, b, bb], index) => {
  const id = districts[index],
    [target, x, y] = words.split(' ');
  const picks = [x, y];
  picks.splice((index * 7 + title.length) % 3, 0, target);
  return {
    id,
    index,
    title,
    prompt,
    target,
    picks,
    world: MANUSCRIPT_PAGES[Math.floor(index / 6)].short,
    fact: NATIVE_TRIALS[id].fact,
    options: [
      { reply: a, result: aa },
      { reply: b, result: bb },
    ],
  };
});
export const delivered = (opening) => letters.filter((c) => opening?.facts?.[c.fact]);
export function memory(letter, mail, sent) {
  const [earlier, ...lines] = memories[letter.id] || [];
  return earlier && mail.some((c) => c.id === earlier) ? lines[sent[earlier]] : undefined;
}
const storageKey = 'gogo-revamp:post-v1';
export function readPost() {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey));
    return Object.fromEntries(
      letters.filter((c) => [0, 1].includes(raw?.[c.id])).map((c) => [c.id, raw[c.id]])
    );
  } catch {
    return {};
  }
}
export function savePost(sent) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(sent));
    return true;
  } catch {
    return false;
  }
}
