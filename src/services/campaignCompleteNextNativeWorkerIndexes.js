import {indexes as sixIndexes} from "./campaignCompletePocketRecitationsStoryWorkerIndexes.js";
import {extendCampaignCompleteNextNative} from './campaignCompleteNextNativeIndex.js';
export const indexes=[...sixIndexes,extendCampaignCompleteNextNative(sixIndexes[5])];
