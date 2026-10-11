import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const dir='.local/learnerVoice/candidates', sha=b=>crypto.createHash('sha256').update(b).digest('hex');
await fs.mkdir(dir,{recursive:true});
const replacements=[];
async function candidate(original,source,semanticDelta) {
 const before=await fs.readFile(original,'utf8');
 const absolute=source.replace(/(from\s+['"])(\.[^'"]+)(['"])/g,(_,a,p,z)=>a+path.resolve(path.dirname(original),p)+z);
 const file=dir+'/'+path.basename(original);await fs.writeFile(file,absolute);
 replacements.push({original,originalSHA256:sha(before),candidate:file,candidateSHA256:sha(absolute),semanticDelta,applied:false});
}
await candidate('src/components/Opening/OpeningSpeech.jsx',"export {default} from './LearnerVoiceConnected.jsx';\n",'Replace only OpeningSpeech implementation; keep every existing caller, exact canonical openingAudio service and unassessed normal callback.');
let source=await fs.readFile('src/services/applySave.js','utf8');
const needle='export async function applySave(data) {';assert.equal(source.split(needle).length-1,1);
source="import {learnerVoiceSuspendAll} from './learnerVoiceBoundary.js';\n"+source.replace(needle,needle+'\n  learnerVoiceSuspendAll();');
await candidate('src/services/applySave.js',source,'Stop every active practice before the existing save replacement/flush/navigation, with no clip migration or new learning grant.');
await fs.writeFile('.local/learnerVoice/candidates.json',JSON.stringify({applied:false,replacements},null,2)+'\n');
