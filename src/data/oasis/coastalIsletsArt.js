import {COASTAL_ARRIVAL_PALETTE} from './coastalArrivalArt.js';
export const COASTAL_ISLETS_PALETTE={...COASTAL_ARRIVAL_PALETTE};
const pieces={jetty:[128,96],'shelter-front':[96,80],bench:[48,24],'pointer-unset':[32,48],'pointer-left':[32,48],'pointer-right':[32,48],'stone-ledge':[32,48],'notch-landmark':[80,64],'net-landmark':[80,64],'record-shelf':[64,48],'route-wall':[80,48],
 'direction-blank':[32,24],'direction-board':[32,24],'direction-watch':[32,24],'direction-fisher':[32,24],'trace-blank':[32,24],'trace-ready':[32,24],'trace-watch':[32,24],'trace-fisher':[32,24],'watch-account':[32,24],'fisher-account':[32,24],'observation-blank':[32,24],'observation-watch':[32,24],'observation-fisher':[32,24],'outcome-blank':[32,24],'outcome-watch':[32,24],'outcome-fisher':[32,24],'return-blank':[32,24],'return-watch':[32,24],'return-fisher':[32,24],'shore-account':[32,24],comparison:[32,24],'study-card':[32,24]};
export const COASTAL_ISLETS_ART=Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['coastalIslets-'+id,{w,h,original:'scripts/coastalIsletsStudy.py',review:'pending-owner-review'}]));
export const COASTAL_ISLETS_CAST_STYLE={
 coastalIslets_mays:{base:'ridge_hana',head:'hijab',skin:'tan',headTone:'leafCloth',headShade:'leafShade',bodyTone:'linen',bodyShade:'linenShade',extras:['pin','front']},
 coastalIslets_rafi:{base:'ridge_kamal',head:'ghutra',skin:'deep',headTone:'linen',headShade:'linenShade',bodyTone:'blueCloth',bodyShade:'blueShade',extras:['belt','front']},
 coastalIslets_nadia:{base:'ridge_zayna',head:'khimar',skin:'light',headTone:'blueCloth',headShade:'blueShade',bodyTone:'clayCloth',bodyShade:'clayShade',extras:['khimar','pin']},
 coastalIslets_layla:{base:'ridge_ruba',head:'shayla',skin:'dark',headTone:'plumCloth',headShade:'plumShade',bodyTone:'leafCloth',bodyShade:'leafShade',extras:['tail','pin']},
 coastalIslets_usama:{base:'ridge_mahir',head:'kufi',skin:'light',headTone:'clayCloth',headShade:'clayShade',bodyTone:'plumCloth',bodyShade:'plumShade',extras:['belt','front']},
 coastalIslets_qasim:{base:'ridge_mahir',head:'imamah',skin:'tan',headTone:'linen',headShade:'linenShade',bodyTone:'clayCloth',bodyShade:'clayShade',extras:['imamah_tail','belt']},
};
export const COASTAL_ISLETS_ART_STATUS={viewport:256,tile:16,cast:[16,24],faceless:true,productionRegistered:false,ownerReview:'pending'};
