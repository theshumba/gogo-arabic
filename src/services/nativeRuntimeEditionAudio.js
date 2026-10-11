import {worldContentPacksVerifyManifest} from './worldContentPacksManifest.js';
import { createWorldContentPacksAudio } from './worldContentPacksLoader.js';
// Missing online bridge only: the frozen byte reader verifies bytes; frozen Models owns scope.
// No timers produce successful model-end evidence. Offline playback uses actual completed packs.
export function createNativeRuntimeEditionAudio({ storage, readBytes, sourceCohort, offline,
  createAudio = url => new Audio(url), urls = URL }) {
  const packed = createWorldContentPacksAudio({storage,sourceCohort,createAudio});
  let epoch=0, controller=null, cancel=null;
  const stop=()=>{epoch++;controller?.abort();controller=null;cancel?.();cancel=null;packed.stop();};
  return {stop, async play(manifest,id) {
    stop();const own=epoch;
    manifest=await worldContentPacksVerifyManifest(manifest,manifest.version);
    if(manifest.sourceCohort!==sourceCohort)throw Error("Teaching edition changed");
    if(own!==epoch)throw Error("Playback stopped");
    const row=manifest.models.find(r=>r.id===id);if(!row)throw Error('Canonical model is not selected');
    const pack=(await storage.read()).packs[manifest.id];
    if(offline() || [pack?.active,pack?.previous].some(e=>e?.version===manifest.version)) {
      if(own!==epoch)throw Error('Playback stopped');return packed.play(manifest,id);
    }
    if(own!==epoch)throw Error('Playback stopped');
    controller=new AbortController();const asset=manifest.assets.find(a=>a.path===row.path);
    const bytes=await readBytes(asset,{manifest,signal:controller.signal});
    if(own!==epoch)throw Error('Playback stopped');
    const url=urls.createObjectURL(new Blob([bytes],{type:row.path.endsWith('.wav')?'audio/wav':'audio/mpeg'}));
    return new Promise((resolve,reject)=>{
      let audio, finished=false;
      const finish=error=>{if(finished)return;finished=true; if(audio){audio.onended=null;audio.onerror=null;}
        urls.revokeObjectURL(url);if(own===epoch){cancel=null;controller=null;} error?reject(error):resolve();};
      try {
        audio=createAudio(url);cancel=()=>{audio.pause();finish(Error('Playback stopped'));};
        audio.onended=()=>finish();audio.onerror=()=>finish(Error('The model voice could not play'));
        Promise.resolve(audio.play()).catch(()=>finish(Error('Try Hear again')));
      } catch(error) {finish(error);}
    });
  }};
}
