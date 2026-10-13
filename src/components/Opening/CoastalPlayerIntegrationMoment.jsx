import PalaceScholarRegistrationConnectedMoment from'./PalaceScholarRegistrationConnectedMoment.jsx';
import PalaceAudienceRegistrationConnectedMoment from'./PalaceAudienceRegistrationConnectedMoment.jsx';
import PalaceCouncilRegistrationConnectedMoment from'./PalaceCouncilRegistrationConnectedMoment.jsx';
import PalaceGardensRegistrationConnectedMoment from'./PalaceGardensRegistrationConnectedMoment.jsx';
import PalaceGalleryRegistrationConnectedMoment from'./PalaceGalleryRegistrationConnectedMoment.jsx';
import PalaceChanceryRegistrationConnectedMoment from'./PalaceChanceryRegistrationConnectedMoment.jsx';
import PalaceArrivalRegistrationConnectedMoment from'./PalaceArrivalRegistrationConnectedMoment.jsx';
// Unapplied actual-player wrapper, canonical store and scene adapters are proposed separately.
import {useMemo} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {NATIVE_WORDS} from '../../data/oasis/roadCurriculum.js';
import {coastalPlayerIntegrationCommand,startCoastalPlayerIntegrationTrial} from '../../store/slices/oasisJourneySlice.js';
import {coastalPlayerIntegrationDistrict} from '../../data/oasis/coastalPlayerIntegrationRegistry.js';
import {coastalPlayerIntegrationSpaces,coastalPlayerIntegrationMomentTarget} from '../../data/oasis/coastalPlayerIntegrationSpaces.js';
import manifests from '../../data/opening/coastalPlayerIntegrationAudioBindings.json';
import CoastalTravelConnectedMoment from './CoastalTravelConnectedMoment.jsx';
import CoastalIsletsConnectedMoment from './CoastalIsletsConnectedMoment.jsx';
import CoastalDeliveriesConnectedMoment from './CoastalDeliveriesConnectedMoment.jsx';
import CoastalVoyageConnectedMoment from './CoastalVoyageConnectedMoment.jsx';
import CoastalScholarConnectedMoment from './CoastalScholarConnectedMoment.jsx';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
const CalmTrial=props=><DistrictTrial {...props} calmOnly/>;
const components={palaceScholar:PalaceScholarRegistrationConnectedMoment,palaceAudience:PalaceAudienceRegistrationConnectedMoment,palaceCouncil:PalaceCouncilRegistrationConnectedMoment,palaceGardens:PalaceGardensRegistrationConnectedMoment,palaceGallery:PalaceGalleryRegistrationConnectedMoment,palaceChancery:PalaceChanceryRegistrationConnectedMoment,palaceArrival:PalaceArrivalRegistrationConnectedMoment,coastalTravel:CoastalTravelConnectedMoment,coastalIslets:CoastalIsletsConnectedMoment,coastalDeliveries:CoastalDeliveriesConnectedMoment,coastalVoyage:CoastalVoyageConnectedMoment,coastalScholar:CoastalScholarConnectedMoment};
export function coastalPlayerIntegrationScreen(activity){return ['coastalTravel','coastalIslets','coastalDeliveries','coastalVoyage','coastalScholar','palaceArrival','palaceChancery','palaceGallery','palaceGardens','palaceCouncil','palaceAudience','palaceScholar'].find(id=>activity?.startsWith(coastalPlayerIntegrationDistrict(id).prefix))||null;}
export default function CoastalPlayerIntegrationMoment({moment,audio,physical,onClose}){const dispatch=useDispatch(),opening=useSelector(s=>s.opening),demo=useSelector(s=>s.demo),oasisJourney=useSelector(s=>s.oasisJourney),time=useSelector(s=>s.time);const snapshot=useMemo(()=>({opening,demo,oasisJourney,time}),[opening,demo,oasisJourney,time]),id=coastalPlayerIntegrationScreen(moment?.activity),d=coastalPlayerIntegrationDistrict(id),Component=components[id];if(!Component)return null;const leaf=oasisJourney[id]||d.fresh(),spaces=coastalPlayerIntegrationSpaces(oasisJourney,{demo:IS_DEMO}),target=coastalPlayerIntegrationMomentTarget(moment,spaces[moment.map]);if(!target)return <p>This supported moment is unavailable.</p>;const demoCheck=(check,advance,busy)=><fieldset key={id+':'+check+':'+leaf.revision} disabled={busy} style={{border:0,padding:0,margin:0}}><DemoCheckActions checkId={id+':'+check} answer={d.objective?.(leaf)||'Retain the earlier account and confirm the actual route.'} onContinue={advance} onSkip={advance}/></fieldset>;return <Component key={id+':'+moment.id} moment={target} snapshot={snapshot} demo={IS_DEMO} audio={audio} manifest={manifests[id]} receipt={manifests[id]} registeredWords={NATIVE_WORDS} command={(event,pose)=>dispatch(coastalPlayerIntegrationCommand({id,event,physical:pose}))} physical={physical} startTrial={payload=>startCoastalPlayerIntegrationTrial({id,payload,physical:physical?.()})} NativeWordComponent={NativeWord} TrialComponent={CalmTrial} SpeechComponent={OpeningSpeech} renderDemoCheck={demoCheck} onClose={onClose}/>;}
