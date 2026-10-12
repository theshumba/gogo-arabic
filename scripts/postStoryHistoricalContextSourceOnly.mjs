import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';

assert.equal(process.env.GOGO_HISTORICAL_CONTEXT_SOURCE_ONLY,'1','Explicit source-only invocation required');
assert.equal(process.argv.length,5);
const originalPath='scripts/postStoryHistoricalContextPreview.mjs';
const originalSHA='9f87e70b3378618f97c30ed1bebd0dcd6620bcb64c3b158b15fe0758a7720d24';
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const original=await fs.readFile(originalPath); assert.equal(digest(original),originalSHA);
const name=process.argv[4]; assert(/^[a-zA-Z0-9_-]+$/.test(name));
const budget=5*1024*1024, reserve=512*1024*1024;
const capacity=await fs.statfs(process.cwd()), available=Number(capacity.bavail)*Number(capacity.bsize);
assert(available>=reserve+budget,'Retain512MiB after the complete5MiB source-only budget');
const directory='.local/postStoryHistoricalContextPreview/source-only/'+name;
let source=original.toString();
const replacements=[
  ["out = '.local/postStoryHistoricalContextPreview';", "out = '.local/postStoryHistoricalContextPreview/source-only';"],
  ['async function write(file, bytes) {', `let sourceOnlyWrittenBytes=(await fs.stat(new URL(import.meta.url))).size;\nasync function write(file, bytes) {sourceOnlyWrittenBytes+=Buffer.byteLength(bytes);assert(sourceOnlyWrittenBytes<=${budget},'Source-only5MiB write budget');const capacity=await fs.statfs(root);assert(Number(capacity.bavail)*Number(capacity.bsize)>=${reserve}+Buffer.byteLength(bytes),'Retain512MiB source-only reserve');`],
  ["assert(Number(stat.bavail)*Number(stat.bsize)>=1610612736+4194304, 'Preserve the strict1.5GiB reserve');",`assert(Number(stat.bavail)*Number(stat.bsize)>=${reserve}+${budget},'Retain512MiB source-only reserve and full5MiB budget');`],
  ['sourceOnly:true,actualGeneratorPID:process.pid,parent:', 'sourceOnly:true,boundedSourceOnlySuccessor:true,originalHelperGuardChanged:false,fullProductCapacityGuardChanged:false,productBuildCapacityEvaluated:false,sourceOnlyBudgetBytes:5242880,sourceOnlyReserveBytes:536870912,actualGeneratorPID:process.pid,parent:'],
];
for(const [before,after] of replacements){assert.equal(source.split(before).length,2,'Exact source-only delegation site');source=source.replace(before,after);}
const runner=directory+'/source-only-runner.mjs', runnerBytes=Buffer.byteLength(source);
assert(runnerBytes<=budget); await fs.mkdir(directory,{recursive:true}); await fs.writeFile(runner,source,{flag:'wx'});
await import(pathToFileURL(path.resolve(runner)).href);
assert.equal(digest(await fs.readFile(originalPath)),originalSHA);
