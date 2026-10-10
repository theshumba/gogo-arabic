import {COASTAL_ARRIVAL_PALETTE} from './coastalArrivalArt.js';
export const COASTAL_TRAVEL_PALETTE={...COASTAL_ARRIVAL_PALETTE};
const pieces={'court-arcade':[128,96],'home-front':[96,80],'calendar-wall':[64,48],'office-front':[96,80],directory:[48,48],signpost:[32,48],shade:[96,64],post:[16,48],bench:[48,24],shelf:[64,48],'chart-wall':[80,48],
 'original-plan':[32,24],'original-plan-court':[32,24],'original-plan-home':[32,24],'revision-empty':[32,24],'revised-plan':[32,24],'calendar':[32,24],'evening-account':[32,24],'court-stop':[32,24],'home-stop':[32,24],'logbook-stop':[32,24],
 'route-empty':[32,24],'route-left':[32,24],'route-right':[32,24],'route-straight':[32,24],'markers-two':[32,24],'markers-one':[32,24],'markers-zero':[32,24],'court-visited':[32,24],'home-visited':[32,24],'logbook-visited':[32,24],'outcome-empty':[32,24],'outcome-court':[32,24],'outcome-home':[32,24],'map-comparison':[32,24],'study-card':[32,24]};
export const COASTAL_TRAVEL_ART=Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['coastalTravel-'+id,{w,h,original:'scripts/coastalTravelStudy.py',review:'pending-owner-review'}]));
export const COASTAL_TRAVEL_CAST_STYLE={
 coastalTravel_safiya:{base:'ridge_hana',head:'shayla',skin:'deep',headTone:'blueCloth',headShade:'blueShade',bodyTone:'linen',bodyShade:'linenShade',extras:['tail','pin']},
 coastalTravel_samir:{base:'ridge_kamal',head:'kufi',skin:'light',headTone:'leafCloth',headShade:'leafShade',bodyTone:'clayCloth',bodyShade:'clayShade',extras:['belt','front']},
 coastalTravel_nawal:{base:'ridge_zayna',head:'khimar',skin:'tan',headTone:'plumCloth',headShade:'plumShade',bodyTone:'leafCloth',bodyShade:'leafShade',extras:['khimar','pin']},
 coastalTravel_luay:{base:'ridge_mahir',head:'ghutra',skin:'dark',headTone:'linen',headShade:'linenShade',bodyTone:'blueCloth',bodyShade:'blueShade',extras:['belt','front']},
 coastalTravel_bashir:{base:'ridge_mahir',head:'turban',skin:'tan',headTone:'clayCloth',headShade:'clayShade',bodyTone:'linen',bodyShade:'linenShade',extras:['imamah_tail','belt']},
 coastalTravel_hind:{base:'ridge_ruba',head:'hijab',skin:'light',headTone:'leafCloth',headShade:'leafShade',bodyTone:'plumCloth',bodyShade:'plumShade',extras:['pin','front']},
};
export const COASTAL_TRAVEL_ART_STATUS={viewport:256,tile:16,cast:[16,24],faceless:true,productionRegistered:false,ownerReview:'pending'};
