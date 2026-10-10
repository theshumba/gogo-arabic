// Explicit candidate adapters for supported action props, preserving all frozen IDs and pixels.
import{PALACE_PLAYER_MODULES,palacePlayerModuleForMap}from'./palacePlayerIntegrationRegistry.js';
const manual={
 'palaceEnding-presentation-table':{activity:'palace-ending-place',screenTarget:'palaceEnding-presentation-table'},
 'palaceAudience-presentation-table':{activity:'palace-audience-presentation',screenTarget:'palaceAudience-presentation-table'},
};
export function palacePlayerAdaptSpace(space,scope){
 const items=space.objects.filter(o=>o.on&&o.activity?.startsWith('palace-'));
 return{...space,objects:space.objects.map(o=>{const children=items.filter(i=>i.on===o.id);const adapter=manual[o.id]||(!o.activity&&children.length===1?{activity:children[0].activity,screenTarget:children[0].id}:null);return {...o,...adapter,...((o.activity?.startsWith('palace-')||adapter)?{palacePlayerScope:scope}:{})};}),people:space.people.map(p=>({...p,...(p.activity?.startsWith('palace-')?{palacePlayerScope:scope}:{})}))};
}
export function palacePlayerNormalizeMoment(moment,root){const d=palacePlayerModuleForMap(moment?.map);if(!d)return null;const s=root.oasisJourney?.[d.key],source=d.projectSpace?.(moment.map,s?.work)||d.spaces[moment.map],space=palacePlayerAdaptSpace(source,d.key),object=[...space.objects,...space.people].find(o=>o.id===moment.id);if(!object||!object.activity?.startsWith('palace-'))return null;const target=object.screenTarget?[...space.objects,...space.people].find(o=>o.id===object.screenTarget):object;return target?{...moment,...target,map:moment.map,palacePlayerScope:d.key,physicalSourceId:object.id}:null;}
export function palacePlayerActionTargets(spaces){return Object.entries(spaces).flatMap(([map,s])=>[...s.objects,...s.people].filter(o=>o.activity?.startsWith('palace-')).map(o=>({map,id:o.id,activity:o.activity,scope:palacePlayerModuleForMap(map)?.key,screenTarget:o.screenTarget||o.id,kind:o.kind||'person'})));}
