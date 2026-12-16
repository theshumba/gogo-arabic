// Optional invitations. A past difficulty is a reason to revisit a line, never
// a diagnosis of which sound, word or grammatical point caused it.
import { canonical } from '../study/text.js';
import { cards, rows } from '../study/shelf.js';
import { loadStudy } from '../study/progress.js';
import { lessons, index } from './catalogue.js';

const bySource = new Map(rows.map((c) => [c.source, c]));
const exact = new Map();
for (const lesson of lessons) {
  for (const [, ar] of lesson.sort) {
    const key = canonical(ar);
    if (!exact.has(key)) exact.set(key, []);
    exact.get(key).push(lesson.id);
  }
}
const topics = [
  [1, 'shams bab bayt tariq maa', 'What happens when you add “the”?'],
  [2, 'kitab bab tariq shajara', 'Listen in your head for the long and short vowels.'],
  [3, 'hammal aynEye haqiba khubz', 'Try the first sound in another word.'],
  [4, 'sunduq qalam tawila tariq', 'Compare what happens to the nearby vowel.'],
  [5, 'arLibrary recordsLibrary', 'Try joining one word to the next.'],
  [6, 'bdTorn csRedDescription', 'What do you hear at the end of a line?'],
  [
    7,
    'jarra madrasa safha salla waraqa',
    'Try joining a word ending in a round t to its neighbour.',
  ],
  [8, 'najjar hammal salla harr', 'Look more closely at the doubled consonant.'],
  [9, 'maRed arRedSeal scSmallCard', 'Which sound has no letter of its own?'],
  [10, 'alam ilm', 'The same letters have another reading.'],
  [11, 'tawila sunduq haqiba qalam salla', 'How would a stallholder point it out?'],
  [12, 'shams aynEye', 'Try a feminine word without a round t.'],
  [13, 'bab bdTorn arLibrary', 'Decide whether you both know which one you mean.'],
  [14, 'scSmallCard maRed arRedSeal cwRedDye', 'Find the name and the word that describes it.'],
  [15, 'csRedDescription cwRedCloth', 'Try tucking the colour into the name.'],
  [
    16,
    'fvTwo prTwo fwCarryBoards prLentilOrder',
    'Notice an ending that can do the work of a number.',
  ],
  [
    17,
    'fwJoinFirst fwBeforeBoards hlCarryBoards',
    'What would happen to a pair if you named its owner?',
  ],
  [
    18,
    'caBothCourt caSecondToCourt caDeliveredSecondCourt',
    'Take another look at the ending on travellers.',
  ],
  [19, 'dsArrivedQuestion', 'Try matching the ending on signs with other groups.'],
  [
    20,
    'bayt habl tariq cwGuestTent cwToGuestTent',
    'Try matching single things with groups of them.',
  ],
  [21, 'qalam waraqa bab habl siDiscoveryWrong', 'Look for a change inside a plural word.'],
  [22, 'kitab tariq', 'Can you put more than one on a label?'],
  [23, 'dsArrivedQuestion siDiscoveryWrong', 'Which form describes a whole group?'],
  [
    24,
    'arHouseSource arLibrarySource arMarketSource recordsLibrary',
    'Compare these labels with a door plate.',
  ],
  [25, 'miftah bab', 'Try a label that links three things.'],
  [26, 'salla fvTwo', 'Who does the basket belong to?'],
  [
    28,
    'tilka hadha hadhihi dhalika caFarStory caFarMagazine caThatCard',
    'Point to the same thing from across the water.',
  ],
  [
    27,
    'cwWhatName wantBread wantWater dpRepeatFemale dpRepeatMale marketRepeat springRouteRepeat',
    'Listen for the ending when the speaker turns to someone else.',
  ],
  [29, 'prPotatoOrder prFour cRiceFour', 'Try pointing to the whole pile.'],
  [30, 'kabir saghir tawil', 'Use the same idea to compare two things.'],
  [31, 'kabir saghir tawil', 'What if there is only one of its kind?'],
  [
    32,
    'color_red color_green color_blue color_white cwRedCloth arRedSeal',
    'Try the colour on another object.',
  ],
  [33, 'hammal najjar nijara', 'Find the name of an occupation.'],
  [34, 'madrasa maktaba dars fvKitchen', 'What happens in the place that has this name?'],
  [35, 'miftah aftah iftahi fath', 'Which action goes with the tool?'],
  [
    36,
    'palaceArrivalClerk dsAskDetail dsReadModel paAssume',
    'Compare the writer with the written words.',
  ],
  [37, 'saghir', 'Small can mean two different things here.'],
  [
    38,
    'village dpMountainDestination dpDifferentDestination',
    'How would you describe something from this place?',
  ],
  [39, 'num_1 num_2 prTwo cRiceTwo cSecondTerms', 'Try a pair without a separate number.'],
  [40, 'num_3 num_4 prFour cRiceFour prPotatoOrder', 'Try counting two different kinds of things.'],
  [41, 'num_12 eTwelve', 'Listen for both parts of the price.'],
  [42, 'num_16 eSixteen ePaySixteen', 'What changes when you count a different kind of thing?'],
  [43, 'num_20', 'How can you put a smaller number with this one?'],
  [45, 'eTwelve eSixteen ePaySixteen htFour htCookPot', 'Look at the word after a count.'],
  [
    46,
    'fvFirst ciReadDate ciReadDateWrong cvDayTwelve',
    'Try putting a boat and a journey in order.',
  ],
  [47, 'juz htFour htFourRemain htFourServed', 'Try sharing out a loaf.'],
  [
    49,
    'ams arToday ghadan arYesterdayRecord arTodayRecord dpTomorrowMorning dpTomorrowEvening wsYesterdayNoon',
    'Try moving a note to another day.',
  ],
  [51, 'dpWhatYesterday tariqTrial', 'Who carried out the action yesterday?'],
  [
    54,
    'dpWater dpRope dpTent maFirstHelp caNeedDictionary scNeedCard fwMillFirst cwOpenLeft',
    'Try changing the person who asks.',
  ],
  [
    55,
    'acKeeperWork maWhatWillDo wsTomorrowNoon',
    'Look for a small sign of something still to come.',
  ],
  [
    56,
    'springRouteProblem maNoSnow maPathUnclear wwNotCertain',
    'Which word changes the whole description?',
  ],
  [
    57,
    'stRelayNotDone dpNotLoaded dpCouncilNotTold mhNothingReady mhMunaNotCome',
    'What has still not happened?',
  ],
  [58, 'wwIgnoreNew', 'Try a promise about tomorrow.'],
  [
    59,
    'prNoRice prNoOnions cwShadeNotReady chWaterNotReady cwNotReady mhNotNow',
    'What is missing from the list?',
  ],
  [60, 'wwVisitorRoute', 'Imagine the same event long ago.'],
  [
    61,
    'iftahi aghliqi marketRepeat springRouteRepeat cwGardenInstruction cwStoreInstruction cwLeftInstruction',
    'Who is this instruction for?',
  ],
  [62, 'mhNoRelay', 'Compare a warning with an ordinary habit.'],
  [
    65,
    'chWhichGroup chTriangleGroup chSquareGroup wwNotesArrived wwBothArrived wwOneArrived wpVisitorsHere wpInventArrival springRouteReport mhReceivedHelp',
    'Look for a first letter that can disappear.',
  ],
  [67, 'ilm dars scEasyLesson', 'Can one doubled sound introduce a teacher?'],
  [70, 'madrasa dars recordsSchool', 'Who is teaching and who is practising?'],
  [71, 'springRouteHelp dpOffer', 'Are the two of them helping each other?'],
  [75, 'libToRead libToWrite wwAfterReading', 'Could this action have its own sign?'],
  [
    78,
    'dpOffer cwCanMake mhWhoJoin mhWantMuna mhWantDoctor mhMunaMessage mhDoctorMessage wantWater wantBread',
    'Try naming a wish that needs two actions.',
  ],
  [80, 'cwCanMake', 'Is this about a skill, a rule or a choice?'],
  [
    85,
    'bdReady fwFlourReady fwTrayReady chNearTree chWaterReady chFarWater wvReady cwLong pgaEastOpen pgaWestOpen',
    'What makes this a whole sentence?',
  ],
  [86, 'dpNoDistance prNoOnions prNoRice', 'What is left on the shelf?'],
  [
    87,
    'maFatigue maFootPain mhHeadache mhWorry paSevenOnly paEightAlready paCountCorrection coSix',
    'Does the person own something, or have it with them?',
  ],
  [
    88,
    'nReadyCourt nReadyHall nSeatEmpty eState cAgree prOfferLentils prOfferPotatoes wwNotesArrived grOutcome skExplain tiCompare',
    'Could one new letter ask the same question?',
  ],
  [
    89,
    'grInvitation grWestReason grEastReason grPortionQuestion ohWhy cTransport fzExplain tiThird tiWhereChanged skNextStep tiUse',
    'What sort of answer would make sense?',
  ],
  [90, 'maCount prCount eQuantity nCount fvCount', 'What happens to the thing you are counting?'],
  [91, 'caWhich chWhichGroup', 'Try choosing between three people with the same name.'],
  [
    93,
    'fvGrowerPlan fzOrdered fzUnordered grWestFirst grAgreementWest grAgreementEast tiPauseAsk tiReturnFriend',
    'Try moving the pause between two steps.',
  ],
  [94, 'miPlanCloth miReadArrival', 'Is this a direct question or a list of options?'],
  [95, 'ohFirmReason ohSoftReason wwCertainStorm', 'Can you fit the reason into two words?'],
  [96, 'skConditions tiStop', 'Try a plan that depends on something else.'],
  [99, 'wwWaitNote wsWaitFixing', 'What tells you when to stop?'],
  [
    100,
    'fvNext acNext wwAfterReading fzTidyQuestion grCloseWest grCloseEast tiLeave tiKeep tiSecond tiReturnGuest',
    'Does the job come before or after?',
  ],
  [
    104,
    'wwOneStation wwCarryOld wwOneArrived wsTwoCurtains tiOne',
    'Try moving “only” to three places in a sentence.',
  ],
  [
    105,
    'dpTellCouncil dpCouncilTold dpCouncilNotTold dpReportBefore dpReportAfter tiSource',
    'Whose view should a retelling keep?',
  ],
  [
    106,
    'mhWhatSecondVisitor mhMunaMessage mhDoctorMessage mhYesRelay',
    'Was there also a request to pass on?',
  ],
  [107, 'maRequestedPlace chWhatChanged', 'Follow the link to the person being described.'],
  [110, 'mhIChoose wwBothArrived', 'What would you put first if someone were waiting for news?'],
  [
    111,
    'wwBothArrived wwNotesArrived wpVisitorsHere wpInventArrival',
    'Which word shows you that there are two?',
  ],
  [112, 'hammal', 'A tiny mark can give away who did the job.'],
  [
    114,
    'maGuestLodge maWantRoom maRestedRoom mhWantRoom mhNowRoom mhPrepareRoom mhPreparedRoom',
    'What comes right after the word for “in”?',
  ],
  [
    117,
    'kitab caThisBook caThatBook maktaba libWantWrite',
    'What connects a book, a writer and a desk?',
  ],
  [118, 'ilm alam dars', 'Try predicting two new words from a family you know.'],
  [
    119,
    'wantWater wantBread springRouteRepeat marketRepeat recordsPaper recordsPen dpRepeatMale dpRepeatFemale wwRepeatMale wwRepeatFemale chHelpFemale cwCome',
    'Can you make a direct request sound more courteous?',
  ],
  [120, 'kitab alam ilm libWantWrite', 'Try a whole story with the marks covered.'],
];
export const links = new Map();
for (const [n, keys, prompt] of topics) {
  const id = 'PAT-' + String(n).padStart(3, '0');
  for (const key of keys.split(' ')) {
    if (!links.has(key)) links.set(key, []);
    links.get(key).push({ id, prompt });
  }
}
function match(card, log) {
  const exactIds = exact.get(canonical(card.ar)) || [];
  const nearby = links.get(card.source) || [];
  const offered = [
    ...exactIds.map((id) => ({ id, prompt: 'This very line is on one of Tasnim’s slips.' })),
    ...nearby.filter((item) => !exactIds.includes(item.id)),
  ];
  // A difficult line can be used in several lessons. Do not offer a
  // second lesson for it while a related first attempt is still open.
  for (const { id } of offered) {
    const row = log.files[id];
    if (row && (row.now || row.marks.length) && row.marks.length < index[id].tasks.length) return;
  }
  return offered.find(({ id }) => !log.files[id]?.marks.length);
}
function roadTime(word) {
  let at = 0;
  for (const mode of ['listen', 'read']) {
    const m = word?.modalities?.[mode];
    if (!m) continue;
    if (m.lastCorrect === false && Number.isFinite(m.lastIndependentAt))
      at = Math.max(at, m.lastIndependentAt);
    if (Number.isFinite(m.lastSupportAt) && m.lastSupportAt > (m.lastIndependentAt || 0))
      at = Math.max(at, m.lastSupportAt);
  }
  return at;
}
export function invite(opening, log, study = loadStudy()) {
  let result;
  function offer(card, time, place) {
    if (!card || !Number.isFinite(time) || time <= 0 || time <= (result?.time || 0)) return;
    const pair = match(card, log);
    if (pair) result = { ...pair, card, time, place, lesson: index[pair.id] };
  }
  for (const [id, word] of Object.entries(opening?.words || {}))
    offer(bySource.get(id), roadTime(word), 'on the road');
  for (const [key, row] of Object.entries(study?.seen || {})) {
    if (!['l', 'w', 'r'].includes(key[0]) || ![0, 1].includes(row?.[1])) continue;
    offer(cards.get(key.slice(1)), row[4], 'at the long table');
  }
  return result;
}
