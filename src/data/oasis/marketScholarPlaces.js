import {nativeTable,surfaceItem} from './nativePlaceTools.js';
// Mounted in the existing Contract room when the scholar registration is connected.
export const MARKET_SCHOLAR_ART=Object.fromEntries(['closed','open'].map(state=>['market-scholar-folio-'+state,{w:32,h:24,original:'scripts/build-market-scholar-assets.py'}]));
export const MARKET_SCHOLAR_OBJECTS=[
 {id:'market-scholar-shelf',kind:'bookshelf',x:5,y:1,w:2},
 {id:'market-scholar-window',kind:'window',x:22,y:1},
 nativeTable('market-master-folio-table',11,3,'Tahir keeps the Marketplace folio on this desk, separate from the current delivery record.'),
 surfaceItem('market-master-folio','market-scholar-folio-closed',11,3,'market-master-folio-table','market-scholar'),
];
export const MARKET_SCHOLAR_PEOPLE=[{id:'tahirmarketscholar',x:14,y:5,dir:'left',activity:'market-scholar'}];
