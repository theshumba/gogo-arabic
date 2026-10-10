import {PALACE_CHANCERY_WORDS} from './palaceChanceryWords.js';
import {PALACE_ARRIVAL_WORDS} from './palaceArrivalWords.js';
export {PALACE_CHANCERY_WORDS};
// Canonical earlier definitions, never cloned into new introduction allocation.
export const PALACE_CHANCERY_REUSES=['risala','unwan','mustalim','nuskha','tawqi','satr','tartib','sabahTime','masa','palaceArrivalAttachment','palaceArrivalOpening','palaceArrivalConclusion','palaceArrivalParagraph','palaceArrivalAmendment','palaceArrivalRespect','maktaba','hadiqa','khutta','sijill','tasheeh','waraqa','jawab'];
export const PALACE_CHANCERY_PRIOR_WORDS=PALACE_ARRIVAL_WORDS;
export const PALACE_CHANCERY_DISTRICT={words:[...['Draft','Envelope','Body','Text','Invitation','Despatch','Notification','Mail','Greeting','Scrutiny'].map(s=>'palaceChancery'+s),...PALACE_CHANCERY_REUSES.slice(0,10)],strong:.97};
export const PALACE_CHANCERY_STUDIES={
 palaceChanceryCourt:{words:['palaceChanceryCorrespondence','palaceChanceryMail','palaceChanceryDespatch','palaceChanceryEnvelope','risala','unwan','mustalim'],purpose:'Separate despatch from acknowledgement. Two addressed letters have different recipients.'},
 palaceChanceryAddresses:{words:['palaceChanceryGreeting','palaceChanceryFormula','palaceChanceryPronoun','palaceChanceryExpression','palaceArrivalRespect','unwan','mustalim','tawqi'],purpose:'Read the complete address and respectful opening. Familiar masculine and feminine forms support the two recipients.'},
 palaceChanceryWriting:{words:['palaceChanceryDraft','palaceChanceryBody','palaceChanceryText','palaceChancerySentence','palaceChanceryPunctuation','palaceChanceryBracket','palaceArrivalOpening','palaceArrivalParagraph','palaceArrivalConclusion','satr','tartib','nuskha'],purpose:'Build the letter in opening, body, closing order, preserving the original fictional complete text.'},
 palaceChanceryCollation:{words:['palaceChanceryScrutiny','palaceChanceryEditing','palaceChanceryComment','palaceChanceryAbbreviation','palaceArrivalAttachment','palaceArrivalAmendment','waraqa','tasheeh'],purpose:'Keep one reading map with the first letter and a garden plan plus time card with the second. Check each real attachment.'},
 palaceChanceryLibrary:{words:['palaceChanceryInvitation','palaceChanceryStyle','palaceChanceryConciseness','palaceChanceryStamp','maktaba','sabahTime','jawab'],purpose:'The library recipient acknowledges a morning reading invitation with one map. No reading meeting is claimed to have taken place.'},
 palaceChanceryGarden:{words:['palaceChanceryNotification','palaceChanceryPostscript','hadiqa','khutta','sijill','sabahTime','masa'],purpose:'The corrected garden invitation changes only its time/body. The address and two attachments remain fixed.'},
};
export const PALACE_CHANCERY_STUDY_UNION=[...new Set(Object.values(PALACE_CHANCERY_STUDIES).flatMap(s=>s.words))];
export const PALACE_CHANCERY_ALLOCATION={district:'letter_chancery',proposedNewDefinitions:24,coreNew:10,coreReuse:10,places:6,cast:6,regionalProposedNewDefinitions:140,status:'Second isolated Palace district source only. The existing six-district allocation is unchanged; 24 of its Chancery slots are selected, not accepted. Earlier definitions are canonical reuses.'};
