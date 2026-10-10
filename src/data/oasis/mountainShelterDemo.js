import {freshMountainShelter,applyMountainShelterEvent,validateMountainShelter,mountainShelterConversation,mountainShelterInspections,shelterTalkOrder,SHELTER_ORDERS,SHELTER_VARIANTS} from './mountainShelter.js';
import {mountainShelterPeople} from './mountainShelterCommands.js';
import {MOUNTAIN_SHELTER_SPACES as spaces} from './mountainShelterPlaces.js';
import {shelterBlocked} from './mountainShelterWork.js';
export const MOUNTAIN_SHELTER_DEMO_MOMENTS={
 welcome:{title:'Two separate requests'},'sami-request':{title:'Sami asks for his own place'},'rana-request':{title:'Rana has a different need'},'request-clarify':{title:'Repeating the quiet request'},allocation:{title:'Finite materials and remaining stock'},'cloth-start':{title:'A curtain and cover from the cloth room'},'carpentry-start':{title:'A bench and shelf from the repair house'},working:{title:'Two bounded repair routines'},'work-ready':{title:'Installed pieces await separate inspections'},'quiet-explain':{title:'The quiet visitor explains the conditions'},'inspect-quiet':{title:'Examine the actual quiet bay'},'dry-explain':{title:'The dry-stop visitor explains the conditions'},'inspect-dry':{title:'Examine the actual dry bay'},assignment:{title:'The older card has swapped the visitors'},'assignment-clarify':{title:'Repeat what went wrong'},correction:{title:'Keep the older card beside its correction'},promise:{title:'Tomorrow at noon without a weather guarantee'},'promise-clarify':{title:'Repeat the future meeting time'},report:{title:'Two inspected places and the remaining stock'},reported:{title:'Reading all four retained cards'},remembered:{title:'Return to the people and their memories'},
};
export function mountainShelterDemoMoment(id,variant='sami-quiet',order='cloth-first'){
 if(!Object.hasOwn(MOUNTAIN_SHELTER_DEMO_MOMENTS,id)||!SHELTER_VARIANTS.includes(variant)||!SHELTER_ORDERS.includes(order))return null;
 const s=freshMountainShelter(),event=e=>applyMountainShelterEvent(s,e,{demo:true}),skip=id=>event({type:'skip',id,variant,order});
 if(!event({type:'start',variant,order}))return null;
 const talks=shelterTalkOrder(order),index=talks.indexOf(id);
 if(index>=0){
  if(index&&!skip(talks[index-1]))return null;
  if(id==='quiet-explain'&&s.phase==='working'&&!skip('work-ready'))return null;
  if(id==='dry-explain'&&s.phase==='inspect-quiet'&&!skip('inspect-quiet'))return null;
  if(id==='assignment'&&s.phase==='inspect-dry'&&!skip('inspect-dry'))return null;
  if(!mountainShelterConversation(s)){const c=mountainShelterConversation({...s,phase:id+'-talk'});if(!c||!event({type:'meet',person:c.person}))return null;}
 }else {
  const previous={working:talks[talks.indexOf('quiet-explain')-1],'work-ready':'work-ready','inspect-quiet':'quiet-explain','inspect-dry':'dry-explain',reported:'report',remembered:'reading'}[id];
  if(!skip(previous))return null;
 }
 return validateMountainShelter(s,{demo:true});
}
export function mountainShelterDemoPose(id,variant='sami-quiet',order='cloth-first'){
 const s=mountainShelterDemoMoment(id,variant,order);if(!s)return null;
 const inspection=mountainShelterInspections().find(r=>s.phase==='inspect-'+r.id);
 let found;
 if(inspection){const item=spaces[inspection.map].objects.find(p=>p.id===inspection.object),support=item.on?spaces[inspection.map].objects.find(p=>p.id===item.on):item;found={map:inspection.map,...support};}
 else {const person=mountainShelterConversation(s)?.person||(id==='working'||id==='work-ready'?'shelterimadcarpenter':'shelterbasimcoordinator');found=Object.keys(spaces).flatMap(map=>mountainShelterPeople(map,s).filter(p=>p.id===person).map(p=>({map,...p})))[0];}
 if(!found)return null;
 for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const position={x:found.x+dx,y:found.y+dy,dir:dx<0?'right':dx>0?'left':dy<0?'down':'up'};if(!shelterBlocked(found.map,position.x,position.y)&&!mountainShelterPeople(found.map,s).some(p=>p.x===position.x&&p.y===position.y))return {map:found.map,position};}return null;
}
