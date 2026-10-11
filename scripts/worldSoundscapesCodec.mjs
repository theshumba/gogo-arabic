// Exact native backup codec, private mode and storage doubles, no browser/slot writes.
import fs from'node:fs/promises';import{createHash}from'node:crypto';import{pathToFileURL}from'node:url';import assert from'node:assert/strict';
import{validateWorldSoundscapesPreferences}from'../src/data/opening/worldSoundscapesPreferences.js';
const sha=b=>createHash('sha256').update(b).digest('hex');
export async function worldSoundscapesCodec(mode='normal'){
 assert(['normal','demo'].includes(mode));const file='src/services/saveManager.js',bytes=await fs.readFile(file);let source=bytes.toString();const anchor="import { gameStorage, PLAY_MODE } from './playMode.js';";assert.equal(source.split(anchor).length,2);
 source=source.replace(anchor,`const PLAY_MODE=${JSON.stringify(mode)};const gameStorage={getItem(){return null;},setItem(){throw Error('Private codec fixtures never write slots');},removeItem(){throw Error('Private codec fixtures never remove slots');}};`);
 source=source.replace(/from '(\.\.\/data\/[^']+)';/g,(_,p)=>'from '+JSON.stringify(pathToFileURL(process.cwd()+'/src/services/'+p).href)+';');
 const out='.local/worldSoundscapes/codec/'+mode+'.mjs';await fs.mkdir('.local/worldSoundscapes/codec',{recursive:true});await fs.writeFile(out,source);const module=await import(pathToFileURL(process.cwd()+'/'+out).href);
 return{module,sourceSHA256:sha(bytes),candidateSHA256:sha(source),mode,readBackup(text){const save=module.readBackup(text);validateWorldSoundscapesPreferences(save.data.worldSoundscapes);if(mode==='demo')validateWorldSoundscapesPreferences(save.data.demo?.worldSoundscapes);return save;},fixtureStorage:true};
}
if(process.argv[1]?.endsWith('/worldSoundscapesCodec.mjs')){
 const rows=[];for(const mode of['normal','demo']){const c=await worldSoundscapesCodec(mode),preferences={version:1,enabled:true,reduced:true,level:.25},state={worldSoundscapes:preferences,words:{retained:['مَاءٌ']},letters:{retained:['م']},opening:{pages:['source-fixture-only'],history:[{fixture:true} ]},demo:{worldSoundscapes:{...preferences,level:.75},fixture:true}};
 const text=c.module.buildBackup(state),back=c.readBackup(text);assert.deepEqual(back.data,state);const bad=c.module.buildBackup({...state,worldSoundscapes:{...preferences,enabled:'true'}});assert.throws(()=>c.readBackup(bad));assert.throws(()=>c.readBackup(c.module.buildBackup({...state,worldSoundscapes:{...preferences,voiceCount:1}})));const other=JSON.parse(text);other.mode=mode==='normal'?'demo':'normal';assert.throws(()=>c.readBackup(JSON.stringify(other)),/other play mode/);
 if(mode==='demo')assert.throws(()=>c.readBackup(c.module.buildBackup({...state,demo:{...state.demo,worldSoundscapes:{...preferences,level:2}}})));
 rows.push({mode,actualNativeCodec:true,roundTripExact:true,corruptPreferencesRejected:true,crossModeRejected:true,sourceSHA256:c.sourceSHA256,candidateSHA256:c.candidateSHA256,backupSHA256:sha(text),fixtureStorage:true,actualPlayerBackup:false});}
 const receipt={fixturesOnly:true,rows,noBrowser:true,noPlayback:true};await fs.writeFile('.local/worldSoundscapes/codec-evidence.json',JSON.stringify(receipt,null,2));console.log(receipt);
}
