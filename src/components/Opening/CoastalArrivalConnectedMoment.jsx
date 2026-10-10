// The shared world routes here after the guarded Arrival registration is applied.
import {useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {freshCoastalArrival,coastalArrivalLine,coastalArrivalTurn,coastalArrivalObjective} from '../../data/oasis/coastalArrival.js';
import {coastalArrivalReadiness} from '../../data/oasis/coastalArrivalReadiness.js';
import {coastalArrivalCommand,startCoastalArrivalTrial} from '../../store/slices/oasisJourneySlice.js';
import CoastalArrivalMoment from './CoastalArrivalMoment.jsx';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function CoastalArrivalConnectedMoment({moment,audio,onClose,physical}){
 const dispatch=useDispatch(),normal=useSelector(s=>s.opening),demo=useSelector(s=>s.demo),journey=useSelector(s=>s.oasisJourney);
 const opening=IS_DEMO?{...normal,...demo.opening,profile:demo.profile}:normal;
 const [word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const state=journey.coastalArrival||freshCoastalArrival();
 const turn=coastalArrivalTurn(state),answer=turn?coastalArrivalLine(turn.answer).en:coastalArrivalObjective(state);
 const demoCheck=(id,advance,busy)=><div key={id} data-coastal-check={id}><fieldset disabled={busy} style={{border:0,padding:0,margin:0}}><DemoCheckActions checkId={`coastalArrival:${id}`} answer={answer} onContinue={advance} onSkip={advance} /></fieldset></div>;
 if(word)return <NativeWord key={word} id={word} scope="coastalArrival" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{coastalArrivalLine(speech).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="coastalArrival" eligible={coastalArrivalReadiness({opening:normal,oasisJourney:journey}).ready} startTrialAction={startCoastalArrivalTrial} audio={audio} onClose={()=>setTrial(false)} />;
 return <CoastalArrivalMoment moment={moment} state={state} opening={opening} demo={IS_DEMO} audio={audio} command={event=>dispatch(coastalArrivalCommand(event,physical?.()))} onStudyWord={setWord} onTrial={()=>setTrial(true)} onSpeech={setSpeech} renderDemoCheck={demoCheck} onClose={onClose} />;
}
