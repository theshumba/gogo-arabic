import { normalizeModelReply } from '../opening/modelReply.js';

const source = 'authored original price-card models; docs/complete-game/souk-price-addition.md';
const line = (ar,en) => ({ar,en,source,review:'pending-native-review'});
export const MARKET_GOODS = ['asal','qumash','sabun'];
export const MARKET_PRICES = [4,5,8];
export const MARKET_ROUNDS = [[4,8,5],[5,4,8],[8,5,4]];
export const MARKET_WORDS = [...MARKET_GOODS,'thaman','dirham','num_4','num_5','num_8','shukran'];
const nouns = {asal:['الْعَسَلِ','honey'],qumash:['الْقُمَاشِ','cloth'],sabun:['الصَّابُونِ','soap']};
const amounts = {4:'أَرْبَعَةُ',5:'خَمْسَةُ',8:'ثَمَانِيَةُ'};
export const MARKET_LINES = {
  marketAskCloth:line('بِكَمِ الْقُمَاشُ؟','How much is the cloth?'),
  marketAskSoap:line('بِكَمِ الصَّابُونُ؟','How much is the soap?'),
  marketRepeat:line('أَعِدْ مِنْ فَضْلِكَ.','Please repeat.'),
  ...Object.fromEntries(MARKET_GOODS.flatMap((good) => MARKET_PRICES.map((price) => [`marketQuote_${good}_${price}`,line(`ثَمَنُ ${nouns[good][0]} ${amounts[price]} دَرَاهِمَ.`,`The ${nouns[good][1]} costs ${price} dirhams.`)]))),
  ...Object.fromEntries(MARKET_PRICES.map((price) => [`marketReply_${price}`,line(`${amounts[price]} دَرَاهِمَ.`,`${price} dirhams.`)])),
};
export const marketQuestion = (good) => ({asal:'soukAskPrice',qumash:'marketAskCloth',sabun:'marketAskSoap'})[good];
export const marketPrice = (market,good) => MARKET_ROUNDS[market.round]?.[MARKET_GOODS.indexOf(good)];
export const marketQuote = (market,good) => `marketQuote_${good}_${marketPrice(market,good)}`;
export const marketChoices = (market,good) => MARKET_PRICES.map((_,index) => MARKET_PRICES[(index+market.round*2+MARKET_GOODS.indexOf(good))%3]);
export const freshMarket = () => ({round:0,stage:'idle',heard:[],supported:[],confirmed:[],repetitions:{asal:0,qumash:0,sabun:0},attempts:[],reports:0});
export const marketReady = (opening) => MARKET_WORDS.every((id) => opening.words?.[id]?.taughtAt);
export function writtenMarketReply(text) {
  const normalized = normalizeModelReply(text);
  return MARKET_PRICES.find((price) => normalizeModelReply(MARKET_LINES[`marketReply_${price}`].ar) === normalized) ?? null;
}
export function validateMarket(value) {
  if(value===undefined)return freshMarket();
  const fail=() => {throw new Error('This Souk price-card record is invalid. Your current game has not changed.');};
  if(!value||!Number.isInteger(value.round)||value.round<0||value.round>2||!['idle','checking','ready','reported'].includes(value.stage)||!Number.isInteger(value.reports)||value.reports<0||value.reports>100)fail();
  for(const key of ['heard','supported','confirmed'])if(!Array.isArray(value[key])||value[key].length>3||new Set(value[key]).size!==value[key].length||value[key].some((good) => !MARKET_GOODS.includes(good)))fail();
  if(value.stage==='idle'&&(value.heard.length||value.supported.length||value.confirmed.length)||value.stage==='checking'&&value.confirmed.length===3||['ready','reported'].includes(value.stage)&&value.confirmed.length!==3||value.confirmed.some((good) => !value.heard.includes(good))||value.stage==='reported'&&!value.reports)fail();
  if(!value.repetitions||MARKET_GOODS.some((good) => !Number.isInteger(value.repetitions[good])||value.repetitions[good]<0||value.repetitions[good]>20)||!Array.isArray(value.attempts)||value.attempts.length>36)fail();
  const tokens=new Set(),attempts=value.attempts.map((a) => {
    if(!a||!MARKET_GOODS.includes(a.good)||!Number.isInteger(a.round)||a.round<0||a.round>2||!MARKET_PRICES.includes(a.selected)||a.correct!==(a.selected===MARKET_ROUNDS[a.round][MARKET_GOODS.indexOf(a.good)])||!['selected','written'].includes(a.mode)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
    tokens.add(a.token);
    return {good:a.good,round:a.round,selected:a.selected,correct:a.correct,mode:a.mode,supported:a.supported,token:a.token,at:a.at,task:'familiar-price-frame-in-a-new-goods-context'};
  });
  return {round:value.round,stage:value.stage,heard:[...value.heard],supported:[...value.supported],confirmed:[...value.confirmed],repetitions:Object.fromEntries(MARKET_GOODS.map((good) => [good,value.repetitions[good]])),attempts,reports:value.reports};
}
