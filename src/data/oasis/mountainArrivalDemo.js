import {freshMountainArrival,applyMountainArrivalEvent,validateMountainArrival} from './mountainArrival.js';
const entry={map:'ridgeentry',position:{x:29,y:28,dir:'right'}},square={map:'ridgesquare',position:{x:34,y:29,dir:'right'}},watch={map:'lowerlookout',position:{x:34,y:27,dir:'right'}};
export const MOUNTAIN_ARRIVAL_DEMO_MOMENTS={
 welcome:{title:'Asking how to help the traveller',...entry},
 guest:{title:'Finding Kamal on the stair terrace',...square},
 request:{title:'Hearing Kamal’s need and preferred place',...square},
 clarification:{title:'Asking Kamal to repeat his request',...square},
 plan:{title:'Agreeing the resting place and next step',...square},
 escort:{title:'Walking together to the resting place',...square},
 arrived:{title:'Arriving beside the requested resting place',destinationPose:true},
 rest:{title:'Confirming the place and time to rest',destinationPose:true},
 account:{title:'Hearing where Kamal rested and his next need',destinationPose:true},
 returning:{title:'Letting Kamal return to the terrace',destinationPose:true},
 watch:{title:'Meeting Latifa at the lookout',...watch},
 weather:{title:'Comparing the observed weather and snow',...watch},
 guide:{title:'Relaying the need and weather to Mahir',map:'ridgeguidehouse',position:{x:12,y:10,dir:'right'}},
 coordinator:{title:'Returning to Zayna with the account',...entry},
 report:{title:'Reporting the help and future plan',...entry},
 remembered:{title:'Reading the remembered resting place',map:'ridgeentry',position:{x:39,y:28,dir:'up'}},
 personal:{title:'Choosing rest or companionship',map:'restcourtyard',position:{x:32,y:27,dir:'right'}},
};
export function mountainArrivalDemoPose(id,situation){
 const p=MOUNTAIN_ARRIVAL_DEMO_MOMENTS[id];if(!p||!['heat','cold'].includes(situation))return null;
 const arrival=p.destinationPose?(situation==='heat'?{map:'restcourtyard',position:{x:28,y:25,dir:'right'}}:{map:'travellerslodge',position:{x:7,y:14,dir:'right'}}):p;
 return {map:arrival.map,position:{...arrival.position}};
}
// Independent authored chapter fixtures, without walked paths or learned replies.
export function mountainArrivalDemoMoment(id,situation){
 if(!Object.hasOwn(MOUNTAIN_ARRIVAL_DEMO_MOMENTS,id)||!['heat','cold'].includes(situation))return null;
 const s=freshMountainArrival(),event=e=>applyMountainArrivalEvent(s,e,{demo:true}),skip=id=>event({type:'skip',id,situation}),meet=person=>event({type:'meet',person});
 if(id==='welcome')event({type:'start',situation});
 else if(['guest','request'].includes(id)){skip('welcome');if(id==='request')meet('ridgekamaltraveller');}
 else if(id==='clarification')skip('request');
 else if(id==='plan')skip('clarification');
 else if(id==='escort')skip('plan');
 else if(['arrived','rest'].includes(id)){skip('escort');if(id==='rest')meet('ridgekamaltraveller');}
 else if(id==='account')skip('rest');
 else if(id==='returning')skip('account');
 else if(['watch','weather'].includes(id)){skip('returning');if(id==='weather')meet('ridgelatifawatcher');}
 else if(id==='guide'){skip('weather');meet('ridgemahirteacher');}
 else if(['coordinator','report'].includes(id)){skip('guide');if(id==='report')meet('ridgezaynacoordinator');}
 else if(id==='remembered')skip('report');
 else if(id==='personal')skip('reading');
 return validateMountainArrival(s,{demo:true});
}
