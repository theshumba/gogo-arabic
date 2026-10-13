// Parent calls these candidates from its actual scene. No store/global/asset writes.
import {coastalBoatyardPlayerCarry} from './coastalBoatyardProjection.js';
import {validateCoastalBoatyardWork} from './coastalBoatyardWork.js';
import {COASTAL_BOATYARD_IDS} from './coastalBoatyardPlaces.js';
export function coastalBoatyardPlayerDraw(work,display){
 const carry=coastalBoatyardPlayerCarry(work,display?.dir);if(!carry)return null;
 if(!Number.isFinite(display?.x)||!Number.isFinite(display?.y)||!Number.isInteger(display.frame)||display.frame<0||display.frame>3)throw Error('Use the actual native walker display');
 const x=Math.round(display.x*16),y=Math.round(display.y*16)-8-(display.lift||0),depth=Math.round((display.y+1)*16);
 return {asset:carry.carryAsset,x:x+carry.carryGrip.x,y:y+carry.carryGrip.y,depth:depth+(carry.carryGrip.layer==='behind'?-1:1),scale:1,frame:display.frame,layer:carry.carryGrip.layer};
}
export function coastalBoatyardDrawCarry(scene,sprite,work){
 if(!sprite)return false;
 if(!COASTAL_BOATYARD_IDS[scene?.map?.id]||!scene.walker){sprite.setVisible(false);return false;}
 validateCoastalBoatyardWork(work);const d=coastalBoatyardPlayerDraw(work,{...scene.presentationDisplay(scene.walker.display),dir:scene.walker.position.dir});if(!d){sprite.setVisible(false);return false;}
 if(!scene.textures?.exists('opening:'+d.asset))throw Error('Register exact native world-held Boatyard texture before drawing');
 sprite.setTexture('opening:'+d.asset).setPosition(d.x,d.y).setScale(1).setDepth(d.depth).setVisible(true);return true;
}
export function coastalBoatyardLiveProjectionKey(work){const w=validateCoastalBoatyardWork(work);return JSON.stringify([w.version,w.variant,w.tasks,w.measured,w.revised,w.hullChecked,w.sailChecked,w.reported]);}
