// Recompute the unique-definition gap from registered Mountain studies and the current route plan.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {OPENING_PLACE_IDS} from '../src/data/opening/placements.js';
const read=p=>JSON.parse(fs.readFileSync(p)),plan=read('docs/complete-game/route-plan.json'),scope=read('docs/complete-game/coverage.json').scope;
const regional=Object.fromEntries(plan.worlds.filter(w=>w.kind==='campaign').map(w=>[w.id,w.wordBudget]));
const union=new Set(),introduced=new Set(),paths=['src/data/oasis/roadCurriculum.js','src/data/opening/placements.js','docs/complete-game/route-plan.json','docs/COMPLETE-GAME-BRIEF.md','scripts/build-complete-route-plan.py','scripts/audit-campaign-vocabulary-budget.mjs'];
for(const name of fs.readdirSync('src/data/oasis').filter(name=>/^mountain.*Curriculum\.js$/.test(name))){
 const file='src/data/oasis/'+name,module=await import(pathToFileURL(path.resolve(file)));paths.push(file);
 let registered=false;
 for(const[key,studies]of Object.entries(module))if(key.endsWith('_STUDIES'))for(const[map,group]of Object.entries(studies))if(OPENING_PLACE_IDS.includes(map)){registered=true;for(const id of group.words){assert(NATIVE_WORDS[id],id);union.add(id);}}
 if(registered)for(const[key,words]of Object.entries(module))if(key.endsWith('_WORDS')&&!Array.isArray(words))for(const[id,word]of Object.entries(words)){assert(word.ar&&NATIVE_WORDS[id],id);introduced.add(id);}
}
const count=Object.keys(NATIVE_WORDS).length,remainingMountain=Math.max(0,regional.mountain_village-introduced.size),ceiling=count+remainingMountain+regional.coastal_port+regional.royal_palace;
const result={status:'Planning capacity corrected; actual new-word coverage and qualified/native review remain incomplete.',currentDevelopmentDefinitions:count,currentMountainStudyUnion:union.size,currentMountainNewDefinitions:introduced.size,plannedRegionalNewDefinitionBudgets:regional,remainingMountainNewDefinitionSlots:remainingMountain,plannedDefinitionCeilingFromRemainingNewSlots:ceiling,requiredReviewedCampaignWordRange:scope.reviewedCampaignWords,minimumAdditionalDistinctDevelopmentDefinitionsNeeded:Math.max(0,scope.reviewedCampaignWords[0]-count),minimumGapOutsideCorrectedRemainingNewSlots:Math.max(0,scope.reviewedCampaignWords[0]-ceiling),calculation:'Current global definitions + remaining Mountain new-definition slots + both unbuilt regional new-definition budgets. Familiar reuses do not consume new-definition slots. Stable definitions are counted before further lexical deduplication.',earlierPlanningError:{studySlotsCountedReuses:true,optimisticCeiling:742,minimumGap:58,retainedRawEvidence:'.local/complete-game-evidence/campaign-vocabulary-budget-before-context-adjustment.json',retainedRawEvidenceSha256:fs.existsSync('.local/complete-game-evidence/campaign-vocabulary-budget-before-context-adjustment.json')?createHash('sha256').update(fs.readFileSync('.local/complete-game-evidence/campaign-vocabulary-budget-before-context-adjustment.json')).digest('hex'):null},reviewedDefinitionCount:'not established by this audit; development selections remain subject to qualified/native review',next:'Fill the corrected allowance through purposeful main-campaign phrase, verb and contextual studies. Preserve existing trial banks and learner save evidence, verify distinct lexical introductions rather than repeated regional studies, and retain the approved 800 to 1200 scope. Budget capacity does not establish delivered or reviewed words.',sourceHashes:Object.fromEntries(paths.map(p=>[p,createHash('sha256').update(fs.readFileSync(p)).digest('hex')])),releaseReady:false};
fs.writeFileSync('docs/complete-game/campaign-vocabulary-budget-gap.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({currentDefinitions:count,mountainUnion:union.size,mountainNew:introduced.size,plannedCeiling:ceiling,actualDefinitionsStillNeeded:result.minimumAdditionalDistinctDevelopmentDefinitionsNeeded}));
