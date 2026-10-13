import{validatePalaceEndingCampaign}from'./palaceEndingCampaign.js';
import{validatePalaceScholar}from'./palaceScholar.js';import{PALACE_SCHOLAR_PREVIOUS_PAGES}from'./palaceScholarCurriculum.js';
import { OASIS_WORDS } from './roadCurriculum.js';

export const CAMPAIGN_WORLDS = [
  ['oasis_village','Oasis'],['ancient_library','Ancient Library'],['desert_marketplace','Desert Marketplace'],['farmland','Farmland'],
  ['bedouin_camp','Bedouin Camp'],['mountain_village','Mountain Village'],['coastal_port','Coastal Port'],['royal_palace','Royal Palace'],
].map(([id,name],index)=>({id,name,page:index+1}));
export const OASIS_MASTER_WORDS=Object.keys(OASIS_WORDS);
export const OASIS_MASTER_FACTS=['roadOpen','grovesPassed','springPassed','soukPassed','scholarsPassed','caravanPassed'];
export const freshCampaignJourney=()=>({met:[],pages:[],arrivals:[]});
const PAGE_WORLDS=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village'];
export function applyCampaignEvent(state,event){
  if(!event)return;
  if(event.type==='meet'&&PAGE_WORLDS.includes(event.world)&&!state.met.includes(event.world))state.met.push(event.world);
  if(event.type==='page'&&PAGE_WORLDS.includes(event.world)){
    if(!state.met.includes(event.world))state.met.push(event.world);
    if(!state.pages.includes(event.world))state.pages.push(event.world);
  }
  if(event.type==='arrive'&&['ancient_library','desert_marketplace','farmland'].includes(event.world)&&!state.arrivals.includes(event.world))state.arrivals.push(event.world);
}
export function validateCampaignJourney(value,{demo=false,scholar,ending}={}){
  if(value===undefined)return freshCampaignJourney();
  const fail=()=>{throw new Error('This manuscript journey record is invalid. Your current game has not changed.');};
  if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(key=>!['met','pages','arrivals','ending'].includes(key)))fail();
  const out={};
  for(const key of ['met','pages','arrivals']){
    const allowed=key==='arrivals'?['ancient_library','desert_marketplace','farmland']:[...PAGE_WORLDS,'coastal_port','royal_palace'];
    if(!Array.isArray(value[key])||value[key].length>allowed.length||new Set(value[key]).size!==value[key].length||value[key].some(id=>!allowed.includes(id)))fail();
    out[key]=[...value[key]];
  }
  if(out.pages.some(id=>!out.met.includes(id)))fail();const s=validatePalaceScholar(scholar,{demo});if(Boolean(s.pageReceipt)!==out.pages.includes("royal_palace")||s.met&&!out.met.includes("royal_palace")||out.pages.includes("royal_palace")&&!demo&&!PALACE_SCHOLAR_PREVIOUS_PAGES.every(id=>out.pages.includes(id)))fail();
  return validatePalaceEndingCampaign({...out,...(value.ending?{ending:value.ending}:{})},{demo,scholar,ending});
}

export function campaignObjective(map,campaign=freshCampaignJourney(),facts={}){
  if(map==='libraryborder')return campaign.pages.includes('oasis_village')?'The Oasis page is yours. Follow the northern road between the stones to the Library entrance court.':facts.oasisMasterPassed?'Nabil has opened his folio on the western desk. Collect the first manuscript page.':'Nabil waits beside the western desk. Meet him after the six district trials for the Oasis scholar challenge.';
  if(map==='librarycourt')return campaign.arrivals.includes('ancient_library')?'Huda remembers your arrival. Talk to her about the three visitors, or enter the welcome reading room to the north.':'Meet Huda beside the welcome desk to your northwest and show the Oasis page.';
  return null;
}
