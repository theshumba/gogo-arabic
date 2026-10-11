import { learnerStudyClock } from './learnerStudyClock.js';
import { learnerStudyJourneys, learnerStudyPassed, learnerStudyWord } from './learnerStudyRegistry.js';
import { LEARNER_STUDY_LIMITS as L, learnerStudyValidateAssessment } from './learnerStudyState.js';
export function learnerStudySource({development=false,automation=false,participantDeclared=false}) {
 return automation?'automation':development?'development':participantDeclared?'participant-declared':'unclassified';
}
export function learnerStudyCapture({mode,cohort,id,now,wallNow,source,state,provenance='runtime-transition'}) {
 const clock=learnerStudyClock(now),starts=new Map(),seen=new Set();let closed=false;
 const row={version:1,id,mode,cohort,source,startedAt:wallNow(),closed:null,times:clock.snapshot(),
  baseline:Object.keys(learnerStudyJourneys).filter(id=>learnerStudyPassed(state?.opening,id)),events:[],droppedEvents:0,droppedOutcomes:0,outcomes:[],assessments:[],speakingOutcome:'unassessed',cefrOutcome:null};
 const elapsed=()=>Object.values(clock.snapshot()).reduce((n,x)=>n+x,0);
 const event=e=>{if(row.events.length>=L.events){row.droppedEvents++;return;}row.events.push({...e,elapsedMs:elapsed()});};
 return {
  tick(){if(closed)return row;const result=clock.tick();row.times=result.times;if(result.fault&&result.fault.includes('limit'))this.close('limit');return row;},
  flags(change){if(!closed)clock.set(change);},input(){if(!closed)clock.input();},
  observe(before,after,action){
   if(closed)return;
   if(['save/load','persist/REHYDRATE','persist/PURGE'].includes(action.type)){this.close('recovery');return;}
   this.tick();
   if(mode==='demo')return; // Demo time is captured, demo skips are never normal outcomes or learning.
   const b=before.opening||{},a=after.opening||{};
   for(const id of Object.keys(learnerStudyJourneys)) {
    const old=before.oasisJourney?.[id],next=after.oasisJourney?.[id];
    if(old?.phase==='idle'&&next?.phase&&next.phase!=='idle'&&!learnerStudyPassed(b,id))starts.set(id,clock.snapshot());
   }
   if(action.type==='opening/answerOpeningTrial'&&a.trial?.status==='passed'&&b.trial?.status==='active'&&
     a.trial.id===b.trial.id&&a.trial.index===a.trial.words.length&&a.trial.missed?.length===0&&learnerStudyPassed(a,a.trial.district)) {
    const id=a.trial.district;
    const current=clock.snapshot(),start=starts.get(id);
    const times=Object.fromEntries(Object.entries(current).map(([k,v])=>[k,v-(start?.[k]||0)]));
    if(row.outcomes.length<128)row.outcomes.push({times,id,kind:row.baseline.includes(id)?'existing-save-repeat':seen.has(id)?'repeat-variation':'first-observed',startObserved:starts.has(id),elapsedMs:elapsed(),provenance});else row.droppedOutcomes++;
    seen.add(id);starts.delete(id);
   }
   // Actual source evidence categories are preserved. They never create or change learning evidence.
   if(!action.type.startsWith('opening/'))return;
   const id=action.payload?.id;if(!learnerStudyWord(id))return;
   const old=b.words?.[id]||{},next=a.words?.[id]||{};
   for(const modality of ['read','listen']) {
    const x=old.modalities?.[modality]||{},y=next.modalities?.[modality]||{};
    if(!x.taughtAt&&y.taughtAt)event({id,modality,kind:'taught'});
    if((y.assisted||0)>(x.assisted||0))event({id,modality,kind:'assisted'});
    if((y.independent||0)>(x.independent||0))event({id,modality,kind:'independent-source-attempt'});
    if(y.delayedRecallAt&&y.delayedRecallAt!==x.delayedRecallAt)event({id,modality,kind:'delayed-source-recall'});
   }
   if(next.recordedAt&&next.recordedAt!==old.recordedAt)event({id,modality:'recorded',kind:'recorded-unassessed'});
  },
  assessment(a){if(closed||row.assessments.length>=L.assessments)throw Error('Study is stopped or its observation limit is reached.');learnerStudyValidateAssessment(a,row);row.assessments.push({...a});},
  close(reason='user-stop'){if(!closed){row.times=clock.tick().times;closed=true;row.closed=reason;}return row;},
  snapshot(){this.tick();return structuredClone(row);},
 };
}
