// Await each real asynchronous page read. No worker, game or clock is changed.
export const NATIVE_LIFECYCLE_AWAIT_TIMEOUT=60000;
export const NATIVE_LIFECYCLE_AWAIT_POLL=100;
export async function nativeLifecycleAwaitPoll(page,read,arg){
 let stopped=false,budgetTimer,pollTimer,wake;
 const timeout=new Promise((_,reject)=>{budgetTimer=setTimeout(()=>{stopped=true;wake?.();reject(Error('The actual native registration did not complete within 60000 milliseconds'));},NATIVE_LIFECYCLE_AWAIT_TIMEOUT);});
 const poll=async()=>{
  while(!stopped){
   const value=await page.evaluate(read,arg);
   if(stopped)break;
   if(value)return value;
   await new Promise(resolve=>{wake=resolve;pollTimer=setTimeout(resolve,NATIVE_LIFECYCLE_AWAIT_POLL);});
   wake=undefined;
  }
  throw Error('The actual native registration did not complete within 60000 milliseconds');
 };
 try{return await Promise.race([poll(),timeout]);}
 finally{stopped=true;clearTimeout(budgetTimer);clearTimeout(pollTimer);wake?.();}
}
