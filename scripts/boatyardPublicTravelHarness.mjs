// Source and DOM fixtures only. No game, browser, external requests or positive parent.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {JSDOM} from 'jsdom';
import {transform} from 'esbuild';
import {OPENING_PLACEMENTS} from '../src/data/opening/placements.js';
import {NATIVE_LETTERS as LETTERS,nativeLetterFor as letterFor} from '../src/data/oasis/roadCurriculum.js';
import {coastalBoatyardAvailable} from '../src/data/oasis/coastalBoatyardCommands.js';
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
export async function boatyardPublicTravelActualOptions(sourceFile,originalFile){
 const source=await fs.readFile(sourceFile,'utf8'),line=source.split('\n').find(row=>row.startsWith('const names = '));assert(line);
 const vars=[...line.matchAll(/\.\.\.([A-Z][A-Z0-9_]+)/g)].map(match=>match[1]),bindings=new Map();
 for(const match of source.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]/g))for(const text of match[1].split(',')){const [exported,local]=text.trim().split(/\s+as\s+/);bindings.set(local||exported,{exported,specifier:match[2]});}
 const values=[];for(const variable of vars){const binding=bindings.get(variable);assert(binding,variable);const module=await import(pathToFileURL(path.resolve(path.dirname(originalFile),binding.specifier)).href);assert(module[binding.exported],variable);values.push(module[binding.exported]);}
 const names=Function(...vars,line+'\nreturn names;')(...values);
 const select=source.split('\n').find(row=>row.includes('<label>Opening place <select'));assert(select);const jsx=select.slice(select.indexOf('<label>'),select.lastIndexOf('</label>')+8);
 const compiled=await transform('const ActualSelect=()=>('+jsx+');',{loader:'jsx',format:'esm'}),Component=Function('React','names','destination','setDestination',compiled.code+'\nreturn ActualSelect;')(React,names,'bedroom',()=>{});
 const dom=new JSDOM(renderToStaticMarkup(React.createElement(Component)));const options=Object.fromEntries([...dom.window.document.querySelector('select').options].map(option=>[option.value,option.textContent]));dom.window.close();return options;
}
export async function boatyardPublicTravelFixture(start){
 let map=start;const events=[];
 const scene=await fs.readFile('src/game/scenes/OpeningScene.js','utf8'),startAt=scene.indexOf('  portal(target) {'),end=scene.indexOf('\n  tap(',startAt);assert(startAt>0&&end>startAt);
 const body=scene.slice(startAt+'  portal(target) {'.length,end).trim().slice(0,-1),root={demo:{profile:'reader',completedChecks:{},opening:{map}},oasisJourney:{},opening:undefined};
 const createPortal=Function('IS_DEMO','store','EventBus','EVENTS','LETTERS','letterFor','coastalBoatyardAvailable','nextOpeningLetter','return function(target){'+body+'};');
 const enter=(to,position)=>{events.push({kind:'portal',from:map,to,position});map=to;root.demo.opening.map=to;};
 const demoPortal=createPortal(true,{getState:()=>root},{emit(){throw Error('Unexpected source-fixture demo portal dialog');}},{},LETTERS,letterFor,coastalBoatyardAvailable,()=>null);
 const approach=async(id,person=false,warp=false)=>{
  if(!warp){events.push({kind:'target',map,id,person});return;}
  const target=OPENING_PLACEMENTS.maps[map].interactions.find(target=>target.id===id);assert(target?.warp&&!target.requiresIntegration);demoPortal.call({map:{id:map},enter},target);
 };
 const helper=await fs.readFile('.local/guidedBoatyard/preparation5/candidates/scripts/coastalBoatyardBrowserHelpers.mjs','utf8'),a=helper.indexOf(' async function walkTo(destination)'),b=helper.indexOf('\n async function finishWord',a);assert(a>0&&b>a);
 const opening=async()=>({map,position:{x:0,y:0},profile:'reader'}),walkTo=Function('OPENING_PLACEMENTS','opening','approach','return '+helper.slice(a,b)+';')(OPENING_PLACEMENTS,opening,approach);
 const world={travel:async target=>{assert(!target.startsWith('coastalBoatyard'),'Missing existing public dropdown option '+target);events.push({kind:'dropdown',to:target});map=target;root.demo.opening.map=target;}};
 const h={opening,state:async()=>root,walkTo,ready:async target=>assert.equal(map,target),approach,dialog:()=>({waitFor:async()=>{}})};
 return {world,h,events,current:()=>map,createPortal,root,enter};
}
export async function boatyardPublicTravelSourceAt(sourceFile,fixture,travel){
 const source=await fs.readFile(sourceFile,'utf8'),line=source.split('\n').find(row=>row.startsWith(' async function at(map,id,person=false)'));assert(line);
 return Function('close','h','world','boatyardPublicTravel','return '+line+';')(async()=>{},fixture.h,fixture.world,travel);
}
export async function boatyardPublicTravelSourceRecovery(sourceFile,fixture,travel){
 const source=await fs.readFile(sourceFile,'utf8'),statements=[...source.matchAll(/await (?:publicWorld\.travel\('coastalBoatyardGate'\)|boatyardPublicTravel\(publicWorld,demo,'coastalBoatyardGate'\));/g)].map(match=>match[0]);assert.equal(statements.length,2);
 for(const statement of statements)await AsyncFunction('publicWorld','demo','boatyardPublicTravel',statement)(fixture.world,fixture.h,travel);
}
