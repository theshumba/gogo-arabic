// Private player/component graph. Root owns OpeningWorld application and native travel.
import{useMemo,useState,useEffect}from'react';import{useDispatch,useSelector,shallowEqual}from'react-redux';
import PalaceArrivalMoment from'./PalaceArrivalMoment.jsx';import PalaceChanceryMoment from'./PalaceChanceryMoment.jsx';import PalaceGalleryMoment from'./PalaceGalleryMoment.jsx';import PalaceGardensMoment from'./PalaceGardensMoment.jsx';import PalaceCouncilMoment from'./PalaceCouncilMoment.jsx';import PalaceAudienceMoment from'./PalaceAudienceMoment.jsx';import PalaceScholarMoment from'./PalaceScholarMoment.jsx';import PalaceEndingMoment from'./PalaceEndingMoment.jsx';
import NativeWordDemo from'../../../.local/palacePlayerIntegration/candidate/NativeWordDemo.jsx';import DistrictTrialDemo from'../../../.local/palacePlayerIntegration/candidate/DistrictTrialDemo.jsx';
import NativeWord from'../../../.local/palacePlayerIntegration/candidate/NativeWord.jsx';import DistrictTrial from'../../../.local/palacePlayerIntegration/candidate/DistrictTrial.jsx';
import{PALACE_PLAYER_MODULES,PALACE_PLAYER_DISTRICTS,PALACE_PLAYER_WORDS,palacePlayerModuleForMap}from'../../data/oasis/palacePlayerIntegrationRegistry.js';
import{palaceScholarNearby}from'../../data/oasis/palaceScholarPhysical.js';
import{palacePlayerNormalizeMoment}from'../../data/oasis/palacePlayerIntegrationTargets.js';
import{palacePlayerScopedAudio}from'../../data/oasis/palacePlayerIntegrationAudio.js';import{palacePlayerCommand,palacePlayerPrerequisite}from'../../data/oasis/palacePlayerIntegrationStore.js';import{palaceScholarReadiness,palaceScholarPassed}from'../../data/oasis/palaceScholarReadiness.js';
const components={palaceArrival:PalaceArrivalMoment,palaceChancery:PalaceChanceryMoment,palaceGallery:PalaceGalleryMoment,palaceGardens:PalaceGardensMoment,palaceCouncil:PalaceCouncilMoment,palaceAudience:PalaceAudienceMoment,palaceScholar:PalaceScholarMoment,palaceEnding:PalaceEndingMoment};
export default function PalacePlayerIntegrationMoment({moment:physicalMoment,demo=false,audio,bindings,physical,onClose,onContinue,onReturnStudies}){
 const root=useSelector(s=>({opening:s.opening,oasisJourney:s.oasisJourney,demo:s.demo}),shallowEqual),moment=palacePlayerNormalizeMoment(physicalMoment,root),dispatch=useDispatch(),[word,setWord]=useState(null),[trial,setTrial]=useState(false),d=palacePlayerModuleForMap(moment?.map),scope=d?.key;
 const voice=useMemo(()=>scope?palacePlayerScopedAudio(scope,audio,bindings,PALACE_PLAYER_WORDS):null,[scope,audio,bindings]);
 useEffect(()=>()=>voice?.stop?.(),[voice]);
 if(!d||!palacePlayerPrerequisite(root,scope,{demo})||!palaceScholarNearby(root,{...d.spaces,...(d.projectSpace?{[moment.map]:d.projectSpace(moment.map,root.oasisJourney[d.key]?.work)}:{})},moment.id,demo,physical()))return <p>The genuine earlier story, trial and pages are required before this place.</p>;
 const opening=demo?root.demo.opening:root.opening,s=d.validate(root.oasisJourney[scope],{demo});
 const command=e=>dispatch(palacePlayerCommand(scope,{...e,...(['answer','page','assemble','take','place'].includes(e.type)?{at:Date.now()}:{} )},physical()));
 const Word=demo?NativeWordDemo:NativeWord,Trial=demo?DistrictTrialDemo:DistrictTrial;
 if(word)return <Word key={word} id={word} map={moment.map} scope={scope} audio={voice} onClose={()=>{voice.stop();setWord(null);}} onDone={()=>{voice.stop();setWord(null);}}/>;
 if(trial){const id=d.trial?.id||'palaceMaster',eligible=d.readiness?d.readiness(root).ready:palaceScholarReadiness(root).ready;return <Trial district={id} audio={voice} eligible={eligible} onClose={()=>setTrial(false)} startTrialAction={payload=>({type:'opening/startOpeningTrial',payload:{...payload,physical:physical()}})}/>;}
 const Component=components[scope];return <Component key={scope+':'+moment.id} moment={moment} state={s} opening={opening} demo={demo} audio={voice} command={command} onStudyWord={setWord} onTrial={()=>setTrial(true)} onClose={onClose} onContinue={onContinue} onReturnStudies={onReturnStudies} readiness={scope==='palaceScholar'?palaceScholarReadiness(root):undefined} passed={scope==='palaceScholar'?(demo?s.demoTrialPassed:Boolean(palaceScholarPassed(root))):undefined} pages={root.oasisJourney.campaign.pages}/>;
}
