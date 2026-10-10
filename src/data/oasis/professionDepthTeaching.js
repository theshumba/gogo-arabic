import {PROFESSION_DEPTH_WORDS,PROFESSION_DEPTH_PATHS} from './professionDepthDefinitions.js';
import {wordModality} from '../opening/learning.js';
export const PROFESSION_DEPTH_NEW_WORDS=[];
export function professionDepthTeachingWord(id){return PROFESSION_DEPTH_WORDS[id]||null;}
export function professionDepthUsedWordIds(id,question,challenge){return [...new Set([question.word,...(challenge?.samples||[]).filter(x=>PROFESSION_DEPTH_WORDS[x])])];}
export function professionDepthMissingTeaching(root,id,ids){if(!PROFESSION_DEPTH_PATHS[id])return ids;return ids.filter(word=>{const w=root.opening?.words?.[word],m=wordModality(root.opening,word),r=w?.modalities?.[m];return !(w?.taughtAt&&r?.taughtAt&&r.independent>0&&r.delayedRecallAt&&r.lastCorrect&&r.card?.reps>0&&r.card?.stability>0);});}
// The native lesson/review remains authoritative. This adapter awards no taught evidence,
// letters, strength, FSRS attempts, trial answers, campaign words or spoken assessment.
