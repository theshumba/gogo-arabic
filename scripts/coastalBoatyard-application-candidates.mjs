// Bind the frozen source, native atlas and silent browser candidates in one private graph.
// Registration still requires the whole actual Arrival cohort; preparation grants nothing.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {build} from 'esbuild';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const BASE='.local/complete-game-evidence';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const read=file=>fs.readFile(path.resolve(ROOT,file));
const json=async file=>JSON.parse((await read(file)).toString());

export async function prepareCoastalBoatyardApplication(output=BASE+'/coastalBoatyard-native-application-ready',browserProposal=BASE+'/coastalBoatyard-stable-handoff-registration/browser-proposals.json') {
  const basePath=BASE+'/coastalBoatyard-player-registration/shared-proposals.json';
  const bridgePath=BASE+'/native-people-atlas-registration/Boatyard/bridge-proposals.json';
  const browserAbsolute=await fs.realpath(path.resolve(ROOT,browserProposal));
  assert(browserAbsolute.startsWith(await fs.realpath(path.join(ROOT,BASE))+path.sep),'Use retained private browser candidates');
  const browserPath=path.relative(ROOT,browserAbsolute).split(path.sep).join('/');
  const mediaPath=BASE+'/coastalBoatyard-additive-media/media-candidates.json';
  const base=await json(basePath),bridge=await json(bridgePath),browser=await json(browserPath),media=await json(mediaPath);
  assert.equal(bridge.baseProposalSHA256,sha(await read(basePath)));
  assert.equal(media.baseProposalSHA256,sha(await read(basePath)));
  assert.deepEqual(bridge.baseFiles,base.files);
  for(const [file,expected]of Object.entries(browser.sourceHelperInputs))assert.equal(sha(await read(file)),expected,file);
  const pins=media.ownerMixedFilePins;
  for(const [file,expected]of Object.entries(pins))assert.equal(sha(await read(file)),expected,file);
  const rows=[...bridge.baseFiles,...bridge.files,...browser.files];assert.equal(rows.length,20);
  for(const row of bridge.generatedJsonCandidates)rows.push({...row,beforeSHA256:null,afterSHA256:sha(await read(row.candidate))});
  assert.equal(new Set(rows.map(row=>row.file)).size,22);
  const overrides=new Map();
  for(const row of rows) {
    assert(!Object.hasOwn(pins,row.file)&&!row.file.startsWith('public/'));
    const actual=await read(row.file).catch(e=>{if(e.code==='ENOENT')return null;throw e;});
    assert.equal(actual?sha(actual):null,row.beforeSHA256,row.file);
    const bytes=await read(row.candidate);assert.equal(sha(bytes),row.afterSHA256,row.candidate);
    if(!row.file.endsWith('.py'))overrides.set(path.resolve(ROOT,row.file),bytes.toString());
  }
  assert.equal(media.rows.length,160);
  for(const row of media.rows) {
    assert.equal(sha(await read(row.candidate)),row.sha256,row.candidate);
    const actual=await read(row.destination).catch(e=>{if(e.code==='ENOENT')return null;throw e;});
    assert.equal(actual?sha(actual):null,row.existingProductionSHA256,row.destination);
  }
  output=path.resolve(ROOT,output);assert(output.startsWith(path.join(ROOT,BASE)+path.sep));
  assert.equal(await fs.stat(output).catch(()=>null),null,'Preserve earlier preparation');await fs.mkdir(output);
  const plugin={name:'private-exact-boatyard-application',setup(api){
    api.onResolve({filter:/./},args=>{if(args.path.startsWith('.')){const file=path.resolve(path.dirname(args.importer||ROOT+'/entry.mjs'),args.path);if(overrides.has(file))return {path:file};}});
    api.onLoad({filter:/./},args=>{const contents=overrides.get(args.path);if(contents!==undefined)return {contents,loader:args.path.endsWith('.json')?'json':args.path.endsWith('.jsx')?'jsx':'js',resolveDir:path.dirname(args.path)};});
  }};
  const shared={bundle:true,packages:'external',format:'esm',logLevel:'silent',define:{'import.meta.env':'{}'},plugins:[plugin],write:false,metafile:true};
  const browserGraph=await build({...shared,entryPoints:['src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js'],platform:'browser',outdir:path.join(output,'browser-graph'),jsx:'automatic',loader:{'.css':'empty','.png':'dataurl','.jpg':'dataurl','.svg':'dataurl','.woff2':'dataurl'}});
  for(const file of browserGraph.outputFiles){await fs.mkdir(path.dirname(file.path),{recursive:true});await fs.writeFile(file.path,file.contents,{flag:'wx'});}
  await fs.writeFile(path.join(output,'browser-metafile.json'),JSON.stringify(browserGraph.metafile,null,2)+'\n',{flag:'wx'});
  const entry="export {OPENING_PLACEMENTS} from './src/data/opening/placements.js';export {WORDS} from './src/data/opening/learning.js';export {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';export {nativePeopleAtlasInfo} from './src/data/oasis/nativePeopleAtlas.js';";
  const compiler=await build({...shared,stdin:{contents:entry,resolveDir:ROOT,sourcefile:'private-boatyard-registration'},platform:'node',outfile:path.join(output,'compiler.mjs')});
  await fs.writeFile(compiler.outputFiles[0].path,compiler.outputFiles[0].contents,{flag:'wx'});
  const candidate=await import(pathToFileURL(compiler.outputFiles[0].path));
  const counts={maps:Object.keys(candidate.OPENING_PLACEMENTS.maps).length,cast:candidate.OPENING_PLACEMENTS.peopleRows.length,words:Object.keys(candidate.WORDS).length,trials:Object.keys(candidate.NATIVE_TRIALS).length};
  assert.deepEqual(counts,{maps:237,cast:223,words:591,trials:44});
  const atlas=candidate.nativePeopleAtlasInfo(candidate.OPENING_PLACEMENTS.peopleRows);
  assert.equal(atlas.filename,'people-cohort-223.png');assert.equal(atlas.height,5352);assert.equal(atlas.legacyRowCount,217);
  for(const [file,expected]of Object.entries(pins))assert.equal(sha(await read(file)),expected,file);
  for(const row of rows) {
    const target=path.join(output,'candidates',row.file);await fs.mkdir(path.dirname(target),{recursive:true});
    await fs.copyFile(path.resolve(ROOT,row.candidate),target,fs.constants.COPYFILE_EXCL);
    row.originalCandidate=row.candidate;row.candidate=path.relative(ROOT,target).split(path.sep).join('/');
    assert.equal(sha(await read(row.candidate)),row.afterSHA256);
  }
  const result={sourceOnly:true,applied:false,sourceAndJSONFiles:22,additiveMediaFiles:160,counts,atlas,rows,mediaReceipt:mediaPath,mediaReceiptSHA256:sha(await read(mediaPath)),baseProposalSHA256:sha(await read(basePath)),nativeBridgeProposalSHA256:sha(await read(bridgePath)),silentBrowserProposalSHA256:sha(await read(browserPath)),sourceScriptSHA256:sha(await read('scripts/coastalBoatyard-application-candidates.mjs')),browserGraphInputs:Object.keys(browserGraph.metafile.inputs).length,compilerSHA256:sha(compiler.outputFiles[0].contents),sourceHelperInputs:browser.sourceHelperInputs,ownerMixedFilePins:pins,applyRequiresWholeSuccessfulArrivalNormals:['reader','letters','beginner'],applyRequiresWholeSuccessfulCompiledPublic:true,applyRequiresIndependentPlayedCohort:true,productionWrites:0,browserLaunches:0,playback:0,actualArrivalParents:0,actualBoatyardJourneys:0,acceptedDistricts:36,acceptedPages:6,humanAcceptance:'pending',releaseReady:false,published:false};
  await fs.writeFile(path.join(output,'application-candidates.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
  return result;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const result=await prepareCoastalBoatyardApplication(process.argv[2],process.argv[3]);
  console.log(JSON.stringify({sourceOnly:true,sourceAndJSONFiles:result.sourceAndJSONFiles,additiveMediaFiles:result.additiveMediaFiles,counts:result.counts,castFilename:result.atlas.filename,productionWrites:0,browserLaunches:0,playback:0,published:false}));
}
