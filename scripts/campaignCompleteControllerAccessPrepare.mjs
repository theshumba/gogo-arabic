import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {transform} from 'esbuild';
import {parse} from '@babel/parser';
import {campaignCompleteControllerAccessSource,campaignCompleteControllerWorldSource,campaignCompleteControllerSceneSource,campaignCompleteCarryPresentationSource} from './campaignCompleteControllerAccessTemplates.mjs';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const OUT='.local/campaignCompleteControllerAccess';
const PRODUCT={path:'.local/campaignCompletePlayableProduct/builds/complete384-v3-20261013T0000Z/final-product.json',sha256:'abbb10dece383dc6290528b43a1d43a2db2058881a7fb5c5e012b24b85b7988d'};
const BASE_SHA='429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0';
const RESERVE=1610612736, BUDGET=2097152;
const WORLD='src/components/Opening/OpeningWorld.jsx',SCENE='src/game/scenes/OpeningScene.js',RUNTIME='src/game/systems/CampaignCompleteControllerAccess.js';
const CARRY=['coastalBoatyardSceneBridge','seaOfInkScene','coastalDeliveriesSceneBridge','coastalVoyageSceneBridge','palaceAudienceSceneBridge','palaceEndingSceneBridge','focusJourneysIntegration','gardenOfHarmonyRenderer'].map(file=>'src/data/oasis/'+file+'.js');
const API_FILES=['node_modules/phaser/package.json','node_modules/phaser/src/core/Config.js','node_modules/phaser/src/input/gamepad/GamepadPlugin.js','node_modules/phaser/src/input/gamepad/Gamepad.js','node_modules/phaser/src/input/gamepad/Button.js','node_modules/phaser/src/input/gamepad/events/BUTTON_DOWN_EVENT.js'];
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const stable=value=>JSON.stringify(value,null,2)+'\n';
function physical(file){if(typeof file!=='string'||path.posix.normalize(file)!==file||path.isAbsolute(file)||file.startsWith('../')||file.includes('\\')||file.includes('\0'))throw Error('Use an exact repository-relative source path');const absolute=path.resolve(ROOT,file);if(!absolute.startsWith(ROOT+path.sep))throw Error('Source path escaped the repository');return absolute;}
async function read(file){const absolute=physical(file),stat=await fs.lstat(absolute);if(!stat.isFile()||stat.isSymbolicLink()||await fs.realpath(absolute)!==absolute)throw Error('Pinned source must be an ordinary file: '+file);return fs.readFile(absolute);}
async function pin(ref){const bytes=await read(ref.path);if(sha(bytes)!==ref.sha256||ref.bytes!==undefined&&bytes.length!==ref.bytes)throw Error('Pinned input changed: '+ref.path);return bytes;}
async function capacity(extra=0){const stats=await fs.statfs(ROOT),free=Number(stats.bavail)*Number(stats.bsize);if(free<RESERVE+extra)throw Error('Keep the existing 1.5GiB reserve plus bounded controller source output');return free;}
async function write(file,contents){if(!file.startsWith(OUT+'/'))throw Error('Private construction must stay within its owned directory');await capacity(Buffer.byteLength(contents));await fs.mkdir(path.dirname(physical(file)),{recursive:true});await fs.writeFile(physical(file),contents,{flag:'wx'});return {path:file,sha256:sha(Buffer.from(contents)),bytes:Buffer.byteLength(contents)};}
const flags={sourceOnly:true,actualProductBuild:false,actualControllerPlayed:false,actualBrowser:false,actualTests:false,actualPlayed:false,actualNormalProgress:false,actualFSRS:false,actualNativeInstallation:false,actualOfflineAcceptance:false,playerAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false,published:false};

