import {openingProgress,wordModality} from '../opening/learning.js';
import {coastalScholarPrerequisites} from './coastalScholar.js';
import {COASTAL_SCHOLAR_TRIAL,COASTAL_SCHOLAR_WORDS} from './coastalScholarCurriculum.js';
export function coastalScholarReadiness(root,at=Date.now()){
 const opening={...root.opening,words:root.opening?.words||{}},progress=openingProgress(opening,at,COASTAL_SCHOLAR_TRIAL),storyReady=coastalScholarPrerequisites(root),modalityTaught=COASTAL_SCHOLAR_WORDS.every(id=>opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt);
 return {...progress,storyReady,modalityTaught,ready:storyReady&&modalityTaught&&progress.ready&&progress.strong===progress.total};
}
