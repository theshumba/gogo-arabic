import fixed from './cloudContinuitySlices.json' with {type:'json'};
import {cloudContinuityNormal,cloudContinuityEncode,cloudContinuityHash} from './cloudContinuityPolicy.js';
import {worldProgressMigrationRead,worldProgressMigrationWithoutPersist as noPersist} from './worldProgressMigrationCodec.js';
import {cloudSnapshotContinuationStable as stable,cloudSnapshotContinuationFields as fields} from './cloudSnapshotContinuationPolicy.js';
import {freshOasisJourney,validateOasisJourney} from '../data/oasis/journey.js';
import {readBackup} from './saveManager.js';
import {validateContinuingLife,freshContinuingLife,continuingLifeAvailable} from '../data/oasis/continuingLife.js';
import {NATIVE_TRIALS} from '../data/oasis/districtTrials.js';
import {PALACE_ENDING_PAGES} from '../data/oasis/palaceEnding.js';
import {palaceEndingPrerequisites} from '../data/oasis/palaceEndingCommands.js';
import {palaceScholarPrerequisites,palaceScholarPassed} from '../data/oasis/palaceScholarReadiness.js';
import {coastalScholarPassed} from '../data/oasis/coastalScholar.js';
import {worldProgressAfterEndingSchema} from './worldProgressAfterEndingSchemas.js';
import {worldProgressAfterEndingAppliedBinding as applied} from './worldProgressAfterEndingBinding.js';

