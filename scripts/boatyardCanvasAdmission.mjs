// Read-only attempted-point evidence around the unchanged trusted V8 pointer.
import {guardedBoatyardPointer} from './guardedBoatyardPointer.mjs';
export const boatyardCanvasAdmissionEvidence=[];
export const BOATYARD_CANVAS_ADMISSION_CLICK_BUDGET=1500;
async function snapshot(page,point){
 return page.evaluate(point=>{
  const visible=e=>Boolean(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
  const rect=e=>{const b=e.getBoundingClientRect();return{x:b.x,y:b.y,width:b.width,height:b.height};};
  const canvases=[...document.querySelectorAll('[aria-label="Opening world"] canvas')].filter(visible);
  const guides=[...document.querySelectorAll('[data-opening-guide]')].filter(visible);
  const dialogs=[...document.querySelectorAll('[role="dialog"]')].filter(visible);
  const hit=Number.isFinite(point?.x)&&Number.isFinite(point?.y)?document.elementFromPoint(point.x,point.y):null;
  return{viewport:{width:innerWidth,height:innerHeight},canvasCount:canvases.length,canvases:canvases.map(rect),guides:guides.map(rect),dialogs:dialogs.map(e=>({label:e.getAttribute('aria-label'),question:e.querySelector('[data-opening-question]')?.getAttribute('data-opening-question')||null})),hit:hit?{tag:hit.tagName,role:hit.getAttribute('role'),label:hit.getAttribute('aria-label'),isOpeningCanvas:hit.tagName==='CANVAS'&&Boolean(hit.closest('[aria-label="Opening world"]')),inOpeningGuide:Boolean(hit.closest('[data-opening-guide]')),inDialog:Boolean(hit.closest('[role="dialog"]'))}:null,documentVisibility:document.visibilityState};
 },point);
}
export async function boatyardCanvasAdmissionPointer(page,point,{opening,beforeOpening,evidence,admissions=boatyardCanvasAdmissionEvidence}={}){
 const row={sequence:admissions.length+1,point:{x:point?.x,y:point?.y},startedAtUTC:new Date().toISOString(),finishedAtUTC:null,elapsedMilliseconds:null,clickBudgetMilliseconds:BOATYARD_CANVAS_ADMISSION_CLICK_BUDGET,beforeOpeningPose:beforeOpening?{map:beforeOpening.map,position:structuredClone(beforeOpening.position)}:null,status:'pending',before:null,after:null,error:null,forced:false,readOnly:true,learningCredit:false,originalPointerCalled:false};
 const started=performance.now();admissions.push(row);
 try{
  try{row.before=await snapshot(page,point);}catch(error){row.beforeSnapshotError={name:error.name,message:error.message};}
  row.originalPointerCalled=true;
  const delivered=await guardedBoatyardPointer(page,point,{opening,beforeOpening,evidence});
  row.status=delivered?'delivered':'review-blocked';return delivered;
 }catch(error){row.status='error';row.error={name:error.name,message:error.message,stack:error.stack};throw error;}
 finally{
  try{row.after=await snapshot(page,point);}catch(error){row.afterSnapshotError={name:error.name,message:error.message};}
  row.finishedAtUTC=new Date().toISOString();row.elapsedMilliseconds=Math.round(performance.now()-started);
 }
}
