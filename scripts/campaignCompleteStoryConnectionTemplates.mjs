export function campaignCompleteStoryConnectionTemplates(){return {
'src/data/oasis/campaignCompleteStoryConnection.js':String.raw`
import catalog from './campaignCompleteStoryConnectionCatalog.json' with {type:'json'};
import placement from './campaignCompleteStoryConnectionPlacement.json' with {type:'json'};
import {palaceEndingPrerequisites} from './palaceEndingCommands.js';
import {palaceEndingContract} from './palaceEnding.js';
import {OPENING_PLACEMENTS,openingBlocked} from '../opening/placements.js';
export const STORY_CONNECTION=catalog, STORY_CONNECTION_PLACEMENT=placement;
export const STORY_CONNECTION_ACTIVITY='complete-story-connection';
export const storyConnectionOpening=(root,demo=false)=>demo?root.demo?.opening:root.opening;
export const freshStoryConnection=(mode='normal')=>({version:1,mode,catalog:placement.catalogSHA256,episodes:{},invited:[],party:{exploration:null,battle:null},partyPosition:null,partyHistory:[]});
const shape=(v,keys)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===keys.slice().sort().join('|'));
const position=p=>shape(p,['id','map','x','y','dir'])&&catalog.characters[p.id]?.kind==='companion'&&OPENING_PLACEMENTS.maps[p.map]&&!openingBlocked(OPENING_PLACEMENTS.maps[p.map],p.x,p.y,false)&&['up','down','left','right'].includes(p.dir);
export function storyConnectionEnding(root){try{const expected=palaceEndingContract(root.oasisJourney?.palaceEnding),actual=root.oasisJourney?.campaign?.ending;return Boolean(palaceEndingPrerequisites(root)&&expected&&actual&&shape(actual,['completed','id','pagesObserved','version'])&&actual.completed===true&&actual.version===1&&actual.id===expected.id&&actual.pagesObserved.length===8&&actual.pagesObserved.every((p,i)=>p===expected.pagesObserved[i]));}catch{return false;}}
export function storyConnectionGate(root,d,{demo=false}={}){
 if(demo)return true;const pages=root.oasisJourney?.campaign?.pages,rank=catalog.worlds.indexOf(d.world);
 if(rank<0||!Array.isArray(pages)||new Set(pages).size!==pages.length||pages.some(w=>!catalog.worlds.includes(w))||catalog.worlds.slice(0,rank).some(w=>!pages.includes(w)))return false;
 if(['companion','backstory','recruitment'].includes(d.kind)&&(!pages.includes(d.world)||d.world==='royal_palace'&&!storyConnectionEnding(root)))return false;
 if(d.kind==='main'&&Number(d.id.slice(5))>=17&&!storyConnectionEnding(root))return false;
 if(d.kind==='character'&&d.world==='royal_palace'&&!pages.includes(d.world))return false;
 const gate=d.sourceFactionRequired;if(gate){const f=gate.factionId||gate.faction||d.faction,n=gate.minScore??({Friendly:25,Trusted:50,Allied:75}[gate.minTier]);if(!Number.isFinite(n)||(root.faction?.alignment?.[f]||0)<n)return false;}
 const leaf=root.storyConnection||freshStoryConnection();
 if((d.prerequisites||[]).some(id=>leaf.episodes[id]?.receipts.length!==catalog.episodes[id]?.steps.length))return false;
 return !d.requiresRecruited||root.companions?.companions?.[d.companion]?.recruited===true;
}
export function storyConnectionTarget(id,index){const d=catalog.episodes[id],step=d?.steps[index],p=placement.episodes[id];return d&&step&&p?p[step.role]:null;}
export function validateStoryConnection(v,{mode='normal',root=null}={}){
 if(v===undefined)return freshStoryConnection(mode);const fail=()=>{throw Error('The saved story and party record is invalid. Your current game has not changed.');};if(new TextEncoder().encode(JSON.stringify(v)).length>1048576)fail();
 if(!shape(v,Object.keys(freshStoryConnection(mode)))||v.version!==1||v.mode!==mode||v.catalog!==placement.catalogSHA256||!shape(v.episodes,Object.keys(v.episodes))||Object.keys(v.episodes).length>Object.keys(catalog.episodes).length||!Array.isArray(v.invited)||new Set(v.invited).size!==v.invited.length||v.invited.length>12||v.invited.some(id=>catalog.characters[id]?.kind!=='companion')||!shape(v.party,['exploration','battle'])||Object.values(v.party).some(id=>id!==null&&!v.invited.includes(id))||v.party.exploration&&v.party.exploration===v.party.battle||v.partyPosition!==null&&(!position(v.partyPosition)||v.partyPosition.id!==v.party.exploration)||!Array.isArray(v.partyHistory)||v.partyHistory.length>48)fail();
 const tokens=new Set(),episodes={};for(const [id,q]of Object.entries(v.episodes)){
  const d=catalog.episodes[id];if(!d||!shape(q,['receipts','choice','style','claimed'])||!Array.isArray(q.receipts)||q.receipts.length>d.steps.length||typeof q.claimed!=='boolean'||q.claimed&&(mode==='demo'||q.receipts.length!==d.steps.length)||q.choice!==null&&!d.steps.find(s=>s.id==='choice').options.some(o=>o.id===q.choice)||q.style!==null&&!catalog.factions.includes(q.style))fail();
  let last=0,choice=null,style=null;for(const [i,r]of q.receipts.entries()){
   const step=d.steps[i],target=storyConnectionTarget(id,i);if(!shape(r,['step','selected','style','map','target','token','at','demo'])||r.step!==step.id||!step.options.some(o=>o.id===r.selected)||step.answer&&r.selected!==step.answer||r.style!==null&&!catalog.factions.includes(r.style)||step.id!=='choice'&&r.style!==null||r.map!==target.map||r.target!==target.id||r.demo!==(mode==='demo')||!Number.isSafeInteger(r.at)||r.at<last||r.at<=0||typeof r.token!=='string'||!r.token||r.token.length>120||tokens.has(r.token))fail();tokens.add(r.token);last=r.at;if(step.id==='choice'){choice=r.selected;style=r.style;}
  }
  if(choice!==q.choice||style!==q.style||Boolean(choice)!==Boolean(q.style))fail();if(mode==='normal'&&q.receipts.length&&(d.prerequisites||[]).some(pre=>v.episodes[pre]?.receipts.length!==catalog.episodes[pre]?.steps.length))fail();
  if(root&&mode==='normal'&&q.receipts.length&&!storyConnectionGate({...root,storyConnection:v},d))fail();episodes[id]={receipts:q.receipts.map(r=>({...r})),choice:q.choice,style:q.style,claimed:q.claimed};
 }
 let prior=null;for(const e of v.partyHistory){if(!shape(e,['id','slot','active','at','token','demo'])||!v.invited.includes(e.id)||!['exploration','battle'].includes(e.slot)||typeof e.active!=='boolean'||e.demo!==(mode==='demo')||!Number.isSafeInteger(e.at)||e.at<=0||prior&&e.at<prior||typeof e.token!=='string'||!e.token||e.token.length>120||tokens.has(e.token))fail();tokens.add(e.token);prior=e.at;}
 if(root&&mode==='normal'){for(const id of v.invited)if(!root.companions?.companions?.[id]?.recruited||!storyConnectionRecruitReady(root,id,{demo:false}))fail();if(v.partyHistory.length&&['battle','exploration'].some(slot=>v.party[slot]!==null&&root.companions?.activeParty?.[slot]!==v.party[slot]))fail();}
 return{...v,episodes,invited:[...v.invited],party:{...v.party},partyPosition:v.partyPosition&&{...v.partyPosition},partyHistory:v.partyHistory.map(e=>({...e}))};
}
export function storyConnectionRecruitReady(root,id,{demo=false}={}){
 const c=catalog.characters[id];if(c?.kind!=='companion')return false;if(demo)return true;
 const q=Object.values(catalog.episodes).find(d=>d.companion===id&&d.kind==='backstory');if(!q||!storyConnectionGate(root,q,{demo:false}))return false;
 const gate=c.recruitCondition;if(gate.type==='quest')return root.quests?.quests?.[gate.value]?.status==='completed';if(gate.type==='storyFlag')return root.narrative?.storyFlags?.[gate.value]===true;if(gate.type==='relationship')return (root.companions?.companions?.[id]?.relationship||0)>=gate.value;if(gate.type==='level')return (root.player?.level||0)>=gate.value;return false;
}
export function storyConnectionNext(root,{demo=false,world=null,actor=null}={}){return Object.values(catalog.episodes).filter(d=>(!world||world===d.world)&&(!actor||actor===d.actor)&&storyConnectionGate(root,d,{demo})&&root.storyConnection?.episodes[d.id]?.receipts.length!==d.steps.length);}
`,
'src/services/campaignCompleteStoryConnectionCodec.js':String.raw`
import {validateStoryConnection} from '../data/oasis/campaignCompleteStoryConnection.js';
const own=(v,k)=>Object.prototype.hasOwnProperty.call(v,k);
// The previous strict codec receives every older field. Only this registered leaf is extracted.
export function storyConnectionCodecSuccessor(previous,{mode='normal'}={}){
 if(typeof previous!=='function')throw Error('The exact predecessor public codec is required.');
 return root=>{if(!root||typeof root!=='object'||Array.isArray(root))throw Error('A complete save root is required.');const present=own(root,'storyConnection'),{storyConnection,...older}=root;const decoded=previous(older);if(!decoded||typeof decoded!=='object'||Array.isArray(decoded))throw Error('The predecessor save codec did not return its complete root.');const leaf=validateStoryConnection(present?storyConnection:undefined,{mode,root:decoded});return{...decoded,storyConnection:leaf};};
}
export function storyConnectionPublicCodec(previous,root,{mode='normal'}={}){return storyConnectionCodecSuccessor(previous,{mode})(root);}
export function storyConnectionPublicEncode(previous,root,{mode='normal'}={}){const leaf=validateStoryConnection(root.storyConnection,{mode,root}),{storyConnection,...older}=root;return{...previous(older),storyConnection:leaf};}
export const STORY_CONNECTION_CODEC_ABI={version:1,leaf:'storyConnection',unknownOlderFields:'delegate unchanged to exact predecessor, reject there',demoCloud:false,olderReceipts:'preserved by predecessor',generatedRoot:true};
`,
'src/services/campaignCompleteStoryConnectionRuntime.js':String.raw`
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
  const p=leaf.partyPosition,target=p?.id===event.id?{...p,id:'storyConnection-party',w:1,h:1}:placement.characters[event.id]?.actor;if(!target||!leaf.invited.includes(event.id)||!['exploration','battle'].includes(event.slot)||typeof event.active!=='boolean'||!storyConnectionNear(root,target,physical,{demo})||leaf.partyHistory.length>=48)return null;return{...event,map:target.map};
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
`,
'src/data/oasis/campaignCompleteStoryConnectionPlaces.js':String.raw`
import plan from './campaignCompleteStoryConnectionPlacement.json' with {type:'json'};
export const STORY_CONNECTION_ROWS=Object.freeze(plan.rows);
export function storyConnectionRows(older){if(older.length!==plan.parentRows.length||older.some((id,i)=>id!==plan.parentRows[i]))throw Error('Every earlier native role must remain in its exact row.');return[...older,...plan.rows];}
export function storyConnectionPlacements(base){
 if(base.peopleRows.length!==plan.parentRows.length+plan.rows.length||plan.parentRows.some((id,i)=>base.peopleRows[i]!==id)||plan.rows.some((id,i)=>base.peopleRows[plan.parentRows.length+i]!==id))throw Error('The story cast requires the pinned appended native rows.');
 const maps={...base.maps};for(const [id,add]of Object.entries(plan.maps)){const old=maps[id];if(!old)throw Error('The genuine native story place is missing: '+id);maps[id]={...old,people:[...old.people,...add.people],sprites:[...old.sprites,...add.sprites],supports:[...old.supports,...add.supports],interactions:[...old.interactions,...add.interactions],collision:[...old.collision,...add.collision]};}
 return{...base,assets:{...base.assets,...plan.assets,people:{...base.assets.people,h:base.peopleRows.length*24,rows:base.peopleRows}},maps};
}
export function storyConnectionProjectMap(map,root){if(!map)return map;const leaf=root.storyConnection;if(!leaf)return map;const p=leaf.partyPosition,active=leaf.party.exploration;
 const people=map.people.filter(a=>!(a.storyConnectionActor===active&&active));
 if(p&&p.map===map.id){const template=Object.values(plan.maps).flatMap(m=>m.people).find(a=>a.storyConnectionActor===p.id);if(template)people.push({...template,id:'storyConnection-party',...p,activity:'complete-story-connection',storyConnectionActor:p.id,storyConnectionWorld:plan.characters[p.id].world,xPx:p.x*16,yPx:p.y*16-8,depth:(p.y+1)*16,frame:template.frame-template.frame%16+({down:0,left:4,right:8,up:12}[p.dir])});}
 const completed=Object.entries(leaf.episodes).filter(([id,q])=>q.receipts.length===plan.episodes[id]?.stepCount),remembered=new Map(completed.map(([id,q])=>[plan.episodes[id].artifact.id,{id,choice:q.choice}]));
 return{...map,people,sprites:map.sprites.map(s=>remembered.has(s.objectId)?{...s,asset:'storyConnection-filed'}:s),interactions:map.interactions.map(i=>remembered.has(i.id)?{...i,look:'This attributed account is filed. The earlier version and the selected return remain visible.'}:i)};
}
`,
'src/game/systems/CampaignCompleteStoryConnectionParty.js':String.raw`
import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {openingBlocked} from '../../data/opening/placements.js';
export class CampaignCompleteStoryConnectionParty{
 constructor(scene,state,dispatch,physical){this.scene=scene;this.state=state;this.dispatch=dispatch;this.physical=physical;this.walker=null;this.id=null;this.map=null;this.lastPlayer=null;this.goal=null;}
 targets(){const p=this.state().storyConnection?.partyPosition,w=this.walker;return p?[{id:'storyConnection-party',map:p.map,x:p.x,y:p.y},...(w?.motion?[{id:'storyConnection-party',map:p.map,...w.motion.to}]:[])]:[];}
 occupied(map,x,y){return this.targets().some(p=>p.map===map&&p.x===x&&p.y===y);}
 blocked(x,y){const map=this.scene.map,p=this.physical();return !map||openingBlocked(map,x,y,false)||map.people.some(a=>a.id!=='storyConnection-party'&&a.x===x&&a.y===y)||p?.player?.x===x&&p.player.y===y||p?.playerTarget?.x===x&&p.playerTarget.y===y||p?.entityTargets.some(a=>a.id!=='storyConnection-party'&&a.map===map.id&&a.x===x&&a.y===y);}
 attach(){const root=this.state(),id=root.storyConnection?.party.exploration,map=this.scene.map,w=this.scene.walker;if(!id||!map||!w){this.walker=null;return;}let p=root.storyConnection.partyPosition;
  if(!p||p.id!==id||p.map!==map.id){const candidates=[[w.position.x,w.position.y+1],[w.position.x-1,w.position.y],[w.position.x+1,w.position.y],[w.position.x,w.position.y-1]],slot=candidates.find(([x,y])=>!this.blocked(x,y));if(!slot)return;const [x,y]=slot;p={id,map:map.id,x,y,dir:w.position.dir};this.dispatch({type:'storyConnection/position',payload:{position:p,physical:this.physical()}});if(this.state().storyConnection.partyPosition?.map!==map.id)return;}
  if(this.id!==id||this.map!==map.id||!this.walker){this.id=id;this.map=map.id;this.walker=new NativeGridWalker(p,(x,y)=>this.blocked(x,y),position=>{const current=this.state().storyConnection?.partyPosition;if(current?.id===id&&current.map===map.id)this.dispatch({type:'storyConnection/position',payload:{position:{id,map:map.id,x:position.x,y:position.y,dir:position.dir},physical:this.physical()}});});this.lastPlayer={...w.position};this.goal=null;}
 }
 tick(delta){const root=this.state();if(root.time?.isPaused||this.scene.frozen||globalThis.document?.hidden)return;this.attach();const w=this.walker,p=this.scene.walker;if(!w||!p||this.id!==root.storyConnection?.party.exploration)return;const old=this.lastPlayer,current=p.position;
  if(old&&(old.x!==current.x||old.y!==current.y)){this.goal={x:old.x,y:old.y};this.lastPlayer={...current};}
  if(!w.motion&&this.goal&&Math.abs(w.position.x-current.x)+Math.abs(w.position.y-current.y)>1)w.walkTo(this.goal,this.scene.map.width,this.scene.map.height,(x,y)=>this.scene.map.interactions.some(i=>i.warp&&x>=i.bounds.x&&x<i.bounds.x+i.bounds.width&&y>=i.bounds.y&&y<i.bounds.y+i.bounds.height));
  w.tick(Number.isFinite(delta)?Math.max(0,Math.min(delta,50)):0);
 }
 draw(){const p=this.state().storyConnection?.partyPosition,w=this.walker;if(!p||p.map!==this.scene.map?.id)return;const art=this.scene.peopleArts?.get('storyConnection-party'),person=this.scene.map.people.find(a=>a.id==='storyConnection-party');if(!art||!person)return;const d=w?.display||p,dir=w?.position.dir||p.dir,row=Math.floor(person.frame/16),reduced=this.state().settings?.reducedMotion,frame=row*16+({down:0,left:4,right:8,up:12}[dir])+(reduced?0:d.frame||0);art.setFrame(frame).setPosition(Math.round(d.x*16),Math.round(d.y*16)-8-(d.lift||0)).setDepth(Math.round((d.y+1)*16));}
 suspend(){if(this.walker){this.walker.motion=null;this.walker.path=[];}this.goal=null;}
 destroy(){this.suspend();this.walker=null;this.id=null;this.map=null;}
}
`,
'src/components/Opening/CampaignCompleteStoryConnectionMoment.jsx':String.raw`
import {useEffect,useState} from 'react';
import {useStore,useSelector} from 'react-redux';
import {STORY_CONNECTION as catalog,STORY_CONNECTION_PLACEMENT as plan,storyConnectionGate,storyConnectionNext,storyConnectionTarget,storyConnectionRecruitReady} from '../../data/oasis/campaignCompleteStoryConnection.js';
import {storyConnectionCommand,storyConnectionNear} from '../../services/campaignCompleteStoryConnectionRuntime.js';
import {createStoryContinuityAudio} from '../../services/storyContinuityAudio.js';
import {learnerVoiceModel} from '../../services/learnerVoiceModels.js';
export default function CampaignCompleteStoryConnectionMoment({moment,physical,audio,demo=false,onClose,onGuide}){
 const store=useStore();useSelector(s=>s.storyConnection);useSelector(s=>s.companions);useSelector(s=>s.faction);useSelector(s=>s.oasisJourney);const root=store.getState(),leaf=root.storyConnection,world=moment?.storyConnectionWorld,actor=moment?.storyConnectionActor;
 const [selected,setSelected]=useState(null),[support,setSupport]=useState(true),[note,setNote]=useState(''),[style,setStyle]=useState('scholars'),[player,setPlayer]=useState(null);
 const available=storyConnectionNext(root,{demo,world,actor}),all=Object.values(catalog.episodes).filter(d=>(!world||d.world===world)&&(!actor||d.actor===actor)&&storyConnectionGate(root,d,{demo})),id=selected&&all.some(d=>d.id===selected)?selected:available[0]?.id||all[0]?.id,d=id&&catalog.episodes[id],q=leaf?.episodes[id],revision=q?.receipts.length||0,step=d?.steps[revision],target=id&&storyConnectionTarget(id,revision),context=JSON.stringify([id,revision,moment?.map]);
 useEffect(()=>{if(!audio)return;const p=createStoryContinuityAudio({audio,context,onEnd:()=>{},onChange:s=>setNote(s.note||'')});setPlayer(p);return()=>{p.destroy();setPlayer(null);};},[audio,context]);
 const command=(event)=>{const ok=store.dispatch(storyConnectionCommand({mode:demo?'demo':'normal',token:crypto.randomUUID(),at:Date.now(),...event},physical?.(),{demo}));if(!ok)setNote('Walk to the named person or supported record, face it, and try again.');else setNote('The story account has been saved.');};
 const near=target&&storyConnectionNear(root,target,physical?.(),{demo}),character=actor&&catalog.characters[actor],p=leaf?.partyPosition,home=p?.id===actor?{...p,id:'storyConnection-party',w:1,h:1}:actor&&plan.characters[actor]?.actor;
 return <section aria-label="Stories and people"><h2>{character?.name||'Stories and people'}</h2><p role="status">{note}</p>
 {all.length>0&&<label>Choose a thread <select value={id||''} onChange={e=>setSelected(e.target.value)}>{all.map(d=><option key={d.id} value={d.id}>{d.title}</option>)}</select></label>}
 {!d&&<p>Finish the earlier story, earn the regional page, or return after the genuine ending to continue this person’s thread.</p>}
 {d&&<><h3>{d.title}</h3>{step?<><p>{step.prompt}</p><p>Next: {target.name} in {target.mapName}.</p><button onClick={()=>{player?.interrupt();onGuide?.(target);}}>Show the next place</button><button disabled={!player} onClick={()=>player.hear(step.model)}>Hear a familiar Arabic phrase</button><button disabled={!player} onClick={()=>player.hear('caRepeatMale')}>Ask for repetition</button><button onClick={()=>setSupport(!support)}>{support?'Hide Arabic support':'Restore Arabic support'}</button>{support&&<p lang="ar" dir="rtl">{learnerVoiceModel(step.model)?.ar}</p>}{d.kind==='main'&&step.id==='choice'&&<label>Which work should your help support? <select value={style} onChange={e=>setStyle(e.target.value)}>{catalog.factions.map(id=><option key={id}>{id}</option>)}</select></label>}{step.options.map(o=><button key={o.id} disabled={!near} onClick={()=>{if(step.answer&&o.id!==step.answer){setNote('Keep the earlier account. Compare the request and try the correction again.');return;}command({type:'step',episode:id,revision,target:target.id,selected:o.id,style});}}>{o.label}</button>)}{demo&&<button disabled={!near} onClick={()=>command({type:'step',episode:id,revision,target:target.id,selected:step.answer||step.options[0].id,style})}>Reveal and continue this demo step</button>}</>:<><p>{d.steps.find(s=>s.id==='choice')?.options.find(o=>o.id===q?.choice)?.outcome}</p><p>The attributed account and earlier version remain filed.</p>{!demo&&d.reward&&!q?.claimed&&<button onClick={()=>command({type:'claim',episode:id})}>Claim the one-time quest reward</button>}</>}</>}
 {character?.kind==='companion'&&<><h3>Travelling company</h3><p>{leaf?.invited.includes(actor)?'This person has joined your group.':'This person decides after their original invitation condition has been met.'}</p>{!leaf?.invited.includes(actor)&&<button disabled={!storyConnectionRecruitReady(root,actor,{demo})||!storyConnectionNear(root,home,physical?.(),{demo})} onClick={()=>command({type:'invite',id:actor})}>{demo?'Invite in this separate demo':'Invite to the group'}</button>}{leaf?.invited.includes(actor)&&['exploration','battle'].map(slot=><button key={slot} disabled={!storyConnectionNear(root,home,physical?.(),{demo})} onClick={()=>command({type:'party',id:actor,slot,active:leaf.party[slot]!==actor})}>{leaf.party[slot]===actor?'Leave this role':slot==='exploration'?'Travel together':'Assign the existing challenge support role'}</button>)}</>}
 <p>Selected replies and demo reveals record story choices only. Speaking practice is optional.</p><button onClick={()=>{player?.interrupt();onClose?.();}}>Return to the world</button></section>;
}
`,
};}
