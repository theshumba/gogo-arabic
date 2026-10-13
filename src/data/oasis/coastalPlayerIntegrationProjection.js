import{palaceEndingRegistrationProjectMap}from'./PalaceEndingRegistrationBridge.js';
import{projectPalaceScholarMap}from'./palaceScholarProjection.js';
import {coastalPlayerIntegrationSpaces} from './coastalPlayerIntegrationSpaces.js';
import {COASTAL_PLAYER_INTEGRATION_IDS,COASTAL_PLAYER_INTEGRATION_ART} from './coastalPlayerIntegrationRegistry.js';
import {projectCoastalBoatyardMap} from './coastalBoatyardRegisteredProjection.js';
// Finite work changes asset/status fields, never supports, collision bounds or door geometry.
// Fresh full compiler comparisons in the private proof enforce this contract for every chapter.
export function coastalPlayerIntegrationProjectMap(source,journey,_compile,{demo=false,registered=null}={}){
 if(!source)return null;if(source.id==="palaceEndingRoom")return palaceEndingRegistrationProjectMap(source,journey,{demo});if(source.id==="palaceScholarRoom")return projectPalaceScholarMap(source,{collected:Boolean(journey.palaceScholar?.pageReceipt)});
 if(source.id==='coastalBoatyardLaunch')return projectCoastalBoatyardMap(source,journey.coastalBoatyard);
 if(!COASTAL_PLAYER_INTEGRATION_IDS[source.id])return null;
 const space=coastalPlayerIntegrationSpaces(journey,{demo,registered})[source.id],objects=new Map(space.objects.map(o=>[o.id,o]));
 const sprites=source.sprites.map(sprite=>{const o=objects.get(sprite.objectId);if(!o?.asset||o.asset===sprite.asset)return sprite;const art=COASTAL_PLAYER_INTEGRATION_ART[o.asset];if(!art||art.w!==sprite.width||art.h!==sprite.height)throw Error('Coastal work must retain its original supported native drawing bounds.');return {...sprite,asset:o.asset};});
 const interactions=source.interactions.map(old=>{const o=objects.get(old.id);if(!o)return old;for(const key of ['kind','x','y','w','h','on'])if(old[key]!==o[key])throw Error('Coastal work must retain its original native supports and proximity geometry.');return {...o,bounds:old.bounds};});
 return {...source,sprites,interactions};
}
