
import {campaignCompletePocketReadBackup as predecessor} from './campaignCompletePocketPublicCodec.js';
import parentRegistry from './campaignCompleteCloudRegistry.json' with {type:'json'};
import {cloudContinuityDecode,cloudContinuityEncode,cloudContinuityJSON,cloudContinuityBound} from './cloudContinuityPolicy.js';
import {validateStoryConnection} from '../data/oasis/campaignCompleteStoryConnection.js';
const allowed=new Set([...parentRegistry.allowedSlices,'campaignCompletePocket','storyConnection','_persist']);
export function campaignCompleteStoryConnectionReadBackup(raw){
 cloudContinuityBound(raw,4194304);const input=cloudContinuityJSON(raw,4194304),data=cloudContinuityDecode(input.data);
 if((input.mode||'normal')!=='normal'||!data||typeof data!=='object'||Array.isArray(data)||Object.keys(data).some(k=>!allowed.has(k)))throw Error('A complete registered normal campaign backup is required.');
 const {storyConnection,...older}=data,parsed=predecessor(JSON.stringify({...input,data:cloudContinuityEncode(older)}));
 const leaf=validateStoryConnection(storyConnection,{mode:'normal',root:parsed.data});return{...parsed,data:{...parsed.data,storyConnection:leaf}};
}
export const campaignCompleteCloudValidatePublic=campaignCompleteStoryConnectionReadBackup;
