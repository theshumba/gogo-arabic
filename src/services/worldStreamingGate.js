import { worldStreamingAbortable } from './worldStreamingAbort.js';
// No source fixtures award access. Host canEnter is the unchanged authoritative normal/demo rule.
export function createWorldStreamingGate({ loader,cache,selectManifest,describe,canEnter,context,draw,validate,commit,rollback,onStatus=()=>{} }) {
  let revision=0, pending=null,current=null,destroyed=false;
  const waitForCancel=async()=>{if(pending){pending.controller.abort();loader.cancel();await pending.done.catch(()=>{});}};
  return {
    current:()=>current,
    async cancel() {revision++;await waitForCancel();},
    async destroy() {destroyed=true;revision++;const done=waitForCancel();if(current){cache.unpin(current.token);current=null;}await done;cache.clear();},
    async enter(scene,id,position) {
      // Access precedes selection, requests, loader, output and scene changes.
      if(destroyed || !canEnter(id,context()))throw Error('This journey is not ready');
      if(scene.map && !current)throw Error('Existing place has no verified streaming receipt');
      const epoch=++revision;await waitForCancel();
      if(epoch!==revision || destroyed || !canEnter(id,context()))throw Error('Journey changed before media selection');
      const original={map:scene.map?.id,position:scene.walker?.position&&{...scene.walker.position},frozen:scene.frozen,context:context(),current};
      const token=Symbol('prepared-place'),controller=new AbortController();
      scene.worldStreamingResumeFrozen=original.frozen;scene.frozen=true;scene.worldStreamingBusy=true;onStatus({phase:'loading',map:id,previous:original.map});
      const job={controller,done:null};pending=job;
      job.done=(async()=>{
        let receipt=null,drawn=false,newPinned=false;
        try {
          const projected=describe(scene,id,position),m=await worldStreamingAbortable(selectManifest(id),controller.signal);
          receipt=await loader.prepare(m,{mapId:id,pictures:projected.pictures,models:[]},{signal:controller.signal});
          if(controller.signal.aborted || epoch!==revision || destroyed || !canEnter(id,context()) || context()!==original.context || scene.map?.id!==original.map || JSON.stringify(scene.walker?.position)!==JSON.stringify(original.position))throw Error('Journey or pose changed while media loaded');
          cache.pin(token,receipt.keys);newPinned=true;
          drawn=true;const outcome=draw(scene,id,position);validate(scene,receipt);
          // Commit is synchronous and host-controlled; media readiness cannot grant words/pages/ending.
          commit(scene,outcome);
          if(original.current)cache.unpin(original.current.token);
          current={token,keys:receipt.keys,map:id,position:{...scene.walker.position},receipt};
          cache.trim(receipt.keys);scene.frozen=scene.worldStreamingResumeFrozen ?? false;scene.worldStreamingBusy=false;
          onStatus({phase:'ready',map:id,loaderComplete:receipt.loaderComplete,nativeSceneReady:true});return receipt;
        } catch(error) {
          if(newPinned)cache.unpin(token);
          if(drawn && !destroyed) {
            // Original media remained pinned until successful commit. Rebuild the original safe place without save/ready effects.
            if(original.map)rollback(scene,original,original.current?.receipt);
            else {for(const d of scene.displays||[])d.destroy();scene.displays=[];scene.map=null;scene.walker=null;}
          }
          if(receipt)cache.rollback(receipt.addedKeys);
          scene.frozen=destroyed?true:(scene.worldStreamingResumeFrozen ?? false);scene.worldStreamingBusy=false;
          if(!destroyed)onStatus({phase:'failed',map:id,previous:original.map,message:error.message});throw error;
        } finally {if(pending===job)pending=null;}
      })();
      return job.done;
    }
  };
}
