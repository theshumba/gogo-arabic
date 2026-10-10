import {FURNITURE} from '../furniture.js';

export const CONTINUING_HOME_GRID=Object.freeze({rows:8,columns:10});
export const CONTINUING_HOME_DISPLAY_LIMIT=80;
export const CONTINUING_HOME_AVAILABLE_RECORD_LIMIT=512;
export const CONTINUING_HOME_CLEAR_TILES=Object.freeze(
 Array.from({length:8},(_,row)=>Object.freeze({row,column:4})),
);

const plain=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&[Object.prototype,null].includes(Object.getPrototypeOf(value));
const cell=(row,column)=>Number.isInteger(row)&&Number.isInteger(column)&&row>=0&&row<8&&column>=0&&column<10;
const known=id=>typeof id==='string'&&Object.hasOwn(FURNITURE,id);
const clear=(row,column)=>CONTINUING_HOME_CLEAR_TILES.some(tile=>tile.row===row&&tile.column===column);

// Keep the legacy save intact. A proposed arrangement is accepted separately.
export function continuingHomeArrangement(home){
 if(!plain(home)||!Array.isArray(home.placementGrid)||home.placementGrid.length!==8||!home.placementGrid.every(row=>Array.isArray(row)&&row.length===10)||!Array.isArray(home.ownedFurniture))return null;
 const owned={};
 for(const entry of home.ownedFurniture){
  if(!plain(entry)||!known(entry.furnitureId)||!Number.isSafeInteger(entry.quantity)||entry.quantity<1||entry.quantity>80||Object.hasOwn(owned,entry.furnitureId))return null;
  owned[entry.furnitureId]=entry.quantity;
 }
 const placed={};
 for(const row of home.placementGrid)for(const id of row){
  if(id===null)continue;
  if(!known(id))return null;
  placed[id]=(placed[id]||0)+1;
  if(placed[id]>(owned[id]||0))return null;
 }
 return {placementGrid:home.placementGrid.map(row=>[...row]),ownedFurniture:home.ownedFurniture.map(entry=>({...entry})),owned,placed};
}

export function continuingHomeCanPlace(home,{row,column,furnitureId}={}){
 const arrangement=continuingHomeArrangement(home);
 return Boolean(arrangement&&cell(row,column)&&known(furnitureId)&&!clear(row,column)&&arrangement.placementGrid[row][column]===null&&(arrangement.placed[furnitureId]||0)<(arrangement.owned[furnitureId]||0));
}

export function continuingHomeProposePlacement(home,placement){
 if(!continuingHomeCanPlace(home,placement))return null;
 const next=continuingHomeArrangement(home);
 next.placementGrid[placement.row][placement.column]=placement.furnitureId;
 return {placementGrid:next.placementGrid,ownedFurniture:next.ownedFurniture};
}

export function continuingHomeProposeRemoval(home,{row,column}={}){
 const next=continuingHomeArrangement(home);
 if(!next||!cell(row,column)||next.placementGrid[row][column]===null)return null;
 next.placementGrid[row][column]=null;
 return {placementGrid:next.placementGrid,ownedFurniture:next.ownedFurniture};
}

export function continuingHomeClearRoute(home){
 const next=continuingHomeArrangement(home);
 return Boolean(next&&CONTINUING_HOME_CLEAR_TILES.every(({row,column})=>next.placementGrid[row][column]===null));
}

export function continuingHomeUtilities(home){
 const next=continuingHomeArrangement(home);
 if(!next)return null;
 const totals={Comfort:0,Knowledge:0,Hospitality:0,Barakah:0};
 for(const row of next.placementGrid)for(const id of row){
  const item=id&&FURNITURE[id];
  if(item&&Object.hasOwn(totals,item.utilityCategory))totals[item.utilityCategory]+=item.utilityValue||0;
 }
 return totals;
}

// Recorded discoveries are bounded references, never new learning or rewards.
export function continuingHomeDisplayRecords(records,{availableRecords=[]}={}){
 if(!Array.isArray(records)||records.length>CONTINUING_HOME_DISPLAY_LIMIT||!Array.isArray(availableRecords)||availableRecords.length>CONTINUING_HOME_AVAILABLE_RECORD_LIMIT)return null;
 const allowed=new Map(),unique=new Set();
 for(const record of availableRecords){
  if(!plain(record)||typeof record.id!=='string'||allowed.has(record.id)||!['account','discovery','crafted-object','manuscript'].includes(record.kind)||typeof record.sourceId!=='string'||!record.sourceId.length||record.sourceId.length>160)return null;
  allowed.set(record.id,record);
 }
 for(const record of records){
  const source=plain(record)&&allowed.get(record.id);
  if(!source||unique.has(record.id)||record.kind!==source.kind||record.sourceId!==source.sourceId)return null;
  unique.add(record.id);
 }
 return records.map(record=>({id:record.id,kind:record.kind,sourceId:record.sourceId}));
}
