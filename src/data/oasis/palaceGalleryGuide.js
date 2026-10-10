import {palaceGalleryConversation,palaceGalleryNextPerson,palaceGalleryReadings} from './palaceGallery.js';
import {palaceGalleryCurrentComparison} from './palaceGalleryCommands.js';
import {PALACE_GALLERY_SPACES} from './palaceGalleryPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
export function palaceGalleryGuideTarget(s){const c=palaceGalleryConversation(s),person=c?.person||palaceGalleryNextPerson(s)||(s.phase==='idle'?'palaceGalleryHusayn':null),spec=palaceGalleryCurrentComparison(s),reading=s.phase==='reported'&&palaceGalleryReadings(s).find(r=>!s.readings.includes(r.id));let map=spec?.map||reading?.map,object=spec?.object||reading?.object,who=person||(!map&&s.phase==='reported'?'palaceGallerySuhail':null);
 if(who)for(const[id,space]of Object.entries(PALACE_GALLERY_SPACES))if(space.people.some(p=>p.id===who)){map=id;break;}const space=PALACE_GALLERY_SPACES[map];if(!space)return null;const o=space.people.find(p=>p.id===who)||space.objects.find(o=>o.id===object),b=o?.on?space.objects.find(b=>b.id===o.on):o;if(!b)return null;
 const p=[[b.x-1,b.y,'right'],[b.x,b.y+1,'up'],[b.x,b.y-1,'down'],[b.x+(b.w||1),b.y,'left']].find(([x,y])=>!nativeSpaceBlocked(space,x,y)&&!space.people.some(p=>p.x===x&&p.y===y));return p?{map,person:who,object,position:{x:p[0],y:p[1],dir:p[2]},sourceOnly:true}:null;}
