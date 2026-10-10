import {COASTAL_ARRIVAL_ART_CONTRACT} from './coastalArrivalPlaces.js';
export const COASTAL_ARRIVAL_PALETTE={coastStone:[172,161,134],coastLight:[208,196,162],coastShade:[121,122,109],coastInk:[64,78,78],sea:[44,108,128],seaLight:[66,145,155],seaFoam:[152,193,180],sand:[186,175,138],grass:[112,138,110],roof:[112,94,75],roofLight:[158,130,91],blueCloth:[80,127,145],blueShade:[48,85,104],linen:[224,209,173],linenShade:[174,155,120],clayCloth:[155,103,78],clayShade:[105,65,52],leafCloth:[115,145,117],leafShade:[67,99,76],plumCloth:[136,112,140],plumShade:[87,68,94],gold:[197,158,82]};
export const COASTAL_ARRIVAL_ART=Object.fromEntries(Object.entries(COASTAL_ARRIVAL_ART_CONTRACT.pieces).map(([id,size])=>[id,{...size,original:'scripts/coastalArrivalStudy.py',review:'pending-owner-review'}]));
export const COASTAL_ARRIVAL_CAST_STYLE={
 quay_huda:{base:'ridge_zayna',head:'khimar',skin:'deep',headTone:'blueCloth',headShade:'blueShade',bodyTone:'linen',bodyShade:'linenShade',extras:['khimar','pin']},
 quay_adil:{base:'ridge_kamal',head:'ghutra',skin:'tan',headTone:'linen',headShade:'linenShade',bodyTone:'blueCloth',bodyShade:'blueShade',extras:['belt','front']},
 quay_basma:{base:'ridge_hana',head:'hijab',skin:'dark',headTone:'leafCloth',headShade:'leafShade',bodyTone:'clayCloth',bodyShade:'clayShade',extras:['pin','front']},
 quay_fadil:{base:'ridge_mahir',head:'kufi',skin:'light',headTone:'clayCloth',headShade:'clayShade',bodyTone:'linen',bodyShade:'linenShade',extras:['belt']},
 quay_salwa:{base:'ridge_ruba',head:'shayla',skin:'tan',headTone:'plumCloth',headShade:'plumShade',bodyTone:'leafCloth',bodyShade:'leafShade',extras:['tail','pin']},
 quay_amin:{base:'ridge_mahir',head:'turban',skin:'deep',headTone:'linen',headShade:'linenShade',bodyTone:'plumCloth',bodyShade:'plumShade',extras:['imamah_tail','belt']},
};
