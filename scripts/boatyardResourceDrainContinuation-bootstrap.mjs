// Preserve the genuine failed whole and every frozen prerequisite before diagnosis.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
export const ROOT=path.resolve(new URL('..',import.meta.url).pathname);
export const OUT='.local/boatyardResourceDrainContinuation';
export const sha=b=>createHash('sha256').update(b).digest('hex');
export const read=f=>fs.readFile(path.resolve(ROOT,f));
export const V10='.local/boatyardCanvasAdmission/preparation10/manifest.json';
export const V10_SHA='790010a704cdafd35cab642190032f18d0143e3e58e833693cc11d2778c2d705';
export const V10_ADMISSION_READY={file:'.local/coastalPlayedV10Admission/coastalPlayedV10Admission-ready-source-hashes.json',sha256:'efd73ddcfddc87baee6acc7198119b58067729d671517fb1b9d8b4ccf5dd9aea'};
export const FAILURE_SEAL={file:'.local/complete-game-evidence/guided-boatyard-v9-letters-20261012T054627Z/actual-letters-failure-evidence.json',sha256:'3e49f9745ff80d847d5b0ac41715453109d6376cd00e99011d508e44f57793f3'};
export async function space(){const s=await fs.statfs(ROOT,{bigint:true});assert(s.bavail*s.bsize>=1610612736n,'Keep 1.5 GiB reserve');}
export async function protectBoatyardResourceDrainContinuation(){
 await space();const before=JSON.parse(await read(OUT+'/protected-before.json'));
 for(const[file,hash]of Object.entries(before.pins))assert.equal(sha(await read(file)),hash,file);
 return before;
}
export async function bootstrapBoatyardResourceDrainContinuation(){
 await space();assert.equal(await fs.stat(path.join(ROOT,OUT+'/protected-before.json')).catch(()=>null),null);
 assert.equal(sha(await read(V10_ADMISSION_READY.file)),V10_ADMISSION_READY.sha256);
 const r=JSON.parse(await read(V10_ADMISSION_READY.file));
 const old=JSON.parse(await read('.local/coastalPlayedV10Admission/protected-before.json'));
 const pins={...old.pins,[V10_ADMISSION_READY.file]:V10_ADMISSION_READY.sha256,...r.files,...r.privateArtifactPins,...r.previousFrozenReceipts};
 assert.equal(sha(await read(FAILURE_SEAL.file)),FAILURE_SEAL.sha256);
 const seal=JSON.parse(await read(FAILURE_SEAL.file));pins[FAILURE_SEAL.file]=FAILURE_SEAL.sha256;
 for(const record of [seal.actualWholeTerminalTool,seal.actualClosedProcess,seal.rawLog])pins[record.path]=record.sha256;
 Object.assign(pins,seal.outputFiles);
 const raw=JSON.parse(await read(seal.actualWholeTerminalTool.path)),child=JSON.parse(await read(seal.actualClosedProcess.path));
 assert.equal(raw.chunk_id,'ae4941');assert.equal(raw.exit_code,1);assert.equal(raw.session_id,undefined);
 assert.equal(child.actualChildPID,30506);assert.equal(child.actualExitCode,1);assert.equal(child.sourceAltered,false);assert.equal(child.scriptSHA256After,child.scriptSHA256);
 assert.equal(seal.failedWholeEligibleAsParent,false);assert.equal(seal.wholeAcceptance,false);assert.equal(seal.exactInterruptionCauseEstablished,false);
 for(const file of ['scripts/coastalArrival-browser-navigation.mjs','scripts/firefox-art-recovery-requests.mjs','scripts/coastalBoatyardFirefoxDriver.mjs','scripts/coastalBoatyard-browser-fault.mjs','scripts/mountainScholar-browser-helpers.mjs','src/game/scenes/BootScene.js','src/game/PhaserGame.jsx','src/game/scenes/WorldScene.js','src/components/Router/GameLayout.jsx','src/components/Router/PauseMenu.jsx','src/components/Opening/OpeningWorld.jsx','node_modules/playwright/package.json','node_modules/playwright-core/package.json','node_modules/playwright-core/types/types.d.ts','node_modules/playwright-core/lib/coreBundle.js'])pins[file]=sha(await read(file));
 const networkFile=Object.keys(seal.outputFiles).find(file=>file.endsWith('/network-at-failure.json'));
 const network=JSON.parse(await read(networkFile));
 const unexpected=network.failed.filter(row=>!(row.startedDuring==='controlled-art-failure'&&row.error==='NS_BINDING_ABORTED'&&new URL(row.url).pathname.endsWith('.png')&&!row.url.endsWith('/coastalBoatyard-kit-held.png')));
 assert.equal(network.failed.length,40);assert.equal(unexpected.length,18);assert.deepEqual(network.otherFailed,[]);
 assert(unexpected.every(row=>row.startedDuring==='journey'&&row.failedDuring==='journey'&&row.error==='NS_BINDING_ABORTED'&&new URL(row.url).pathname.includes('/houses/wood/')));
 for(const[file,hash]of Object.entries(pins))assert.equal(sha(await read(file)),hash,file);
 const before={sourceOnly:true,pins,frozenV10Admission:V10_ADMISSION_READY,frozenV10Manifest:{file:V10,sha256:V10_SHA},actualFailedWhole:FAILURE_SEAL,actualFailedTool:'ae4941',actualFailedChildPID:30506,actualFailedExitCode:1,actualFailedRequests:40,unexpectedJourneyImageCancellations:18,controlledFaultImageCancellations:22,otherFailed:0,failedWholeRemainsIneligible:true,actualNavigationTimestampRecorded:false,exactHistoricalInterruptionCauseEstablished:false,actualWholeRetry:false,actualGameLoaded:false,sharedWrites:0,published:false};
 await fs.mkdir(path.join(ROOT,OUT),{recursive:true});await fs.writeFile(path.join(ROOT,OUT+'/protected-before.json'),JSON.stringify(before,null,2)+'\n',{flag:'wx'});
 await protectBoatyardResourceDrainContinuation();
 return{sourceOnly:true,protectedPins:Object.keys(pins).length,failedWholeEligible:false,unexpectedJourneyCancellations:18,controlledFaultCancellations:22,exactHistoricalCauseEstablished:false,actualBrowser:false,actualWholeRetry:false,published:false};
}
if(process.argv[1]===new URL(import.meta.url).pathname)console.log(JSON.stringify(await bootstrapBoatyardResourceDrainContinuation()));
