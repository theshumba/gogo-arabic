import {openingProgress,wordModality} from '../opening/learning.js';
import {validatePalaceGallery,palaceGalleryReadings} from './palaceGallery.js';
import {PALACE_GALLERY_DISTRICT} from './palaceGalleryCurriculum.js';
import {palaceGalleryAvailable} from './palaceGalleryCommands.js';
export const PALACE_GALLERY_TRIAL={...PALACE_GALLERY_DISTRICT,id:'palace_gallery',fact:'palaceGalleryPassed',requires:['palaceChanceryPassed','palaceGalleryReady'],gate:'palaceChanceryPassed',title:'Suhail’s Reading Gallery trial',label:'Reading Gallery',storyMessage:'Compare three complete fictional passages with their attested noun forms and meanings, retain the original and corrected narrative, check the amendment, report from actual evidence and remember four supported readings.',after:'The passages are remembered. Original and corrected accounts remain visible. Earlier worlds remain available.'};
export function palaceGalleryStoryReady(s){try{const v=validatePalaceGallery(s);return v.phase==='reported'&&v.work.reported&&v.work.retainedOriginal&&v.work.revisionCompared&&v.work.proofChecked&&v.work.comparisons.length===3&&palaceGalleryReadings(v).every(r=>v.readings.includes(r.id));}catch{return false;}}
export function palaceGalleryReadiness(state,at=Date.now()){
 const opening={...state.opening,words:state.opening?.words||{}},progress=openingProgress(opening,at,PALACE_GALLERY_DISTRICT);
 const storyReady=palaceGalleryAvailable(state)&&palaceGalleryStoryReady(state.oasisJourney?.palaceGallery),modalityTaught=PALACE_GALLERY_DISTRICT.words.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,ready:storyReady&&modalityTaught&&progress.ready};
}
