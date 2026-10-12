// Observe the application's real registration. No registration, worker or save is initiated.
import assert from 'node:assert/strict';
export async function nativeUpdateSettlementObserveRegistration(page,{baseURL}){
 const base=new URL(baseURL);assert(/^https?:$/.test(base.protocol)&&base.pathname.endsWith('/')&&!base.search&&!base.hash);
 await page.addInitScript(({baseURL})=>{
  const base=new URL(baseURL),serviceWorker=navigator.serviceWorker,key='__NATIVE_UPDATE_SETTLEMENT_OBSERVATION__';
  if(location.origin!==base.origin||!serviceWorker)return;
  if(window[key])throw Error('Native update registration observation was installed twice');
  const original=serviceWorker.register;
  if(typeof original!=='function')return;
  const observed={schema:1,baseURL:base.href,timeOrigin:performance.timeOrigin,started:0,pending:0,completed:0,lastError:null,lastCompletedAt:null};
  Object.defineProperty(window,key,{value:observed,configurable:false,writable:false});
  serviceWorker.register=function(...args){
   let matches=false;try{matches=new URL(args[0],location.href).href===new URL('sw.js',base).href;}catch{}
   if(!matches)return Reflect.apply(original,this,args);
   observed.started++;observed.pending++;
   let promise;try{promise=Reflect.apply(original,this,args);}catch(error){observed.pending--;observed.lastError=String(error);throw error;}
   // Preserve the original native promise and rejection for its actual caller.
   promise.then(()=>{observed.pending--;observed.completed++;observed.lastCompletedAt=performance.now();},error=>{observed.pending--;observed.lastError=String(error);});
   return promise;
  };
 },{baseURL:base.href});
}
export async function nativeUpdateSettlementLifecycle(page,baseURL,{wait=false}={}){
 const read=async({baseURL,requireComplete=false})=>{
  const base=new URL(baseURL),observed=window.__NATIVE_UPDATE_SETTLEMENT_OBSERVATION__;
  if(location.origin!==base.origin)throw Error('The native settlement document is outside the pinned application');
  if(observed?.lastError)throw Error('The actual application registration failed: '+observed.lastError);
  const registration=await navigator.serviceWorker?.getRegistration(base.href),describe=value=>value?{scriptURL:value.scriptURL,state:value.state}:null;
  const current=describe(navigator.serviceWorker?.controller),active=describe(registration?.active),waiting=describe(registration?.waiting),installing=describe(registration?.installing),scriptURL=new URL('sw.js',base).href;
  if(registration&&registration.scope!==base.href)throw Error('The actual native registration scope changed');
  for(const worker of [current,active,waiting,installing])if(worker&&worker.scriptURL!==scriptURL)throw Error('The actual native registration has another worker script');
  if(installing?.state==='redundant')throw Error('The actual native installation became redundant');
  const complete=Boolean(observed?.schema===1&&observed.baseURL===base.href&&observed.timeOrigin===performance.timeOrigin&&observed.completed>0&&observed.pending===0&&current?.state==='activated'&&active?.state==='activated'&&!installing);
  const value={complete,timeOrigin:performance.timeOrigin,registrationScope:registration?.scope||null,registerStarted:observed?.started||0,registerCompleted:observed?.completed||0,registerPending:observed?.pending??null,current,active,waiting,installing};
  return requireComplete&&!complete?false:value;
 };
 if(!wait)return page.evaluate(read,{baseURL:new URL(baseURL).href});
 // The callback remains one actual page read. The fixture and browser execute this same source.
 const value=await page.waitForFunction(read,{baseURL:new URL(baseURL).href,requireComplete:true},{timeout:60000,polling:100});
 try{return await value.jsonValue();}finally{await value.dispose();}
}
export async function nativeUpdateSettlementRenderTurn(page){
 return page.evaluate(()=>new Promise((resolve,reject)=>{
  let first,second,done=false;
  const finish=(error,value)=>{if(done)return;done=true;clearTimeout(timer);if(first)cancelAnimationFrame(first);if(second)cancelAnimationFrame(second);error?reject(error):resolve(value);};
  const timer=setTimeout(()=>finish(Error('The actual native document did not render after registration')),5000);
  first=requestAnimationFrame(()=>{second=requestAnimationFrame(()=>finish(null,{timeOrigin:performance.timeOrigin,actualRenderTurn:true}));});
 }));
}
