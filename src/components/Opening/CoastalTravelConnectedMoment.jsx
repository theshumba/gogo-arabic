// Parent registers this controlled candidate after actual shared interfaces exist.
import {useMemo,useState} from 'react';
import CoastalTravelMoment from './CoastalTravelMoment.jsx';
import {freshCoastalTravel,coastalTravelLine} from '../../data/oasis/coastalTravel.js';
import {coastalTravelReadiness} from '../../data/oasis/coastalTravelReadiness.js';
import {coastalTravelBoundAudio,coastalTravelRegisteredWord,coastalTravelMomentAllowed} from '../../data/oasis/coastalTravelPlayerBridge.js';
import {coastalTravelAudioBinding} from '../../data/oasis/coastalTravelAudio.js';
import {COASTAL_TRAVEL_WORDS} from '../../data/oasis/coastalTravelWords.js';

export default function CoastalTravelConnectedMoment({moment,snapshot,demo=false,audio,manifest,registeredWords,command,physical,startTrial,NativeWordComponent,TrialComponent,SpeechComponent,renderDemoCheck,onClose}){
 const[word,setWord]=useState(null),[trial,setTrial]=useState(Boolean(moment?.trial)),[speech,setSpeech]=useState(null),[note,setNote]=useState('');
 const models=useMemo(()=>coastalTravelBoundAudio(audio,manifest),[audio,manifest]);
 if(!snapshot||!coastalTravelMomentAllowed(snapshot,moment,{demo}))return <><p>The completed Boatyard story and word trial and this current route place are required.</p><button onClick={onClose}>Back to the route</button></>;
 const opening=demo?{...snapshot.opening,...snapshot.demo.opening,profile:snapshot.demo.profile}:snapshot.opening,state=snapshot.oasisJourney?.coastalTravel||freshCoastalTravel();
 const boundWord=word&&coastalTravelRegisteredWord(word,registeredWords);
 if(word)return !boundWord||!NativeWordComponent||COASTAL_TRAVEL_WORDS[word]&&!coastalTravelAudioBinding(word,manifest)?<><p role="status">The exact contextual word and voice are not registered yet.</p><button onClick={()=>setWord(null)}>Back to the route</button></>:<NativeWordComponent key={word} id={word} scope="coastalTravel" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(trial)return !TrialComponent||typeof startTrial!=='function'?<><p role="status">The route trial is not registered yet.</p><button onClick={()=>setTrial(false)}>Back to the route</button></>:<TrialComponent district="coastalTravel" eligible={!demo&&coastalTravelReadiness(snapshot).ready} startTrialAction={startTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(speech)return SpeechComponent?<><h2>Practise this complete reply aloud, if you like</h2><p lang="ar" dir="rtl">{coastalTravelLine(speech)?.ar}</p><SpeechComponent id={speech} audio={models} onDone={()=>setSpeech(null)} /></>:<><p>No speaking assessment is registered here.</p><button onClick={()=>setSpeech(null)}>Back to the route</button></>;
 const send=event=>{const pose=physical?.();if(!pose||typeof command!=='function'){setNote('The current physical route command is not registered yet.');return false;}return command(event,pose);};
 return <><CoastalTravelMoment moment={moment} state={state} opening={opening} demo={demo} audio={models} command={send} onStudyWord={setWord} onTrial={()=>setTrial(true)} onSpeech={setSpeech} renderDemoCheck={renderDemoCheck} onClose={onClose} /><p role="status">{note}</p></>;
}
