import{PALACE_AUDIENCE_WORD_ART}from'./palaceAudienceTeaching.js';
import{PALACE_COUNCIL_WORD_ART}from'./palaceCouncilTeaching.js';
import{PALACE_GARDENS_WORD_ART}from'./palaceGardensTeaching.js';
import{PALACE_GALLERY_WORD_ART}from'./palaceGalleryTeaching.js';
import{PALACE_CHANCERY_WORD_ART}from'./palaceChanceryTeaching.js';
import{PALACE_ARRIVAL_WORD_ART}from'./palaceArrivalTeaching.js';
// Pure exact teaching metadata prevents registered words from eagerly importing learning.js back into themselves.
// The private proof compares every definition and icon with its frozen authored teaching function.
import{COASTAL_TRAVEL_WORDS}from'./coastalTravelWords.js';
import{COASTAL_ISLETS_WORDS}from'./coastalIsletsWords.js';
import{COASTAL_DELIVERIES_WORDS}from'./coastalDeliveriesWords.js';
import{COASTAL_VOYAGE_WORDS}from'./coastalVoyageWords.js';
import metadata from './coastalPlayerIntegrationTeaching.json' with {type:'json'};
const groups=[['coastalTravel',COASTAL_TRAVEL_WORDS],['coastalIslets',COASTAL_ISLETS_WORDS],['coastalDeliveries',COASTAL_DELIVERIES_WORDS],['coastalVoyage',COASTAL_VOYAGE_WORDS]];
const canonical=ar=>typeof ar==='string'?ar.replace(/[\u064b-\u065f\u0670]/g,''):ar;
export function coastalPlayerIntegrationDefinitions(earlier={},registered=null){const next={},forms=new Map(Object.entries(earlier).map(([id,w])=>[canonical(w.ar),id]));for(const[group,words]of groups.filter(([id])=>!registered||registered.includes(id)))for(const[id,w]of Object.entries(words)){if(Object.hasOwn(earlier,id)||Object.hasOwn(next,id)||forms.has(canonical(w.ar)))throw Error('Coastal canonical definition collision: '+id);const context=metadata[group]?.teaching[id],art=context&&metadata[group].art[context.icon];if(!context?.context||context.icon!==group+'-word-'+id||!art||art.w!==32||art.h!==24||context.contextSupportOnly!==true||context.review!=='pending-qualified-review')throw Error('Missing exact contextual definition: '+id);next[id]={...w,icon:context.icon,teachingContext:context.context};forms.set(canonical(w.ar),id);}return next;}
export const COASTAL_PLAYER_INTEGRATION_WORD_ART=Object.assign({},PALACE_AUDIENCE_WORD_ART,PALACE_COUNCIL_WORD_ART,PALACE_GARDENS_WORD_ART,PALACE_GALLERY_WORD_ART,PALACE_CHANCERY_WORD_ART,PALACE_ARRIVAL_WORD_ART,...groups.map(([group])=>metadata[group].art));
