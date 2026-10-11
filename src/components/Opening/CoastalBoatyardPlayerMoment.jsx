// The actual player bridge reads the current store and current scene at each action.
import {useMemo} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {NATIVE_WORDS} from '../../data/oasis/roadCurriculum.js';
import {freshCoastalBoatyard,coastalBoatyardTurn,coastalBoatyardLine,coastalBoatyardObjective} from '../../data/oasis/coastalBoatyard.js';
import {coastalBoatyardCommand,startCoastalBoatyardTrial} from '../../store/slices/oasisJourneySlice.js';
import manifest from '../../data/opening/coastalBoatyardAudioBindings.json';
import CoastalBoatyardConnectedMoment from './CoastalBoatyardConnectedMoment.jsx';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';

export default function CoastalBoatyardPlayerMoment({moment,audio,physical,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),demo=useSelector(s=>s.demo),oasisJourney=useSelector(s=>s.oasisJourney);
 const snapshot=useMemo(()=>({opening,demo,oasisJourney}),[opening,demo,oasisJourney]);
 const leaf=oasisJourney.coastalBoatyard||freshCoastalBoatyard(),turn=coastalBoatyardTurn(leaf),line=turn&&coastalBoatyardLine(turn.answer);
 const answer=line?line.ar+'\n'+line.en:coastalBoatyardObjective(leaf);
 const demoCheck=(id,advance,busy)=><div key={id+':'+leaf.phase+':'+leaf.revision} data-boatyard-check={id}><fieldset disabled={busy} style={{border:0,padding:0,margin:0}}><DemoCheckActions checkId={'coastalBoatyard:'+id} answer={answer} onContinue={advance} onSkip={advance} /></fieldset></div>;
 return <CoastalBoatyardConnectedMoment moment={moment} snapshot={snapshot} demo={IS_DEMO} audio={audio} manifest={manifest} registeredWords={NATIVE_WORDS} command={(event,pose)=>dispatch(coastalBoatyardCommand(event,pose))} physical={physical} startTrial={payload=>startCoastalBoatyardTrial(payload,physical?.())} NativeWordComponent={NativeWord} TrialComponent={DistrictTrial} SpeechComponent={OpeningSpeech} renderDemoCheck={demoCheck} onClose={onClose} />;
}
