import{PALACE_ARRIVAL_DISTRICT,PALACE_ARRIVAL_STUDIES,PALACE_ARRIVAL_WORDS}from'./palaceArrivalCurriculum.js';import{palaceArrivalStoryReady}from'./palaceArrivalReadiness.js';
import{PALACE_CHANCERY_DISTRICT,PALACE_CHANCERY_STUDIES,PALACE_CHANCERY_WORDS}from'./palaceChanceryCurriculum.js';import{palaceChanceryStoryReady}from'./palaceChanceryReadiness.js';
import{PALACE_GALLERY_DISTRICT,PALACE_GALLERY_STUDIES,PALACE_GALLERY_WORDS}from'./palaceGalleryCurriculum.js';import{palaceGalleryStoryReady}from'./palaceGalleryReadiness.js';
import{PALACE_GARDENS_DISTRICT,PALACE_GARDENS_STUDIES,PALACE_GARDENS_WORDS}from'./palaceGardensCurriculum.js';import{palaceGardensStoryReady}from'./palaceGardensReadiness.js';
import{PALACE_COUNCIL_DISTRICT,PALACE_COUNCIL_STUDIES,PALACE_COUNCIL_WORDS}from'./palaceCouncilCurriculum.js';import{palaceCouncilStoryReady}from'./palaceCouncilReadiness.js';
import{PALACE_AUDIENCE_DISTRICT,PALACE_AUDIENCE_STUDIES,PALACE_AUDIENCE_WORDS}from'./palaceAudienceCurriculum.js';import{palaceAudienceStoryReady}from'./palaceAudienceReadiness.js';
export const PALACE_SCHOLAR_WORLD='royal_palace',PALACE_SCHOLAR_TRIAL_ID='palaceMaster';
export const PALACE_SCHOLAR_PREVIOUS_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village','coastal_port'];
export const PALACE_SCHOLAR_BANKS=[PALACE_ARRIVAL_STUDIES,PALACE_CHANCERY_STUDIES,PALACE_GALLERY_STUDIES,PALACE_GARDENS_STUDIES,PALACE_COUNCIL_STUDIES,PALACE_AUDIENCE_STUDIES];
export const PALACE_SCHOLAR_CORES=[PALACE_ARRIVAL_DISTRICT,PALACE_CHANCERY_DISTRICT,PALACE_GALLERY_DISTRICT,PALACE_GARDENS_DISTRICT,PALACE_COUNCIL_DISTRICT,PALACE_AUDIENCE_DISTRICT];
export const PALACE_SCHOLAR_CORE_WORDS=[...new Set(PALACE_SCHOLAR_CORES.flatMap(v=>v.words))];
export const PALACE_SCHOLAR_WORDS=[...new Set(PALACE_SCHOLAR_BANKS.flatMap(bank=>Object.values(bank).flatMap(v=>v.words)))];
export const PALACE_SCHOLAR_NEW_WORDS=Object.assign({},PALACE_ARRIVAL_WORDS,PALACE_CHANCERY_WORDS,PALACE_GALLERY_WORDS,PALACE_GARDENS_WORDS,PALACE_COUNCIL_WORDS,PALACE_AUDIENCE_WORDS);
export const PALACE_SCHOLAR_WORD_ALLOCATION=Object.fromEntries(PALACE_SCHOLAR_WORDS.map(id=>[id,{introducedInPalace:Object.hasOwn(PALACE_SCHOLAR_NEW_WORDS,id),coreDistricts:PALACE_SCHOLAR_CORES.flatMap((d,i)=>d.words.includes(id)?[i+1]:[]),studyPlaces:PALACE_SCHOLAR_BANKS.flatMap(bank=>Object.entries(bank).filter(([,v])=>v.words.includes(id)).map(([map,v])=>({map,purpose:v.purpose})))}]));
export const PALACE_SCHOLAR_FACTS=['palaceArrivalPassed','palaceChanceryPassed','palaceGalleryPassed','palaceGardensPassed','palaceCouncilPassed','palaceAudiencePassed'];
export const PALACE_SCHOLAR_STORY_CHECKS=[['palaceArrival',palaceArrivalStoryReady],['palaceChancery',palaceChanceryStoryReady],['palaceGallery',palaceGalleryStoryReady],['palaceGardens',palaceGardensStoryReady],['palaceCouncil',palaceCouncilStoryReady],['palaceAudience',palaceAudienceStoryReady]];
export const PALACE_SCHOLAR_TRIAL={words:PALACE_SCHOLAR_WORDS,strong:.97,fact:'royalMasterPassed',gate:'palaceAudiencePassed',requires:PALACE_SCHOLAR_FACTS,title:'Rashida’s Palace scholar challenge',label:'Palace scholar',storyMessage:'Complete all six Palace stories and district trials, retain seven earned earlier pages and master every existing Palace teaching-bank word.',after:'Collect the eighth page separately from Rashida’s supported folio. The final recounting, manuscript assembly and acknowledgement still remain.'};

export const PALACE_SCHOLAR_DISTRICT_TRIALS=['palace_arrival','palace_chancery','palace_gallery','palace_gardens','palace_council','palace_audience'];