const markerKeys=['format','version','schema','registrySHA256','originalSHA256','delta','sourceOnly'];
const masterIds=['oasisMaster','libraryMaster','marketMaster','farmlandMaster','campMaster','mountainMaster','coastalMaster','palaceMaster'];
function earnedPages(root){
  const journey=root.oasisJourney,pages=journey.campaign.pages,opening=root.opening;
  if(pages.some((page,i)=>page!==PALACE_ENDING_PAGES[i]))throw Error('Normal manuscript pages must retain their earned ordered prefix');
  for(let i=0;i<pages.length;i++){
    const id=masterIds[i],spec=NATIVE_TRIALS[id],trial=opening?.trialHistory?.findLast(t=>t.district===id&&t.status==='passed'&&Array.isArray(t.missed)&&t.missed.length===0);
    if(!spec||opening?.facts?.[spec.fact]!==true||(spec.requires||[]).some(f=>opening.facts[f]!==true)||!trial||typeof trial.id!=='string'||!trial.id||!Number.isFinite(trial.completedAt)||trial.completedAt<=0)
      throw Error('Earned manuscript page requires its retained perfect master history and prerequisites: '+pages[i]);
    if(pages[i]==='coastal_port'&&!coastalScholarPassed(root))throw Error('The earned Coastal page requires its authored six-district history');
    if(pages[i]==='royal_palace'){
      const actual=palaceScholarPassed(root),receipt=journey.palaceScholar.pageReceipt;
      if(!palaceScholarPrerequisites(root)||!actual||!receipt||receipt.trialId!==actual.id||receipt.demo!==false||receipt.at<actual.completedAt)
        throw Error('The earned eighth page must retain its matching actual master and later folio receipt');
    }
  }
  if(journey.palaceEnding.phase!=='idle'&&!palaceEndingPrerequisites(root))throw Error('The played ending requires its exact eight earned pages');
}
export async function worldProgressAfterEndingScope(schema,crypto=globalThis.crypto){
  const registered=worldProgressAfterEndingSchema(schema),registrySHA256=await cloudContinuityHash(stable(registered),crypto);
  if(Object.keys(freshOasisJourney()).sort().join('|')!==[...registered.journeyKeys].sort().join('|'))
    throw Error('The supplied exact NativeEnding300 journey validator must be linked');
  if(applied!==null){
    fields(applied,['schemaVersion','schema','registrySHA256','sources','sourceManifest','application','actualSourceApplicationObserved']);
    if(applied.schemaVersion!==1||applied.schema!==schema||applied.registrySHA256!==registrySHA256||stable(applied.sources)!==stable(registered.sources)||applied.actualSourceApplicationObserved!==true||!applied.sourceManifest?.path||!applied.application?.child?.path)
      throw Error('The exact applied source admission binding differs');
  }
  return Object.freeze({...registered,name:schema,registrySHA256,sourceFixture:applied===null,appliedSource:applied});
}
export function worldProgressAfterEndingValidateData(data,scope){
  for(const key of Object.keys(data))if(key!=='_persist'&&!scope.allowedSlices.includes(key)&&!fixed.excluded.includes(key))
    throw Error('Unknown meaningful ending progress slice requires another exact schema: '+key);
  if(!data.oasisJourney)throw Error('The complete exact ending journey is required');
  const canonical=validateOasisJourney(data.oasisJourney,{demo:false});
  if(stable(noPersist(canonical))!==stable(noPersist(data.oasisJourney)))
    throw Error('Unknown or noncanonical ending journey fields cannot be dropped or hydrated');
  earnedPages(data);
  if(scope.name==='afterEndingLife304'){
    if(!Object.hasOwn(data,'continuingLife'))throw Error('The exact applied304 continuing-life slice is required');
    const profile=data.opening?.profile,leaf=validateContinuingLife(data.continuingLife,{root:data,mode:'normal',profile});
    if(stable(leaf)!==stable(data.continuingLife))throw Error('Noncanonical life progress cannot be normalized');
    if(stable(leaf)!==stable(freshContinuingLife('normal',profile))&&!continuingLifeAvailable(data,false))
      throw Error('Meaningful life progress requires earned eight pages and the played ending');
  }
  // Run the candidate public backup codec too, and detect every implicit change.
  const decoded=readBackup(JSON.stringify({format:'gogo-arabic-save',mode:'normal',version:1,timestamp:0,data:cloudContinuityEncode(data)}));
  if(decoded.mode!=='normal'||stable(noPersist(decoded.data))!==stable(noPersist(data)))
    throw Error('The supplied public backup codec differs from this exact ending schema');
  return data;
}
export function worldProgressAfterEndingMarker(input,scope){
  const marker=input.worldProgressMigration;fields(marker,markerKeys);
  if(marker.format!=='gogo-world-progress-after-ending'||marker.version!==1||marker.schema!==scope.id||marker.registrySHA256!==scope.registrySHA256||! /^[a-f0-9]{64}$/.test(marker.originalSHA256)||marker.delta!=='none'||marker.sourceOnly!==scope.sourceFixture)
    throw Error('The exact ending progress schema marker differs');
  return marker;
}
export async function worldProgressAfterEndingPrepare(raw,scope,{confirmed=false,crypto=globalThis.crypto}={}){
  cloudContinuityNormal('normal');
  if(!confirmed)throw Error('Confirm retaining the original and preparing this exact ending save');
  const{input,data}=worldProgressMigrationRead(raw);worldProgressAfterEndingValidateData(data,scope);
  if(input.worldProgressMigration){worldProgressAfterEndingMarker(input,scope);return{original:raw,payload:raw,receipt:{...input.worldProgressMigration,idempotent:true,existingDataExact:true,earnedStateAdded:false}};}
  const marker={format:'gogo-world-progress-after-ending',version:1,schema:scope.id,registrySHA256:scope.registrySHA256,
    originalSHA256:await cloudContinuityHash(raw,crypto),delta:'none',sourceOnly:scope.sourceFixture};
  const payload=JSON.stringify({format:'gogo-arabic-save',...input,worldProgressMigration:marker});
  return{original:raw,payload,receipt:{...marker,idempotent:false,existingDataExact:true,earnedStateAdded:false,originalHeaderPreserved:true}};
}
export const worldProgressAfterEndingRead=worldProgressMigrationRead;
