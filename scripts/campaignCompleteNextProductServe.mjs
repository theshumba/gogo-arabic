// Separate Pocket finite-media server. The frozen 3248 and previous 3252 servers remain unchanged.
import http from 'node:http';
import {loadCampaignCompletePocketStoryProductMedia,assertCampaignCompletePocketStoryProductRequest} from './campaignCompletePocketStoryProductMedia.mjs';
import {campaignCompletePocketNormalizedLayer,pocketProductPinnedJSON} from './campaignCompletePocketProductMedia.mjs';
import fs from 'node:fs/promises';
import {constants} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

export const CAMPAIGN_COMPLETE_PRODUCT_ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const CAMPAIGN_COMPLETE_PRODUCT_ORIGIN='http://127.0.0.1:3252';
const BUILDS='.local/campaignCompletePlayableProduct/builds/';
const NATIVE='.local/campaignCompleteNativeEdition/';
const MEDIA='.local/campaignCompletePreview/builds/';
const RECITATION_NATIVE='.local/campaignCompletePocketRecitations/builds/';
const NEXT_NATIVE='.local/campaignCompleteNextNative/builds/';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const SHA=/^[a-f0-9]{64}$/;
const abs=file=>path.resolve(CAMPAIGN_COMPLETE_PRODUCT_ROOT,file);
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.wav':'audio/wav','.m4a':'audio/mp4','.mp3':'audio/mpeg','.ogg':'audio/ogg','.mp4':'video/mp4','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf'};

function relative(file){
  assert(typeof file==='string'&&file.length>0&&!file.includes('\\')&&!file.includes('\0')&&!file.includes('?')&&!file.includes('#'));
  assert(!path.posix.isAbsolute(file)&&path.posix.normalize(file)===file&&!file.split('/').some(part=>!part||part==='.'||part==='..'));
  return file;
}
const sameRef=(a,b)=>a?.path===b?.path&&a?.sha256===b?.sha256;
const sameRow=(a,b)=>a?.file===b?.file&&a?.path===b?.path&&a?.sha256===b?.sha256&&a?.bytes===b?.bytes;
function backing(row,productDirectory,additive,nativeFiles){
  relative(row.path);relative(row.file);assert(SHA.test(row.sha256));assert(Number.isSafeInteger(row.bytes)&&row.bytes>=0);assert.equal(typeof row.borrowed,'boolean');
  const pocket=additive.media.get(row.file),native=nativeFiles.get(row.file);
  if(pocket){assert(sameRow(row,pocket)&&row.borrowed===true&&row.pocketMedia===true,'An additive media route must match its exact pinned original backing file');return row;}
  if(row.path.startsWith(productDirectory+'/site/')){assert.equal(row.borrowed,false);return row;}
  if(row.path.startsWith(MEDIA)&&row.path.includes('/site/')){assert.equal(row.borrowed,true,'Existing media stays borrowed and immutable');return row;}
  assert(native&&sameRow(row,native)&&row.borrowed===true&&row.nativeArtifact===true&&(row.path.startsWith(NATIVE)||row.path.startsWith(RECITATION_NATIVE)||row.path.startsWith(NEXT_NATIVE)),'Only an exact pinned native artifact may use a native backing path');
  return row;
}
async function regular(file){
  relative(file);const absolute=abs(file),stat=await fs.lstat(absolute);
  assert(absolute.startsWith(CAMPAIGN_COMPLETE_PRODUCT_ROOT+'/')&&stat.isFile()&&!stat.isSymbolicLink(),'A backing file must be an ordinary within-repo file: '+file);
  assert.equal(await fs.realpath(absolute),absolute,'Symbolic links are not served: '+file);
  return {absolute,stat};
}
function sameFile(a,b){return a.dev===b.dev&&a.ino===b.ino&&a.size===b.size&&a.mtimeMs===b.mtimeMs&&a.ctimeMs===b.ctimeMs;}
async function pinnedJSON(ref){return pocketProductPinnedJSON(ref);}
async function fingerprint(row){
  const {absolute,stat}=await regular(row.path);assert.equal(stat.size,row.bytes,'Backing file size changed: '+row.path);
  const handle=await fs.open(absolute,constants.O_RDONLY|constants.O_NOFOLLOW);
  try{
    assert(sameFile(stat,await handle.stat()),'Backing file was replaced while opening');
    const digest=createHash('sha256');let bytes=0;
    for await(const chunk of handle.createReadStream({autoClose:false})){digest.update(chunk);bytes+=chunk.length;}
    assert.equal(bytes,row.bytes);assert.equal(digest.digest('hex'),row.sha256,'Backing file bytes changed: '+row.path);
    assert(sameFile(stat,await handle.stat())&&sameFile(stat,await fs.lstat(absolute)),'Backing file changed while being pinned');
    return stat;
  }finally{await handle.close();}
}

