import fs from 'node:fs/promises';
import path from 'node:path';
import {worldRuntimeEvidenceRoot as ROOT,worldRuntimeEvidenceSHA as sha} from './worldRuntimeEvidencePreflight.mjs';
import {worldStreamingIntegrationSourceProof} from './worldStreamingIntegrationSourceProof.mjs';
const docs=['worldStreamingIntegrationApplication.json','worldStreamingIntegrationEvidence.json','worldStreamingIntegrationResources.json','worldStreamingIntegrationHandoff.md'].map(file=>'docs/complete-game/'+file);
export async function freezeWorldStreamingIntegration(){
 const source=[];for(const folder of ['src/services','scripts'])for(const name of await fs.readdir(path.join(ROOT,folder)))if(name.startsWith('worldStreamingIntegration'))source.push(folder+'/'+name);
 // The older frozen worldStreamingIntegration.json belongs to WorldStreaming36, excluded explicitly.
 const allowlist=[...source,...docs].sort(),owned=[];for(const file of allowlist){const bytes=await fs.readFile(path.join(ROOT,file));owned.push({file,sha256:sha(bytes),bytes:bytes.length});}
 const inventoryFile='.local/worldStreamingIntegration/worldStreamingIntegration-private-inventory.json',rows=[];
 async function scan(directory){for(const entry of await fs.readdir(path.join(ROOT,directory),{withFileTypes:true})){const file=directory+'/'+entry.name;if(entry.isDirectory())await scan(file);else if(file!==inventoryFile&&entry.name!=='worldStreamingIntegration-freeze-command.log'){const bytes=await fs.readFile(path.join(ROOT,file));rows.push({file,sha256:sha(bytes),bytes:bytes.length});}}}
 await scan('.local/worldStreamingIntegration');rows.sort((a,b)=>a.file.localeCompare(b.file));const proof=await worldStreamingIntegrationSourceProof(),inventory=JSON.stringify({schema:1,sourceOnly:true,files:rows,count:rows.length,bytes:rows.reduce((n,row)=>n+row.bytes,0),selfAndActiveLogExcluded:true},null,2)+'\n';await fs.writeFile(path.join(ROOT,inventoryFile),inventory,{flag:'wx'});
 const manifest={schema:1,ownership:'ONLY these NEW worldStreamingIntegration files and private namespace. Old docs/complete-game/worldStreamingIntegration.json is frozen and not owned.',fileCount:owned.length+1,files:owned,self:'docs/complete-game/worldStreamingIntegrationOwnedFiles.json',selfExcludedFromHashes:true,privateInventory:{path:inventoryFile,sha256:sha(inventory),files:rows.length,bytes:rows.reduce((n,row)=>n+row.bytes,0)},preservation:proof,actualBrowser:false,actualServer:false,actualRuntimeAcceptance:false,actualPerformanceAcceptance:false,sharedApplication:false};
 const file='docs/complete-game/worldStreamingIntegrationOwnedFiles.json',bytes=JSON.stringify(manifest,null,2)+'\n';await fs.writeFile(path.join(ROOT,file),bytes,{flag:'wx'});return {file,sha256:sha(bytes),fileCount:manifest.fileCount,privateInventory:manifest.privateInventory};
}
if(process.argv[1]===new URL(import.meta.url).pathname)console.log(JSON.stringify(await freezeWorldStreamingIntegration()));
