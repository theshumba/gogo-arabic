// Bounded in-memory native maps across explicit authored demo/source states, never player evidence.
import fs from'node:fs/promises';import assert from'node:assert/strict';
import{PALACE_PLAYER_MODULES}from'../src/data/oasis/palacePlayerIntegrationRegistry.js';import{palacePlayerCompileCandidate,palacePlayerProjectMap}from'../src/data/oasis/palacePlayerIntegrationScene.js';import{palacePlayerNormalizeMoment}from'../src/data/oasis/palacePlayerIntegrationTargets.js';
export async function palacePlayerTargetEvidence(){const compiled=palacePlayerCompileCandidate(),targets=[],states=[];
 for(const[scope,d]of Object.entries(PALACE_PLAYER_MODULES)){
  const n=scope.slice(6),upper=n.toUpperCase(),work=scope==='palaceScholar'||scope==='palaceEnding'?{}:await import(`../src/data/oasis/${scope}Work.js`),variants=work[`PALACE_${upper}_VARIANTS`]||[undefined],chapters=scope==='palaceScholar'?['meeting','trial','folio','collected','recaps']:scope==='palaceEnding'?['idle','recount','clarify','assemble','take','place','acknowledge','complete']:Object.keys(d.demoMoments);
  for(const variant of variants)for(const chapter of chapters){const leaf=d.demoMoment(chapter,variant),root={oasisJourney:{[scope]:leaf}},key=scope+':'+(variant||'fixed')+':'+chapter;states.push(key);
   for(const mapId of Object.keys(d.spaces)){const map=palacePlayerProjectMap(compiled.built.maps[mapId],root,{demo:true});for(const i of [...map.interactions,...map.people].filter(i=>i.activity?.startsWith('palace-'))){const moment=palacePlayerNormalizeMoment({...i,map:mapId},root);assert(moment&&moment.palacePlayerScope===scope,'Actual activity-to-screen mapping: '+key+':'+i.id);assert(moment.id===i.screenTarget||moment.id===i.id,'Explicit supported alias only');targets.push({state:key,map:mapId,physical:i.id,activity:i.activity,screenTarget:moment.id,scope});}
    for(const id of ['palaceEnding-presentation-table','palaceAudience-presentation-table'])if(map.interactions.some(i=>i.id===id)){const i=map.interactions.find(i=>i.id===id);assert(i.activity?.startsWith('palace-'),'Physical placement support must route, not Look closely');}
    if(scope==='palaceEnding'&&['take','complete'].includes(chapter)){const i=map.interactions.find(i=>i.id==='palaceEnding-manuscript');assert(i?.activity?.startsWith('palace-'),'Separate conserved book target');}
   }
  }
 }
 const receipt={privateOnly:true,sourceFixturesOnly:true,states:states.length,targetCount:targets.length,uniqueTargets:new Set(targets.map(t=>t.map+':'+t.physical)).size,oldMapsPreserved:compiled.oldMaps,oldCastPreserved:compiled.oldCast,targetsActualPlayed:0,targets,actualNormalJourneys:0,actualPublicJourneys:0};await fs.mkdir('.local/palacePlayerIntegration',{recursive:true});await fs.writeFile('.local/palacePlayerIntegration/target-evidence.json',JSON.stringify(receipt,null,2)+'\n');return receipt;
}
if(process.argv[1]?.endsWith('/palacePlayerIntegrationTargets.mjs')){const r=await palacePlayerTargetEvidence();console.log(JSON.stringify({...r,targets:undefined}));}
