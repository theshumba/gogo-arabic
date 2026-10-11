import { learnerStudyJourneys, learnerStudyWord } from './learnerStudyRegistry.js';
export const LEARNER_STUDY_LIMITS=Object.freeze({sessions:64,bytes:2*1024*1024,sessionBytes:64*1024,events:256,assessments:12,
  tickGapMs:30000,idleMs:300000,readingCheckMs:900000,sessionMs:12*3600000});
export const LEARNER_STUDY_BUCKETS=['playing','reading','paused','hidden','away','uncertain'];
export const learnerStudyEmptyTimes=()=>Object.fromEntries(LEARNER_STUDY_BUCKETS.map(k=>[k,0]));
export const learnerStudyID=id=>typeof id==='string'&&/^[a-f0-9]{32}$/.test(id);
export const learnerStudyBytes=v=>new TextEncoder().encode(JSON.stringify(v)).byteLength;
export function learnerStudyValidate(s,mode) {
 const fail=()=>{throw Error('Invalid study record. Original game saves are unchanged.');};
 const keys='assessments,baseline,cefrOutcome,closed,cohort,droppedEvents,droppedOutcomes,events,id,mode,outcomes,source,speakingOutcome,startedAt,times,version';
 if(!s||Object.keys(s).sort().join()!==keys||s.version!==1||!['normal','demo'].includes(mode)||s.mode!==mode||!learnerStudyID(s.id)||
  !/^[a-f0-9]{64}$/.test(s.cohort)||!['participant-declared','automation','development','unclassified'].includes(s.source)||
  !Number.isFinite(s.startedAt)||s.startedAt<=0||![null,'user-stop','navigation','recovery','limit','erase'].includes(s.closed)||
  !s.times||Object.keys(s.times).sort().join()!==[...LEARNER_STUDY_BUCKETS].sort().join()||
  Object.values(s.times).some(n=>!Number.isSafeInteger(n)||n<0)||Object.values(s.times).reduce((n,x)=>n+x,0)>LEARNER_STUDY_LIMITS.sessionMs||
  !Array.isArray(s.events)||s.events.length>LEARNER_STUDY_LIMITS.events||!Number.isSafeInteger(s.droppedEvents)||s.droppedEvents<0||!Number.isSafeInteger(s.droppedOutcomes)||s.droppedOutcomes<0||
  !Array.isArray(s.outcomes)||s.outcomes.length>128||!Array.isArray(s.assessments)||s.assessments.length>LEARNER_STUDY_LIMITS.assessments||
  !Array.isArray(s.baseline)||s.baseline.some(id=>!learnerStudyJourneys[id])||new Set(s.baseline).size!==s.baseline.length||
  s.speakingOutcome!=='unassessed'||s.cefrOutcome!==null||learnerStudyBytes(s)>LEARNER_STUDY_LIMITS.sessionBytes)fail();
 for(const e of s.events)if(!e||Object.keys(e).sort().join()!=='elapsedMs,id,kind,modality'||!['taught','assisted','independent-source-attempt','delayed-source-recall','recorded-unassessed'].includes(e.kind)||
  !learnerStudyWord(e.id)||!['read','listen','recorded'].includes(e.modality)||!Number.isSafeInteger(e.elapsedMs)||e.elapsedMs<0)fail();
 for(const o of s.outcomes)if(!o||Object.keys(o).sort().join()!=='elapsedMs,id,kind,provenance,startObserved,times'||!learnerStudyJourneys[o.id]||!['first-observed','repeat-variation','existing-save-repeat'].includes(o.kind)||
  !o.times||Object.keys(o.times).sort().join()!==[...LEARNER_STUDY_BUCKETS].sort().join()||Object.values(o.times).some(n=>!Number.isSafeInteger(n)||n<0)||
  typeof o.startObserved!=='boolean'||!Number.isSafeInteger(o.elapsedMs)||o.elapsedMs<0||!['runtime-transition','source-fixture'].includes(o.provenance))fail();
 for(const a of s.assessments)learnerStudyValidateAssessment(a,s);
 return s;
}
export function learnerStudyValidateAssessment(a,s) {
 if(!a||Object.keys(a).sort().join()!=='cefr,humanConfirmed,id,journey,label,observation,observedDate,origin,prompt,qualifiedVerified,task'||s.source!=='participant-declared'||s.mode!=='normal'||a.origin!=='user-supplied-teacher-claim'||a.qualifiedVerified!==false||a.cefr!==null||
  !['new-prompt','retention'].includes(a.task)||!learnerStudyJourneys[a.journey]||!learnerStudyID(a.id)||
  typeof a.prompt!=='string'||a.prompt.trim().length<3||a.prompt.length>1000||
  typeof a.observation!=='string'||a.observation.trim().length<3||a.observation.length>1500||
  !['needs-support','independent-observed','not-assessed'].includes(a.label)||
  typeof a.observedDate!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(a.observedDate)||!Number.isFinite(Date.parse(a.observedDate))||new Date(a.observedDate).toISOString().slice(0,10)!==a.observedDate||
  a.humanConfirmed!==true)throw Error('A separately supplied teacher observation is required. Automated outcomes remain unassessed.');
 return a;
}
