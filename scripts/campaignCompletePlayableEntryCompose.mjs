import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {
  campaignCompletePlayableEntryDispatcherSource,campaignCompletePlayableApplicationSource,
  campaignCompletePlayableShellSource,campaignCompletePlayableEntryCSS,
  campaignCompletePlayableEntryBootstrapSource,campaignCompletePlayableEntryHTMLSource,
  CAMPAIGN_COMPLETE_PLAYABLE_ORIGINS,
} from './campaignCompletePlayableEntryTemplates.mjs';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const PREFIX='.local/campaignCompletePlayableEntry';
export const CAMPAIGN_COMPLETE_PLAYABLE_PARENT={path:'.local/campaignCompletePreview/preparations/20261012220721331-64434/source-manifest.json',sha256:'a004e0fd5b96b7b7b6f3c4e6e4c0f067100fedab15a7101141348bf0400f3467'};
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const stable=value=>JSON.stringify(value,null,2)+'\n';
const abs=file=>path.resolve(ROOT,file);
async function pin(ref){const bytes=await fs.readFile(abs(ref.path||ref.candidate));assert.equal(digest(bytes),ref.sha256||ref.afterSHA256,'Frozen source changed: '+(ref.path||ref.candidate));return bytes;}
async function writeNew(file,value){assert(file.startsWith(PREFIX+'/'));const bytes=Buffer.isBuffer(value)?value:Buffer.from(typeof value==='string'?value:stable(value));await fs.mkdir(path.dirname(abs(file)),{recursive:true});await fs.writeFile(abs(file),bytes,{flag:'wx'});return {path:file,sha256:digest(bytes),bytes:bytes.length};}
function replaceOne(source,before,after){assert.equal(source.split(before).length,2,'Exactly one existing source anchor is required: '+before);return source.replace(before,after);}

