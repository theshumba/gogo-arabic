// Derive fresh private candidates without changing the earlier frozen proposal.
// No browser, playback, registered source or media is changed by preparation.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const BASE='.local/complete-game-evidence';
const FROZEN=BASE+'/coastalBoatyard-stable-handoff-registration/browser-proposals.json';
const FROZEN_SHA='0ce55d5155ee1c85d569bcc66d4ada43f4b7dbf1534c72cbd9a66ae979875d61';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const read=file=>fs.readFile(path.resolve(ROOT,file));
const relative=file=>path.relative(ROOT,file).split(path.sep).join('/');
const CURRENT_HELPERS={
 'scripts/coastalArrival-browser-navigation.mjs':'9b71218c3ccae8c11138fbcec8005b889073fa298592e8d0d7cdf30819f7be98',
 'scripts/coastalArrival-browser-controls.mjs':'7b288b62339eb67aad1dbe71fd503ae53155c70974f64a229ed43f072b8e5599',
 'scripts/silent-firefox.mjs':'c6878a4d5c7ad84411ee19e0c92e9e5e2454fd79966c70c2968f403e194df5cb',
};

export async function prepareCoastalBoatyardBrowserReadiness(output=BASE+'/coastalBoatyard-document-ready-browser-candidates') {
 const bytes=await read(FROZEN);assert.equal(sha(bytes),FROZEN_SHA,'Keep the previous frozen proposal exact');
 const frozen=JSON.parse(bytes);
 const helpers={...frozen.sourceHelperInputs,...CURRENT_HELPERS};
 for(const[file,expected]of Object.entries(helpers))assert.equal(sha(await read(file)),expected,file);
 assert.equal(frozen.files.length,4);
 const prepared=[];
 for(const row of frozen.files){
  assert.equal(sha(await read(row.file)),row.beforeSHA256,row.file);
  const original=await read(row.candidate);assert.equal(sha(original),row.afterSHA256,row.candidate);
  let candidate=original;const edits=[];
  if(row.file==='scripts/coastalBoatyardFirefoxDriver.mjs'){
   const before="await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();";
   const after="await page.getByRole('button',{name:'Open menu',exact:true}).click();await coastalArrivalDrainNavigation(page);await page.getByRole('button',{name:'Save / Load',exact:true}).click();";
   const text=original.toString();assert.equal(text.split(before).length,2,'One actual pre-save route');
   candidate=Buffer.from(text.replace(before,after));edits.push({before,after});
  }
  prepared.push({row,candidate,edits});
 }
 output=path.resolve(ROOT,output);assert(output.startsWith(path.join(ROOT,BASE)+path.sep));
 assert.equal(await fs.stat(output).catch(()=>null),null,'Retain a new preparation');
 await fs.mkdir(output);
 const files=[];
 for(const{row,candidate,edits}of prepared){
  const target=path.join(output,'candidates',row.file);await fs.mkdir(path.dirname(target),{recursive:true});
  await fs.writeFile(target,candidate,{flag:'wx'});
  files.push({...row,candidate:relative(target),afterSHA256:sha(candidate),previousFrozenCandidate:row.candidate,previousFrozenCandidateSHA256:row.afterSHA256,readinessEdits:edits});
 }
 const result={...frozen,sourceOnly:true,applied:false,files,sourceHelperInputs:helpers,
  previousFrozenProposal:FROZEN,previousFrozenProposalSHA256:FROZEN_SHA,
  preparationScript:'scripts/coastalBoatyard-browser-readiness-candidates.mjs',
  preparationScriptSHA256:sha(await read('scripts/coastalBoatyard-browser-readiness-candidates.mjs')),
  waitForDocumentModuleEntry:true,waitBeforeSaveMenuLeavesCampaign:true,
  silentSpeechSynthesis:true,disposableHistoryViewers:0,productionPerformanceAccepted:false,
  actualArrivalParents:0,actualBoatyardJourneys:0,productionWrites:0,browserLaunches:0,playback:0,
  applyRequiresWholeSuccessfulArrivalCohort:true,releaseReady:false,published:false};
 await fs.writeFile(path.join(output,'browser-proposals.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 return result;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const result=await prepareCoastalBoatyardBrowserReadiness(process.argv[2]);
 console.log(JSON.stringify({sourceOnly:true,files:result.files.length,productionWrites:0,browserLaunches:0,playback:0,applied:false,published:false}));
}
