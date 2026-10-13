import {validateCoastalVoyageWork} from './coastalVoyageWork.js';
import {coastalVoyagePlayerCarry} from './coastalVoyageProjection.js';
// Parent invokes only after Deliveries and Voyage are genuinely registered.
import {coastalVoyagePlacementCandidate} from './coastalVoyageConnection.js';
import {coastalVoyageLiveProjectionKey} from './coastalVoyageProjection.js';
import {COASTAL_VOYAGE_ART} from './coastalVoyageArt.js';
import {COASTAL_VOYAGE_WORD_ART} from './coastalVoyageTeaching.js';
import {COASTAL_VOYAGE_IDS} from './coastalVoyagePlaces.js';
export const COASTAL_VOYAGE_PRELOAD_KEYS=[...Object.keys(COASTAL_VOYAGE_ART),...Object.keys(COASTAL_VOYAGE_WORD_ART),...Object.keys(COASTAL_VOYAGE_IDS).map(id=>'ground-'+id)];
export function coastalVoyageSceneProjection(work,compile,base,textures){for(const id of COASTAL_VOYAGE_PRELOAD_KEYS)if(!textures?.exists?.(id))throw Error('Preload the exact original Voyage texture '+id);return {key:coastalVoyageLiveProjectionKey(work),placements:coastalVoyagePlacementCandidate(compile,base,work),held:coastalVoyagePlayerCarry(work)};}
export function coastalVoyagePlayerDraw(work,display){
 const carry=coastalVoyagePlayerCarry(work,display?.dir);if(!carry)return null;
 if(!Number.isFinite(display?.x)||!Number.isFinite(display?.y)||!Number.isInteger(display.frame)||display.frame<0||display.frame>3)throw Error('Use the actual native walker display');
 const x=Math.round(display.x*16),y=Math.round(display.y*16)-8-(display.lift||0),depth=Math.round((display.y+1)*16);
 return {asset:carry.carryAsset,x:x+carry.carryGrip.x,y:y+carry.carryGrip.y,depth:depth+(carry.carryGrip.layer==='behind'?-1:1),scale:1,frame:display.frame,layer:carry.carryGrip.layer};
}
export function coastalVoyageDrawCarry(scene,sprite,work){
 if(!sprite)return false;
 if(!COASTAL_VOYAGE_IDS[scene?.map?.id]||!scene.walker){sprite.setVisible(false);return false;}
 validateCoastalVoyageWork(work);const d=coastalVoyagePlayerDraw(work,{...scene.presentationDisplay(scene.walker.display),dir:scene.walker.position.dir});if(!d){sprite.setVisible(false);return false;}
 if(!scene.textures?.exists('opening:'+d.asset))throw Error('Register exact native world-held Voyage texture before drawing');
 sprite.setTexture('opening:'+d.asset).setPosition(d.x,d.y).setScale(1).setDepth(d.depth).setVisible(true);return true;
}
