import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {ZONES} from '../src/data/zones.js';
import {INTERIORS} from '../src/data/interiors.js';
import {KENMI_CATALOG} from '../src/data/kenmiCatalog.js';
import {SPRITE_KEY_MAP} from '../src/data/spriteKeyMap.js';
import {worldContentPacksStableJSON} from '../src/services/worldContentPacksManifest.js';
import {worldStreamingContinuationLetter} from '../src/services/worldStreamingContinuationContracts.js';
import {NATIVE_PEOPLE_BASELINE_ROWS,NATIVE_PEOPLE_BASELINE_SHA256} from '../src/data/oasis/nativePeopleAtlas.js';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function worldStreamingContinuationGraph(){
 if(await fs.readFile('.local/worldStreamingContinuation/worldStreamingContinuation-ready-source-hashes.json').catch(()=>null))throw Error('Frozen continuation graph requires a separate dated derivation');
 const derivedFiles=['src/game/systems/MapLoader.js','src/game/systems/InteractableManager.js','src/game/sprites/Player.js','src/game/scenes/InteriorScene.js','src/game/scenes/CalligraphyScene.js','src/game/scenes/BattleScene.js','src/data/calligraphyPaths.json','src/data/equipment.js','src/data/enemies.js','src/data/interiors/registry.js','src/game/systems/InteriorGenerator.js','src/data/kenmiCatalog.js','src/data/spriteKeyMap.js','scripts/asset-library/licences.json','src/data/oasis/nativePeopleAtlasBaseline.json'];
 const derivedSources=Object.fromEntries(await Promise.all(derivedFiles.map(async file=>[file,sha(await fs.readFile(file))]))),continuationCohort=sha(worldContentPacksStableJSON(derivedSources));
 const frozen=JSON.parse(await fs.readFile('.local/worldStreaming/worldStreaming-legacy-graph.json'));
 const sourceCohort=Object.values(frozen.zones)[0].sourceCohort;
 const native=JSON.parse(await fs.readFile('.local/worldStreaming/worldStreaming-graph.json'));
 const people=Object.values(native.packs).flatMap(p=>p.assets||p.manifest?.assets||[]).find(a=>a.key==='opening:people');
 if(!people||people.sha256!==NATIVE_PEOPLE_BASELINE_SHA256||people.height!==217*24)throw Error('Frozen original native people binding changed');
 const actual=await fs.readFile('public/'+people.path);if(sha(actual)!==people.sha256)throw Error('Original people PNG changed');
 const byKey=new Map(KENMI_CATALOG.map(a=>[a.key,a])),images=new Map(),gaps=[];
 const read=async key=>{
  if(images.has(key))return images.get(key);const a=byKey.get(key);if(!a)throw Error('No cleared native catalogue binding: '+key);
  // Kenmi props may occupy several native squares. Keep their authored frame dimensions, never recrop.
  const b=await fs.readFile('public'+a.path);if(b.readUInt32BE(0)!==0x89504e47)throw Error('Not actual PNG');
  const row={...a,path:a.path.slice(1),kind:'image',bytes:b.length,sha256:sha(b),width:b.readUInt32BE(16),height:b.readUInt32BE(20)};
  if(a.frameWidth&&(row.width%a.frameWidth||row.height%a.frameHeight))throw Error('Partial source frames');images.set(key,row);return row;
 };
 // Exact current renderer literal ground dependencies, conservatively bounded across its biome branches.
 const source=await fs.readFile('src/game/systems/MapLoader.js','utf8')+await fs.readFile('src/game/systems/InteractableManager.js','utf8'),literal=new Set();
 for(const m of source.matchAll(/['"]([a-zA-Z0-9_-]+)['"]/g))if(byKey.has(m[1]))literal.add(m[1]);
 const ground=await Promise.all([...literal].sort().map(read));
 const manifests={},interiors={},doors=new Map();
 for(const [zone,row]of Object.entries(ZONES))for(const door of row.interactables||[])if(door.interiorId){if(!doors.has(door.interiorId))doors.set(door.interiorId,[]);doors.get(door.interiorId).push({zone,id:door.id,unlockFlag:door.unlockFlag||null,locked:!!door.locked});}
 const manifest=(id,activity,assets)=>{const body={schema:1,id:'continuation:'+id,sourceCohort,continuationCohort,activity,assets,nativeRows:NATIVE_PEOPLE_BASELINE_ROWS};return {...body,version:sha(worldContentPacksStableJSON(body))};};
 for(const [id,row]of Object.entries(INTERIORS)){
  const reasons=[];if(row.npcs?.length)reasons.push('legacy-cast-identities-require-exact-native-binding');
  const keys=[...(row.objects||[]).map(o=>o.frame||o.frames?o.key:SPRITE_KEY_MAP[o.key]||o.key),...(row.interactables||[]).flatMap(o=>o.sprite?.key?[o.sprite.key]:[])];
  const objects=[];for(const key of new Set(keys)){try{objects.push(await read(key));}catch(e){reasons.push(e.message);}}
  const parent=id.startsWith('house_')?id.slice(6).replace(/_\d+$/,''):row.zone;
  interiors[id]={id,parent,doors:doors.get(id)||[],procedural:id.startsWith('house_'),widthBound:id.startsWith('house_')?[10,13]:[row.mapWidth,row.mapWidth],heightBound:id.startsWith('house_')?[8,11]:[row.mapHeight,row.mapHeight],supported:!reasons.length,reasons};
  if(reasons.length)gaps.push({kind:'interior',id,reasons});
  else manifests['interior:'+id]=manifest('interior:'+id,{kind:'interior',id,parent,player:{key:'opening:people',kind:'native-cast',look:'amal',frameWidth:16,frameHeight:24},actors:[]},[...new Map([...ground,...objects,people].map(a=>[a.key,a])).values()]);
 }
 const paths=JSON.parse(await fs.readFile('src/data/calligraphyPaths.json'));
 for(const id of Object.keys(paths)){worldStreamingContinuationLetter(paths,id);manifests['calligraphy:'+id]=manifest('calligraphy:'+id,{kind:'calligraphy',id,pathsSHA256:sha(await fs.readFile('src/data/calligraphyPaths.json')),pathsContentSHA256:sha(worldContentPacksStableJSON(paths))},[]);}
 return {schema:1,sourceOnly:true,sourceCohort,continuationCohort,derivedSources,manifests,interiors,gaps,sourceLimits:{nativePlayer:'Existing Amal row0, no costume/person aliases',battle:'Exact human encounter cast/content binding remains required; no256px files or generic mummy/warrior substitution',equipment:'Stats unchanged, all equipment_* visual rows absent',geometry:'Original generated dimensions remain random within recorded bounds, graph is not a stable layout reconstruction'},counts:{interiors:Object.keys(interiors).length,supportedInteriors:Object.values(interiors).filter(i=>i.supported).length,reachableSupportedInteriors:Object.values(interiors).filter(i=>i.supported&&i.doors.length).length,letters:Object.keys(paths).length,uniqueImages:images.size+1},actualPlayer:false,nativeAcceptance:false};
}
if(process.argv[1]===new URL(import.meta.url).pathname){const graph=await worldStreamingContinuationGraph();await fs.writeFile('.local/worldStreamingContinuation/worldStreamingContinuation-graph-v2.json',JSON.stringify(graph,null,2)+'\n');console.log(JSON.stringify({counts:graph.counts,gaps:graph.gaps.length,sourceOnly:true}));}
