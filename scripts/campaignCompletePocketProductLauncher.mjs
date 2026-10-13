// Pocket finite-media launcher successor, parent639f952fa5f1718d26e6e5b04612e3897b453915826f15ee14619f513907c65d preserved.
// Private candidate generation only, frozen launcherSHA fe9dab33d168edd8ae326d8d244b61b8b66c7eeb3f6ad33692d57a0670c7817a.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {CAMPAIGN_COMPLETE_PRODUCT_ROOT,CAMPAIGN_COMPLETE_PRODUCT_ORIGIN,loadCampaignCompletePlayableProduct} from './campaignCompletePocketStoryProductServe.mjs';

const SERVER='scripts/campaignCompletePocketStoryProductServe.mjs';
const PREFIX='.local/campaignCompletePlayableProduct/launch-next';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const quote=value=>"'"+value.replaceAll("'","'\\''")+"'";
async function ref(file){const bytes=await fs.readFile(path.resolve(CAMPAIGN_COMPLETE_PRODUCT_ROOT,file));return {path:file,sha256:sha(bytes),bytes:bytes.length};}
async function writeNew(file,value){assert(file.startsWith(PREFIX+'/'));const target=path.resolve(CAMPAIGN_COMPLETE_PRODUCT_ROOT,file);await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,JSON.stringify(value,null,2)+'\n',{flag:'wx'});return ref(file);}

