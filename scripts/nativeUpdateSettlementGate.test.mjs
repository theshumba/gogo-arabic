// Read-only source/guard fixtures. These are never actual preflights or journey parents.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {ROOT,sha,nativeUpdateSettlementPaths,nativeUpdateSettlementGuard,nativeUpdateSettlementProtected} from './nativeUpdateSettlementPrepare.mjs';
import {nativeUpdateSettlementPlanProposal} from './nativeUpdateSettlementPlan.mjs';
import {nativeUpdateSettlementJourneyRecipe,nativeUpdateSettlementEntryRecipe} from './nativeUpdateSettlementRecipe.mjs';
test('the fresh in-memory source plan preserves the exact failed genuine parent, compiled cohort and every frozen inner declaration',async()=>{
 const config=await nativeUpdateSettlementPlanProposal('source-fixture-no-run'),manifest=await nativeUpdateSettlementGuard(config);assert.equal(manifest.rows.length,2);await assert.rejects(fs.access(path.resolve(ROOT,config.output)));await assert.rejects(fs.access(path.resolve(ROOT,'.local/nativeUpdateSettlement/root-plans/source-fixture-no-run')));assert.equal(config.appliedCohort.sha256,'f8b4ef585ae6c167b87190b24eeb2528b621ffd3fd91d1e8c23478cebb480369');
});
test('the sparse driver retains every original result key, selected-clip, ordinary request, trial, backup and installed-status guard',async()=>{
 const original=await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.priorJourney),'utf8'),actual=await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.journeyCandidate),'utf8'),derived=nativeUpdateSettlementJourneyRecipe(original);assert.equal(derived.candidate,actual);assert.equal(derived.edits.length,9);
 const result=source=>source.slice(source.indexOf('const result={'),source.indexOf(';\n  let server'));assert.equal(result(actual),result(original));
 for(const text of ["assert.equal(status.sourceCohort,cohort.sourceCohort);assert.equal(status.shellVersion,cohort.shellVersion)","assert.deepEqual(actual.opening,decoded.opening);assert.deepEqual(actual.oasisJourney,decoded.oasisJourney)","assert.notEqual(active,'active','Do not close an actual active trial')","assert.deepEqual(result.failures,[])","page.on('pageerror',error=>result.failures.push", "'No ordinary failed requests'", "'Only actual cold destination failure is allowed'", "'Actual pack bytes changed'", "'Actual canonical clip did not end'"])assert(original.includes(text)&&actual.includes(text),text);
 assert(actual.indexOf('nativeUpdateSettlementObserveRegistration(page')<actual.indexOf("await page.goto(route('save-load'))"));assert(actual.includes("await settleUpdate('before-first-cold-offline-pointer')"));
});
test('the private entry preserves the corrected output boundary and separately declares prior/effective driver, preflight and review overrides',async()=>{
 const original=await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.priorEntry),'utf8'),actual=await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.entryCandidate),'utf8'),derived=nativeUpdateSettlementEntryRecipe(original);assert.equal(actual,derived.candidate);assert.equal(derived.edits.length,5);
 assert(actual.includes("path.join(ROOT,'.local/nativeStreamingApplication/runs')+path.sep"));assert(actual.includes('assert.equal(loaded.length,1)'));assert(actual.includes('assert.equal(loaded.length,3)'));assert(actual.includes('retainedInnerOverrides,declaredSettlementDriver:settlement'));assert(actual.includes('retainedInnerOverride:row'));assert(actual.includes('driverResultUnmodified:true'));
});
test('the new outer guard rejects changed compiled source, route, genuine parent and frozen inner overrides before an entry can load',async()=>{
 const original=await nativeUpdateSettlementPlanProposal('source-fixture-rejections');
 for(const change of [c=>c.appliedCohort.sha256='e'.repeat(64),c=>c.route[0].id='fixture-invented-route',c=>c.parent.collector.sha256='e'.repeat(64),c=>c.rootNodeReviewContinuation.loadedSHA256='e'.repeat(64)]){const config=structuredClone(original);change(config);await assert.rejects(nativeUpdateSettlementGuard(config));}
});
test('manifest and helper pin changes, sibling outputs and existing failed outputs are rejected before browser loading',async()=>{
 const original=await nativeUpdateSettlementPlanProposal('source-fixture-boundaries');
 for(const change of [c=>c.nativeUpdateSettlement.manifest.sha256='e'.repeat(64),c=>c.helperPins.at(-1).sha256='e'.repeat(64),c=>c.output='.local/nativeStreamingApplication/runs-sibling/native-settlement-fixture',c=>c.output='.local/nativeStreamingApplication/runs/native-restore-reader-boundary-20261012T033704Z']){const config=structuredClone(original);change(config);await assert.rejects(nativeUpdateSettlementGuard(config));}
});
test('Native 16, Boundary 9, compiled f8b4 and actual failed whole remain byte-exact after the source fixtures',async()=>{const value=await nativeUpdateSettlementProtected();assert.equal(Object.keys(value.pins).length,117);assert.equal(sha(await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.protected))),'b4fca830df361cd6e58d0706e71e7cb40b17373000953ef58f7f9ea3266f3baa');});
