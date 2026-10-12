import fixed from './cloudContinuitySlices.json' with {type:'json'};
import {cloudContinuityNormal,cloudContinuityEncode,cloudContinuityJSON,cloudContinuityHash,cloudContinuityBound,cloudContinuityLimits as L} from './cloudContinuityPolicy.js';
import {CLOUD_SNAPSHOT_CONTINUATION_LIMITS as OLD,cloudSnapshotContinuationManifest as baseManifest,cloudSnapshotContinuationFields as fields,cloudSnapshotContinuationRequest as request,cloudSnapshotContinuationStable as stable} from './cloudSnapshotContinuationPolicy.js';
import {worldProgressMigrationPolicy as previous,worldProgressMigrationHistoricalProject} from './worldProgressMigrationPolicy.js';
import {worldProgressAfterEndingRead,worldProgressAfterEndingScope,worldProgressAfterEndingValidateData,worldProgressAfterEndingMarker,worldProgressAfterEndingPrepare} from './worldProgressAfterEndingCodec.js';
export {WORLD_PROGRESS_AFTER_ENDING_SCHEMAS} from './worldProgressAfterEndingSchemas.js';
export const WORLD_PROGRESS_AFTER_ENDING_LIMITS=Object.freeze({...OLD,version:2});
const secret=/^(?:__proto__|prototype|constructor|learnerVoice.*|learnerStudy.*|recordings?|recordingClips|clips|audioBytes|audioBlob|studyRecords|teacherClaims|humanAssessments|token|password|credentials)$/i;
function clean(value,tokens,path=[],depth=0){
  if(depth>60)throw Error('Complete snapshot nesting bound exceeded');
  if(value===null||typeof value==='string'||typeof value==='boolean'||typeof value==='number'&&Number.isFinite(value))return value;
  if(Array.isArray(value))return value.map((item,i)=>clean(item,tokens,[...path,i],depth+1));
  if(!value||typeof value!=='object'||Object.getPrototypeOf(value)!==Object.prototype)throw Error('Only plain complete progress can be carried');
  const next={};for(const[key,item]of Object.entries(value)){
    if(key==='_persist')continue;
    if(secret.test(key)&&!(key==='token'&&tokens.get([...path,key].join('.'))===item))throw Error('Recording, study and account secrets remain local');
    next[key]=clean(item,tokens,[...path,key],depth+1);
  }return next;
}
function gameTokens(journey){const tokens=new Map();function visit(value,path){if(Array.isArray(value))return value.forEach((v,i)=>visit(v,[...path,i]));if(value&&typeof value==='object')for(const[key,item]of Object.entries(value)){if(key==='token')tokens.set([...path,key].join('.'),item);else visit(item,[...path,key]);}}visit(journey,['oasisJourney']);return tokens;}

