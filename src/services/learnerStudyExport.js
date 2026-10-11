import { learnerStudyValidate, learnerStudyBytes, LEARNER_STUDY_LIMITS as L } from './learnerStudyState.js';
export function learnerStudyExport(rows,mode){
 if(rows.length>L.sessions||new Set(rows.map(r=>r.id)).size!==rows.length||rows.some(r=>learnerStudyValidate(r,mode)!==r)||rows.reduce((n,r)=>n+learnerStudyBytes(r),0)>L.bytes)throw Error('Study export exceeds its bounded records.');
 return JSON.stringify({format:'gogo-learnerStudy-v1',mode,localOnly:true,records:rows,
  limits:'Monotonic document observations, participant source labels and source-cohort pins. No actual human attention, spoken competence, native review, teacher qualification or CEFR certificate is inferred. Visible reading time is not reading comprehension. Sessions are separate and overlapping documents must not be summed as a single learner.',
  pending:['new-prompt teacher assessment','later retention assessment','qualified review','real device/player acceptance']},null,2);
}