export async function createCampaignCompletePlayableProductLauncher(productRef){
  const startedAtUTC=new Date().toISOString();
  const loaded=await loadCampaignCompletePlayableProduct(productRef);
  const server=await ref(SERVER),constructor=await ref('scripts/campaignCompletePocketProductLauncher.mjs');
  const stamp=new Date().toISOString().replace(/[-:.]/g,'').replace('Z','')+'-'+process.pid;
  const launcher=path.join(CAMPAIGN_COMPLETE_PRODUCT_ROOT,PREFIX,stamp,'GoGo Arabic - Complete Local Game.command');
  await fs.mkdir(path.dirname(launcher),{recursive:true});
  const root=CAMPAIGN_COMPLETE_PRODUCT_ROOT,inventory=loaded.product.servedFiles,index=loaded.files.get('index.html');
  const source=`#!/bin/sh
exec ${quote(process.execPath)} --max-old-space-size=128 --input-type=module <<'GOGO_COMPLETE_LOCAL_GAME_LAUNCHER'
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
const root=${JSON.stringify(root)}, productRef=${JSON.stringify(productRef)}, server=${JSON.stringify(server)}, inventoryRef=${JSON.stringify(inventory)}, indexSHA=${JSON.stringify(index.sha256)};
const url=${JSON.stringify(CAMPAIGN_COMPLETE_PRODUCT_ORIGIN+'/')};
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
function pinned(file,expected){const absolute=path.resolve(root,file),stat=fs.lstatSync(absolute);if(!absolute.startsWith(root+'/')||!stat.isFile()||stat.isSymbolicLink()||fs.realpathSync(absolute)!==absolute||digest(fs.readFileSync(absolute))!==expected)throw Error('The complete game files changed. Ask for a fresh launcher.');return absolute;}
try{
  process.chdir(root);
  const product=JSON.parse(fs.readFileSync(pinned(productRef.path,productRef.sha256)));
  pinned(server.path,server.sha256);pinned(inventoryRef.path,inventoryRef.sha256);
  if(product.kind!=='campaign-complete-local-playable-product'||product.actualProductCompiled!==true||product.published!==false||product.servedFiles.path!==inventoryRef.path||product.servedFiles.sha256!==inventoryRef.sha256)throw Error('This launcher requires the final complete local game.');
  const firefox=['/Applications/Firefox.app',path.join(os.homedir(),'Applications','Firefox.app')].find(file=>fs.existsSync(file));
  if(!firefox)throw Error('Firefox is required. Install Firefox, then open this shortcut again.');
  const probe=()=>new Promise((resolve,reject)=>{
    const request=http.request(url,{method:'HEAD',timeout:1500},response=>{response.resume();if(response.statusCode===200&&response.headers['x-gogo-private-product']===productRef.sha256&&response.headers['x-gogo-content-sha256']===indexSHA&&response.headers['x-gogo-server-sha256']===server.sha256)resolve(true);else reject(Error('Another local app is using port 3250. Leave it open and ask for a different game address.'));});
    request.on('timeout',()=>request.destroy(Error('The local game did not answer.')));request.on('error',error=>error.code==='ECONNREFUSED'?resolve(false):reject(error));request.end();
  });
  if(!await probe()){
    const directory=path.join(root,${JSON.stringify(PREFIX)});fs.mkdirSync(directory,{recursive:true});
    const log=path.join(directory,'launcher-'+Date.now()+'-'+process.pid+'.log'),descriptor=fs.openSync(log,'wx');
    let child;try{child=spawn(process.execPath,['--max-old-space-size=128',server.path,productRef.path,productRef.sha256],{cwd:root,detached:true,stdio:['ignore',descriptor,descriptor]});}finally{fs.closeSync(descriptor);}
    let launchError=null;child.on('error',error=>{launchError=error;});child.unref();
    const deadline=Date.now()+45000;let available=false;
    while(Date.now()<deadline&&!available){await delay(250);if(launchError)throw launchError;available=await probe();}
    if(!available)throw Error('The complete game could not start. Ask for help with '+log+'.');
  }
  const opened=spawn('/usr/bin/open',['-a',firefox,url],{stdio:'inherit'});
  await new Promise((resolve,reject)=>{opened.on('error',reject);opened.on('close',code=>code===0?resolve():reject(Error('Firefox could not open.')));});
}catch(error){console.error(error.message);process.exitCode=1;}
GOGO_COMPLETE_LOCAL_GAME_LAUNCHER
`;
  await fs.writeFile(launcher,source,{flag:'wx',mode:0o755});
  const manifest=await writeNew(PREFIX+'/'+stamp+'/launcher-manifest.json',{
    schemaVersion:1,kind:'complete-local-game-launcher-candidate',product:productRef,servedFiles:inventory,server,constructor,
    launcher:{path:launcher,sha256:sha(Buffer.from(source)),bytes:Buffer.byteLength(source),mode:'0755'},url:CAMPAIGN_COMPLETE_PRODUCT_ORIGIN+'/',browser:'Firefox',
    modeChoiceAtTitle:true,separate3250Origin:true,startsOnlyOwnServerIfAbsent:true,stopsOtherApps:false,opensBrowserNow:false,mediaCopied:0,published:false,
  });
  const construction=await writeNew(PREFIX+'/'+stamp+'/launcher-construction-receipt.json',{
    schemaVersion:1,kind:'closed-complete-launcher-construction',startedAtUTC,finishedAtUTC:new Date().toISOString(),actualChildPID:process.pid,actualExecArgv:process.execArgv,manifest,
    launcherWritten:true,desktopWritten:false,overwrite:false,actualServerStarted:false,browserLaunches:0,testSuites:0,playThroughs:0,fullBuilds:0,mediaCopied:0,
    actualInstalled:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,published:false,
  });
  return {manifest,construction,launcher,url:CAMPAIGN_COMPLETE_PRODUCT_ORIGIN+'/',opensBrowserNow:false,published:false};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{assert.equal(process.argv.length,4,'Supply the final product receipt and exact SHA256');console.log(JSON.stringify(await createCampaignCompletePlayableProductLauncher({path:process.argv[2],sha256:process.argv[3]})));}
  catch(error){console.error(error.code==='EEXIST'?'The Complete Local Game shortcut already exists. It was not overwritten.':error.message);process.exitCode=1;}
}
