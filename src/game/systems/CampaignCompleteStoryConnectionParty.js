import {STORY_CONNECTION_PLACEMENT as storyPlan} from '../../data/oasis/campaignCompleteStoryConnection.js';
import {storyConnectionCommand} from '../../services/campaignCompleteStoryConnectionRuntime.js';

import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {openingBlocked} from '../../data/opening/placements.js';
export class CampaignCompleteStoryConnectionParty{
 constructor(scene,state,dispatch,physical){this.scene=scene;this.state=state;this.dispatch=dispatch;this.physical=physical;this.walker=null;this.id=null;this.map=null;this.lastPlayer=null;this.goal=null;this.returnGoal=null;}
 targets(){const p=this.state().storyConnection?.partyPosition,w=this.walker;return p?[{id:'storyConnection-party',map:p.map,x:p.x,y:p.y},...(w?.motion?[{id:'storyConnection-party',map:p.map,...w.motion.to}]:[])]:[];}
 occupied(map,x,y){return this.targets().some(p=>p.map===map&&p.x===x&&p.y===y);}
 blocked(x,y){const map=this.scene.map,p=this.physical();return !map||openingBlocked(map,x,y,false)||map.people.some(a=>a.id!=='storyConnection-party'&&a.x===x&&a.y===y)||p?.player?.x===x&&p.player.y===y||p?.playerTarget?.x===x&&p.playerTarget.y===y||p?.entityTargets.some(a=>a.id!=='storyConnection-party'&&a.map===map.id&&a.x===x&&a.y===y);}
 attach(){const root=this.state(),id=root.storyConnection?.party.exploration,map=this.scene.map,w=this.scene.walker;if(!id||!map||!w){this.walker=null;return;}let p=root.storyConnection.partyPosition;
  if(!p||p.id!==id||p.map!==map.id){const candidates=[[w.position.x,w.position.y+1],[w.position.x-1,w.position.y],[w.position.x+1,w.position.y],[w.position.x,w.position.y-1]],slot=candidates.find(([x,y])=>!this.blocked(x,y));if(!slot)return;const [x,y]=slot;p={id,map:map.id,x,y,dir:w.position.dir};this.dispatch({type:'storyConnection/position',payload:{position:p,physical:this.physical()}});if(this.state().storyConnection.partyPosition?.map!==map.id)return;}
  if(this.id!==id||this.map!==map.id||!this.walker){this.id=id;this.map=map.id;this.walker=new NativeGridWalker(p,(x,y)=>this.blocked(x,y),position=>{const current=this.state().storyConnection?.partyPosition;if(current?.id===id&&current.map===map.id)this.dispatch({type:'storyConnection/position',payload:{position:{id,map:map.id,x:position.x,y:position.y,dir:position.dir},physical:this.physical()}});});this.lastPlayer={...w.position};this.goal=null;}
 }
 requestReturn(id){const home=storyPlan.characters[id]?.actor;if(id!==this.state().storyConnection?.party.exploration||home?.map!==this.scene.map?.id)return false;this.returnGoal={id,map:home.map,x:home.x,y:home.y};if(this.walker)this.walker.path=[];return true;}
 tick(delta){const root=this.state();if(root.time?.isPaused||this.scene.frozen||globalThis.document?.hidden)return;this.attach();const w=this.walker,p=this.scene.walker;if(!w||!p||this.id!==root.storyConnection?.party.exploration)return;const old=this.lastPlayer,current=p.position;
  if(!this.returnGoal&&old&&(old.x!==current.x||old.y!==current.y)){this.goal={x:old.x,y:old.y};this.lastPlayer={...current};}
  const goal=this.returnGoal||this.goal;
  if(!w.motion&&goal&&(this.returnGoal||Math.abs(w.position.x-current.x)+Math.abs(w.position.y-current.y)>1))w.walkTo(goal,this.scene.map.width,this.scene.map.height,(x,y)=>this.scene.map.interactions.some(i=>i.warp&&x>=i.bounds.x&&x<i.bounds.x+i.bounds.width&&y>=i.bounds.y&&y<i.bounds.y+i.bounds.height));
  w.tick(Number.isFinite(delta)?Math.max(0,Math.min(delta,50)):0);
  const home=this.returnGoal,settled=this.state().storyConnection?.partyPosition;if(home&&!w.motion&&!w.path.length&&settled?.id===home.id&&settled.map===home.map&&settled.x===home.x&&settled.y===home.y){const ok=this.dispatch(storyConnectionCommand({type:'party',id:home.id,slot:'exploration',active:false,returned:true,mode:this.state().storyConnection.mode,at:Date.now(),token:crypto.randomUUID()},this.physical(),{demo:this.state().storyConnection.mode==='demo'}));if(ok)this.returnGoal=null;}
 }
 draw(){const p=this.state().storyConnection?.partyPosition,w=this.walker;if(!p||p.map!==this.scene.map?.id)return;const art=this.scene.peopleArts?.get('storyConnection-party'),person=this.scene.map.people.find(a=>a.id==='storyConnection-party');if(!art||!person)return;const d=w?.display||p,dir=w?.position.dir||p.dir,row=Math.floor(person.frame/16),reduced=this.state().settings?.reducedMotion,frame=row*16+({down:0,left:4,right:8,up:12}[dir])+(reduced?0:d.frame||0);art.setFrame(frame).setPosition(Math.round(d.x*16),Math.round(d.y*16)-8-(d.lift||0)).setDepth(Math.round((d.y+1)*16));}
 suspend(){if(this.walker){this.walker.motion=null;this.walker.path=[];}this.goal=null;this.returnGoal=null;}
 destroy(){this.suspend();this.walker=null;this.id=null;this.map=null;}
}