export async function prepareCampaignCompleteControllerAccess({id='controller-access-v1'}={}){
  if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(id))throw Error('Use a fresh private controller source edition name');
  const out=OUT+'/'+id;
  if(await fs.stat(physical(out)).then(()=>true,()=>false))throw Error('An existing controller source packet must remain immutable');
  const freeBytesBefore=await capacity(BUDGET),startedAtUTC=new Date().toISOString();
  const product=JSON.parse(await pin(PRODUCT));
  if(product.kind!=='campaign-complete-local-playable-product'||!product.actualProductCompiled||product.published)throw Error('The actual unpublished complete384 product is required');
  const compilerInputs=JSON.parse(await pin(product.actualCompilerInputs)),effective=new Map(compilerInputs.inputs.filter(row=>row.file).map(row=>[row.file,row]));
  await pin(product.sourceManifest);for(const layer of product.layers)await pin(layer);
  const packageJSON=JSON.parse(await read(API_FILES[0]));if(packageJSON.version!=='3.90.0')throw Error('The installed Phaser API version changed');
  const phaserAPI=[];for(const file of API_FILES){const bytes=await read(file);phaserAPI.push({path:file,sha256:sha(bytes),bytes:bytes.length});}
  const pins=[],outputs=new Map([[RUNTIME,campaignCompleteControllerAccessSource]]);
  for(const file of [WORLD,SCENE,...CARRY]){
    const row=effective.get(file);if(!row)throw Error('The actual complete384 compiler did not load '+file);
    const bytes=await pin(row),source=bytes.toString();pins.push({file,path:row.path,sha256:row.sha256,bytes:bytes.length});
    outputs.set(file,file===WORLD?campaignCompleteControllerWorldSource(source):file===SCENE?campaignCompleteControllerSceneSource(source):campaignCompleteCarryPresentationSource(file,source));
  }
  if(effective.has(RUNTIME))throw Error('The new controller module already has a predecessor');
  const sourceBytes=[...outputs.values()].reduce((sum,value)=>sum+Buffer.byteLength(value),0);if(sourceBytes>BUDGET)throw Error('Controller source exceeded its bounded output budget');
  const construction=[],files=[];
  for(const [file,source] of outputs){
    parse(source,{sourceType:'module',plugins:file.endsWith('.jsx')?['jsx']:[]});
    const result=await transform(source,{loader:file.endsWith('.jsx')?'jsx':'js',format:'esm',target:'firefox128',sourcefile:file});
    const compiled=await write(out+'/compiled/'+file.replace(/\.jsx?$/,'.mjs'),result.code);
    construction.push({file,construction:'Actual installed esbuild candidate module compilation',compiled,compiledSHA256:compiled.sha256,warnings:result.warnings.map(w=>w.text),exercised:false});
    const candidate=await write(out+'/source/'+file,source),before=effective.get(file)?.sha256||null;
    files.push({file,candidate:candidate.path,beforeSHA256:before,afterSHA256:candidate.sha256,bytes:candidate.bytes});
  }
  const descriptor={schemaVersion:1,baseProposalSHA256:BASE_SHA,label:'Complete384 controller input and reduced-motion presentation connections',parentProduct:PRODUCT,sourceManifest:product.sourceManifest,actualCompilerInputs:product.actualCompilerInputs,orderedPredecessorLayers:product.layers,files,media:[],...flags};
  const descriptorRef=await write(out+'/layer-overlay.json',stable(descriptor));
  const ownedFiles=[];for(const file of ['scripts/campaignCompleteControllerAccessPrepare.mjs','scripts/campaignCompleteControllerAccessTemplates.mjs','docs/complete-game/campaignCompleteControllerAccess.md']){const bytes=await read(file);ownedFiles.push({path:file,sha256:sha(bytes),bytes:bytes.length});}
  const ready={schemaVersion:1,kind:'campaign-complete-controller-access-private-construction',startedAtUTC,finishedAtUTC:new Date().toISOString(),sourceToolPID:process.pid,constructionReady:true,parentProduct:PRODUCT,sourceManifest:product.sourceManifest,actualCompilerInputs:product.actualCompilerInputs,orderedPredecessorLayers:product.layers,descriptor:descriptorRef,ownedFiles,sourceRows:files.length,sparseSourceRows:files,effectivePredecessorPins:pins,actualConstruction:construction,installedPhaserVersion:packageJSON.version,installedPhaserAPIPins:phaserAPI,mapping:{movement:'D-pad or dominant left-stick axis through the existing walker.tick',interaction:'A / standard button 0 rising edge through existing scene.talk',run:'Hold B / standard button 1 using existing run and walk commands'},inputReset:['scene freeze','travel','hidden document','window blur','pad disconnect','scene shutdown'],neutralRearm:true,keyboardDirectionPrecedence:true,reducedMotion:'Existing settings or media preference; copied presentation frame/poseFrame/nativeFrame/lift only',simulationUnchanged:true,normalDemoGuardsUnchanged:true,normalDemoStorageUnchanged:true,learningEvidenceUnchanged:true,ports3001And3248Untouched:true,newMediaBytes:0,testsSkippedByUser:true,browserSkippedByUser:true,retainedErrors:[],freeBytesBefore,freeBytesAfter:await capacity(),...flags};
  const readyRef=await write(out+'/ready.json',stable(ready));
  return {ready:readyRef,descriptor:descriptorRef,pid:process.pid,sourceRows:files.length,newMediaBytes:0,actualCandidateModulesCompiled:true,actualTests:false,actualProductBuild:false,actualControllerPlayed:false};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const index=process.argv.indexOf('--id');
  try{console.log(JSON.stringify(await prepareCampaignCompleteControllerAccess({id:index<0?'controller-access-v1':process.argv[index+1]})));}
  catch(error){const failure={failure:'CONTROLLER_ACCESS_CONSTRUCTION_REFUSED',message:error.message,pid:process.pid,atUTC:new Date().toISOString(),...flags};try{failure.retainedError=await write(OUT+'/failures/'+Date.now()+'-'+process.pid+'.json',stable(failure));}catch(retainError){failure.retainedErrorMessage=retainError.message;}console.error(JSON.stringify(failure));process.exitCode=1;}
}
