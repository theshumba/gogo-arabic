import {worldStreamingContinuationEquipment} from './worldStreamingContinuationContracts.js';
// A missing equipment overlay does not remove owned equipment or stats. Never substitutes bag icons or costume rows.
export function worldStreamingContinuationEquipmentState(scene,database,equipped,catalogue,receipt){
 const rows=worldStreamingContinuationEquipment(database,equipped,catalogue);
 for(const row of rows)if(row.asset){
  if(!receipt.keys.includes(row.key)||!scene.textures.exists(row.key))throw Error('Equipment picture was not prepared');
  if(row.asset.frameWidth!==16||row.asset.frameHeight!==24)throw Error('Equipment overlay has no exact native body anchor');
 }
 return {rows,usableStats:true,visualGaps:rows.filter(row=>!row.asset).map(row=>row.id),languageEvidence:0};
}
