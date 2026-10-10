import baseline from './nativePeopleAtlasBaseline.json' with {type:'json'};

export const NATIVE_PEOPLE_BASELINE_ROWS=Object.freeze([...baseline.rows]);
export const NATIVE_PEOPLE_BASELINE_SHA256=baseline.sha256;
const directions=Object.freeze({down:0,left:1,right:2,up:3});

// New casts use a separate sheet. The owner-mixed original remains byte exact.
export function nativePeopleAtlasInfo(rows){
 if(!Array.isArray(rows)||rows.length<baseline.rowCount||rows.length>1024||new Set(rows).size!==rows.length)return null;
 if(rows.some(id=>typeof id!=='string'||!id.length||id.length>160))return null;
 if(baseline.rows.some((id,index)=>rows[index]!==id))return null;
 return {
  filename:rows.length===baseline.rowCount?baseline.filename:`people-cohort-${rows.length}.png`,
  rowCount:rows.length,width:256,height:rows.length*24,frameWidth:16,frameHeight:24,columns:16,
  legacyRowCount:baseline.rowCount,legacyPNG_SHA256:baseline.sha256,
 };
}

export function nativePeopleAtlasFrame(rows,{look,direction='down',walkFrame=0}={}){
 if(!nativePeopleAtlasInfo(rows)||!Object.hasOwn(directions,direction)||!Number.isInteger(walkFrame)||walkFrame<0||walkFrame>3)return null;
 const row=rows.indexOf(look);
 return row<0?null:row*16+directions[direction]*4+walkFrame;
}
