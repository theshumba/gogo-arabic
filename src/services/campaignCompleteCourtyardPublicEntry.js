
import {campaignCompleteStoryConnectionReadBackup as predecessor} from './campaignCompleteStoryConnectionPublicCodec.js';
import {cloudContinuityDecode,cloudContinuityEncode,cloudContinuityJSON,cloudContinuityBound} from './cloudContinuityPolicy.js';
import {courtyardCampaignApplySave} from './courtyardCampaignIntegration.js';
export function campaignCompleteCourtyardReadBackup(raw){
 cloudContinuityBound(raw,4194304);const input=cloudContinuityJSON(raw,4194304),data=cloudContinuityDecode(input.data);
 if((input.mode||'normal')!=='normal'||!data||typeof data!=='object'||Array.isArray(data))throw Error('A normal campaign backup is required.');
 if(!Object.prototype.hasOwnProperty.call(data,'courtyardCampaign'))return predecessor(raw);
 const {courtyardCampaign,...older}=data,base=predecessor(JSON.stringify({...input,data:cloudContinuityEncode(older)})),root={...base.data,courtyardCampaign};
 courtyardCampaignApplySave(root,'normal');return {...base,data:root};
}
export const campaignCompleteCloudValidatePublic=campaignCompleteCourtyardReadBackup;
