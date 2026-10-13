import {OPENING_PLACEMENTS,FOCUS_JOURNEYS_COMPLETE_PLACEMENTS,openingBlocked} from '../opening/placements.js';
export function focusJourneysReachable(map){const seen=new Set(),queue=[[map.start.x,map.start.y]];for(let n=0;n<queue.length;n++){const[x,y]=queue[n],k=x+','+y;if(seen.has(k)||openingBlocked(map,x,y))continue;seen.add(k);queue.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);}return seen;}
export function focusJourneysScene(){return FOCUS_JOURNEYS_COMPLETE_PLACEMENTS;}
export function focusJourneysTarget(path,leaf){return focusJourneysScene().targets[path][['intro','read0','place','ack','complete'].includes(leaf.phase)?'start':['compare','read1','clarify','read2'].includes(leaf.phase)?'compare':'revise'];}
export function focusJourneysProject(map,state){return {...map,sprites:map.sprites.map(s=>{const path=s.objectId?.match(/^focusJourneys-([a-z]+)-start$/)?.[1];return path&&state.paths[path].installed?{...s,asset:'focusJourneys-pair'}:s;})};}
export function focusJourneysMoment(moment){const m=focusJourneysScene().candidate.maps[moment?.map],i=m?.interactions.find(x=>x.id===moment.id);return i?.activity==='focus-journeys'?{...i,map:m.id,screen:'focus-journeys'}:null;}
