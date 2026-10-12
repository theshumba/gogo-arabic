// Root-owned serial launch of a separately pinned private compiled edition.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {runNativeStreamingApplication} from './nativeStreamingApplicationJourney.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const relative=process.env.GOGO_NATIVE_STREAMING_ROOT_PLAN;
assert(relative?.startsWith('.local/nativeStreamingApplication/root-plans/'),'Use a fresh Root-owned local launch plan');
const file=path.resolve(root,relative);assert(file.startsWith(path.join(root,'.local/nativeStreamingApplication/root-plans')+path.sep));
const bytes=await fs.readFile(file),hash=createHash('sha256').update(bytes).digest('hex');
assert.equal(hash,process.env.GOGO_NATIVE_STREAMING_ROOT_PLAN_SHA256,'Pin the actual Root plan before launch');
const config=JSON.parse(bytes);assert.equal(config.rootSerialLaunchAuthorized,true);
await runNativeStreamingApplication(config);
console.log(JSON.stringify({rootPlan:relative,rootPlanSHA256:hash,result:config.output+'/result.json',actualJourneyReturned:true,published:false}));
