import {PALACE_COUNCIL_WORD_ART} from './palaceCouncilTeaching.js';
import {PALACE_GARDENS_PALETTE} from './palaceGardensArt.js';
export const PALACE_COUNCIL_PALETTE={...PALACE_GARDENS_PALETTE};
const pieces={'office': [96, 80], 'assembly-board': [48, 48], 'council-seats': [80, 32], 'overview': [32, 24], 'one-proposal': [32, 24], 'two-proposal': [32, 24], 'one-window': [32, 24], 'two-windows': [32, 24], 'one-decision': [32, 24], 'two-decision': [32, 24], 'pending-action': [32, 24], 'reviewed': [32, 24], 'marginal-note': [32, 24], 'blank': [32, 24], 'study': [32, 24]};
export const PALACE_COUNCIL_ART={...Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['palaceCouncil-'+id,{w,h,original:'scripts/palaceCouncilStudy.py'}])),...PALACE_COUNCIL_WORD_ART};
export const PALACE_COUNCIL_CAST_STYLE={
 palace_council_nizar:{base:'ridge_kamal',head:'imamah',skin:'tan',headTone:'palaceLeaf',headShade:'palaceLeafShade',bodyTone:'palaceLinen',bodyShade:'palaceLinenShade',extras:['tail','belt']},
 palace_council_lama:{base:'ridge_hana',head:'wrap',skin:'light',headTone:'palaceGold',headShade:'palaceClayShade',bodyTone:'palaceLeaf',bodyShade:'palaceLeafShade',extras:['pin','belt']},
 palace_council_safiyya:{base:'ridge_zayna',head:'khimar',skin:'deep',headTone:'palaceLinen',headShade:'palaceLinenShade',bodyTone:'palaceBlue',bodyShade:'palaceBlueShade',extras:['front','imamah_tail']},
 palace_council_afaf:{base:'ridge_ruba',head:'shayla',skin:'dark',headTone:'palaceClay',headShade:'palaceClayShade',bodyTone:'palaceGold',bodyShade:'palaceClayShade',extras:['belt']},
 palace_council_ghada:{base:'ridge_hana',head:'hijab',skin:'light',headTone:'palaceBlue',headShade:'palaceBlueShade',bodyTone:'palaceLeaf',bodyShade:'palaceLeafShade',extras:['tail','pin']},
 palace_council_abeer:{base:'ridge_ruba',head:'sport',skin:'deep',headTone:'palacePlum',headShade:'palacePlumShade',bodyTone:'palaceGold',bodyShade:'palaceClayShade',extras:['khimar','pin']}
};
