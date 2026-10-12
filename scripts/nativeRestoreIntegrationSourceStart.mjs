// One committed source-only change, separate from the retained private native source.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {nativeRestoreIntegrationSHA as sha} from './nativeRestoreIntegrationPrepare.mjs';
const file='src/components/Opening/WorldAccessIntegrationHost.jsx',old='0ba38d9ea47d1de6684159ccd9ce19d587dd93f084a71e8160ac45a9bf4f2457',current='5fa7bfb9d3d74b3c3b42ec2d8cc9a7f4608cf66b11a9b8db81c8c45563b6691b';
export function nativeRestoreIntegrationAdmitSourceStart(row,actual,declaration){
 if(actual===row.sha256)return null;
 const match=declaration.transitions.find(r=>r.file===row.file&&r.originalSourceIntervalSHA256===row.sha256&&r.currentStartSHA256===actual);
 assert(match,'Undeclared current source-start change '+row.file);return match;
}
export async function nativeRestoreIntegrationSourceStart(oldBefore){
 const manifestFile='docs/complete-game/worldAccessIntegrationOwnedFiles.json',manifestBytes=await fs.readFile(manifestFile),manifest=JSON.parse(manifestBytes);assert.equal(sha(manifestBytes),'60c5a6adbeb28b5ea133f73cea5c379e5af280b84f31dd1ab83466557a3ed48c');assert.equal(manifest.hashes[file],current);assert(manifest.files.includes(file));assert.equal(manifest.sourceOnly,true);assert.equal(manifest.sharedApplied,false);
 for(const [f,h] of Object.entries(manifest.hashes))assert.equal(sha(await fs.readFile(f)),h,f);
 const previous=oldBefore.sourceFiles.find(r=>r.file===file);assert.equal(previous?.sha256,old);assert.equal(sha(await fs.readFile(file)),current);
 const inventoryFile='.local/nativeStreamingApplication/nativeStreamingApplication-private-inventory.json',inventoryBytes=await fs.readFile(inventoryFile);assert.equal(sha(inventoryBytes),'b7c7024092e90d95979a7349d2d2264bb11002f69c02faa5a63b903966ff1961');const inventory=JSON.parse(inventoryBytes),privatePath='.local/nativeStreamingApplication/preparation01/source/'+file,pin=inventory.files.find(r=>r[0]===privatePath);assert.equal(pin?.[2],old);assert.equal(sha(await fs.readFile(privatePath)),old);
 const checkpoint='.local/complete-game-evidence/guided-boatyard-v2-20261011T235655Z/source-checkpoint',commitFile=checkpoint+'/actual-local-commit.json',commitBytes=await fs.readFile(commitFile),commit=JSON.parse(commitBytes);assert.equal(commit.commit,'b5b05af4ede39c3bfdeefa5b3fe4362699f26bf2');assert.equal(commit.allCommitBlobsExact,true);assert.equal(commit.pushed,false);assert.equal(commit.published,false);
 const snapshot=checkpoint+'/source-working-copy/'+file;assert.equal(sha(await fs.readFile(snapshot)),current);
 return {schema:1,sourceOnly:true,scope:'Current shared-source interval only; no application of WorldAccess22 to retained native source',manifest:{path:manifestFile,sha256:sha(manifestBytes)},nativeInventory:{path:inventoryFile,sha256:sha(inventoryBytes)},commitProvenance:{commit:commit.commit,actualCommitReceipt:{path:commitFile,sha256:sha(commitBytes)},exactCommittedSnapshot:{path:snapshot,sha256:current}},transitions:[{file,originalSourceIntervalSHA256:old,currentStartSHA256:current,retainedPrivateSource:{path:privatePath,sha256:old},privateNativeCopyModified:false,worldAccess22AppliedToNative:false}],blanketExemptions:0};
}
