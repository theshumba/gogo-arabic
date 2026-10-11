import { cloudContinuityPush, cloudContinuityHash, cloudContinuityAccount, cloudContinuityRemote } from '../../../src/services/cloudContinuityPolicy.js';
import { webcrypto } from 'node:crypto';
// Durable adapter contract: read(account, slot), list(account), compareAndSwap(account,slot,expectedRevision,next).
// compareAndSwap must atomically create iff absent at revision 0, or replace iff the exact revision matches.
// It must enforce the unique account/slot key. No in-memory adapter is supplied for production.
export function cloudContinuityBackend({repository,validateSave,now=()=>Date.now(),crypto=webcrypto}){
 if(!repository||typeof repository.compareAndSwap!=='function'||typeof validateSave!=='function')throw Error('A durable atomic repository and reviewed save validator are required.');
 const remote=r=>({account:r.account,slot:r.slot,revision:r.revision,payload:r.payload,hash:r.hash,sourceCohort:r.sourceCohort,lastSyncedAt:r.lastSyncedAt});
 const error=(status,message,data)=>({status,body:{success:false,message,...(data?{data}: {})}});
 async function push(account,request){
  cloudContinuityAccount(account);cloudContinuityPush(request);if(request.account!==account)return error(403,'The signed-in account changed.');
  validateSave(request.payload);if(await cloudContinuityHash(request.payload,crypto)!==request.hash)return error(400,'Upload hash mismatch.');
  const fingerprint=await cloudContinuityHash(JSON.stringify(request),crypto);
  for(let attempt=0;attempt<3;attempt++){
   const current=await repository.read(account,request.slot);
   if(current){await cloudContinuityRemote(remote(current),account,crypto);const replay=current.receipts?.find(r=>r.id===request.requestID);if(replay){if(replay.fingerprint!==fingerprint)return error(409,'Request ID was reused with different bytes.',remote(current));if(replay.revision!==current.revision)return error(409,'A later cloud snapshot exists. Compare both saves.',remote(current));return {status:200,body:{success:true,data:remote(current)}};}}
   if((current?.revision||0)!==request.baseRevision)return error(409,'The cloud save changed. Choose which snapshot to keep.',current?remote(current):undefined);
   const revision=request.baseRevision+1;if(!Number.isSafeInteger(revision))return error(400,'Cloud revision limit reached.');
   const next={account,slot:request.slot,revision,payload:request.payload,hash:request.hash,sourceCohort:request.sourceCohort,lastSyncedAt:now(),receipts:[...(current?.receipts||[]).slice(-15),{id:request.requestID,fingerprint,revision}]};
   if(await repository.compareAndSwap(account,request.slot,request.baseRevision,next))return {status:200,body:{success:true,data:remote(next)}};
  }
  return error(503,'Cloud contention. Keep the same queued request and retry later.');
 }
 async function pull(account,{metadataOnly=false}={}){cloudContinuityAccount(account);const rows=await repository.list(account);if(!Array.isArray(rows)||rows.length>3)throw Error('Durable cloud repository violated the three-slot bound.');const seen=new Set(),data=[];for(const r of rows){const x=await cloudContinuityRemote(remote(r),account,crypto);if(seen.has(x.slot))throw Error('Duplicate durable cloud slot.');seen.add(x.slot);if(metadataOnly){const{payload,...meta}=x;data.push(meta);}else data.push(x);}return {status:200,body:{success:true,account,data}};}
 return {push,pull};
}
// Existing Express-compatible middleware callbacks, no listener or network is created here.
export function cloudContinuityHandlers(backend){
 const send=(res,r)=>res.status(r.status).json(r.body);
 return {push:async(req,res,next)=>{try{send(res,await backend.push(String(req.userId),req.body));}catch(e){if(/Invalid|upload|cloud|save|snapshot|record|bytes|account|revision|Local/i.test(e.message))res.status(400).json({success:false,message:e.message});else next(e);}},pull:async(req,res,next)=>{try{send(res,await backend.pull(String(req.userId)));}catch(e){next(e);}},list:async(req,res,next)=>{try{send(res,await backend.pull(String(req.userId),{metadataOnly:true}));}catch(e){next(e);}}};
}
