// Exact source/media metadata compilation only. No build, application, browser or media playback.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { worldContentPacksStableJSON as stable, worldContentPacksValidate } from '../src/services/worldContentPacksManifest.js';
import { nativePeopleAtlasInfo } from '../src/data/oasis/nativePeopleAtlas.js';
export const nativeRuntimeEditionSHA = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
import {ROOT,capacity} from './palaceEndingNativeHostCompositionCore.mjs';
export async function palaceEndingNativeHostCompositionIndex(context) {
  assert.equal(process.env.PALACE_ENDING_NATIVE_HOST_ROOT_APPLY,'1');assert.equal(context.actualParentValidated,true);const id='palaceEnding300',root=ROOT,out=context.directory+'/metadata';await capacity(8388608);
  const sources=new Map(context.sourceRows.map(r=>[r.file,path.resolve(root,r.path)])),sourceHashes=Object.fromEntries(context.sourceRows.map(r=>[r.file,r.sha256])),graphFiles=new Map(),mediaSources=new Map(context.mediaRows.map(r=>[r.destination,path.resolve(root,r.path)]));
  const source=f=>sources.get(f)||path.resolve(root,context.baseSourceRoot,f);
  const read=async f=>{const b=await fs.readFile(source(f));sourceHashes[f]=nativeRuntimeEditionSHA(b);return b;};
  // Executable private data graph: preserve logical relative resolution for every overlaid dependency.
  async function graph(file) {
    if(graphFiles.has(file))return graphFiles.get(file);
    const destination=path.resolve(out,'graphs',id,file.endsWith('.json')?file:file+'.mjs');graphFiles.set(file,destination);
    const bytes=await read(file);await fs.mkdir(path.dirname(destination),{recursive:true});
    if(file.endsWith('.json')){await fs.writeFile(destination,bytes);return destination;}
    let text=bytes.toString();const matches=[...text.matchAll(/\b(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g)];
    for(const match of matches){const spec=match[1];let dep=path.posix.normalize(path.posix.join(path.posix.dirname(file),spec));
      if(!path.extname(dep)){for(const ext of ['.js','.json'])if(await fs.stat(source(dep+ext)).catch(()=>null)){dep+=ext;break;}}
      const target=await graph(dep);text=text.replace(match[0],match[0].replace(spec,pathToFileURL(target).href));}
    await fs.writeFile(destination,text);return destination;
  }
  const load=async f=>import(pathToFileURL(await graph(f)).href);
  const placements=await load('src/data/opening/placements.js'), learning=await load('src/data/opening/learning.js');
  const p=placements.OPENING_PLACEMENTS, words=learning.WORDS;
  assert.equal(Object.keys(p.maps).length,300);assert.equal(p.peopleRows.length,286);
  const atlas={...nativePeopleAtlasInfo(p.peopleRows),rows:[...p.peopleRows]};assert(atlas.filename);
  const audioSource=(await read('src/services/openingAudio.js')).toString(), rows={}, bankIDs={}, rowSources={};
  for(const match of audioSource.matchAll(/from\s*['"]([^'"]+\.json)['"]/g)){
    const file=path.posix.normalize(path.posix.join('src/services',match[1]));const bank=JSON.parse(await read(file));bankIDs[path.basename(file)]=Object.keys(bank);
    for(const [key,row] of Object.entries(bank)){if(rows[key])assert.equal(stable(rows[key]),stable(row),'Model ID collision: '+key);rows[key]=row;rowSources[key]=file;}
  }
  const integrationFile='src/data/opening/coastalPlayerIntegrationAudioModels.json',integrationBank=JSON.parse(await read(integrationFile));
  for(const[key,row]of Object.entries(integrationBank)){const id=row.canonicalAudioId||key;if(rows[id]){assert.equal(rows[id].file,row.file);assert.equal(rows[id].ar,row.ar);if(rows[id].sha256&&row.sha256)assert.equal(rows[id].sha256,row.sha256);}else{assert.equal(id,key,'Canonical alias must already exist');rows[id]=row;rowSources[id]=integrationFile;}}
  const registry=await load('src/data/oasis/coastalPlayerIntegrationRegistry.js'),integrationBindings=JSON.parse(await read('src/data/opening/coastalPlayerIntegrationAudioBindings.json'));
  const integrationDefinitions=[...registry.COASTAL_PLAYER_INTEGRATION_DISTRICTS,{id:'palaceEnding',ids:{palaceEndingRoom:true},art:Object.fromEntries(Object.entries(registry.COASTAL_PLAYER_INTEGRATION_ART).filter(([key])=>key.startsWith('palaceEnding')))}];
  assert(!rows.caUnderstood,'Alias row must not be materialized');
  const meanings=new Map(), meaningSources=new Map(), letterMeanings=new Map(), meaningsByID=new Map();
  function visit(value,logical,key){if(!value||typeof value!=='object')return;
    if(typeof value.sound==='string'&&typeof value.name==='string'&&typeof value.letter==='string')letterMeanings.set(value.sound,{en:value.name,letter:value.letter,word:value.word,logical,key});
    const ar=value.ar||value.arabic,en=value.en||value.english;
    if(typeof ar==='string'&&typeof en==='string'){const entry={ar,en,logical,key};if(key&&!meaningsByID.has(key))meaningsByID.set(key,entry);if(!meanings.has(ar)){meanings.set(ar,entry);meaningSources.set(ar,logical);}}
    for(const [k,v]of Object.entries(value))visit(v,logical,k);}
  visit(words,'src/data/opening/learning.js');
  const authors=[];
  for(const name of (await fs.readdir(path.resolve(root,context.baseSourceRoot,'src/data/oasis'))).sort()) {
    if(!/(Places|Art|Lines|Readings)\.js$/.test(name))continue;
    const file='src/data/oasis/'+name, mod=await load(file);visit(mod,file);
    if(name.endsWith('Places.js')){
      const ids=Object.entries(mod).filter(([k,v])=>k.endsWith('_IDS')&&v&&typeof v==='object').flatMap(([,v])=>Object.keys(v));
      const registered=ids.filter(key=>p.maps[key]);if(registered.length)authors.push({stem:name.slice(0,-9),maps:registered,module:mod});
    }
  }
  for(const [logical,privateFile] of [...graphFiles])if(logical.endsWith('.js')&&(logical.startsWith('src/data/')||logical.startsWith('experiments/five/shared/')))visit(await import(pathToFileURL(privateFile).href),logical);
  // Read the actual scene/host/reducer and frozen API sources into this new independent cohort.
  for(const file of ['src/game/scenes/OpeningScene.js','src/components/Opening/OpeningWorld.jsx','src/store/store.js',
    'src/store/slices/openingSlice.js','src/store/slices/demoSlice.js','src/store/slices/oasisLifeSlice.js',
    'src/data/oasis/nativePeopleAtlas.js','src/data/oasis/nativePeopleAtlasBaseline.json',
    ...(await fs.readdir(path.resolve(root,context.baseSourceRoot,'src/services'))).filter(n=>/^world(Streaming|ContentPacks).*\.js$/.test(n)&&!n.endsWith('.test.js')).map(n=>'src/services/'+n)])await read(file);
  for(const name of await fs.readdir(path.resolve(root,context.baseSourceRoot,'src/store/middleware')))if(name.endsWith('.js'))await read('src/store/middleware/'+name);
  let sourceCohort=nativeRuntimeEditionSHA(stable(sourceHashes));
  const publicBytes=async file=>{
    const logical='public/'+file,actual=mediaSources.get(logical)||path.resolve(root,context.baseSourceRoot,logical);
    const real=await fs.realpath(actual);assert(real.startsWith(path.resolve(root,'.local')+path.sep),'Escaped media root');
    return {logical,actual,b:await fs.readFile(real)};
  };
  const images={}, mediaPins={}, missingUnselectedPictures=[];
  const frameMetadata={...Object.fromEntries(Object.entries(p.assets).filter(([,a])=>a.frames>1).map(([key,a])=>[key,{frameWidth:a.w/a.frames,frameHeight:a.h}])),
    ...Object.fromEntries(Object.values(p.maps).flatMap(m=>m.sprites.filter(s=>s.frames>1).map(s=>[s.asset,{frameWidth:s.width,frameHeight:s.height}])))};
  for(const [asset,a]of Object.entries(p.assets)){
    const file='assets/opening/'+(asset==='people'?atlas.filename:asset+'.png');let data;try{data=await publicBytes(file);}catch(error){if(error.code==='ENOENT'){missingUnselectedPictures.push(asset);continue;}throw error;}const {b,logical,actual}=data;
    assert.equal(b.readUInt32BE(0),0x89504e47);assert.equal(b.readUInt32BE(16),a.w,asset);assert.equal(b.readUInt32BE(20),a.h,asset);
    const entry={path:file,sha256:nativeRuntimeEditionSHA(b),bytes:b.length,kind:'image',key:'opening:'+asset,width:a.w,height:a.h,
      ...(asset==='people'?{frameWidth:16,frameHeight:24}:frameMetadata[asset]||{})};images[entry.key]=entry;mediaPins[logical]={actual,sha256:entry.sha256,bytes:b.length};
  }
  for(const m of Object.values(p.maps))for(const wet of ['',...(['backlanes','grovechannel','datefarm','reedbanks'].includes(m.id)?['-wet']:[])]){
    const file='assets/opening/ground-'+m.id+wet+'.png',{b,logical,actual}=await publicBytes(file);
    const entry={path:file,sha256:nativeRuntimeEditionSHA(b),bytes:b.length,kind:'image',key:'opening:ground:'+m.id+(wet?':wet':''),width:b.readUInt32BE(16),height:b.readUInt32BE(20)};
    images[entry.key]=entry;mediaPins[logical]={actual,sha256:entry.sha256,bytes:b.length};
  }
  const wordPictures={};
  // OpeningWordImage actually requests word-<id>.png, rather than the dictionary icon.
  // DOM diagrams are verified download entries with maps:[], never eager Phaser textures.
  for(const key of Object.keys(words)){
    const file='assets/opening/word-'+key+'.png',{b,logical,actual}=await publicBytes(file);
    assert.equal(b.readUInt32BE(0),0x89504e47);
    wordPictures[key]={path:file,sha256:nativeRuntimeEditionSHA(b),bytes:b.length,kind:'image',key:'nativeRuntimeEdition:word:'+key,width:b.readUInt32BE(16),height:b.readUInt32BE(20),maps:[]};
    mediaPins[logical]={actual,sha256:wordPictures[key].sha256,bytes:b.length};
  }
  const models={}, unresolvedMeanings=[];
  for(const [key,row]of Object.entries(rows)){
    const file='assets/opening/audio/'+row.file,{b,logical,actual}=await publicBytes(file),sha256=nativeRuntimeEditionSHA(b);
    if(row.sha256)assert.equal(sha256,row.sha256,'Audio byte guard: '+key);
    const meaning=words[key]?.en?{ar:words[key].ar,en:words[key].en,logical:'src/data/opening/learning.js',key}:((meaningsByID.get(key)?.ar===row.ar?meaningsByID.get(key):null)||meanings.get(row.ar));
    const letter=letterMeanings.get(key);const en=row.en||meaning?.en||letter?.en;if(!en)unresolvedMeanings.push(key);
    models[key]={id:key,wordPicture:wordPictures[key]||null,ar:row.ar,en:en||null,source:row.source||rowSources[key]+'#'+key,registeredRow:row,path:file,sha256,bytes:b.length,
      meaningSource:row.en?'registeredRow.en':meaning?.logical||letter?.logical||null,meaningKind:letter?'retained-letter-name':'retained-authored-meaning',letter:letter?.letter||null,supportWord:letter?.word||null,retainedMeaningArabic:meaning?.ar||row.ar,modelArabicPreserved:true};mediaPins[logical]={actual,sha256,bytes:b.length};
  }
  const maps={},packs={};
  const globals=['people','bread','bread-order','date-basket','souk-honey-order','carried-water','farm-village-carried-produce',...Object.keys(p.assets).filter(k=>k.startsWith('orchard-carried-')||k.startsWith('farm-workshops-held-'))].map(k=>'opening:'+k);
  // Exact older native projection effects in the guarded placements body, including cross-district returns.
  const mapExtras={datefarm:['sluice-open'],grovechannel:['sluice-open'],salmahome:['ring'],backlanes:['dough','oven']};
  for(const district of [...new Set(Object.values(p.maps).map(m=>m.districtId))]){
    const districtMaps=Object.values(p.maps).filter(m=>m.districtId===district),pictureKeys=new Set(globals),modelIds=new Set(),districtAuthors=authors.filter(a=>a.maps.some(id=>districtMaps.some(m=>m.id===id)));
    for(const m of districtMaps){for(const key of mapExtras[m.id]||[])pictureKeys.add('opening:'+key);for(const s of m.sprites)pictureKeys.add('opening:'+s.asset);for(const person of m.people)if(person.poseAsset)pictureKeys.add('opening:'+person.poseAsset);
      pictureKeys.add('opening:ground:'+m.id);if(images['opening:ground:'+m.id+':wet'])pictureKeys.add('opening:ground:'+m.id+':wet');
      const data=stable(m);for(const key of Object.keys(models))if(data.includes(JSON.stringify(key)))modelIds.add(key);}
    for(const a of districtAuthors){
      for(const file of [a.stem+'Places.js',a.stem+'Art.js',a.stem+'Lines.js',a.stem+'.js',a.stem+'Curriculum.js']){
        if(!await fs.stat(source('src/data/oasis/'+file)).catch(()=>null))continue;
        const module=await load('src/data/oasis/'+file), scoped=Object.fromEntries(Object.entries(module).filter(([key])=>!['NATIVE_WORDS','OASIS_WORDS','NATIVE_LETTERS'].includes(key))),data=stable(JSON.parse(JSON.stringify(scoped)));
        if(file.endsWith('Places.js')||file.endsWith('Art.js'))for(const asset of Object.keys(p.assets))if(data.includes(JSON.stringify(asset)))pictureKeys.add('opening:'+asset);
        for(const key of Object.keys(models))if(data.includes(JSON.stringify(key)))modelIds.add(key);
        if(data.includes(JSON.stringify('caUnderstood')))modelIds.add('mhUnderstood');
      }
      for(const key of bankIDs[a.stem+'AudioModels.json']||[])modelIds.add(key);
    }
    // Cover explicit dynamic/held keys from the actual projection source closure, not a second renderer.
    const initialAssets=districtMaps.flatMap(m=>m.sprites.map(s=>s.asset));
    const prefixes=new Set(initialAssets.filter(k=>k.includes('-')).map(k=>k.split('-').slice(0,k.startsWith('farm-')||k.startsWith('camp-')||k.startsWith('ridge-')||k.startsWith('coastal-')?2:1).join('-')+'-'));
    for(const asset of Object.keys(p.assets))if([...prefixes].some(prefix=>asset.startsWith(prefix)))pictureKeys.add('opening:'+asset);
    for(const d of integrationDefinitions.filter(d=>districtMaps.some(m=>Object.hasOwn(d.ids,m.id)))){pictureKeys.add('opening:table');for(const key of Object.keys(d.art))pictureKeys.add('opening:'+key);const binding=integrationBindings[d.id];assert(binding,'Exact authored integration bindings');for(const[key,row]of Object.entries(binding.clips)){const canonical=binding.canonicalReuses?.[key]?.canonicalAudioId||row.canonicalAudioId||key;assert(models[canonical],'Retained current model '+canonical);modelIds.add(canonical);}}
    const selectedModels=[...modelIds].filter(key=>models[key]?.en).sort();
    const assets=[...pictureKeys].sort().map(key=>{assert(images[key],'Missing picture '+key);return {...images[key],maps:['*']};});
    for(const key of selectedModels)if(wordPictures[key])assets.push(wordPictures[key]);
    const body={schema:1,id:district+':native',world:district.split(':')[0],district,maps:districtMaps.map(m=>m.id).sort(),sourceCohort,assets,models:[],bytes:assets.reduce((n,a)=>n+a.bytes,0),nativePeopleAtlas:atlas};
    const manifest={...body,version:nativeRuntimeEditionSHA(stable(body))};try{worldContentPacksValidate(manifest);}catch(error){throw Error(district+' images='+assets.length+': '+error.message);};packs[district]=manifest;
    for(const m of districtMaps)maps[m.id]={id:m.id,width:m.width,height:m.height,district,portals:m.interactions.filter(t=>t.warp),models:selectedModels};
  }
  sourceCohort=nativeRuntimeEditionSHA(stable(sourceHashes));for(const m of Object.values(packs)){m.sourceCohort=sourceCohort;const{version,...body}=m;m.version=nativeRuntimeEditionSHA(stable(body));}
  const edition={schema:1,id,sourceCohort,sourceHashes,maps,packs,models,atlas,
    selectionPolicy:'Picture-only district metadata. One canonical requested model is added to its own finite selection; no eager library media.',
    unresolvedMeanings,missingUnselectedPictures,sourceOnly:true,actualInstalledPacks:false};
  const dir=out+'/editions/'+id;await fs.mkdir(dir,{recursive:true});await fs.writeFile(dir+'/nativeRuntimeEdition.json',JSON.stringify(edition,null,2)+'\n');
  await fs.writeFile(dir+'/nativeRuntimeEdition-media-pins.json',JSON.stringify(mediaPins,null,2)+'\n');
  await fs.writeFile(dir+'/nativeRuntimeEdition-resolver.json',JSON.stringify(models,null,2)+'\n');
  // The logical project import is suitable only when this exact source edition is independently applied.
  await fs.writeFile(dir+'/NativeRuntimeEditionManifest.js',`import edition from './nativeRuntimeEdition.json' with {type:'json'};\nexport default edition;\n`);
  return {edition,mediaPins,graph:placements,graphFiles,applicationSHA256:context.applicationSHA256,unresolvedMeanings};
}
