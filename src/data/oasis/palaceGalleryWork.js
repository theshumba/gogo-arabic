export const PALACE_GALLERY_VARIANTS=['book-to-line','line-to-book'];
export const palaceGalleryOriginalPassage=v=>v==='book-to-line'?'pgBookPassage':v==='line-to-book'?'pgLinePassage':null;
export const palaceGalleryCorrectedPassage=v=>v==='book-to-line'?'pgLinePassage':v==='line-to-book'?'pgBookPassage':null;
export const palaceGalleryNarrativeForm=line=>line==='pgBookPassage'?'pgBookAccusative':line==='pgLinePassage'?'pgLineAccusative':null;
export const palaceGalleryNarrativeMeaning=line=>line==='pgBookPassage'?'book-read':line==='pgLinePassage'?'line-read':null;
export const freshPalaceGalleryWork=()=>({version:1,variant:null,comparisons:[],amended:false,retainedOriginal:false,revisionCompared:false,proofChecked:false,reported:false});
export function palaceGalleryComparisons(s){return [
 {id:'declaration',passage:'pgDeclaration',ending:'pgBookNominative',meaning:'book-present',map:'palaceGalleryComparison',object:'palaceGallery-declaration-card'},
 {id:'narrative',passage:palaceGalleryOriginalPassage(s.variant),ending:palaceGalleryNarrativeForm(palaceGalleryOriginalPassage(s.variant)),meaning:palaceGalleryNarrativeMeaning(palaceGalleryOriginalPassage(s.variant)),map:'palaceGalleryComparison',object:'palaceGallery-narrative-card'},
 {id:'source',passage:'pgSourcePassage',ending:'pgBookGenitive',meaning:'paper-from-book',map:'palaceGalleryComparison',object:'palaceGallery-source-card'},
 ];}
export const palaceGalleryRevision=s=>({id:'amendment',passage:palaceGalleryCorrectedPassage(s.variant),ending:palaceGalleryNarrativeForm(palaceGalleryCorrectedPassage(s.variant)),meaning:palaceGalleryNarrativeMeaning(palaceGalleryCorrectedPassage(s.variant)),map:'palaceGalleryAmendment',object:'palaceGallery-revision-card'});
const exact=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
export function validatePalaceGalleryWork(v){if(v===undefined)return freshPalaceGalleryWork();const fail=()=>{throw Error('Invalid Gallery comparison record. Your current game has not changed.');};
 if(!exact(v,Object.keys(freshPalaceGalleryWork()))||v.version!==1||![null,...PALACE_GALLERY_VARIANTS].includes(v.variant)||['amended','retainedOriginal','revisionCompared','proofChecked','reported'].some(k=>typeof v[k]!=='boolean')||!Array.isArray(v.comparisons)||v.comparisons.length>3||v.comparisons.some((id,i)=>id!==palaceGalleryComparisons(v)[i].id)||v.variant===null&&(v.comparisons.length||v.amended||v.retainedOriginal||v.revisionCompared||v.proofChecked||v.reported)||v.amended&&v.comparisons.length!==3||v.retainedOriginal&&!v.amended||v.revisionCompared&&!v.retainedOriginal||v.proofChecked&&!v.revisionCompared||v.reported&&!v.proofChecked)fail();return {...v,comparisons:[...v.comparisons]};}
export function applyPalaceGalleryWorkEvent(s,e){if(!e)return false;
 if(e.type==='begin'&&s.variant===null&&PALACE_GALLERY_VARIANTS.includes(e.variant)){s.variant=e.variant;return true;}
 if(e.type==='compare'&&s.variant&&!s.amended){const spec=palaceGalleryComparisons(s)[s.comparisons.length];if(spec&&e.id===spec.id&&e.passage===spec.passage&&e.ending===spec.ending&&e.meaning===spec.meaning){s.comparisons.push(spec.id);return true;}}
 if(e.type==='amend'&&s.comparisons.length===3&&!s.amended&&e.passage===palaceGalleryCorrectedPassage(s.variant)){s.amended=true;return true;}
 if(e.type==='retain-original'&&s.amended&&!s.retainedOriginal){s.retainedOriginal=true;return true;}
 if(e.type==='compare-amendment'&&s.retainedOriginal&&!s.revisionCompared){const spec=palaceGalleryRevision(s);if(e.passage===spec.passage&&e.ending===spec.ending&&e.meaning===spec.meaning){s.revisionCompared=true;return true;}}
 if(e.type==='check-proof'&&s.revisionCompared&&!s.proofChecked){s.proofChecked=true;return true;}
 if(e.type==='report'&&s.proofChecked&&!s.reported){s.reported=true;return true;}return false;
}

export const palaceGalleryComparisonModels=spec=>spec.id==='declaration'?['pgDeclaration','pgSourcePassage','pgBookNominative','pgBookGenitive']:spec.id==='source'?['pgSourcePassage','pgDeclaration','pgBookGenitive','pgBookNominative']:['pgBookPassage','pgLinePassage','pgBookAccusative','pgLineAccusative'];
