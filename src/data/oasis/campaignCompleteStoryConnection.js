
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
