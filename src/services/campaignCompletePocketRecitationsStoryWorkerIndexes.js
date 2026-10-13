import {indexes as fiveIndexes} from "./campaignCompletePocketRecitationsWorkerIndexes.js";
import {extendCampaignCompletePocketRecitationsStory} from './campaignCompletePocketRecitationsStoryNativeIndex.js';
export const indexes=[...fiveIndexes,extendCampaignCompletePocketRecitationsStory(fiveIndexes[4])];
