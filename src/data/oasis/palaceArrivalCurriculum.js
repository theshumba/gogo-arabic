import {PALACE_ARRIVAL_WORDS} from './palaceArrivalWords.js';
export {PALACE_ARRIVAL_WORDS};
const word=suffix=>'palaceArrival'+suffix;
export const PALACE_ARRIVAL_REUSES=['talab','mawdu','wathiqa','nuskha','satr','jawab','dalil','qarar','maktaba','hadiqa','bab','kitab','waraqa','ism','sijill','tasheeh','tawqi'];
// Twenty core words, ten exact new noun candidates and ten earlier definitions.
export const PALACE_ARRIVAL_DISTRICT={words:[...['Petition','Clerk','Gatekeeper','Reception','Session','Amendment','Margin','Summary','Statement','Justice'].map(word),...PALACE_ARRIVAL_REUSES.slice(0,10)],strong:.97};
export const PALACE_ARRIVAL_STUDIES={
 palaceArrivalGate:{words:['palaceArrivalGatekeeper','palaceArrivalReception','palaceArrivalCourt','palaceArrivalPalace','palaceArrivalRespect','palaceArrivalTitle'],purpose:'A formal welcome names the gatekeeper, place and respectful address. A title is not authority to grant a request.'},
 palaceArrivalCourt:{words:['palaceArrivalPetition','palaceArrivalMeeting','palaceArrivalSession','palaceArrivalJustice','talab','mawdu','ism','bab','kitab'],purpose:'Read the two different written requests before choosing an office. Both remain visible on supported desks.'},
 palaceArrivalRegister:{words:['palaceArrivalClerk','palaceArrivalRegister','palaceArrivalAmendment','palaceArrivalMargin','palaceArrivalAttachment','sijill','tasheeh','tawqi','wathiqa'],purpose:'Distinguish the old office entry from its correction and retain both accounts.'},
 palaceArrivalLibrary:{words:['palaceArrivalParagraph','palaceArrivalIntroduction','palaceArrivalOpening','palaceArrivalConclusion','maktaba','nuskha','satr','kitab'],purpose:'Compare the opening, paragraph and conclusion of a short fictional request. This is not a scripture or historical quotation.'},
 palaceArrivalGarden:{words:['palaceArrivalDuty','palaceArrivalStatement','hadiqa','bab','waraqa','jawab'],purpose:'The garden office acknowledges a door request. Receiving a petition does not approve construction.'},
 palaceArrivalAudit:{words:['palaceArrivalSummary','palaceArrivalArgument','palaceArrivalVizier','palaceArrivalJustice','dalil','qarar'],purpose:'Summarise actual receipt evidence fairly. A decision remains pending; the player cannot grant it.'},
};
export const PALACE_ARRIVAL_STUDY_UNION=[...new Set(Object.values(PALACE_ARRIVAL_STUDIES).flatMap(s=>s.words))];
export const PALACE_ARRIVAL_REGIONAL_PLAN=[
 {id:'petition_court',newDefinitions:24,places:6,cast:6,theme:'Purpose, polite requests, corrected routing and acknowledgements',authored:true},
 {id:'letter_chancery',newDefinitions:24,places:6,cast:6,theme:'Address, opening, attachments and complete formal letters',authored:false},
 {id:'reading_gallery',newDefinitions:23,places:6,cast:6,theme:'Careful word endings and comparison of short fictional passages',authored:false},
 {id:'council_accounts',newDefinitions:23,places:6,cast:6,theme:'Evidence, fair summaries and distinctions between claim and decision',authored:false},
 {id:'classical_study',newDefinitions:23,places:6,cast:6,theme:'Verified public-domain Classical passages with qualified teaching review',authored:false},
 {id:'final_audience',newDefinitions:23,places:6,cast:6,theme:'Formal speech and retained campaign accounts before the final scholar',authored:false},
];
export const PALACE_ARRIVAL_PLAN_STATUS='140 proposed new definitions, 36 district places and 36 district cast, leaving one scholar room/person for 37/37. Only petition_court source is authored. Later slots are planning, not selected words, playable districts or acceptance. A future Palace master follows the established six-core plus full-study-union contract.';
