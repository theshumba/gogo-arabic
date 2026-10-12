import {createWorldAccessBindings} from '../game/systems/worldAccessBindings.js';
import {worldAccessTrap} from '../game/systems/worldAccessFocus.js';import {worldAccessEditing} from '../game/systems/worldAccessDOM.js';
export function worldAccessIntegrationCancel(scene,input){input.clear();scene.input?.keyboard?.resetKeys?.();if(scene.walker)scene.walker.path=[];scene.nextInteraction=null;}
// One frozen input owner, with complete cancellation for native streaming and existing dialog changes.
export function createWorldAccessIntegrationLifecycle({scene,world,getState,doc=globalThis.document,win=globalThis.window,onCancel,status=()=>{},clock}){
 let currentDialog=null,restore=null,closed=false;const dialog=()=>[...world.querySelectorAll('[role="dialog"]')].filter(e=>!e.closest('[hidden],[inert],[aria-hidden="true"]')).at(-1)||null;
 const sync=()=>{if(closed)return;const next=dialog();if(next!==currentDialog){restore?.();currentDialog=next;worldAccessIntegrationCancel(scene,binding.input);restore=next&&!next.closest('[data-world-access-managed]')?worldAccessTrap(next,{doc,onCancel}):null;}};
 const binding=createWorldAccessBindings({scene,world,dialog,getState:()=>{const root=getState();return scene.worldStreamingBusy||scene.worldStreamingDisposed?{...root,time:{...root.time,isPaused:true}}:root;},doc,win,onCancel,status,clock});
 const observer=typeof MutationObserver==='function'?new MutationObserver(sync):null;observer?.observe(world,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','inert','aria-hidden']});sync();
 const pointer=e=>{if(e.target?.tagName==='CANVAS'&&!dialog()){world.focus();binding.input.clear();}};world.addEventListener('pointerdown',pointer,true);
 const leave=()=>worldAccessIntegrationCancel(scene,binding.input),focus=e=>{if(!world.contains(e.target)||worldAccessEditing(e.target))leave();};win.addEventListener('pagehide',leave);win.addEventListener('blur',leave);doc.addEventListener('visibilitychange',leave);doc.addEventListener('focusin',focus);
 const destroy=()=>{if(closed)return;closed=true;observer?.disconnect();restore?.();restore=null;world.removeEventListener('pointerdown',pointer,true);win.removeEventListener('pagehide',leave);win.removeEventListener('blur',leave);doc.removeEventListener('visibilitychange',leave);doc.removeEventListener('focusin',focus);leave();scene.events.off('shutdown',destroy);binding.destroy();};scene.events.once('shutdown',destroy);return{input:binding.input,sync,destroy};
}
