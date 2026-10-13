
import {readBackup as actualReadBackup} from './campaignCompleteCloudPublicCodec.js';
import {campaignCompleteCloudValidatePublic} from './campaignCompleteCloudPolicy.js';
import {campaignCompletePocketValidateRoot} from './campaignCompletePocketState.js';
export function campaignCompletePocketReadBackup(text){const parsed=actualReadBackup(text);campaignCompleteCloudValidatePublic(text);campaignCompletePocketValidateRoot(parsed.data);return parsed;}
export const campaignCompletePocketValidatePublic=campaignCompletePocketReadBackup;
