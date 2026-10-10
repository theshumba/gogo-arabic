import {COASTAL_ARRIVAL_LINES} from './coastalArrivalLines.js';
import {COASTAL_BOATYARD_LINES} from './coastalBoatyardLines.js';
import {COASTAL_TRAVEL_LINES} from './coastalTravelLines.js';
import {COASTAL_ISLETS_LINES} from './coastalIsletsLines.js';
import {COASTAL_DELIVERIES_LINES} from './coastalDeliveriesLines.js';
import {COASTAL_VOYAGE_LINES} from './coastalVoyageLines.js';
import {coastalArrivalStoryReady} from './coastalArrivalReadiness.js';
import {coastalBoatyardStoryReady} from './coastalBoatyardReadiness.js';
import {coastalTravelStoryReady} from './coastalTravelReadiness.js';
import {coastalIsletsStoryReady} from './coastalIsletsReadiness.js';
import {coastalDeliveriesStoryReady} from './coastalDeliveriesReadiness.js';
import {coastalVoyageStoryReady} from './coastalVoyageReadiness.js';
import {coastalVoyageAvailable} from './coastalVoyageCommands.js';
import {COASTAL_SCHOLAR_MAP} from './coastalScholarPlaces.js';
import {COASTAL_SCHOLAR_FACTS,COASTAL_SCHOLAR_PREVIOUS_PAGES,COASTAL_SCHOLAR_WORLD,COASTAL_SCHOLAR_DISTRICT_KEYS} from './coastalScholarCurriculum.js';
export const COASTAL_SCHOLAR_STORY_CHECKS=[coastalArrivalStoryReady,coastalBoatyardStoryReady,coastalTravelStoryReady,coastalIsletsStoryReady,coastalDeliveriesStoryReady,coastalVoyageStoryReady];
const bank={...COASTAL_ARRIVAL_LINES,...COASTAL_BOATYARD_LINES,...COASTAL_TRAVEL_LINES,...COASTAL_ISLETS_LINES,...COASTAL_DELIVERIES_LINES,...COASTAL_VOYAGE_LINES};
// Six useful optional recaps never gate the challenge or page, grant strength or claim speech assessment.
export const COASTAL_SCHOLAR_RECAPS=[
 {id:'arrival',title:'Retain the first delivery',line:'caKeepBoth',words:['sijill','tasheeh'],account:'The first crate delivery stayed intact beside its corrected manifest.'},
 {id:'boatyard',title:'Retain actual material use',line:'cbChangeMeasurement',words:['sijill','tasheeh'],account:'The repaired hull and sail kept the measured work account beside the original estimate.'},
 {id:'travel',title:'Ask for the actual meeting account',line:'ctRecordedEvening',words:['tarikh','khutta'],account:'The earlier arrival-date account remained beside the supported meeting correction.'},
 {id:'islets',title:'Remember the observed feature',line:'ciWatchDirections',words:['maalam','dhakira'],account:'The outward clue stayed beside the actual landmark and the returned route.'},
 {id:'deliveries',title:'Keep contents distinct from wrapping',line:'cdContentsOne',words:['muhtawa','rizma'],account:'One document remained inside the packet when only its failed outer material was replaced.'},
 {id:'voyage',title:'Distinguish past stops from next boarding',line:'cvPastNotPlan',words:['murur','maal'],account:'Two stop stamps and land-road arrival became the past account; boarding remained a next arrangement.'},
].map(r=>({...r,map:COASTAL_SCHOLAR_MAP,object:'coastalScholar-recap-'+r.id+'-card',model:bank[r.line]}));
export const COASTAL_SCHOLAR_PAGE={world:COASTAL_SCHOLAR_WORLD,number:7,title:'The seventh manuscript page',heading:'Page 7 of 8: the remembered journey.',text:'Ask what happened, preserve the earlier account, check the actual route and keep the next plan separate. A destination named in a plan becomes an observed arrival only after the journey. Return to the Coastal people and their work whenever you like.'};
export const freshCoastalScholar=()=>({version:1,revision:0,met:false,models:[],readings:[],returned:false,pageVisited:false,demoSkips:[]});
export function validateCoastalScholar(value,{demo=false}={}){if(value===undefined)return freshCoastalScholar();const fail=()=>{throw Error('Invalid Coastal scholar account. Your current game has not changed.');};if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).sort().join('|')!==Object.keys(freshCoastalScholar()).sort().join('|')||value.version!==1||!Number.isInteger(value.revision)||value.revision!==Number(value.met)+value.models?.length+value.readings?.length+Number(value.returned)+Number(value.pageVisited)+value.demoSkips?.length||['met','returned','pageVisited'].some(k=>typeof value[k]!=='boolean'))fail();const ids=COASTAL_SCHOLAR_RECAPS.map(r=>r.id),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];},models=list(value.models,ids),readings=list(value.readings,ids),demoSkips=list(value.demoSkips,['meet','trial','page','recaps']);if(readings.some(id=>!models.includes(id))||!value.met&&(models.length||readings.length||value.returned||value.pageVisited)||!demo&&demoSkips.length)fail();return {...value,models,readings,demoSkips};}
export function coastalScholarPrerequisites(root,demo=false){if(demo)return true;const pages=root.oasisJourney?.campaign?.pages;return Boolean(Array.isArray(pages)&&new Set(pages).size===pages.length&&COASTAL_SCHOLAR_PREVIOUS_PAGES.every(id=>pages.includes(id))&&coastalVoyageAvailable(root)&&COASTAL_SCHOLAR_FACTS.every(f=>root.opening?.facts?.[f]===true)&&COASTAL_SCHOLAR_DISTRICT_KEYS.every((id,i)=>COASTAL_SCHOLAR_STORY_CHECKS[i](root.oasisJourney?.[id])&&root.opening?.trialHistory?.some(t=>t.district===id&&t.status==='passed'&&(!t.missed||t.missed.length===0))));}
export function coastalScholarPassed(root){return coastalScholarPrerequisites(root)&&root.opening?.facts?.coastalMasterPassed===true&&root.opening?.trialHistory?.some(t=>t.district==='coastalMaster'&&t.status==='passed'&&(!t.missed||t.missed.length===0));}
export function coastalScholarObjective(map,campaign={},facts={}){if(map!==COASTAL_SCHOLAR_MAP)return null;if(campaign.pages?.includes(COASTAL_SCHOLAR_WORLD))return 'Your seventh page is remembered. Return to Maryam, the six Coastal districts and their optional accounts.';if(facts.coastalMasterPassed)return 'Visit the separate supported folio after Maryam’s actual scholar pass.';return 'Prepare the exact Coastal word bank and meet Maryam after all six genuine district stories and trials. Optional recap readings do not gate the challenge or page.';}
