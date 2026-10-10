import {COASTAL_ARRIVAL_PALETTE} from './coastalArrivalArt.js';
export const COASTAL_VOYAGE_PALETTE={...COASTAL_ARRIVAL_PALETTE};
const pieces={'station-front':[96,80],'cabin-front':[96,80],'moored-boat':[128,96],'road-arch':[80,112],bench:[48,24],'passage-rail':[48,48],'arrangement-wall':[80,64],'captain-wall':[80,64],'stamp-rack-full':[80,64],'stamp-rack-three':[80,64],'stamp-rack-two':[80,64],'stamp-rack-one':[80,64],'stamp-rack-empty':[80,64],'route-card':[32,24],comparison:[32,24],'study-card':[32,24],'earlier-blank':[32,24],'earlier-office':[32,24],'earlier-cabin':[32,24],'next-blank':[32,24],'next-office':[32,24],'next-cabin':[32,24],'past-blank':[32,24],'past-office':[32,24],'past-cabin':[32,24],'stop-unchecked-office':[32,24],'stop-unchecked-cabin':[32,24],'stop-checked-office':[32,24],'stop-checked-cabin':[32,24],'road-unchecked':[32,24],'road-checked':[32,24],'strip-supported-blank':[32,24],'strip-supported-empty':[32,24]};
for(const stage of ['original','first-office','first-cabin','two-office','two-cabin']){pieces['strip-supported-'+stage]=[32,24];pieces['strip-held-'+stage]=[10,12];}
export const COASTAL_VOYAGE_ART=Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['coastalVoyage-'+id,{w,h,original:'scripts/coastalVoyageStudy.py',review:'pending-owner-review'}]));
export const COASTAL_VOYAGE_CAST_STYLE={
 coastalVoyage_zaki:{base:'ridge_kamal',head:'ghutra',skin:'light',headTone:'leafCloth',headShade:'leafShade',bodyTone:'linen',bodyShade:'linenShade',extras:['belt','front']},
 coastalVoyage_basim:{base:'ridge_mahir',head:'turban',skin:'dark',headTone:'clayCloth',headShade:'clayShade',bodyTone:'blueCloth',bodyShade:'blueShade',extras:['imamah_tail','belt']},
 coastalVoyage_amira:{base:'ridge_hana',head:'hijab',skin:'tan',headTone:'plumCloth',headShade:'plumShade',bodyTone:'linen',bodyShade:'linenShade',extras:['pin','front']},
 coastalVoyage_safiya:{base:'ridge_zayna',head:'khimar',skin:'deep',headTone:'blueCloth',headShade:'blueShade',bodyTone:'leafCloth',bodyShade:'leafShade',extras:['khimar','pin']},
 coastalVoyage_rashid:{base:'ridge_mahir',head:'kufi',skin:'light',headTone:'linen',headShade:'linenShade',bodyTone:'clayCloth',bodyShade:'clayShade',extras:['belt','front']},
 coastalVoyage_amin:{base:'ridge_mahir',head:'shemagh',skin:'tan',headTone:'plumCloth',headShade:'plumShade',bodyTone:'leafCloth',bodyShade:'leafShade',extras:['belt','front']},
};
export const COASTAL_VOYAGE_ART_STATUS={viewport:256,tile:16,cast:[16,24],faceless:true,productionRegistered:false,ownerReview:'pending'};
