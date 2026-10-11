import { cloudContinuityNormal, cloudContinuityLimits as L, cloudContinuityBytes } from './cloudContinuityPolicy.js';
export function cloudContinuityTransport({mode,configured=false,fetch=globalThis.fetch,cookie=()=>globalThis.document?.cookie||'',origin=()=>globalThis.location?.origin}){
 cloudContinuityNormal(mode);
 async function request(path,{body,signal}={}){
  if(!configured||!origin()?.startsWith('https://'))throw Error('Cloud continuity needs the owner-configured HTTPS service. Local backups remain available.');
  const headers={'Content-Type':'application/json'};
  if(body){const value=cookie().split(';').map(s=>s.trim()).find(s=>s.startsWith('csrf-token='))?.slice(11);if(!value)throw Error('Sign in again to receive a CSRF cookie.');headers['x-csrf-token']=decodeURIComponent(value);}
  const response=await fetch('/api/v1/'+path,{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',redirect:'error',signal,headers,...(body?{body:JSON.stringify(body)}:{})});
  // Limit the response before parsing; do not load an unbounded remote body.
  const reader=response.body?.getReader();let text='';if(!reader)throw Error('A bounded response stream is required.');const decoder=new TextDecoder();let bytes=0;
  try{while(true){const r=await reader.read();if(r.done)break;bytes+=r.value.byteLength;if(bytes>4*L.payloadBytes){await reader.cancel();throw Error('The cloud response is too large.');}text+=decoder.decode(r.value,{stream:true});}text+=decoder.decode();}finally{reader.releaseLock();}
  if(cloudContinuityBytes(text)>4*L.payloadBytes)throw Error('The cloud response is too large.');let data;try{data=JSON.parse(text);}catch{throw Error('Invalid JSON from the configured service.');}
  if(!response.ok){const e=Error(data.message||'Cloud request failed.');e.status=response.status;e.data=data;throw e;}return data;
 }
 return {verify:signal=>request('auth/verify',{signal}),pull:signal=>request('cloudsave/pull',{signal}),push:(body,signal)=>request('cloudsave/push',{body,signal})};
}
