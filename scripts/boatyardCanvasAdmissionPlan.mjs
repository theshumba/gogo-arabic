// Future Root recipe only. It creates no run, parent, output, browser or installation.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';import {fileURLToPath} from 'node:url';
import {boatyardTrialFrameRootPlan} from './boatyardTrialFrameContinuationPlan.mjs';
import {ROOT,read,sha,BOATYARD_CANVAS_ADMISSION_MANIFEST,boatyardCanvasAdmissionAdmission} from './boatyardCanvasAdmissionPrepare.mjs';
export async function boatyardCanvasAdmissionRootPlan(options){
 const prior=await boatyardTrialFrameRootPlan(options),{m,extra}=await boatyardCanvasAdmissionAdmission();
 const output=prior.output.replace('-v9-','-v10-'),namespace=prior.namespace.replace('-v9-','-v10-');
 for(const directory of [output,namespace])assert.equal(await fs.lstat(path.resolve(ROOT,directory)).catch(()=>null),null,'A fresh Root diagnostic whole name is required');
 const entry='scripts/boatyardCanvasAdmissionFirefox.mjs',receipt=namespace+'/actual-'+prior.profile+'-whole-process.json',log=namespace+'/actual-'+prior.profile+'-whole.log';
 return{...prior,version:10,entry,entrySHA256:sha(await read(entry)),manifest:BOATYARD_CANVAS_ADMISSION_MANIFEST,manifestSHA256:extra[BOATYARD_CANVAS_ADMISSION_MANIFEST],namespace,output,receipt,log,environment:{...prior.environment,GOGO_GUIDED_BOATYARD_OUTPUT:output},preflightCommand:['node',entry,'--preflight'],wholeCommand:['node','scripts/recordWholeGoalProcess.mjs','--cwd','.','--receipt',receipt,'--log',log,'--script',entry],requiredRootPreparation:[{directory:namespace,plan:namespace+'/launch-plan.json',actualToolReceiptsRequired:true}],rows:m.rows,sourceOnlyDiagnosticRecipe:true,canvasDiagnosticsOnly:true,originalCanvasClickBudgetMilliseconds:1500,failedOriginalBeginner8RemainsFailed:true,actualOriginalBeginner8CauseEstablished:false,actualTimingFix:false,noAutomaticRetry:true,actualPlanMaterialized:false,actualBrowser:false,actualOutputCreated:false,actualWholeJourney:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,7,'Use profile variant actual-Arrival-directory loopback-origin UTC-name');const [profile,variant,predecessor,base,name]=process.argv.slice(2);console.log(JSON.stringify(await boatyardCanvasAdmissionRootPlan({profile,variant,predecessor,base,name}),null,2));}
