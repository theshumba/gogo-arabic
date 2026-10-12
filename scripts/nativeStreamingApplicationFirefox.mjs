import fs from 'node:fs/promises';
import {nativeStreamingApplicationPreflight} from './nativeStreamingApplicationPreflight.mjs';
import {runNativeStreamingApplication} from './nativeStreamingApplicationJourney.mjs';
const [action,file]=process.argv.slice(2);if(!['preflight','run'].includes(action)||!file)throw Error('Use preflight|run a fresh pinned plan. Root alone serves and launches serial actual silent Firefox.');
const config=JSON.parse(await fs.readFile(file));if(action==='preflight'){const value=await nativeStreamingApplicationPreflight(config);console.log(JSON.stringify({edition:value.cohort.edition,sourceCohort:value.cohort.sourceCohort,parent:value.parent.pins,actualPrivateCompiled:true,browserOpened:false,actualInstalled:false,rootSerialLaunchAuthorized:config.rootSerialLaunchAuthorized}));}else await runNativeStreamingApplication(config);
