import {freshMountainHearth,applyMountainHearthEvent,validateMountainHearth,mountainHearthConversation,hearthTalkOrder,HEARTH_ORDERS,HEARTH_MEALS} from './mountainHearth.js';
import {mountainHearthPeople} from './mountainHearthCommands.js';
import {MOUNTAIN_HEARTH_SPACES as spaces} from './mountainHearthPlaces.js';
import {hearthBlocked} from './mountainHearthWork.js';
export const MOUNTAIN_HEARTH_DEMO_MOMENTS={
 welcome:{title:'Asking two households before deciding'},
 family:{title:'Hearing Salwa’s feeling, preferred meal and rest'},
 'family-clarify':{title:'Repeating Salwa’s actual meal request'},
 household:{title:'Hearing Rashid’s supper and quiet-morning intention'},
 'household-clarify':{title:'Repeating the separate rest request'},
 record:{title:'Recording two different wishes'},
 revision:{title:'The kitchen becomes available only in the evening'},
 plan:{title:'Agreeing four supper portions while preserving rest'},
 neighbour:{title:'Telling Lubna the meal and morning plan'},
 'cook-start':{title:'Harun begins one measured pot of food'},
 'baker-start':{title:'Rashid begins one flour batch'},
 working:{title:'The finite cooking and bread routines'},
 'meal-ready':{title:'Four servings and bread, before confirmation'},
 meal:{title:'Confirming the actual meal and retained rest'},
 report:{title:'Reporting supper and four unused portions'},
 reported:{title:'Revisiting the four supported accounts'},
 remembered:{title:'Returning to people after the remembered meal'},
};
export function mountainHearthDemoMoment(id,variant='breakfast',order='cook-first'){
 if(!Object.hasOwn(MOUNTAIN_HEARTH_DEMO_MOMENTS,id)||!HEARTH_MEALS.includes(variant)||!HEARTH_ORDERS.includes(order))return null;
 const s=freshMountainHearth(),event=e=>applyMountainHearthEvent(s,e,{demo:true}),skip=id=>event({type:'skip',id,variant,order});
 if(!event({type:'start',variant,order}))return null;
 const talks=hearthTalkOrder(order),index=talks.indexOf(id);
 if(index>=0){if(index&&!skip(talks[index-1]))return null;if(s.phase==='working'&&!skip('meal-ready'))return null;if(!mountainHearthConversation(s)){const c=mountainHearthConversation({...s,phase:id+'-talk'});if(!c||!event({type:'meet',person:c.person}))return null;}}
 else if(!skip({working:talks[talks.indexOf('meal')-1],'meal-ready':'meal-ready',reported:'report',remembered:'reading'}[id]))return null;
 return validateMountainHearth(s,{demo:true});
}
export function mountainHearthDemoPose(id,variant='breakfast',order='cook-first'){
 const s=mountainHearthDemoMoment(id,variant,order);if(!s)return null;
 const c=mountainHearthConversation(s),person=c?.person||(id==='working'||id==='meal-ready'?'hearthharuncook':'hearthnaylaorganiser');
 const found=Object.keys(spaces).flatMap(map=>mountainHearthPeople(map,s).filter(p=>p.id===person).map(p=>({map,...p})))[0];if(!found)return null;
 for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const position={x:found.x+dx,y:found.y+dy,dir:dx<0?'right':dx>0?'left':dy<0?'down':'up'};if(!hearthBlocked(found.map,position.x,position.y)&&!mountainHearthPeople(found.map,s).some(p=>p.x===position.x&&p.y===position.y))return {map:found.map,position};}return null;
}