export async function composeCampaignCompletePlayableEntry(edition='entry-v1'){
  assert(/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(edition));
  const startedAtUTC=new Date().toISOString(),directory=PREFIX+'/'+edition;
  await assert.rejects(fs.access(abs(directory)),{code:'ENOENT'});
  const stat=await fs.statfs(ROOT),freeBytesBefore=Number(stat.bavail)*Number(stat.bsize);
  assert(freeBytesBefore>=1610612736+2*1048576,'The product reserve must remain after this bounded source construction.');
  const parent=JSON.parse(await pin(CAMPAIGN_COMPLETE_PLAYABLE_PARENT));
  assert.equal(parent.kind,'ordinary-private-campaign-construction');
  assert.equal(parent.ordinaryMedia.actualGroundMaps,384);assert.equal(parent.ordinaryMedia.actualCastRows,388);
  const current=new Map(parent.sourceClosure.rows.map(row=>[row.file,row]));
  const logical='src/components/Opening/OpeningWorld.jsx',before=current.get(logical);
  assert(before,'The actual complete OpeningWorld must exist.');
  let world=(await pin(before)).toString();
  const edits=[
    ['export default function OpeningWorld() {','export default function OpeningWorld({ campaignMenuOpen = false, onCampaignMenu = null } = {}) {'],
    ["    EventBus.emit(EVENTS.OPENING_COMMAND, { command: moment || tools ? 'freeze' : 'close' });\n  }, [moment, tools]);","    if (campaignMenuOpen) { stopSpeech(); audio.current.stop(); }\n    EventBus.emit(EVENTS.OPENING_COMMAND, { command: moment || tools || campaignMenuOpen ? 'freeze' : 'close' });\n  }, [moment, tools, campaignMenuOpen]);"],
    ["  const returnToWorld = async () => { await persistor.flush(); window.location.assign(modeURL(IS_DEMO ? 'demo' : 'normal', 'game')); };","  const returnToWorld = async () => { if (onCampaignMenu) { close(); setTools(false); onCampaignMenu(); return; } await persistor.flush(); window.location.assign(modeURL(IS_DEMO ? 'demo' : 'normal', 'game')); };"],
    ['  return <main className={styles.world}>','  return <main className={styles.world}>\n    {onCampaignMenu && <button className="campaign-complete-menu-trigger" onClick={onCampaignMenu}>Menu</button>}'],
  ];
  for(const [oldText,newText] of edits)world=replaceOne(world,oldText,newText);
  const files=[];
  async function source(file,value){const ref=await writeNew(directory+'/source/'+file,value);files.push({file,candidate:ref.path,beforeSHA256:current.get(file)?.sha256||null,afterSHA256:ref.sha256});return ref;}
  const worldRef=await source(logical,world);
  const app=await source('src/components/Opening/CampaignCompletePlayableApplication.jsx',campaignCompletePlayableApplicationSource());
  const shell=await source('src/components/Opening/CampaignCompletePlayableEntry.jsx',campaignCompletePlayableShellSource());
  const css=await source('src/components/Opening/CampaignCompletePlayableEntry.css',campaignCompletePlayableEntryCSS());
  const entry=await writeNew(directory+'/entry.jsx',campaignCompletePlayableEntryDispatcherSource());
  const bootstrap=await writeNew(directory+'/bootstrap.js',campaignCompletePlayableEntryBootstrapSource());
  const variablesRef=current.get('src/styles/variables.css');assert(variablesRef);
  const variablesCSS=(await pin(variablesRef)).toString();
  const originalHTML=(await pin(parent.originalHTML)).toString();
  const fontFaceCSS=(originalHTML.match(/@font-face\s*\{[^}]*\}/g)||[]).join('\n');
  const html=await writeNew(directory+'/index.html',campaignCompletePlayableEntryHTMLSource({moduleURL:'/assets/campaign-entry.js',variablesCSS,fontFaceCSS}));
  const layer=await writeNew(directory+'/layer-overlay.json',{
    schemaVersion:1,label:'Explicit normal and exploration entry for the actual complete campaign',baseProposalSHA256:parent.baseProposal.sha256,
    parent:CAMPAIGN_COMPLETE_PLAYABLE_PARENT,files,media:[],sourceOnly:true,
    actualApplication:false,actualProductBuild:false,actualBrowser:false,actualPlayed:false,
    actualPlayerAcceptance:false,actualNativeInstallation:false,actualOfflineAcceptance:false,published:false,
  });
  const descriptor=await writeNew(directory+'/entry-descriptor.json',{
    schemaVersion:1,kind:'campaign-complete-playable-entry-source',startedAtUTC,finishedAtUTC:new Date().toISOString(),actualChildPID:process.pid,
    directory,parent:CAMPAIGN_COMPLETE_PLAYABLE_PARENT,layer,entry,bootstrap,html,application:app,shell,css,world:worldRef,
    template: {path:'scripts/campaignCompletePlayableEntryTemplates.mjs',sha256:digest(await fs.readFile(abs('scripts/campaignCompletePlayableEntryTemplates.mjs')))},
    constructor:{path:'scripts/campaignCompletePlayableEntryCompose.mjs',sha256:digest(await fs.readFile(abs('scripts/campaignCompletePlayableEntryCompose.mjs')))},
    origination: {approvedExistingTheme:variablesRef,existingFontFaceHTML:parent.originalHTML},
    origins:CAMPAIGN_COMPLETE_PLAYABLE_ORIGINS,modeBeforeModuleEvaluation:true,modeBeforeStoreEvaluation:true,
    nativeGate:{file:'src/services/campaignCompleteNativeEditionBootstrap.js',exportName:'campaignCompleteNativeEditionBootstrapGate',calledBeforeApplication:true,workerURL:'/sw.js',scope:'/',sourceLayer:null},
    savePanel:{file:'src/components/SaveLoad/CampaignCompleteSaveRecovery.jsx',exportName:'default',props:['onClose','mode','onLoaded'],resume:'/?mode=<normal|demo>',sourceLayer:null},
    nativeControls:{file:'src/services/CampaignCompleteNativeEditionControls.jsx',exportName:'default',props:['store','mode','onClose','onBackup','onImport','onContinue'],sourceLayer:null},
    backup:{file:'src/services/campaignCompleteSaveRecovery.js',exportName:'campaignCompleteDownloadBackup'},
    rootCompilerContract:{reuseParentContext:true,applySparseLayer:true,entryPoint:entry.path,bootstrapBytesUnchanged:true,htmlTemplateExport:'campaignCompletePlayableEntryHTMLSource',bootstrapTemplateExport:'campaignCompletePlayableEntryBootstrapSource',moduleURLMustBeActualCompilerOutput:true,constructionHTMLModuleExists:false,compiledCSSRequired:true,borrowParentMedia:true,copyMediaAgain:false,fullPhaser:true,fullVocabulary:true},
    ordinaryMaps:384,ordinaryCastRows:388,addedMaps:0,addedCastRows:0,newMediaFiles:0,newMediaBytes:0,
    sourceEdits:edits.map(([beforeText,afterText])=>({beforeText,afterText})),
    normalInitialization:'Existing persisted normal state or existing fresh unearned state; no demo initialization in normal mode.',
    demoInitialization:'Existing initializeOwnerDemo, called only when IS_DEMO after PersistGate lifts.',
    storage:'Existing playMode/gameStorage and IndexedDB mode isolation, unchanged, on separate 3248 origin.',
    testsRun:false,browserLaunches:0,playThroughs:0,fullBuildsRun:0,freeBytesBefore,requiredReserveBytes:1610612736,newSourceBudgetBytes:2*1048576,
    actualProductCompiled:false,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,qualifiedAcceptance:false,ownerAcceptance:false,published:false,
  });
  const construction=await writeNew(directory+'/construction-receipt.json',{
    schemaVersion:1,kind:'closed-entry-source-construction',startedAtUTC,finishedAtUTC:new Date().toISOString(),actualChildPID:process.pid,
    actualExecArgv:process.execArgv,parent:CAMPAIGN_COMPLETE_PLAYABLE_PARENT,descriptor,layer,
    sourceRows:files.length,exactExistingSourceEditCount:edits.length,sourceFiles:[entry,app,shell,css,worldRef,bootstrap,html],
    sourceMaterialized:true,mediaCopied:0,fullBuilds:0,testSuites:0,browserLaunches:0,playThroughs:0,
    actualApplication:false,actualProductCompiled:false,actualPlayerAcceptance:false,actualNativeInstallation:false,actualOfflineAcceptance:false,published:false,
  });
  return {descriptor,layer,entry,bootstrap,html,construction};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  assert(process.argv.length===2||process.argv.length===4);if(process.argv.length===4)assert.equal(process.argv[2],'--edition');
  console.log(JSON.stringify(await composeCampaignCompletePlayableEntry(process.argv[3]||'entry-v1')));
}
