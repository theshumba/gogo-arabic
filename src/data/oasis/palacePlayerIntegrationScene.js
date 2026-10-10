// Native compiler/projection proposal, pure in memory. No shared map or asset writes.
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../opening/placements.js';
import {PALACE_PLAYER_MODULES,PALACE_PLAYER_DISTRICTS,palacePlayerAppend,palacePlayerModuleForMap} from './palacePlayerIntegrationRegistry.js';
import {PALACE_SCHOLAR_ENTRY} from './palaceScholarPlaces.js';
import {palaceScholarPassed} from './palaceScholarReadiness.js';
import {palacePlayerPrerequisite} from './palacePlayerIntegrationStore.js';
import {palaceEndingDrawCarry} from './palaceEndingSceneBridge.js';
import {palaceAudiencePlayerCarry} from './palaceAudienceProjection.js';
import {palacePlayerAdaptSpace} from './palacePlayerIntegrationTargets.js';
import {nativeExit} from './nativePlaceTools.js';
export function palacePlayerSourceSpaces(){
 const spaces=Object.assign({},...Object.values(PALACE_PLAYER_MODULES).map(d=>d.spaces)),keys=Object.keys(PALACE_PLAYER_DISTRICTS),routes=[];
 for(let i=0;i<keys.length-1;i++){const d=PALACE_PLAYER_DISTRICTS[keys[i]],to=PALACE_PLAYER_DISTRICTS[keys[i+1]],map=Object.keys(d.spaces).find(id=>id.endsWith('Court')),destination=Object.keys(to.spaces).find(id=>id.endsWith('Court'));
  const gate=nativeExit('palacePlayerIntegration-'+keys[i]+'-onward',63,40,destination,28,40,'right',{normalRequiresFact:d.trial.fact,palacePlayerScope:to.key});spaces[map]={...spaces[map],objects:[...spaces[map].objects,gate]};routes.push({from:map,...gate});}
 spaces.palaceAudienceCourt={...spaces.palaceAudienceCourt,objects:[...spaces.palaceAudienceCourt.objects,{...PALACE_SCHOLAR_ENTRY,palacePlayerScope:'palaceScholar'}]};
 for(const [map,s]of Object.entries(spaces))spaces[map]=palacePlayerAdaptSpace(s,palacePlayerModuleForMap(map).key);
 return {spaces,routes};
}
export function palacePlayerCompileCandidate(){const{spaces,routes}=palacePlayerSourceSpaces(),ids={},assets={},cast=[];
 for(const d of Object.values(PALACE_PLAYER_MODULES)){Object.assign(ids,palacePlayerAppend(ids,d.ids));Object.assign(assets,palacePlayerAppend(assets,{...d.assets,...d.wordAssets}));cast.push(...d.cast);}
 const built=buildOpeningPlacements({spaces,ids,assets,cast});
 for(const route of routes){const from=built.maps[route.from],to=built.maps[route.warp.to];if(openingBlocked(from,route.x-1,route.y)||openingBlocked(to,route.warp.x,route.warp.y)||to.people.some(p=>p.x===route.warp.x&&p.y===route.warp.y))throw Error('Unsafe proposed native route '+route.id);}
 return{built,routes,oldMaps:Object.keys(OPENING_PLACEMENTS.maps).length,oldCast:OPENING_PLACEMENTS.peopleRows.length,newMaps:Object.keys(ids).length,newCast:cast.length};
}
export function palacePlayerProjectMap(map,root,{demo=false}={}){const d=palacePlayerModuleForMap(map?.id);if(!d)return map;const s=d.validate(root.oasisJourney?.[d.key],{demo});if(d.key==='palaceScholar')return d.projectMap(map,{passed:demo?s.demoTrialPassed:Boolean(palaceScholarPassed(root)),collected:Boolean(s.pageReceipt)});const projected=d.projectMap(map,d.key==='palaceEnding'?s.work:s),space=palacePlayerAdaptSpace(d.projectSpace?.(map.id,s.work)||d.spaces[map.id],d.key),targets=new Map(space.objects.map(o=>[o.id,o]));return {...projected,interactions:projected.interactions.map(i=>{const t=targets.get(i.id);return t?.activity?{...i,activity:t.activity,palacePlayerScope:d.key,...(t.screenTarget?{screenTarget:t.screenTarget}:{})}:i;})};}
export function palacePlayerWarpAllowed(root,fromMap,interaction,{demo=false}={}){
 if(!interaction?.warp)return false;const target=palacePlayerModuleForMap(interaction.warp.to);
 if(target&&!palacePlayerPrerequisite(root,target.key,{demo}))return false;
 if(!demo&&interaction.normalRequiresFact&&root.opening?.facts?.[interaction.normalRequiresFact]!==true)return false;
 if(interaction.requiresIntegration&&!target)return false;return true;
}
export function palacePlayerDrawCarry(scene,sprite,root,{demo=false}={}){
 if(scene?.map?.id==='palaceEndingRoom')return palaceEndingDrawCarry(scene,sprite,root.oasisJourney?.palaceEnding,{demo});
 if(!sprite)return false;const d=palacePlayerModuleForMap(scene?.map?.id);if(d?.key!=='palaceAudience'||!scene.walker){sprite.setVisible(false);return false;}
 const leaf=d.validate(root.oasisJourney[d.key],{demo}),w=scene.walker,c=palaceAudiencePlayerCarry(leaf.work,w.position.dir);if(!c){sprite.setVisible(false);return false;}
 const display=w.display;if(!Number.isInteger(display?.frame)||display.frame<0||display.frame>3||!Number.isFinite(display.x)||!Number.isFinite(display.y)||!scene.textures?.exists('opening:'+c.carryAsset))throw Error('Actual native walker and exact portfolio required');
 sprite.setTexture('opening:'+c.carryAsset).setScale(1).setPosition(Math.round(display.x*16)+c.carryGrip.x,Math.round(display.y*16)-8-(display.lift||0)+c.carryGrip.y).setDepth(Math.round((display.y+1)*16)+(c.carryGrip.layer==='behind'?-1:1)).setVisible(true);return true;
}
export const PALACE_PLAYER_PRELOAD=Object.keys(Object.assign({},...Object.values(PALACE_PLAYER_MODULES).map(d=>({...d.assets,...d.wordAssets}))));
