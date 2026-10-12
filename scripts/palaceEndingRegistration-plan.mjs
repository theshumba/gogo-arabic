// Concrete source/media plan only. Genuine parents and the exact private compiled player remain required.
import {palaceEndingRegistrationPreflight} from './palaceEndingRegistration-preflight.mjs';
import {PALACE_ENDING_REGISTRATION_PROPOSAL as PROPOSAL,palaceEndingRegistrationJSON as json,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationSHA as sha} from './palaceEndingRegistration-io.mjs';
export async function palaceEndingRegistrationApplicationPlan({cohortFile,playerCohortFile}={}){
 const parents=[];for(const profile of ['reader','letters','beginner'])parents.push(await palaceEndingRegistrationPreflight({profile,cohortFile,playerCohortFile,phase:'before-application'}));
 const proposal=await json(PROPOSAL),media=await json('.local/palaceEndingRegistration/media-v1/media-candidates.json');
 return{sourceOnly:true,proposal:PROPOSAL,proposalSHA256:sha(await bytes(PROPOSAL)),parents:parents.map(row=>({cohortSHA256:row.cohortSHA256,stateSHA256:row.stateSHA256,resultSHA256:row.resultSHA256,backupSHA256:row.backupSHA256})),sourceRows:proposal.applicationRows,mediaRows:media.rows,requiredCounts:{places:300,cast:286,definitions:818,trials:56},newDefinitions:0,newTrials:0,newPages:0,newLearningStrength:0,actualApply:false,actualBuild:false,actualBrowser:false,actualPlayerAcceptance:false,published:false};
}
