import {PALACE_GARDENS_WORD_ART} from './palaceGardensTeaching.js';
import {PALACE_GALLERY_PALETTE} from './palaceGalleryArt.js';
export const PALACE_GARDENS_PALETTE={...PALACE_GALLERY_PALETTE};
const pieces={office:[96,80],'fountain-running':[64,48],'fountain-paused':[64,48],'bed-dry':[48,32],'bed-watered':[48,32],flowerbed:[48,32],pergola:[48,64],'hedge-run':[16,128],'route-closed':[64,32],'route-open':[64,32],'original-plan':[32,24],'corrected-plan':[32,24],'reviewed-plan':[32,24],'east-notice':[32,24],'west-notice':[32,24],allocation:[32,24],'seed-marker':[32,24],blank:[32,24],study:[32,24]};
export const PALACE_GARDENS_ART={...Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['palaceGardens-'+id,{w,h,original:'scripts/palaceGardensStudy.py'}])),...PALACE_GARDENS_WORD_ART};
export const PALACE_GARDENS_CAST_STYLE={
 palace_gardens_naima:{base:'ridge_zayna',head:'khimar',skin:'tan',headTone:'palaceLeaf',headShade:'palaceLeafShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['tail','belt']},
 palace_gardens_wajdi:{base:'ridge_mahir',head:'kufi',skin:'light',headTone:'palaceGold',headShade:'palaceClayShade',bodyTone:'palaceLeaf',bodyShade:'palaceLeafShade',extras:['pin','belt']},
 palace_gardens_zuhair:{base:'ridge_kamal',head:'ghutra',skin:'deep',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceBlue',bodyShade:'palaceBlueShade',extras:['front','imamah_tail']},
 palace_gardens_hazim:{base:'ridge_mahir',head:'turban',skin:'dark',headTone:'palaceClay',headShade:'palaceClayShade',bodyTone:'palaceGold',bodyShade:'palaceClayShade',extras:['belt']},
 palace_gardens_nashwa:{base:'ridge_hana',head:'hijab',skin:'light',headTone:'palaceBlue',headShade:'palaceBlueShade',bodyTone:'palaceLeaf',bodyShade:'palaceLeafShade',extras:['tail','pin']},
 palace_gardens_maysa:{base:'ridge_ruba',head:'shayla',skin:'deep',headTone:'palacePlum',headShade:'palacePlumShade',bodyTone:'palaceGold',bodyShade:'palaceClayShade',extras:['khimar','pin']}
};
