import {COASTAL_ARRIVAL_PALETTE} from './coastalArrivalArt.js';
export const COASTAL_DELIVERIES_PALETTE={...COASTAL_ARRIVAL_PALETTE};
const pieces={crane:[96,112],'warehouse-front':[96,80],bench:[48,24],'relay-rail':[48,48],'stock-rack':[80,64],'stock-rack-spares':[80,64],'stock-rack-wrapper':[80,64],'stock-rack-cord':[80,64],'dispatch-shelf':[80,48],'tools-rack':[80,48],'account-wall':[80,48],
 'station-empty':[32,24],'station-stock':[32,24],'station-packet-original':[32,24],'station-packet-slipped':[32,24],'station-packet-wet':[32,24],'station-packet-home':[32,24],'station-packet-quay':[32,24],'packet-held-original':[10,10],'packet-held-home':[10,10],'packet-held-quay':[10,10],
 'route-card':[32,24],'original-blank':[32,24],'original-home':[32,24],'original-quay':[32,24],'correction-blank':[32,24],'correction-home':[32,24],'correction-quay':[32,24],'inspection-blank':[32,24],'inspection-cord':[32,24],'inspection-wrapper':[32,24],'retired-empty':[32,24],'retired-cord':[32,24],'retired-wrapper':[32,24],'outcome-blank':[32,24],'outcome-cord':[32,24],'outcome-wrapper':[32,24],comparison:[32,24],'study-card':[32,24]};
export const COASTAL_DELIVERIES_ART=Object.fromEntries(Object.entries(pieces).map(([id,[w,h]])=>['coastalDeliveries-'+id,{w,h,original:'scripts/coastalDeliveriesStudy.py',review:'pending-owner-review'}]));
export const COASTAL_DELIVERIES_CAST_STYLE={
 coastalDeliveries_alya:{base:'ridge_hana',head:'hijab',skin:'light',headTone:'blueCloth',headShade:'blueShade',bodyTone:'leafCloth',bodyShade:'leafShade',extras:['pin','front']},
 coastalDeliveries_taha:{base:'ridge_kamal',head:'ghutra',skin:'tan',headTone:'linen',headShade:'linenShade',bodyTone:'plumCloth',bodyShade:'plumShade',extras:['belt','front']},
 coastalDeliveries_mazen:{base:'ridge_mahir',head:'kufi',skin:'deep',headTone:'leafCloth',headShade:'leafShade',bodyTone:'clayCloth',bodyShade:'clayShade',extras:['belt','front']},
 coastalDeliveries_nisrin:{base:'ridge_zayna',head:'khimar',skin:'dark',headTone:'clayCloth',headShade:'clayShade',bodyTone:'blueCloth',bodyShade:'blueShade',extras:['khimar','pin']},
 coastalDeliveries_suhaila:{base:'ridge_ruba',head:'shayla',skin:'tan',headTone:'linen',headShade:'linenShade',bodyTone:'plumCloth',bodyShade:'plumShade',extras:['tail','pin']},
 coastalDeliveries_hani:{base:'ridge_mahir',head:'turban',skin:'light',headTone:'blueCloth',headShade:'blueShade',bodyTone:'linen',bodyShade:'linenShade',extras:['imamah_tail','belt']},
};
export const COASTAL_DELIVERIES_ART_STATUS={viewport:256,tile:16,cast:[16,24],faceless:true,productionRegistered:false,ownerReview:'pending'};
