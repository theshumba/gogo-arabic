import {indexes as originalIndexes} from "./campaignCompleteNativeEditionWorkerIndexes.js";
import {extendCampaignCompletePocketRecitations} from './campaignCompletePocketRecitationsNativeIndex.js';
export const indexes=[...originalIndexes,extendCampaignCompletePocketRecitations(originalIndexes[3])];
