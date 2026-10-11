import fs from 'node:fs/promises';
import {nativeOfflineIntegrationPreflight} from './nativeOfflineIntegrationPreflight.mjs';
import {runNativeOfflineIntegration} from './nativeOfflineIntegrationJourney.mjs';
const [action,file]=process.argv.slice(2);if(!['preflight','run'].includes(action)||!file)throw Error('Use preflight|run config.json. Root launches actual Firefox serially.');const config=JSON.parse(await fs.readFile(file,'utf8'));
if(action==='preflight'){const ready=await nativeOfflineIntegrationPreflight(config);console.log(JSON.stringify({genuineParent:ready.parent.pins,nativeSourceCohort:ready.cohort.sourceCohort,actualPrivateCompiled:true,browserOpened:false,actualInstalled:false}));}else await runNativeOfflineIntegration(config);
