// Prepare private travel derivatives and unapplied one-spread product candidates only.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {GUIDED_BOATYARD_ROOT,guidedBoatyardSHA,guidedBoatyardAppliedHost as v5Host} from './guidedBoatyardPrepareV5.mjs';
export {GUIDED_BOATYARD_ROOT,guidedBoatyardSHA};
export const GUIDED_BOATYARD_MANIFEST='.local/guidedBoatyard/preparation6-public-travel/manifest.json';
const out='.local/boatyardPublicTravel',V5='.local/guidedBoatyard/preparation5/manifest.json',V5_SHA='c3e428f7aa0fa582f1c7bff1a09701b4e2c92d6ba01c6c264b39166741c29c45',read=file=>fs.readFile(path.resolve(GUIDED_BOATYARD_ROOT,file)),sha=guidedBoatyardSHA;
export async function guidedBoatyardAppliedHost(){
 const host=await v5Host(),baseline=JSON.parse(await read(out+'/baseline.json'));
 for(const [file,hash] of Object.entries(baseline.pins))assert.equal(sha(await read(file)),hash,file);
 const bytes=await read(V5);assert.equal(sha(bytes),V5_SHA);const v5=JSON.parse(bytes);assert.deepEqual(v5.host,host);
 const original18={[V5]:sha(bytes),...v5.runtimeProvenancePins,...v5.executables,...Object.fromEntries(v5.rows.map(row=>[row.candidate,row.loadedSHA256]))};assert.equal(Object.keys(original18).length,18);assert.deepEqual(original18,baseline.v5ProvenancePins);
 const ready=JSON.parse(await read('.local/guidedBoatyard/diagnosis5/ready-source-hashes.json'));for(const [file,hash] of Object.entries({...ready.files,...ready.privateArtifactPins}))assert.equal(sha(await read(file)),hash,file);
 return host;
}
export function deriveBoatyardPublicJourney(text){const needle='await world.travel(map)';assert.equal(text.split(needle).length-1,2);const prefix="import {boatyardPublicTravel} from './boatyardPublicTravelControls.mjs';\n";return prefix+text.replaceAll(needle,'await boatyardPublicTravel(world,h,map)');}
export function deriveBoatyardPublicDriver(text){const needle="await publicWorld.travel('coastalBoatyardGate')";assert.equal(text.split(needle).length-1,2);const prefix="import {boatyardPublicTravel} from './boatyardPublicTravelControls.mjs';\n";return prefix+text.replaceAll(needle,"await boatyardPublicTravel(publicWorld,demo,'coastalBoatyardGate')");}
export async function prepareBoatyardPublicTravel(){
 const host=await guidedBoatyardAppliedHost(),baseline=JSON.parse(await read(out+'/baseline.json')),v5=JSON.parse(await read(V5)),directory=path.dirname(GUIDED_BOATYARD_MANIFEST);
 await assert.rejects(fs.access(path.resolve(GUIDED_BOATYARD_ROOT,directory)));const productRows=[];
 for(const [edition,beforePath] of [['original',baseline.originalWorld],['actual-finite-native',baseline.actualFiniteNativeWorld]]){
  const before=await read(beforePath),text=before.toString(),needle='const names = { ...COASTAL_ARRIVAL_NAMES,';assert.equal(text.split(needle).length-1,1);
  const candidate=out+'/product-candidates/'+edition+'/src/components/Opening/OpeningWorld.jsx',after=text.replace(needle,'const names = { ...COASTAL_BOATYARD_NAMES, ...COASTAL_ARRIVAL_NAMES,');await fs.mkdir(path.dirname(path.resolve(GUIDED_BOATYARD_ROOT,candidate)),{recursive:true});await fs.writeFile(path.resolve(GUIDED_BOATYARD_ROOT,candidate),after,{flag:'wx'});
  productRows.push({file:'src/components/Opening/OpeningWorld.jsx',edition,beforePath,beforeSHA256:sha(before),candidate,afterSHA256:sha(Buffer.from(after)),onlyOneNamesSpread:true,allOtherOriginalOrFiniteNativeBytesExact:true,applied:false});
 }
 const product={schema:1,sourceOnly:true,rows:productRows,actualFiniteNativeCohort:{path:'.local/nativeRestoreIntegration/root-preparations/root-native-restore-v2-20261012T031932Z/nativeStreamingApplication-cohort.json',sha256:'f8b4ef585ae6c167b87190b24eeb2528b621ffd3fd91d1e8c23478cebb480369'},ordinaryOrNativeApplication:false,actualBuild:false,actualInstalled:false,published:false};await fs.writeFile(path.resolve(GUIDED_BOATYARD_ROOT,out+'/product-proposal.json'),JSON.stringify(product,null,2)+'\n',{flag:'wx'});
 const rows=[v5.rows[0]];
 for(const [file,parentCandidate,parentSHA256,derive] of [['scripts/coastalBoatyardFirefoxDriver.mjs',v5.rows[1].candidate,v5.rows[1].loadedSHA256,deriveBoatyardPublicDriver],['scripts/coastalBoatyard-player-public-journey.mjs','scripts/coastalBoatyard-player-public-journey.mjs','8b7d82906a199f761e6bcac6868b03570755faecc6c592cf966a6aaac4fa8fb1',deriveBoatyardPublicJourney]]){
  const before=await read(file),inherited=await read(parentCandidate);assert.equal(sha(inherited),parentSHA256);const text=derive(inherited.toString()),retained=directory+'/before/'+file,candidate=directory+'/candidates/'+file;
  for(const target of [retained,candidate])await fs.mkdir(path.dirname(path.resolve(GUIDED_BOATYARD_ROOT,target)),{recursive:true});await fs.writeFile(path.resolve(GUIDED_BOATYARD_ROOT,retained),before,{flag:'wx'});await fs.writeFile(path.resolve(GUIDED_BOATYARD_ROOT,candidate),text,{flag:'wx'});
  rows.push({file,originalSHA256:sha(before),retained,candidate,loadedSHA256:sha(Buffer.from(text)),inheritedCandidate:{path:parentCandidate,sha256:parentSHA256},onlyTwoPublicTravelExpressionsAndImportChanged:true,allOriginalAssertionsExact:true,originalDiskSourceUnchanged:true});
 }
 const executables={};for(const file of ['scripts/boatyardPublicTravelControls.mjs','scripts/boatyardPublicTravelPrepare.mjs','scripts/boatyardPublicTravelFirefox.mjs'])executables[file]=sha(await read(file));
 const manifest={...v5,schemaVersion:1,version:6,scope:'Separate public travel correction for fresh normal and public continuations',host,rows,executables,runtimeProvenancePins:baseline.v5ProvenancePins,inheritedV5:{path:V5,sha256:V5_SHA,provenancePins:18,movementCandidate:rows[0].candidate,movementCandidateSHA256:rows[0].loadedSHA256},productProposal:{path:out+'/product-proposal.json',sha256:sha(await read(out+'/product-proposal.json'))},productCandidatesApplied:false,supportedModes:['normal','public'],defaultMode:'public',freshWholePublicJourneyRequired:true,freshWholeNormalJourneyRequired:true,noFailedRunResumeOrStitchedParent:true,originalNormalModeRunsUnchanged:true,originalNormalStoryAndTrialBytesExact:true,actualV6Preflight:false,actualV6WholeJourney:false,actualBrowser:false,actualPlayerAcceptance:false,published:false};
 await fs.writeFile(path.resolve(GUIDED_BOATYARD_ROOT,GUIDED_BOATYARD_MANIFEST),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify({manifest:GUIDED_BOATYARD_MANIFEST,sha256:sha(await read(GUIDED_BOATYARD_MANIFEST)),rows:3,inheritedV5Pins:18,inheritedV5MovementSHA256:rows[0].loadedSHA256,productRows,sourceOnly:true,actualBrowser:false,published:false}));return manifest;
}
if(process.argv[1]===fileURLToPath(import.meta.url))await prepareBoatyardPublicTravel();
