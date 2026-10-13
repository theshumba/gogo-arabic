import {validateCoastalDeliveriesWork} from './coastalDeliveriesWork.js';
import {coastalDeliveriesPlayerCarry} from './coastalDeliveriesProjection.js';
// Parent invokes only after Islets and Deliveries are genuinely registered.
import {coastalDeliveriesPlacementCandidate} from './coastalDeliveriesConnection.js';
import {coastalDeliveriesLiveProjectionKey} from './coastalDeliveriesProjection.js';
import {COASTAL_DELIVERIES_ART} from './coastalDeliveriesArt.js';
import {COASTAL_DELIVERIES_WORD_ART} from './coastalDeliveriesTeaching.js';
import {COASTAL_DELIVERIES_IDS} from './coastalDeliveriesPlaces.js';
export const COASTAL_DELIVERIES_PRELOAD_KEYS=[...Object.keys(COASTAL_DELIVERIES_ART),...Object.keys(COASTAL_DELIVERIES_WORD_ART),...Object.keys(COASTAL_DELIVERIES_IDS).map(id=>'ground-'+id)];
export function coastalDeliveriesSceneProjection(work,compile,base,textures){for(const id of COASTAL_DELIVERIES_PRELOAD_KEYS)if(!textures?.exists?.(id))throw Error('Preload the exact original Deliveries texture '+id);return {key:coastalDeliveriesLiveProjectionKey(work),placements:coastalDeliveriesPlacementCandidate(compile,base,work),held:coastalDeliveriesPlayerCarry(work)};}
export function coastalDeliveriesPlayerDraw(work,display){
 const carry=coastalDeliveriesPlayerCarry(work,display?.dir);if(!carry)return null;
 if(!Number.isFinite(display?.x)||!Number.isFinite(display?.y)||!Number.isInteger(display.frame)||display.frame<0||display.frame>3)throw Error('Use the actual native walker display');
 const x=Math.round(display.x*16),y=Math.round(display.y*16)-8-(display.lift||0),depth=Math.round((display.y+1)*16);
 return {asset:carry.carryAsset,x:x+carry.carryGrip.x,y:y+carry.carryGrip.y,depth:depth+(carry.carryGrip.layer==='behind'?-1:1),scale:1,frame:display.frame,layer:carry.carryGrip.layer};
}
export function coastalDeliveriesDrawCarry(scene,sprite,work){
 if(!sprite)return false;
 if(!COASTAL_DELIVERIES_IDS[scene?.map?.id]||!scene.walker){sprite.setVisible(false);return false;}
 validateCoastalDeliveriesWork(work);const d=coastalDeliveriesPlayerDraw(work,{...scene.presentationDisplay(scene.walker.display),dir:scene.walker.position.dir});if(!d){sprite.setVisible(false);return false;}
 if(!scene.textures?.exists('opening:'+d.asset))throw Error('Register exact native world-held Deliveries texture before drawing');
 sprite.setTexture('opening:'+d.asset).setPosition(d.x,d.y).setScale(1).setDepth(d.depth).setVisible(true);return true;
}
