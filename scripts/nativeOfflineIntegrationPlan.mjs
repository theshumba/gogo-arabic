import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { worldRuntimeEvidencePlan } from './worldRuntimeEvidencePlan.mjs';
import { worldRuntimeEvidenceRoot as ROOT, worldRuntimeEvidenceSHA as sha } from './worldRuntimeEvidencePreflight.mjs';
export async function nativeOfflineIntegrationPlan(profile,cohortFile,runID) {
  assert(/^[A-Za-z0-9_-]+$/.test(runID));const earlier=await worldRuntimeEvidencePlan(profile,'streamed');const pin=async file=>({path:file,sha256:sha(await fs.readFile(path.resolve(ROOT,file)))});
  return {...earlier,variant:'native-selective-offline',cohort:await pin(cohortFile),output:'.local/nativeOfflineIntegration/runs/'+runID,helperPins:[...earlier.helperPins,...await Promise.all(['scripts/nativeOfflineIntegrationPreflight.mjs','scripts/nativeOfflineIntegrationJourney.mjs','scripts/worldRuntimeEvidencePointer.mjs','scripts/worldRuntimeEvidenceStorage.mjs','scripts/nativeOfflineIntegrationPlan.mjs'].map(pin))],offline:{installThroughActualUI:true,actualInstalledBeforeLaunch:false},pending:['Root serial launch authorization','Actual module service-worker support/installation/controller handshake','Actual cold failure/retry/download/offline/public-save/finite-teardown observations','Original baseline remains a separate frozen WorldRuntimeEvidence cohort; no performance comparison without both actual terminals','Legacy campaign offline packs are not installed by this native-only edition','Owner/native/human/device acceptance']};
}
if(process.argv[1]===new URL(import.meta.url).pathname){const [profile,cohortFile,runID]=process.argv.slice(2),plan=await nativeOfflineIntegrationPlan(profile,cohortFile,runID);const file=path.join(ROOT,'.local/nativeOfflineIntegration',runID+'-plan.json');await fs.writeFile(file,JSON.stringify(plan,null,2)+'\n',{flag:'wx'});console.log(file);}
