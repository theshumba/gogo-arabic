import {worldStreamingContinuationPose} from './worldStreamingContinuationAppearance.js';
// Actual existing BattleSpriteManager API, using authored cardinal movement and stance frames only.
// Admission still requires an exact separately verified encounter-to-person binding. No mummy/warrior/name aliases.
export function worldStreamingContinuationEncounter(config,bindings,verify){
 if(typeof verify!=='function'||!verify(config,bindings)||bindings?.kind!=='human-language-practice'||bindings.player?.look!=='amal'||!Array.isArray(bindings.actors)||bindings.actors.length<1||bindings.actors.length>3||config.enemyParty?.length!==bindings.actors.length)throw Error('Exact compatible encounter cast/content evidence is missing');
 worldStreamingContinuationPose(bindings.player);
 for(let i=0;i<bindings.actors.length;i++){const actor=bindings.actors[i];if(actor.enemyId!==config.enemyParty[i]||!actor.sourceRef||actor.binding?.look==='amal')throw Error('Encounter actor identity is not supported');worldStreamingContinuationPose(actor.binding);}
 return bindings;
}
export function worldStreamingContinuationBattleAction(action){if(!['attack','defend','item','flee'].includes(action))throw Error('Unsupported encounter action');return action;}
export class WorldStreamingContinuationBattleSprites{
 constructor(scene,bindings,assertCurrent,onFailure){this.scene=scene;this.bindings=bindings;this.assertCurrent=assertCurrent;this.onFailure=onFailure;this.playerSprite=null;this.enemySprites=[];this.companionSprites=[];this.cancelCallbacks=new Set();this.animationKeys=[];this.disposed=false;}
 _spawn(binding,prefix,x,y,direction){
  const pose=worldStreamingContinuationPose(binding,direction),sprite=this.scene.add.sprite(x,y,pose.key,pose.frame).setScale(4).setDepth(10);
  for(const action of ['idle','attack','hurt','defend','victory','defeat']){
   const moving=action==='attack',frames=moving?Array.from({length:4},(_,i)=>worldStreamingContinuationPose(binding,direction,i)):[pose];
   const key=prefix+'-'+action;if(this.scene.anims.exists(key))throw Error('Encounter animation namespace is still owned');
   for(const f of frames){const frame=this.scene.textures.get(f.key)?.frames?.[String(f.frame)];if(frame?.cutWidth!==16||frame?.cutHeight!==24)throw Error('Native encounter frame is absent');}
   this.scene.anims.create({key,frames,frameRate:moving?8:4,repeat:action==='idle'||action==='victory'?-1:0});this.animationKeys.push(key);
  }
  sprite.play(prefix+'-idle');return sprite;
 }
 spawnPlayer(){const {width,height}=this.scene.cameras.main;this.playerSprite=this._spawn(this.bindings.player,'player',width*.75,height*.55,'left');}
 spawnEnemies(ids){const {width,height}=this.scene.cameras.main;ids.forEach((id,i)=>{const actor=this.bindings.actors[i];if(actor?.enemyId!==id)throw Error('Prepared encounter changed');const animPrefix='enemy-'+i,sprite=this._spawn(actor.binding,animPrefix,width*.25,height*.45+i*80,'right');this.enemySprites.push({sprite,enemyId:id,animPrefix,useKenmi:false});});}
 _play(sprite,key,idle,callback){
  this.assertCurrent();if(this.disposed||!sprite||!this.scene.anims.exists(key))throw Error('Encounter action is not prepared');
  let settled=false;const clean=()=>{clearTimeout(timer);sprite.off('animationcomplete',ended);this.cancelCallbacks.delete(cancel);};
  const cancel=()=>{if(settled)return;settled=true;clean();};
  const ended=animation=>{if(animation.key!==key||settled)return;settled=true;clean();try{this.assertCurrent();if(this.disposed||!sprite.scene)return;sprite.play(idle);callback?.();}catch(error){this.onFailure(error);}};
  const timer=setTimeout(()=>{cancel();this.onFailure(Error('Actual encounter animation never completed'));},5000);
  this.cancelCallbacks.add(cancel);sprite.on('animationcomplete',ended);sprite.play(key);
 }
 playPlayerAttack(cb){this._play(this.playerSprite,'player-attack','player-idle',cb);}
 playPlayerHurt(cb){this._play(this.playerSprite,'player-hurt','player-idle',cb);}
 playPlayerDefend(cb){this._play(this.playerSprite,'player-defend','player-idle',cb);}
 playPlayerCast(){throw Error('No compatible spell interpretation or cast pose is admitted');}
 playPlayerVictory(){this.assertCurrent();this.playerSprite.play('player-victory');}
 playPlayerDefeat(){this.assertCurrent();this.playerSprite.play('player-defeat');}
 playEnemyAttack(i,cb){const e=this.enemySprites[i];this._play(e?.sprite,e?.animPrefix+'-attack',e?.animPrefix+'-idle',cb);}
 playEnemyHurt(i,cb){const e=this.enemySprites[i];this._play(e?.sprite,e?.animPrefix+'-hurt',e?.animPrefix+'-idle',cb);}
 playEnemyDefeat(i,cb){const e=this.enemySprites[i];this._play(e?.sprite,e?.animPrefix+'-defeat',e?.animPrefix+'-idle',cb);}
 getEnemy(i){return this.enemySprites[i]?.sprite;}
 update(){}
 destroy(){this.disposed=true;for(const cancel of [...this.cancelCallbacks])cancel();this.playerSprite?.destroy();for(const e of this.enemySprites)e.sprite.destroy();for(const key of this.animationKeys)this.scene.anims.remove(key);this.enemySprites=[];this.playerSprite=null;}
}