export async function createWorldProgressAfterEndingPolicy({schema,crypto=globalThis.crypto}={}){
  const scope=await worldProgressAfterEndingScope(schema,crypto);
  const validatePublicBackup=text=>{
    const{input,data}=worldProgressAfterEndingRead(text);
    if(input.worldProgressMigration?.format==='gogo-world-progress-after-ending'){
      worldProgressAfterEndingMarker(input,scope);worldProgressAfterEndingValidateData(data,scope);
    }else if(input.worldProgressMigration){previous.project(text);}
    else{
      try{worldProgressAfterEndingValidateData(data,scope);}
      catch(error){
        if(Object.hasOwn(data.oasisJourney||{},'palaceEnding')||Object.hasOwn(data,'continuingLife'))throw error;
        worldProgressMigrationHistoricalProject(text);
      }
    }
    return data;
  };
  const project=raw=>{
    const{input,data}=worldProgressAfterEndingRead(raw),marker=worldProgressAfterEndingMarker(input,scope);worldProgressAfterEndingValidateData(data,scope);
    const tokens=gameTokens(data.oasisJourney),next={};for(const[key,item]of Object.entries(data)){
      if(key==='_persist'||fixed.excluded.includes(key))continue;
      if(!scope.allowedSlices.includes(key))throw Error('Unknown meaningful progress slice: '+key);next[key]=clean(item,tokens,[key]);
    }
    const out={format:'gogo-arabic-save',mode:'normal',version:1,timestamp:input.timestamp,data:cloudContinuityEncode(next)};
    for(const key of['playerName','playerLevel','currentZone','playtime'])if(input[key]!==undefined)out[key]=clean(input[key],new Map());
    out.worldProgressMigration=marker;return cloudContinuityBound(JSON.stringify(out),L.localBytes);
  };
  const payload=text=>{const input=cloudContinuityJSON(text,L.localBytes);if(project(text)!==text)throw Error('Noncanonical complete ending snapshot bytes');return input;};
  const manifest=value=>{
    if(value?.version===1||value?.version===2&&value.progressSchema?.registrySHA256!==scope.registrySHA256)return previous.manifest(value);
    fields(value,['format','version','bytes','hash','chunks','progressSchema']);fields(value.progressSchema,['id','registrySHA256','sourceOnly']);
    if(value.format!=='gogo-world-progress-continuation'||value.version!==2||value.progressSchema.id!==scope.id||value.progressSchema.registrySHA256!==scope.registrySHA256||value.progressSchema.sourceOnly!==scope.sourceFixture)
      throw Error('The exact ending snapshot source/schema binding differs');
    const{progressSchema,...base}=value;baseManifest({...base,format:'gogo-snapshot-continuation',version:1});return value;
  };
  const plan=async(raw,{crypto=globalThis.crypto,mode='normal'}={})=>{
    cloudContinuityNormal(mode);const text=project(raw),bytes=new TextEncoder().encode(text),chunks=[];
    for(let start=0;start<bytes.length;start+=OLD.chunkBytes){const part=bytes.subarray(start,start+OLD.chunkBytes);let binary='';for(let i=0;i<part.length;i+=8192)binary+=String.fromCharCode(...part.subarray(i,i+8192));const data=btoa(binary),chunk={index:chunks.length,data,bytes:part.length,hash:await cloudContinuityHash(data,crypto)};cloudContinuityBound(JSON.stringify(chunk),L.payloadBytes);chunks.push(chunk);}
    const m={format:'gogo-world-progress-continuation',version:2,bytes:bytes.length,hash:await cloudContinuityHash(text,crypto),chunks:chunks.map(({index,bytes,hash})=>({index,bytes,hash})),progressSchema:{id:scope.id,registrySHA256:scope.registrySHA256,sourceOnly:scope.sourceFixture}};
    manifest(m);return{manifest:m,chunks};
  };
  const assemble=async(m,chunks,{crypto=globalThis.crypto}={})=>{
    manifest(m);if(m.version===1||m.progressSchema.registrySHA256!==scope.registrySHA256)return previous.assemble(m,chunks,{crypto});
    if(!Array.isArray(chunks)||chunks.length!==m.chunks.length||chunks.some(c=>!c))throw Error('Missing complete ending chunks');
    const bytes=new Uint8Array(m.bytes);let offset=0;
    for(let i=0;i<chunks.length;i++){const c=chunks[i],e=m.chunks[i];fields(c,['index','data','bytes','hash']);cloudContinuityBound(JSON.stringify(c),L.payloadBytes);
      if(c.index!==i||c.bytes!==e.bytes||c.hash!==e.hash||typeof c.data!=='string'||! /^[A-Za-z0-9+/]*={0,2}$/.test(c.data)||c.data.length%4||await cloudContinuityHash(c.data,crypto)!==c.hash)throw Error('Changed or reordered ending progress chunk');
      const part=Uint8Array.from(atob(c.data),v=>v.charCodeAt(0));if(part.length!==e.bytes)throw Error('Ending chunk decoded length differs');bytes.set(part,offset);offset+=part.length;
    }
    const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);if(await cloudContinuityHash(text,crypto)!==m.hash)throw Error('Complete ending checksum differs');payload(text);return text;
  };
  return Object.freeze({scope,project,payload,manifest,plan,assemble,fields,request,stable,limits:WORLD_PROGRESS_AFTER_ENDING_LIMITS,
    validatePublicBackup,prepare:(raw,options)=>worldProgressAfterEndingPrepare(raw,scope,{crypto,...options}),
    compare(raw){try{return project(raw);}catch(error){if(JSON.parse(raw).worldProgressMigration?.format==='gogo-world-progress-after-ending')throw error;try{return previous.project(raw);}catch{return worldProgressMigrationHistoricalProject(raw);}}}});
}
