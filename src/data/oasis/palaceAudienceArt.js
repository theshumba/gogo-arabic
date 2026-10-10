import{PALACE_AUDIENCE_WORD_ART}from'./palaceAudienceTeaching.js';import{PALACE_GARDENS_PALETTE}from'./palaceGardensArt.js';export const PALACE_AUDIENCE_PALETTE={...PALACE_GARDENS_PALETTE};
const pieces={office:[96,80],'return-pergola':[48,48],'audience-lectern':[80,32],portfolio:[16,16],overview:[32,24],'original-reversed':[32,24],'original-overclaimed':[32,24],'seven-pages':[32,24],sequence:[32,24],'seven-slots':[32,24],'corrected-sequence':[32,24],'corrected-count':[32,24],reviewed:[32,24],'marginal-note':[32,24],continuing:[32,24],blank:[32,24],study:[32,24]};
export const PALACE_AUDIENCE_ART={...Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['palaceAudience-'+id,{w,h,original:'scripts/palaceAudienceStudy.py'}])),...PALACE_AUDIENCE_WORD_ART};
export const PALACE_AUDIENCE_CAST_STYLE={
 palace_audience_amira:{base:'ridge_zayna',head:'khimar',skin:'light',headTone:'palacePlum',headShade:'palaceInk',bodyTone:'palaceGold',bodyShade:'palaceClayShade',extras:['tail','belt']},
 palace_audience_hilal:{base:'ridge_kamal',head:'imamah',skin:'tan',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceLeaf',bodyShade:'palaceLeafShade',extras:['imamah_tail','belt']},
 palace_audience_zakiyya:{base:'ridge_hana',head:'hijab',skin:'deep',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceBlue',bodyShade:'palaceBlueShade',extras:['front','pin']},
 palace_audience_ghassan:{base:'ridge_kamal',head:'imamah',skin:'dark',headTone:'palaceGold',headShade:'palaceClayShade',bodyTone:'palacePlum',bodyShade:'palaceInk',extras:['belt','tail']},
 palace_audience_afnan:{base:'ridge_zayna',head:'khimar',skin:'light',headTone:'palaceLeaf',headShade:'palaceLeafShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['pin','tail']},
 palace_audience_rafid:{base:'ridge_kamal',head:'imamah',skin:'medium',headTone:'palaceBlue',headShade:'palaceBlueShade',bodyTone:'palaceClay',bodyShade:'palaceClayShade',extras:['belt','imamah_tail']}
};
