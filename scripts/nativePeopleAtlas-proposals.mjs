// Private derived transitions preserve the frozen proposals and original sheet.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out='.local/complete-game-evidence/native-people-atlas-registration';
const scene='src/game/scenes/OpeningScene.js';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const importLine="import {nativePeopleAtlasInfo} from '../../data/oasis/nativePeopleAtlas.js';\n";
const assetLine='const assetRoot = `${import.meta.env.BASE_URL}assets/opening/`;';
const guard="\nconst peopleAtlas=nativePeopleAtlasInfo(OPENING_PLACEMENTS.peopleRows);\nif(!peopleAtlas)throw Error('The registered native cast must preserve every original atlas row.');";
const oldPath='const path = `${assetRoot}${id}.png`;';
const newPath="const path = `${assetRoot}${id==='people'?peopleAtlas.filename:id+'.png'}`;";
async function read(file){return fs.readFile(path.join(ROOT,file));}
async function save(file,bytes){const dest=path.join(ROOT,file);await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,bytes);}
async function json(file){const bytes=await read(file);return{bytes,value:JSON.parse(bytes)};}
function overlay(bytes){
 const source=bytes.toString();
 assert(!source.includes(importLine));
 assert.equal(source.split(assetLine).length,2);
 assert.equal(source.split(oldPath).length,2);
 const candidate=importLine+source.replace(assetLine,assetLine+guard).replace(oldPath,newPath);
 assert.equal(candidate.slice(importLine.length).replace(assetLine+guard,assetLine).replace(newPath,oldPath),source,'Only the atlas import, row guard and file path change');
 return Buffer.from(candidate);
}
export async function prepareNativePeopleAtlasProposals(){
 const helperInputs=await Promise.all(['src/data/oasis/nativePeopleAtlas.js','src/data/oasis/nativePeopleAtlasBaseline.json'].map(async file=>({file,sha256:sha(await read(file))})));
 const originalScene=await read(scene),ownerSheet=await read('public/assets/opening/people.png');
 const baseline=(await json('src/data/oasis/nativePeopleAtlasBaseline.json')).value;
 assert.equal(sha(ownerSheet),baseline.sha256);
 const bridgeFile='.local/complete-game-evidence/coastalBoatyard-player-bridge-registration/bridge-proposals.json';
 const bridge=await json(bridgeFile),row=bridge.value.files.find(row=>row.file===scene);
 assert(row);assert.equal(sha(originalScene),row.beforeSHA256);
 const originalCandidate=await read(row.candidate);assert.equal(sha(originalCandidate),row.afterSHA256);
 const candidate=overlay(originalCandidate),oldBoatyardHash=row.afterSHA256,newBoatyardHash=sha(candidate),derivedBridge=structuredClone(bridge.value);
 const nextRow=derivedBridge.files.find(row=>row.file===scene);
 nextRow.candidate=out+'/Boatyard/'+scene;nextRow.afterSHA256=newBoatyardHash;
 derivedBridge.nativeAtlasOverlay={frozenProposal:bridgeFile,frozenProposalSHA256:sha(bridge.bytes),sourceOnly:true,applied:false,originalSheetSHA256:sha(ownerSheet),helperInputs};
 await save(nextRow.candidate,candidate);
 await save(out+'/Boatyard/bridge-proposals.json',JSON.stringify(derivedBridge,null,2)+'\n');
 const transitions=[],hashes=new Map([[oldBoatyardHash,newBoatyardHash]]);
 for(const stage of ['Travel','Islets','Deliveries','Voyage','Scholar']){
  const file='.local/coastalPlayerIntegration/stages/'+stage+'/stage.json',frozen=await json(file),derived=structuredClone(frozen.value),sourceRow=derived.files.find(row=>row.file===scene);
  assert(sourceRow);assert(hashes.has(sourceRow.expectedCurrentSHA256));
  const source=await read(sourceRow.candidate);assert.equal(sha(source),sourceRow.afterSHA256);
  const patched=overlay(source),originalAfter=sourceRow.afterSHA256;
  sourceRow.candidate=out+'/'+stage+'/candidates/'+scene;
  sourceRow.expectedCurrentSHA256=hashes.get(sourceRow.expectedCurrentSHA256);
  sourceRow.baseSHA256=newBoatyardHash;sourceRow.afterSHA256=sha(patched);
  derived.baseInputs.push({file,sha256:sha(frozen.bytes)},...helperInputs);
  derived.nativeAtlasOverlay={frozenTransition:file,frozenTransitionSHA256:sha(frozen.bytes),sourceOnly:true,applied:false,originalSheetSHA256:sha(ownerSheet)};
  hashes.set(originalAfter,sourceRow.afterSHA256);
  await save(sourceRow.candidate,patched);
  const transition=out+'/'+stage+'/stage.json',body=JSON.stringify(derived,null,2)+'\n';await save(transition,body);
  transitions.push({stage,transition,transitionSHA256:sha(body),originalSceneSHA256:originalAfter,derivedSceneSHA256:sourceRow.afterSHA256,expectedCurrentSceneSHA256:sourceRow.expectedCurrentSHA256});
 }
 assert.equal(sha(await read(scene)),sha(originalScene));assert.equal(sha(await read('public/assets/opening/people.png')),baseline.sha256);
 assert.equal(sha(await read(bridgeFile)),sha(bridge.bytes));
 const receipt={sourceOnly:true,applied:false,actualBrowserAccepted:false,originalRuntimeUnchanged:true,originalSheetUnchanged:true,originalSheetSHA256:baseline.sha256,originalRowCount:baseline.rowCount,helperInputs,derivedBridge:out+'/Boatyard/bridge-proposals.json',derivedBoatyardSceneSHA256:newBoatyardHash,transitions};
 await save(out+'/source-receipt.json',JSON.stringify(receipt,null,2)+'\n');
 return receipt;
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await prepareNativePeopleAtlasProposals(),null,2));
