export function campaignCompleteStoryConnectionContinuityTemplates(){return{
'src/services/campaignCompleteStoryConnectionPublicCodec.js':String.raw`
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
`,
'src/services/campaignCompleteStoryConnectionCloudPolicy.js':String.raw`
import registry from './campaignCompleteStoryConnectionCloudRegistry.json' with {type:'json'};
import {campaignCompleteCloudPolicy as parent} from './campaignCompletePocketCloudPolicy.js';
import {cloudContinuityNormal,cloudContinuityDecode,cloudContinuityEncode,cloudContinuityJSON,cloudContinuityBound,cloudContinuityHash} from './cloudContinuityPolicy.js';
import {campaignCompleteStoryConnectionReadBackup} from './campaignCompleteStoryConnectionPublicCodec.js';
import {validateStoryConnection} from '../data/oasis/campaignCompleteStoryConnection.js';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
export const CAMPAIGN_COMPLETE_CLOUD_REGISTRY=freeze(registry),CLOUD_SNAPSHOT_CONTINUATION_LIMITS=Object.freeze({...parent.limits,version:5});
function project(raw,{mode='normal'}={}){cloudContinuityNormal(mode);const input=cloudContinuityJSON(raw,parent.limits.localBytes),data=cloudContinuityDecode(input.data);campaignCompleteStoryConnectionReadBackup(raw);const {storyConnection,...older}=data,base=JSON.parse(parent.project(JSON.stringify({...input,data:cloudContinuityEncode(older)}))),native=cloudContinuityDecode(base.data),leaf=validateStoryConnection(storyConnection,{mode:'normal',root:native});const text=JSON.stringify({...base,data:cloudContinuityEncode({...native,storyConnection:leaf})});cloudContinuityBound(text,parent.limits.localBytes);campaignCompleteStoryConnectionReadBackup(text);return text;}
function payload(text){const x=cloudContinuityJSON(text,parent.limits.localBytes);if(project(text)!==text)throw Error('Noncanonical complete Story and Pocket snapshot bytes');return x;}
function manifest(m){if(m?.version<5)return parent.manifest(m);parent.fields(m,['format','version','bytes','hash','chunks','progressSchema']);parent.fields(m.progressSchema,['id','registrySHA256','sourceOnly']);if(m.format!=='gogo-campaign-story-pocket-continuation'||m.version!==5||m.progressSchema.id!==registry.id||m.progressSchema.registrySHA256!==registry.fingerprint||m.progressSchema.sourceOnly!==false)throw Error('Story whole-save source binding differs');const {progressSchema,...native}=m;parent.manifest({...native,format:'gogo-snapshot-continuation',version:1});return m;}
async function plan(raw,{crypto=globalThis.crypto,mode='normal'}={}){cloudContinuityNormal(mode);const text=project(raw,{mode}),bytes=new TextEncoder().encode(text),chunks=[];for(let i=0;i<bytes.length;i+=65536){const part=bytes.subarray(i,i+65536);let binary='';for(let j=0;j<part.length;j+=8192)binary+=String.fromCharCode(...part.subarray(j,j+8192));const data=btoa(binary),c={index:chunks.length,data,bytes:part.length,hash:await cloudContinuityHash(data,crypto)};cloudContinuityBound(JSON.stringify(c),parent.limits.payloadBytes);chunks.push(c);}const m={format:'gogo-campaign-story-pocket-continuation',version:5,bytes:bytes.length,hash:await cloudContinuityHash(text,crypto),chunks:chunks.map(c=>({index:c.index,bytes:c.bytes,hash:c.hash})),progressSchema:{id:registry.id,registrySHA256:registry.fingerprint,sourceOnly:false}};manifest(m);return{manifest:m,chunks};}
async function assemble(m,chunks,{crypto=globalThis.crypto}={}){manifest(m);if(m.version<5)return parent.assemble(m,chunks,{crypto});if(!Array.isArray(chunks)||chunks.length!==m.chunks.length||chunks.some(c=>!c))throw Error('Missing whole Story and Pocket chunks');const bytes=new Uint8Array(m.bytes);let offset=0;for(let i=0;i<chunks.length;i++){const c=chunks[i],e=m.chunks[i];parent.fields(c,['index','data','bytes','hash']);cloudContinuityBound(JSON.stringify(c),parent.limits.payloadBytes);if(c.index!==i||c.bytes!==e.bytes||c.hash!==e.hash||typeof c.data!=='string'||! /^[A-Za-z0-9+/]*={0,2}$/.test(c.data)||c.data.length%4||await cloudContinuityHash(c.data,crypto)!==c.hash)throw Error('Changed or reordered whole Story chunk');const part=Uint8Array.from(atob(c.data),v=>v.charCodeAt(0));if(part.length!==e.bytes)throw Error('Decoded Story chunk differs');bytes.set(part,offset);offset+=part.length;}const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);if(await cloudContinuityHash(text,crypto)!==m.hash)throw Error('Whole Story and Pocket checksum differs');payload(text);return text;}
export const campaignCompleteCloudValidatePublic=campaignCompleteStoryConnectionReadBackup;
const hasStory=raw=>{const input=cloudContinuityJSON(raw,parent.limits.localBytes),data=cloudContinuityDecode(input.data);return Boolean(data&&Object.prototype.hasOwnProperty.call(data,'storyConnection'));};
export const campaignCompleteCloudValidateHistoricalPublic=raw=>{if(hasStory(raw))return campaignCompleteStoryConnectionReadBackup(raw);try{return parent.validatePublic(raw);}catch{return parent.validateHistoricalPublic(raw);}};
export const campaignCompleteCloudPolicy=Object.freeze({...parent,scope:Object.freeze({id:registry.id}),registryFingerprint:registry.fingerprint,registryFingerprints:Object.freeze({4:registry.parentRegistry.fingerprint,5:registry.fingerprint}),project,payload,manifest,plan,assemble,limits:CLOUD_SNAPSHOT_CONTINUATION_LIMITS,validatePublic:campaignCompleteStoryConnectionReadBackup,validateHistoricalPublic:campaignCompleteCloudValidateHistoricalPublic,historicalProject:raw=>{if(hasStory(raw))return project(raw);try{return parent.project(raw);}catch{return parent.historicalProject(raw);}}});
export const cloudSnapshotContinuationFields=parent.fields,cloudSnapshotContinuationStable=parent.stable;
`,
};}
