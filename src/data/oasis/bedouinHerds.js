import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
import {BEDOUIN_HERDS_STATIONS as stations,BEDOUIN_HERDS_GROUPS as groups} from './bedouinHerdsPlaces.js';
import {freshBedouinHerdsWorker,validateBedouinHerdsWorker,bedouinHerdsWorkerEvent,bedouinHerdsEscortNext,bedouinHerdsAnimals,bedouinHerdsLeadStart,bedouinHerdsLeaderAt,bedouinHerdsWaterStation,herdSamePlace,HERDS_ESCORT_END} from './bedouinHerdsWork.js';

// Original fictional camp exchanges. Qualified fusha and recording review remain pending.
const line=(ar,en)=>({ar,en,source:'original fictional Camp herd descriptions',review:'pending-native-review'});
export const BEDOUIN_HERDS_LINES={
 chWhichHerd:line('أَيُّ قَطِيعٍ تَقْصِدُ؟','Which herd do you mean?'),
 chNearTree:line('الْقَطِيعُ قَرِيبٌ مِنَ الشَّجَرَةِ.','The herd is near the tree.'),
 chBehindRock:line('الْقَطِيعُ خَلْفَ الصَّخْرَةِ.','The herd is behind the rock.'),
 chGreenMark:line('عَلَامَتُهُ خَضْرَاءُ.','Its mark is green.'),
 chWhichMark:line('مَا شَكْلُ الْعَلَامَةِ؟','What is the shape of the mark?'),
 chTriangleMark:line('عَلَامَتُهُ مُثَلَّثٌ.','Its mark is a triangle.'),
 chSquareMark:line('عَلَامَتُهُ مُرَبَّعٌ.','Its mark is a square.'),
 chTriangleLine:line('فِي الْعَلَامَةِ مُثَلَّثٌ وَخَطٌّ.','There is a triangle and a line in the mark.'),
 chSquareLine:line('فِي الْعَلَامَةِ مُرَبَّعٌ وَخَطٌّ.','There is a square and a line in the mark.'),
 chWhereHerd:line('أَيْنَ الْقَطِيعُ؟','Where is the herd?'),
 chSameColour:line('اللَّوْنُ مُتَشَابِهٌ.','The colour is similar.'),
 chDifferentColour:line('اللَّوْنُ مُخْتَلِفٌ.','The colour is different.'),
 chDifferentMarks:line('الْعَلَامَتَانِ مُخْتَلِفَتَانِ.','The two marks are different.'),
 chSimilarMarks:line('الْعَلَامَتَانِ مُتَشَابِهَتَانِ.','The two marks are similar.'),
 chWhatNeed:line('مَاذَا تَحْتَاجِينَ؟','What do you need?'),
 chNeedWater:line('أَحْتَاجُ إِلَى مَاءٍ.','I need water.'),
 chNeedShade:line('أَحْتَاجُ إِلَى ظِلٍّ.','I need shade.'),
 chWaterReady:line('الْمَاءُ جَاهِزٌ.','The water is ready.'),
 chWaterNotReady:line('الْمَاءُ لَيْسَ جَاهِزًا.','The water is not ready.'),
 chWhoFollows:line('مَنْ تَتْبَعِينَ؟','Who do you follow?'),
 chFollowHerder:line('أَتْبَعُ الرَّاعِيَةَ.','I follow the herder.'),
 chFollowCamel:line('أَتْبَعُ الْجَمَلَ.','I follow the camel.'),
 chHelpFemale:line('سَاعِدِينِي، مِنْ فَضْلِكِ.','Please help me.'),
 chWhereGo:line('إِلَى أَيْنَ نَذْهَبُ؟','Where do we go?'),
 chToWater:line('نَذْهَبُ إِلَى الْمَاءِ.','We go to the water.'),
 chToTent:line('نَذْهَبُ إِلَى الْخَيْمَةِ.','We go to the tent.'),
 chCanHelp:line('أُسَاعِدُكِ.','I help you.'),
 chRepeatFemale:line('أَعِيدِي، مِنْ فَضْلِكِ.','Please repeat.'),
 chAtWater:line('الْقَطِيعُ عِنْدَ الْمَاءِ.','The herd is at the water.'),
 chFarWater:line('الْقَطِيعُ بَعِيدٌ عَنِ الْمَاءِ.','The herd is far from the water.'),
 chWhichGroup:line('أَيُّ مَجْمُوعَةٍ وَصَلَتْ؟','Which group arrived?'),
 chTriangleGroup:line('وَصَلَتِ الْمَجْمُوعَةُ ذَاتُ الْعَلَامَةِ الْمُثَلَّثَةِ.','The group with the triangular mark arrived.'),
 chSquareGroup:line('وَصَلَتِ الْمَجْمُوعَةُ ذَاتُ الْعَلَامَةِ الْمُرَبَّعَةِ.','The group with the square mark arrived.'),
 chWhatChanged:line('مَا الَّذِي تَغَيَّرَ؟','What changed?'),
 chHereWater:line('هُنَا الْمَاءُ.','Here is the water.'),
 chHereShade:line('هُنَا الظِّلُّ.','Here is the shade.'),
 chTriangle:line('هَذَا مُثَلَّثٌ.','This is a triangle.'),
 chSquare:line('هَذَا مُرَبَّعٌ.','This is a square.'),
 chSameDifferent:line('اللَّوْنُ مُتَشَابِهٌ، وَلَكِنَّ الْعَلَامَةَ مُخْتَلِفَةٌ.','The colour is similar, but the mark is different.'),
 chDifferentSame:line('اللَّوْنُ مُخْتَلِفٌ، وَلَكِنَّ الْعَلَامَةَ مُتَشَابِهَةٌ.','The colour is different, but the mark is similar.'),
};
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
const selected=s=>s.variant==='rock'?{description:'chBehindRock',otherDescription:'chNearTree',mark:'chSquareMark',otherMark:'chTriangleMark',detail:'chSquareLine',otherDetail:'chTriangleLine',group:'chSquareGroup',otherGroup:'chTriangleGroup'}:{description:'chNearTree',otherDescription:'chBehindRock',mark:'chTriangleMark',otherMark:'chSquareMark',detail:'chTriangleLine',otherDetail:'chSquareLine',group:'chTriangleGroup',otherGroup:'chSquareGroup'};
export function bedouinHerdsConversation(s){
 const v=selected(s);
 return {
  'gate-talk':{id:'gate',map:'herdgate',person:'rafiherdkeeper',stage:'requested',after:'find-scribe',turns:[
   turn('chWhichHerd',v.description,v.otherDescription),turn('chGreenMark','chWhichMark','chWhereHerd'),
   turn(v.detail,'dpRepeat','shukran',{repeat:v.detail}),turn('chWhichMark',v.mark,v.otherMark),turn('chWhichHerd',v.description,v.otherDescription,{familiarWrite:true}),
  ]},
  'scribe-talk':{id:'scribe',map:'keeperstent',person:'burhanroutescribe',stage:'located',after:'find-supply',turns:[
   turn('chGreenMark','chSameColour','chDifferentColour'),turn('chSameColour','chDifferentMarks','chSimilarMarks'),
   turn(v.description,'dpRepeat','shukran',{repeat:v.description}),turn('chWhereHerd',v.description,v.otherDescription,{familiarWrite:true}),
  ]},
  'supply-talk':{id:'supply',map:'feedshelter',person:'anisfeedkeeper',stage:'supplied',after:'find-herder',turns:[
   turn('chWhatNeed','chNeedWater','chNeedShade'),turn('chWaterReady','chToWater','chToTent'),
   turn('chWhichMark',v.mark,v.otherMark),turn('chWhoFollows','chFollowHerder','chFollowCamel'),
  ]},
  'herder-talk':{id:'herder',map:'grazingroute',person:'sahlaherder',stage:'guided',after:'fetch-feed',turns:[
   turn('chWhatNeed','chHelpFemale','chNeedShade'),turn('chWhereGo','chToWater','chToTent'),
   turn('chCanHelp','chRepeatFemale','shukran',{repeat:'chCanHelp'}),turn('chWhoFollows','chFollowHerder','chFollowCamel',{familiarWrite:true}),
  ]},
  'report-talk':{id:'report',map:'waterstop',person:'suadwaterkeeper',stage:'reported',after:'reported',turns:[
   turn('chWhichGroup',v.group,v.otherGroup),turn('chAtWater','chRepeatFemale','shukran',{repeat:'chAtWater'}),
   turn('chWhatChanged','chHereWater','chHereShade'),turn('chWhichGroup',v.group,v.otherGroup,{familiarWrite:true}),
  ]},
 }[s.phase]||null;
}
export const bedouinHerdsTurn=s=>bedouinHerdsConversation(s)?.turns[s.turn]||null;
export const bedouinHerdsLine=(id,words)=>BEDOUIN_HERDS_LINES[id]||DEPARTURE_LINES[id]||words?.[id];
export const writtenBedouinHerdsReply=(s,text,words)=>bedouinHerdsTurn(s)?.choices.find(id=>normalizeModelReply(bedouinHerdsLine(id,words)?.ar)===normalizeModelReply(text))||null;
export function bedouinHerdsReadings(s){return [
 {id:'shapes',map:'keeperstent',models:['chTriangle','chSquare'],answer:'chTriangle',words:['muthallath','murabba'],hint:'Describe the triangular mark on the left of the comparison card.'},
 {id:'position',map:'grazingroute',models:['chNearTree','chBehindRock'],answer:s.variant==='tree'?'chBehindRock':'chNearTree',words:['qati','qareeb','shajara','khalf','sakhra'],hint:'Describe the group still waiting on the grazing route.'},
 {id:'comparison',map:'herdgate',models:['chSameDifferent','chDifferentSame'],answer:'chSameDifferent',words:['color_green','mutashabih','mukhtalif','alama'],hint:'Compare the colour and shape of the two supported green marks.'},
 {id:'water',map:'waterstop',models:['chAtWater','chFarWater'],answer:'chAtWater',words:['qati','maa','baeed'],hint:'Describe the group that reached its marked water bay.'},
];}
const STAGES=['requested','located','supplied','guided','arrived','watered','reported'];
const COUNTS={idle:0,'gate-talk':0,'find-scribe':1,'scribe-talk':1,'find-supply':2,'supply-talk':2,'find-herder':3,'herder-talk':3,'fetch-feed':4,'feed-return':4,escort:4,'water-work':5,'inspect-herd':6,'find-report':6,'report-talk':6,reported:7};
export const HERDS_RETURNS={keeper:'rafiherdkeeper',scribe:'burhanroutescribe',supply:'anisfeedkeeper',herder:'sahlaherder',water:'suadwaterkeeper',host:'madihahost'};
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const phase=(s,id)=>{s.phase=id;s.turn=0;clear(s);};
export const freshBedouinHerds=()=>({phase:'idle',variant:null,herder:freshBedouinHerdsWorker(),...Object.fromEntries(STAGES.map(k=>[k,false])),collected:false,progress:0,waterProgress:0,workMinute:null,stock:{feed:4,water:2},inspected:false,turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],attempts:[],readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null});
export function bedouinHerdsObjective(map,s,facts={}){
 if(!['herdgate','grazingroute','keeperstent','feedshelter','waterstop','resttent'].includes(map))return null;
 const next={idle:'Ask Rafi at the herd gate which group needs the water stop.','gate-talk':'A green mark is not enough. Ask for its shape and the group’s position.','find-scribe':'Confirm the description with Burhan inside the keeper’s tent.','scribe-talk':'Compare the marks, then check the group’s position.','find-supply':'Ask Anis inside the feed shelter whether the water is ready.','supply-talk':'Explain the need, confirm the mark and agree who you will follow.','find-herder':'Meet Sahla beside the route notes above the upper lane.','herder-talk':'Ask Sahla for help and agree where to take the described group.','fetch-feed':'Sahla is walking to collect one supported feed bundle. Leave her doorway clear.','feed-return':'Follow Sahla back to the chosen group. The other group stays home.',escort:'Watch the chosen group follow Sahla through its clear horizontal lane.','water-work':'Sahla is tending the chosen group at its marked water bay. Reading and paused time hold the work.','inspect-herd':'Look at a camel in the group that reached the marked water bay.','find-report':'Tell Suad at the report table which group arrived.','report-talk':'Clarify the group’s mark, hear the result again and confirm the arrival.'};
 if(next[s.phase])return next[s.phase];
 return facts.campHerdsPassed?'The herd route is remembered. From the herd gate, follow the lower eastern path to the Weavers court, or revisit the people and the group still waiting at home.':s.readings.length<4?'Compare the four familiar descriptions at the supported records in the gate, keeper’s tent, route and water stop.':'Practise the twenty herd words, then return to Rafi for the district trial.';
}
export function applyBedouinHerdsEvent(s,e,demo=false){
 if(!e)return;
 if(['worker-step','worker-warp'].includes(e.type)){
  if(['fetch-feed','feed-return','escort','reported'].includes(s.phase)){const p=bedouinHerdsWorkerEvent(s,e);if(p)s.herder=p;}
  return;
 }
 if(e.type==='start'&&s.phase==='idle'&&e.map==='herdgate'&&e.person==='rafiherdkeeper'&&Object.hasOwn(groups,e.variant)){s.variant=e.variant;phase(s,'gate-talk');}
 const meets={'find-scribe':['scribe-talk','keeperstent','burhanroutescribe'],'find-supply':['supply-talk','feedshelter','anisfeedkeeper'],'find-herder':['herder-talk','grazingroute','sahlaherder'],'find-report':['report-talk','waterstop','suadwaterkeeper']};
 const meet=meets[s.phase];if(e.type==='meet'&&meet&&e.map===meet[1]&&e.person===meet[2])phase(s,meet[0]);
 const c=bedouinHerdsConversation(s),t=bedouinHerdsTurn(s);
 if(c&&t&&e.map===c.map&&e.person===c.person&&e.id===c.id&&e.turn===s.turn){
  if(e.type==='hear')s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&t.choices.includes(e.line)){s.supported=true;add(s.models,e.line);if(!demo)add(s.practised,e.line);}
  if(e.type==='replay'&&s.heard&&t.repeat&&e.line===t.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&s.heard&&t.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&(!t.familiarWrite||!demo&&!t.choices.every(id=>s.practised.includes(id)))||t.repeat&&e.selected===t.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===t.answer;
   if(!demo)s.attempts=[...s.attempts,{id:c.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-herd-description-and-arrival'}].slice(-64);
   if(correct){s.turn++;clear(s);if(s.turn===c.turns.length){s[c.stage]=true;phase(s,c.after);}}else s.supported=true;
  }
 }
 if(e.type==='collect-feed'&&s.phase==='fetch-feed'&&!s.collected&&herdSamePlace(s.herder,stations.herder.source)&&s.stock.feed>0){s.collected=true;s.stock.feed--;phase(s,'feed-return');}
 if(e.type==='escort-start'&&s.phase==='feed-return'&&s.collected&&herdSamePlace(s.herder,bedouinHerdsLeadStart(s.variant)))phase(s,'escort');
 if(e.type==='escort-step'&&e.progress===s.progress+1){const next=bedouinHerdsEscortNext(s);if(next){s.progress=next.progress;s.herder=next.herder;}}
 if(e.type==='escort-arrived'&&s.phase==='escort'&&s.progress===HERDS_ESCORT_END&&herdSamePlace(s.herder,bedouinHerdsWaterStation(s.variant))&&Number.isSafeInteger(e.minute)&&e.minute>=0){s.arrived=true;s.workMinute=e.minute;phase(s,'water-work');}
 if(e.type==='work-clock'&&s.phase==='water-work'&&Number.isSafeInteger(e.minute)&&e.minute>=0&&e.minute<s.workMinute)s.workMinute=e.minute;
 if(e.type==='water-step'&&s.phase==='water-work'&&e.step===s.waterProgress+1&&e.step<=2&&herdSamePlace(s.herder,bedouinHerdsWaterStation(s.variant))&&Number.isSafeInteger(e.minute)&&e.minute>s.workMinute){
  if(e.step===1&&s.stock.water<1)return;
  s.workMinute=e.minute;s.waterProgress=e.step;if(e.step===1)s.stock.water--;
  if(e.step===2){s.watered=true;phase(s,'inspect-herd');}
 }
 if(e.type==='inspect'&&s.phase==='inspect-herd'&&e.map==='waterstop'&&groups[s.variant].members.includes(e.member)){s.inspected=true;phase(s,'find-report');}
 const r=bedouinHerdsReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&r&&e.map===r.map&&r.models.includes(e.line)){s.readingModels[r.id]??=[];add(s.readingModels[r.id],e.line);}
 if(e.type==='reading'&&s.reported&&r&&e.map===r.map&&s.readingModels[r.id]?.length===2&&e.selected===r.answer)add(s.readings,r.id);
 if(e.type==='return'&&s.reported&&Object.hasOwn(HERDS_RETURNS,e.id))add(s.returns,e.id);
 if(e.type==='rest'&&e.map==='resttent')s.rested=true;
 if(e.type==='discover'&&s.reported&&e.map==='keeperstent')s.discovery=true;
 if(e.type==='personal'&&['follow','shade'].includes(e.id))s.personal=e.id;
 if(e.type==='skip'&&demo){
  const target={gate:'find-scribe',scribe:'find-supply',supply:'find-herder',herder:'fetch-feed',work:'inspect-herd',report:'reported',reading:'reported'}[e.id];if(!target)return;
  if(s.variant===null)s.variant=Object.hasOwn(groups,e.variant)?e.variant:'tree';
  if(Object.keys(COUNTS).indexOf(s.phase)<Object.keys(COUNTS).indexOf(target)){
   STAGES.forEach((k,i)=>{s[k]=i<COUNTS[target];});
   if(s.arrived){s.collected=true;s.progress=HERDS_ESCORT_END;s.herder=bedouinHerdsWaterStation(s.variant);s.waterProgress=2;s.stock={feed:3,water:1};s.workMinute=Number.isSafeInteger(e.minute)&&e.minute>=0?e.minute:0;}
   if(s.reported)s.inspected=true;
   phase(s,target);
  }
  if(e.id==='reading'){s.readings=bedouinHerdsReadings(s).map(r=>r.id);s.readingModels=Object.fromEntries(bedouinHerdsReadings(s).map(r=>[r.id,[...r.models]]));}
 }
}
export function validateBedouinHerds(v){
 if(v===undefined)return freshBedouinHerds();
 const fail=()=>{throw new Error('This Camp herd record is invalid. Your current game has not changed.');};
 if(!v||!Object.hasOwn(COUNTS,v.phase)||STAGES.some(k=>typeof v[k]!=='boolean'||v[k]!== (STAGES.indexOf(k)<COUNTS[v.phase]))||['collected','heard','supported','replayed','inspected','rested','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.turn)||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||![null,'follow','shade'].includes(v.personal))fail();
 if(v.phase==='idle'?v.variant!==null:!Object.hasOwn(groups,v.variant))fail();
 if(!Number.isInteger(v.progress)||v.progress<0||v.progress>HERDS_ESCORT_END||v.progress&&!v.guided||v.arrived&&v.progress!==HERDS_ESCORT_END||!['escort','water-work','inspect-herd','find-report','report-talk','reported'].includes(v.phase)&&v.progress)fail();
 if(!Number.isInteger(v.waterProgress)||v.waterProgress<0||v.waterProgress>2||v.watered!== (v.waterProgress===2)||v.waterProgress&&!v.arrived)fail();
 if(v.arrived?!Number.isSafeInteger(v.workMinute)||v.workMinute<0:v.workMinute!==null)fail();
 if(!v.stock||v.stock.feed!==4-Number(v.collected)||v.stock.water!==2-Number(v.waterProgress>0))fail();
 if(v.collected&&!v.guided||['feed-return','escort','water-work','inspect-herd','find-report','report-talk','reported'].includes(v.phase)&&!v.collected||v.phase==='fetch-feed'&&v.collected)fail();
 if(v.inspected&&!v.watered||['find-report','report-talk','reported'].includes(v.phase)&&!v.inspected||v.phase==='inspect-herd'&&v.inspected)fail();
 const herder=validateBedouinHerdsWorker(v.herder,v);
 if(!v.guided&&!herdSamePlace(herder,stations.herder.home)||v.arrived&&!v.reported&&!herdSamePlace(herder,bedouinHerdsWaterStation(v.variant)))fail();
 if(v.phase==='escort'){
  const expected=bedouinHerdsLeaderAt(v.variant,v.progress);
  if(herder.map!==expected.map||herder.x!==expected.x||herder.y!==expected.y||herder.dir!==expected.dir&&!(v.progress===HERDS_ESCORT_END&&herder.dir==='down'))fail();
 }
 const c=bedouinHerdsConversation(v),t=bedouinHerdsTurn(v);
 if(c?!t:v.turn!==0||v.heard||v.models?.length||v.supported||v.replayed)fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const models=list(v.models,t?.choices||[]),allChoices=[...new Set(['tree','rock'].flatMap(variant=>Object.keys(COUNTS).flatMap(phase=>bedouinHerdsConversation({variant,phase})?.turns.flatMap(t=>t.choices)||[])))],practised=list(v.practised,allChoices);
 if(models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!t?.repeat||!v.heard||!v.repetitions)||v.phase==='idle'&&(practised.length||v.repetitions))fail();
 const readings=bedouinHerdsReadings(v),read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(HERDS_RETURNS));
 if((read.length||returns.length||v.discovery)&&!v.reported)fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,readings.find(r=>r.id===id).models)]));
 if(Object.keys(readingModels).length&&!v.reported||read.some(id=>readingModels[id]?.length!==2))fail();
 if(!Array.isArray(v.attempts)||v.attempts.length>64||v.phase==='idle'&&v.attempts.length)fail();
 const tokens=new Set(),order=Object.keys(COUNTS),attempts=v.attempts.map(a=>{
  const phase=['gate','scribe','supply','herder','report'].includes(a?.id)?a.id+'-talk':null,spec=bedouinHerdsConversation({variant:v.variant,phase}),step=spec?.turns[a.turn];
  if(!step||!Number.isInteger(a.turn)||order.indexOf(v.phase)<order.indexOf(phase)||v.phase===phase&&a.turn>=v.turn&&a.correct||v.phase===phase&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.mode==='written'&&!step.familiarWrite||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
  tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-herd-description-and-arrival'};
 });
 return {phase:v.phase,variant:v.variant,herder,...Object.fromEntries(STAGES.map(k=>[k,v[k]])),collected:v.collected,progress:v.progress,waterProgress:v.waterProgress,workMinute:v.workMinute,stock:{feed:v.stock.feed,water:v.stock.water},inspected:v.inspected,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,attempts,readingModels,readings:read,returns,rested:v.rested,discovery:v.discovery,personal:v.personal};
}