export async function loadCampaignCompletePlayableProduct(productRef,{verifyBackingFiles=false}={}){
  relative(productRef.path);assert(productRef.path.startsWith(BUILDS)&&productRef.path.endsWith('/final-product.json'));
  const product=await pinnedJSON(productRef);
  assert.equal(product.schemaVersion,1);assert.equal(product.kind,'campaign-complete-local-playable-product');
  assert.equal(product.actualProductCompiled,true);assert.equal(product.published,false);
  const productDirectory=path.posix.dirname(productRef.path);
  assert.equal(product.servedFiles.path,productDirectory+'/final-served-files.json');
  assert.equal(product.coreProduct.path,productDirectory+'/core-product.json');
  const additive=await loadCampaignCompletePocketStoryProductMedia({verifyBackingFiles});
  const request=await pinnedJSON(product.request);const normalized=assertCampaignCompletePocketStoryProductRequest(request,additive);await pinnedJSON(normalized);await pinnedJSON(request.recitationMediaABI);
  const core=await pinnedJSON(product.coreProduct);assert.equal(core.kind,'campaign-complete-local-core-product');assert.equal(core.actualProductCompiled,true);assert.equal(core.published,false);
  assert(sameRef(core.request,product.request)&&sameRef(core.additiveMedia,product.additiveMedia)&&sameRef(core.actualCompilerInputs,product.actualCompilerInputs));
  assert.deepEqual(core.layers,product.layers);assert.deepEqual(core.layers,request.layers);
  assert.equal(core.compiler.path,'scripts/campaignCompletePocketStoryProductBuild.mjs');
  const {absolute:compilerFile}=await regular(core.compiler.path);assert.equal(hash(await fs.readFile(compilerFile)),core.compiler.sha256);
  for(const input of core.compilerDependencies){const {absolute}=await regular(input.path);assert.equal(hash(await fs.readFile(absolute)),input.sha256);}
  assert.equal(core.additiveMedia.path,productDirectory+'/additive-media.json');
  const declared=await pinnedJSON(core.additiveMedia);assert.equal(declared.kind,'campaign-complete-pocket-story-finite-served-media');assert.equal(declared.fileCount,28);assert.equal(declared.totalBytes,additive.totalBytes);assert.equal(declared.physicalMediaCopied,0);assert.equal(declared.published,false);assert.deepEqual(declared.packets,additive.packets);assert.deepEqual(declared.files,[...additive.media.values()]);assert(sameRef(declared.normalizedRecitationLayer.derived,campaignCompletePocketNormalizedLayer(additive).ref));
  const coreInventory=await pinnedJSON(core.servedFiles);assert.equal(core.servedFiles.path,productDirectory+'/core-served-files.json');assert.equal(coreInventory.schemaVersion,1);assert(sameRef(coreInventory.additiveMedia,core.additiveMedia));assert.equal(coreInventory.copiedMediaBytes,0);assert.equal(coreInventory.borrowedPocketMediaFiles,24);assert.equal(coreInventory.borrowedStoryMediaFiles,4);
  relative(product.nativeArtifacts.path);assert(product.nativeArtifacts.path.startsWith(NATIVE)||product.nativeArtifacts.path.startsWith(RECITATION_NATIVE)||product.nativeArtifacts.path.startsWith(NEXT_NATIVE));
  const native=await pinnedJSON(product.nativeArtifacts);assert.equal(native.actualArtifactConstruction,true);assert.equal(native.published,false);assert(Array.isArray(native.files)&&native.files.length>0);
  assert(sameRef(native.actualCore,product.coreProduct)&&sameRef(native.actualCoreServedFiles,core.servedFiles),'The native worker must bind the actual current core');
  const nativeFiles=new Map();for(const row of native.files){relative(row.file);relative(row.path);assert(!nativeFiles.has(row.file),'Duplicate native artifact');nativeFiles.set(row.file,row);}
  const expected=new Map();for(const row of coreInventory.files){assert(!expected.has(row.file));expected.set(row.file,row);}
  for(const row of native.files){const previous=expected.get(row.file);if(previous){assert.equal(previous.sha256,row.sha256);assert.equal(previous.bytes,row.bytes);}else expected.set(row.file,{...row,borrowed:true,nativeArtifact:true});}
  const inventory=await pinnedJSON(product.servedFiles);assert.equal(inventory.schemaVersion,1);assert(Array.isArray(inventory.files));assert(sameRef(inventory.coreProduct,product.coreProduct)&&sameRef(inventory.nativeArtifacts,product.nativeArtifacts));assert.equal(inventory.files.length,expected.size,'No undeclared final routes');
  const files=new Map(),signatures=new Map();
  for(const input of inventory.files){assert.deepEqual(input,expected.get(input.file),'Final routes must retain their exact core or native provenance');const row=backing({...input},productDirectory,additive,nativeFiles);assert(!files.has(row.file),'Duplicate public file: '+row.file);files.set(row.file,row);}
  for(const file of ['index.html','bootstrap.js','sw.js','manifest.webmanifest','pocket.webmanifest','assets/opening/pocket/pocket-icon.svg'])assert(files.has(file),'Final edition is missing '+file);
  for(const row of additive.media.values())assert(sameRow(row,files.get(row.file)),'Every finite additive media file must be served');
  if(verifyBackingFiles)for(const row of files.values())signatures.set(row.file,await fingerprint(row));
  return {productRef,product,inventory,files,signatures,productDirectory,additiveMedia:core.additiveMedia,nativeArtifacts:product.nativeArtifacts};
}

