// This document's URLs only. Never patch global URL, another scene, save or downloaded bytes.
export function createWorldStreamingIntegrationURLs({urls=URL,maxEntries=512,maxBytes=32*1024*1024}={}){
 const active=new Map();let revoked=0,closed=false;
 return {createObjectURL(blob){if(closed||!Number.isSafeInteger(blob?.size)||blob.size<1||active.size>=maxEntries||[...active.values()].reduce((n,b)=>n+b,0)+blob.size>maxBytes)throw Error('Owned temporary picture URLs exceed their source bound');const url=urls.createObjectURL(blob);active.set(url,blob.size);return url;},
  revokeObjectURL(url){if(active.delete(url)){urls.revokeObjectURL(url);revoked++;}},
  inspect:()=>({activeURLs:active.size,encodedBytes:[...active.values()].reduce((n,b)=>n+b,0),revoked,closed}),
  close(){closed=true;for(const url of active.keys()){urls.revokeObjectURL(url);revoked++;}active.clear();}};
}
