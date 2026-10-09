import {fileURLToPath} from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';

// Disposable saves and pictures must survive session cleanup. This folder is gitignored.
const defaultRoot=fileURLToPath(new URL('../.local/complete-game-evidence/',import.meta.url));
export function normalEvidenceDir(district,profile){
 if(!/^[a-z][a-z-]+$/.test(district)||!['reader','letters','beginner'].includes(profile))throw new Error('Use a known disposable learner and district.');
 return path.join(process.env.GOGO_EVIDENCE_ROOT||defaultRoot,`gogo-${district}-${profile}`);
}
export function normalCheckpointPath(district,profile,name='trial-state.json'){
 if(!['trial-state.json','page-state.json'].includes(name))throw new Error('Use a completed normal checkpoint.');
 return path.join(normalEvidenceDir(district,profile),name);
}

export async function readCompletedNormalCheckpoint(district,profile,name='trial-state.json'){
 const dir=normalEvidenceDir(district,profile);
 const exit=(await fs.readFile(path.join(dir,'exit-code.txt'),'utf8')).trim();
 const result=JSON.parse(await fs.readFile(path.join(dir,'result.json'),'utf8'));
 if(exit!=='0'||result.browser!=='Firefox'||result.profile!==profile||!Array.isArray(result.errors)||result.errors.length)throw new Error('The predecessor must finish its entire owned normal journey successfully.');
 const bytes=await fs.readFile(normalCheckpointPath(district,profile,name));
 if(JSON.parse(bytes).opening?.profile!==profile)throw new Error('Retain the same actual learner profile.');
 return bytes;
}
