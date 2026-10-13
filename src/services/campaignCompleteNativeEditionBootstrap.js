export const CAMPAIGN_COMPLETE_NATIVE_SOURCE="c07c8f3b08004d72244c2629aa706ca68038b65cad45bec56f5a764e39eda308";
export async function campaignCompleteNativeEditionBootstrapGate(){
  if(window.location.origin!=="http://127.0.0.1:3250")throw Error('Open the game at http://127.0.0.1:3250.');
  const worker=navigator.serviceWorker?.controller;
  if(!worker)return true;
  if(worker.scriptURL!==new URL('/sw.js',window.location.origin).href)throw Error('Open the game at its usual address.');
  const compatible=new Set([CAMPAIGN_COMPLETE_NATIVE_SOURCE,"05725afaf1dcd46b2da534e4889d6a6aef298ddea64cb740df02cbab9b1a9858"]);
  return new Promise((resolve,reject)=>{
    const channel=new MessageChannel(),requestID=crypto.randomUUID();let settled=false;
    const finish=error=>{if(settled)return;settled=true;clearTimeout(timer);channel.port1.close();channel.port2.close();error?reject(error):resolve(true);};
    const timer=setTimeout(()=>finish(navigator.onLine===false?Error('Reconnect once to open this game update.'):null),3000);
    channel.port1.onmessage=e=>{const r=e.data;if(r?.requestID!==requestID)return;if(r.type!=='NATIVE_WORKER_EDITION_STATUS'||r.schema!==1||!compatible.has(r.sourceCohort))return finish(navigator.onLine===false?Error('Reconnect once to open this game update.'):null);finish();};
    try{worker.postMessage({type:'NATIVE_WORKER_EDITION_STATUS',requestID},[channel.port2]);}catch(error){finish(navigator.onLine===false?error:null);}
  });
}
