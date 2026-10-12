// Prepared genuine whole continuation. All parent/source/player gates precede output and browser imports.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {palaceEndingRegistrationPreflight} from './palaceEndingRegistration-preflight.mjs';
import {palaceEndingRegistrationExecutableProvenance} from './palaceEndingRegistration-provenance.mjs';
import {PALACE_ENDING_REGISTRATION_ROOT as ROOT,palaceEndingRegistrationSHA as sha,palaceEndingRegistrationSpace as space} from './palaceEndingRegistration-io.mjs';

export async function runPalaceEndingRegistrationFirefox({mode=process.env.GOGO_ENDING_MODE||'normal',profile=process.env.GOGO_PROFILE||'reader',cohortFile=process.env.GOGO_ENDING_SCHOLAR_COHORT,base=process.env.GOGO_ENDING_BASE_URL||'http://127.0.0.1:3197',output=process.env.GOGO_ENDING_OUTPUT}={}){
 assert(['normal','public'].includes(mode));const url=new URL(base);assert.equal(url.protocol,'http:');assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
 const parent=await palaceEndingRegistrationPreflight({profile,cohortFile,phase:'before-browser'});
 const{palaceEndingRegistrationRuntimeHashes}=await import('./palaceEndingRegistration-runtime.mjs'),sourceAndMediaHashes=await palaceEndingRegistrationRuntimeHashes();
 assert(output,'Choose a fresh private output and retain every failed run');const out=path.resolve(ROOT,output);assert(out.startsWith(path.join(ROOT,'.local/palaceEndingRegistration/player')+path.sep));assert(!output.split(/[\\/]/).includes('..'));assert.equal(await fs.stat(out).catch(()=>null),null);
 await space(16777216);const provenance=await palaceEndingRegistrationExecutableProvenance(),swSHA=sha(await fs.readFile(path.join(ROOT,'dist/sw.js')));
 const[{firefox},{silentFirefoxPrefs,silenceFirefoxPage},{withPalaceScholarBrowserFault:withFault},{coastalArrivalNavigate:navigate,coastalArrivalRestoreFile:restoreFile,coastalArrivalReload:reload,coastalArrivalDrainNavigation:drain},{palaceEndingRegistrationPublicControls:controls,palaceEndingRegistrationNormalStores:stores},{runPalaceEndingRegistrationJourney:journey,assertPalaceEndingRegistrationEarlier:earlier},{decodeCoastalArrivalRegisteredMedia:decode},{guardedBoatyardPointerEvidence}]=await Promise.all([import('playwright'),import('./silent-firefox.mjs'),import('./palaceScholarBrowserFault.mjs'),import('./coastalArrival-browser-navigation.mjs'),import('./palaceEndingRegistration-browser-helpers.mjs'),import('./palaceEndingRegistration-journey.mjs'),import('./coastalArrival-browser-media.mjs'),import('./guardedBoatyardPointer.mjs')]);
 await fs.mkdir(out,{recursive:true});
 return withFault(async({base:localBase,control,hits})=>{
  let browser,page;const errors=[],failed=[],external=[];
  try{
   browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs({'webgl.disabled':true,'dom.serviceWorkers.enabled':false})});
   page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});page.setDefaultTimeout(60000);
   page.on('pageerror',error=>errors.push(error.message));page.on('requestfailed',request=>failed.push({url:request.url(),failure:request.failure()}));
   await page.route('**/*',async route=>{const target=new URL(route.request().url());if(['http:','https:'].includes(target.protocol)&&!['localhost','127.0.0.1','[::1]'].includes(target.hostname)){external.push(target.href);await route.abort('blockedbyclient');}else await route.continue();});
   await silenceFirefoxPage(page);await page.addInitScript(()=>{
    const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(...args){this.muted=true;this.volume=0;this.playbackRate=4;this.addEventListener('ended',()=>{const rows=JSON.parse(sessionStorage.getItem('palaceEndingRegistration-ended')||'[]');rows.push({src:this.currentSrc,duration:this.duration,ended:this.ended,muted:this.muted,volume:this.volume,playbackRate:this.playbackRate});sessionStorage.setItem('palaceEndingRegistration-ended',JSON.stringify(rows));},{once:true});return play.apply(this,args);};
   });
   const normal=controls(page),demo=controls(page,{mode:'demo'});let gameMode='normal';
   async function saveMenu(selected){await navigate(page,localBase+'/game?mode='+selected);await page.getByRole('button',{name:'Open menu',exact:true}).click();await drain(page);await page.getByRole('button',{name:'Save / Load',exact:true}).click();}
   async function exportRestore(name){
    const h=gameMode==='normal'?normal:demo,state=await h.state();await saveMenu(gameMode);const event=page.waitForEvent('download');await page.getByRole('button',{name:'Back up to a file',exact:true}).click();
    const file=out+'/'+name;await(await event).saveAs(file);const bytes=await fs.readFile(file),backup=JSON.parse(bytes),decoded=JSON.parse(Buffer.from(backup.data,'base64').toString('utf8'));assert.equal(backup.mode,gameMode);assert.deepEqual(decoded.oasisJourney,state.oasisJourney);
    await restoreFile(page,file);await navigate(page,localBase+'/opening?mode='+gameMode);await h.ready(gameMode==='normal'?state.opening.map:state.demo.opening.map);assert.deepEqual((await h.state()).oasisJourney,state.oasisJourney);return{path:file,sha256:sha(bytes)};
   }
   assert.equal(sha(await(await page.request.get(localBase+'/sw.js')).body()),swSHA);
   await navigate(page,localBase+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable final manuscript learner');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();
   await page.getByText('Opening the village...', {exact:true}).waitFor({state:'hidden'});await saveMenu('normal');await restoreFile(page,{name:'actual-eight-page-scholar-backup.json',mimeType:'application/json',buffer:parent.backupBytes});
   await navigate(page,localBase+'/opening?mode=normal');await normal.ready(parent.prior.opening.map);const start=await normal.state();earlier(start,parent.prior);assert.equal(start.oasisJourney.palaceEnding.phase,'idle');
   assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false,'Compiled public controls only');
   let story,backup,finalStateSHA256,endingStateSHA256;
   if(mode==='normal'){
    story=await journey(page,normal,{profile,out,exportRestore,reload});earlier(await normal.state(),parent.prior);backup=await exportRestore('actual-eight-page-ending-backup.json');
    const final=await normal.state(),b=Buffer.from(JSON.stringify(final,null,2)+'\n');await fs.writeFile(out+'/ending-state.json',b);await fs.writeFile(out+'/final-state.json',b);finalStateSHA256=endingStateSHA256=sha(b);
   }
   await navigate(page,localBase+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await drain(page);await page.waitForTimeout(800);
   const sentinel=await stores(page);assert(sentinel.idb.length>0);await navigate(page,localBase+'/opening?mode=demo');await demo.ready('bedroom');gameMode='demo';
   const{runPalaceEndingRegistrationPublicJourney}=await import('./palaceEndingRegistration-public-journey.mjs');
   const publicJourney=await runPalaceEndingRegistrationPublicJourney(page,demo,{profile,out,exportRestore,reload,normalStores:()=>stores(page),normalSentinel:sentinel});if(mode==='public')backup=publicJourney.actualPublicBackupReceipt;
   const receipt=JSON.parse(await fs.readFile(path.join(ROOT,'src/data/opening/coastalPlayerIntegrationAudioBindings.json'))).palaceEnding,bank=JSON.parse(await fs.readFile(path.join(ROOT,'src/data/opening/coastalPlayerIntegrationAudioModels.json'))),bindings={};
   for(const[id,clip]of Object.entries(receipt.clips)){const reused=receipt.canonicalReuses?.[id],audioId=reused?.canonicalAudioId||id,model=bank[audioId];assert(model);assert.equal(model.ar,clip.ar);assert.equal(model.en,clip.en);assert.equal(model.sha256,clip.sha256);bindings[id]={...clip,file:model.file,canonicalAudioId:audioId};}
   const actualBindingDecodes=await decode(page,localBase,bindings);assert.equal(actualBindingDecodes.length,20);
   const ends=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('palaceEndingRegistration-ended')||'[]'));assert(ends.length>0&&ends.every(row=>row.ended&&row.duration>0&&row.muted&&row.volume===0));
   const{trackFirefoxOpeningRequests,assertFirefoxOpeningRequestsRecovered}=await import('./firefox-art-recovery-requests.mjs'),requests=trackFirefoxOpeningRequests(page);
   requests.beginArtFault();await page.request.post(control);await reload(page);await page.getByText(/Opening art could not load/).waitFor();assert(hits.length>0);await page.getByRole('button',{name:'Return to the campaign',exact:true}).click();await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();
   const{mountainScholarPublicCanvas}=await import('./mountainScholar-browser-helpers.mjs'),recoveredCanvas=await mountainScholarPublicCanvas(page);assert.deepEqual(await stores(page),sentinel);
   await page.request.delete(control);requests.beginRecoveredOpening();await navigate(page,localBase+'/opening?mode=demo');await demo.ready('palaceScholarRoom');
   const recovery=await assertFirefoxOpeningRequestsRecovered(page,requests,'/palaceEnding-eight-ordered.png');assert.deepEqual(await stores(page),sentinel);
   assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert.deepEqual(external,[]);assert.deepEqual(await palaceEndingRegistrationRuntimeHashes(),sourceAndMediaHashes);assert.equal(sha(await fs.readFile(path.join(ROOT,'dist/sw.js'))),swSHA);
   const{palaceEndingRegistrationReviewClosures}=await import('./palaceEndingRegistration-browser-helpers.mjs');
   const result={browser:'Firefox',mode:mode==='normal'?'normal':'demo',district:'palaceEnding',profile,predecessorFixture:false,actualWholeScholarPredecessor:true,actualPlayedStory:mode==='normal',actualNormalJourney:mode==='normal',actualEightPageEnding:mode==='normal',actualNativeReturn:mode==='normal',actualPageCount:8,normalEarnedPagesAdded:0,normalLearningEvidenceCreated:false,actualPublicBackup:true,finalStateSHA256,endingStateSHA256,publicBackupSHA256:backup.sha256,wholeScholarCohortSHA256:parent.cohortSHA256,pageEvidence:parent.pageEvidence,pagesObserved:[...(await import('../src/data/oasis/palaceEnding.js')).PALACE_ENDING_PAGES],retainedEndingReceipts:story?.orderedReceipts,story,publicJourney,sourceAndMediaHashes,executableProvenance:provenance,actualModelsEnded:true,actualMediaEnds:ends,actualBindingDecodes,clockFixture:false,guardedNormalCanvasOnly:true,guardedPointerEvidence:[...guardedBoatyardPointerEvidence],reviewClosures:[...palaceEndingRegistrationReviewClosures],normalLocalAndIndexedDbExactAcrossDemo:true,actualArtFaultHits:hits,recoveredCanvas,recovery,errors,failed,external,qualifiedNativeOwnerAcceptance:'pending',qualifiedHumanOwnerAcceptance:'pending',releaseReady:false,published:false};
   await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');return result;
  }catch(error){await fs.writeFile(out+'/failure.txt',error.stack||String(error));if(page)await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/exit-code.txt','1\n');throw error;}
  finally{if(browser)await browser.close();}
 },{upstream:base,suffix:'palaceEnding-eight-ordered.png'});
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 if(process.argv.includes('--preflight'))await palaceEndingRegistrationPreflight({profile:process.env.GOGO_PROFILE||'reader',cohortFile:process.env.GOGO_ENDING_SCHOLAR_COHORT,phase:'before-browser'});
 else await runPalaceEndingRegistrationFirefox();
}
