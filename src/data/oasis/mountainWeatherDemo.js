import {freshMountainWeather,applyMountainWeatherEvent,validateMountainWeather,mountainWeatherConversation,weatherTalkOrder,WEATHER_ORDERS,WEATHER_VARIANTS} from './mountainWeather.js';
import {mountainWeatherPeople} from './mountainWeatherCommands.js';
import {MOUNTAIN_WEATHER_SPACES as spaces} from './mountainWeatherPlaces.js';
import {weatherBlocked} from './mountainWeatherWork.js';
export const MOUNTAIN_WEATHER_DEMO_MOMENTS={
 welcome:{title:'Keeping the older expectation'},visitor:{title:'What Husam understood'},'visitor-clarify':{title:'Repeating the older account'},request:{title:'Requesting a two-station comparison'},'tools-start':{title:'Lamia reads and returns two vessels'},'observer-start':{title:'Aziz writes two separate observation notes'},'messenger-start':{title:'Bushra waits for notes before carrying them'},working:{title:'The three finite observation routines'},'work-ready':{title:'Two delivered notes and returned vessels'},comparison:{title:'Comparing wetness and frost observations'},'comparison-clarify':{title:'Repeating the actual wet side'},correction:{title:'Keeping the expectation beside its correction'},uncertainty:{title:'What remains unknown about tomorrow'},plan:{title:'Agreeing a covered route and noon meeting'},'plan-clarify':{title:'Repeating the meeting plan'},report:{title:'Reporting observations and the revised route'},reported:{title:'Reading the four retained accounts'},remembered:{title:'Returning to people after the comparison'},
};
export function mountainWeatherDemoMoment(id,variant='east-wet',order='messenger-first'){
 if(!Object.hasOwn(MOUNTAIN_WEATHER_DEMO_MOMENTS,id)||!WEATHER_VARIANTS.includes(variant)||!WEATHER_ORDERS.includes(order))return null;
 const s=freshMountainWeather(),event=e=>applyMountainWeatherEvent(s,e,{demo:true}),skip=id=>event({type:'skip',id,variant,order});
 if(!event({type:'start',variant,order}))return null;
 const talks=weatherTalkOrder(order),index=talks.indexOf(id);
 if(index>=0){if(index&&!skip(talks[index-1]))return null;if(s.phase==='working'&&!skip('work-ready'))return null;if(!mountainWeatherConversation(s)){const c=mountainWeatherConversation({...s,phase:id+'-talk'});if(!c||!event({type:'meet',person:c.person}))return null;}}
 else if(!skip({working:talks[talks.indexOf('comparison')-1],'work-ready':'work-ready',reported:'report',remembered:'reading'}[id]))return null;
 return validateMountainWeather(s,{demo:true});
}
export function mountainWeatherDemoPose(id,variant='east-wet',order='messenger-first'){
 const s=mountainWeatherDemoMoment(id,variant,order);if(!s)return null;
 const c=mountainWeatherConversation(s),person=c?.person||(id==='working'||id==='work-ready'?'weatherazizobserver':'weathernadircoordinator');
 const found=Object.keys(spaces).flatMap(map=>mountainWeatherPeople(map,s).filter(p=>p.id===person).map(p=>({map,...p})))[0];if(!found)return null;
 for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const position={x:found.x+dx,y:found.y+dy,dir:dx<0?'right':dx>0?'left':dy<0?'down':'up'};if(!weatherBlocked(found.map,position.x,position.y)&&!mountainWeatherPeople(found.map,s).some(p=>p.x===position.x&&p.y===position.y))return {map:found.map,position};}return null;
}
