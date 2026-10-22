// Private cumulative source candidates. Earlier actual receipts remain immutable and never become fixtures.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';import{createHash}from'node:crypto';import{transform}from'esbuild';
const sha=b=>createHash('sha256').update(b).digest('hex'),out='.local/coastalPlayerIntegration',order=['Travel','Islets','Deliveries','Voyage','Scholar'];
export async function coastalPlayerIntegrationStages(){
 const full=JSON.parse(await fs.readFile(out+'/proposals.json'));for(const b of full.baseInputs)assert.equal(sha(await fs.readFile(b.file)),b.sha256,b.file);
 const original=new Map();for(const r of full.files){const b=await fs.readFile(r.candidate);assert.equal(sha(b),r.afterSHA256);original.set(r.file,b.toString());}
 let previous=null;const stages=[];
 for(const through of order){const registered=order.slice(0,order.indexOf(through)+1).map(n=>'coastal'+n),keys=JSON.stringify(registered),prefixes=JSON.stringify(registered),dir=out+'/stages/'+through,files=[];
  function subset(text,symbol,expression){const pattern=new RegExp('(?<=import \\{[^}]*?)\\b'+symbol+'\\b');assert(pattern.test(text),'Exact imported stage symbol '+symbol);return 'const '+symbol+'='+expression+';\n'+text.replace(pattern,symbol+' as '+symbol+'_ALL');}
  for(const r of full.files){let text=original.get(r.file);
   if(/\.(js|jsx)$/.test(r.file)){
    if(text.includes("import {COASTAL_PLAYER_INTEGRATION_DISTRICTS"))text=subset(text,'COASTAL_PLAYER_INTEGRATION_DISTRICTS',`COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL.filter(d=>${keys}.includes(d.id))`);
    if(['src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js'].includes(r.file)){text=text.replace(/(?<=import \{[^}]*?)\bcoastalPlayerIntegrationDistrict\b/,'coastalPlayerIntegrationDistrict as coastalPlayerIntegrationDistrict_ALL');text='const coastalPlayerIntegrationDistrict=id=>{const d=coastalPlayerIntegrationDistrict_ALL(id);return d&&'+keys+'.includes(d.id)?d:null;};\n'+text;}
    if(['src/data/opening/placements.js','src/game/scenes/OpeningScene.js'].includes(r.file))for(const symbol of ['IDS','CAST','ART'])if(text.includes('COASTAL_PLAYER_INTEGRATION_'+symbol)){const name='COASTAL_PLAYER_INTEGRATION_'+symbol;const exp=symbol==='CAST'?`${name}_ALL.filter(([id])=>${prefixes}.some(p=>id.startsWith(p)))`:`Object.fromEntries(Object.entries(${name}_ALL).filter(([id])=>${prefixes}.some(p=>id.startsWith(p))))`;text=subset(text,name,exp);}
    if(r.file==='src/data/opening/placements.js'){text=subset(text,'COASTAL_PLAYER_INTEGRATION_WORD_ART',`Object.fromEntries(Object.entries(COASTAL_PLAYER_INTEGRATION_WORD_ART_ALL).filter(([id])=>${prefixes}.some(p=>id.startsWith(p))))`);text=text.replace('coastalPlayerIntegrationSpaces(),','coastalPlayerIntegrationSpaces({}, {registered:'+keys+'}),').replace('{demo:IS_DEMO});','{demo:IS_DEMO,registered:'+keys+'});');}
    if(r.file==='src/data/oasis/roadCurriculum.js')text=text.replace('coastalPlayerIntegrationDefinitions()','coastalPlayerIntegrationDefinitions({},'+keys+')');
    if(r.file==='src/data/oasis/districtTrials.js')for(const future of order.slice(order.indexOf(through)+1)){const trial=future==='Scholar'?'coastalMaster':'coastal'+future;const p=new RegExp(trial+":\\{id:'[^']+',activity:'[^']+',map:'[^']+',trial:true\\},?");assert(p.test(text));text=text.replace(p,'');}
    if(r.file==='src/data/oasis/journey.js'&&through!=='Scholar'){text=text.replace(/ {2}const coastalLeaf=[\s\S]*?\n {2}return \{ version: 1,/,'  return { version: 1,');assert(!text.includes('const coastalLeaf='));}
    if(r.file==='src/data/oasis/campaignJourney.js'&&through!=='Scholar')text=text.replace("[...PAGE_WORLDS,'coastal_port']",'PAGE_WORLDS');
    await transform(text,{loader:r.file.endsWith('.jsx')?'jsx':'js',target:'esnext',format:'esm'});
   }
   if(r.file.endsWith('coastalPlayerIntegrationAudioModels.json')){const rows=JSON.parse(text);text=JSON.stringify(Object.fromEntries(Object.entries(rows).filter(([id])=>full.copies.some(c=>c.id===id&&registered.some(p=>c.source.includes('/'+p+'/'))))),null,2)+'\n';}
   if(r.file.endsWith('coastalPlayerIntegrationAudioBindings.json'))text=JSON.stringify(Object.fromEntries(Object.entries(JSON.parse(text)).filter(([id])=>registered.includes(id))),null,2)+'\n';
   const candidate=dir+'/candidates/'+r.file;await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,text);const prior=previous?.files.find(p=>p.file===r.file);files.push({...r,candidate,edits:undefined,expectedCurrentSHA256:prior?.afterSHA256??(r.prerequisite?r.afterSHA256:r.baseSHA256??r.beforeSHA256),afterSHA256:sha(text)});
  }
  const audioCopies=full.copies.filter(c=>c.source.includes('/coastal'+through+'/')),cumulativeAudioCopies=full.copies.filter(c=>registered.some(p=>c.source.includes('/'+p+'/')));
  const receipt={sourceOnly:true,applied:false,through,registered,previousStage:previous?.through||'Boatyard',baseInputs:full.baseInputs,files,audioCopies,cumulativeAudioCopies,nativeBuildEnvironment:{GOGO_COASTAL_REGISTER_THROUGH:through},preserveActualPredecessorCohort:true,actualPlayedParents:0,actualJourneys:0,sharedWrites:0,productionWrites:0,requirements:['Keep the previous actual source/media tree and its run result, public backup and actual exit-code file immutable','Run the cohort preflight against that actual retained tree before any next-profile browser','Apply only exact expectedCurrentSHA256 candidates, retain this transition receipt and then build this cumulative native stage','No earlier journey is declared complete by registration or these source fixtures']};
  const file=dir+'/stage.json';await fs.writeFile(file,JSON.stringify(receipt,null,2)+'\n');stages.push({through,file,sha256:sha(await fs.readFile(file)),registered,newAudio:audioCopies.length,cumulativeAudio:cumulativeAudioCopies.length,expectedParent:previous?.through||'Boatyard'});previous=receipt;
 }
 const receipt={sourceOnly:true,applied:false,order:['Boatyard',...order],stages,preflight:'scripts/coastalPlayerIntegration-cohort.mjs',actualParents:0,actualJourneys:0,releaseReady:false};await fs.writeFile(out+'/stages.json',JSON.stringify(receipt,null,2)+'\n');return receipt;
}
if(process.argv[1]?.endsWith('coastalPlayerIntegration-stages.mjs'))console.log(JSON.stringify(await coastalPlayerIntegrationStages()));
