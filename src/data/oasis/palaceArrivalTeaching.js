import {PALACE_ARRIVAL_WORDS} from './palaceArrivalWords.js';
import {PALACE_ARRIVAL_STUDIES} from './palaceArrivalCurriculum.js';
const contexts={
 Petition:'The written petition asks for something. Its acknowledgement records receipt, while its decision remains pending.',
 Clerk:'Rima keeps the original register beside the correction at her working desk.',
 Gatekeeper:'Nadir welcomes visitors beside the entrance arch and leaves the central passage open.',
 Reception:'The reception is the first welcome at the entrance before the petitioner and clerk are consulted.',
 Session:'A session is a meeting period. A pictured empty meeting seat does not mean an audience has been granted.',
 Amendment:'The amendment replaces the second office entry only. The old entry remains beside it.',
 Margin:'The margin is the blank strip beside the lines of the supported written petition.',
 Summary:'The summary gathers the two registrations and acknowledgements without adding an approval.',
 Statement:'The garden office’s statement says what it received. Compare it with the actual written request.',
 Justice:'A fair account records both requests and both acknowledgements without claiming decisions that did not happen.',
 Meeting:'A meeting is a face-to-face exchange. It is distinct from receiving a written petition.',
 Court:'The royal court is the Palace precinct around the reception and working petition offices.',
 Register:'The register book records the first office entry and the preserved correction.',
 Paragraph:'A paragraph is a separated block of lines within the supported fictional letter.',
 Duty:'The garden officer’s duty is represented by receiving and acknowledging this request, without granting it.',
 Palace:'The large formal facade closes the court axis; this first district contains working offices.',
 Vizier:'A vizier is a court minister. This illustrated title is not the player’s role, and no vizier decision occurs.',
 Title:'The title is the named role used in a respectful address, separate from the person’s name.',
 Respect:'Respect is shown by hearing the full request, asking politely and keeping an accurate account.',
 Opening:'The opening is the first part of the fictional letter before its request paragraph.',
 Attachment:'The attachment is a separate supporting page kept beside the petition, rather than a paragraph of it.',
 Argument:'A supporting argument connects the written request with its evidence. It does not itself establish approval.',
 Introduction:'The introduction leads into the request in the fictional letter.',
 Conclusion:'The conclusion is the final part of the fictional letter after its request paragraph.',
};
export const PALACE_ARRIVAL_TEACHING=Object.fromEntries(Object.keys(PALACE_ARRIVAL_WORDS).map(id=>[id,{map:Object.keys(PALACE_ARRIVAL_STUDIES).find(map=>PALACE_ARRIVAL_STUDIES[map].words.includes(id)),icon:'palaceArrival-word-'+id.slice('palaceArrival'.length),context:contexts[id.slice('palaceArrival'.length)],contextSupportOnly:true,review:'pending-qualified-review'}]));
export const PALACE_ARRIVAL_WORD_ART=Object.fromEntries(Object.values(PALACE_ARRIVAL_TEACHING).map(row=>[row.icon,{w:32,h:24,original:'scripts/palaceArrivalStudy.py'}]));
export function palaceArrivalTeachingDefinition(id,word=PALACE_ARRIVAL_WORDS[id]){
 const canonical=PALACE_ARRIVAL_WORDS[id],row=PALACE_ARRIVAL_TEACHING[id];if(!canonical||!row||!word||!Object.keys(canonical).every(key=>word[key]===canonical[key]))return null;
 return {...word,icon:row.icon,teachingContext:row.context};
}
const exactKeys=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
export function validatePalaceArrivalTeaching(teaching=PALACE_ARRIVAL_TEACHING,assets=PALACE_ARRIVAL_WORD_ART){
 const ids=Object.keys(PALACE_ARRIVAL_WORDS);if(!exactKeys(teaching,ids)||!exactKeys(assets,ids.map(id=>PALACE_ARRIVAL_TEACHING[id].icon)))return false;
 return ids.every(id=>{const row=teaching[id],canonical=PALACE_ARRIVAL_TEACHING[id],asset=assets[canonical.icon];return exactKeys(row,['map','icon','context','contextSupportOnly','review'])&&Object.keys(canonical).every(key=>row[key]===canonical[key])&&exactKeys(asset,['w','h','original'])&&asset.w===32&&asset.h===24&&asset.original==='scripts/palaceArrivalStudy.py';});
}
