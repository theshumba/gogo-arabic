import {freshMountainHealer,applyMountainHealerEvent,validateMountainHealer,mountainHealerConversation,healerTalkOrder,HEALER_ORDERS} from './mountainHealer.js';
import {mountainHealerPeople} from './mountainHealerCommands.js';
import {MOUNTAIN_HEALER_SPACES as spaces} from './mountainHealerPlaces.js';
import {healerBlocked} from './mountainHealerWork.js';
export const MOUNTAIN_HEALER_DEMO_MOMENTS={
 welcome:{title:'Hearing why both visitors’ requests matter'},
 quiet:{title:'Asking permission and hearing Badr’s request'},
 'quiet-clarify':{title:'Repeating the original waiting request'},
 family:{title:'Hearing Ruqayya’s family message'},
 'family-clarify':{title:'Confirming Muna as the actual recipient'},
 record:{title:'Recording two separate requests at reception'},
 revision:{title:'Hearing the changed waiting place'},
 plan:{title:'Agreeing the revised place and one towel'},
 preparing:{title:'Starting the actual towel preparation'},
 prepared:{title:'Seeing the prepared place and visitor arrival'},
 message:{title:'Relaying the original message to Muna'},
 'help-ready':{title:'Both help tasks complete, before confirmation'},
 help:{title:'Confirming Badr’s requested waiting help'},
 report:{title:'Reporting the actual help and family arrival'},
 reported:{title:'Reading the two remembered accounts'},
 remembered:{title:'Returning to the four supported readings'},
};
export function mountainHealerDemoMoment(id,variant='inside',order='chair-first'){
 if(!Object.hasOwn(MOUNTAIN_HEALER_DEMO_MOMENTS,id)||!['inside','shade'].includes(variant)||!HEALER_ORDERS.includes(order))return null;
 const s=freshMountainHealer(),event=e=>applyMountainHealerEvent(s,e,{demo:true}),skip=id=>event({type:'skip',id,variant,order});
 if(!event({type:'start',variant,order}))return null;
 const talks=healerTalkOrder(order),index=talks.indexOf(id);
 if(index>=0){
  if(index&&!skip(talks[index-1]))return null;
  if(s.phase==='helping'&&!skip('prepared')||s.phase==='waiting'&&!skip('help-ready'))return null;
  if(!mountainHealerConversation(s)){const candidate={quiet:'courtbadrvisitor',family:'courtruqayyavisitor',record:'courtsihamsteward',revision:'courtanwarhealer',plan:'courtsihamsteward',message:'courtmunaaccompanier',help:'courtbadrvisitor',report:'courtsihamsteward'}[id];if(!event({type:'meet',person:candidate}))return null;}
 }else if(!skip({preparing:'plan',prepared:'prepared','help-ready':'help-ready',reported:'report',remembered:'reading'}[id]))return null;
 return validateMountainHealer(s,{demo:true});
}
export function mountainHealerDemoPose(id,variant='inside',order='chair-first'){
 const s=mountainHealerDemoMoment(id,variant,order);if(!s)return null;
 const c=mountainHealerConversation(s),person=c?.person||(id==='preparing'||['reported','remembered'].includes(id)?'courtsihamsteward':'courtbadrvisitor');
 const found=Object.keys(spaces).flatMap(map=>mountainHealerPeople(map,s).filter(p=>p.id===person).map(p=>({map,...p})))[0];
 for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const position={x:found.x+dx,y:found.y+dy,dir:dx<0?'right':dx>0?'left':dy<0?'down':'up'};if(!healerBlocked(found.map,position.x,position.y)&&!mountainHealerPeople(found.map,s).some(p=>p.x===position.x&&p.y===position.y))return {map:found.map,position};}
 return null;
}
