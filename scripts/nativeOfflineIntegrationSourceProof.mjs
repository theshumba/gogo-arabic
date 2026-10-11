import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {transform} from 'esbuild';
import {worldRuntimeEvidenceRoot as ROOT,worldRuntimeEvidenceSHA as sha} from './worldRuntimeEvidencePreflight.mjs';
const json=async file=>JSON.parse(await fs.readFile(path.resolve(ROOT,file),'utf8'));
export async function nativeOfflineIntegrationSourceProof(buildFile) {
  const build=await json(buildFile),editions=[];let checks=0;
  for(const item of build.results){assert.equal(sha(await fs.readFile(path.join(ROOT,item.cohort))),item.sha256);checks++;const cohort=await json(item.cohort),stage=new Map();
    for(const row of cohort.hostCandidates){const before=row.beforeArchive?await fs.readFile(path.join(ROOT,row.beforeArchive)):null,candidate=await fs.readFile(path.join(ROOT,row.candidate));assert.equal(before?sha(before):null,row.beforeSHA256);assert.equal(sha(candidate),row.afterSHA256);if(stage.has(row.file))assert.equal(stage.get(row.file),row.beforeSHA256,'Exact successive semantic stage: '+row.file);stage.set(row.file,row.afterSHA256);checks+=3;}
    for(const [file,hash]of stage){assert.equal(sha(await fs.readFile(path.join(ROOT,cohort.sourceRoot,file))),hash);checks++;}
    const owned=(await fs.readdir(path.join(ROOT,'src/services'))).filter(name=>/^(nativeOfflineIntegration|NativeOfflineIntegration)/.test(name));
    for(const name of owned){assert.equal(sha(await fs.readFile(path.join(ROOT,'src/services',name))),sha(await fs.readFile(path.join(ROOT,cohort.sourceRoot,'src/services',name))),'Latest owned source is really compiled: '+name);checks++;}
    for(const file of cohort.files){assert.equal(sha(await fs.readFile(path.join(ROOT,cohort.copyRoot,file.file))),file.sha256);checks++;}
    const html=await fs.readFile(path.join(ROOT,cohort.copyRoot,'index.html'),'utf8');assert(!html.includes('fonts.googleapis.com')&&!html.includes('fonts.gstatic.com'));checks++;
    const scripts=(await fs.readdir(path.join(ROOT,'scripts'))).filter(name=>/^nativeOfflineIntegration/.test(name)&&name.endsWith('.mjs'));for(const file of scripts)await transform(await fs.readFile(path.join(ROOT,'scripts',file),'utf8'),{loader:'js',format:'esm'});checks+=scripts.length;
    editions.push({edition:cohort.edition,sourceCohort:cohort.sourceCohort,indexSHA256:cohort.nativeIndexSHA256,shellFiles:cohort.shellFiles,shellBytes:cohort.shellBytes,sourceCandidates:cohort.hostCandidates.length,actualPrivateCompiled:true,actualInstalled:false,actualOfflineAcceptance:false});
  }
  const current=await json(build.results.find(row=>row.edition==='current231').cohort),future=await json(build.results.find(row=>row.edition==='futureBoatyard237').cohort),delta=[];
  for(const file of ['src/game/scenes/OpeningScene.js','src/store/store.js','src/components/Opening/OpeningWorld.jsx']){const before=await fs.readFile(path.join(ROOT,current.sourceRoot,file)),after=await fs.readFile(path.join(ROOT,future.sourceRoot,file));delta.push({file,beforeSHA256:sha(before),beforeSource:current.sourceRoot+'/'+file,afterSHA256:sha(after),candidate:future.sourceRoot+'/'+file,applied:false});}
  const application=await json('.local/complete-game-evidence/coastalBoatyard-document-ready-native-application/application-candidates.json');
  const result={schema:1,sourceOnly:true,checks,editions,incremental:{normalAccess:'Requires genuinely completed same-profile Arrival and actual Boatyard, six retained pages, real result/public backup/observed exit 0. No fixture parent is substituted.',rootBoatyardPrerequisite:'.local/complete-game-evidence/coastalBoatyard-document-ready-native-application/application-candidates.json',remainingRootRows:application.rows.filter(row=>!['src/game/scenes/OpeningScene.js','src/components/Opening/OpeningWorld.jsx'].includes(row.file)),nativeCurrentToFuture:delta,mediaReceipt:application.mediaReceipt,mediaReceiptSHA256:application.mediaReceiptSHA256,workerActivation:'Use the compiled future shell/controller only after the current saved place has its complete verified future-source pack. Original review queue remains retained.'},actualInstalled:false,actualOfflineAcceptance:false,browserLaunches:0};return result;
}
if(process.argv[1]===new URL(import.meta.url).pathname)console.log(JSON.stringify(await nativeOfflineIntegrationSourceProof(process.argv[2])));
