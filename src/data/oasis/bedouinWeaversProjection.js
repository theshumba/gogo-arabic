import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_STATIONS as stations,BEDOUIN_WEAVERS_GRIPS as grips} from './bedouinWeaversPlaces.js';
import {WEAVERS_ORDERS} from './bedouinWeaversWork.js';
const directions={down:0,left:1,right:2,up:3},person=stations.weaver.person;
const template=spaces.weaverscourt.people.find(p=>p.id===person);
export function bedouinWeaversCarry(s,dir,frame=0){
 const order=WEAVERS_ORDERS[s.design];
 const asset=s.cargo==='thread'?'held-thread-'+order.material:s.cargo==='dye'?'held-dye-'+order.colour:s.cargo==='cloth'?'held-cloth-'+s.design+'-order':null;
 return asset?{carryAsset:'camp-weavers-'+asset,carryGrip:{...grips[dir][frame]}}:{};
}
export function bedouinWeaversPose(s,frame=0){
 return s.phase==='weave'?{poseAsset:'camp-weavers-working-haniya-right',poseFrame:frame}:{};
}
export function bedouinWeaversArt(s){
 const rack=s.stock.wool===0?'wool-zero':s.stock.wool===1?'wool-one':s.stock.cotton===1?'cotton-one':'full';
 const loom=['weave','cloth-ready'].includes(s.phase)&&s.progress?'loom-'+s.design+'-order-'+Math.min(3,Math.ceil(s.progress/4)):'loom-empty';
 const dye=s.taken.dye?'dye-bench-'+WEAVERS_ORDERS[s.design].colour+'-used':'dye-bench-full';
 return {'weavers-thread-rack':'camp-weavers-thread-rack-'+rack,'weavers-store-dyes':'camp-weavers-'+dye,
  'weavers-court-loom':'camp-weavers-'+loom,'weavers-drying-frame':'camp-weavers-cloth-frame-'+(['drying','dry'].includes(s.output)?s.design+'-order':'open'),
  'weavers-court-display':'camp-weavers-cloth-frame-'+(s.output==='displayed'?s.design+'-order':'open'),
  'weavers-request-record':'camp-weavers-work-record-'+(s.reported?'done':'open')};
}
const cord=s=>s.phase==='weave'?[{id:'weavers-loom-working-cord',kind:'native-art',asset:'camp-weavers-loom-pull-cord',x:28,y:22,w:1,h:1,solid:false,look:'Haniya pulls the cord attached to the loom’s left upright.'}]:[];
const people=(id,s,list)=>[...list.filter(p=>p.id!==person),...(s.maker.map===id?[{...template,...s.maker,...bedouinWeaversCarry(s,s.maker.dir),...bedouinWeaversPose(s)}]:[])];
export function projectBedouinWeaversSpace(id,s){
 if(!Object.hasOwn(spaces,id))return null;
 const space=structuredClone(spaces[id]),art=bedouinWeaversArt(s);
 space.objects=space.objects.map(o=>art[o.id]?{...o,asset:art[o.id]}:o);
 if(id==='weaverscourt')space.objects.push(...cord(s));
 space.people=people(id,s,space.people);return space;
}
export function projectBedouinWeaversMap(source,s,compiledMaps){
 if(!Object.hasOwn(spaces,source.id))return source;
 const map=structuredClone(source),art=bedouinWeaversArt(s);
 map.sprites=map.sprites.filter(p=>p.objectId!=='weavers-loom-working-cord').map(p=>art[p.objectId]?{...p,asset:art[p.objectId]}:p);
 map.interactions=map.interactions.filter(o=>o.id!=='weavers-loom-working-cord').map(o=>art[o.id]?{...o,asset:art[o.id]}:o);
 if(map.id==='weaverscourt')for(const o of cord(s)){
  map.sprites.push({id:o.id+':native',objectId:o.id,asset:o.asset,x:444,y:352,width:24,height:16,depth:368,frames:1});
  map.interactions.push({...o,bounds:{x:o.x,y:o.y,width:1,height:1}});
 }
 const original=compiledMaps.weaverscourt.people.find(p=>p.id===person);if(!original)throw new Error('Compile the weaver’s native cast before projecting her work.');
 map.people=people(map.id,s,map.people).map(p=>p.id!==person?p:{...original,...p,xPx:p.x*16,yPx:p.y*16-8,depth:(p.y+1)*16,frame:Math.floor(original.frame/16)*16+directions[p.dir]*4});
 return map;
}
