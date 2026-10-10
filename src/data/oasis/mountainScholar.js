import {MOUNTAIN_ARRIVAL_LINES} from './mountainArrivalLines.js';
import {MOUNTAIN_HEALER_LINES} from './mountainHealerLines.js';
import {MOUNTAIN_HEARTH_LINES} from './mountainHearthLines.js';
import {MOUNTAIN_WEATHER_LINES} from './mountainWeatherLines.js';
import {MOUNTAIN_SHELTER_LINES} from './mountainShelterLines.js';
import {MOUNTAIN_PASS_LINES} from './mountainPassLines.js';
import {MOUNTAIN_SCHOLAR_MAP} from './mountainScholarPlaces.js';
import {MOUNTAIN_SCHOLAR_FACTS,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,MOUNTAIN_SCHOLAR_WORLD} from './mountainScholarCurriculum.js';

// Purposeful optional recaps. These records never grant word strength or speech evidence.
export const MOUNTAIN_SCHOLAR_RECAPS=[
 {id:'arrival',title:'Ask before choosing',line:'maAskNeed',model:MOUNTAIN_ARRIVAL_LINES.maAskNeed,words:['haja'],account:'Kamal chose where to rest after you asked what he needed.'},
 {id:'healer',title:'Keep two requests separate',line:'mhAskVisitors',model:MOUNTAIN_HEALER_LINES.mhAskVisitors,words:['zaair','haja'],account:'The waiting court kept each visitor’s request and permitted message separate from diagnosis or treatment.'},
 {id:'hearth',title:'Preserve the promise of rest',line:'htKeepRest',model:MOUNTAIN_HEARTH_LINES.htKeepRest,words:['waqt','raha'],account:'A changed supper plan preserved the promised rest and the actual shared stock.'},
 {id:'weather',title:'Keep uncertainty visible',line:'wwNotCertain',model:MOUNTAIN_WEATHER_LINES.wwNotCertain,words:['tawaqqu'],account:'The older expectation remained beside the two checked observations. Tomorrow’s weather stayed uncertain.'},
 {id:'shelter',title:'Promise a check',line:'wsNoWeatherPromise',model:MOUNTAIN_SHELTER_LINES.wsNoWeatherPromise,words:['waad','fahs'],account:'Two inspected places met separate needs. Tomorrow’s promise was to return and check, without guaranteeing weather.'},
 {id:'departure',title:'A future plan has a condition',line:'wpConditionNotForecast',model:MOUNTAIN_PASS_LINES.wpConditionNotForecast,words:['shart','fahs','rahil'],account:'The three checked stages, earlier retelling and corrected detail stayed together. The guide agreed to check before departure.'},
].map(r=>({...r,map:MOUNTAIN_SCHOLAR_MAP,object:'mountain-scholar-'+r.id+'-card'}));
export const MOUNTAIN_SCHOLAR_PAGE={world:MOUNTAIN_SCHOLAR_WORLD,number:6,title:'The sixth manuscript page',heading:'Page 6 of 8: the checked plan.',text:'Ask what each person needs, keep the old account beside its correction and say what must be checked before the next step. A promise names what you will do; it does not guarantee the weather. This page stays in your manuscript collection.'};
export const freshMountainScholar=()=>({version:1,met:false,models:[],readings:[],returned:false});
export function validateMountainScholar(value){
 if(value===undefined)return freshMountainScholar();
 const fail=()=>{throw new Error('This Mountain scholar account is invalid. Your current game has not changed.');};
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).sort().join(',')!==Object.keys(freshMountainScholar()).sort().join(',')||value.version!==1||typeof value.met!=='boolean'||typeof value.returned!=='boolean')fail();
 const ids=MOUNTAIN_SCHOLAR_RECAPS.map(r=>r.id),list=a=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!ids.includes(id)))fail();return [...a];};
 const models=list(value.models),readings=list(value.readings);
 if(readings.some(id=>!models.includes(id))||!value.met&&(models.length||readings.length||value.returned))fail();
 return {version:1,met:value.met,models,readings,returned:value.returned};
}
export function applyMountainScholarEvent(current,event){
 let s;try{s=validateMountainScholar(current);}catch{return false;}
 if(event?.type==='meet'&&!s.met)s.met=true;
 else if(event?.type==='recap-model'&&s.met){const r=MOUNTAIN_SCHOLAR_RECAPS.find(r=>r.id===event.id&&r.line===event.line);if(!r||s.models.includes(r.id))return false;s.models.push(r.id);}
 else if(event?.type==='recap'&&s.met&&s.models.includes(event.id)&&!s.readings.includes(event.id))s.readings.push(event.id);
 else if(event?.type==='return'&&s.met&&!s.returned)s.returned=true;
 else return false;
 try{Object.assign(current,validateMountainScholar(s));return true;}catch{return false;}
}
export function mountainScholarPrerequisites(root,demo=false){
 return Boolean(demo||MOUNTAIN_SCHOLAR_FACTS.every(f=>root.opening?.facts?.[f]===true)&&MOUNTAIN_SCHOLAR_PREVIOUS_PAGES.every(id=>root.oasisJourney?.campaign?.pages?.includes(id)));
}
export function mountainScholarObjective(map,campaign={},facts={}){
 if(map!==MOUNTAIN_SCHOLAR_MAP)return null;
 if(campaign.pages?.includes(MOUNTAIN_SCHOLAR_WORLD))return 'Your sixth manuscript page is remembered. Return to the Mountain people, studies and Adila’s desk whenever you like.';
 if(facts.mountainMasterPassed)return 'Adila offers the sixth manuscript page from the supported folio.';
 if(MOUNTAIN_SCHOLAR_FACTS.every(f=>facts[f]===true)&&MOUNTAIN_SCHOLAR_PREVIOUS_PAGES.every(id=>campaign.pages?.includes(id)))return 'Meet Adila beside the manuscript-room desk for the Mountain scholar challenge. Six regional accounts are available to revisit.';
 return 'Pass all six Mountain district trials and keep the five earlier pages before the scholar challenge.';
}
