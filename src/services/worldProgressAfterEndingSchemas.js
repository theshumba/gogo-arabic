import fixed from './cloudContinuitySlices.json' with {type:'json'};

const endingSources={
  nativeHost:{path:'.local/palaceEndingNativeHostComposition/ready-source-hashes.json',sha256:'10edcd801cec517ca520e11c4a233738450494199aedca117c3737f3568c9023'},
  nativeManifest:{path:'.local/palaceEndingNativeHostComposition/manifest-v5.json',sha256:'5af37b820907aedc1b8d3b6886dc081e7c6c84cf1ee4290205ae429bae44f3cb'},
  endingProposal:{path:'.local/palaceEndingRegistration/source-v4/proposal.json',sha256:'429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0'},
  journey:{file:'src/data/oasis/journey.js',path:'.local/palaceEndingRegistration/source-v4/candidates/src/data/oasis/journey.js',sha256:'06415c8d019498bd66b547b712c036aa89ab6eb4f7c43eafbaaaea09d0568d0e'},
  campaign:{file:'src/data/oasis/campaignJourney.js',path:'.local/palaceEndingRegistration/source-v4/candidates/src/data/oasis/campaignJourney.js',sha256:'b738a57b3543c33eca8d7f68d0df97bf399f8198ad774b820d306336887e77b6'},
  districts:{file:'src/data/oasis/coastalPlayerIntegrationRegistry.js',path:'.local/palaceEndingRegistration/source-v4/candidates/src/data/oasis/coastalPlayerIntegrationRegistry.js',sha256:'8478920ec14b2922403ceda00df86495b82935dd02e91a0bd6f48a4de4aacf88'},
  publicBackup:{file:'src/services/saveManager.js',path:'.local/palaceEndingNativeHostComposition/preparation3/candidates/src/services/saveManager.js',sha256:'3e98f50422d432b0087c7e897aa52eb97429e1ded011bda3639587705d3e9902'},
};
const journeyKeys=['version','coastalTravel','coastalIslets','coastalDeliveries','coastalVoyage','coastalScholar','palaceArrival','palaceChancery','palaceGallery','palaceGardens','palaceCouncil','palaceAudience','palaceScholar','palaceEnding','coastalBoatyard','mountainScholar','coastalArrival','mountainPass','mountainShelter','mountainWeather','mountainHearth','mountainHealer','mountainArrival','campDeparture','campStars','campStories','campWeavers','campHerds','campWelcome','harvest','farmWorkshops','animalCare','orchard','water','farmVillage','council','evening','exchange','makers','provisions','marketArrival','archives','observatory','scriptSchool','catalogue','binders','libraryEntrance','campaign','caravan','scholars','souk','spring','groves','road'];
const row=(id,edition,maps,atlasRows,addedSlices,sources)=>({version:1,id,edition,maps,atlasRows,
  allowedSlices:[...fixed.allowed,...addedSlices],addedSlices,journeyKeys,defaultDelta:'none',sources});
const freeze=value=>{if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
export const WORLD_PROGRESS_AFTER_ENDING_SCHEMAS=freeze({
  nativeEnding300:row('nativeEnding300-v1','palaceEnding300',300,286,[],endingSources),
  afterEndingLife304:row('afterEndingLife304-v1','continuingLifeAfterEnding304',304,292,['continuingLife'],{
    ...endingSources,
    publicBackup:{...endingSources.publicBackup,afterSHA256:'a02b57ac6757f7cb35c64d0e33915c70d3c6907fee1d24ef67cd5b99f908d735'},
    publicBackupRecipe:{path:'scripts/continuingLifeAfterEndingCompositionRecipes.mjs',sha256:'41f1cf5665f80f04441bdd20f17ff02effa6de54a652d9aa4e06f61b39cf6941'},
    afterEnding:{path:'.local/continuingLifeAfterEndingComposition/ready-source-hashes.json',sha256:'02a032671354c5d7e54d41b5b2bcaa620a0f6aca85784a40441de42772d95ba8'},
    rootExecution:{path:'.local/continuingLifeAfterEndingRootExecution/ready-source-hashes.json',sha256:'0dabab22b6c507a0923a6973dc61be7007137c964f6a36c505c22f560fb0d90a'},
    normalContinuation:{path:'.local/continuingLifeNormalPublicContinuation/ready-source-hashes.json',sha256:'73c3bd0af675f873aa08bf1620961c0d21029069f29bec9847651fe66c705fb1'},
    appliedSource:{path:'scripts/continuingLifeNormalPublicContinuationAppliedSource.mjs',sha256:'86b3d12257145e27b45c222a48e9abf7e1b13192025d3c0dd50d41395c2f2301'},
    lifeState:{file:'src/data/oasis/continuingLifeIntegrationState.js',path:'src/data/oasis/continuingLifeIntegrationState.js',sha256:'a89ef13bd77734b235599f3a206d71a8cb4b60918f1f24690c7c2299e57359bd'},
    life:{file:'src/data/oasis/continuingLife.js',path:'src/data/oasis/continuingLife.js',sha256:'dfcd22fffe7cb9f5621028317a9b3e13d68d97fe9573a39afdb5d8e40bfb6ea4'},
  }),
});
export function worldProgressAfterEndingSchema(name){
  const selected=WORLD_PROGRESS_AFTER_ENDING_SCHEMAS[name];
  if(!selected)throw Error('Unknown exact ending progress schema');
  return selected;
}
