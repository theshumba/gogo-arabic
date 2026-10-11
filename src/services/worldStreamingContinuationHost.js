import {createWorldStreamingPhaserLoader} from './worldStreamingPhaserLoader.js';
import {worldStreamingAbortable} from './worldStreamingAbort.js';
import {worldStreamingContinuationSelection} from './worldStreamingContinuationContracts.js';
import {worldStreamingNativeTextures} from './worldStreamingNative.js';
// One paused usable world plus one activity. Reuses its exact cache, transport, LoaderPlugin and cohort.
export function createWorldStreamingContinuationHost({host,world,selectActivity,canUse,context,timeoutMs=15000}) {
 for(const f of [selectActivity,canUse,context])if(typeof f!=='function')throw Error('Actual activity admission binding is missing');
 if(!host?.cache||!host.current||world.textures!==world.game.textures)throw Error('A usable owned world is required');
 const loader=createWorldStreamingPhaserLoader({scene:world,cache:host.cache,readBytes:host.readBytes,sourceCohort:host.sourceCohort,select:worldStreamingContinuationSelection});
 let revision=0,disposed=false,pending=null,current=null;
 const assert=(job)=>{if(disposed||job.revision!==revision||context()!==job.context||host.current!==job.world||host.generation()!==job.hostGeneration||!canUse(job.key,job.data,job.context))throw Error('Activity access or usable world changed');};
 const release=job=>{if(job.pin)host.cache.unpin(job.pin);host.cache.rollback(job.receipt?.addedKeys||[]);host.cache.trim(host.current?.receipt.keys||[]);};
 const api={
  get current(){return current;},
  waitIdle(){return pending?.done||Promise.resolve();},
  async enter(key,data,launch){
   if(disposed||pending||current||world.worldStreamingBusy||!canUse(key,data,context()))throw Error('Activity is unavailable or another activity owns the world');
   if(typeof launch!=='function')throw Error('Actual prepared scene launch is required');
   const job={key,data,context:context(),world:host.current,hostGeneration:host.generation(),revision:++revision,controller:new AbortController(),receipt:null,pin:null,stop:null};
   job.done=new Promise(resolve=>job.finish=resolve);pending=job; const timer=setTimeout(()=>job.controller.abort(),timeoutMs);
   const wait=p=>worldStreamingAbortable(p,job.controller.signal);
   try{
    const manifest=await wait(selectActivity(key,data,job.world.receipt));assert(job);
    job.receipt=await loader.prepare(manifest,{mapId:manifest.id.slice('continuation:'.length)},{signal:job.controller.signal});assert(job);
    job.pin=Symbol('continuation-activity');host.cache.pin(job.pin,job.receipt.keys);
    const ready=new Promise((resolve,reject)=>{
     const ticket={receipt:job.receipt,assertCurrent:()=>assert(job),ready(scene){try{assert(job);worldStreamingNativeTextures(scene.textures,job.receipt);resolve(scene);}catch(e){reject(e);}},fail:reject};
     // launch must return its exact stop/resume rollback even if create will fail asynchronously.
     job.stop=launch(ticket);if(typeof job.stop!=='function')reject(Error('Actual scene return binding is missing'));
    });
    job.scene=await wait(ready);assert(job);current=job;
    return {sceneReady:true,loaderComplete:job.receipt.loaderComplete,map:job.receipt.map,grantsLearning:false};
   }catch(error){job.controller.abort();loader.cancel();job.stop?.();release(job);throw error;}
   finally{clearTimeout(timer);pending=null;job.finish();}
  },
  assertCurrent(scene){if(!current||current.scene!==scene)throw Error('Activity does not own this scene');assert(current);},
  leave(scene){if(!current||current.scene!==scene)throw Error('Activity return does not own this scene');const old=current;current=null;revision++;old.stop();release(old);return old.world.receipt.map;},
  cancel(){revision++;pending?.controller.abort();loader.cancel();if(current){const old=current;current=null;old.stop();release(old);}},
  dispose(){disposed=true;api.cancel();},
 };
 const original={cancel:host.cancel,transition:host.transition,destroy:host.destroy};
 host.cancel=function(){api.cancel();return original.cancel.call(host);};
 host.transition=async function(scene,id,x,y){if(!host.canEnter(id,host.context()))throw Error('Actual world travel access is absent');if(current)api.leave(current.scene);return original.transition.call(host,scene,id,x,y);};
 host.destroy=async function(){api.dispose();await api.waitIdle();return original.destroy.call(host);};
 return api;
}
