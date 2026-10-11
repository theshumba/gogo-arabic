import {worldContentPacksCanonicalModelID} from './worldContentPacksManifest.js';
// Bound an existing real-ended player. Timeouts/cancel always reject and never grant heard evidence.
export function createWorldStreamingIntegrationAudio({audio,models,timeoutMs=60000,target=globalThis.document,onStop=()=>{}}){
 if(!audio?.play||!audio?.stop||timeoutMs<1||timeoutMs>120000)throw Error('Existing canonical model player required');let epoch=0,closed=false,timer=null,rejectDeadline=null,active=null;
 const stop=()=>{epoch++;clearTimeout(timer);timer=null;audio.stop();onStop();rejectDeadline?.(Error('Current model cancelled'));rejectDeadline=null;active=null;};
 const hidden=()=>{if(target.hidden)stop();};target?.addEventListener('visibilitychange',hidden);
 return {stop,inspect:()=>({closed,activeModel:active,deadlineActive:timer!==null}),
  async play(id){id=worldContentPacksCanonicalModelID(id);if(closed||!models[id]||models[id].bytes>16*1024*1024)throw Error('Canonical current model is unavailable');stop();const generation=epoch;active=id;
   const deadline=new Promise((_,reject)=>{rejectDeadline=reject;timer=setTimeout(()=>{audio.stop();onStop();active=null;reject(Error('The model did not end. Try Hear again.'));},timeoutMs);});
   try{await Promise.race([audio.play(id),deadline]);if(closed||generation!==epoch||target?.hidden)throw Error('Learning moment changed before the model ended');}
   finally{if(generation===epoch){clearTimeout(timer);timer=null;rejectDeadline=null;active=null;}}},
  dispose(){if(closed)return;closed=true;stop();target?.removeEventListener('visibilitychange',hidden);}};
}
