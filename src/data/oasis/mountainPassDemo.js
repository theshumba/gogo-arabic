import {freshMountainPass,applyMountainPassEvent,validateMountainPass,mountainPassConversation,passTalkOrder,PASS_VARIANTS,PASS_WEATHER_VARIANTS,PASS_SHELTER_VARIANTS} from './mountainPass.js';
import {mountainPassPeople} from './mountainPassCommands.js';
import {MOUNTAIN_PASS_SPACES as spaces,MOUNTAIN_PASS_ROUTES as routes,MOUNTAIN_PASS_GUIDE as guide} from './mountainPassPlaces.js';
import {passBlocked,mountainPassGuideActive} from './mountainPassWork.js';
export const MOUNTAIN_PASS_DEMO_MOMENTS={
 beginning:{title:'The departure account awaits a meeting'},welcome:{title:'Join observations, needs and promise'},weather:{title:'Relay the actual two observations'},needs:{title:'Retain the visitors’ two different needs'},'needs-clarify':{title:'Repeat who asked for quiet'},council:{title:'Keep the earlier plan beside its condition'},'council-clarify':{title:'Repeat the check before departure'},'guide-call':{title:'Call the guide and one route book'},meeting:{title:'The guide walks from her station'},'guide-brief':{title:'Agree three separate rehearsal checks'},rehearsal:{title:'Walking the chosen stop order'},'stop-shelter':{title:'Explain the separate shelter needs'},'check-shelter':{title:'Check the shelter’s supported card'},'stop-station':{title:'Receive the changed account'},'check-station':{title:'Check the station’s supported card'},'stop-pass':{title:'Explain the final stage and rest'},'check-pass':{title:'Check the pass’s supported card'},summary:{title:'Summarise the three actual checks'},onward:{title:'The guide walks to the next listener'},retelling:{title:'Hear one changed detail in the retelling'},'retelling-clarify':{title:'Repeat the changed detail'},correction:{title:'Keep both the retelling and its correction'},condition:{title:'Agree the conditional future plan'},returning:{title:'The same guide and book return'},report:{title:'Report the rehearsal and corrected account'},reported:{title:'Four retained accounts await reading'},remembered:{title:'Return after comparing all four accounts'},
};
export function mountainPassDemoMoment(id,variant='wrong-time',route='shelter-first',weatherVariant='east-wet',shelterVariant='sami-quiet'){
 if(!Object.hasOwn(MOUNTAIN_PASS_DEMO_MOMENTS,id)||!PASS_VARIANTS.includes(variant)||!Object.hasOwn(routes,route)||!PASS_WEATHER_VARIANTS.includes(weatherVariant)||!PASS_SHELTER_VARIANTS.includes(shelterVariant))return null;
 const s=freshMountainPass(),context={variant,route,weatherVariant,shelterVariant},event=e=>applyMountainPassEvent(s,e,{demo:true}),skip=id=>event({type:'skip',id,...context});
 if(id==='beginning')return s;
 if(!event({type:'start',...context}))return null;
 const talks=passTalkOrder(route),index=talks.indexOf(id);
 if(index>=0){
  if(index&&!skip(talks[index-1]))return null;
  if(s.phase.startsWith('check-')&&!skip(s.phase))return null;
  const arrival={'guide-brief':'guide-meeting','stop-shelter':'arrive-shelter','stop-station':'arrive-station','stop-pass':'arrive-pass',retelling:'guide-landing',report:'guide-return'}[id];
  if(arrival&&mountainPassGuideActive(s.work)&&!skip(arrival))return null;
  if(!mountainPassConversation(s)){const c=mountainPassConversation({...s,phase:id+'-talk'});if(!c||!event({type:'meet',person:c.person}))return null;}
 }else {
  const prior={meeting:'guide-call',rehearsal:'guide-brief','check-shelter':'stop-shelter','check-station':'stop-station','check-pass':'stop-pass',onward:'summary',returning:'condition',reported:'report',remembered:'reading'}[id];
  if(!skip(prior))return null;
 }
 return validateMountainPass(s,{demo:true});
}
export function mountainPassDemoPose(id,variant='wrong-time',route='shelter-first',weatherVariant='east-wet',shelterVariant='sami-quiet'){
 const s=mountainPassDemoMoment(id,variant,route,weatherVariant,shelterVariant);if(!s)return null;
 let target;
 if(s.phase.startsWith('check-')){const stop=s.phase.slice(6),map={shelter:'passshelter',station:'passstation',pass:'highpass'}[stop],p=spaces[map].objects.find(p=>p.activity==='pass-stop-check'&&p.stop===stop),support=p.on?spaces[map].objects.find(n=>n.id===p.on):p;target={map,...support};}
 else {
  const person=mountainPassConversation(s)?.person||(mountainPassGuideActive(s.work)?guide.person:'passnabilcoordinator');
  target=Object.keys(spaces).flatMap(map=>mountainPassPeople(map,s).filter(p=>p.id===person).map(p=>({map,...p})))[0];
 }
 if(!target)return null;
 for(const[dx,dy]of[[-1,0],[target.w||1,0],[0,target.h||1],[0,-1]]){const position={x:target.x+dx,y:target.y+dy,dir:dx<0?'right':dx>0?'left':dy<0?'down':'up'};if(!passBlocked(target.map,position.x,position.y)&&!mountainPassPeople(target.map,s).some(p=>p.x===position.x&&p.y===position.y))return {map:target.map,position};}
 return null;
}
