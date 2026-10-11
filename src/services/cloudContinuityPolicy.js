import slices from './cloudContinuitySlices.json' with {type:'json'};
export const cloudContinuityLimits = Object.freeze({payloadBytes:256*1024,localBytes:4*1024*1024,dbBytes:16*1024*1024,accounts:2,slots:3,retries:8,leaseMs:30000,requestMs:15000});
export const cloudContinuityBytes = text => new TextEncoder().encode(text).length;
export function cloudContinuityNormal(mode){if(mode!=='normal')throw Error('Cloud continuity is unavailable in the demo. Local demo backups still work.');}
export function cloudContinuityAccount(id){if(typeof id!=='string'||! /^[a-f0-9]{24}$/.test(id))throw Error('Verify the signed-in account first.');return id;}
export function cloudContinuitySlot(n){if(!Number.isInteger(n)||n<1||n>3)throw Error('Choose save slot 1, 2 or 3.');return n;}
export function cloudContinuityBound(text,max){if(typeof text!=='string'||cloudContinuityBytes(text)>max)throw Error('This record is too large for cloud continuity. Keep a local backup.');return text;}
export function cloudContinuityJSON(text,max=cloudContinuityLimits.payloadBytes){cloudContinuityBound(text,max);let x;try{x=JSON.parse(text);}catch{throw Error('The cloud record is not valid JSON.');}return x;}
const privateKey=/^(?:__proto__|prototype|constructor|learnerVoice.*|learnerStudy.*|recordings?|recordingClips|clips|audioBytes|audioBlob|studyRecords|teacherClaims|humanAssessments|token|password|credentials)$/i;
export function cloudContinuityClean(value,depth=0){
 if(depth>60)throw Error('The save is nested too deeply.');
 if(value===null||typeof value==='string'||typeof value==='boolean')return value;
 if(typeof value==='number'&&Number.isFinite(value))return value;
 if(Array.isArray(value))return value.map(v=>cloudContinuityClean(v,depth+1));
 if(!value||typeof value!=='object'||Object.getPrototypeOf(value)!==Object.prototype)throw Error('Only plain game records can be uploaded.');
 const out={};for(const[k,v]of Object.entries(value)){if(privateKey.test(k))throw Error('Local recording, study or account secrets cannot enter a cloud snapshot.');if(k==='_persist')continue;out[k]=cloudContinuityClean(v,depth+1);}return out;
}
export function cloudContinuityEncode(data){const bytes=new TextEncoder().encode(JSON.stringify(data));let binary='';for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(binary);}
export function cloudContinuityDecode(data){if(typeof data!=='string'||!/^[A-Za-z0-9+/]*={0,2}$/.test(data)||data.length%4)throw Error('Invalid encoded cloud save.');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(data),c=>c.charCodeAt(0))));}
export function cloudContinuityProject(raw){
 const input=cloudContinuityJSON(raw,cloudContinuityLimits.localBytes);
 if((input.mode||'normal')!=='normal'||input.version!==1||typeof input.data!=='string'||!Number.isFinite(input.timestamp)||input.timestamp<0)throw Error('Cloud continuity requires a supported normal save.');
 const decoded=cloudContinuityDecode(input.data), data={};if(!decoded||Array.isArray(decoded)||typeof decoded!=='object')throw Error('The save has no game record.');
 for(const[k,v]of Object.entries(decoded)){if(k==='_persist'||slices.excluded.includes(k))continue;if(!slices.allowed.includes(k))throw Error('An unfamiliar save slice needs a reviewed cloud policy: '+k);data[k]=cloudContinuityClean(v);}
 const payload={format:'gogo-arabic-save',mode:'normal',version:1,timestamp:input.timestamp,data:cloudContinuityEncode(data)};
 for(const k of ['playerName','playerLevel','currentZone','playtime'])if(input[k]!==undefined)payload[k]=cloudContinuityClean(input[k]);
 const text=JSON.stringify(payload);cloudContinuityBound(text,cloudContinuityLimits.payloadBytes);return text;
}
export function cloudContinuityPayload(text){const x=cloudContinuityJSON(text);if(x.format!=='gogo-arabic-save')throw Error('Unrecognized cloud backup.');const projected=cloudContinuityProject(text);if(projected!==text)throw Error('Cloud backup contains unsupported fields or noncanonical bytes.');return x;}
export async function cloudContinuityHash(text,crypto=globalThis.crypto){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))].map(n=>n.toString(16).padStart(2,'0')).join('');}
export function cloudContinuityID(crypto=globalThis.crypto){return [...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');}
export function cloudContinuityPush(row){
 const fields=['account','slot','requestID','baseRevision','payload','hash','sourceCohort'];if(!row||Object.keys(row).sort().join()!==fields.sort().join())throw Error('Invalid cloud request fields.');
 cloudContinuityAccount(row.account);cloudContinuitySlot(row.slot);if(!/^[a-f0-9]{32}$/.test(row.requestID)||! /^[a-f0-9]{64}$/.test(row.hash)||! /^[a-f0-9]{64}$/.test(row.sourceCohort)||!Number.isSafeInteger(row.baseRevision)||row.baseRevision<0)throw Error('Invalid cloud revision or receipt.');cloudContinuityPayload(row.payload);return row;
}
export async function cloudContinuityRemote(row,account,crypto){
 if(!row||row.account!==account||Object.keys(row).sort().join()!==['account','slot','revision','payload','hash','sourceCohort','lastSyncedAt'].sort().join())throw Error('The cloud response belongs to another account or contract.');
 cloudContinuityAccount(account);cloudContinuitySlot(row.slot);if(!Number.isSafeInteger(row.revision)||row.revision<1||!Number.isFinite(row.lastSyncedAt)||row.lastSyncedAt<0||! /^[a-f0-9]{64}$/.test(row.sourceCohort))throw Error('Invalid cloud metadata.');cloudContinuityPayload(row.payload);if(await cloudContinuityHash(row.payload,crypto)!==row.hash)throw Error('Cloud bytes do not match their receipt.');return row;
}
