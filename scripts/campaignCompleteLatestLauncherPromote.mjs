import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {ROOT,pin,ref,physical,sha,stable,requireCapacity} from './campaignCompletePreviewCore.mjs';

assert.equal(process.argv.length,4,'Supply the exact newly constructed launcher manifest and hash');
const manifestRef={path:process.argv[2],sha256:process.argv[3]};
assert(manifestRef.path.startsWith('.local/campaignCompletePlayableProduct/launch-next/')&&manifestRef.path.endsWith('/launcher-manifest.json'));
const next=JSON.parse(await pin(manifestRef));
assert.equal(next.kind,'complete-local-game-launcher-candidate');assert.equal(next.published,false);
assert.equal(next.url,'http://127.0.0.1:3250/');assert.equal(next.browser,'Firefox');
const product=JSON.parse(await pin(next.product));assert.equal(product.actualProductCompiled,true);assert.equal(product.localURL,next.url);assert.equal(product.published,false);
await pin(next.servedFiles);await pin(next.server);await pin(next.constructor);
assert(next.launcher.path.startsWith(physical('.local/campaignCompletePlayableProduct/launch-next/')+'/'));
const candidate=await fs.readFile(next.launcher.path);assert.equal(sha(candidate),next.launcher.sha256);assert.equal(candidate.length,next.launcher.bytes);
const oldRef={path:'.local/campaignCompletePlayableProduct/launch/20261012T235838473-75229/launcher-manifest.json',sha256:'3ececa9e7a0b48c9b0f36538ed11d5a36e1a4aa8785d20ee556c388b0c3db6bf'};
const old=JSON.parse(await pin(oldRef));
const desktop=path.join(os.homedir(),'Desktop'),target=path.join(desktop,'GoGo Arabic - Complete Local Game.command');
assert.equal(old.launcher.path,target);assert.equal(await fs.realpath(desktop),desktop);
const previousStat=await fs.lstat(target);assert(previousStat.isFile()&&!previousStat.isSymbolicLink());
const previous=await fs.readFile(target);assert.equal(sha(previous),old.launcher.sha256,'The owner shortcut changed; preserve it');
await requireCapacity(previous.length+candidate.length+65536);
const stamp=new Date().toISOString().replace(/[-:.]/g,'')+'-'+process.pid;
const directory='.local/campaignCompletePlayableProduct/launcher-promotions/'+stamp;
await fs.mkdir(physical(directory),{recursive:true});
const archive=directory+'/previous-launcher.command';await fs.writeFile(physical(archive),previous,{flag:'wx',mode:0o755});
assert.equal((await ref(archive)).sha256,old.launcher.sha256);
const pending=path.join(desktop,'.GoGoArabic-'+stamp+'.command');await fs.writeFile(pending,candidate,{flag:'wx',mode:0o755});
const currentStat=await fs.lstat(target);assert.equal(currentStat.ino,previousStat.ino);assert.equal(currentStat.dev,previousStat.dev);
assert.equal(sha(await fs.readFile(target)),old.launcher.sha256,'The shortcut changed during preparation');
await fs.rename(pending,target);
assert.equal(sha(await fs.readFile(target)),next.launcher.sha256);
const receipt={schemaVersion:1,kind:'retained-single-desktop-launcher-promotion',actualChildPID:process.pid,finishedAtUTC:new Date().toISOString(),previousManifest:oldRef,nextManifest:manifestRef,
  previousArchived:await ref(archive),launcher:{path:target,sha256:sha(candidate),bytes:candidate.length},url:next.url,
  oldGameStopped:false,browserOpened:false,savesChanged:false,mediaCopied:0,testsRun:false,published:false};
const output=directory+'/promotion-receipt.json';await fs.writeFile(physical(output),stable(receipt),{flag:'wx'});
console.log(JSON.stringify({receipt:await ref(output),launcher:target,url:next.url,oldGameStopped:false,browserOpened:false,published:false}));
