import {WORDS} from '../opening/learning.js';import {CONTINUING_LIFE_TALK_WORDS} from './continuingLifeCurriculum.js';
export const CONTINUING_LIFE_CONTEXTS=Object.fromEntries(Object.entries(CONTINUING_LIFE_TALK_WORDS).map(([path,ids])=>[path,{ids,context:'Optional original '+path+' teaching; supported selection is not independent mastery or speaking evidence.'}]));
export const continuingLifeTeachingDefinition=id=>Object.values(CONTINUING_LIFE_TALK_WORDS).flat().includes(id)?WORDS[id]||null:null;
