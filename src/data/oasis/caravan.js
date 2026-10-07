import { freshDeparture,validateDeparture,DEPARTURE_TRIPS } from './caravanDeparture.js';
export const CARAVAN_DIRECTIONS=['shamal','janub','sharq','gharb'];
export const CARAVAN_MARKERS=[
  {id:'camp',map:'dunewest',answer:'gharb',words:['khayma','gharb'],title:'The traveller’s tent',cue:'Check the direction of the traveller’s tent from this roadside table.'},
  {id:'fort',map:'duneeast',answer:'shamal',words:['hisn','shamal'],title:'The fort path',cue:'Check where the fort path leaves these dunes.'},
  {id:'return',map:'fortcellar',answer:'janub',words:['bab','janub'],title:'The cellar return',cue:'Check the direction of the cellar’s return stairs.'},
];
export const freshCaravan=()=>({phase:'idle',seen:[],heard:[],helped:[],checked:[],attempts:[],departure:freshDeparture()});
export const caravanReady=(opening,words)=>Boolean(opening?.facts?.scholarsPassed)&&words.every(id=>opening.words?.[id]?.taughtAt);
export function writtenDirection(text,words){const normalize=s=>String(s||'').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[.،؟!]/g,'').trim();return CARAVAN_DIRECTIONS.find(id=>normalize(words[id].ar)===normalize(text))||null;}
export function applyCaravanEvent(state,event,demo=false){
  const spec=CARAVAN_MARKERS.find(m=>m.id===event?.id),add=(key,id)=>{if(!state[key].includes(id))state[key].push(id);};
  if(event?.type==='start'&&state.phase==='idle')state.phase='checking';
  if(event?.type==='hear'&&spec&&state.phase==='checking'){add('seen',spec.id);add('heard',spec.id);}
  if(event?.type==='help'&&spec&&state.heard.includes(spec.id))add('helped',spec.id);
  if(event?.type==='answer'&&!demo&&spec&&state.phase==='checking'&&!state.checked.includes(spec.id)&&state.heard.includes(spec.id)&&CARAVAN_DIRECTIONS.includes(event.selected)&&['selected','written'].includes(event.mode)&&!(event.mode==='selected'&&!state.helped.includes(spec.id))&&typeof event.token==='string'&&event.token.length>0&&event.token.length<=160&&Number.isFinite(event.at)&&event.at>0&&!state.attempts.some(a=>a.token===event.token)){
    const correct=event.selected===spec.answer,supported=event.mode==='selected'||state.helped.includes(spec.id);
    state.attempts=[...state.attempts,{marker:spec.id,selected:event.selected,mode:event.mode,correct,supported,token:event.token,at:event.at,task:'world-cued-familiar-direction'}].slice(-24);
    if(correct)add('checked',spec.id);else add('helped',spec.id);
  }
  if(event?.type==='skip'&&demo){
    const ids=event.id==='route'?CARAVAN_MARKERS.map(m=>m.id):spec?[spec.id]:[];
    if(ids.length&&state.phase!=='reported'){if(state.phase==='idle')state.phase='checking';for(const id of ids){add('seen',id);add('checked',id);}}
  }
  if(state.phase==='checking'&&state.checked.length===3)state.phase='ready';
  if(event?.type==='report'&&state.phase==='ready')state.phase='reported';
}
export function validateCaravan(value){
  if(value===undefined)return freshCaravan();
  const fail=()=>{throw new Error('This Caravan Road record is invalid. Your current game has not changed.');};
  if(!value||!['idle','checking','ready','reported'].includes(value.phase))fail();
  const valid=CARAVAN_MARKERS.map(m=>m.id),lists={};
  for(const key of ['seen','heard','helped','checked']){const v=value[key];if(!Array.isArray(v)||v.length>3||new Set(v).size!==v.length||v.some(id=>!valid.includes(id)))fail();lists[key]=[...v];}
  if(lists.heard.some(id=>!lists.seen.includes(id))||lists.helped.some(id=>!lists.heard.includes(id))||lists.checked.some(id=>!lists.seen.includes(id))||['ready','reported'].includes(value.phase)&&lists.checked.length!==3||value.phase==='checking'&&lists.checked.length===3||value.phase==='idle'&&Object.values(lists).some(l=>l.length))fail();
  if(!Array.isArray(value.attempts)||value.attempts.length>24)fail();
  const tokens=new Set(),attempts=value.attempts.map(a=>{const spec=CARAVAN_MARKERS.find(m=>m.id===a?.marker);if(!spec||!CARAVAN_DIRECTIONS.includes(a.selected)||!['selected','written'].includes(a.mode)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||a.correct!==(a.selected===spec.answer)||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0||!lists.heard.includes(spec.id)||value.phase==='idle')fail();tokens.add(a.token);return {marker:a.marker,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'world-cued-familiar-direction'};});
  return {phase:value.phase,...lists,attempts,departure:validateDeparture(value.departure)};
}
export function caravanObjective(map,state=freshCaravan()){
  const d=state.departure,trip=d&&DEPARTURE_TRIPS[d.round];
  if(d&&d.phase!=='idle'){if(map===trip.map&&d.phase==='visiting')return `Visit ${trip.place}, hear the travel note and remember this agreed stop.`;if(map==='dunewest')return d.phase==='talking'?'Finish the departure exchange with Rashid beside the route board.':d.phase==='visiting'?`The plan is agreed. Visit ${trip.place}, then report back to Rashid.`:d.phase==='arrived'?'Tell Rashid that the agreed travel stop is remembered.':d.reports.length<3?'Rashid remembers this trip. Ask him for the next travel note.':'Rashid keeps all three travel reports. His independent word trial is still available.';}
  if(map==='libraryborder')return 'The standing stones mark the next world’s border. Study the four directions here; the connected Oasis scholar encounter is still being built.';
  if(map==='camelcamp')return 'Amina keeps water and straw above the sand beside the animals. The opening in the southern fence returns to Rashid’s camp.';
  if(map==='travellertent')return 'Safiya’s water and spare rope are on the tables. Return outside to the route-marker table east of this tent.';
  if(map==='caravantent')return 'The compass shows four directions. Learn them here or beside the standing stones.';
  if(map==='fortruins')return 'The central arch leads into the fort cellar. The southern path returns to the eastern dunes.';
  if(map==='fortcellar')return 'Check the return-stair marker at the western table, then go upstairs through the southern exit.';
  if(map==='duneeast')return 'Read the fort-path marker by the northern turn. Suhayb’s weather notes are beside the eastern table.';
  if(map!=='dunewest')return null;
  return state.phase==='idle'?'Talk to Captain Rashid beside the route board. The tents and camel pens are beside the road.':state.phase==='checking'?`${state.checked.length} of 3 route markers checked. Visit the camp table, eastern dunes and fort cellar.`:state.phase==='ready'?'The three route markers agree. Report to Rashid beside the route board.':'Rashid remembers the checked route. Return to the road words and his independent word trial.';
}
