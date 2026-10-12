// Synthetic local DOM contracts using installed React19/JSDOM25, not game/player evidence.
import {JSDOM} from 'jsdom';import React,{act,useState,useRef,useEffect} from 'react';import {createRoot} from 'react-dom/client';import {transform} from 'esbuild';
import {WORDS,freshOpeningLearning} from '../src/data/opening/learning.js';
import {taughtOpeningDistractors} from '../src/data/opening/questionChoices.js';
export async function reviewInputProtectionQuestion(source){
 const shuffled=source.slice(source.indexOf('export const shuffled'),source.indexOf('export function OpeningWordImage')).replace('export const','const'),image=source.slice(source.indexOf('export function OpeningWordImage'),source.indexOf('export function OpeningQuestion')).replace('export function','function'),question=source.slice(source.indexOf('export function OpeningQuestion'),source.indexOf('export function OpeningWordLesson')).replace('export function','function');
 const compiled=await transform(shuffled+'\n'+image+'\n'+question,{loader:'jsx',format:'cjs',jsxFactory:'React.createElement',jsxFragment:'React.Fragment',define:{'import.meta.env.BASE_URL':'"/"'},sourcefile:'synthetic-question-contract.jsx'});
 const opening=freshOpeningLearning();for(const id of ['qarib','bab','bayt'])opening.words[id]={taughtAt:Date.now()-60000,modalities:{read:{taughtAt:Date.now()-60000}}};const actions=[];
 const factory=Function('React','useState','useRef','useEffect','useDispatch','useSelector','WORDS','styles','taughtOpeningDistractors','answerOpeningWord','REVIEW_ANSWER_READY_MS',compiled.code+'\nreturn OpeningQuestion;');
 return{Component:factory(React,useState,useRef,useEffect,()=>value=>actions.push(value),fn=>fn({opening}),WORDS,{},taughtOpeningDistractors,result=>({type:'synthetic-opening-answer',payload:result}),500),actions,opening};
}
export async function reviewInputProtectionMount(Component,props){
 const dom=new JSDOM('<!doctype html><div id="root"></div>',{url:'http://synthetic-review-input.invalid/',pretendToBeVisual:true}),saved=new Map();for(const [key,value] of Object.entries({window:dom.window,document:dom.window.document,navigator:dom.window.navigator,HTMLElement:dom.window.HTMLElement,IS_REACT_ACT_ENVIRONMENT:true})){saved.set(key,Object.getOwnPropertyDescriptor(globalThis,key));Object.defineProperty(globalThis,key,{value,configurable:true,writable:true});}
 const root=createRoot(dom.window.document.getElementById('root'));await act(()=>root.render(React.createElement(Component,props)));
 return{dom,root,act,close:async()=>{await act(()=>root.unmount());dom.window.close();for(const [key,descriptor] of saved){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}}};
}
