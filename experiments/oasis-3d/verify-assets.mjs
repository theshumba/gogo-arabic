import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(fileURLToPath(import.meta.url)),seen=new Set();
function check(file){if(seen.has(file))return;seen.add(file);if(!existsSync(file))throw Error('Missing module: '+file);const text=readFileSync(file,'utf8');for(const match of text.matchAll(/^(?:import|export)\s[^;]*?\bfrom\s*['"]([^'"]+)['"]/gm)){const name=match[1];check(name==='three'?resolve(root,'vendor/three.module.js'):name.startsWith('three/addons/')?resolve(root,'vendor/addons',name.slice(13)):resolve(dirname(file),name));}}
check(resolve(root,'game.js'));
for(const name of ['world.glb','world.json','fountain-water.ogg','birds-daytime.mp3'])if(!existsSync(resolve(root,'assets',name)))throw Error('Missing asset: '+name);
const glb=readFileSync(resolve(root,'assets/world.glb'));if(glb.toString('ascii',0,4)!=='glTF')throw Error('Invalid GLB');
const metadata=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)));for(const b of metadata.buffers||[])if(b.uri&&!b.uri.startsWith('data:'))throw Error('Unexpected external GLB resource: '+b.uri);
console.log(`Verified ${seen.size} linked modules and all runtime assets; ${metadata.meshes.length} GLB meshes.`);
