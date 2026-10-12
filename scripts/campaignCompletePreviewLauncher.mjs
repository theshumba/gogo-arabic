import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

assert.equal(process.argv.length, 4, 'Supply the actual product receipt and its SHA256');
const root=process.cwd(), [productPath, productSHA]=process.argv.slice(2);
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
assert(productPath.startsWith('.local/campaignCompletePreview/builds/') && /^[a-f0-9]{64}$/.test(productSHA));
const receipt=await fs.readFile(productPath); assert.equal(digest(receipt),productSHA);
const product=JSON.parse(receipt); assert.equal(product.actualProductCompiled,true); assert.equal(product.published,false);
const inventory=await fs.readFile(product.privateInventory.path); assert.equal(digest(inventory),product.privateInventory.sha256);
const servePath='scripts/campaignCompletePreviewServe.mjs', serveSHA=digest(await fs.readFile(servePath));
const launcher=path.join(os.homedir(),'Desktop','GoGo Arabic - Explore Everything.command');
const quote=value=>"'"+value.replaceAll("'","'\\''")+"'";
const source=`#!/bin/sh
exec ${quote(process.execPath)} --max-old-space-size=128 --input-type=module <<'GOGO_LOCAL_LAUNCHER'
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
const root=${JSON.stringify(root)}, productPath=${JSON.stringify(productPath)}, expected=${JSON.stringify(productSHA)};
const servePath=${JSON.stringify(servePath)}, serveSHA=${JSON.stringify(serveSHA)};
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const url='http://127.0.0.1:3247/?mode=demo';
try {
  process.chdir(root);
  if(digest(fs.readFileSync(productPath))!==expected || digest(fs.readFileSync(servePath))!==serveSHA)throw Error('The saved local game has changed. Ask Codex to refresh this shortcut.');
  if(!fs.existsSync('/Applications/Firefox.app')&&!fs.existsSync(path.join(process.env.HOME,'Applications','Firefox.app')))throw Error('Firefox is required. Install Firefox, then open this shortcut again.');
  const probe=()=>new Promise((resolve,reject)=>{
    const request=http.request(url,{method:'HEAD',timeout:1000},response=>{
      response.resume();
      if(response.statusCode===200&&response.headers['x-gogo-private-product']===expected)resolve(true);
      else reject(Error('Another local app is using port 3247. Leave it open and ask Codex for another link.'));
    });
    request.on('timeout',()=>request.destroy(Error('The local game did not answer.')));
    request.on('error',error=>error.code==='ECONNREFUSED'?resolve(false):reject(error)); request.end();
  });
  if(!await probe()){
    const log=path.join(path.dirname(productPath),'launcher-'+Date.now()+'.log'), descriptor=fs.openSync(log,'wx');
    const child=spawn(process.execPath,['--max-old-space-size=128',servePath,productPath,expected],{cwd:root,detached:true,stdio:['ignore',descriptor,descriptor]});
    let launchError=null; child.on('error',error=>{launchError=error;}); child.unref(); fs.closeSync(descriptor);
    let available=false;
    for(let attempt=0;attempt<24&&!available;attempt++){await delay(250);if(launchError)throw launchError;available=await probe();}
    if(!available)throw Error('The saved game could not start. Ask Codex to read '+log+'.');
  }
  const opened=spawn('open',['-a','Firefox',url],{stdio:'inherit'});
  await new Promise((resolve,reject)=>{opened.on('error',reject);opened.on('close',code=>code===0?resolve():reject(Error('Firefox could not open.')));});
} catch(error){console.error(error.message);process.exitCode=1;}
GOGO_LOCAL_LAUNCHER
`;
await fs.writeFile(launcher,source,{flag:'wx',mode:0o755});
console.log(JSON.stringify({launcher,sha256:digest(Buffer.from(source)),product:productPath,productSHA256:productSHA,url:'http://127.0.0.1:3247/?mode=demo',browser:'Firefox',opensBrowserNow:false,published:false}));
