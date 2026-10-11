import {worldStreamingContinuationLetter} from './worldStreamingContinuationContracts.js';
import {worldStreamingAbortable} from './worldStreamingAbort.js';
export function createWorldStreamingContinuationCalligraphy({loadPaths,canUse,context,timeoutMs=15000}){
 if([loadPaths,canUse,context].some(f=>typeof f!=='function'))throw Error('Actual calligraphy activity bindings are required');
 let generation=0,disposed=false,controller=null;
 const cancel=()=>{generation++;controller?.abort();};
 return {
  cancel,dispose(){disposed=true;cancel();},
  async prepare(id){
   if(disposed||!canUse(id,context()))throw Error('Tracing activity is not ready');
   cancel();const epoch=generation,stamp=context(),own=new AbortController();controller=own;
   const timer=setTimeout(()=>own.abort(),timeoutMs);
   try{
    const paths=await worldStreamingAbortable(loadPaths({signal:own.signal}),own.signal);
    if(disposed||epoch!==generation||stamp!==context()||!canUse(id,context()))throw Error('Tracing activity changed before entry');
    worldStreamingContinuationLetter(paths,id);
    return {letterId:id,paths,context:stamp,generation:epoch,sourceOnlyReady:true,imagesRequired:0,grantsLearning:false};
   }finally{clearTimeout(timer);if(controller===own)controller=null;}
  },
  assertCurrent(id,stamp,epoch=generation){if(disposed||epoch!==generation||stamp!==context()||!canUse(id,context()))throw Error('Tracing activity is no longer current');}
 };
}
