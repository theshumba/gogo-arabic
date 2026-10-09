import {normalizeModelReply} from '../opening/modelReply.js';
import {freshNativeDialogue,clearNativeDialogue,uniqueNativeId as add,applyNativeDialogue,validateNativeDialogue} from './boundedNativeDialogue.js';
import {freshBedouinStoriesWork,validateBedouinStoriesWork,applyBedouinStoriesWorkEvent,STORIES_VARIANTS,storiesSame,storiesAllArrived} from './bedouinStoriesWork.js';
import {BEDOUIN_STORIES_STATIONS as stations} from './bedouinStoriesPlaces.js';
// These sentences are original fiction, not sourced quotations or approved teaching/recordings.
const line=(ar,en)=>({ar,en,source:'original fictional Camp accounts of the completed cloth work',review:'pending-native-review'});
export const BEDOUIN_STORIES_LINES={
 csWhatRemember:line('مَاذَا تَتَذَكَّرِينَ؟','What do you remember?'),
 csBlueDescription:line('الْقُمَاشُ أَزْرَقُ.','The cloth is blue.'),csRedDescription:line('الْقُمَاشُ أَحْمَرُ.','The cloth is red.'),
 csWoolDescription:line('الْقُمَاشُ مِنَ الصُّوفِ.','The cloth is made of wool.'),csCottonDescription:line('الْقُمَاشُ مِنَ الْقُطْنِ.','The cloth is made of cotton.'),
 csLinesDescription:line('عَلَى الْقُمَاشِ خُطُوطٌ.','There are lines on the cloth.'),csSquaresDescription:line('عَلَى الْقُمَاشِ مُرَبَّعَاتٌ.','There are squares on the cloth.'),
 csMyStory:line('هَذِهِ حِكَايَتِي.','This is my story.'),csYourStoryFemale:line('هَذِهِ حِكَايَتُكِ.','This is your story.'),
 csHerStory:line('هَذِهِ حِكَايَتُهَا.','This is her story.'),csHisStory:line('هَذِهِ حِكَايَتُهُ.','This is his story.'),
 csWhoseStory:line('لِمَنْ هَذِهِ الْحِكَايَةُ؟','Whose story is this?'),
 csMyDescription:line('هَذَا وَصْفِي.','This is my description.'),csYourDescriptionFemale:line('هَذَا وَصْفُكِ.','This is your description.'),
 csHerDescription:line('هَذَا وَصْفُهَا.','This is her description.'),csHisDescription:line('هَذَا وَصْفُهُ.','This is his description.'),
 csWhoseDescription:line('لِمَنْ هَذَا الْوَصْفُ؟','Whose description is this?'),
 csWeaverCarried:line('رَأَيْتُ النَّسَّاجَةَ تَحْمِلُ الْقُمَاشَ.','I saw the weaver carrying the cloth.'),
 csWeaverPlaced:line('رَأَيْتُ النَّسَّاجَةَ تَضَعُ الْقُمَاشَ عَلَى الْحَامِلِ.','I saw the weaver placing the cloth on the frame.'),
 csRepeatFemale:line('أَعِيدِي، مِنْ فَضْلِكِ.','Please repeat.'),csRepeatMale:line('أَعِدْ، مِنْ فَضْلِكَ.','Please repeat.'),
 csUnderstood:line('فَهِمْتُ.','I understood.'),
 csWhatMeaning:line('مَا الْمَعْنَى؟','What is the meaning?'),csSameMeaning:line('الْحِكَايَتَانِ عَنِ الْحَدَثِ نَفْسِهِ.','The two stories are about the same event.'),
 csOtherMeaning:line('الْحِكَايَتَانِ عَنْ حَدَثَيْنِ مُخْتَلِفَيْنِ.','The two stories are about different events.'),
 csHerStatement:line('هَذَا قَوْلُهَا.','This is her statement.'),csMyStatement:line('هَذَا قَوْلِي.','This is my statement.'),
 csAskDetail:line('مَا هَذَا التَّفْصِيلُ؟','What is this detail?'),
 csCorrection:line('هَذَا تَصْحِيحٌ.','This is a correction.'),csDetail:line('هَذَا تَفْصِيلٌ.','This is a detail.'),
 csCorrectDescription:line('الْوَصْفُ صَحِيحٌ.','The description is correct.'),csIncorrectDescription:line('الْوَصْفُ غَيْرُ صَحِيحٍ.','The description is incorrect.'),
 csSharedDescription:line('هَذَا وَصْفُنَا.','This is our description.'),
 csMyMemory:line('هَذِهِ ذِكْرَايَ.','This is my memory.'),csHerMemory:line('هَذِهِ ذِكْرَاهَا.','This is her memory.'),
 csRememberColour:line('أَتَذَكَّرُ لَوْنَ الْقُمَاشِ.','I remember the colour of the cloth.'),csRememberMaterial:line('أَتَذَكَّرُ مَادَّةَ الْقُمَاشِ.','I remember the material of the cloth.'),
};
const pick=(s,left,right)=>s.variant==='checks'?[right,left]:[left,right];
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export function bedouinStoriesConversation(s){
 const [colour,otherColour]=pick(s,'csBlueDescription','csRedDescription'),[material,otherMaterial]=pick(s,'csWoolDescription','csCottonDescription'),[pattern,otherPattern]=pick(s,'csLinesDescription','csSquaresDescription');
 return {
  'plan-talk':{id:'plan',map:'storycircle',person:'husamcirclehost',stage:'requested',after:'find-storyteller',brief:'Compare two accounts of Haniya’s completed cloth work. Each witness owns her account; the cloth remains on its earlier display.',turns:[turn('csWhatRemember',colour,otherColour),turn('csAskDetail',pattern,otherPattern),turn('csWhoseStory','csHerStory','csHisStory')]},
  'storyteller-talk':{id:'storyteller',map:'storytellertent',person:'yusrastoryteller',stage:'listened',after:'find-witness',brief:'Yusra recalls carrying and the colour. Her account belongs to her.',turns:[turn('csMyStory','csYourStoryFemale','csMyStory'),turn('csWeaverCarried','csRepeatFemale','csUnderstood',{repeat:'csWeaverCarried'}),turn('csWhatRemember',colour,otherColour),turn('csWhoseStory','csYourStoryFemale','csMyStory',{familiarWrite:true})]},
  'witness-talk':{id:'witness',map:'storyguestshelter',person:'arwawitness',stage:'clarified',after:'find-recorder',brief:'Arwa recalls the material and placing the cloth. These details describe the same work.',turns:[turn('csMyDescription','csYourDescriptionFemale','csMyDescription'),turn('csWeaverPlaced','csRepeatFemale','csUnderstood',{repeat:'csWeaverPlaced'}),turn('csAskDetail',material,otherMaterial),turn('csWhoseDescription','csYourDescriptionFemale','csMyDescription',{familiarWrite:true})]},
  'recorder-talk':{id:'recorder',map:'recordtent',person:'burhanrecorder',stage:'agreed',after:'ready-to-gather',brief:'Burhan will bring the two accounts together. A colour error in the draft still needs correction.',turns:[turn('csHerStatement','csHerDescription','csHisDescription'),turn('csWhatMeaning','csSameMeaning','csOtherMeaning'),turn('csWhoseStory','csHerStory','csHisStory'),turn('csWhatMeaning','csSameMeaning','csOtherMeaning',{familiarWrite:true})]},
  'comparison-talk':{id:'comparison',map:'storycircle',person:'burhanrecorder',stage:'corrected',after:'recording',brief:'Both witnesses have arrived. Keep their account owners and complementary details, then gently correct the draft’s mistaken colour.',turns:[turn('csWhoseStory','csHerStory','csHisStory'),turn(otherColour,'csRepeatMale','csUnderstood',{repeat:otherColour}),turn('csWhatRemember',colour,otherColour),turn('csIncorrectDescription','csCorrection','csDetail'),turn('csWhatRemember',colour,otherColour,{familiarWrite:true})]},
  'report-talk':{id:'report',map:'storycircle',person:'husamcirclehost',stage:'reported',after:'reported',brief:'The player has checked the revised card and Burhan has returned separately. Report the description and its shared meaning.',turns:[turn('csWhatRemember',colour,otherColour),turn('csWhoseDescription','csSharedDescription','csMyDescription'),turn('csWhatMeaning','csSameMeaning','csOtherMeaning'),turn('csWhoseStory','csHerStory','csHisStory',{familiarWrite:true})]},
 }[s.phase]||null;
}
export const bedouinStoriesTurn=s=>bedouinStoriesConversation(s)?.turns[s.turn]||null;
export const bedouinStoriesLine=(id,words)=>BEDOUIN_STORIES_LINES[id]||words?.[id];
export const writtenBedouinStoriesReply=(s,text,words)=>bedouinStoriesTurn(s)?.choices.find(id=>normalizeModelReply(bedouinStoriesLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const STORIES_RETURNS={host:'husamcirclehost',storyteller:'yusrastoryteller',witness:'arwawitness',recorder:'burhanrecorder',path:'safwanpathkeeper',reflection:'nabilareflector'};
export function bedouinStoriesReadings(s){return [
 {id:'owner',map:'storycircle',object:'stories-teller-account-card',models:['csHerStory','csHisStory'],answer:'csHerStory',words:['hikaya','sahib'],hint:'The blue-tabbed story belongs to Yusra, not Burhan.'},
 {id:'material',map:'memorypath',object:'stories-overlooked-detail-card',models:['csWoolDescription','csCottonDescription'],answer:pick(s,'csWoolDescription','csCottonDescription')[0],words:['qumash','suf','qutn','tafsil'],hint:'Recall the actual material of the completed Weavers cloth.'},
 {id:'meaning',map:'recordtent',object:'stories-record-home-card',models:['csSameMeaning','csOtherMeaning'],answer:'csSameMeaning',words:['hikaya','hadath','maana','qawl'],hint:'The carrying and placing details describe the same completed work.'},
 {id:'correction',map:'quietstorytent',object:'stories-remembered-account-card',models:['csCorrectDescription','csIncorrectDescription'],answer:'csCorrectDescription',words:['wasf','sahih','tasheeh'],hint:'The remembered card keeps the colour the player checked.'},
];}
const stages=['requested','listened','clarified','agreed','corrected','reported'];
const counts={idle:0,'plan-talk':0,'find-storyteller':1,'storyteller-talk':1,'find-witness':2,'witness-talk':2,'find-recorder':3,'recorder-talk':3,'ready-to-gather':4,gathering:4,'comparison-talk':4,recording:5,'report-talk':5,reported:6};
const phase=(s,id)=>{s.phase=id;s.turn=0;clearNativeDialogue(s);};
export const freshBedouinStories=()=>({phase:'idle',variant:null,revision:0,work:freshBedouinStoriesWork(),...Object.fromEntries(stages.map(k=>[k,false])),...freshNativeDialogue(),readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null});
// Explicit demo replacement, never evidence of walks, minutes, inspection or learning.
export function bedouinStoriesDemoWork(variant,minute,target){
 const work=freshBedouinStoriesWork();work.variant=variant;work.phase=target;
 work.actors=Object.fromEntries(Object.keys(stations).map(id=>[id,{...(stations[id].meeting||stations[id].work)}]));
 if(['recording','await-check','return-report','reported'].includes(target))work.workMinute=minute;
 if(['await-check','return-report','reported'].includes(target))work.progress=2;
 if(['return-report','reported'].includes(target))work.inspected=true;
 if(target==='reported'){work.reported=true;work.actors.recorder={...stations.recorder.report};}
 return work;
}
export function applyBedouinStoriesEvent(s,e,{demo=false}={}){
 if(!e)return false;
 if(e.type==='start'&&s.phase==='idle'&&STORIES_VARIANTS.includes(e.variant)){s.variant=e.variant;s.revision=1;phase(s,'plan-talk');return true;}
 const meet={'find-storyteller':['storyteller-talk','yusrastoryteller'],'find-witness':['witness-talk','arwawitness'],'find-recorder':['recorder-talk','burhanrecorder']}[s.phase];
 if(e.type==='meet'&&meet&&e.person===meet[1]){phase(s,meet[0]);return true;}
 if(e.type==='meet'&&s.phase==='gathering'&&s.work.phase==='await-comparison'&&storiesAllArrived(s.work)&&e.person==='burhanrecorder'){phase(s,'comparison-talk');return true;}
 if(e.type==='meet'&&s.phase==='recording'&&s.work.phase==='return-report'&&storiesSame(s.work.actors.recorder,stations.recorder.report)&&e.person==='husamcirclehost'){phase(s,'report-talk');return true;}
 const c=bedouinStoriesConversation(s),result=applyNativeDialogue(s,e,c,{demo,task:'witness-account-ownership-and-correction'});
 if(result.changed){
  if(result.finished){s[c.stage]=true;if(c.id==='report')applyBedouinStoriesWorkEvent(s.work,{type:'report-record'});phase(s,c.after);}return true;
 }
 if(s.phase==='ready-to-gather'&&e.type==='start-accounts'&&s.agreed&&e.variant===s.variant){if(!applyBedouinStoriesWorkEvent(s.work,e))return false;phase(s,'gathering');return true;}
 if(['gathering','recording'].includes(s.phase)&&e.type!=='report-record'&&applyBedouinStoriesWorkEvent(s.work,e))return true;
 const r=bedouinStoriesReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&r&&r.models.includes(e.line)){s.readingModels[r.id]??=[];add(s.readingModels[r.id],e.line);return true;}
 if(e.type==='reading'&&s.reported&&r&&s.readingModels[r.id]?.length===2&&e.selected===r.answer){add(s.readings,r.id);return true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(STORIES_RETURNS,e.id)){add(s.returns,e.id);return true;}
 if(e.type==='rest'){s.rested=true;return true;}
 if(e.type==='discover'&&s.reported){s.discovery=true;return true;}
 if(e.type==='personal'&&s.reported&&['colour','material'].includes(e.id)){s.personal=e.id;return true;}
 if(e.type==='skip'&&demo){
  const target={plan:'find-storyteller',storyteller:'find-witness',witness:'find-recorder',recorder:'ready-to-gather',gather:'gathering',comparison:'recording',work:'recording',report:'reported',reading:'reported'}[e.id];
  if(!target||!Number.isSafeInteger(e.minute)||e.minute<0||s.practised.length||s.attempts.length)return false;
  if(s.variant===null){s.variant=STORIES_VARIANTS.includes(e.variant)?e.variant:'stripes';s.revision=1;}
  const order=Object.keys(counts),current=order.indexOf(s.phase),next=order.indexOf(target);
  if(current>next)return true;
  if(current<next){stages.forEach((key,i)=>{s[key]=i<counts[target];});phase(s,target);}
  const workTarget={gather:'await-comparison',comparison:'recording',work:'await-check',report:'reported',reading:'reported'}[e.id];
  const workOrder=['idle','gathering','await-comparison','recording','await-check','return-report','reported'];
  if(workTarget&&workOrder.indexOf(s.work.phase)<workOrder.indexOf(workTarget))s.work=bedouinStoriesDemoWork(s.variant,e.minute,workTarget);
  if(e.id==='reading'){
   const readings=bedouinStoriesReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));
  }
  return true;
 }
 return false;
}
export function validateBedouinStories(v,{demo=false}={}){
 if(v===undefined)return freshBedouinStories();
 const fail=()=>{throw new Error('This witness account is invalid. Your current game has not changed.');};
 if(!v||Object.keys(v).sort().join(',')!==Object.keys(freshBedouinStories()).sort().join(',')||!Object.hasOwn(counts,v.phase)||!Number.isSafeInteger(v.revision)||stages.some((k,i)=>typeof v[k]!=='boolean'||v[k]!== (i<counts[v.phase]))||['rested','discovery'].some(k=>typeof v[k]!=='boolean')||![null,'colour','material'].includes(v.personal))fail();
 if(v.phase==='idle'?v.variant!==null||v.revision!==0:!STORIES_VARIANTS.includes(v.variant)||v.revision!==1)fail();
 const work=validateBedouinStoriesWork(v.work);
 if(['idle','plan-talk','find-storyteller','storyteller-talk','find-witness','witness-talk','find-recorder','recorder-talk','ready-to-gather'].includes(v.phase)?work.phase!=='idle':work.phase==='idle'||work.variant!==v.variant)fail();
 if(v.phase==='gathering'&&!['gathering','await-comparison'].includes(work.phase)||v.phase==='comparison-talk'&&(work.phase!=='await-comparison'||!storiesAllArrived(work))||v.phase==='recording'&&!['await-comparison','recording','await-check','return-report'].includes(work.phase)||v.phase==='report-talk'&&(work.phase!=='return-report'||!storiesSame(work.actors.recorder,stations.recorder.report))||work.reported!==v.reported)fail();
 const phases=Object.keys(counts),allChoices=[...new Set(STORIES_VARIANTS.flatMap(variant=>phases.flatMap(phase=>bedouinStoriesConversation({variant,phase})?.turns.flatMap(t=>t.choices)||[])))];
 const dialogue=validateNativeDialogue(v,bedouinStoriesConversation(v),{demo,fail,allChoices,task:'witness-account-ownership-and-correction',specForAttempt:a=>bedouinStoriesConversation({variant:a?.variant,phase:a?.id+'-talk'}),attemptAllowed:a=>{
  if(a.variant!==v.variant||a.revision!==1)return false;
  const rank=phases.indexOf(a.id+'-talk');return rank>=0&&phases.indexOf(v.phase)>=rank&&(v.phase!==a.id+'-talk'||a.turn<v.turn||a.turn===v.turn&&!a.correct);
 }});
 if(v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions))fail();
 const readings=bedouinStoriesReadings(v),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(k=>!allowed.includes(k)))fail();return [...a];};
 const read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(STORIES_RETURNS));
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,readings.find(r=>r.id===id).models)]));
 if(!v.reported&&(read.length||returns.length||v.discovery||v.personal!==null||Object.keys(readingModels).length)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {phase:v.phase,variant:v.variant,revision:v.revision,work,...Object.fromEntries(stages.map(k=>[k,v[k]])),...dialogue,readingModels,readings:read,returns,rested:v.rested,discovery:v.discovery,personal:v.personal};
}
export function bedouinStoriesObjective(map,s,facts={}){
 if(!['storycircle','memorypath','storytellertent','recordtent','storyguestshelter','quietstorytent'].includes(map))return null;
 const text={idle:'Ask Husam in the story circle about the completed cloth work.','plan-talk':'Recall the cloth, then listen to its two witnesses.','find-storyteller':'Listen to Yusra inside the storyteller’s tent.','storyteller-talk':'Follow Yusra’s account. Her story belongs to her.','find-witness':'Ask Arwa inside the witnesses’ shelter about the same work.','witness-talk':'Clarify Arwa’s description of the material and placing.','find-recorder':'Take the complementary accounts to Burhan inside the record tent.','recorder-talk':'Explain the account owners and their shared event.','ready-to-gather':'Return to Husam so both witnesses and Burhan can meet.','comparison-talk':'Gently correct the draft colour while preserving both account owners.','report-talk':'Report the checked shared account to Husam.'};
 if(text[s.phase])return text[s.phase];
 if(s.phase==='gathering')return s.work.phase==='await-comparison'?'Both witnesses are here. Ask Burhan beside the shared table to compare their accounts.':'The witnesses and recorder are walking to the circle. Keep their doors and meeting squares clear.';
 if(s.phase==='recording')return s.work.phase==='await-check'?'Check the revised account on the circle table.':s.work.phase==='return-report'?'Meet Husam when Burhan reaches his separate reporting square.':'Burhan is arranging the corrected account. Two new clock minutes finish the record.';
 return s.readings.length<4?'Revisit the four supported account-owner, material, meaning and correction examples.':facts.campStoriesPassed?'Your account and trial are remembered. Return to the witnesses or the Weavers road.':'Practise the twenty account words, then return to Husam for the district trial.';
}
