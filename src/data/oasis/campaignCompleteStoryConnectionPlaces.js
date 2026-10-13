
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
