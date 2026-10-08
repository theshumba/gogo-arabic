import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
import {BEDOUIN_WELCOME_STATIONS as stations} from './bedouinWelcomePlaces.js';
import {freshBedouinWelcomeWorkers,validateBedouinWelcomeWorkers,bedouinWelcomeWorkerAt,bedouinWelcomeWorkerEvent} from './bedouinWelcomeWork.js';

// Original fictional hospitality, not ethnography or practical shelter instruction.
const line=(ar,en)=>({ar,en,source:'original fictional Camp welcome',review:'pending-native-review'});
export const BEDOUIN_WELCOME_LINES={
 cwWhoVisitor:line('مَنْ هِيَ الزَّائِرَةُ؟','Who is the visitor?'),
 cwLongGreen:line('وِشَاحُهَا أَخْضَرُ وَطَوِيلٌ.','Her scarf is green and long.'),
 cwShortGreen:line('وِشَاحُهَا أَخْضَرُ وَقَصِيرٌ.','Her scarf is green and short.'),
 cwBlueScarf:line('وِشَاحُهَا أَزْرَقُ.','Her scarf is blue.'),
 cwWhichVisitor:line('أَيُّ زَائِرَةٍ تَقْصِدُ؟','Which visitor do you mean?'),
 cwWhereTent:line('أَيْنَ الْخَيْمَةُ؟','Where is the tent?'),
 cwGuestTent:line('هِيَ فِي خَيْمَةِ الضُّيُوفِ.','She is in the guest tent.'),
 cwToGuestTent:line('أَذْهَبُ إِلَى خَيْمَةِ الضُّيُوفِ.','I go to the guest tent.'),
 cwToSupplyTent:line('أَذْهَبُ إِلَى خَيْمَةِ اللَّوَازِمِ.','I go to the supply tent.'),
 cwCome:line('تَعَالَيْ إِلَى اللِّقَاءِ، مِنْ فَضْلِكِ.','Please come to the gathering.'),
 cwStayTent:line('اِبْقَيْ فِي الْخَيْمَةِ.','Stay in the tent.'),
 cwVisitor:line('أَنَا زَائِرَةٌ.','I am a visitor.'),
 cwTraveller:line('أَنَا مُسَافِرَةٌ.','I am a traveller.'),
 cwTired:line('أَنَا مُتْعَبَةٌ.','I am tired.'),
 cwReady:line('أَنَا مُسْتَعِدَّةٌ لِلِّقَاءِ.','I am ready for the gathering.'),
 cwRestFirst:line('تَسْتَرِيحِينَ أَوَّلًا.','You rest first.'),
 cwWorkFirst:line('تَعْمَلِينَ أَوَّلًا.','You work first.'),
 cwMeetShade:line('نَلْتَقِي فِي الظِّلِّ.','We meet in the shade.'),
 cwMeetSun:line('نَلْتَقِي فِي الشَّمْسِ.','We meet in the sun.'),
 cwRepeatFemale:line('أَعِيدِي، مِنْ فَضْلِكِ.','Please repeat.'),
 cwBusy:line('أَنَا مَشْغُولَةٌ.','I am busy.'),
 cwWhoHelps:line('مَنْ يُسَاعِدُ؟','Who helps?'),
 cwWhatName:line('مَا اسْمُكِ؟','What is your name?'),
 cwBlueWorker:line('الْعَامِلُ يَلْبَسُ الْأَزْرَقَ.','The worker wears blue.'),
 cwHostBlue:line('الْمُضِيفُ أَيْضًا يَلْبَسُ الْأَزْرَقَ.','The host also wears blue.'),
 cwWhichMan:line('أَيُّ رَجُلٍ تَقْصِدِينَ؟','Which man do you mean?'),
 cwByPoles:line('هُوَ عِنْدَ الْعِصِيِّ.','He is beside the poles.'),
 cwAtHostTent:line('هُوَ فِي خَيْمَةِ الْمُضِيفِ.','He is in the host tent.'),
 cwWhatNeed:line('مَاذَا تَحْتَاجِينَ؟','What do you need?'),
 cwNeedShade:line('أَحْتَاجُ إِلَى ظِلٍّ.','I need shade.'),
 cwNeedWater:line('أَحْتَاجُ إِلَى مَاءٍ.','I need water.'),
 cwCanHelp:line('أَنَا مُسْتَعِدٌّ. أُسَاعِدُكِ.','I am ready. I help you.'),
 cwAtMeeting:line('نَلْتَقِي فِي مَكَانِ اللِّقَاءِ.','We meet at the gathering place.'),
 cwAtSupply:line('نَلْتَقِي فِي خَيْمَةِ اللَّوَازِمِ.','We meet in the supply tent.'),
 cwToShade:line('أَذْهَبُ إِلَى الظِّلِّ.','I go to the shade.'),
 cwScarfLong:line('هَذَا وِشَاحٌ طَوِيلٌ.','This is a long scarf.'),
 cwScarfShort:line('هَذَا وِشَاحٌ قَصِيرٌ.','This is a short scarf.'),
 cwKindHost:line('هَذَا مُضِيفٌ لَطِيفٌ.','This is a kind host.'),
 cwBusyHost:line('هَذَا مُضِيفٌ مَشْغُولٌ.','This is a busy host.'),
 cwShadeReady:line('مَكَانُ اللِّقَاءِ جَاهِزٌ.','The gathering place is ready.'),
 cwShadeNotReady:line('مَكَانُ اللِّقَاءِ لَيْسَ جَاهِزًا.','The gathering place is not ready.'),
 cwPersonalReady:line('أَنَا مُسْتَعِدَّةٌ.','I am ready.'),
};
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export function bedouinWelcomeConversation(s){
 const description=s.variant==='munira'?'cwShortGreen':'cwLongGreen';
 const opposite=s.variant==='munira'?'cwLongGreen':'cwShortGreen';
 return {
  'host-talk':{id:'host',map:'hosttent',person:'sahmhost',after:'find-guest',stage:'hostDescribed',turns:[
   turn('cwWhoVisitor',description,opposite),
   turn(description,'cwWhichVisitor','cwWhereTent'),
   turn(description,'dpRepeat','shukran',{repeat:description}),
   turn('cwGuestTent','cwToGuestTent','cwToSupplyTent'),
   turn('cwWhoVisitor',description,opposite,{familiarWrite:true}),
  ]},
  'guest-talk':{id:'guest',map:'guesttent',person:stations[s.variant]?.person,after:'find-helper',stage:'guestInvited',turns:[
   turn('cwVisitor','cwCome','cwStayTent'),
   turn('cwTired','cwRestFirst','cwWorkFirst'),
   turn('cwReady','cwRepeatFemale','shukran',{repeat:'cwReady'}),
   turn('cwReady','cwMeetShade','cwMeetSun'),
   turn('cwVisitor','cwCome','cwStayTent',{familiarWrite:true}),
  ]},
  'custodian-talk':{id:'custodian',map:'supplytent',person:'nahlacustodian',after:'find-maker',stage:'availabilityConfirmed',turns:[
   turn('cwBusy','cwWhoHelps','cwWhatName'),
   turn('cwHostBlue','cwWhichMan','cwWhereTent'),
   turn('cwByPoles','cwRepeatFemale','shukran',{repeat:'cwByPoles'}),
   turn('cwBlueWorker','cwByPoles','cwAtHostTent'),
  ]},
  'maker-talk':{id:'maker',map:'tentlane',person:'qudamamaker',after:'maker-walking',stage:'makerAgreed',turns:[
   turn('cwWhatNeed','cwNeedShade','cwNeedWater'),
   turn('cwCanHelp','cwAtMeeting','cwAtSupply'),
   turn('cwCanHelp','dpRepeat','shukran',{repeat:'cwCanHelp'}),
   turn('cwToShade','shukran','cwNeedWater'),
   turn('cwWhatNeed','cwNeedShade','cwNeedWater',{familiarWrite:true}),
  ]},
 }[s.phase]||null;
}
export const bedouinWelcomeTurn=s=>bedouinWelcomeConversation(s)?.turns[s.turn]||null;
export const bedouinWelcomeLine=(id,words)=>BEDOUIN_WELCOME_LINES[id]||DEPARTURE_LINES[id]||words?.[id];
export const writtenBedouinWelcomeReply=(s,text,words)=>bedouinWelcomeTurn(s)?.choices.find(id=>normalizeModelReply(bedouinWelcomeLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const BEDOUIN_WELCOME_READING=[
 {id:'scarves',map:'tentlane',models:['cwScarfLong','cwScarfShort'],answer:'cwScarfLong',words:['wishah','tawil','qasir'],hint:'Which model describes the longer green scarf on the frame?'},
 {id:'availability',map:'tentlane',models:['cwKindHost','cwBusyHost'],answer:'cwBusyHost',words:['mudif','latif','mashghul'],hint:'Which model says the host is busy, rather than kind?'},
 {id:'agreement',map:'meetingshelter',models:['cwShadeReady','cwShadeNotReady'],answer:'cwShadeReady',words:['liqa','jahiz'],hint:'After the maker finishes, which model says the gathering place is ready?'},
 {id:'introduction',map:'guesttent',models:['cwVisitor','cwTraveller'],answer:'cwVisitor',words:['zaair','musafir'],hint:'Which model introduces you as a visitor?'},
];
const STAGES=['hostDescribed','guestInvited','availabilityConfirmed','makerAgreed','shadeSecured','guestSeated','reported'];
const COUNTS={idle:0,'host-talk':0,'find-guest':1,'guest-talk':1,'find-helper':2,'custodian-talk':2,'find-maker':3,'maker-talk':3,'maker-walking':4,'shade-work':4,'guest-walking':5,seated:6,reported:7};
const RETURNS=['host','guest','custodian','maker','scribe'];
const PERSONAL=['visitor','traveller','tired','ready'];
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clearTurn=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const phase=(s,next)=>{s.phase=next;s.turn=0;clearTurn(s);};
const isHome=(workers,id)=>['map','x','y','dir'].every(k=>workers[id][k]===stations[id].home[k]);
export const freshBedouinWelcome=()=>({phase:'idle',variant:null,workers:freshBedouinWelcomeWorkers(),...Object.fromEntries(STAGES.map(k=>[k,false])),invited:[],shadeProgress:0,workMinute:null,turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],attempts:[],readingModels:{},readings:[],returns:[],personal:null,rested:false,discovery:false});
export function bedouinWelcomeObjective(map,s,facts={}){
 if(!['welcomecircle','tentlane','hosttent','guesttent','supplytent','meetingshelter'].includes(map))return null;
 const next={idle:'Meet Sahm inside the host tent for a description of the visiting reader.','host-talk':'Ask Sahm which visitor he means, then hear the description again.','find-guest':'Find the described reader inside the green guest tent. The scarf’s length distinguishes the two guests.','guest-talk':'Invite the described reader and agree where to meet after she rests.','find-helper':'Ask Nahla in the blue supply tent who can help with the shade.','custodian-talk':'Ask which person can help. A blue robe alone does not identify the maker.','find-maker':'Find Qudama beside the supported poles in Tent Lane.','maker-talk':'Explain the need for shade and agree on the gathering place.','maker-walking':'Follow the maker to the meeting shelter, keeping the passing aisle clear.','shade-work':'The maker is securing the shade. You can watch, read or explore while work continues.','guest-walking':'The shade is ready. Leave the guest’s path and reserved mat clear as she walks to the gathering.',seated:'Tell Firyal at the shelter’s record table that the invited guest has arrived.'};
 if(next[s.phase])return next[s.phase];
 return facts.campWelcomePassed?'The welcome is remembered. Follow Tent Lane east to the herd gate, or revisit the host and quiet reading places.':s.readings.length<4?'Compare the four familiar examples at the scarf frame, quiet reading place, shelter notes and guest tent.':'Practise the welcome words, then meet Sahm for the district trial.';
}
export function applyBedouinWelcomeEvent(s,e,demo=false){
 if(!e)return;
 if(['worker-step','worker-warp'].includes(e.type)){
  const active=e.role==='maker'?s.phase==='maker-walking'||s.reported:s.shadeSecured&&!s.guestSeated&&s.invited.includes(e.role);
  if(active){const positions=bedouinWelcomeWorkerEvent(s,e);if(positions)s.workers=positions;}
  return;
 }
 if(e.type==='start'&&s.phase==='idle'&&e.map==='hosttent'&&e.person==='sahmhost'&&['rania','munira'].includes(e.variant)){s.variant=e.variant;phase(s,'host-talk');}
 for(const [current,next,map,person]of [['find-guest','guest-talk','guesttent',stations[s.variant]?.person],['find-helper','custodian-talk','supplytent','nahlacustodian'],['find-maker','maker-talk','tentlane','qudamamaker']]){
  if(e.type==='meet'&&s.phase===current&&e.map===map&&e.person===person)phase(s,next);
 }
 const c=bedouinWelcomeConversation(s),t=bedouinWelcomeTurn(s);
 if(c&&t&&e.map===c.map&&e.person===c.person&&e.id===c.id&&e.turn===s.turn){
  if(e.type==='hear'&&e.id===c.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&t.choices.includes(e.line)){s.supported=true;add(s.models,e.line);if(!demo)add(s.practised,e.line);}
  if(e.type==='replay'&&s.heard&&t.repeat&&e.line===t.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===c.id&&e.turn===s.turn&&s.heard&&t.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&(!t.familiarWrite||!demo&&!t.choices.every(id=>s.practised.includes(id)))||t.repeat&&e.selected===t.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===t.answer;
   if(!demo)s.attempts=[...s.attempts,{id:c.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-camp-description-and-invitation'}].slice(-60);
   if(correct){s.turn++;clearTurn(s);if(s.turn===c.turns.length){s[c.stage]=true;if(c.id==='guest')add(s.invited,s.variant);phase(s,c.after);}}else s.supported=true;
  }
 }
 if(e.type==='maker-arrived'&&s.phase==='maker-walking'&&bedouinWelcomeWorkerAt(s,'maker')&&Number.isSafeInteger(e.minute)&&e.minute>=0){s.workMinute=e.minute;phase(s,'shade-work');}
 if(e.type==='work-clock'&&s.phase==='shade-work'&&bedouinWelcomeWorkerAt(s,'maker')&&Number.isSafeInteger(e.minute)&&e.minute>=0&&e.minute<s.workMinute)s.workMinute=e.minute;
 if(e.type==='secure-shade'&&s.phase==='shade-work'&&e.role==='maker'&&e.map==='meetingshelter'&&bedouinWelcomeWorkerAt(s,'maker')&&e.step===s.shadeProgress+1&&e.step<=2&&Number.isSafeInteger(e.minute)&&e.minute>s.workMinute){
  s.workMinute=e.minute;s.shadeProgress=e.step;
  if(e.step===2){s.shadeSecured=true;phase(s,'guest-walking');}
 }
 if(e.type==='seat'&&s.phase==='guest-walking'&&e.guest===s.variant&&e.map==='meetingshelter'&&bedouinWelcomeWorkerAt(s,s.variant,'seat')){s.guestSeated=true;phase(s,'seated');}
 if(e.type==='report'&&s.phase==='seated'&&e.map==='meetingshelter'&&e.person==='firyalscribe'){s.reported=true;phase(s,'reported');}
 const r=BEDOUIN_WELCOME_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&r&&e.map===r.map&&r.models.includes(e.line)){s.readingModels[r.id]??=[];add(s.readingModels[r.id],e.line);}
 if(e.type==='reading'&&s.reported&&r&&e.map===r.map&&s.readingModels[r.id]?.length===2&&e.selected===r.answer)add(s.readings,r.id);
 if(e.type==='return'&&s.reported&&RETURNS.includes(e.id))add(s.returns,e.id);
 if(e.type==='personal'&&PERSONAL.includes(e.id))s.personal=e.id;
 if(e.type==='rest'&&e.map==='welcomecircle')s.rested=true;
 if(e.type==='discover'&&s.reported&&e.map==='meetingshelter')s.discovery=true;
 if(e.type==='skip'&&demo){
  const target={host:'find-guest',guest:'find-helper',custodian:'find-maker',maker:'maker-walking',work:'seated',report:'reported',reading:'reported'}[e.id];
  if(!target)return;
  if(s.variant===null)s.variant=['rania','munira'].includes(e.variant)?e.variant:'rania';
  if(Object.keys(COUNTS).indexOf(s.phase)<Object.keys(COUNTS).indexOf(target)){
   STAGES.forEach((k,i)=>{if(i<COUNTS[target])s[k]=true;});
   if(s.guestInvited)s.invited=[s.variant];
   if(s.shadeSecured){s.shadeProgress=2;s.workMinute=Number.isSafeInteger(e.minute)&&e.minute>=0?e.minute:0;s.workers.maker={...stations.maker.site};}
   if(s.guestSeated)s.workers[s.variant]={...stations[s.variant].seat};
   phase(s,target);
  }
  if(e.id==='reading'){s.readings=BEDOUIN_WELCOME_READING.map(r=>r.id);s.readingModels=Object.fromEntries(BEDOUIN_WELCOME_READING.map(r=>[r.id,[...r.models]]));}
 }
}
export function validateBedouinWelcome(v){
 if(v===undefined)return freshBedouinWelcome();
 const fail=()=>{throw new Error('This Camp welcome record is invalid. Your current game has not changed.');};
 if(!v||!Object.hasOwn(COUNTS,v.phase)||STAGES.some(k=>typeof v[k]!=='boolean')||['heard','supported','replayed','rested','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.turn)||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||![null,...PERSONAL].includes(v.personal))fail();
 if(v.phase==='idle'?v.variant!==null:!['rania','munira'].includes(v.variant))fail();
 if(STAGES.some((k,i)=>v[k]!== (i<COUNTS[v.phase])))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const invited=list(v.invited,['rania','munira']);
 if(v.guestInvited?invited.length!==1||invited[0]!==v.variant:invited.length)fail();
 if(!Number.isInteger(v.shadeProgress)||v.shadeProgress<0||v.shadeProgress>2||v.shadeSecured!== (v.shadeProgress===2)||!['shade-work','guest-walking','seated','reported'].includes(v.phase)&&v.shadeProgress)fail();
 if(['shade-work','guest-walking','seated','reported'].includes(v.phase)?!Number.isSafeInteger(v.workMinute)||v.workMinute<0:v.workMinute!==null)fail();
 const workers=validateBedouinWelcomeWorkers(v.workers),s={...v,workers};
 if(!v.makerAgreed&&!isHome(workers,'maker')||['shade-work','guest-walking','seated'].includes(v.phase)&&!bedouinWelcomeWorkerAt(s,'maker'))fail();
 for(const id of ['rania','munira'])if(!v.shadeSecured||!invited.includes(id)){if(!isHome(workers,id))fail();}
 if(v.guestSeated&&!bedouinWelcomeWorkerAt(s,v.variant,'seat'))fail();
 const c=bedouinWelcomeConversation(v),t=bedouinWelcomeTurn(v);
 if(c?!t:v.turn!==0||v.heard||v.models?.length||v.supported||v.replayed)fail();
 const models=list(v.models,t?.choices||[]);
 const allChoices=[...new Set(['rania','munira'].flatMap(variant=>Object.keys(COUNTS).flatMap(phase=>bedouinWelcomeConversation({variant,phase})?.turns.flatMap(t=>t.choices)||[])))];
 const practised=list(v.practised,allChoices);
 if(models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!t?.repeat||!v.heard||!v.repetitions)||v.phase==='idle'&&(practised.length||v.repetitions))fail();
 const readings=list(v.readings,BEDOUIN_WELCOME_READING.map(r=>r.id)),returns=list(v.returns,RETURNS);
 if((readings.length||returns.length||v.discovery)&&!v.reported)fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!BEDOUIN_WELCOME_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,BEDOUIN_WELCOME_READING.find(r=>r.id===id).models)]));
 if(Object.keys(readingModels).length&&!v.reported||readings.some(id=>readingModels[id]?.length!==2))fail();
 if(!Array.isArray(v.attempts)||v.attempts.length>60||v.phase==='idle'&&v.attempts.length)fail();
 const tokens=new Set(),order=Object.keys(COUNTS),attempts=v.attempts.map(a=>{
  const phase=['host','guest','custodian','maker'].includes(a?.id)?a.id+'-talk':null;
  const spec=bedouinWelcomeConversation({variant:v.variant,phase}),step=spec?.turns[a.turn];
  if(!step||!Number.isInteger(a.turn)||order.indexOf(v.phase)<order.indexOf(phase)||v.phase===phase&&a.turn>=v.turn&&a.correct||v.phase===phase&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.mode==='written'&&!step.familiarWrite||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
  tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-camp-description-and-invitation'};
 });
 return {phase:v.phase,variant:v.variant,workers,...Object.fromEntries(STAGES.map(k=>[k,v[k]])),invited,shadeProgress:v.shadeProgress,workMinute:v.workMinute,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,attempts,readingModels,readings,returns,personal:v.personal,rested:v.rested,discovery:v.discovery};
}
