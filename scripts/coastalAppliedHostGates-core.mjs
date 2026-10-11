// Read-only admission of two actually applied Boatyard hosts. No builders or browser imports.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {COASTAL_APPLIED_HOST_GATES_POLICY,COASTAL_APPLIED_HOST_GATES_POLICY_SHA256} from './coastalAppliedHostGates-policy.mjs';
export const APPLIED_HOST_ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const appliedHostSHA=b=>createHash('sha256').update(b).digest('hex');
const bytes=f=>fs.readFile(path.resolve(APPLIED_HOST_ROOT,f));
const json=async f=>JSON.parse(await bytes(f));
export async function appliedHostSpace(){const s=await fs.statfs(APPLIED_HOST_ROOT,{bigint:true});assert(s.bavail*s.bsize>=1610612736n,'Keep the1.5GiB evidence reserve');}
export async function appliedHostPolicy(){const b=await bytes(COASTAL_APPLIED_HOST_GATES_POLICY);assert.equal(appliedHostSHA(b),COASTAL_APPLIED_HOST_GATES_POLICY_SHA256);return JSON.parse(b);}
export async function appliedHostExpected(file,originalSHA){const p=await appliedHostPolicy(),r=p.hostTransitions.find(r=>r.file===file);assert(r,'Only the two declared applied hosts');assert.equal(originalSHA,r.beforeSHA256,'Keep original guard identity');assert.equal(appliedHostSHA(await bytes(r.beforeCandidate)),r.beforeSHA256);assert.equal(appliedHostSHA(await bytes(r.afterCandidate)),r.afterSHA256);return r.afterSHA256;}
export function validateAppliedHostTransaction(t,application,media,p){
 assert.equal(t.application,p.application.file);assert.equal(t.applicationSHA256,p.application.sha256);assert.equal(t.cohort,p.arrivalCohort.file);assert.equal(t.cohortSHA256,p.arrivalCohort.sha256);
 assert.equal(t.status,'applied, actual player journeys and build still required');assert.equal(t.browserLaunches,0);assert.equal(t.builds,0);assert.equal(t.actualBoatyardAcceptance,false);assert.equal(t.published,false);
 assert.equal(application.sourceOnly,true);assert.equal(application.applied,false);assert.equal(application.sourceAndJSONFiles,22);assert.equal(application.additiveMediaFiles,160);
 const rows=[...application.rows.map(r=>({file:r.file,candidate:r.candidate,before:r.beforeSHA256,after:r.afterSHA256})),...media.rows.map(r=>({file:r.destination,candidate:r.candidate,before:r.existingProductionSHA256,after:r.sha256}))];
 assert.equal(rows.length,182);assert.equal(new Set(rows.map(r=>r.file)).size,182);assert.deepEqual(t.rows,rows);assert.equal(t.applied.length,182);assert.deepEqual([...t.applied].sort(),rows.map(r=>r.file).sort());assert.deepEqual(t.ownerMixedFilePins,application.ownerMixedFilePins);assert.equal(Object.keys(t.ownerMixedFilePins).length,6);
 assert.equal(p.hostTransitions.length,2);assert.deepEqual(p.hostTransitions.map(r=>r.file).sort(),['docs/stills/sprites.py','scripts/build-opening-assets.py']);
 for(const host of p.hostTransitions){const row=rows.find(r=>r.file===host.file);assert.equal(row.before,host.beforeSHA256);assert.equal(row.after,host.afterSHA256);assert.equal(row.candidate,host.afterCandidate);assert.equal(host.actualApplied,true);assert.equal(host.builderInvocation,false);}
 return rows;
}
export function validateAppliedHostBuild(b){assert.equal(b.actualChildExitCode,0);assert.deepEqual(b.actualArguments,['node','node_modules/vite/bin/vite.js','build','--config','vite.config.js']);assert.equal(b.ordinaryAssetBuildersInvoked,false);assert.equal(b.protectedOwnerPinsExact,6);assert.equal(b.previousCompiledTreePreservedInAcceptedArrivalSnapshot,true);assert.equal(b.published,false);assert(Number.isFinite(Date.parse(b.startedAtUTC)));assert(Date.parse(b.finishedAtUTC)>=Date.parse(b.startedAtUTC));}
async function checkPin(pin){const b=await bytes(pin.file);assert.equal(appliedHostSHA(b),pin.sha256,pin.file);return b;}
async function regular(file){const target=path.resolve(APPLIED_HOST_ROOT,file);assert(target.startsWith(APPLIED_HOST_ROOT+path.sep),'Repository-owned evidence only');let at=APPLIED_HOST_ROOT;for(const part of path.relative(APPLIED_HOST_ROOT,target).split(path.sep)){at=path.join(at,part);assert(!(await fs.lstat(at)).isSymbolicLink(),'No symlink admission '+at);}assert((await fs.lstat(target)).isFile());return target;}
export async function admitCoastalAppliedHosts({phase='boatyard-current',hostMode='original'}={}){
 assert(['boatyard-current','scholar-before-application','scholar-before-browser'].includes(phase));assert(['original','successor'].includes(hostMode));
 const p=await appliedHostPolicy();for(const pin of [p.originalPolicy,p.scholarCheckpoint,p.transaction,p.directBuild,p.arrivalCohort,p.application,p.futureScholarProposal,p.validationHelper,p.boatyardBrowserEvidence])await checkPin(pin);
 const checkpoint=await json(p.scholarCheckpoint.file);for(const[f,h]of Object.entries({...checkpoint.files,...checkpoint.privateArtifactPins}))assert.equal(appliedHostSHA(await bytes(f)),h,f);
 const old=await json(p.originalPolicy.file),hostOverrides=new Map(old.hosts.map(r=>[r.file,r]));let oldFiles=0,oldPrivatePins=0;
 for(const pin of [...old.frozenReceipts,{file:'.local/coastalRegistrationLiveGates/coastalRegistrationLiveGates-ready-source-hashes.json',sha256:'2d7b90d472e7583d08faa4bc1b1826d512d7197f831d12975035023be532ce9d'},{file:'.local/coastalVoyageRegistration/coastalVoyageRegistration-ready-source-hashes.json',sha256:'e5444a0500b8a80afb7ff230781cf0a25c78e1a2599c484e8f60d891fc657952'}]){const r=JSON.parse(await checkPin(pin));for(const[f,h]of Object.entries(r.files)){const host=hostOverrides.get(f);if(host)assert.equal(h,host.beforeSHA256);assert.equal(appliedHostSHA(await bytes(f)),host?(hostMode==='original'?host.beforeSHA256:host.afterSHA256):h,f);oldFiles++;}for(const[f,h]of Object.entries(r.privateArtifactPins)){assert.equal(appliedHostSHA(await bytes(f)),h,f);oldPrivatePins++;}}
 for(const r of old.hosts){assert.equal(appliedHostSHA(await bytes(r.candidate)),r.afterSHA256);assert.equal(appliedHostSHA(await bytes(r.beforeCandidate)),r.beforeSHA256);}
 for(const r of old.originalPythonHosts){const h=p.hostTransitions.find(h=>h.file===r.file);assert(h);assert.equal(h.beforeSHA256,r.sha256);assert.equal(await appliedHostExpected(r.file,r.sha256),h.afterSHA256);}
 const t=await json(p.transaction.file),a=await json(p.application.file),media=JSON.parse(await checkPin({file:a.mediaReceipt,sha256:a.mediaReceiptSHA256}));const rows=validateAppliedHostTransaction(t,a,media,p),build=await json(p.directBuild.file);validateAppliedHostBuild(build);await checkPin({file:build.log,sha256:build.logSHA256});
 for(const[f,h]of Object.entries(t.ownerMixedFilePins)){assert.equal(old.ownerMixedFilePins[f],h);assert.equal(appliedHostSHA(await bytes(f)),h,f);}
 const leaf=JSON.parse(await checkPin(p.futureScholarProposal));const current=new Map();if(phase!=='boatyard-current'){
  for(const r of leaf.files){assert.equal(appliedHostSHA(await bytes(r.candidate)),r.afterSHA256);if(!r.file.endsWith('.py'))current.set(r.file,phase==='scholar-before-browser'?r.afterSHA256:r.beforeSHA256);}
  for(const pin of leaf.baseInputs)await checkPin(pin);
  for(const[f,h]of current)assert.equal(appliedHostSHA(await bytes(f)),h,'Exact declared downstream source '+f);
 }
 let originals=0;for(const r of rows){await regular(r.candidate);assert.equal(appliedHostSHA(await bytes(r.candidate)),r.after,r.candidate);if(r.before!==null){const before=path.join(path.dirname(p.transaction.file),'before',r.file);await regular(before);assert.equal(appliedHostSHA(await bytes(before)),r.before,before);originals++;}await regular(r.file);assert.equal(appliedHostSHA(await bytes(r.file)),current.get(r.file)||r.after,'Complete actual applied transaction row '+r.file);}
 // The existing actual-Arrival verifier checks independent14877-file evidence and real four terminal/result/state/backup records. It writes nothing.
 const snapshot=path.dirname(p.arrivalCohort.file),cohort=await json(p.arrivalCohort.file);for(const f of Object.keys(cohort.sourceAndMediaHashes))await regular(path.join(snapshot,cohort.sourceSnapshot,f));
 const{verifyPlayedArrivalSnapshot}=await import('./coastalBoatyard-apply.mjs');const verified=await verifyPlayedArrivalSnapshot(p.arrivalCohort.file);assert.equal(verified.sha256,p.arrivalCohort.sha256);assert.equal(cohort.sourceFiles,14877);assert.equal(Object.keys(cohort.sourceAndMediaHashes).length,14871);
 // Final reads isolate late source/media/host drift after the independent snapshot check.
 for(const r of rows)assert.equal(appliedHostSHA(await bytes(r.file)),current.get(r.file)||r.after,r.file);for(const[f,h]of current)assert.equal(appliedHostSHA(await bytes(f)),h,f);
 for(const h of p.hostTransitions)assert.equal(appliedHostSHA(await bytes(h.file)),h.afterSHA256,h.file);
 return{phase,hostMode,policySHA256:COASTAL_APPLIED_HOST_GATES_POLICY_SHA256,transactionSHA256:p.transaction.sha256,actualAppliedRows:182,retainedOriginals:originals,genuineWholeArrivalProfiles:['reader','letters','beginner'],actualPublicArrival:true,independentArrivalFiles:14877,directBuildExitCode:0,ordinaryAssetBuildersInvoked:false,oldFiles,oldPrivatePins,ownerPinsExact:6,hostTransitions:p.hostTransitions.map(({file,beforeSHA256,afterSHA256})=>({file,beforeSHA256,afterSHA256,actualApplied:true,unchanged:false})),actualBoatyardPlayerAcceptance:false,actualScholarParents:0,actualScholarPlayerAcceptance:false,sharedWrites:0,published:false};
}
