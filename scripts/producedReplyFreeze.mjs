// Freeze own exact allowlist, preserve the original baseline and every concurrent before/current delta.
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const out='.local/producedReply',sha=b=>createHash('sha256').update(b).digest('hex');
async function files(dir){const rows=[];for(const d of await fs.readdir(dir,{withFileTypes:true})){const p=dir+'/'+d.name;if(d.isDirectory())rows.push(...await files(p));else if(d.isFile())rows.push(p);}return rows;}
const allowlist='docs/complete-game/producedReplyAllowlist.json',owned=(await Promise.all(['src','scripts','tests','docs/complete-game'].map(files))).flat().filter(p=>/\/(producedReply|ProducedReply)[^/]*$/.test(p)&&p!==allowlist).sort(),ownedHashes={};
for(const p of owned)ownedHashes[p]=sha(await fs.readFile(p));
const resources=JSON.parse(await fs.readFile('docs/complete-game/producedReplyResources.json','utf8')),proof=JSON.parse(await fs.readFile(out+'/source-proof.json','utf8')),persist=JSON.parse(await fs.readFile(out+'/persist-proof.json','utf8')),integration=JSON.parse(await fs.readFile(out+'/integration.json','utf8'));
assert.equal(resources.actualToolReceipts.length,5);for(const t of resources.actualToolReceipts){assert.equal(t.actualExit,0);assert.equal(sha(await fs.readFile(t.output)),t.sha256);}
assert((await fs.readFile(out+'/final-tests.log','utf8')).includes('27 passed (27)'));assert.equal(proof.graphs.length,6);assert.equal(proof.routing.length,6);assert.equal(proof.exactCanonicalMedia.length,49);assert.equal(persist.rows.length,2);assert.equal(integration.candidates.length,2);assert(integration.applicationUnapplied);
for(const[p,h]of Object.entries(resources.resourceSHA256))assert.equal(sha(await fs.readFile(p)),h,'Resource changed: '+p);
for(const m of proof.exactCanonicalMedia)assert.equal(sha(await fs.readFile(m.file)),m.sha256,'Canonical media changed: '+m.file);
await fs.writeFile(allowlist,JSON.stringify({namespace:'producedReply',files:ownedHashes,sourceOnly:true,applicationUnapplied:true},null,2));ownedHashes[allowlist]=sha(await fs.readFile(allowlist));
const before=JSON.parse(await fs.readFile(out+'/protected-before.json','utf8')),deltas=[];let unchanged=0;
for(const[p,h]of Object.entries(before)){let current;try{current=sha(await fs.readFile(p));}catch(e){assert.equal(e.code,'ENOENT');current='MISSING';}if(current===h)unchanged++;else deltas.push({path:p,before:h,current,ownership:'Concurrent external file, never written by producedReply'});}
assert.equal(Object.keys(before).length,14236,'Immutable original baseline must not be replaced');
const frozen=Object.keys(before).filter(p=>/(worldSoundscapes|WorldSoundscapes|worldAccess|WorldAccess|gardenOfHarmony|GardenOfHarmony|focusJourneys|FocusJourneys|professionDepth|ProfessionDepth|palace|Palace|mountainScholar|MountainScholar|learnerVoice|LearnerVoice)/.test(p));for(const p of frozen)assert(!deltas.some(d=>d.path===p),'Frozen source changed: '+p);
const evidence={};for(const p of(await files(out)).filter(p=>!p.endsWith('/source-evidence.json')&&!/\/freeze[^/]*\.log$/.test(p)))evidence[p]=sha(await fs.readFile(p));
const failures=[
 ['tests-third.log','Component act was imported from Vitest instead of installed React; five failed, nineteen passed.'],
 ['tests-fourth.log','Unscoped status query matched original and optional regions; one failed, twenty-three passed.'],
 ['source-first.log','Vite BASE_URL unavailable in Node; fixed private exact source environment fixture.'],
 ['source-second.log','Actual native backup rejected structurally incomplete source parent; fixed native full chapter fixture, never a played parent.'],
 ['persist-first.log','Trailing comment swallowed source-extracted whitelist closing bracket; fixed extraction newline.'],
 ['source-fourth.log','Compiled person was incorrectly sought among object interactions; fixed actual people collection and native target routing.'],
].map(([name,reason])=>({log:out+'/'+name,actualExit:1,reason,sha256:evidence[out+'/'+name]}));for(const f of failures)assert(f.sha256);
const receipt={namespace:'producedReply',sourceOnly:true,applicationUnapplied:true,ownedCount:Object.keys(ownedHashes).length,owned:ownedHashes,baselineCount:Object.keys(before).length,unchanged,deltas,initialBaselineKept:true,frozenPinsChecked:frozen.length,evidence,actualToolReceipts:resources.actualToolReceipts,checks:{scopedVitest:27,actualNativeProfileModeGraphs:6,nativeCodecProfileModeRoundTrips:6,compiledPersonRoutes:6,installedScopedPersistModes:2,guardedCoastalHosts:2,guardedSaveVariants:2,authoredContexts:48,canonicalMedia:49,earlierLearningStoryPreserved:true,changedSourceMissingAnchorRejected:true,withFrozenAccessSoundscapeLeafFixtures:true,withFrozenLearnerVoiceSaveCandidate:true},retainedFailures:failures,browserRuns:0,hardwareRuns:0,playback:0,microphone:0,recording:0,network:0,newCampaignWords:0,newModelRows:0,newMediaFiles:0,newMaps:0,newCast:0,noSharedWrites:true,acceptance:{player:false,native:false,qualifiedAcceptableVariants:false,human:false,owner:false},limits:'Source/React/Redux/Audio-event/clock/parent and in-memory persistence fixtures only. No played predecessor, actual device input/model playback, shared registration, acceptable-answer approval, typed-as-speaking credit or published feature.'};
await fs.writeFile(out+'/source-evidence.json',JSON.stringify(receipt,null,2));
console.log({ownedCount:receipt.ownedCount,allowlistSHA256:ownedHashes[allowlist],receiptSHA256:sha(await fs.readFile(out+'/source-evidence.json')),resourcesSHA256:ownedHashes['docs/complete-game/producedReplyResources.json'],integrationSHA256:sha(await fs.readFile(out+'/integration.json')),sourceProofSHA256:sha(await fs.readFile(out+'/source-proof.json')),baselineCount:receipt.baselineCount,unchanged,deltas,frozenPinsChecked:frozen.length,browserRuns:0,playback:0});
