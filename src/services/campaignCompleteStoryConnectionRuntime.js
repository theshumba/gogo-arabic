
import {STORY_CONNECTION as catalog,STORY_CONNECTION_PLACEMENT as placement,freshStoryConnection,validateStoryConnection,storyConnectionGate,storyConnectionTarget,storyConnectionOpening,storyConnectionRecruitReady} from '../data/oasis/campaignCompleteStoryConnection.js';
import {openingBlocked} from '../data/opening/placements.js';
import {LOAD_SAVE} from '../store/loadSave.js';
const freshEpisode=()=>({receipts:[],choice:null,style:null,claimed:false}), completed=(leaf,id)=>leaf.episodes[id]?.receipts.length===catalog.episodes[id]?.steps.length;
const same=(a,b)=>Boolean(a&&b&&a.map===b.map&&a.x===b.x&&a.y===b.y);
export function storyConnectionPhysical(scene,root,{demo=false}={}){
 const o=storyConnectionOpening(root,demo),w=scene?.walker;if(!w||!scene.map||!o)return null;
 const names=['workers','animalWorkers','workshopWorkers','harvestWorkers','campWorkers','herdsWorkers','weaversWorkers','storiesWorkers','starsGuide','departureCompanion','passGuide','shelterWorkers','weatherWorkers','hearthWorkers','healerWorkers','arrivalTraveller'];
 const entityTargets=names.flatMap(name=>{const p=scene[name],targets=p?.physical?.()?.entityTargets||p?.targets?.()||[];return Array.isArray(targets)?targets:[];});
 if(scene.workers?.walkers)for(const[id,x]of scene.workers.walkers)entityTargets.push({id,map:scene.map.id,...x.position},...(x.motion?[{id,map:scene.map.id,...x.motion.to}]:[]));
 entityTargets.push(...(scene.storyConnectionParty?.targets()||[]));
 return{map:scene.map,player:{map:scene.map.id,...w.position},playerTarget:w.motion?{map:scene.map.id,...w.motion.to}:null,entityTargets,halted:Boolean(globalThis.document?.hidden||root.time?.isPaused||scene.map.id!==o.map),transition:scene.storyConnectionTransition||null};
}
export function storyConnectionNear(root,target,physical,{demo=false}={}){
 const o=storyConnectionOpening(root,demo),p=o&&{map:o.map,...o.position},ahead={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[p?.dir];
 if(!p||!physical||physical.halted!==false||physical.playerTarget||!same(physical.player,p)||physical.map?.id!==p.map||target?.map!==p.map||!ahead||openingBlocked(physical.map,p.x,p.y)||physical.map.people.some(x=>x.x===p.x&&x.y===p.y))return false;
 const x=p.x+ahead[0],y=p.y+ahead[1];return x>=target.x&&x<target.x+target.w&&y>=target.y&&y<target.y+target.h&&!physical.entityTargets.some(q=>q.id!==target.id&&(same(q,p)||q.map===p.map&&q.x>=target.x&&q.x<target.x+target.w&&q.y>=target.y&&q.y<target.y+target.h));
}
export function canonicalStoryConnection(root,event,physical,{demo=false}={}){
 if(!event||event.mode!==(demo?'demo':'normal')||typeof event.token!=='string'||!event.token||event.token.length>120||!Number.isSafeInteger(event.at)||event.at<=0)return null;
 const leaf=validateStoryConnection(root.storyConnection,{mode:event.mode}),d=catalog.episodes[event.episode],q=d&&(leaf.episodes[d.id]||freshEpisode()),step=d?.steps[q?.receipts.length];
 if(event.type==='step'){
  const target=storyConnectionTarget(d?.id,q?.receipts.length);if(!step||!storyConnectionGate(root,d,{demo})||event.revision!==q.receipts.length||event.target!==target.id||!storyConnectionNear(root,target,physical,{demo})||!step.options.some(o=>o.id===event.selected)||step.answer&&step.answer!==event.selected)return null;
  if(step.id==='choice'&&!catalog.factions.includes(d.faction||event.style)||Object.values(leaf.episodes).some(q=>q.receipts.some(r=>r.token===event.token)))return null;
  return{...event,map:target.map};
 }
 if(event.type==='invite'){
  const target=placement.characters[event.id]?.actor;if(!target||leaf.invited.includes(event.id)||!storyConnectionRecruitReady(root,event.id,{demo})||!storyConnectionNear(root,target,physical,{demo}))return null;return{...event,map:target.map};
 }
 if(event.type==='party'){
  const p=leaf.partyPosition,target=p?.id===event.id?{...p,id:'storyConnection-party',w:1,h:1}:placement.characters[event.id]?.actor,home=placement.characters[event.id]?.actor,atHome=p?.id===event.id&&p.map===home?.map&&p.x===home.x&&p.y===home.y,returned=event.returned===true&&event.slot==='exploration'&&event.active===false&&atHome&&physical?.halted===false&&!physical.entityTargets.some(q=>q.id==='storyConnection-party'&&!same(q,p));if(!target||!leaf.invited.includes(event.id)||!['exploration','battle'].includes(event.slot)||typeof event.active!=='boolean'||event.slot==='exploration'&&event.active===false&&!atHome||!returned&&!storyConnectionNear(root,target,physical,{demo})||leaf.partyHistory.length>=48)return null;return{...event,map:target.map};
 }
 if(event.type==='claim')return !demo&&d?.reward&&completed(leaf,d.id)&&!q.claimed?event:null;
 return null;
}
const reduceNative=(native,root,type,payload)=>native(root,{type,payload});
function legacyComplete(native,root,id){let next=reduceNative(native,root,'quests/initializeQuests',[{id,autoStart:false}]);next=reduceNative(native,next,'quests/checkPrerequisites',[{id,prerequisites:[]}]);if(next.quests?.quests?.[id]?.status==='active'){next=reduceNative(native,next,'quests/updateQuestProgress',{questId:id,amount:1});next=reduceNative(native,next,'quests/completeQuest',id);}return next;}
export function storyConnectionRootReducer(native,{demo=false}={}){
 const mode=demo?'demo':'normal';return(state,action)=>{
  if(action.type===LOAD_SAVE){try{validateStoryConnection(action.payload?.storyConnection,{mode,root:action.payload});}catch{return state;}}
  const old=state?.storyConnection||freshStoryConnection(mode),{storyConnection,...older}=state||{},base=native(state?older:undefined,action);let leaf=old,next=base;
  if(action.type==='storyConnection/apply'){
   const e=action.payload;if(e?.mode!==mode)return state||{...base,storyConnection:old};leaf=validateStoryConnection(old,{mode});
   if(e.type==='step'){
    const d=catalog.episodes[e.episode],q=leaf.episodes[e.episode]||freshEpisode(),step=d?.steps[q.receipts.length],target=storyConnectionTarget(d?.id,q.receipts.length);
    if(!step||e.revision!==q.receipts.length||!storyConnectionGate({...base,storyConnection:leaf},d,{demo})||!step.options.some(o=>o.id===e.selected)||step.answer&&e.selected!==step.answer)return state;
    q.receipts.push({step:step.id,selected:e.selected,style:step.id==='choice'?(d.faction||e.style):null,map:target.map,target:target.id,token:e.token,at:e.at,demo});if(step.id==='choice'){q.choice=e.selected;q.style=d.faction||e.style;}leaf.episodes[d.id]=q;
    if(q.receipts.length===d.steps.length&&!demo){
     next=legacyComplete(native,next,d.id);
     if(d.legacyProduce?.type==='quest')next=legacyComplete(native,next,d.legacyProduce.id);
     if(d.legacyProduce?.type==='storyFlag')next=reduceNative(native,next,'narrative/setStoryFlag',{flag:d.legacyProduce.id,value:true});
     const faction=d.faction||q.style;if(catalog.factions.includes(faction)&&d.alignment)next=reduceNative(native,next,'faction/adjustAlignment',{factionId:faction,amount:d.alignment});
     if(d.relationship)next=reduceNative(native,next,'companions/updateRelationship',{companionId:d.companion,amount:d.relationship});
     if(d.npcRelationship)next=reduceNative(native,next,'narrative/incrementNpcRelationship',{npcId:d.actor,amount:d.npcRelationship});
     next=reduceNative(native,next,'narrative/setWorldObjectState',{objectId:target.id,objectState:d.id+':'+q.choice});
    }
   }else if(e.type==='invite'){
    if(leaf.invited.includes(e.id)||!storyConnectionRecruitReady({...base,storyConnection:leaf},e.id,{demo}))return state;leaf.invited.push(e.id);if(!demo)next=reduceNative(native,next,'companions/recruitCompanion',e.id);
   }else if(e.type==='party'){
    if(!leaf.invited.includes(e.id)||!['exploration','battle'].includes(e.slot)||typeof e.active!=='boolean'||leaf.partyHistory.length>=48)return state;
    const other=e.slot==='exploration'?'battle':'exploration';if(e.active&&leaf.party[other]===e.id)leaf.party[other]=null;leaf.party[e.slot]=e.active?e.id:null;if(e.slot==='exploration'||leaf.party.exploration!==leaf.partyPosition?.id)leaf.partyPosition=null;
    leaf.partyHistory.push({id:e.id,slot:e.slot,active:e.active,at:e.at,token:e.token,demo});if(!demo)next=reduceNative(native,next,e.active?'companions/setActiveCompanion':'companions/removeActiveCompanion',e.active?{slot:e.slot,companionId:e.id}:e.slot);
   }else if(e.type==='claim'){
    const d=catalog.episodes[e.episode],q=leaf.episodes[e.episode];if(demo||!d?.reward||!completed(leaf,d.id)||q.claimed)return state;
    if(!next.quests?.quests?.[d.id]?.rewardClaimed){next=reduceNative(native,next,'quests/claimReward',d.id);if(!next.quests?.quests?.[d.id]?.rewardClaimed)return state;next=reduceNative(native,next,'player/addXP',d.reward.xp||0);next=reduceNative(native,next,'player/addDirhams',d.reward.dirhams||0);}q.claimed=true;
   }else return state;
   try{leaf=validateStoryConnection(leaf,{mode,root:next});}catch{return state;}
  }
  if(action.type==='storyConnection/position'){
   const p=action.payload?.position,proof=action.payload?.physical,previous=old.partyPosition,o=storyConnectionOpening(base,demo);if(p?.id!==old.party.exploration||!old.invited.includes(p?.id)||proof?.halted!==false||proof.map?.id!==p.map||o?.map!==p.map||!same(proof.player,{map:o.map,...o.position})||openingBlocked(proof.map,p.x,p.y,false)||proof.map.people.some(a=>a.id!=='storyConnection-party'&&a.x===p.x&&a.y===p.y)||same(proof.player,p)||same(proof.playerTarget,p)||proof.entityTargets.some(a=>a.id!=='storyConnection-party'&&same(a,p)))return state;
   if(previous&&previous.map===p.map&&Math.abs(p.x-previous.x)+Math.abs(p.y-previous.y)>1)return state;
   leaf={...old,partyPosition:p};try{leaf=validateStoryConnection(leaf,{mode});}catch{return state;}
  }
  if(action.type==='campaignCompletePocket/commit'&&base.storyConnection)leaf=validateStoryConnection(base.storyConnection,{mode,root:base});
  if(action.type===LOAD_SAVE)leaf=validateStoryConnection(action.payload.storyConnection,{mode,root:action.payload});
  if(action.type==='persist/REHYDRATE'&&action.payload?.storyConnection){try{leaf=validateStoryConnection(action.payload.storyConnection,{mode,root:{...base,...action.payload}});}catch{return state;}}
  if(action.type==='storyConnection/demo-reset'&&demo)leaf=freshStoryConnection('demo');
  return{...next,storyConnection:leaf};
 };
}
export const storyConnectionCommand=(event,physical,{demo=false}={})=>(dispatch,getState)=>{const root=getState(),canonical=canonicalStoryConnection(root,event,physical,{demo});if(!canonical)return false;const before=root.storyConnection;dispatch({type:'storyConnection/apply',payload:canonical});return getState().storyConnection!==before;};

export function storyConnectionReserveWorkers(scene){
 const generic=scene.workers;if(generic&&!generic.storyConnectionReservationWrapped){const blocked=generic.blocked.bind(generic);generic.blocked=(id,x,y)=>blocked(id,x,y)||Boolean(scene.storyConnectionParty?.occupied(scene.map?.id,x,y));generic.storyConnectionReservationWrapped=true;}
 for(const name of ['animalWorkers','workshopWorkers','harvestWorkers','campWorkers','herdsWorkers','weaversWorkers','storiesWorkers','starsGuide','departureCompanion','passGuide','shelterWorkers','weatherWorkers','hearthWorkers','healerWorkers','arrivalTraveller']){const provider=scene[name];if(provider?.physical&&!provider.storyConnectionReservationWrapped){const physical=provider.physical.bind(provider);provider.physical=(...args)=>{const value=physical(...args);return value?{...value,entityTargets:[...(value.entityTargets||[]),...(scene.storyConnectionParty?.targets()||[])]}:value;};provider.storyConnectionReservationWrapped=true;}}
}
