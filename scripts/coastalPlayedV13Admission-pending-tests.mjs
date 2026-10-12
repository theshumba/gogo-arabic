// Narrow pending interface proof. Synthetic source data never becomes a played account.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,NS,v13Protected} from './coastalPlayedV13Admission-baseline.mjs';
import {v13ResolveVersion,v13ValidateRecordedVersions} from './coastalPlayedV13Admission-versions.mjs';
import {v13BindingsSync,v13ManifestMap,v13EntryMap} from './coastalPlayedV13Admission-policy.mjs';
await v13Protected();const b=v13BindingsSync();assert.equal(b.newVersionsEligible,false);assert.equal(b.dependencies[13].status,'pending');let passed=0;
for(const profile of ['reader','letters','beginner']){for(const n of [8,9,10,11,12])assert.equal(v13ResolveVersion({profile,declaredVersion:n},b.dependencies),n);assert.throws(()=>v13ResolveVersion({profile,declaredVersion:13},b.dependencies),/remains pending/);}passed++;
for(const bad of [undefined,'13',13.5,null,14,-13])assert.throws(()=>v13ResolveVersion({declaredVersion:bad},b.dependencies));passed++;
assert.equal(v13ResolveVersion({publicRun:true,declaredVersion:6},b.dependencies),6);assert.throws(()=>v13ResolveVersion({publicRun:true,declaredVersion:13},b.dependencies));passed++;
v13ValidateRecordedVersions({reader:8,letters:11,beginner:12,public:6},b.dependencies);assert.throws(()=>v13ValidateRecordedVersions({reader:8,letters:13,beginner:13,public:6},b.dependencies));assert.throws(()=>v13ValidateRecordedVersions({reader:8,letters:12,beginner:12},b.dependencies));passed++;
assert.equal(v13ManifestMap()[13],undefined);assert.equal(v13EntryMap()[13],undefined);assert.equal(b.dependencies[13].ready,undefined);passed++;
const proof={sourceOnly:true,sourceFixtureOnly:true,neverPlayedParent:true,passed,failed:0,skipped:0,version13:'pending',oldVersions:[8,9,10,11,12],publicVersion:6,assumedDependencyHashes:0,actualParentsCreated:0,actualCohort:false,actualConfig:false,actualPlan:false,actualBrowser:0,actualBuild:false,published:false};await fs.writeFile(path.join(ROOT,NS+'/pending-source-observations.json'),JSON.stringify(proof,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify(proof));