export async function serveCampaignCompletePlayableProduct(productRef){
  const startedAtUTC=new Date().toISOString();
  const serverSHA256=hash(await fs.readFile(fileURLToPath(import.meta.url)));
  const loaded=await loadCampaignCompletePlayableProduct(productRef,{verifyBackingFiles:true});
  const {files,signatures}=loaded;
  const server=http.createServer(async(req,res)=>{
    let handle=null;
    try{
      if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{'Allow':'GET, HEAD','Content-Length':'0','Cache-Control':'no-store'});res.end();return;}
      if(!['127.0.0.1:3252','localhost:3252'].includes(req.headers.host)){res.writeHead(421,{'Content-Length':'0'});res.end();return;}
      let url,pathname;
      try{url=new URL(req.url,CAMPAIGN_COMPLETE_PRODUCT_ORIGIN);pathname=decodeURIComponent(url.pathname);}catch{res.writeHead(400,{'Content-Length':'0'});res.end();return;}
      if(pathname==='/save-load'){
        const mode=url.searchParams.get('mode'),location=mode==='normal'||mode==='demo'?'/?mode='+mode+'&view=saves':'/';
        res.writeHead(302,{'Location':location,'Content-Length':'0','Cache-Control':'no-store','X-GoGo-Private-Product':productRef.sha256});res.end();return;
      }
      const file=['/','/opening','/game','/pocket'].includes(pathname)?'index.html':pathname.slice(1);
      if(!file||file.includes('\\')||file.includes('\0')||file.split('/').some(part=>!part||part==='.'||part==='..')||!files.has(file)){res.writeHead(404,{'Content-Length':'0','Cache-Control':'no-store'});res.end();return;}
      const row=files.get(file),{absolute,stat}=await regular(row.path);
      assert.equal(stat.size,row.bytes);assert(sameFile(stat,signatures.get(file)),'A pinned backing file changed after startup');
      handle=await fs.open(absolute,constants.O_RDONLY|constants.O_NOFOLLOW);assert(sameFile(stat,await handle.stat()),'A backing file was replaced during the request');
      const headers={'Content-Type':types[path.posix.extname(file).toLowerCase()]||'application/octet-stream','Content-Length':String(row.bytes),'Cache-Control':'no-store','ETag':'"sha256-'+row.sha256+'"','X-GoGo-Content-SHA256':row.sha256,'X-Content-SHA256':row.sha256,'X-GoGo-Private-Product':productRef.sha256,'X-GoGo-Server-SHA256':serverSHA256,'X-Content-Type-Options':'nosniff'};
      if(file==='sw.js')headers['Service-Worker-Allowed']='/';
      res.writeHead(200,headers);
      if(req.method==='HEAD'){await handle.close();handle=null;res.end();return;}
      const stream=handle.createReadStream({autoClose:true});handle=null;
      stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
    }catch{
      if(handle)await handle.close().catch(()=>{});
      if(!res.headersSent){res.writeHead(500,{'Content-Length':'0','Cache-Control':'no-store'});res.end();}else res.destroy();
    }
  });
  server.requestTimeout=30000;server.headersTimeout=10000;
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(3252,'127.0.0.1',resolve);});
  const receipt={schemaVersion:1,kind:'running-complete-local-product-server',startedAtUTC,boundAtUTC:new Date().toISOString(),actualServerPID:process.pid,serverSHA256,product:productRef,servedFiles:loaded.product.servedFiles,additiveMedia:loaded.additiveMedia,nativeArtifacts:loaded.nativeArtifacts,url:CAMPAIGN_COMPLETE_PRODUCT_ORIGIN+'/',allowlistedFiles:files.size,verifiedBackingFiles:signatures.size,localOnly:true,mediaCopied:0,browserLaunches:0,published:false};
  console.log(JSON.stringify(receipt));
  server.on('error',error=>{console.error(error.message);process.exitCode=1;});
  return {server,receipt};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{assert.equal(process.argv.length,4,'Supply the final product receipt and exact SHA256');await serveCampaignCompletePlayableProduct({path:process.argv[2],sha256:process.argv[3]});}
  catch(error){console.error(error.code==='EADDRINUSE'?'Another local app is using port 3252. No app was stopped.':error.message);process.exitCode=1;}
}
