import {PALACE_ARRIVAL_WORD_ART} from './palaceArrivalTeaching.js';
export const PALACE_ARRIVAL_PALETTE={palaceStone:[183,174,153],palaceLight:[223,211,178],palaceShade:[127,123,111],palaceInk:[66,70,68],palaceGold:[191,153,82],palaceGoldLight:[221,188,113],palaceLeaf:[93,128,102],palaceLeafShade:[57,91,72],palaceWater:[75,138,149],palaceFoam:[163,203,188],palaceBlue:[95,126,143],palaceBlueShade:[54,82,104],palacePlum:[130,105,130],palacePlumShade:[83,59,90],palaceLinen:[225,211,180],palaceLinenShade:[170,153,122],palaceClay:[160,109,82],palaceClayShade:[111,69,49]};
const pieces={gate:[128,96],column:[16,96],facade:[256,112],office:[96,80],fountain:[64,64],'door-sample':[32,40],petition:[32,24],'old-register':[32,24],amendment:[32,24],'routing-form':[32,24],'blank-receipt':[32,24],received:[32,24],summary:[32,24],study:[32,24]};
export const PALACE_ARRIVAL_ART={...Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['palaceArrival-'+id,{w,h,original:'scripts/palaceArrivalStudy.py'}])),...PALACE_ARRIVAL_WORD_ART};
export const PALACE_ARRIVAL_CAST_STYLE={
 palace_arrival_nadir:{base:'ridge_kamal',head:'ghutra',skin:'deep',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceBlue',bodyShade:'palaceBlueShade',extras:['belt','front']},
 palace_arrival_layla:{base:'ridge_ruba',head:'shayla',skin:'tan',headTone:'palacePlum',headShade:'palacePlumShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['tail','pin']},
 palace_arrival_rima:{base:'ridge_hana',head:'hijab',skin:'dark',headTone:'palaceBlue',headShade:'palaceBlueShade',bodyTone:'palaceClay',bodyShade:'palaceClayShade',extras:['pin','front']},
 palace_arrival_salim:{base:'ridge_mahir',head:'kufi',skin:'light',headTone:'palaceGold',headShade:'palaceClayShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['belt']},
 palace_arrival_hana:{base:'ridge_zayna',head:'khimar',skin:'light',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceLeaf',bodyShade:'palaceLeafShade',extras:['khimar','pin']},
 palace_arrival_sami:{base:'ridge_mahir',head:'turban',skin:'tan',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palacePlum',bodyShade:'palacePlumShade',extras:['imamah_tail','belt']},
};
