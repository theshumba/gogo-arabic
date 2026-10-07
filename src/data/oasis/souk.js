import { normalizeModelReply } from '../opening/modelReply.js';
import { freshMarket,validateMarket } from './soukMarket.js';
const review='pending-native-review', source='authored original Souk models; docs/complete-game/souk-addition.md';
const line=(ar,en) => ({ar,en,source,review});
export const SOUK_LINES = {
  soukWelcome:line('أَهْلًا وَسَهْلًا.','Welcome.'),
  soukAskPrice:line('بِكَمِ الْعَسَلُ؟','How much is the honey?'),
  soukFive:line('ثَمَنُ الْجَرَّةِ خَمْسَةُ دَرَاهِمَ.','The jar costs five dirhams.'),
  soukRepeat:line('أَعِيدِي مِنْ فَضْلِكِ.','Please repeat.'),
  soukOfferFour:line('أَرْبَعَةُ دَرَاهِمَ؟','Four dirhams?'),
  soukFour:line('نَعَمْ. أَرْبَعَةُ دَرَاهِمَ لِلْجَرَّةِ.','Yes. Four dirhams for the jar.'),
  soukTwo:line('أُرِيدُ جَرَّتَيْنِ مِنَ الْعَسَلِ.','I want two jars of honey.'),
  soukEight:line('الثَّمَنُ ثَمَانِيَةُ دَرَاهِمَ.','The price is eight dirhams.'),
  soukTake:line('تَفَضَّلِي.','Here you are.'),
};
export const SOUK_TALK = [
  {prompt:'soukWelcome',answer:'soukAskPrice',choices:['soukAskPrice','shukran'],purpose:'Ask the price before buying.',writing:true},
  {prompt:'soukFive',answer:'soukRepeat',choices:['soukRepeat','soukTwo'],purpose:'Ask for the quote again.',repeat:'soukFive'},
  {prompt:'soukFive',answer:'soukOfferFour',choices:['soukOfferFour','shukran'],purpose:'Offer four dirhams for one jar.',follow:'soukFour',writing:true},
  {prompt:'soukFour',answer:'soukTwo',choices:['soukTwo','soukAskPrice'],purpose:'Ask for two jars.',writing:true},
  {prompt:'soukEight',answer:'num_8',choices:['num_8','num_5'],purpose:'Pay the total for two jars.'},
  {prompt:'soukTake',answer:'shukran',choices:['shukran','soukRepeat'],purpose:'Thank Zahra and collect the jars.'},
];
export const SOUK_SHOP_WORDS=['asal','jarra','thaman','dirham','shukran','num_2','num_4','num_5','num_8'];
export const SOUK_WEAVE=['color_red','color_blue','color_red'];
export const SOUK_AUDIO=SOUK_LINES;
export const freshSouk=() => ({ introduced:false,phase:'idle',talkIndex:0,heard:false,models:[],supported:false,coins:10,repetitions:0,attempts:[],key:false,weave:0,craftHeard:false,bake:'idle',bakeReadyAt:null,honeyPlaced:false,clothPlaced:false,breadPlaced:false,complete:false,market:freshMarket() });
export const soukOpen=(facts={}) => Boolean(facts.grovesPassed&&facts.springPassed);
export const soukReady=(opening,ids=SOUK_SHOP_WORDS) => ids.every((id) => opening.words?.[id]?.taughtAt);
export const normalizeSoukReply=normalizeModelReply;
export function writtenSoukReply(text,index) { const answer=SOUK_TALK[index]?.answer; return answer&&SOUK_TALK[index].writing&&normalizeSoukReply(text)===normalizeSoukReply(SOUK_LINES[answer]?.ar) ? answer : null; }
export function soukSpec(kind,index=0) {
  if(kind==='talk')return SOUK_TALK[index];
  if(kind==='key'&&index===0)return {answer:'miftah',choices:['miftah','sabun']};
  if(kind==='weave'&&index<3)return {answer:SOUK_WEAVE[index],choices:['color_red','color_blue']};
  if(kind==='bake'&&index===0)return {answer:'daqiq',choices:['daqiq','sabun']};
  return null;
}
export function validateSouk(value) {
  if(value===undefined)return freshSouk();
  const fail=() => {throw new Error('This Souk record is invalid. Your current game has not changed.');};
  const phases=['idle','shopping','paid','carrying','placed'];
  if(!value||!phases.includes(value.phase)||['introduced','heard','supported','key','craftHeard','honeyPlaced','clothPlaced','breadPlaced','complete'].some((k) => typeof value[k]!=='boolean')||!Number.isInteger(value.talkIndex)||value.talkIndex<0||value.talkIndex>6||!Number.isInteger(value.weave)||value.weave<0||value.weave>3||!Number.isInteger(value.repetitions)||value.repetitions<0||value.repetitions>20||!['idle','baking','ready','placed'].includes(value.bake)||![10,2].includes(value.coins))fail();
  if(value.phase==='idle'&&value.talkIndex!==0||value.phase==='shopping'&&value.talkIndex>=5||value.phase==='paid'&&value.talkIndex!==5||['carrying','placed'].includes(value.phase)&&value.talkIndex!==6||value.coins!==(['paid','carrying','placed'].includes(value.phase)?2:10)||value.honeyPlaced!==(value.phase==='placed')||value.weave>0&&!value.key||value.clothPlaced&&value.weave!==3||value.breadPlaced!==(value.bake==='placed')||value.complete!==(value.honeyPlaced&&value.clothPlaced&&value.breadPlaced)||value.bake!=='idle'&&(!Number.isFinite(value.bakeReadyAt)||value.bakeReadyAt<0)||value.bake==='idle'&&value.bakeReadyAt!==null||value.heard&&!['shopping','paid'].includes(value.phase))fail();
  const turn=SOUK_TALK[value.talkIndex];
  if(!Array.isArray(value.models)||value.models.length>2||value.models.length&&!['shopping','paid'].includes(value.phase)||new Set(value.models).size!==value.models.length||value.models.some((id) => !turn?.choices.includes(id))||!Array.isArray(value.attempts)||value.attempts.length>48)fail();
  const tokens=new Set(),attempts=value.attempts.map((a) => {
    const spec=soukSpec(a?.kind,a?.index);
    if(!spec||!Number.isInteger(a.index)||a.index<0||!spec.choices.includes(a.selected)||a.correct!==(a.selected===spec.answer)||typeof a.token!=='string'||!a.token||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0||typeof a.supported!=='boolean'||!['selected','written'].includes(a.mode)||a.mode==='written'&&(!spec.writing||!a.correct)||a.mode==='selected'&&!a.supported)fail();
    tokens.add(a.token);return {kind:a.kind,index:a.index,selected:a.selected,correct:a.correct,token:a.token,at:a.at,supported:a.supported,mode:a.mode,task:a.mode==='written'?'constrained-context-writing':'modelled-souk-context'};
  });
  return {...freshSouk(),...Object.fromEntries(Object.keys(freshSouk()).map((k) => [k,value[k]])),models:[...value.models],attempts,market:validateMarket(value.market)};
}
export function soukObjective(map,souk=freshSouk()) {
  if(map==='souksquare')return !souk.introduced?'Meet Hassan beside the fountain. He is organising the travellers’ meal.':souk.complete?souk.market?.stage==='ready'?'Tell Hassan that Yasir’s three price cards are ready.':souk.market?.stage==='reported'?'Hassan remembers the meal and price cards. His Souk word trial is available.':'The shared meal is ready. Visit Yasir’s spice-shop counter for the travellers’ price cards, or Hassan for the word trial.':'Visit Zahra on the produce lane, Maryam in the weaving room and Bilal in the bakery. Their work meets at the yard table.';
  if(map==='producelane')return souk.phase==='idle'?'Talk to Zahra beside the honey counter.':souk.phase==='carrying'?'Carry the bought jars to the caravanserai yard table.':souk.phase==='placed'?'The jars are on the meal table. Zahra remembers your purchase.':'Finish the price conversation with Zahra.';
  if(map==='makerslane'||map==='weaverworkshop')return !souk.key?'Abbas in the smith’s room has repaired the key to Maryam’s thread cupboard.':souk.weave<3?'Work with Maryam at the loom, following each heard colour.':'The cloth is woven. Place it on the caravanserai yard table.';
  if(map==='soukbakery')return souk.bake==='idle'?'Help Bilal choose the flour for the shared meal.':souk.bake==='baking'?'The bread is baking. Visit the other traders, then return after five game minutes.':souk.bake==='ready'?'The bread is ready for the caravanserai yard table.':'The bread is on the shared meal table.';
  if(map==='soukyard')return souk.complete?'Bread, honey and cloth are together. Return to Hassan.':'Bring the bought honey, woven cloth and baked bread together on the clear table.';
  if(map==='smithworkshop')return 'Abbas has a repaired key on his workbench. Hear which object opens the thread cupboard.';
  if(map==='spiceshop')return souk.market?.stage==='ready'?'The three checked cards stand beside their goods. Return to Hassan at the fountain.':'Yasir’s counter has honey, cloth and soap. After the shared meal, ask him for the current prices.';
  if(map==='travellersinn')return 'Look at the supported objects and the notes, then return to the fountain or yard.';
  return null;
}
