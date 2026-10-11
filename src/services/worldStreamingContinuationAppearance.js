import {NATIVE_PEOPLE_BASELINE_ROWS,nativePeopleAtlasFrame} from '../data/oasis/nativePeopleAtlas.js';
// Exact existing 16x24 cardinal rows. No legacy 128/256px crops or outfit-to-person aliases.
export function worldStreamingContinuationPose(binding,direction='down',walkFrame=0){
 if(binding?.key!=='opening:people'||binding.frameWidth!==16||binding.frameHeight!==24||binding.kind!=='native-cast'||!NATIVE_PEOPLE_BASELINE_ROWS.includes(binding.look))throw Error('Exact compatible native cast binding is required');
 const frame=nativePeopleAtlasFrame(NATIVE_PEOPLE_BASELINE_ROWS,{look:binding.look,direction,walkFrame});
 if(frame===null)throw Error('Unsupported cardinal pose');return {key:binding.key,frame};
}
export function worldStreamingContinuationReplaceAnimations(scene,actor,binding,prefix='body'){
 if(!/^(body|head|worldStreamingContinuation-body-[A-Za-z0-9]+)$/.test(prefix))throw Error('Unowned animation namespace');
 const names=[];for(const direction of ['down','left','right','up']){
  const frames=Array.from({length:4},(_,i)=>worldStreamingContinuationPose(binding,direction,i));
  for(const f of frames){const actual=scene.textures.get(f.key)?.frames?.[String(f.frame)];if(actual?.cutWidth!==16||actual?.cutHeight!==24)throw Error('Actual native pose frame is absent');}
  names.push({key:prefix+'-walk-'+direction,frames,frameRate:8,repeat:-1},{key:prefix+'-idle-'+direction,frames:[frames[0]],frameRate:1,repeat:0});
 }
 const prior=names.map(a=>scene.anims.get(a.key));
 // Foreign actor animations must not be removed. The caller owns this exact Player after old scene shutdown.
 for(const old of prior)if(old&&old.frames.some(f=>f.textureKey!==actor.bodyKey&&f.textureKey!==binding.key))throw Error('Foreign animation ownership conflict');
 const saved=prior.filter(Boolean).map(a=>a.toJSON()),old={key:actor.bodyKey,frame:actor.frame?.name,binding:actor.worldStreamingContinuationBinding,prefix:actor.worldStreamingContinuationAnimationPrefix,scaleX:actor.scaleX,scaleY:actor.scaleY};
 actor.anims.stop();
 try{
  for(const spec of names){scene.anims.remove(spec.key);if(!scene.anims.create(spec))throw Error('Native animation replacement failed');}
  actor.setTexture(binding.key,worldStreamingContinuationPose(binding,actor.lastDir||'down').frame);actor.bodyKey=binding.key;actor.worldStreamingContinuationBinding=binding;actor.worldStreamingContinuationAnimationPrefix=prefix;
  actor.setScale(4);actor.setSize(5,4);actor.setOffset(5.5,20);
  actor.anims.play(prefix+'-idle-'+(actor.lastDir||'down'));
 }catch(error){for(const spec of names)scene.anims.remove(spec.key);for(const spec of saved)scene.anims.create(spec);actor.bodyKey=old.key;actor.worldStreamingContinuationBinding=old.binding;actor.worldStreamingContinuationAnimationPrefix=old.prefix;actor.setTexture(old.key,old.frame);actor.setScale(old.scaleX,old.scaleY);throw error;}
 // Native cast includes its complete existing head. Destruction happens only after successful replacement.
 actor.headSprite?.destroy();actor.headSprite=null;
 return {nativePoseReady:true,grantsLearning:false};

}
export async function worldStreamingContinuationReprepare({prepare,actor,binding,context,canUse,commit}){
 const stamp=context(),prior=actor.worldStreamingContinuationBinding;
 if(!canUse(binding,stamp))throw Error('Appearance binding is not available');
 const receipt=await prepare(binding);
 if(context()!==stamp||!actor.scene||!canUse(binding,stamp))throw Error('Appearance changed before preparation');
 if(!receipt.loaderComplete||!receipt.keys.includes(binding.key))throw Error('Appearance media did not complete');
 worldStreamingContinuationReplaceAnimations(actor.scene,actor,binding,actor.worldStreamingContinuationAnimationPrefix||'body');
 try{commit(binding,receipt);}catch(error){if(prior)worldStreamingContinuationReplaceAnimations(actor.scene,actor,prior,actor.worldStreamingContinuationAnimationPrefix||'body');throw error;}
 return {appearanceReady:true,grantsLearning:false};
}
