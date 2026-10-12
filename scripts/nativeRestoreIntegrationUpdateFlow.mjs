// Public offline choice, bound to the actually controlled/waiting source and shell.
import assert from 'node:assert/strict';
const SHA=/^[a-f0-9]{64}$/;
export function nativeRestoreIntegrationUpdateDecision(observed,expected){
 assert(SHA.test(expected?.sourceCohort)&&SHA.test(expected?.shellVersion),'An exact pinned native source and shell are required');
 for(const value of [observed?.current,observed?.waiting])if(value)assert(SHA.test(value.sourceCohort)&&SHA.test(value.shellVersion),'An actual valid worker edition status is required');
 const matches=value=>value?.sourceCohort===expected.sourceCohort&&value?.shellVersion===expected.shellVersion;
 if(matches(observed.current))return 'keep-matching-edition';
 if(matches(observed.waiting))return 'download-pinned-update';
 throw Error('No matching pinned native edition is available; retain the saved game and offline offer');
}
export async function nativeRestoreIntegrationWorkerObservation(page,baseURL){
 return page.evaluate(async base=>{
  const registration=await navigator.serviceWorker?.getRegistration(base);
  const status=worker=>new Promise((resolve,reject)=>{
   if(!worker)return resolve(null);
   if(worker.scriptURL!==new URL('sw.js',base).href)return reject(Error('The offered worker is outside this native application'));
   const channel=new MessageChannel(),requestID=crypto.randomUUID();let done=false;
   const finish=(error,value)=>{if(done)return;done=true;clearTimeout(timer);channel.port1.close();channel.port2.close();error?reject(error):resolve(value);};
   const timer=setTimeout(()=>finish(Error('The actual offline worker did not answer')),15000);
   channel.port1.onmessage=event=>{if(event.data?.requestID!==requestID)return;if(event.data.type!=='NATIVE_WORKER_EDITION_STATUS'||event.data.schema!==1)return finish(Error('The actual offline worker status is invalid'));finish(null,{sourceCohort:event.data.sourceCohort,shellVersion:event.data.shellVersion,scriptURL:worker.scriptURL});};
   channel.port1.onmessageerror=()=>finish(Error('The actual offline worker reply could not be decoded'));
   try{worker.postMessage({type:'NATIVE_WORKER_EDITION_STATUS',requestID},[channel.port2]);}catch(error){finish(error);}
  });
  return {current:await status(navigator.serviceWorker?.controller),waiting:await status(registration?.waiting)};
 },new URL(baseURL).href);
}
export async function nativeRestoreIntegrationResolveOffer(page,{cohort,baseURL,evidence}){
 const prompt=page.getByRole('dialog',{name:'Keep the updated place',exact:true});
 if(!await prompt.isVisible())return;
 const observed=await nativeRestoreIntegrationWorkerObservation(page,baseURL),choice=nativeRestoreIntegrationUpdateDecision(observed,cohort);
 const row={choice,observed,expected:{sourceCohort:cohort.sourceCohort,shellVersion:cohort.shellVersion},actualPublicChoice:true,learningEvidenceGranted:false};
 if(choice==='keep-matching-edition'){
  await prompt.getByRole('button',{name:'Keep playing this edition',exact:true}).click();
  await prompt.waitFor({state:'hidden'});evidence.push(row);return;
 }
 await prompt.getByRole('button',{name:'Prepare the updated place',exact:true}).click();
 const download=prompt.getByRole('region',{name:'Download this place',exact:true});
 await download.waitFor();
 const run=download.getByRole('button',{name:/^(Download this place|Resume or retry)$/});
 if(await run.isVisible())await run.click();
 await download.getByText('This edition is ready offline.',{exact:true}).waitFor({timeout:180000});
 await Promise.all([
  page.waitForEvent('framenavigated',{predicate:frame=>frame===page.mainFrame(),timeout:60000}),
  download.getByRole('button',{name:'Continue',exact:true}).click(),
 ]);
 await page.waitForLoadState('domcontentloaded',{timeout:60000});
 const after=await nativeRestoreIntegrationWorkerObservation(page,baseURL);
 assert.equal(after.current?.sourceCohort,cohort.sourceCohort);assert.equal(after.current?.shellVersion,cohort.shellVersion);
 evidence.push({...row,after,actualCompletedDownloadRequired:true,actualNewDocumentCommit:true});
}
