import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const PRIVATE='.local/campaignCompletePlayableEntry';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const abs=file=>path.resolve(ROOT,file);
const stable=value=>JSON.stringify(value,null,2)+'\n';
async function ref(file){const bytes=await fs.readFile(abs(file));return {path:file,sha256:sha(bytes),bytes:bytes.length};}
async function writeNew(file,value){assert(file.startsWith(PRIVATE+'/')||file.startsWith('docs/complete-game/campaignCompletePlayableEntry'));const bytes=Buffer.from(typeof value==='string'?value:stable(value));await fs.mkdir(path.dirname(abs(file)),{recursive:true});await fs.writeFile(abs(file),bytes,{flag:'wx'});return ref(file);}
async function inventory(directory){const files=[];async function walk(dir){for(const item of await fs.readdir(abs(dir),{withFileTypes:true})){assert(!item.isSymbolicLink());const file=dir+'/'+item.name;if(item.isDirectory())await walk(file);else files.push(await ref(file));}}await walk(directory);return files.sort((a,b)=>a.path.localeCompare(b.path));}

export async function sealCampaignCompletePlayableEntry(edition,constructionTool){
  assert(/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(edition));assert(/^[A-Za-z0-9]+$/.test(constructionTool));
  const directory=PRIVATE+'/'+edition;
  const descriptorRef=await ref(directory+'/entry-descriptor.json'),descriptor=JSON.parse(await fs.readFile(abs(descriptorRef.path)));
  const receiptRef=await ref(directory+'/construction-receipt.json'),receipt=JSON.parse(await fs.readFile(abs(receiptRef.path)));
  const scripts=['scripts/campaignCompletePlayableEntryTemplates.mjs','scripts/campaignCompletePlayableEntryCompose.mjs','scripts/campaignCompletePlayableEntrySeal.mjs'];
  const doc='docs/complete-game/campaignCompletePlayableEntry.md';
  const docRef=await writeNew(doc,`# Complete campaign entry, local source handoff

The complete edition has a mode choice before any store or game source is evaluated. Play normally opens the existing normal progress and learning gates. Explore everything opens the existing separate demo state and initializes its existing demo tools after persistence has loaded. No normal chapter, trial, rank, manuscript page or learning evidence is manufactured.

The entry uses the actual complete OpeningWorld, store, full engine and vocabulary from the pinned 384-world / 388-cast source manifest. It adds four sparse source rows: an application, a menu shell, shared styles and a narrow OpeningWorld successor. The World changes expose a Menu button, include that menu in the existing freeze effect, stop current speech while it is open, and return existing campaign buttons to this menu. The original World file is untouched. Other source, world geometry, cast and media stay referenced by the original manifest.

Normal and exploration saves use the existing playMode, gameStorage, persistence and IndexedDB isolation. The complete edition is restricted to localhost or 127.0.0.1 on port 3248. The frozen demo preview on 3247 and the owner's current game on 3001 are independent.

The title offers recovery separately for each mode. The menu mounts the existing save worker's CampaignCompleteSaveRecovery through a real lazy import. Successful Load calls its existing loadSave and flush flow, then returns to /?mode=normal or /?mode=demo in this edition. The menu also lazily mounts the native worker's actual offline/install controls. Backup calls the save worker's campaignCompleteDownloadBackup; Import opens the same recovery panel.

The small compiled dispatcher awaits campaignCompleteNativeEditionBootstrapGate before dynamically importing the application that creates the store. The native worker supplies the controller/cohort handshake and /sw.js; this entry never unregisters a worker. Its separate gate and controls are mandatory compiler inputs from the native worker's sparse layer. The save panel, service and existing-menu successor are mandatory inputs from the save worker's layer. Their source layer pins belong to those workers and Root's final construction, not to this entry packet.

Root applies layer-overlay.json over the exact source-manifest.json parent, then compiles entry.jsx with the genuine ordinary source resolver, full Phaser and full vocabulary. The bootstrap.js bytes can be used unchanged. Root calls campaignCompletePlayableEntryHTMLSource from the Templates script with the actual emitted moduleURL and cssURL, the existing variables CSS, existing local font-face definitions and /manifest.webmanifest. The generated HTML's campaign-complete-bootstrap script carries data-entry. The private construction HTML contains the declared /assets/campaign-entry.js name, which is not yet an emitted compiler output and is not a playable site.

Final entry intake is ${directory}/entry-descriptor.json, SHA ${descriptorRef.sha256}. Its sparse layer SHA is ${descriptor.layer.sha256}. Its entry SHA is ${descriptor.entry.sha256}, and bootstrap SHA is ${descriptor.bootstrap.sha256}. The parent is ${descriptor.parent.path}, SHA ${descriptor.parent.sha256}.

The source constructor was run as node scripts/campaignCompletePlayableEntryCompose.mjs --edition ${edition}. The closed source child is PID ${receipt.actualChildPID}, tool ${constructionTool}, exit 0. It read pinned source, replaced four exact existing anchors and wrote the actual candidate source and bootstrap. Entry-v1 is retained as a superseded development construction; v2 adds a bounded title height so its phone cards can scroll. No media was copied, no full build was run by this worker, and no test suite, browser or play-through was run, as requested.

Ownership is limited to the three new campaignCompletePlayableEntry scripts, this handoff and its OwnedFiles JSON, and the private campaignCompletePlayableEntry folder. The ready source, owned hashes and private inventory list exact bytes. Product compilation, controller installation, offline behavior, player behavior, qualified language review and owner acceptance remain unclaimed here. Root owns the actual combined build and its receipts.
`);
  const ownedFiles=await Promise.all([...scripts,doc].map(ref));
  const ownedRef=await writeNew('docs/complete-game/campaignCompletePlayableEntryOwnedFiles.json',{
    schemaVersion:1,kind:'explicit-entry-source-ownership',files:ownedFiles,
    self:'docs/complete-game/campaignCompletePlayableEntryOwnedFiles.json',privatePrefix:PRIVATE,
    originalParent:descriptor.parent,sourceOnly:true,testsRun:false,browserLaunches:0,fullBuilds:0,published:false,
  });
  const privateFiles=await inventory(PRIVATE);
  const privateInventory=await writeNew(directory+'/private-inventory.json',{
    schemaVersion:1,kind:'private-entry-source-inventory',files:privateFiles,
    bytes:privateFiles.reduce((sum,row)=>sum+row.bytes,0),digest:sha(Buffer.from(stable(privateFiles))),
    exclusions:[directory+'/private-inventory.json',directory+'/ready-source-hashes.json'],
    mediaFiles:0,mediaBytes:0,compiledSiteFiles:0,sourceOnly:true,
  });
  const ready=await writeNew(directory+'/ready-source-hashes.json',{
    schemaVersion:1,kind:'sealed-complete-entry-source',finishedAtUTC:new Date().toISOString(),actualSealChildPID:process.pid,
    parent:descriptor.parent,descriptor:descriptorRef,layer:descriptor.layer,entry:descriptor.entry,bootstrap:descriptor.bootstrap,html:descriptor.html,
    documentation:docRef,ownedFiles:ownedRef,privateInventory,construction:receiptRef,
    actualSourceChildPID:receipt.actualChildPID,actualSourceToolID:constructionTool,actualSourceExitCode:0,
    actualFullBuildChildPID:null,actualFullBuildToolID:null,actualCompiledProduct:null,
    externalSourceLayers:{native:null,saves:null},externalSourceABI:descriptor.nativeGate,
    sourceMaterialized:true,sourceOnly:true,modeBeforeStoreEvaluation:true,normalGuardsUnchanged:true,
    mediaFilesCopied:0,mediaBytesCopied:0,testSuites:0,browserLaunches:0,playThroughs:0,
    actualApplication:false,actualProductCompiled:false,actualNativeInstallation:false,actualOfflineAcceptance:false,
    actualPlayerAcceptance:false,qualifiedAcceptance:false,ownerAcceptance:false,fullReleaseAcceptance:false,published:false,
  });
  return {ready,ownedFiles:ownedRef,privateInventory,documentation:docRef,descriptor:descriptorRef,construction:receiptRef};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  assert.equal(process.argv.length,6);assert.equal(process.argv[2],'--edition');assert.equal(process.argv[4],'--construction-tool');
  console.log(JSON.stringify(await sealCampaignCompletePlayableEntry(process.argv[3],process.argv[5])));
}
