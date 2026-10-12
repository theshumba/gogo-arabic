// Root alone supplies the real compile receipts and allocates a fresh loopback origin/output.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {firefox} from 'playwright';
import {ROOT,OUT,ANCESTORS,pin,read,ref,sha,writeNew,manifest,capacity} from './continuingLifeNativePublicJourneyCore.mjs';
import {continuingLifeNativePublicJourneyPreflight} from './continuingLifeNativePublicJourneyPreflight.mjs';
export async function createPlan(request){
 assert.equal(process.env.CONTINUING_LIFE_NATIVE_PUBLIC_ROOT_PLAN,'1');await capacity();assert.deepEqual(Object.keys(request).sort(),['baseURL','compileChild','compilePolicy','compileTool','cohort','name'].sort());assert(/^[A-Za-z0-9_-]{1,100}$/.test(request.name));const {m,d}=await manifest();
 const ready=JSON.parse(await read(OUT+'/ready-source-hashes.json'));assert.equal(ready.sourcePreparationReady,true);for(const [f,h]of Object.entries({...ready.files,...ready.privateArtifactPins}))await pin({path:f,sha256:h});
 const old=JSON.parse(await pin(ANCESTORS.historicalPlan)),directory=JSON.parse(await pin(ANCESTORS.directory)),virtual=JSON.parse(await pin(ANCESTORS.virtual)),executable=firefox.executablePath(),config={schemaVersion:1,kind:'continuingLifeNativePublic241',profile:'reader',edition:'futureBoatyard237',ancestors:ANCESTORS,historicalPlan:ANCESTORS.historicalPlan,sourcePackage:await ref(OUT+'/ready-source-hashes.json'),manifest:await ref(OUT+'/manifest.json'),appliedCohort:request.cohort,compilePolicy:request.compilePolicy,compileChild:request.compileChild,compileTool:request.compileTool,compileDirectoryManifest:directory.manifest,compileVirtualManifest:virtual.manifest,baseURL:new URL(request.baseURL).href,output:OUT+'/runs/'+request.name,rootSerialLaunchAuthorized:true,actualFreshOriginAllocated:true,rootParallelProfileIsolation:{nativeOrigin:new URL(request.baseURL).origin+'/',performanceComparison:'pending independent uncontended measurement'},normalLifeParent:null,normalLifeActionsAuthorized:false,lifeDeclaration:d,lifeAssetPaths:d.assets.map(a=>a.path),effectiveOverrides:m.overrides,newHelperPins:m.helperPins,firefoxExecutable:executable,firefoxExecutablePin:{path:executable,sha256:sha(await fs.readFile(executable))}};
 for(const key of ['route','helperPins','reviewBridgeManifest','rootNodeReviewContinuation','saveDecoder','actualArrivalPredecessor','actualArrivalTerminal','inheritedArrivalFixtures'])config[key]=old[key];
 await continuingLifeNativePublicJourneyPreflight(config);return writeNew(OUT+'/root-plans/'+request.name+'/authorized-plan.json',config);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,4);console.log(JSON.stringify(await createPlan(JSON.parse(await pin({path:process.argv[2],sha256:process.argv[3]})))));}
