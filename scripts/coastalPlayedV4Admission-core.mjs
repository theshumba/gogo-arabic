// Source admission only. Genuine whole outcomes stay behind the existing four-parent gate.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {verifyV3RootDeclaration,validateV3ManifestSchema} from './coastalPlayedV3Admission-core.mjs';
import {V4_OLD_RECEIPT,V4_V3_RECEIPT,V4_ROOT_DECLARATIONS,V4_ADMISSION_POLICY,V4_ADMISSION_POLICY_SHA256,V4_DERIVATIVES,V4_DERIVATIVES_SHA256} from './coastalPlayedV4Admission-policy.mjs';
export const V4_ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const v4SHA=b=>createHash('sha256').update(b).digest('hex');
export const v4Bytes=f=>fs.readFile(path.resolve(V4_ROOT,f));
export async function v4Space(extra=0){const s=await fs.statfs(V4_ROOT,{bigint:true});assert(s.bavail*s.bsize-BigInt(extra)>=1610612736n,'Keep1.5GiB root evidence reserve');}
export async function v4Regular(file,base=V4_ROOT){base=path.resolve(base);assert(!(await fs.lstat(base)).isSymbolicLink());const f=path.resolve(base,file);assert(f.startsWith(base+path.sep));let at=base;for(const part of path.relative(base,f).split(path.sep)){at=path.join(at,part);assert(!(await fs.lstat(at)).isSymbolicLink());}const st=await fs.lstat(f);assert(st.isFile()&&st.nlink===1,'Independent regular bytes');return f;}
export async function verifyV4OldFreeze(){const receipts=[];for(const [pin,count] of [[V4_OLD_RECEIPT,15],[V4_V3_RECEIPT,11]]){const b=await v4Bytes(await v4Regular(pin.file));assert.equal(v4SHA(b),pin.sha256,pin.file);const r=JSON.parse(b);assert.equal(Object.keys(r.files).length,count);for(const [f,h] of Object.entries({...r.files,...r.privateArtifactPins})){await v4Regular(f);assert.equal(v4SHA(await v4Bytes(f)),h,f);}receipts.push(r);}return {original:receipts[0],v3:receipts[1]};}
export function validateV4ManifestSchema(m,oldPolicy){
 assert.equal(m?.schemaVersion,1);assert.deepEqual(m.host,{transaction:oldPolicy.transaction.file,transactionSHA256:oldPolicy.transaction.sha256,actualAppliedRows:182,ownerFilesExact:6,compiled:'dist/sw.js',compiledSHA256:oldPolicy.compiledServiceWorkerSHA256,published:false});
 for(const k of ['publicMovementOnly','requestedTileUsesActualSceneTargetAt','unchangedLearningVerifiedAfterClose'])assert.equal(m[k],true,k);
 for(const k of ['sceneStoreClockWrites','creditedLearning','actualPlayerAcceptance'])assert.equal(m[k],false,k);
 assert.equal(m.maximumRecognizedPublicReviewCloses,4);assert.equal(m.transitionTimeoutMilliseconds,5000);
 assert.equal(m.rows?.length,2);const originals=oldPolicy.guidedPreparations[1].declaration.rows;assert.deepEqual(m.rows.map(r=>r.file).sort(),originals.map(r=>r.file).sort());
 for(const r of m.rows){const original=originals.find(x=>x.file===r.file);assert.equal(r.originalSHA256,original.originalSHA256);assert.equal(r.originalDiskSourceUnchanged,true);assert.equal(r.retained,'.local/guidedBoatyard/preparation4/before/'+r.file);assert.equal(r.candidate,'.local/guidedBoatyard/preparation4/candidates/'+r.file);assert(/^[a-f0-9]{64}$/.test(r.loadedSHA256));}
 const required=['scripts/guidedBoatyardTargetsV3.mjs','scripts/guidedBoatyardControlsV4.mjs','scripts/guidedBoatyardPrepareV4.mjs','scripts/guidedBoatyardFirefoxV4.mjs','scripts/silent-firefox.mjs','scripts/recordWholeGoalProcess.mjs'];assert.deepEqual(Object.keys(m.executables||{}).sort(),required.sort(),'Only the six real preparation4 executables');for(const [f,h] of Object.entries(m.executables)){assert(/^scripts\/[A-Za-z0-9_-]+\.mjs$/.test(f));assert(/^[a-f0-9]{64}$/.test(h));}
 return {sourceDeclarationOnly:true,rows:2,actualPlayedParents:0};
}
export async function verifyV4RootDeclarations(){
 const old=await verifyV4OldFreeze(),policyFile='.local/coastalPlayedHostGates/coastalPlayedHostGates-policy.json',b=await v4Bytes(policyFile);assert.equal(v4SHA(b),old.original.privateArtifactPins[policyFile]);const policy=JSON.parse(b),verifiedV3=await verifyV3RootDeclaration(),declarations=[];
 for(const pin of V4_ROOT_DECLARATIONS){const b=await v4Bytes(await v4Regular(pin.file));assert.equal(v4SHA(b),pin.sha256,pin.file);const m=JSON.parse(b);if(pin.file.includes('/preparation3/')){validateV3ManifestSchema(m,policy);assert.deepEqual({file:pin.file,sha256:pin.sha256,declaration:m,sourceOnly:true,actualWholeBoatyardAcceptance:false},verifiedV3);}else validateV4ManifestSchema(m,policy);
  for(const [f,h] of Object.entries(m.executables)){await v4Regular(f);assert.equal(v4SHA(await v4Bytes(f)),h,f);}for(const r of m.rows)for(const [f,h] of [[r.file,r.originalSHA256],[r.retained,r.originalSHA256],[r.candidate,r.loadedSHA256]]){await v4Regular(f);assert.equal(v4SHA(await v4Bytes(f)),h,f);}
  assert(m.executables[pin.wholeEntry]);declarations.push({file:pin.file,sha256:pin.sha256,declaration:m,wholeEntry:pin.wholeEntry,sourceOnly:true,actualWholeBoatyardAcceptance:false});
 }return declarations;
}
export async function v4Policy(){assert(/^[a-f0-9]{64}$/.test(V4_ADMISSION_POLICY_SHA256||''),'Await separately frozen V4 admission policy');const b=await v4Bytes(await v4Regular(V4_ADMISSION_POLICY));assert.equal(v4SHA(b),V4_ADMISSION_POLICY_SHA256);return JSON.parse(b);}
export async function extendCoastalPlayedV4Policy(original){const declarations=await verifyV4RootDeclarations(),p=await v4Policy();assert.equal(v4SHA(await v4Bytes(p.originalPolicy.file)),p.originalPolicy.sha256);assert.deepEqual(original,JSON.parse(await v4Bytes(p.originalPolicy.file)));assert.deepEqual(p.rootDeclarations,declarations);return {...original,guidedPreparations:[...original.guidedPreparations,...declarations.map(({file,sha256,declaration})=>({file,sha256,declaration}))],explicitV4Successor:{policy:V4_ADMISSION_POLICY,sha256:V4_ADMISSION_POLICY_SHA256,originalPolicyUnchanged:true,frozenV3Unchanged:true}};}
export function v4WholeEntry(provenance,p,publicRun){
 if(!provenance.declaration){const file='scripts/coastalBoatyard'+(publicRun?'Public':'Normal')+'Firefox.mjs',hash=p.canonicalEntryScripts.find(r=>r.file===file)?.sha256;assert(hash,'Exact genuine canonical whole entry');return {file,hash};}
 const declared=p.guidedPreparations.find(r=>r.file===provenance.declaration.file&&r.sha256===provenance.declaration.sha256);assert(declared,'Exact admitted manifest identity');assert.deepEqual(provenance.declaration,declared);
 const entries={'.local/guidedBoatyard/preparation1/manifest.json':'scripts/guidedBoatyardFirefox.mjs','.local/guidedBoatyard/preparation2/manifest.json':'scripts/guidedBoatyardFirefoxV2.mjs',...Object.fromEntries(V4_ROOT_DECLARATIONS.map(r=>[r.file,r.wholeEntry]))};const file=entries[declared.file];assert(file,'Only declared whole child, never Controls/Prepare/preflight');const hash=declared.declaration.executables[file];assert(/^[a-f0-9]{64}$/.test(hash||''));return {file,hash};
}
export async function v4ExecutablePins(){const p=await v4Policy(),b=await v4Bytes(await v4Regular(V4_DERIVATIVES));assert.equal(v4SHA(b),V4_DERIVATIVES_SHA256);const d=JSON.parse(b);assert.equal(d.rows.length,5);assert.deepEqual(p.originalReceipt,V4_OLD_RECEIPT);assert.deepEqual(p.frozenV3Receipt,V4_V3_RECEIPT);const pins={[V4_ADMISSION_POLICY]:V4_ADMISSION_POLICY_SHA256,[V4_DERIVATIVES]:V4_DERIVATIVES_SHA256};for(const r of d.rows){assert.equal(v4SHA(await v4Bytes(r.file)),r.beforeSHA256);await v4Regular(r.candidate);assert.equal(v4SHA(await v4Bytes(r.candidate)),r.afterSHA256);pins[r.candidate]=r.afterSHA256;}return pins;}
export async function extendCoastalPlayedV4Runtime(stage,hashes){assert(['Travel','Islets'].includes(stage));Object.assign(hashes,await v4ExecutablePins());for(const f of await fs.readdir(path.join(V4_ROOT,'scripts')))if(f.startsWith('coastalPlayedV4Admission')&&f.endsWith('.mjs'))hashes['scripts/'+f]=v4SHA(await v4Bytes('scripts/'+f));return hashes;}
export async function v4SnapshotKeyAllowed(name,hash){assert(typeof name==='string'&&!path.isAbsolute(name)&&!name.split('/').includes('..'));assert(/^[a-f0-9]{64}$/.test(hash));assert.equal((await v4ExecutablePins())[name],hash,'Only exact declared V4 loaded provenance');return true;}
export async function v4CollectorSourcePins(){return {...await v4ExecutablePins(),[V4_OLD_RECEIPT.file]:V4_OLD_RECEIPT.sha256,[V4_V3_RECEIPT.file]:V4_V3_RECEIPT.sha256};}
