import {openingProgress,wordModality} from '../opening/learning.js';
import {mountainScholarPrerequisites} from './mountainScholar.js';
import {MOUNTAIN_SCHOLAR_TRIAL,MOUNTAIN_SCHOLAR_WORDS} from './mountainScholarCurriculum.js';

export function mountainScholarReadiness(root,at=Date.now()){
 const opening={...root.opening,words:root.opening?.words||{}},progress=openingProgress(opening,at,MOUNTAIN_SCHOLAR_TRIAL);
 const storyReady=mountainScholarPrerequisites(root);
 const modalityTaught=MOUNTAIN_SCHOLAR_WORDS.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,modalityTaught,ready:storyReady&&modalityTaught&&progress.ready};
}
