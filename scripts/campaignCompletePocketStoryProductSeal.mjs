import fs from 'node:fs/promises';
import {loadCampaignCompletePocketStoryProductMedia,assertCampaignCompletePocketStoryProductRequest} from './campaignCompletePocketStoryProductMedia.mjs';
import {assertCampaignCompletePocketMediaContext} from './campaignCompletePocketProductMediaV2.mjs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {transform,build} from 'esbuild';
import {ROOT,ref,pin,physical,stable,requireCapacity,sha,loadContext} from './campaignCompletePreviewCore.mjs';
import {pocketProductPinnedJSON,POCKET_PRODUCT_MEDIA_ABI,pocketProductFingerprint} from './campaignCompletePocketProductMedia.mjs';

assert.equal(process.argv.length,4,'Supply the source-only parent request and its exact SHA256');
const requestRef={path:process.argv[2],sha256:process.argv[3]},request=await pocketProductPinnedJSON(requestRef);
const frozen=[
 {path:'scripts/campaignCompletePlayableProductBuild.mjs',sha256:'b5c7084a60fe970a9be56504273e80e39669a5410224b77ee6bb213ad2740349',bytes:7709},
 {path:'scripts/campaignCompletePlayableProductNextServe.mjs',sha256:'d052732b8a522de2f4694d637badb824ca39622e83d81a183481e3fa2ca5c206',bytes:9325},
 {path:'scripts/campaignCompletePlayableProductNextLauncher.mjs',sha256:'639f952fa5f1718d26e6e5b04612e3897b453915826f15ee14619f513907c65d',bytes:7275},
 {path:'scripts/campaignCompletePlayableProductNextFinalize.mjs',sha256:'e3b1073c7b50b53d7db5060479ac15706c859d7f9431ff7324d8f1612e60ca88',bytes:3026},
 {path:'scripts/campaignCompletePreviewCore.mjs',sha256:'ccd466e6dd2b28471d68552827822d573a4e63225abfc32c3c428e73f5da5d3d',bytes:22702},
];
for(const row of frozen)await pin(row);
await requireCapacity(1048576);
const additive=await loadCampaignCompletePocketStoryProductMedia(),normalizedRef=assertCampaignCompletePocketStoryProductRequest(request,additive);
const normalized=await pocketProductPinnedJSON(normalizedRef),abi=await pocketProductPinnedJSON(POCKET_PRODUCT_MEDIA_ABI);
assert.deepEqual(normalized.files,additive.recitationLayer.files);
assert.deepEqual(normalized.media.map(({destination,...row})=>{assert.equal(destination,row.file);return row;}),additive.recitationLayer.media);
assert.deepEqual(abi.normalizedRecitationLayer,normalizedRef);
for(const row of request.layers)await pin(row);
const priorOwnership={path:'docs/complete-game/campaignCompletePocketProductV2OwnedFiles.json',sha256:'3c3d4edcb9005d86fce28dbc776c76024b9b0924fb4d1a39e6b88df165a13bb3',bytes:4956};
const mediaAncestorOwnership={path:'docs/complete-game/campaignCompletePocketProductOwnedFiles.json',sha256:'e417d48e3db34e1843c6ec5e837c0cdb9b1ce84864f59cc89262074247e6c788',bytes:4969};const mediaAncestor=await pocketProductPinnedJSON(mediaAncestorOwnership);for(const row of mediaAncestor.publicFiles)await pin(row);
const prior=await pocketProductPinnedJSON(priorOwnership);for(const row of prior.publicFiles)await pin(row);
const manifest=JSON.parse(await pin(request.sourceManifest)),context=await loadContext([...manifest.overlays.map(row=>row.path),...request.layers.map(row=>row.path)]);
const mediaContext=await assertCampaignCompletePocketMediaContext(context,manifest,additive);
const allowlist=['scripts/campaignCompletePocketStoryProductMedia.mjs','scripts/campaignCompletePocketStoryProductBuild.mjs','scripts/campaignCompletePocketStoryProductServe.mjs','scripts/campaignCompletePocketStoryProductSeal.mjs','docs/complete-game/campaignCompletePocketStoryProductHandoff.md','docs/complete-game/campaignCompletePocketStoryProductOwnedFiles.json'];
const sources=allowlist.filter(file=>file.endsWith('.mjs')),parserReceipts=[];
for(const file of sources){const before=await ref(file),result=await transform((await pin(before)).toString(),{loader:'js',format:'esm',target:'node22',sourcefile:file});parserReceipts.push({source:before,actualParsed:true,outputBytes:Buffer.byteLength(result.code),outputSHA256:sha(Buffer.from(result.code))});}
const compilation=await build({absWorkingDir:ROOT,entryPoints:sources.slice(0,3),outdir:'pocket-product-source-in-memory',bundle:true,platform:'node',target:'node22',format:'esm',packages:'external',metafile:true,write:false,logLevel:'warning'});
const compilerInputs=[];for(const [file,details]of Object.entries(compilation.metafile.inputs)){const input=await ref(file);assert.equal(input.bytes,details.bytes);compilerInputs.push({...input,imports:details.imports});}
for(const row of compilerInputs)await pin(row);
for(const row of frozen)await pin(row);for(const row of request.layers)await pin(row);await pin(requestRef);
for(const row of additive.media.values())await pocketProductFingerprint(row);
const publicFiles=[];for(const file of allowlist.filter(file=>!file.endsWith('OwnedFiles.json')))publicFiles.push(await ref(file));
const output='.local/campaignCompletePocketProduct/story-compiler-source-v1';
await assert.rejects(fs.access(physical(output)),{code:'ENOENT'});await fs.mkdir(physical(output),{recursive:true});
const write=async(file,value)=>{const bytes=Buffer.from(stable(value));await requireCapacity(bytes.length);await fs.writeFile(physical(file),bytes,{flag:'wx'});return ref(file);};
const compilerReceipt=await write(output+'/source-compiler.json',{schemaVersion:1,actualSourceCompilation:true,metafile:compilation.metafile,inputs:compilerInputs,outputFiles:compilation.outputFiles.map(row=>({logicalName:path.basename(row.path),bytes:row.contents.length,sha256:sha(row.contents),written:false})),sourceParserReceipts:parserReceipts,actualGameCompilation:false,sourceExecuted:false});
const receipt=await write(output+'/source-receipt.json',{schemaVersion:1,kind:'campaign-complete-pocket-product-source-readiness',version:3,supersedes:priorOwnership,mediaAncestorOwnership,mediaContext,actualOrderedContextConstructed:true,actualContextSourceRows:context.source.size,actualConstructorPID:process.pid,actualExecArgv:process.execArgv,request:requestRef,normalizedRecitationLayer:normalizedRef,recitationMediaABI:POCKET_PRODUCT_MEDIA_ABI,originalRecitationLayerPinned:request.originalRecitationLayerPinned,packets:additive.packets,compilerReceipt,allowlist,publicFiles,frozenOriginals:frozen,finiteMediaFiles:28,recitationFiles:22,homeScreenFiles:2,storyMediaFiles:4,totalAdditiveBytes:additive.totalBytes,actualBackingFilesPinned:true,actualMediaCopied:0,sourceOnly:true,actualSourceCompilation:true,fullGameBuildsRun:0,serverListeners:0,testsRun:false,fixtures:0,browserLaunches:0,playThroughs:0,networkActions:0,downloads:0,published:false,externalGates:['actual final game compilation and native binding by Root','real phone home-screen installation and device acceptance','qualified recitation and device-only voice review','audio rights acceptance','real authenticated same-origin HTTPS service and account setup','second-device continuity and player acceptance']});
const ownership=await write('docs/complete-game/campaignCompletePocketStoryProductOwnedFiles.json',{schemaVersion:1,namespace:'campaignCompletePocketStoryProduct',supersedes:priorOwnership,mediaAncestorOwnership,sourceOnly:true,frozen:true,allowlist,publicFiles,selfHashExcluded:true,privatePacket:{sourceReceipt:receipt,sourceCompiler:compilerReceipt,normalizedRecitationLayer:normalizedRef,recitationMediaABI:POCKET_PRODUCT_MEDIA_ABI},parentRequest:requestRef,packets:additive.packets,frozenOriginals:frozen,finiteMediaFiles:28,storyMediaFiles:4,totalAdditiveBytes:additive.totalBytes,actualSourceCompilation:true,fullGameBuildsRun:0,serverListeners:0,testsRun:false,fixtures:0,browserLaunches:0,playThroughs:0,networkActions:0,downloads:0,published:false});
console.log(JSON.stringify({ownership,sourceReceipt:receipt,sourceCompiler:compilerReceipt,normalizedRecitationLayer:normalizedRef,recitationMediaABI:POCKET_PRODUCT_MEDIA_ABI,fullGameBuildsRun:0,serverListeners:0,published:false}));
