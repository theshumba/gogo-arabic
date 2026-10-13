import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {loadCampaignCompletePocketProductMedia,assertCampaignCompletePocketProductRequest,POCKET_PRODUCT_PACKETS,pocketProductFingerprint,pocketProductSameFile} from './campaignCompletePocketProductMedia.mjs';
import {ROOT,ENGINE,ENV,pin,ref,physical,loadContext,verifyManifest,sourcePlugin,requireCapacity,sha,stable} from './campaignCompletePreviewCore.mjs';

assert.equal(process.env.CAMPAIGN_COMPLETE_PLAYABLE_ROOT_BUILD,'1');
assert.equal(process.argv.length,4);
const specRef={path:process.argv[2],sha256:process.argv[3]}, spec=JSON.parse(await pin(specRef));
assert.equal(spec.kind,'campaign-complete-playable-build-request');
const additive=await loadCampaignCompletePocketProductMedia();
const normalizedLayerRef=assertCampaignCompletePocketProductRequest(spec,additive);
await pin(normalizedLayerRef);await pin(spec.recitationMediaABI);
const compilerDependencies=await Promise.all(['scripts/campaignCompletePocketProductBuild.mjs','scripts/campaignCompletePocketProductMedia.mjs','scripts/campaignCompletePreviewCore.mjs'].map(file=>ref(file)));
const manifest=await verifyManifest(JSON.parse(await pin(spec.sourceManifest)));
const mediaProduct=JSON.parse(await pin(spec.mediaProduct));
assert.equal(mediaProduct.actualProductCompiled,true);assert.equal(mediaProduct.published,false);
const mediaInventory=JSON.parse(await pin(mediaProduct.privateInventory));
const entry=JSON.parse(await pin(spec.entryDescriptor));
assert.equal(entry.parent.sha256,spec.sourceManifest.sha256);
await pin(entry.entry);await pin(entry.template);await pin(entry.bootstrap);
const layerPaths=[];
for(const layer of spec.layers){await pin(layer);layerPaths.push(layer.path);}
const output=spec.outputDirectory;
assert(output.startsWith('.local/campaignCompletePlayableProduct/builds/')&&!output.includes('..'));
await assert.rejects(fs.access(physical(output)),{code:'ENOENT'});
const startedAtUTC=new Date().toISOString();
await requireCapacity(64*1024*1024);
const write=async(file,bytes)=>{await fs.mkdir(path.dirname(physical(file)),{recursive:true});await fs.writeFile(physical(file),bytes,{flag:'wx'});return ref(file);};
const writeJSON=(file,value)=>write(file,Buffer.from(stable(value)));
const context=await loadContext([...manifest.overlays.map(row=>row.path),...layerPaths]);
const expectedMedia=new Map(manifest.media.map(row=>[row.file,row]));
for(const row of additive.media.values()){assert(!expectedMedia.has(row.file),'Additive media conflicts with original media');expectedMedia.set(row.file,row);}
assert.equal(context.media.size,expectedMedia.size,'No undeclared media can enter the Pocket product');
for(const [file,expected] of expectedMedia){const actual=context.media.get(file);assert(actual&&actual.sha256===expected.sha256&&actual.bytes===expected.bytes,'Registered finite media changed: '+file);if(additive.media.has(file))assert.equal(actual.path,expected.path);}
const completeENV={...ENV,MODE:'complete-local-game'}, loaded=new Map();
const result=await build({absWorkingDir:ROOT,entryPoints:[physical(entry.entry.path)],bundle:true,splitting:true,format:'esm',platform:'browser',target:'firefox128',jsx:'automatic',minify:true,
  define:{'import.meta.env':JSON.stringify(completeENV),'process.env.NODE_ENV':'"production"'},
  outdir:physical(output+'/site'),entryNames:'assets/game-[hash]',chunkNames:'assets/chunk-[hash]',assetNames:'assets/bundled-[hash]',
  metafile:true,write:false,legalComments:'inline',charset:'utf8',logLevel:'warning',
  loader:{'.png':'file','.svg':'file','.woff':'file','.woff2':'file','.ttf':'file','.otf':'file'},plugins:[sourcePlugin(context,loaded)]});
