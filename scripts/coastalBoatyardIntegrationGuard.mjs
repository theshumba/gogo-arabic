// Read-only check of the proposed integration's observed source. Never apply shared edits.
import fs from 'node:fs';
import crypto from 'node:crypto';
import {COASTAL_BOATYARD_LINES} from '../src/data/oasis/coastalBoatyardLines.js';
const proposal=JSON.parse(fs.readFileSync(new URL('../docs/complete-game/coastalBoatyardIntegration.json',import.meta.url)));
const changed=[];
for(const [path,expected] of Object.entries(proposal.observedSourceHashes)){
 const file=new URL('../'+path,import.meta.url);
 if(!fs.existsSync(file)||crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==expected)changed.push(path);
}
const hash=file=>fs.existsSync(file)?crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'):null;
const plan=proposal.voicePlan;
if(hash(new URL('../src/data/oasis/coastalBoatyardLines.js',import.meta.url))!==plan.sourceHash)changed.push('Boatyard model reuse source');
if(hash(new URL('../.local/coastalArrival/audio/manifest.json',import.meta.url))!==plan.earlierManifestHash)changed.push('Earlier private audio manifest');
for(const[id,reuse]of Object.entries(plan.exactEarlierModelReuses)){
 const manifestUrl=new URL('../'+reuse.sourceManifest,import.meta.url),source=COASTAL_BOATYARD_LINES[id];
 if(source?.ar!==reuse.ar||source?.en!==reuse.en||hash(new URL(reuse.file,manifestUrl))!==reuse.sha256)changed.push('Earlier exact audio reuse: '+id);
}
console.log(JSON.stringify({unchangedObservedSources:changed.length===0,changed,guardedEarlierAudioReuses:3,applied:false,playerRegistration:false,requiresActualEarnedArrival:true}));
if(changed.length)process.exitCode=1;
