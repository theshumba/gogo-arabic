import {professionDepthRestore} from './professionDepthSave.js';
import {PROFESSION_DEPTH_STARTERS} from './professionDepthRecipeCandidates.js';
import {configureStore} from '@reduxjs/toolkit';
import nativeOpening from '../../store/slices/openingSlice.js';
import nativeCrafting from '../../store/slices/craftingSlice.js';
import {freshProfessionDepth,validateProfessionDepth} from './professionDepthState.js';
import {professionDepthApply,professionDepthFishCue,professionDepthExpected,professionDepthWordReady} from './professionDepthCommands.js';
import {professionDepthNear} from './professionDepthPhysical.js';
import {wordModality} from '../opening/learning.js';
export function professionDepthReduce(root,action,{mode='normal',models,readBackup}={}){
 if(action.type==='professionDepth/restore'){if(action.payload.mode!==mode)return root;try{if(typeof readBackup!=='function'||typeof action.payload.text!=='string')return root;const restored=professionDepthRestore(action.payload.text,readBackup,{mode}),leaf=validateProfessionDepth(restored.professionDepth,{mode});return {...restored,professionDepth:leaf};}catch{return root;}}
 if(action.type==='professionDepth/reset'){if(mode!=='demo')return root;return {...root,professionDepth:freshProfessionDepth('demo',root.professionDepth.profile)};}
 if(!['professionDepth/command','professionDepth/fish-cue','professionDepth/enrol'].includes(action.type))return root;
 const leaf=root.professionDepth,command=action.payload.command,physical=action.payload.physical;if(!command||!leaf.paths[command.path])return root;
 const expected=professionDepthExpected(leaf,command.path),modality=expected?wordModality(root.opening,expected.word):'listen';
 if(action.type==='professionDepth/fish-cue'){if(!professionDepthNear(leaf,command,{root,physical}))return root;const next=professionDepthFishCue(leaf,command.path,command.revision);return next===leaf?root:{...root,professionDepth:next};}
 if(action.type==='professionDepth/enrol'){if(mode!=='normal'||leaf.paths[command.path].index!==0||leaf.paths[command.path].phase!=='request'||root.crafting.professions[command.path]||command.revision!==leaf.revision||!professionDepthNear(leaf,command,{root,physical})||command.answer!==expected.answer||!professionDepthWordReady(root,expected.word,modality)||!models?.consume(expected.model))return root;return {...root,crafting:nativeCrafting(root.crafting,{type:'crafting/learnProfession',payload:{professionId:command.path}}),professionDepth:{...leaf,revision:leaf.revision+1}};}
 const receipt=mode==='demo'||command.type==='next'?null:models?.consume(expected?.model),result=professionDepthApply(leaf,command,{root,mode,physical,now:action.payload.at,modality,modelEnded:Boolean(receipt),modelWord:receipt?.word});
 if(result.state===leaf)return root;const earned=mode==='normal'&&result.state.paths[command.path].receipts.length>leaf.paths[command.path].receipts.length;let crafting=root.crafting;if(earned){crafting=nativeCrafting(crafting,{type:'crafting/addProfessionXP',payload:{professionId:command.path,xp:leaf.paths[command.path].index===0?100:25}});if(leaf.paths[command.path].index===0)crafting=nativeCrafting(crafting,{type:'crafting/unlockRecipe',payload:{professionId:command.path,recipeId:PROFESSION_DEPTH_STARTERS[command.path]}});}return {...root,professionDepth:result.state,...(earned?{crafting}:{})};
}
export function createProfessionDepthStore(seed,{mode='normal',models,readBackup}={}){const preloadedState={...seed,professionDepth:seed.professionDepth||freshProfessionDepth(mode,seed.opening?.profile||'beginner')};validateProfessionDepth(preloadedState.professionDepth,{mode});return configureStore({preloadedState,reducer(root=preloadedState,action){const next=professionDepthReduce(root,action,{mode,models,readBackup});if(next!==root||action.type.startsWith('professionDepth/'))return next;return {...root,opening:nativeOpening(root.opening,action),crafting:nativeCrafting(root.crafting,action)};},middleware:get=>get({serializableCheck:false,immutableCheck:false})});}
