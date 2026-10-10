import {PALACE_CHANCERY_WORD_ART} from './palaceChanceryTeaching.js';
export const PALACE_CHANCERY_PALETTE={palaceStone:[183,174,153],palaceLight:[223,211,178],palaceShade:[127,123,111],palaceInk:[66,70,68],palaceGold:[191,153,82],palaceGoldLight:[221,188,113],palaceLeaf:[93,128,102],palaceLeafShade:[57,91,72],palaceWater:[75,138,149],palaceFoam:[163,203,188],palaceBlue:[95,126,143],palaceBlueShade:[54,82,104],palacePlum:[130,105,130],palacePlumShade:[83,59,90],palaceLinen:[225,211,180],palaceLinenShade:[170,153,122],palaceClay:[160,109,82],palaceClayShade:[111,69,49]};
const pieces={office:[96,80],address:[32,24],original:[32,24],blank:[32,24],mail:[32,24],study:[32,24],'reading-map':[32,24],'garden-plan':[32,24],'time-card':[32,24],collation:[32,24],amendment:[32,24],received:[32,24],sealed:[32,24],written:[32,24],'garden-board':[64,56]};
export const PALACE_CHANCERY_ART={...Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['palaceChancery-'+id,{w,h,original:'scripts/palaceChanceryStudy.py'}])),...PALACE_CHANCERY_WORD_ART};
export const PALACE_CHANCERY_CAST_STYLE={
 palace_chancery_maha:{base:'ridge_hana',head:'hijab',skin:'deep',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceBlue',bodyShade:'palaceBlueShade',extras:['belt','front']},
 palace_chancery_raif:{base:'ridge_kamal',head:'ghutra',skin:'tan',headTone:'palacePlum',headShade:'palacePlumShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['tail','pin']},
 palace_chancery_jumana:{base:'ridge_hana',head:'hijab',skin:'dark',headTone:'palaceBlue',headShade:'palaceBlueShade',bodyTone:'palaceClay',bodyShade:'palaceClayShade',extras:['pin','front']},
 palace_chancery_talal:{base:'ridge_mahir',head:'kufi',skin:'light',headTone:'palaceGold',headShade:'palaceClayShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['belt']},
 palace_chancery_marwa:{base:'ridge_zayna',head:'khimar',skin:'light',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceLeaf',bodyShade:'palaceLeafShade',extras:['khimar','pin']},
 palace_chancery_riyad:{base:'ridge_mahir',head:'turban',skin:'tan',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palacePlum',bodyShade:'palacePlumShade',extras:['imamah_tail','belt']},
};
