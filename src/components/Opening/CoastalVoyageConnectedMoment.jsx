// Parent registers this controlled candidate after actual shared interfaces exist.
import {useMemo,useState} from 'react';
import CoastalVoyageMoment from './CoastalVoyageMoment.jsx';
import {freshCoastalVoyage,coastalVoyageLine} from '../../data/oasis/coastalVoyage.js';
import {coastalVoyageReadiness} from '../../data/oasis/coastalVoyageReadiness.js';
import {coastalVoyageBoundAudio,coastalVoyageRegisteredWord,coastalVoyageMomentAllowed,coastalVoyageMomentTarget} from '../../data/oasis/coastalVoyagePlayerBridge.js';
import {coastalVoyageAudioBinding} from '../../data/oasis/coastalVoyageAudio.js';
import {COASTAL_VOYAGE_WORDS} from '../../data/oasis/coastalVoyageWords.js';

export default function CoastalVoyageConnectedMoment({moment,snapshot,demo=false,audio,manifest,registeredWords,command,physical,startTrial,NativeWordComponent,TrialComponent,SpeechComponent,renderDemoCheck,onClose}){
 const[word,setWord]=useState(null),[trial,setTrial]=useState(Boolean(moment?.trial)),[speech,setSpeech]=useState(null),[note,setNote]=useState('');
 const models=useMemo(()=>coastalVoyageBoundAudio(audio,manifest),[audio,manifest]);
 moment=coastalVoyageMomentTarget(moment,snapshot?.oasisJourney?.coastalVoyage||freshCoastalVoyage());
 if(!snapshot||!coastalVoyageMomentAllowed(snapshot,moment,{demo}))return <><p>The completed Deliveries story and word trial and this current route place are required.</p><button onClick={onClose}>Back to the route</button></>;
 const opening=demo?{...snapshot.opening,...snapshot.demo.opening,profile:snapshot.demo.profile}:snapshot.opening,state=snapshot.oasisJourney?.coastalVoyage||freshCoastalVoyage();
 const boundWord=word&&coastalVoyageRegisteredWord(word,registeredWords);
 if(word)return !boundWord||!NativeWordComponent||COASTAL_VOYAGE_WORDS[word]&&!coastalVoyageAudioBinding(word,manifest)?<><p role="status">The exact contextual word and voice are not registered yet.</p><button onClick={()=>setWord(null)}>Back to the route</button></>:<NativeWordComponent key={word} id={word} scope="coastalVoyage" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(trial)return !TrialComponent||typeof startTrial!=='function'?<><p role="status">The route trial is not registered yet.</p><button onClick={()=>setTrial(false)}>Back to the route</button></>:<TrialComponent district="coastalVoyage" eligible={!demo&&coastalVoyageReadiness(snapshot).ready} startTrialAction={startTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(speech)return SpeechComponent?<><h2>Practise this complete reply aloud, if you like</h2><p lang="ar" dir="rtl">{coastalVoyageLine(speech)?.ar}</p><SpeechComponent id={speech} audio={models} onDone={()=>setSpeech(null)} /></>:<><p>No speaking assessment is registered here.</p><button onClick={()=>setSpeech(null)}>Back to the route</button></>;
 const send=event=>{const pose=physical?.();if(!pose||typeof command!=='function'){setNote('The current physical route command is not registered yet.');return false;}return command(event,pose);};
 return <><CoastalVoyageMoment moment={moment} state={state} opening={opening} demo={demo} audio={models} command={send} onStudyWord={setWord} onTrial={()=>setTrial(true)} onSpeech={setSpeech} renderDemoCheck={renderDemoCheck} onClose={onClose} /><p role="status">{note}</p></>;
}
