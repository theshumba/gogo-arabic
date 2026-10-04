import assert from 'node:assert/strict';
const base=process.env.LANTERN_URL||'http://127.0.0.1:3166/';
const paths=['','game.js','world.js','movement.js','style.css','vendor/three.module.js','vendor/three.core.js','vendor/addons/utils/BufferGeometryUtils.js','ambience/birds-daytime.mp3','ambience/fountain-water.ogg'];
for(const path of paths){const r=await fetch(new URL(path,base));assert.equal(r.status,200,path);const b=await r.arrayBuffer();assert.ok(b.byteLength>0,path);if(path.endsWith('.js'))assert.match(r.headers.get('content-type'),/javascript/);console.log(`${path||'index.html'}: ${b.byteLength} bytes`);}
const escaped=await fetch(new URL('/vendor/%2e%2e%2f%2e%2e%2fAGENTS.md',base));assert.equal(escaped.status,404);console.log('Runtime modules, assets and server boundary passed.');
