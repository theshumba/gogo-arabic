import {WORLD_ACCESS_LIMITS} from './worldAccessInput.js';
// Caller installs at the one existing native input boundary. No second movement tick or route command.
export function worldAccessSceneSample(scene,input,at,delta){const sample=input.sample(at);if(sample.blocked){scene.walker.path=[];scene.nextInteraction=null;return {...sample,delta:0};}return {...sample,delta:Math.min(WORLD_ACCESS_LIMITS.frameMs,Math.max(0,Number.isFinite(delta)?delta:0))};}
export function worldAccessLook(scene,input){if(!scene.walker||scene.walker.motion||scene.walker.path.length||scene.frozen||scene.loadFailed||input.mode()!=='world')return false;scene.talk();return true;}
export function bindWorldAccessScene(scene,input){const poll=at=>input.poll(scene.input?.gamepad?.getAll?.()||[],at),shutdown=()=>{scene.events.off('preupdate',poll);scene.events.off('shutdown',shutdown);input.clear();};scene.events.on('preupdate',poll);scene.events.once('shutdown',shutdown);return {destroy:shutdown};}
