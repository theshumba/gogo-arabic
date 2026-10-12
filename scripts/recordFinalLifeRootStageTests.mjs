// Root recorder metadata only, never a played parent or image approval.
import assert from 'node:assert/strict';
const api=await import('./recordFinalLifeRootStage.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e;});
assert.equal(typeof api.finalLifeRootStageArguments,'function','The positional final-life Root recorder is missing');
const args=['--script','scripts/continuingLifeAfterEndingNativeAtlasRoot.mjs','--request','.local/recordFinalLifeRootStage/request.json','--sha256','a'.repeat(64),'--receipt','.local/recordFinalLifeRootStage/child.json','--log','.local/recordFinalLifeRootStage/raw.log'];
const options=api.finalLifeRootStageArguments(args);assert.equal(options.script,'scripts/continuingLifeAfterEndingNativeAtlasRoot.mjs');assert.equal(options.request,'.local/recordFinalLifeRootStage/request.json');assert.equal(options.sha256,'a'.repeat(64));
let cases=1;
for(const mutate of [a=>a[1]='scripts/coastalBoatyardFirefoxDriver.mjs',a=>a[3]='../escape.json',a=>a[5]='untrusted',a=>a[7]='docs/child.json',a=>a[9]=a[7],a=>a[6]='--script',a=>a.push('--extra','true')]){const a=[...args];mutate(a);assert.throws(()=>api.finalLifeRootStageArguments(a));cases++;}
console.log(JSON.stringify({sourceOnly:true,metadataFixturesOnly:true,cases,actualRootStage:false,actualBrowser:false,published:false}));
