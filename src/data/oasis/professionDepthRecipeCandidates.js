import {RECIPES} from '../recipes.js';import {NPC_PROFESSION_TEACHING} from '../npcProfessionTeaching.js';
export const PROFESSION_DEPTH_STARTERS={calligrapher:'calligraphy_basic_scroll',cook:'cook_flat_bread',blacksmith:'smith_iron_ingot',herbalist:'herbalist_chamomile_bundle',weaver:'weaver_simple_kufi',builder:'builder_bricks'};
for(const[id,recipe]of Object.entries(PROFESSION_DEPTH_STARTERS))if(RECIPES[recipe]?.professionId!==id||RECIPES[recipe].minLevel!==1)throw Error('Changed canonical profession starter '+id);
export const PROFESSION_DEPTH_MISSING_INTRO_REFERENCES=Object.entries(NPC_PROFESSION_TEACHING).flatMap(([npc,row])=>row.introRecipes.filter(recipe=>!RECIPES[recipe]).map(recipe=>({npc,professionId:row.professionId,missingRecipe:recipe})));
// These are explicit substitute introductory recipe candidates, not semantic aliases
// claiming that a chamomile bundle is an existing tea or that bricks are stone blocks.
export function professionDepthIntroCandidates(){return Object.fromEntries(Object.entries(NPC_PROFESSION_TEACHING).map(([npc,row])=>[npc,{...row,oldIntroRecipes:[...row.introRecipes],introRecipes:[PROFESSION_DEPTH_STARTERS[row.professionId]],unapplied:true}]));}
