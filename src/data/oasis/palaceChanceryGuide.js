import {palaceChanceryConversation,palaceChanceryNextPerson,palaceChanceryReadings} from './palaceChancery.js';
import {PALACE_CHANCERY_SPACES} from './palaceChanceryPlaces.js';
import {PALACE_CHANCERY_ATTACHMENTS} from './palaceChanceryWork.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
// Source route targets only. Parent must connect the actual district and animate real movement.
export function palaceChanceryGuideTarget(s){
 const c=palaceChanceryConversation(s),person=c?.person||palaceChanceryNextPerson(s)||(s.phase==='idle'?'palaceChanceryMaha':null);let object,map;
 if(!person&&s.phase.endsWith('-writing')){const letter=s.phase==='first-writing'?'one':'two',l=s.work[letter];if(l.parts.length<3){map='palaceChanceryWriting';object='palaceChancery-letter-'+letter+'-card';}else{map='palaceChanceryCollation';object=l.attachments.length<PALACE_CHANCERY_ATTACHMENTS[letter].length?'palaceChancery-'+PALACE_CHANCERY_ATTACHMENTS[letter][l.attachments.length]+'-card':'palaceChancery-collation-card';}}
 if(!person&&s.phase.endsWith('-despatch')){map='palaceChanceryCourt';object='palaceChancery-despatch-card';}
 if(!person&&s.phase==='reported'){const r=palaceChanceryReadings(s).find(r=>!s.readings.includes(r.id));if(r){map=r.map;object=r.object;}else return approach({person:'palaceChanceryTalal'});}
 return approach({person,map,object});
}
function approach({person,map,object}){
 if(person)for(const[id,space]of Object.entries(PALACE_CHANCERY_SPACES))if(space.people.some(p=>p.id===person)){map=id;break;}
 const space=PALACE_CHANCERY_SPACES[map];if(!space)return null;const obj=space.people.find(p=>p.id===person)||space.objects.find(o=>o.id===object),target=obj?.on?space.objects.find(o=>o.id===obj.on):obj;if(!target)return null;
 const pose=[[target.x-1,target.y,'right'],[target.x,target.y+1,'up'],[target.x,target.y-1,'down'],[target.x+(target.w||1),target.y,'left']].find(([x,y])=>!nativeSpaceBlocked(space,x,y)&&!space.people.some(p=>p.x===x&&p.y===y));
 return pose?{map,person,object,position:{x:pose[0],y:pose[1],dir:pose[2]},sourceOnly:true}:null;
}
