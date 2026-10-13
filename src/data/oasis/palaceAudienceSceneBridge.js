// Parent calls these candidates from its actual scene. No store/global/asset writes.
import {palaceAudiencePlayerCarry} from './palaceAudienceProjection.js';
import {validatePalaceAudienceWork} from './palaceAudienceWork.js';
import {PALACE_AUDIENCE_IDS} from './palaceAudiencePlaces.js';
export function palaceAudiencePlayerDraw(work,display){
 const carry=palaceAudiencePlayerCarry(work,display?.dir);if(!carry)return null;
 if(!Number.isFinite(display?.x)||!Number.isFinite(display?.y)||!Number.isInteger(display.frame)||display.frame<0||display.frame>3)throw Error('Use the actual native walker display');
 const x=Math.round(display.x*16),y=Math.round(display.y*16)-8-(display.lift||0),depth=Math.round((display.y+1)*16);
 return {asset:carry.carryAsset,x:x+carry.carryGrip.x,y:y+carry.carryGrip.y,depth:depth+(carry.carryGrip.layer==='behind'?-1:1),scale:1,frame:display.frame,layer:carry.carryGrip.layer};
}
export function palaceAudienceDrawCarry(scene,sprite,work){
 if(!sprite)return false;
 if(!PALACE_AUDIENCE_IDS[scene?.map?.id]||!scene.walker){sprite.setVisible(false);return false;}
 validatePalaceAudienceWork(work);const d=palaceAudiencePlayerDraw(work,{...scene.presentationDisplay(scene.walker.display),dir:scene.walker.position.dir});if(!d){sprite.setVisible(false);return false;}
 if(!scene.textures?.exists('opening:'+d.asset))throw Error('Register exact native world-held Audience texture before drawing');
 sprite.setTexture('opening:'+d.asset).setPosition(d.x,d.y).setScale(1).setDepth(d.depth).setVisible(true);return true;
}
export function palaceAudienceLiveProjectionKey(work){const w=validatePalaceAudienceWork(work);return JSON.stringify([w.version,w.variant,w.inspections,w.correction,w.assembledPages,w.held,w.placed,w.acknowledged,w.reviewed,w.reported]);}
