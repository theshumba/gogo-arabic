import{freshPalaceScholar,validatePalaceScholar}from'./palaceScholar.js';
export const PALACE_SCHOLAR_DEMO_MOMENTS=['meeting','trial','folio','collected','recaps'];
export function palaceScholarDemoMoment(id){if(!PALACE_SCHOLAR_DEMO_MOMENTS.includes(id))return null;const s=freshPalaceScholar();if(id!=='meeting')s.met=true;if(['folio','collected'].includes(id))s.demoTrialPassed=true;if(id==='collected')s.pageReceipt={world:'royal_palace',folio:'palaceScholar-folio-card',trialId:'demo-palace-scholar-trial',at:1,demo:true};return validatePalaceScholar(s,{demo:true});}
