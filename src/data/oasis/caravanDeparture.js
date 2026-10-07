import { normalizeModelReply } from '../opening/modelReply.js';

const line=(ar,en)=>({ar,en,source:'original authored fusha travel exchange; docs/complete-game/caravan-departure.md',review:'pending-native-review'});
export const DEPARTURE_LINES={
  dpNew:line('هُنَاكَ رِحْلَةٌ جَدِيدَةٌ.','There is a new journey.'),
  dpOffer:line('أُرِيدُ أَنْ أُسَاعِدَ.','I want to help.'),
  dpWhere:line('إِلَى أَيْنَ أَذْهَبُ؟','Where should I go?'),
  dpRepeat:line('أَعِدْ، مِنْ فَضْلِكَ.','Please repeat.'),
  dpDirection:line('مَا جِهَةُ الرِّحْلَةِ؟','What is the direction of the journey?'),
  dpNeed:line('مَاذَا نَحْتَاجُ؟','What do we need?'),
  dpReady:line('الْخُطَّةُ وَاضِحَةٌ.','The plan is clear.'),
  dpHot:line('الْجَوُّ حَارٌّ.','The weather is hot.'),
  dpWind:line('الرِّيحُ قَوِيَّةٌ.','The wind is strong.'),
  dpRain:line('هُنَاكَ مَطَرٌ.','There is rain.'),
  dpRouteNorth:line('الطَّرِيقُ إِلَى الشَّمَالِ.','The road leads north.'),
  dpRouteEast:line('الطَّرِيقُ إِلَى الشَّرْقِ.','The road leads east.'),
  dpRouteWest:line('الطَّرِيقُ إِلَى الْغَرْبِ.','The road leads west.'),
  dpGoNorth:line('سَأَذْهَبُ إِلَى الشَّمَالِ.','I will go north.'),
  dpGoEast:line('سَأَذْهَبُ إِلَى الشَّرْقِ.','I will go east.'),
  dpGoWest:line('سَأَذْهَبُ إِلَى الْغَرْبِ.','I will go west.'),
  dpWater:line('أَحْتَاجُ إِلَى الْمَاءِ.','I need water.'),
  dpRope:line('أَحْتَاجُ إِلَى حَبْلٍ.','I need a rope.'),
  dpTent:line('أَحْتَاجُ إِلَى خَيْمَةٍ.','I need a tent.'),
};
export const DEPARTURE_TRIPS=[
  {id:'hot-north',title:'Water for the northern route',map:'libraryborder',place:'the northern standing stones',object:'next-world-post',weather:'dpHot',route:'dpRouteNorth',direction:'dpGoNorth',need:'dpWater',art:'water',purpose:'The northern travel note reports heat. Plan a water stop beside the standing stones.',arrival:'You have reached the northern standing stones. Remember this stop before returning to Rashid.'},
  {id:'wind-east',title:'Rope for the eastern route',map:'duneeast',place:'Suhayb in the eastern dunes',object:'suhayb',weather:'dpWind',route:'dpRouteEast',direction:'dpGoEast',need:'dpRope',art:'rope',purpose:'Suhayb’s travel note reports strong wind. Plan to bring rope for the caravan’s loose loads.',arrival:'Suhayb confirms the eastern stop. The rope belongs on the next trip’s packing list.'},
  {id:'rain-west',title:'Shelter at the western tent',map:'travellertent',place:'Safiya in the traveller’s tent',object:'safiya',weather:'dpRain',route:'dpRouteWest',direction:'dpGoWest',need:'dpTent',art:'tent',purpose:'Safiya’s travel note reports rain. Plan a sheltered stop at the western tent.',arrival:'Safiya’s tent is the western shelter. Return to Rashid with the stop remembered.'},
];
export const DEPARTURE_WORDS=['tariq','rihla','jiha','shamal','sharq','gharb','harr','rih','matar','maa','habl','khayma','shukran'];
export const DEPARTURE_FRAMES=['offer','where','repeat','direction','need','thanks'];
export function departureTurn(round,turn){
  const trip=DEPARTURE_TRIPS[round];if(!trip)return null;
  const turns=[
    {frame:'offer',prompt:'dpNew',answer:'dpOffer',choices:['dpOffer','shukran'],cue:'Offer to help Rashid plan this trip.'},
    {frame:'where',prompt:trip.weather,answer:'dpWhere',choices:['dpWhere','dpOffer'],cue:'Ask a follow-up question about where to go.'},
    {frame:'repeat',prompt:trip.route,answer:'dpRepeat',choices:['dpRepeat','dpWhere'],repeat:trip.route,cue:'Ask Rashid to repeat the route. His actual direction will play again.'},
    {frame:'direction',prompt:'dpDirection',answer:trip.direction,choices:['dpGoNorth','dpGoEast','dpGoWest'],cue:'Confirm the direction from this travel note.'},
    {frame:'need',prompt:'dpNeed',answer:trip.need,choices:['dpWater','dpRope','dpTent'],cue:'Say what this trip needs: water for heat, rope for wind, or a tent for shelter.'},
    {frame:'thanks',prompt:'dpReady',answer:'shukran',choices:['shukran','dpRepeat'],cue:'Thank Rashid, then visit the agreed stop.'},
  ];
  const spec=turns[turn];if(!spec)return null;
  const offset=(round*(spec.choices.length-1)+turn)%spec.choices.length;
  return {...spec,choices:[...spec.choices.slice(offset),...spec.choices.slice(0,offset)]};
}
export const freshDeparture=()=>({phase:'idle',round:0,turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],visitHeard:false,reports:[],attempts:[]});
export const departureReady=(opening,caravan)=>Boolean(opening?.facts?.scholarsPassed)&&caravan?.phase==='reported'&&DEPARTURE_WORDS.every(id=>opening.words?.[id]?.taughtAt);
export function writtenDeparture(round,turn,text,words){const spec=departureTurn(round,turn);return spec?.choices.find(id=>normalizeModelReply((DEPARTURE_LINES[id]||words[id])?.ar)===normalizeModelReply(text))||null;}
const clearTurn=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const advance=s=>{s.turn++;clearTurn(s);if(s.turn===6)s.phase='visiting';};
export function applyDepartureEvent(s,e,demo=false){
  if(!e)return;const spec=departureTurn(s.round,s.turn);
  if(e.type==='preset'&&demo&&Number.isInteger(e.round)&&e.round>=0&&e.round<=2){s.round=e.round;s.phase=s.reports.includes(e.round)?'reported':'talking';s.turn=s.phase==='reported'?6:0;s.visitHeard=false;clearTurn(s);}
  if(e.type==='start'&&s.phase==='idle')s.phase='talking';
  if(e.type==='next'&&s.phase==='reported'&&s.reports.length<3){s.round=[0,1,2].find(n=>!s.reports.includes(n));s.turn=0;s.phase='talking';s.visitHeard=false;clearTurn(s);}
  if(s.phase==='talking'&&spec){
    if(e.type==='hear'&&e.turn===s.turn)s.heard=true;
    if(e.type==='help'&&s.heard)s.supported=true;
    if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;if(!s.models.includes(e.id))s.models.push(e.id);}
    if(e.type==='replay'&&spec.repeat&&s.heard){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
    if(e.type==='answer'&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['written','selected'].includes(e.mode)){
      if(e.mode==='selected'&&s.models.length!==spec.choices.length||e.mode==='written'&&!demo&&!s.practised.includes(spec.frame)||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
      if(!demo&&(typeof e.token!=='string'||!e.token||e.token.length>160||!Number.isFinite(e.at)||e.at<=0||s.attempts.some(a=>a.token===e.token)))return;
      const correct=e.selected===spec.answer;
      if(!demo)s.attempts=[...s.attempts,{round:s.round,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'world-cued-departure-frame'}].slice(-60);
      if(correct){if(!demo&&!s.practised.includes(spec.frame))s.practised.push(spec.frame);advance(s);}else s.supported=true;
    }
  }
  if(e.type==='visit-hear'&&s.phase==='visiting')s.visitHeard=true;
  if(e.type==='visit'&&s.phase==='visiting'&&s.visitHeard)s.phase='arrived';
  if(e.type==='report'&&s.phase==='arrived'){if(!s.reports.includes(s.round))s.reports.push(s.round);s.reports.sort();s.phase='reported';}
  if(e.type==='skip'&&demo&&['talk','visit'].includes(e.id)&&s.phase!=='reported'){
    s.turn=6;clearTurn(s);s.phase=e.id==='visit'?'arrived':s.phase==='arrived'?'arrived':'visiting';
  }
}
export function validateDeparture(value){
  if(value===undefined)return freshDeparture();
  const fail=()=>{throw new Error('This caravan departure record is invalid. Your current game has not changed.');};
  if(!value||!['idle','talking','visiting','arrived','reported'].includes(value.phase)||!Number.isInteger(value.round)||value.round<0||value.round>2||!Number.isInteger(value.turn)||value.turn<0||value.turn>6||['heard','supported','replayed','visitHeard'].some(k=>typeof value[k]!=='boolean')||!Number.isInteger(value.repetitions)||value.repetitions<0||value.repetitions>30)fail();
  const spec=departureTurn(value.round,value.turn);
  for(const k of ['models','practised','reports'])if(!Array.isArray(value[k])||new Set(value[k]).size!==value[k].length)fail();
  if(value.supported&&!value.heard||value.models.some(id=>!spec?.choices.includes(id))||value.models.length&&(!value.supported||!value.heard)||value.practised.some(id=>!DEPARTURE_FRAMES.includes(id))||value.reports.length>3||value.reports.some((n,i)=>!Number.isInteger(n)||n<0||n>2||i>0&&n<value.reports[i-1])||value.phase==='reported'&&!value.reports.includes(value.round)||value.phase!=='reported'&&value.reports.includes(value.round))fail();
  if(value.phase==='idle'&&(value.round||value.turn||value.heard||value.models.length||value.supported||value.replayed||value.repetitions||value.visitHeard||value.practised.length||value.reports.length)||value.phase==='talking'&&(value.turn===6||value.visitHeard)||['visiting','arrived','reported'].includes(value.phase)&&(value.turn!==6||value.heard||value.models.length||value.supported||value.replayed)||value.replayed&&(!spec?.repeat||!value.heard||!value.repetitions))fail();
  if(!Array.isArray(value.attempts)||value.attempts.length>60||value.phase==='idle'&&value.attempts.length)fail();
  const tokens=new Set(),attempts=value.attempts.map(a=>{const step=departureTurn(a?.round,a?.turn);if(!step||!Number.isInteger(a.round)||!Number.isInteger(a.turn)||!step.choices.includes(a.selected)||a.correct!==(a.selected===step.answer)||!['selected','written'].includes(a.mode)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0||a.round!==value.round&&!value.reports.includes(a.round)||a.round===value.round&&a.turn>value.turn)fail();tokens.add(a.token);return {round:a.round,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'world-cued-departure-frame'};});
  return {phase:value.phase,round:value.round,turn:value.turn,heard:value.heard,models:[...value.models],supported:value.supported,replayed:value.replayed,repetitions:value.repetitions,practised:[...value.practised],visitHeard:value.visitHeard,reports:[...value.reports],attempts};
}
