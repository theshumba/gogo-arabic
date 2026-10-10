import {PALACE_GALLERY_WORD_ART} from './palaceGalleryTeaching.js';
export const PALACE_GALLERY_PALETTE={palaceStone:[183,174,153],palaceLight:[223,211,178],palaceShade:[127,123,111],palaceInk:[66,70,68],palaceGold:[191,153,82],palaceGoldLight:[221,188,113],palaceLeaf:[93,128,102],palaceLeafShade:[57,91,72],palaceWater:[75,138,149],palaceFoam:[163,203,188],palaceBlue:[95,126,143],palaceBlueShade:[54,82,104],palacePlum:[130,105,130],palacePlumShade:[83,59,90],palaceLinen:[225,211,180],palaceLinenShade:[170,153,122],palaceClay:[160,109,82],palaceClayShade:[111,69,49]};
const pieces={office:[96,80],overview:[32,24],study:[32,24],nominative:[32,24],accusative:[32,24],genitive:[32,24],declaration:[32,24],narrative:[32,24],'source-page':[32,24],original:[32,24],amendment:[32,24],blank:[32,24],revision:[32,24],proof:[32,24],matched:[32,24],'reading-board':[64,56]};
export const PALACE_GALLERY_ART={...Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['palaceGallery-'+id,{w,h,original:'scripts/palaceGalleryStudy.py'}])),...PALACE_GALLERY_WORD_ART};
export const PALACE_GALLERY_CAST_STYLE={
 palace_gallery_husayn:{base:'ridge_mahir',head:'turban',skin:'deep',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceBlue',bodyShade:'palaceBlueShade',extras:['belt','front']},
 palace_gallery_rasha:{base:'ridge_hana',head:'hijab',skin:'tan',headTone:'palacePlum',headShade:'palacePlumShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['tail','pin']},
 palace_gallery_hasan:{base:'ridge_mahir',head:'kufi',skin:'dark',headTone:'palaceBlue',headShade:'palaceBlueShade',bodyTone:'palaceClay',bodyShade:'palaceClayShade',extras:['pin','front']},
 palace_gallery_thurayya:{base:'ridge_zayna',head:'khimar',skin:'light',headTone:'palaceGold',headShade:'palaceClayShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['belt']},
 palace_gallery_rawan:{base:'ridge_ruba',head:'shayla',skin:'light',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceLeaf',bodyShade:'palaceLeafShade',extras:['khimar','pin']},
 palace_gallery_suhail:{base:'ridge_kamal',head:'ghutra',skin:'tan',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palacePlum',bodyShade:'palacePlumShade',extras:['imamah_tail','belt']},
};
