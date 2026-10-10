// Parent registers this controlled candidate after actual shared interfaces exist.
import {useMemo,useState} from 'react';
import CoastalDeliveriesMoment from './CoastalDeliveriesMoment.jsx';
import {freshCoastalDeliveries,coastalDeliveriesLine} from '../../data/oasis/coastalDeliveries.js';
import {coastalDeliveriesReadiness} from '../../data/oasis/coastalDeliveriesReadiness.js';
import {coastalDeliveriesBoundAudio,coastalDeliveriesRegisteredWord,coastalDeliveriesMomentAllowed} from '../../data/oasis/coastalDeliveriesPlayerBridge.js';
import {coastalDeliveriesAudioBinding} from '../../data/oasis/coastalDeliveriesAudio.js';
import {COASTAL_DELIVERIES_WORDS} from '../../data/oasis/coastalDeliveriesWords.js';

export default function CoastalDeliveriesConnectedMoment({moment,snapshot,demo=false,audio,manifest,registeredWords,command,physical,startTrial,NativeWordComponent,TrialComponent,SpeechComponent,renderDemoCheck,onClose}){
 const[word,setWord]=useState(null),[trial,setTrial]=useState(Boolean(moment?.trial)),[speech,setSpeech]=useState(null),[note,setNote]=useState('');
 const models=useMemo(()=>coastalDeliveriesBoundAudio(audio,manifest),[audio,manifest]);
 if(!snapshot||!coastalDeliveriesMomentAllowed(snapshot,moment,{demo}))return <><p>The completed Islets story and word trial and this current route place are required.</p><button onClick={onClose}>Back to the route</button></>;
 const opening=demo?{...snapshot.opening,...snapshot.demo.opening,profile:snapshot.demo.profile}:snapshot.opening,state=snapshot.oasisJourney?.coastalDeliveries||freshCoastalDeliveries();
 const boundWord=word&&coastalDeliveriesRegisteredWord(word,registeredWords);
 if(word)return !boundWord||!NativeWordComponent||COASTAL_DELIVERIES_WORDS[word]&&!coastalDeliveriesAudioBinding(word,manifest)?<><p role="status">The exact contextual word and voice are not registered yet.</p><button onClick={()=>setWord(null)}>Back to the route</button></>:<NativeWordComponent key={word} id={word} scope="coastalDeliveries" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(trial)return !TrialComponent||typeof startTrial!=='function'?<><p role="status">The route trial is not registered yet.</p><button onClick={()=>setTrial(false)}>Back to the route</button></>:<TrialComponent district="coastalDeliveries" eligible={!demo&&coastalDeliveriesReadiness(snapshot).ready} startTrialAction={startTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(speech)return SpeechComponent?<><h2>Practise this complete reply aloud, if you like</h2><p lang="ar" dir="rtl">{coastalDeliveriesLine(speech)?.ar}</p><SpeechComponent id={speech} audio={models} onDone={()=>setSpeech(null)} /></>:<><p>No speaking assessment is registered here.</p><button onClick={()=>setSpeech(null)}>Back to the route</button></>;
 const send=event=>{const pose=physical?.();if(!pose||typeof command!=='function'){setNote('The current physical route command is not registered yet.');return false;}return command(event,pose);};
 return <><CoastalDeliveriesMoment moment={moment} state={state} opening={opening} demo={demo} audio={models} command={send} onStudyWord={setWord} onTrial={()=>setTrial(true)} onSpeech={setSpeech} renderDemoCheck={renderDemoCheck} onClose={onClose} /><p role="status">{note}</p></>;
}
