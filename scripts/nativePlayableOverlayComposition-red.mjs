// The two frozen standalone renderer declarations cannot identify a combined renderer.
import assert from 'node:assert/strict';
import {reviewInputHostIntegrationRecipe,inputDigest,nativeReviewInputs} from './reviewInputHostIntegrationRecipe.mjs';
import {compositionRecipe} from './boatyardDemoMenuIntegrationComposition.mjs';
import {pin,NATIVE_SOURCE4_COHORT} from './reviewInputHostIntegrationCore.mjs';
const review=await reviewInputHostIntegrationRecipe('nativeControls237'),menu=await compositionRecipe('nativeControlsSource3'),base=JSON.parse(await pin(NATIVE_SOURCE4_COHORT));
const rows=[...review.applicationRows,menu.sparseMenuRows[0]],combined=nativeReviewInputs(base,{rows},'synthetic-unearned-root');
assert.equal(inputDigest(combined),review.compileRequirements.adapterDigest,'The original standalone Review14 digest does not admit the independently composed menu renderer');
