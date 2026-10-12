// Only the faulty await span and explicit outer-plan adaptation may change.
import assert from 'node:assert/strict';
export function nativeLifecycleAwaitObserveRecipe(original){
 const before=" // The callback remains one actual page read. The fixture and browser execute this same source.\n const value=await page.waitForFunction(read,{baseURL:new URL(baseURL).href,requireComplete:true},{timeout:60000,polling:100});\n try{return await value.jsonValue();}finally{await value.dispose();}";
 const after=" // Each asynchronous registration read must resolve before truthiness is tested.\n return nativeLifecycleAwaitPoll(page,read,{baseURL:new URL(baseURL).href,requireComplete:true});";
 assert.equal(original.split(before).length,2);const prefix="import {nativeLifecycleAwaitPoll} from './nativeLifecycleAwaitPoll.mjs';\n";
 return {candidate:prefix+original.replace(before,after),edits:[{before:'',after:prefix,label:'Import the real bounded asynchronous read waiter'},{before,after,label:'Await each asynchronous read, retaining false as not ready'}]};
}
export function nativeLifecycleAwaitEntryRecipe(original){
 const before="const config=JSON.parse(planBytes);assert.equal(config.rootSerialLaunchAuthorized,true);",after="const declaredConfig=JSON.parse(planBytes),config=await nativeLifecycleAwaitInnerConfig(declaredConfig);assert.equal(config.rootSerialLaunchAuthorized,true);";
 const oldPrefix="plan?.startsWith('.local/nativeRestoreIntegration/root-plans/')||plan?.startsWith('.local/nativeUpdateSettlement/root-plans/')",newPrefix=oldPrefix+"||plan?.startsWith('.local/nativeLifecycleAwait/root-plans/')";
 assert.equal(original.split(before).length,2);assert.equal(original.split(oldPrefix).length,2);const prefix="import {nativeLifecycleAwaitInnerConfig} from './nativeLifecycleAwaitPrepare.mjs';\n";
 return {candidate:prefix+original.replace(before,after).replace(oldPrefix,newPrefix),edits:[{before:'',after:prefix,label:'Import the separate exact outer declaration guard'},{before:oldPrefix,after:newPrefix,label:'Add only the guarded lifecycle plan namespace'},{before,after,label:'Keep the frozen inner config, carrying the new effective Observe declaration outside it'}]};
}
