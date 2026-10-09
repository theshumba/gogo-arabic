import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
import {freshNativeDialogue,clearNativeDialogue,uniqueNativeId as add,applyNativeDialogue,validateNativeDialogue} from './boundedNativeDialogue.js';
import {freshBedouinWeaversWork,validateBedouinWeaversWork,applyBedouinWeaversWorkEvent,WEAVERS_ORDERS,weaversSame} from './bedouinWeaversWork.js';
import {BEDOUIN_WEAVERS_STATIONS as stations} from './bedouinWeaversPlaces.js';
// Original fictional exchanges. Dictionary provenance does not approve these authored sentences.
const line=(ar,en)=>({ar,en,source:'original fictional Camp cloth agreement',review:'pending-native-review'});
export const BEDOUIN_WEAVERS_LINES={
 cwWhichDesign:line('أَيَّ تَصْمِيمٍ تُرِيدِينَ؟','Which design do you want?'),
 cwWantLines:line('أُرِيدُ خُطُوطًا.','I want lines.'),cwWantSquares:line('أُرِيدُ مُرَبَّعَاتٍ.','I want squares.'),
 cwRequestLines:line('نَحْتَاجُ إِلَى قُمَاشٍ أَزْرَقَ مِنَ الصُّوفِ بِخُطُوطٍ.','We need blue wool cloth with lines.'),
 cwRequestSquares:line('نَحْتَاجُ إِلَى قُمَاشٍ أَحْمَرَ مِنَ الْقُطْنِ بِمُرَبَّعَاتٍ.','We need red cotton cloth with squares.'),
 cwWhichMaterial:line('أَيَّ مَادَّةٍ تُرِيدِينَ؟','Which material do you want?'),
 cwWantWool:line('أُرِيدُ صُوفًا.','I want wool.'),cwWantCotton:line('أُرِيدُ قُطْنًا.','I want cotton.'),
 cwWhichColour:line('أَيَّ لَوْنٍ تُرِيدِينَ؟','Which colour do you want?'),
 cwWantBlue:line('أُرِيدُ اللَّوْنَ الْأَزْرَقَ.','I want blue.'),cwWantRed:line('أُرِيدُ اللَّوْنَ الْأَحْمَرَ.','I want red.'),
 cwBlueDye:line('هَذَا صِبْغٌ أَزْرَقُ.','This is blue dye.'),cwRedDye:line('هَذَا صِبْغٌ أَحْمَرُ.','This is red dye.'),
 cwDescribeCloth:line('كَيْفَ الْقُمَاشُ؟','What is the cloth like?'),
 cwThick:line('الْقُمَاشُ سَمِيكٌ.','The cloth is thick.'),cwThin:line('الْقُمَاشُ رَقِيقٌ.','The cloth is thin.'),
 cwWidth:line('كَيْفَ عَرْضُ الْقُمَاشِ؟','What is the width of the cloth like?'),
 cwWide:line('الْقُمَاشُ عَرِيضٌ.','The cloth is wide.'),cwNarrow:line('الْقُمَاشُ ضَيِّقٌ.','The cloth is narrow.'),
 cwTexture:line('كَيْفَ مَلْمَسُ الْقُمَاشِ؟','What does the cloth feel like?'),
 cwSmooth:line('الْقُمَاشُ نَاعِمٌ.','The cloth is smooth.'),cwRough:line('الْقُمَاشُ خَشِنٌ.','The cloth is rough.'),
 cwHowMuchThread:line('كَمْ تَحْتَاجِينَ مِنَ الْخَيْطِ؟','How much thread do you need?'),
 cwMoreThread:line('أَحْتَاجُ إِلَى خَيْطٍ أَكْثَرَ.','I need more thread.'),cwLessThread:line('أَحْتَاجُ إِلَى خَيْطٍ أَقَلَّ.','I need less thread.'),
 wvWhatNeed:line('مَاذَا تَحْتَاجِينَ؟','What do you need?'),
 cwNeedDye:line('أَحْتَاجُ إِلَى صِبْغٍ.','I need dye.'),cwNeedThread:line('أَحْتَاجُ إِلَى خَيْطٍ.','I need thread.'),
 cwWhereWork:line('أَيْنَ نَعْمَلُ؟','Where do we work?'),
 cwAtLoom:line('نَعْمَلُ عِنْدَ النَّوْلِ.','We work at the loom.'),cwAtTent:line('نَعْمَلُ عِنْدَ الْخَيْمَةِ.','We work at the tent.'),
 wvReadyQuestion:line('هَلِ الطَّلَبُ جَاهِزٌ؟','Is the order ready?'),
 wvReady:line('الطَّلَبُ جَاهِزٌ.','The order is ready.'),cwNotReady:line('الطَّلَبُ لَيْسَ جَاهِزًا.','The order is not ready.'),
 cwCanMake:line('أَسْتَطِيعُ أَنْ أَصْنَعَ هَذَا الْقُمَاشَ.','I can make this cloth.'),
 wvRepeatFemale:line('أَعِيدِي، مِنْ فَضْلِكِ.','Please repeat.'),
 cwWhatFinished:line('مَاذَا صَنَعْنَا؟','What did we make?'),
 cwBlueCloth:line('صَنَعْنَا قُمَاشًا أَزْرَقَ.','We made blue cloth.'),cwRedCloth:line('صَنَعْنَا قُمَاشًا أَحْمَرَ.','We made red cloth.'),
 cwClothDry:line('الْقُمَاشُ جَافٌّ.','The cloth is dry.'),cwClothWet:line('الْقُمَاشُ مُبْتَلٌّ.','The cloth is wet.'),
 cwWhatState:line('كَيْفَ الْقُمَاشُ الْآنَ؟','What is the cloth like now?'),
 cwThisWool:line('هَذَا صُوفٌ.','This is wool.'),cwThisCotton:line('هَذَا قُطْنٌ.','This is cotton.'),
 cwThreadMore:line('هُنَا خَيْطٌ أَكْثَرُ.','There is more thread here.'),cwThreadLess:line('هُنَا خَيْطٌ أَقَلُّ.','There is less thread here.'),
 cwLong:line('الْقُمَاشُ طَوِيلٌ.','The cloth is long.'),
};
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
const choice=(s,a,b)=>s.variant==='stripes'?[a,b]:[b,a];
export const bedouinWeaversRequest=s=>s.variant==='stripes'?{model:'cwRequestLines',material:'wool',colour:'blue',bundles:2,brief:'Munim needs blue wool cloth with lines: thick, wide and rough, using two thread bundles.'}:{model:'cwRequestSquares',material:'cotton',colour:'red',bundles:1,brief:'Munim needs red cotton cloth with squares: thin, narrow and smooth, using one thread bundle.'};
export function bedouinWeaversConversation(s){
 const [design,otherDesign]=choice(s,'cwWantLines','cwWantSquares'),[material,otherMaterial]=choice(s,'cwWantWool','cwWantCotton'),[colour,otherColour]=choice(s,'cwWantBlue','cwWantRed'),[dye]=choice(s,'cwBlueDye','cwRedDye'),[thickness,otherThickness]=choice(s,'cwThick','cwThin'),[width,otherWidth]=choice(s,'cwWide','cwNarrow'),[quantity,otherQuantity]=choice(s,'cwMoreThread','cwLessThread'),[finished,otherFinished]=choice(s,'cwBlueCloth','cwRedCloth');
 return {
  'order-talk':{id:'order',map:'weaverscourt',person:'munimcoordinator',brief:bedouinWeaversRequest(s).brief,stage:'requested',after:'find-pattern',turns:[turn(bedouinWeaversRequest(s).model,design,otherDesign),turn('cwWhichMaterial',material,otherMaterial),turn(dye,'dpRepeat','shukran',{repeat:dye}),turn('cwWhichColour',colour,otherColour),turn('cwWhichDesign',design,otherDesign,{familiarWrite:true})]},
  'pattern-talk':{id:'pattern',map:'weavingtent',person:'rabiapatternkeeper',stage:'compared',after:'find-thread',turns:[turn('cwDescribeCloth',thickness,otherThickness),turn('cwWidth',width,otherWidth),turn(thickness,'wvRepeatFemale','shukran',{repeat:thickness}),turn('cwDescribeCloth',thickness,otherThickness,{familiarWrite:true})]},
  'thread-talk':{id:'thread',map:'clothshelter',person:'jalalthreadkeeper',stage:'supplied',after:'find-dyer',turns:[turn('cwWhichMaterial',material,otherMaterial),turn('cwHowMuchThread',quantity,otherQuantity),turn('wvWhatNeed','cwNeedThread','cwNeedDye'),turn('cwWhichMaterial',material,otherMaterial,{familiarWrite:true})]},
  'dyer-talk':{id:'dyer',map:'dyerslane',person:'sundusdyer',stage:'clarified',after:'find-weaver',turns:[turn('cwWhichColour',colour,otherColour),turn(dye,'wvRepeatFemale','shukran',{repeat:dye}),turn('wvWhatNeed','cwNeedDye','cwNeedThread'),turn('cwWhichColour',colour,otherColour,{familiarWrite:true})]},
  'weaver-talk':{id:'weaver',map:'weaverscourt',person:'haniyaweaver',stage:'agreed',after:'work-ready',turns:[turn('cwWhereWork','cwAtLoom','cwAtTent'),turn('wvReadyQuestion','wvReady','cwNotReady'),turn('cwCanMake','wvRepeatFemale','shukran',{repeat:'cwCanMake'}),turn('cwWhichDesign',design,otherDesign,{familiarWrite:true})]},
  'report-talk':{id:'report',map:'weaverscourt',person:'munimcoordinator',stage:'reported',after:'reported',turns:[turn('cwWhatFinished',finished,otherFinished),turn(finished,'dpRepeat','shukran',{repeat:finished}),turn('cwWhatState','cwClothDry','cwClothWet'),turn('cwWhichDesign',design,otherDesign,{familiarWrite:true})]},
 }[s.phase]||null;
}
export const bedouinWeaversTurn=s=>bedouinWeaversConversation(s)?.turns[s.turn]||null;
export const bedouinWeaversLine=(id,words)=>BEDOUIN_WEAVERS_LINES[id]||DEPARTURE_LINES[id]||words?.[id];
export const writtenBedouinWeaversReply=(s,text,words)=>bedouinWeaversTurn(s)?.choices.find(id=>normalizeModelReply(bedouinWeaversLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const WEAVERS_RETURNS={coordinator:'munimcoordinator',pattern:'rabiapatternkeeper',thread:'jalalthreadkeeper',dyer:'sundusdyer',weaver:'haniyaweaver',host:'humaydhost'};
export function bedouinWeaversReadings(s){return [
 {id:'material',map:'clothshelter',object:'weavers-material-'+(s.variant==='stripes'?'left':'right')+'-sample',models:['cwThisWool','cwThisCotton'],answer:choice(s,'cwThisWool','cwThisCotton')[0],words:['suf','qutn'],hint:'Name the material selected for the finished request.'},
 {id:'thickness',map:'weavingtent',object:'weavers-thickness-'+(s.variant==='stripes'?'left':'right')+'-sample',models:['cwThick','cwThin'],answer:choice(s,'cwThick','cwThin')[0],words:['qumash','sameek','raqeeq'],hint:'Describe the supported sample with the agreed thickness.'},
 {id:'quantity',map:'dyestore',object:'weavers-quantity-'+(s.variant==='stripes'?'right':'left')+'-sample',models:['cwThreadMore','cwThreadLess'],answer:choice(s,'cwThreadMore','cwThreadLess')[0],words:['khayt','aqall','akthar'],hint:'Describe the larger or smaller thread quantity used by the agreed request.'},
 {id:'width',map:'dyerslane',object:'weavers-width-'+(s.variant==='stripes'?'left':'right')+'-sample',models:['cwWide','cwNarrow'],answer:choice(s,'cwWide','cwNarrow')[0],words:['qumash','arid','dayyiq'],hint:'Find and describe the sample with the agreed width.'},
 {id:'texture',map:'weavertent',object:'weavers-texture-'+(s.variant==='stripes'?'right':'left')+'-sample',models:['cwSmooth','cwRough'],answer:choice(s,'cwRough','cwSmooth')[0],words:['qumash','naaim','khashin'],hint:'Compare the supported textures associated with the request’s material.'},
];}
const stages=['requested','compared','supplied','clarified','agreed','reported'];
const counts={idle:0,'order-talk':0,'find-pattern':1,'pattern-talk':1,'find-thread':2,'thread-talk':2,'find-dyer':3,'dyer-talk':3,'find-weaver':4,'weaver-talk':4,'work-ready':5,working:5,'report-talk':5,reported:6};
const phase=(s,id)=>{s.phase=id;s.turn=0;clearNativeDialogue(s);};
export const freshBedouinWeavers=()=>({phase:'idle',variant:null,revision:0,work:freshBedouinWeaversWork(),...Object.fromEntries(stages.map(k=>[k,false])),...freshNativeDialogue(),readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null});
export function bedouinWeaversDemoWork(s,minute,reported=false){
 const order=WEAVERS_ORDERS[s.variant],work=freshBedouinWeaversWork();
 Object.assign(work,{design:s.variant,phase:reported?'reported':'return-report',maker:{...s.work.maker},taken:{thread:order.bundles,dye:1},delivered:{thread:order.bundles,dye:1},progress:12,dryProgress:4,workMinute:minute,dryMinute:minute,output:'displayed',inspected:true,reported});
 work.stock[order.material]-=order.bundles;work.stock[order.colour]--;return work;
}
export function applyBedouinWeaversEvent(s,e,demo=false){
 if(!e)return false;
 if(e.type==='start'&&s.phase==='idle'&&Object.hasOwn(WEAVERS_ORDERS,e.variant)){
  s.variant=e.variant;s.revision=1;phase(s,'order-talk');return true;
 }
 if(e.type==='change-order'&&s.phase!=='idle'&&s.work.phase==='idle'&&Object.hasOwn(WEAVERS_ORDERS,e.variant)&&s.variant!==e.variant&&e.revision===s.revision&&s.revision<Number.MAX_SAFE_INTEGER){
  const history={practised:s.practised,attempts:s.attempts,repetitions:s.repetitions,revision:s.revision+1};Object.assign(s,freshBedouinWeavers(),history,{variant:e.variant});phase(s,'order-talk');return true;
 }
 const meet={'find-pattern':['pattern-talk','rabiapatternkeeper'],'find-thread':['thread-talk','jalalthreadkeeper'],'find-dyer':['dyer-talk','sundusdyer'],'find-weaver':['weaver-talk','haniyaweaver']}[s.phase];
 if(e.type==='meet'&&meet&&e.person===meet[1]){phase(s,meet[0]);return true;}
 if(e.type==='meet'&&s.phase==='working'&&e.person==='munimcoordinator'&&s.work.phase==='return-report'&&weaversSame(s.work.maker,stations.weaver.report)){phase(s,'report-talk');return true;}
 const c=bedouinWeaversConversation(s),result=applyNativeDialogue(s,e,c,{demo,task:'cloth-agreement-and-description'});
 if(result.changed){
  if(result.finished){s[c.stage]=true;if(c.id==='report')applyBedouinWeaversWorkEvent(s.work,{type:'report-work'});phase(s,c.after);}return true;
 }
 if(s.phase==='work-ready'&&e.type==='start-production'&&s.agreed){
  if(applyBedouinWeaversWorkEvent(s.work,{...e,design:s.variant})){phase(s,'working');return true;}return false;
 }
 if(['working','reported'].includes(s.phase)&&e.type!=='report-work'&&applyBedouinWeaversWorkEvent(s.work,e))return true;
 const r=bedouinWeaversReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&r&&r.models.includes(e.line)){s.readingModels[r.id]??=[];add(s.readingModels[r.id],e.line);return true;}
 if(e.type==='reading'&&s.reported&&r&&s.readingModels[r.id]?.length===2&&e.selected===r.answer){add(s.readings,r.id);return true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(WEAVERS_RETURNS,e.id)){add(s.returns,e.id);return true;}
 if(e.type==='rest'){s.rested=true;return true;}
 if(e.type==='discover'&&s.reported){s.discovery=true;return true;}
 if(e.type==='personal'&&['smooth','rough'].includes(e.id)){s.personal=e.id;return true;}
 if(e.type==='skip'&&demo){
  const target={order:'find-pattern',pattern:'find-thread',thread:'find-dyer',dyer:'find-weaver',weaver:'work-ready',work:'working',report:'reported',reading:'reported'}[e.id];
  if(!target||!Number.isSafeInteger(e.minute)||e.minute<0||s.practised.length||s.attempts.length)return false;
  if(s.variant===null){s.variant=Object.hasOwn(WEAVERS_ORDERS,e.variant)?e.variant:'stripes';s.revision=1;}
  if(Object.keys(counts).indexOf(s.phase)<Object.keys(counts).indexOf(target)){
   stages.forEach((k,i)=>{s[k]=i<counts[target];});
   if(['working','reported'].includes(target))s.work=bedouinWeaversDemoWork(s,e.minute,target==='reported');
   phase(s,target);
  }
  if(e.id==='work'&&s.phase==='working'&&!['return-report','reported'].includes(s.work.phase))s.work=bedouinWeaversDemoWork(s,e.minute);
  if(e.id==='reading'){
   const readings=bedouinWeaversReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));
  }
  return true;
 }
 return false;
}
export function validateBedouinWeavers(v,{demo=false}={}){
 if(v===undefined)return freshBedouinWeavers();
 const fail=()=>{throw new Error('This cloth agreement is invalid. Your current game has not changed.');};
 if(!v||Object.keys(v).sort().join(',')!==Object.keys(freshBedouinWeavers()).sort().join(',')||!Object.hasOwn(counts,v.phase)||!Number.isSafeInteger(v.revision)||v.revision<0||stages.some((k,i)=>typeof v[k]!=='boolean'||v[k]!== (i<counts[v.phase]))||['rested','discovery'].some(k=>typeof v[k]!=='boolean')||![null,'smooth','rough'].includes(v.personal))fail();
 if(v.phase==='idle'?v.variant!==null||v.revision!==0:!Object.hasOwn(WEAVERS_ORDERS,v.variant)||v.revision===0)fail();
 const work=validateBedouinWeaversWork(v.work);
 if(!['working','report-talk','reported'].includes(v.phase)?work.phase!=='idle':work.phase==='idle'||work.design!==v.variant)fail();
 if(work.reported!==v.reported||v.phase==='report-talk'&&(work.phase!=='return-report'||!weaversSame(work.maker,stations.weaver.report)))fail();
 const phases=Object.keys(counts),allChoices=[...new Set(['stripes','checks'].flatMap(variant=>phases.flatMap(phase=>bedouinWeaversConversation({variant,phase})?.turns.flatMap(t=>t.choices)||[])))];
 const conversation=bedouinWeaversConversation(v),dialogue=validateNativeDialogue(v,conversation,{demo,fail,allChoices,task:'cloth-agreement-and-description',specForAttempt:a=>bedouinWeaversConversation({variant:a?.variant,phase:a?.id+'-talk'}),attemptAllowed:a=>{
  if(!Object.hasOwn(WEAVERS_ORDERS,a.variant)||!Number.isSafeInteger(a.revision)||a.revision<1||a.revision>v.revision)return false;
  if(a.revision<v.revision)return true;
  if(a.variant!==v.variant)return false;
  const rank=phases.indexOf(a.id+'-talk');return rank>=0&&phases.indexOf(v.phase)>=rank&&(v.phase!==a.id+'-talk'||a.turn<v.turn||a.turn===v.turn&&!a.correct);
 }});
 if(v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions))fail();
 const readings=bedouinWeaversReadings(v),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(k=>!allowed.includes(k)))fail();return [...a];};
 const read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(WEAVERS_RETURNS));
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,readings.find(r=>r.id===id).models)]));
 if(!v.reported&&(read.length||returns.length||v.discovery||Object.keys(readingModels).length)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {phase:v.phase,variant:v.variant,revision:v.revision,work,...Object.fromEntries(stages.map(k=>[k,v[k]])),...dialogue,readingModels,readings:read,returns,rested:v.rested,discovery:v.discovery,personal:v.personal};
}
export function bedouinWeaversObjective(map,s,facts={}){
 if(!['weaverscourt','weavingtent','clothshelter','dyestore','dyerslane','weavertent'].includes(map))return null;
 const text={idle:'Ask Munim at the court table about the cloth design.','order-talk':'Agree the design, material and colour. Ask Munim to repeat the dye colour.','find-pattern':'Compare the samples with Rabia inside the weaving tent.','pattern-talk':'Describe the thickness and width, then confirm the sample.','find-thread':'Confirm the material and quantity with Jalal inside the cloth shelter.','thread-talk':'Explain the agreed material and thread quantity.','find-dyer':'Clarify the dye with Sundus beside the shaded bench in the dye lane.','dyer-talk':'Ask Sundus to repeat the dye colour, then confirm it.','find-weaver':'Take the confirmed request to Haniya at the court.','weaver-talk':'Agree where Haniya will work and confirm the design.','work-ready':'Ask Haniya to start the agreed cloth. The order can still change before she begins.','report-talk':'Describe the inspected cloth to Munim and confirm the finished design.'};
 if(text[s.phase])return text[s.phase];
 if(s.phase==='working')return s.work.phase==='await-inspection'?'Inspect the dry cloth on the supported frame in the dye lane.':s.work.phase==='return-report'?'Meet Munim after Haniya brings the inspected cloth to the court display.':'Haniya is making the agreed cloth. Leave her working places and doorways clear.';
 if(s.readings.length===5&&facts.campWeaversPassed)return 'Your cloth work and trial are remembered. Follow the eastern road to the story circle, revisit the samples or return along the Herds road.';
 return s.readings.length<5?'Revisit the five supported material, thickness, quantity, width and texture comparisons.':'Practise the twenty cloth words, then return to Munim for the district trial.';
}
