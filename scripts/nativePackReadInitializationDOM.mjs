// Mounted installed React/JSDOM source contracts, with synthetic storage and no game state.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {registerHooks} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {transformSync} from 'esbuild';
import {JSDOM} from 'jsdom';
import React,{act} from 'react';
import {createRoot} from 'react-dom/client';
export const ROOT=path.resolve(import.meta.dirname,'..'),NS='.local/nativePackReadInitialization';
export const PRODUCT='src/components/Opening/WorldContentPacksConnectedDownload.jsx';
export const sha=b=>createHash('sha256').update(b).digest('hex');
export function deferred(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return{promise,resolve,reject};}
export async function component(phase){
 assert(['before','after'].includes(phase));const inputs=JSON.parse(fs.readFileSync(path.join(ROOT,NS,'source-inputs.json'))),before=fs.readFileSync(path.join(ROOT,PRODUCT));assert.equal(sha(before),inputs.originalProduct.sha256);
 const candidate=phase==='before'?before:fs.readFileSync(path.join(ROOT,NS,'candidate',PRODUCT));
 const loaded=[],hook=registerHooks({load(url,context,next){if(!url.startsWith('file:'))return next(url,context);const file=fileURLToPath(url.split('?')[0]);if(!file.startsWith(path.join(ROOT,'src/components/Opening')+path.sep)||!file.endsWith('.jsx'))return next(url,context);const source=file===path.join(ROOT,PRODUCT)?candidate:fs.readFileSync(file);loaded.push({file:path.relative(ROOT,file),sha256:sha(source),sourceFixtureOnly:true});return{format:'module',source:transformSync(source.toString(),{loader:'jsx',format:'esm',jsx:'automatic',target:'es2022'}).code,shortCircuit:true};}});
 try{return{Component:(await import(pathToFileURL(path.join(ROOT,PRODUCT)).href+'?read-init-'+phase)).default,loaded,sourceSHA256:sha(candidate)};}finally{hook.deregister();}
}
export async function mount(Component,{manifest,storage,onContinue=()=>{},onBackUp=()=>{},onImport=()=>{}}){
 const dom=new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>',{url:'http://127.0.0.1/read-initialization-source-fixture/'}),saved=new Map();
 for(const [key,value] of Object.entries({window:dom.window,document:dom.window.document,navigator:dom.window.navigator,HTMLElement:dom.window.HTMLElement,IS_REACT_ACT_ENVIRONMENT:true})){saved.set(key,Object.getOwnPropertyDescriptor(globalThis,key));Object.defineProperty(globalThis,key,{value,configurable:true,writable:true});}
 const root=createRoot(dom.window.document.getElementById('root')),props={manifest,storage,baseURL:'http://127.0.0.1/',onContinue,onBackUp,onImport};
 await act(async()=>root.render(React.createElement(Component,props)));
 let unmounted=false;
 return{dom,root,props,buttons:()=>[...dom.window.document.querySelectorAll('button')].map(e=>e.textContent.trim()),text:()=>dom.window.document.body.textContent,render:async next=>{Object.assign(props,next);await act(async()=>root.render(React.createElement(Component,props)));},unmount:async()=>{if(!unmounted){await act(async()=>root.unmount());unmounted=true;}},close:async()=>{if(!unmounted)await act(async()=>root.unmount());dom.window.close();for(const [key,descriptor] of saved){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}}};
}
export function storage(gates){let reads=0,writes=0;return{storage:{read(){return gates[reads++].promise;},atomic(){writes++;throw Error('No pack or learning writes belong to a read fixture');}},get reads(){return reads;},get writes(){return writes;}};}
export {React,act};
