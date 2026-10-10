import {COASTAL_ARRIVAL_PALETTE} from './coastalArrivalArt.js';
export const COASTAL_BOATYARD_PALETTE={...COASTAL_ARRIVAL_PALETTE};
const pieces={workshop:[96,80],shade:[96,64],post:[16,48],bench:[48,24],cradle:[96,48],
 'boat-damaged':[96,64],'boat-fitted':[96,64],'boat-pegged':[96,64],'boat-sealed':[96,64],'boat-ready':[96,64],
 edge:[64,32],winch:[48,48],'tool-wall':[64,32],'loft-tools':[64,32],'shavings-bin':[16,16],
 'hull-kit':[32,16],'kit-held':[16,16],'cloth-stock':[32,16],'thread-spool':[16,16],
 'patch-two':[16,16],'patch-three':[16,16],'patch-held':[16,16],'patch-stitched':[16,16],'cloth-remnant':[16,16],
 'original-account':[32,24],'revised-account':[32,24],'hull-card':[32,24],'sail-card':[32,24],'measure-card':[32,24],'complete-account':[32,24],'coating-samples':[32,24],'study-card':[32,24]};
export const COASTAL_BOATYARD_ART=Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['coastalBoatyard-'+id,{w,h,original:'scripts/coastalBoatyardStudy.py',review:'pending-owner-review'}]));
export const COASTAL_BOATYARD_CAST_STYLE={
 coastalBoatyard_sawsan:{base:'ridge_zayna',head:'khimar',skin:'deep',headTone:'leafCloth',headShade:'leafShade',bodyTone:'linen',bodyShade:'linenShade',extras:['khimar','pin']},
 coastalBoatyard_ruqayya:{base:'ridge_hana',head:'hijab',skin:'dark',headTone:'plumCloth',headShade:'plumShade',bodyTone:'blueCloth',bodyShade:'blueShade',extras:['pin','front']},
 coastalBoatyard_bilal:{base:'ridge_kamal',head:'ghutra',skin:'tan',headTone:'linen',headShade:'linenShade',bodyTone:'clayCloth',bodyShade:'clayShade',extras:['belt','front']},
 coastalBoatyard_dana:{base:'ridge_ruba',head:'shayla',skin:'light',headTone:'blueCloth',headShade:'blueShade',bodyTone:'leafCloth',bodyShade:'leafShade',extras:['tail','pin']},
 coastalBoatyard_yasir:{base:'ridge_mahir',head:'kufi',skin:'light',headTone:'plumCloth',headShade:'plumShade',bodyTone:'linen',bodyShade:'linenShade',extras:['belt']},
 coastalBoatyard_marwan:{base:'ridge_mahir',head:'turban',skin:'deep',headTone:'linen',headShade:'linenShade',bodyTone:'leafCloth',bodyShade:'leafShade',extras:['imamah_tail','belt']},
};
export const COASTAL_BOATYARD_ART_STATUS={viewport:256,tile:16,cast:[16,24],faceless:true,productionRegistered:false,ownerReview:'pending'};