await writeJSON(output+'/raw-compiler-metafile.json',result.metafile);
const inputs=[], syntheticInputs=[], suffix=" with { type: 'json' }";
for(const [raw,details] of Object.entries(result.metafile.inputs)){
  if(raw==='<define:import.meta.env>'){syntheticInputs.push({raw,kind:'esbuild-generated-define',declaredValue:JSON.stringify(completeENV),declaredValueSHA256:sha(Buffer.from(JSON.stringify(completeENV))),reportedCompilerBytes:details.bytes,physicalFile:false,imports:details.imports});continue;}
  assert(!raw.startsWith('<'),'Unknown generated compiler input');
  const typed=raw.endsWith(suffix), measured=typed?raw.slice(0,-suffix.length):raw;
  if(typed)assert(measured.endsWith('.json'));
  const row=measured.startsWith('campaign-preview-source:')?loaded.get(measured.slice('campaign-preview-source:'.length)):await ref(measured);
  assert(row,'Missing measured source input: '+raw);assert.equal(row.bytes,details.bytes);
  inputs.push({...row,rawCompilerInput:raw,imports:details.imports,...(typed?{importAttributes:{type:'json'}}:{})});
}
assert.equal(inputs.length+syntheticInputs.length,Object.keys(result.metafile.inputs).length);
assert(inputs.some(row=>row.path===ENGINE.path),'Full original Phaser must actually compile');
for(const file of ['src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/store/store.js','src/data/vocabularyExpanded.js'])assert(loaded.has(file),file);
const emittedEntry=Object.entries(result.metafile.outputs).find(([,row])=>row.entryPoint===entry.entry.path);
assert(emittedEntry&&emittedEntry[1].cssBundle,'Actual entry and CSS output required');
const toURL=file=>'/'+path.relative(physical(output+'/site'),path.resolve(ROOT,file));
const moduleURL=toURL(emittedEntry[0]), cssURL=toURL(emittedEntry[1].cssBundle);
const served=[];
for(const file of result.outputFiles){const logical=path.relative(ROOT,file.path);assert(logical.startsWith(output+'/site/'));await requireCapacity(file.contents.length);const row=await write(logical,Buffer.from(file.contents));served.push({...row,file:path.relative(physical(output+'/site'),file.path),borrowed:false});}
const templates=await import(pathToFileURL(physical(entry.template.path)).href);
const variablesCSS=(await pin(entry.origination.approvedExistingTheme)).toString();
const originalHTML=(await pin(entry.origination.existingFontFaceHTML)).toString();
const fontFaceCSS=originalHTML.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1]||'';
const html=templates.campaignCompletePlayableEntryHTMLSource({moduleURL,cssURL,variablesCSS,fontFaceCSS});
for(const [file,bytes] of [['index.html',Buffer.from(html)],['bootstrap.js',await pin(entry.bootstrap)]]){const row=await write(output+'/site/'+file,bytes);served.push({...row,file,borrowed:false});}
const oldFiles=new Map(mediaInventory.files.map(row=>[row.file,row]));
for(const expected of manifest.media){const old=oldFiles.get(expected.file);assert(old&&old.sha256===expected.sha256&&old.bytes===expected.bytes,'Actual immutable media mismatch: '+expected.file);await pin(old);served.push({...old,file:expected.file,borrowed:true});}
for(const row of additive.media.values()){await pocketProductFingerprint(row);served.push({...row});}
assert.equal(new Set(served.map(row=>row.file)).size,served.length,'No conflicting served file paths');
for(const row of inputs)await pin(row);
await verifyManifest(manifest);for(const layer of spec.layers)await pin(layer);await pin(entry.template);await pin(specRef);await pin(spec.entryDescriptor);await pin(spec.mediaProduct);
for(const dependency of compilerDependencies)await pin(dependency);await pin(normalizedLayerRef);await pin(spec.recitationMediaABI);
const finalAdditive=await loadCampaignCompletePocketProductMedia();
for(const [file,signature] of additive.signatures)assert(pocketProductSameFile(signature,finalAdditive.signatures.get(file)),'Additive backing file changed during source compilation');
const additiveMedia=await writeJSON(output+'/additive-media.json',{schemaVersion:1,kind:'campaign-complete-pocket-finite-served-media',packets:additive.packets,files:[...additive.media.values()],fileCount:24,recitationFiles:22,homeScreenFiles:2,totalBytes:additive.totalBytes,physicalMediaCopied:0,normalizedRecitationLayer:{source:POCKET_PRODUCT_PACKETS.recitationLayer,derived:normalizedLayerRef,change:'media.file additionally declares identical media.destination'},actualBackingFilesPinned:true,published:false});
const inputRecord=await writeJSON(output+'/actual-compiler-inputs.json',{inputs,syntheticInputs,rawMetafileInputCount:Object.keys(result.metafile.inputs).length,sourceModulesActuallyLoaded:loaded.size,fullPhaser:true,fullVocabulary:true,minifiedProductionOutput:true});
const inventory=await writeJSON(output+'/core-served-files.json',{schemaVersion:1,files:served.sort((a,b)=>a.file.localeCompare(b.file)),copiedMediaBytes:0,borrowedImmutableMediaFiles:manifest.media.length,borrowedPocketMediaFiles:24,additiveMedia});
const product={schemaVersion:1,kind:'campaign-complete-local-core-product',request:specRef,startedAtUTC,finishedAtUTC:new Date().toISOString(),actualBuildPID:process.pid,actualExecArgv:process.execArgv,
  compiler:await ref('scripts/campaignCompletePocketProductBuild.mjs'),compilerDependencies,recitationMediaABI:spec.recitationMediaABI,normalizedRecitationLayer:normalizedLayerRef,originalRecitationLayerPinned:spec.originalRecitationLayerPinned,additiveMedia,additiveMediaPackets:additive.packets,sourceManifest:spec.sourceManifest,entryDescriptor:spec.entryDescriptor,layers:spec.layers,
  immutableMediaProduct:spec.mediaProduct,site:output+'/site',moduleURL,cssURL,servedFiles:inventory,actualCompilerInputs:inputRecord,
  sourceModulesActuallyLoaded:loaded.size,actualPhysicalInputRecords:inputs.length,syntheticCompilerInputs:syntheticInputs.length,
  fullOriginalPhaser:true,fullOriginalVocabulary:true,originalRexInputsWhenImported:inputs.filter(row=>row.path.startsWith('node_modules/phaser3-rex-plugins/')).length,
  actualProductCompiled:true,normalAndDemoEntryBuilt:true,nativeWorkerBindingPending:true,actualInstalled:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,
  testsRun:false,browserLaunches:0,playThroughs:0,published:false,freeBytesAfterBuild:await requireCapacity()};
const receipt=await writeJSON(output+'/core-product.json',product);console.log(JSON.stringify({receipt,inventory,moduleURL,cssURL,actualProductCompiled:true,copiedMediaBytes:0,additiveMedia,additiveMediaFiles:24,sourceModulesActuallyLoaded:loaded.size,published:false}));
