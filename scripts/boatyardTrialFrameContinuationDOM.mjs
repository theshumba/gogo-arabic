// Synthetic React/Redux/JSDOM contracts. No browser, game profile or played parent.
import {JSDOM} from 'jsdom';
import React,{act,useEffect,useState,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Provider,useSelector,useDispatch} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import persistoidModule from 'redux-persist/lib/createPersistoid.js';
import {transform} from 'esbuild';
import fs from 'node:fs/promises';
import openingReducer,{hearOpeningWord,teachOpeningWord,startOpeningTrial,answerOpeningTrial,leaveOpeningTrial} from '../src/store/slices/openingSlice.js';
import {WORDS,openingProgress,wordModality} from '../src/data/opening/learning.js';
import {taughtOpeningDistractors} from '../src/data/opening/questionChoices.js';
import {NATIVE_TRIALS} from '../src/data/oasis/districtTrials.js';
import {COASTAL_BOATYARD_DISTRICT} from '../src/data/oasis/coastalBoatyardCurriculum.js';
const createPersistoid=persistoidModule.default||persistoidModule;
export const SYNTHETIC_TRIAL_ORDER=['baad','khayt','tarmim','nijara','qiyas','lawh','tul','sumk','najjar','shiraa','qumash','tasheeh','sijill','qabl','sham','mishbak','mafsil','watad','khashab','siyana'];
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export async function mountBoatyardTrialFrame({index=16,delayMilliseconds=75,profile='letters',modality='read'}={}){
 const dom=new JSDOM('<!doctype html><section role="dialog" aria-label="Opening moment"><div id="root"></div></section>',{url:'http://synthetic-trial-frame.invalid/',pretendToBeVisual:true,runScripts:'outside-only'}),saved=new Map();
 for(const [key,value] of Object.entries({window:dom.window,document:dom.window.document,navigator:dom.window.navigator,HTMLElement:dom.window.HTMLElement,IS_REACT_ACT_ENVIRONMENT:true})){saved.set(key,Object.getOwnPropertyDescriptor(globalThis,key));Object.defineProperty(globalThis,key,{value,configurable:true,writable:true});}
 // JSDOM has no layout engine. Only this synthetic fixture supplies a rectangle.
 dom.window.HTMLElement.prototype.getClientRects=function(){return this.hidden||this.style.display==='none'?[]:[{x:0,y:0,width:100,height:20}];};
 let opening=openingReducer(undefined,{type:'synthetic-init'}),at=Date.now()-120000;opening={...opening,profile};
 for(const id of COASTAL_BOATYARD_DISTRICT.words){opening=openingReducer(opening,hearOpeningWord({id,at}));opening=openingReducer(opening,teachOpeningWord({id,modality,at,context:'synthetic-contract'}));}
 opening={...opening,trial:{district:'coastalBoatyard',id:'synthetic-trial-epoch',words:[...SYNTHETIC_TRIAL_ORDER],index,status:'active',missed:[],startedAt:Date.now(),deadline:null}};
 const store=configureStore({reducer:{opening:openingReducer},preloadedState:{opening}}),actions=[];
 const oldDispatch=store.dispatch;store.dispatch=action=>{actions.push(structuredClone(action));return oldDispatch(action);};
 const lesson=await fs.readFile(new URL('../src/components/Opening/OpeningLesson.jsx',import.meta.url),'utf8'),district=await fs.readFile(new URL('../src/components/Opening/DistrictTrial.jsx',import.meta.url),'utf8');
 const start=lesson.indexOf('export const shuffled'),end=lesson.indexOf('export function OpeningWordLesson'),questionSource=lesson.slice(start,end).replaceAll('export const','const').replaceAll('export function','function'),districtSource=district.slice(district.indexOf('export default function')).replace('export default function','function');
 const compiled=await transform(questionSource+'\n'+districtSource,{loader:'jsx',format:'cjs',jsxFactory:'React.createElement',jsxFragment:'React.Fragment',define:{'import.meta.env.BASE_URL':'"/"'},sourcefile:'synthetic-real-DistrictTrial.jsx'});
 const factory=Function('React','useEffect','useState','useRef','useSelector','useDispatch','WORDS','styles','taughtOpeningDistractors','NATIVE_TRIALS','openingProgress','wordModality','startOpeningTrial','answerOpeningTrial','leaveOpeningTrial','IS_DEMO','DemoCheckActions','setDemoOpeningFact',compiled.code+'\nreturn DistrictTrial;'),Component=factory(React,useEffect,useState,useRef,useSelector,useDispatch,WORDS,{},taughtOpeningDistractors,NATIVE_TRIALS,openingProgress,wordModality,startOpeningTrial,answerOpeningTrial,leaveOpeningTrial,false,()=>null,()=>{throw Error('No demo action in a synthetic normal trial');});
 let pending=0;const storage={setItem:(key,bytes)=>new Promise(resolve=>{pending++;setTimeout(()=>{dom.window.localStorage.setItem(key,bytes);pending--;resolve();},delayMilliseconds);})},persistoid=createPersistoid({key:'gogo-arabic',whitelist:['opening'],storage});persistoid.update(store.getState());await persistoid.flush();
 const unsubscribe=store.subscribe(()=>persistoid.update(store.getState())),root=createRoot(dom.window.document.getElementById('root'));await act(()=>root.render(React.createElement(Provider,{store},React.createElement(Component,{district:'coastalBoatyard',audio:{play:()=>Promise.resolve()},onClose:()=>{throw Error('No synthetic automatic Close');}}))));
 const page={evaluate:async(fn,args)=>structuredClone(dom.window.eval('('+fn.toString()+')')(structuredClone(args))),waitForTimeout:sleep};
 function question(){return dom.window.document.querySelector('[data-opening-question]');}
 async function answerCurrent(){const q=question(),id=q.dataset.openingQuestion;if(modality==='listen'){const hear=[...q.querySelectorAll('button')].find(button=>button.textContent==='Hear the question');await act(async()=>{hear.click();await Promise.resolve();});}await act(()=>q.querySelector('[data-opening-choice="'+id+'"]').click());const button=[...question().querySelectorAll('button')].find(button=>button.textContent==='Continue');await act(()=>button.click());}
 const replacePersisted=patch=>{const s=JSON.parse(dom.window.localStorage.getItem('persist:gogo-arabic')),o=JSON.parse(s.opening);patch(o);s.opening=JSON.stringify(o);dom.window.localStorage.setItem('persist:gogo-arabic',JSON.stringify(s));};
 return {dom,page,store,actions,question,answerCurrent,replacePersisted,synthetic:true,close:async()=>{unsubscribe();await persistoid.flush();while(pending)await sleep(5);await act(()=>root.unmount());dom.window.close();for(const [key,descriptor] of saved){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}}};
}
export async function originalBoatyardPersistedQuestion(page,{timeoutMilliseconds=150}={}){
 const o=await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('persist:gogo-arabic')||'{}').opening||'{}')),id=o.trial.words[o.trial.index],started=performance.now();
 // Exact old caller semantics: capture persisted id once, then wait for that id.
 while(performance.now()-started<timeoutMilliseconds){if(await page.evaluate(id=>Boolean(document.querySelector('[data-opening-question="'+id+'"]')),id))return {trial:o.trial,question:{id}};await page.waitForTimeout(10);}
 throw Error('Original persisted-question wait timed out for '+id);
}
