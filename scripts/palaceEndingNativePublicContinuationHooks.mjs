// Synchronous installed Node hook interface. Only exact declared local data and three helpers are routed.
import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {fileURLToPath,pathToFileURL} from 'node:url';
import {sha} from './palaceEndingNativePublicContinuationCore.mjs';
export function endingNativeHooks({root,baseSourceRoot,sourceRows,indexHashes,parentHashes,auxiliarySources,overrides,actualOverrides,dataInputs,retainedHelpers=[],actualHelperLoads=[]}){
 const rows=new Map(sourceRows.map(r=>[r.file,r])),reverse=new Map(sourceRows.map(r=>[path.resolve(root,r.path),r.file])),base=path.resolve(root,baseSourceRoot),overlay=new Map(overrides.map(r=>[pathToFileURL(path.resolve(root,r.file)).href,r])),auxiliary=new Map(auxiliarySources.map(r=>[r.file,r]));
 const helpers=new Map(retainedHelpers.map(r=>[path.resolve(root,r.path),r]));
 const logical=file=>reverse.get(file)||(file.startsWith(base+path.sep)?path.relative(base,file):file.startsWith(path.resolve(root,'src')+path.sep)?path.relative(root,file):auxiliary.has(path.relative(root,file))?path.relative(root,file):null);
 function source(key){const row=rows.get(key),aux=auxiliary.get(key);return{file:path.resolve(root,row?.path||aux?.path||path.join(baseSourceRoot,key)),expected:row?.sha256||aux?.sha256||indexHashes[key]||parentHashes[key]};}
 return{resolve(specifier,context,next){
  const parent=context.parentURL?.startsWith('file:')?new URL(context.parentURL):null,own=parent?logical(fileURLToPath(parent)):null;let mode=parent?.searchParams.get('ending-native-definition-mode'),key;
  if(specifier.startsWith('.')&&own)key=path.posix.normalize(path.posix.join(path.posix.dirname(own),specifier));
  else if(specifier.startsWith('.')&&parent)key=logical(path.resolve(path.dirname(fileURLToPath(parent)),specifier));
  else if(specifier.startsWith('file:')){const u=new URL(specifier);key=logical(fileURLToPath(u));mode=u.searchParams.get('ending-native-definition-mode')||mode;}
  if(!key){const resolved=next(specifier,context);if(!resolved.url.startsWith('file:'))return resolved;const u=new URL(resolved.url);key=logical(fileURLToPath(u));mode=u.searchParams.get('ending-native-definition-mode')||mode;if(!key)return resolved;}
  assert(!path.isAbsolute(key)&&!key.split(/[\\/]/).includes('..'),'Data dependency stays inside its declared source');const s=source(key);assert(s.expected,'Missing exact native data input '+key);const stat=fs.lstatSync(s.file);assert(stat.isFile()&&!stat.isSymbolicLink());assert.equal(fs.realpathSync(s.file),s.file);const url=pathToFileURL(s.file);if(mode){assert(['normal','demo'].includes(mode));url.searchParams.set('ending-native-definition-mode',mode);}return{url:url.href,shortCircuit:true};
 },load(url,context,next){
  const u=new URL(url);if(u.protocol!=='file:')return next(url,context);const file=fileURLToPath(u),override=overlay.get(pathToFileURL(file).href);
  if(override){const original=fs.readFileSync(path.resolve(root,override.canonical.path)),loaded=fs.readFileSync(path.resolve(root,override.loaded.path));assert.equal(sha(original),override.canonical.sha256);assert.equal(sha(loaded),override.loaded.sha256);assert(!actualOverrides.some(r=>r.file===override.file),'A canonical helper is loaded once');actualOverrides.push(override);return{format:'module',source:loaded.toString(),shortCircuit:true};}
  const retained=helpers.get(file);if(retained){assert.equal(sha(fs.readFileSync(file)),retained.sha256);actualHelperLoads.push({...retained,actualUnchangedModuleLoad:true});}
  const key=logical(file);if(!key)return next(url,context);const s=source(key),b=fs.readFileSync(file);assert.equal(sha(b),s.expected,'Exact compiled data dependency '+key);const mode=u.searchParams.get('ending-native-definition-mode');let effective=b.toString();
  if(key==='src/services/playMode.js'&&mode){assert(['normal','demo'].includes(mode));const before="if (typeof window === 'undefined') return 'normal';",after="if (typeof window === 'undefined') return '"+mode+"';";assert.equal(effective.split(before).length,2);effective=effective.replace(before,after);}
  dataInputs.push({file:key,path:path.relative(root,file),beforeSHA256:sha(b),effectiveSHA256:sha(Buffer.from(effective)),nodeDefinitionMode:mode||null,browserSourceUnchanged:true});
  if(key==='src/services/playMode.js'&&mode)return{format:'module',source:effective,shortCircuit:true};return next(url,context);
 }};
}
