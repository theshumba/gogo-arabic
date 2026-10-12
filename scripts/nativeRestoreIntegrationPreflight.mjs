// Guard for a future actual Root compile, before the separately pinned original preflight successor.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {nativeRestoreIntegrationRoot as ROOT,nativeRestoreIntegrationSHA as sha,nativeRestoreIntegrationCapacity,nativeRestoreIntegrationRetainedSource} from './nativeRestoreIntegrationPrepare.mjs';
async function pin(row){assert(row?.path&&row.sha256);const b=await fs.readFile(path.resolve(ROOT,row.path));assert.equal(sha(b),row.sha256,row.path);return JSON.parse(b);}
export async function nativeRestoreIntegrationGuard(config){
 await nativeRestoreIntegrationCapacity();
 const declared=config?.nativeRestoreIntegration;assert(declared?.proposal&&config.appliedCohort,'An actual separately pinned native restore compile is required before a browser');
 const proposal=await pin(declared.proposal),baseline=JSON.parse(await fs.readFile(path.join(ROOT,'.local/nativeRestoreIntegration/baseline.json')));
 assert.equal(proposal.schema,1);assert.equal(proposal.sourceOnly,true);assert.equal(proposal.actualPrivateCompiled,false);
 assert.deepEqual(proposal.baseCompiledCohort,baseline.baseCompiledCohort);
 await nativeRestoreIntegrationRetainedSource(proposal);
 for(const [file,hash] of Object.entries({...baseline.pins,...proposal.inputPins}))assert.equal(sha(await fs.readFile(path.resolve(ROOT,file))),hash,file);
 for(const row of [...proposal.sourceRows,...proposal.driverRows]){assert.equal(sha(await fs.readFile(path.join(ROOT,row.beforePath))),row.beforeSHA256);assert.equal(sha(await fs.readFile(path.join(ROOT,row.candidate))),row.afterSHA256);}
 const cohort=await pin(config.appliedCohort),supplement=cohort.nativeRestoreIntegration;
 assert(cohort.sourceRoot?.startsWith('.local/nativeRestoreIntegration/root-preparations/')&&cohort.copyRoot?.startsWith('.local/nativeRestoreIntegration/root-preparations/'),'A new independent private native restore source/site is required');
 assert.equal(cohort.actualPrivateCompiled,true);assert.equal(cohort.actualInstalled,false);assert.equal(cohort.actualPlayerAcceptance,false);
 assert.deepEqual(supplement?.proposal,declared.proposal);assert.deepEqual(supplement.baseCompiledCohort,proposal.baseCompiledCohort);
 const base=await pin(proposal.baseCompiledCohort);assert.equal(cohort.nativeIndexSHA256,base.nativeIndexSHA256);assert.equal(cohort.sourceCohort,base.sourceCohort);assert.equal(cohort.mediaBaseReceiptSHA256,base.mediaBaseReceiptSHA256);
 assert.equal(supplement.originalRendererInputDigest,base.rendererSourceCohortSHA256);assert.equal(supplement.finiteMediaClosureUnchanged,true);
 assert.deepEqual(cohort.mediaPins,base.mediaPins);assert.equal(cohort.mediaFiles,4035);assert(!cohort.files.some(r=>r.file.startsWith('assets/maps/')),'No bulk legacy map expansion');
 for(const row of proposal.sourceRows){
  const actual=supplement.sourceRows.find(r=>r.file===row.file);assert(actual);for(const key of ['beforePath','beforeSHA256','candidate','afterSHA256','label'])assert.equal(actual[key],row[key]);
  const file=path.resolve(ROOT,cohort.sourceRoot,row.file);assert(!(await fs.lstat(file)).isSymbolicLink());assert.equal(sha(await fs.readFile(file)),row.afterSHA256,'Actually compiled sparse source '+row.file);
  const input=cohort.adapterInputs.find(r=>r.file===row.file);assert.equal(input?.sha256,row.afterSHA256);assert.equal(path.resolve(ROOT,input.path),file);
 }
 assert.equal(supplement.sourceRows.length,3);
 assert(cohort.compileTerminals?.length>=2);for(const terminal of cohort.compileTerminals)assert.equal((await pin(terminal)).actualExitCode,0,'Actual Root direct compile/worker terminal required');
 return proposal;
}
