import {MOUNTAIN_WEATHER_SPACES as spaces} from './mountainWeatherPlaces.js';
import {MOUNTAIN_WEATHER_ACTORS as actors,WEATHER_DYNAMIC_IDS,weatherLedger} from './mountainWeatherWork.js';
export const WEATHER_WORK_GRIPS={down:{x:0,y:12,layer:'front'},left:{x:-6,y:10,layer:'front'},right:{x:6,y:10,layer:'front'},up:{x:9,y:11,layer:'behind'}};
export function projectMountainWeatherMap(map,s,baseMaps){
 if(!spaces[map?.id]||!s)return map;const l=weatherLedger(s),people=map.people.filter(p=>!WEATHER_DYNAMIC_IDS.includes(p.id));
 for(const[role,a]of Object.entries(s.actors))if(a.map===map.id){
  const row=Object.values(baseMaps).flatMap(m=>m.people).find(p=>p.id===actors[role].person);if(!row)throw new Error('Missing Weather cast row.');
  const carry=role==='tools'&&(l.westVessel==='carried'||l.eastVessel==='carried')?'vessel-'+((l.westVessel==='carried'&&l.wetSide==='west'||l.eastVessel==='carried'&&l.wetSide==='east')?'filled':'empty'):role==='messenger'?l.westNote==='carried'?'west-note':l.eastNote==='carried'?'east-note':null:null;
  people.push({...row,...a,...(carry?{carryAsset:'weather-held-'+carry,carryGrip:WEATHER_WORK_GRIPS[a.dir]}:{}),xPx:a.x*16,yPx:a.y*16-8,depth:(a.y+1)*16,frame:Math.floor(row.frame/16)*16+{down:0,left:4,right:8,up:12}[a.dir]});
 }
 const hidden=id=>id==='weather-vessel-west-card'&&l.westVessel==='carried'||id==='weather-vessel-east-card'&&l.eastVessel==='carried'||id==='weather-lookout-west-note-card'&&l.westNote!=='lookout'||id==='weather-lookout-east-note-card'&&l.eastNote!=='lookout'||id==='weather-relay-west-note-card'&&l.westNote!=='relay'||id==='weather-relay-east-note-card'&&l.eastNote!=='relay';
 const replacements={'weather-lookout-wet-stone':l.wetSide==='west'?'weather-wet-rock':'weather-frost-rock','weather-lookout-frost-stone':l.wetSide==='east'?'weather-wet-rock':'weather-frost-rock','weather-vessel-west-card':'weather-vessel-'+(l.wetSide==='west'?'filled':'empty'),'weather-vessel-east-card':'weather-vessel-'+(l.wetSide==='east'?'filled':'empty'),'weather-ridge-current-card':s.recordCorrected?'weather-notice-current':'weather-notice-uncertain','weather-record-current-card':s.recordCorrected?'weather-notice-current':'weather-notice-uncertain'};
 const sprites=map.sprites.filter(p=>!hidden(p.objectId)).map(p=>replacements[p.objectId]?{...p,asset:replacements[p.objectId]}:p),interactions=map.interactions.filter(p=>!hidden(p.id)).map(p=>replacements[p.id]?{...p,asset:replacements[p.id]}:p);
 return {...map,people,sprites,interactions};
}
