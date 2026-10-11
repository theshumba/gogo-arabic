// The host supplies its immutable edition and a real completed-pack guard before updating.
const SHA=/^[a-f0-9]{64}$/;
export function createNativeWorkerEditionRegistration({
  baseURL,sourceCohort,beforeActivate,onUpdate=()=>{},onError=()=>{},
  navigator:nav=globalThis.navigator,window:win=globalThis.window,
  MessageChannel:Channel=globalThis.MessageChannel,timeoutMilliseconds=15000,
}) {
  const base=new URL(baseURL);
  if(!/^https?:$/.test(base.protocol)||base.search||base.hash||!base.pathname.endsWith('/')||!SHA.test(sourceCohort)||typeof beforeActivate!=='function'||!Number.isSafeInteger(timeoutMilliseconds)||timeoutMilliseconds<1000||timeoutMilliseconds>30000)
    throw Error('An immutable local edition and completed-pack update guard are required');
  if(win?.location?.origin&&base.origin!==win.location.origin)throw Error('Keep the worker on the application origin');
  let registration=null,closed=false,generation=0;
  const cleanups=[];
  const pending=new Set();
  const alive=epoch=>{if(closed||epoch!==generation)throw Error('The offline document changed; keep the saved game');};
  async function status(worker) {
    alive(generation);
    if(!worker||worker.scriptURL!==new URL('sw.js',base).href||typeof worker.postMessage!=='function'||typeof Channel!=='function')throw Error('A selective installed worker is required');
    return new Promise((resolve,reject)=>{
      const channel=new Channel(),requestID=globalThis.crypto.randomUUID();
      let settled=false;
      const finish=(error,value)=>{if(settled)return;settled=true;clearTimeout(timer);pending.delete(cancel);channel.port1.close();channel.port2.close();error?reject(error):resolve(value);};
      const cancel=()=>finish(Error('The offline document changed; keep the saved game'));
      const timer=setTimeout(()=>finish(Error('The offline edition did not answer')),timeoutMilliseconds);
      pending.add(cancel);
      channel.port1.onmessage=event=>{
        const value=event.data;
        if(value?.requestID!==requestID)return;
        if(value.type!=='NATIVE_WORKER_EDITION_STATUS'||value.schema!==1||!SHA.test(value.sourceCohort)||!SHA.test(value.shellVersion))return finish(Error('The offline edition is invalid'));
        finish(null,value);
      };
      try{worker.postMessage({type:'NATIVE_WORKER_EDITION_STATUS',requestID},[channel.port2]);}catch(error){finish(error);}
    });
  }
  async function current() {
    const value=await status(nav?.serviceWorker?.controller);
    if(value.sourceCohort!==sourceCohort)throw Error('Keep the current document until its matching offline edition is ready');
    return value;
  }
  async function register() {
    const epoch=generation;alive(epoch);
    if(!nav?.serviceWorker)throw Error('Offline downloading is unavailable in this browser');
    if(registration)return registration;
    registration=await nav.serviceWorker.register(new URL('sw.js',base).href,{type:'module',scope:base.pathname,updateViaCache:'none'});
    alive(epoch);
    const notify=()=>{if(registration.waiting)onUpdate(registration);};
    const found=()=>{
      const worker=registration.installing;if(!worker)return;
      const changed=()=>{if(worker.state==='installed'&&nav.serviceWorker.controller)notify();};
      worker.addEventListener('statechange',changed);cleanups.push(()=>worker.removeEventListener('statechange',changed));
    };
    registration.addEventListener('updatefound',found);cleanups.push(()=>registration.removeEventListener('updatefound',found));
    found();notify();return registration;
  }
  async function applyUpdate() {
    const epoch=generation;alive(epoch);
    const waiting=registration?.waiting;
    if(!waiting)throw Error('No complete offline update is waiting');
    const expected=await status(waiting);
    if(await beforeActivate(expected)!==true)throw Error('Download the complete updated place before changing the offline game');
    alive(epoch);
    if(registration.waiting!==waiting)throw Error('The waiting edition changed; keep the current saved place');
    await new Promise((resolve,reject)=>{
      const cleanup=()=>{clearTimeout(timer);pending.delete(cancel);nav.serviceWorker.removeEventListener('controllerchange',changed);};
      const cancel=()=>{cleanup();reject(Error('The offline document changed; keep the saved game'));};
      const changed=async()=>{
        if(!nav.serviceWorker.controller)return;
        try{
          const actual=await status(nav.serviceWorker.controller);
          alive(epoch);
          if(actual.sourceCohort!==expected.sourceCohort||actual.shellVersion!==expected.shellVersion)throw Error('Another offline edition became active');
          cleanup();resolve(actual);
        }catch(error){cleanup();reject(error);}
      };
      const timer=setTimeout(()=>{cleanup();reject(Error('The offline update did not become active; your saved game is retained'));},timeoutMilliseconds);
      pending.add(cancel);
      nav.serviceWorker.addEventListener('controllerchange',changed);
      try{waiting.postMessage({type:'SKIP_WAITING'});}catch(error){cleanup();reject(error);}
    });
    alive(epoch);
    win.location.reload();return expected;
  }
  return {register:async()=>{try{return await register();}catch(error){onError(error);throw error;}},current,status,applyUpdate:async()=>{try{return await applyUpdate();}catch(error){onError(error);throw error;}},close(){closed=true;generation++;for(const cancel of [...pending])cancel();for(const cleanup of cleanups.splice(0))cleanup();}};
}
