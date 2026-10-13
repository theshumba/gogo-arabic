// Separate3250 successor of the frozen3248 server, originalSHA b3cb637321f80f8b8bb8585760edfe854ca307bc75c07c296001bb377f003094.
import http from 'node:http';
import fs from 'node:fs/promises';
import {constants} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

export const CAMPAIGN_COMPLETE_PRODUCT_ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const CAMPAIGN_COMPLETE_PRODUCT_ORIGIN='http://127.0.0.1:3250';
const BUILDS='.local/campaignCompletePlayableProduct/builds/';
const NATIVE='.local/campaignCompleteNativeEdition/';
const MEDIA='.local/campaignCompletePreview/builds/';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const SHA=/^[a-f0-9]{64}$/;
const abs=file=>path.resolve(CAMPAIGN_COMPLETE_PRODUCT_ROOT,file);
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.wav':'audio/wav','.m4a':'audio/mp4','.mp3':'audio/mpeg','.ogg':'audio/ogg','.mp4':'video/mp4','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf'};

function relative(file){
  assert(typeof file==='string'&&file.length>0&&!file.includes('\\')&&!file.includes('\0')&&!file.includes('?')&&!file.includes('#'));
  assert(!path.posix.isAbsolute(file)&&path.posix.normalize(file)===file&&!file.split('/').some(part=>!part||part==='.'||part==='..'));
  return file;
}
function backing(row,productDirectory){
  relative(row.path);relative(row.file);assert(SHA.test(row.sha256));assert(Number.isSafeInteger(row.bytes)&&row.bytes>=0);assert.equal(typeof row.borrowed,'boolean');
  assert(row.path.startsWith(productDirectory+'/site/')||row.path.startsWith(NATIVE)||row.path.startsWith(MEDIA)&&row.path.includes('/site/'),'Backing file is outside the declared private product/media/native areas: '+row.path);
  if(row.path.startsWith(MEDIA))assert.equal(row.borrowed,true,'Existing media must stay a borrowed immutable file');
  return row;
}
async function regular(file){
  relative(file);const absolute=abs(file),stat=await fs.lstat(absolute);
  assert(absolute.startsWith(CAMPAIGN_COMPLETE_PRODUCT_ROOT+'/')&&stat.isFile()&&!stat.isSymbolicLink(),'A backing file must be an ordinary within-repo file: '+file);
  assert.equal(await fs.realpath(absolute),absolute,'Symbolic links are not served: '+file);
  return {absolute,stat};
}
function sameFile(a,b){return a.dev===b.dev&&a.ino===b.ino&&a.size===b.size&&a.mtimeMs===b.mtimeMs&&a.ctimeMs===b.ctimeMs;}
async function pinnedJSON(ref){
  assert(SHA.test(ref.sha256));const {absolute,stat}=await regular(ref.path),bytes=await fs.readFile(absolute);
  assert.equal(hash(bytes),ref.sha256,'Pinned metadata changed: '+ref.path);assert.equal(bytes.length,stat.size);
  assert(sameFile(stat,await fs.lstat(absolute)),'Pinned metadata changed while being read');
  return JSON.parse(bytes);
}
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
  const inventory=await pinnedJSON(product.servedFiles);assert.equal(inventory.schemaVersion,1);assert(Array.isArray(inventory.files));
  const files=new Map(),signatures=new Map();
  for(const input of inventory.files){const row=backing({...input},productDirectory);assert(!files.has(row.file),'Duplicate public file: '+row.file);files.set(row.file,row);}
  for(const file of ['index.html','bootstrap.js','sw.js','manifest.webmanifest'])assert(files.has(file),'Final edition is missing '+file);
  if(verifyBackingFiles)for(const row of files.values())signatures.set(row.file,await fingerprint(row));
  return {productRef,product,inventory,files,signatures,productDirectory};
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
      if(!['127.0.0.1:3250','localhost:3250'].includes(req.headers.host)){res.writeHead(421,{'Content-Length':'0'});res.end();return;}
      let url,pathname;
      try{url=new URL(req.url,CAMPAIGN_COMPLETE_PRODUCT_ORIGIN);pathname=decodeURIComponent(url.pathname);}catch{res.writeHead(400,{'Content-Length':'0'});res.end();return;}
      if(pathname==='/save-load'){
        const mode=url.searchParams.get('mode'),location=mode==='normal'||mode==='demo'?'/?mode='+mode+'&view=saves':'/';
        res.writeHead(302,{'Location':location,'Content-Length':'0','Cache-Control':'no-store','X-GoGo-Private-Product':productRef.sha256});res.end();return;
      }
      const file=['/','/opening','/game'].includes(pathname)?'index.html':pathname.slice(1);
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
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(3250,'127.0.0.1',resolve);});
  const receipt={schemaVersion:1,kind:'running-complete-local-product-server',startedAtUTC,boundAtUTC:new Date().toISOString(),actualServerPID:process.pid,serverSHA256,product:productRef,servedFiles:loaded.product.servedFiles,url:CAMPAIGN_COMPLETE_PRODUCT_ORIGIN+'/',allowlistedFiles:files.size,verifiedBackingFiles:signatures.size,localOnly:true,mediaCopied:0,browserLaunches:0,published:false};
  console.log(JSON.stringify(receipt));
  server.on('error',error=>{console.error(error.message);process.exitCode=1;});
  return {server,receipt};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{assert.equal(process.argv.length,4,'Supply the final product receipt and exact SHA256');await serveCampaignCompletePlayableProduct({path:process.argv[2],sha256:process.argv[3]});}
  catch(error){console.error(error.code==='EADDRINUSE'?'Another local app is using port 3250. No app was stopped.':error.message);process.exitCode=1;}
}
