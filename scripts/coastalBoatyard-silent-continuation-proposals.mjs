// Retain the first future browser proposals and derive the proven restore wait.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {transform} from 'esbuild';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const input='.local/complete-game-evidence/coastalBoatyard-player-browser-registration/browser-proposals.json';
const out='.local/complete-game-evidence/coastalBoatyard-stable-handoff-registration';
const bytes=await fs.readFile(input),frozen=JSON.parse(bytes),files=[];
function replace(source,before,after){assert.equal(source.split(before).length,2,before.slice(0,100));return source.replace(before,after);}
for(const row of frozen.files){
 assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
 const original=await fs.readFile(row.candidate);assert.equal(sha(original),row.afterSHA256,row.candidate);
 let source=original.toString();
 if(row.file==='scripts/coastalBoatyardFirefoxDriver.mjs'){
  source="import {coastalArrivalNavigate,coastalArrivalReload,coastalArrivalRestoreFile,coastalArrivalDrainNavigation} from './coastalArrival-browser-navigation.mjs';\n"+source;
  source=replace(source,'const requests=trackFirefoxOpeningRequests(page);','const requests=trackFirefoxOpeningRequests(page,{includeCampaignImages:true});');
  source=replace(source,"if(!r.url().includes('/assets/opening/'))otherFailed.push","if(!requests.tracks(r.url()))otherFailed.push");
  source=replace(source,"await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-coastal-arrival-backup.json',mimeType:'application/json',buffer:bytes});await page.waitForURL(u=>/\\/(game|opening)$/.test(u.pathname));","await coastalArrivalRestoreFile(page,{name:'actual-coastal-arrival-backup.json',mimeType:'application/json',buffer:bytes});");
  source=replace(source,"await page.getByLabel('Choose a backup file to restore').setInputFiles(file);await page.waitForURL(u=>/\\/(game|opening)$/.test(u.pathname));","await coastalArrivalRestoreFile(page,file);");
  assert(source.split('page.goto(').length>5);source=source.replaceAll('page.goto(','coastalArrivalNavigate(page,');
  assert(source.includes('page.reload()'));source=source.replaceAll('page.reload()','coastalArrivalReload(page)');
  const capture='await page.waitForTimeout(800);normalSentinel=';
  assert.equal(source.split(capture).length,3);
  source=source.replaceAll(capture,'await coastalArrivalDrainNavigation(page);await page.waitForTimeout(800);normalSentinel=');
 }
 if(row.file==='scripts/coastalBoatyardNormalJourney.mjs'){
  source="import {coastalArrivalReload} from './coastalArrival-browser-navigation.mjs';\n"+source;
  assert(source.includes('page.reload()'));source=source.replaceAll('page.reload()','coastalArrivalReload(page)');
 }
 if(row.file==='scripts/coastalBoatyardBrowserEvidence.mjs'){
  source="import {nativePeopleAtlasInfo,NATIVE_PEOPLE_BASELINE_SHA256} from '../src/data/oasis/nativePeopleAtlas.js';\n"+source;
  source=replace(source,"const dependent=['scripts/silent-firefox.mjs'","const dependent=['scripts/coastalArrival-browser-navigation.mjs','src/data/oasis/nativePeopleAtlas.js','src/data/oasis/nativePeopleAtlasBaseline.json','scripts/silent-firefox.mjs'");
  const marker=" hashes['dist/sw.js']=";
  source=replace(source,marker,` const atlas=nativePeopleAtlasInfo(OPENING_PLACEMENTS.peopleRows);assert(atlas&&atlas.rowCount===223,'Require the exact expanded Boatyard cast sheet');
 const oldSheet=await fs.readFile(path.join(ROOT,'public/assets/opening/people.png'));assert.equal(coastalBoatyardSHA(oldSheet),NATIVE_PEOPLE_BASELINE_SHA256,'The owner-mixed original remains byte exact');
 const expandedPath='public/assets/opening/'+atlas.filename,expanded=await fs.readFile(path.join(ROOT,expandedPath));
 assert.equal(expanded.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(expanded.readUInt32BE(16),atlas.width);assert.equal(expanded.readUInt32BE(20),atlas.height);
 const pixelsReceipt=JSON.parse(await fs.readFile(path.join(ROOT,'.local/complete-game-evidence/native-people-atlas-registration/Boatyard/art/actual-generated-sheet.json'),'utf8'));
 assert.equal(pixelsReceipt.originalRGBAExact,true);assert.equal(pixelsReceipt.preservedOriginalFrames,3472);assert.equal(coastalBoatyardSHA(expanded),pixelsReceipt.candidateSHA256,'Use the exact privately decoded original-prefix-preserving sheet');hashes[expandedPath]=coastalBoatyardSHA(expanded);
 hashes['dist/sw.js']=`);
 }
 await transform(source,{loader:'js',format:'esm',target:'esnext'});
 const candidate=out+'/candidates/'+row.file;await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,source);
 files.push({...row,candidate,afterSHA256:sha(source),frozenCandidate:row.candidate,frozenCandidateSHA256:row.afterSHA256,derivedContinuation:true});
 assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);assert.equal(sha(await fs.readFile(row.candidate)),row.afterSHA256,row.candidate);
}
assert.equal(sha(await fs.readFile(input)),sha(bytes));
const result={sourceOnly:true,applied:false,frozenProposal:input,frozenProposalSHA256:sha(bytes),files,sharedWrites:0,productionWrites:0,actualArrivalParents:0,actualBoatyardJourneys:0,freshRestoreMainFrameCommitRequired:true,oldAndRestoredResourcesDrained:true,strictControlledCampaignPNGTracking:true,originalOwnerCastSheetUnchanged:true,expandedCastSheetSeparate:true,sourceHelperInputs:Object.fromEntries(await Promise.all(['scripts/coastalArrival-browser-navigation.mjs','scripts/firefox-art-recovery-requests.mjs','src/data/oasis/nativePeopleAtlas.js','src/data/oasis/nativePeopleAtlasBaseline.json'].map(async file=>[file,sha(await fs.readFile(file))]))),releaseReady:false};
await fs.writeFile(out+'/browser-proposals.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({guardedFutureBrowserCandidates:files.length,applied:false,actualArrivalParents:0,actualBoatyardJourneys:0}));
