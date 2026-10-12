// Execute exact private overrides in a fresh Node process, with genuine Arrival gates.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {GUIDED_BOATYARD_ROOT as ROOT,GUIDED_BOATYARD_MANIFEST,guidedBoatyardSHA as sha,guidedBoatyardAppliedHost} from './guardedBoatyardPointerPrepare.mjs';
import {guidedBoatyardReviewClosures} from './guidedBoatyardControlsV5.mjs';
import {guardedBoatyardPointerEvidence} from './guardedBoatyardPointer.mjs';
async function admission(){
  const host=await guidedBoatyardAppliedHost(),bytes=await fs.readFile(path.join(ROOT,GUIDED_BOATYARD_MANIFEST)),m=JSON.parse(bytes),extra={[GUIDED_BOATYARD_MANIFEST]:sha(bytes)};
  assert.deepEqual(m.host,host);assert.equal(m.rows.length,4);
  for(const [f,h]of Object.entries({...m.runtimeProvenancePins,...m.executables})){assert.equal(sha(await fs.readFile(path.join(ROOT,f))),h,f);extra[f]=h;}
  for(const r of m.rows){assert.equal(sha(await fs.readFile(path.join(ROOT,r.file))),r.originalSHA256,r.file);assert.equal(sha(await fs.readFile(path.join(ROOT,r.retained))),r.originalSHA256,r.retained);assert.equal(sha(await fs.readFile(path.join(ROOT,r.candidate))),r.loadedSHA256,r.candidate);extra[r.candidate]=r.loadedSHA256;}
  return {m,extra};
}
export async function runGuidedBoatyardFirefox({preflightOnly=false}={}){
  const {m,extra}=await admission(),profile=process.env.GOGO_PROFILE||'reader',mode=process.env.GOGO_GUIDED_BOATYARD_MODE||'public';assert(['normal','public'].includes(mode));
  const gate=await import('./coastalBoatyardBrowserEvidence.mjs'),parent=await gate.coastalBoatyardPreflight(profile,process.env.GOGO_BOATYARD_PREDECESSOR),originalHashes=await gate.coastalBoatyardRuntimePreflight();
  if(preflightOnly)return {profile,mode,actualArrivalPredecessor:true,parentStateSHA256:parent.stateSHA256,originalSourcePins:Object.keys(originalHashes).length,extraExecutablePins:Object.keys(extra).length,actualBrowser:false,published:false};
  const relative=process.env.GOGO_GUIDED_BOATYARD_OUTPUT;assert(relative&&relative.startsWith('.local/guidedBoatyard/runs/'),'Fresh bounded private output is required');const output=path.resolve(ROOT,relative);assert(output.startsWith(path.join(ROOT,'.local/guidedBoatyard/runs')+path.sep));assert.equal(await fs.stat(output).catch(()=>null),null,'Preserve previous route outputs');
  const overrides=new Map(m.rows.map(r=>[pathToFileURL(path.join(ROOT,r.file)).href,r])),loadedOverrides=[];
  const hooks=registerHooks({load(url,context,nextLoad){const u=new URL(url);u.search='';u.hash='';const row=overrides.get(u.href);if(!row)return nextLoad(url,context);assert.equal(sha(fsSync.readFileSync(path.join(ROOT,row.file))),row.originalSHA256);const bytes=fsSync.readFileSync(path.join(ROOT,row.candidate));assert.equal(sha(bytes),row.loadedSHA256);loadedOverrides.push(row);return {format:'module',source:bytes.toString(),shortCircuit:true};}});
  try {
    const driver=await import('./coastalBoatyardFirefoxDriver.mjs'),result=await driver.runCoastalBoatyardFirefox({mode});
    assert.equal(new Set(loadedOverrides.map(r=>r.file)).size,4);assert.deepEqual(await gate.coastalBoatyardRuntimePreflight(),originalHashes);await admission();
    await fs.writeFile(path.join(output,'original-driver-result.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
    result.sourceAndMediaHashes={...result.sourceAndMediaHashes,...extra};
    result.guidedContinuation={manifest:GUIDED_BOATYARD_MANIFEST,manifestSHA256:extra[GUIDED_BOATYARD_MANIFEST],loadedOverrides,actualPublicReviewClosures:[...guidedBoatyardReviewClosures],actualGuardedPointers:[...guardedBoatyardPointerEvidence],originalDiskSourcesUnchanged:true,sceneStoreClockWrites:false,creditedLearning:false};
    await fs.writeFile(path.join(output,'result.json'),JSON.stringify(result,null,2)+'\n');
    return {profile,mode,result:relative+'/result.json',actualDriverCompleted:true,published:false};
  } catch(error) {
    if(await fs.stat(output).catch(()=>null)){await fs.writeFile(path.join(output,'continuation-error.txt'),error.stack+'\n');await fs.writeFile(path.join(output,'exit-code.txt'),'1\n');await fs.writeFile(path.join(output,'actual-public-review-closures.json'),JSON.stringify(guidedBoatyardReviewClosures,null,2)+'\n');}
    throw error;
  } finally {hooks.deregister();}
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await runGuidedBoatyardFirefox({preflightOnly:process.argv.includes('--preflight')})));
