// Parent registers this controlled candidate after actual shared interfaces exist.
import {useMemo,useState} from 'react';
import CoastalBoatyardMoment from './CoastalBoatyardMoment.jsx';
import {freshCoastalBoatyard,coastalBoatyardLine} from '../../data/oasis/coastalBoatyard.js';
import {coastalBoatyardReadiness} from '../../data/oasis/coastalBoatyardReadiness.js';
import {coastalBoatyardBoundAudio,coastalBoatyardRegisteredWord,coastalBoatyardMomentAllowed} from '../../data/oasis/coastalBoatyardPlayerBridge.js';
import {coastalBoatyardAudioBinding} from '../../data/oasis/coastalBoatyardAudio.js';
import {COASTAL_BOATYARD_WORDS} from '../../data/oasis/coastalBoatyardWords.js';

export default function CoastalBoatyardConnectedMoment({moment,snapshot,demo=false,audio,manifest,registeredWords,command,physical,startTrial,NativeWordComponent,TrialComponent,SpeechComponent,renderDemoCheck,onClose}){
 const[word,setWord]=useState(null),[trial,setTrial]=useState(Boolean(moment?.trial)),[speech,setSpeech]=useState(null),[note,setNote]=useState('');
 const models=useMemo(()=>coastalBoatyardBoundAudio(audio,manifest),[audio,manifest]);
 if(!snapshot||!coastalBoatyardMomentAllowed(snapshot,moment,{demo}))return <><p>The completed Arrival route and this current boatyard place are required.</p><button onClick={onClose}>Back to the boatyard</button></>;
 const opening=demo?{...snapshot.opening,...snapshot.demo.opening,profile:snapshot.demo.profile}:snapshot.opening,state=snapshot.oasisJourney?.coastalBoatyard||freshCoastalBoatyard();
 const boundWord=word&&coastalBoatyardRegisteredWord(word,registeredWords);
 if(word)return !boundWord||!NativeWordComponent||COASTAL_BOATYARD_WORDS[word]&&!coastalBoatyardAudioBinding(word,manifest)?<><p role="status">The exact contextual word and voice are not registered yet.</p><button onClick={()=>setWord(null)}>Back to the boatyard</button></>:<NativeWordComponent key={word} id={word} scope="coastalBoatyard" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(trial)return !TrialComponent||typeof startTrial!=='function'?<><p role="status">The boatyard trial is not registered yet.</p><button onClick={()=>setTrial(false)}>Back to the boatyard</button></>:<TrialComponent district="coastalBoatyard" eligible={!demo&&coastalBoatyardReadiness(snapshot).ready} startTrialAction={startTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(speech)return SpeechComponent?<><h2>Practise this complete reply aloud, if you like</h2><p lang="ar" dir="rtl">{coastalBoatyardLine(speech)?.ar}</p><SpeechComponent id={speech} audio={models} onDone={()=>setSpeech(null)} /></>:<><p>No speaking assessment is registered here.</p><button onClick={()=>setSpeech(null)}>Back to the boatyard</button></>;
 const send=event=>{const pose=physical?.();if(!pose||typeof command!=='function'){setNote('The current physical boatyard command is not registered yet.');return false;}return command(event,pose);};
 return <><CoastalBoatyardMoment moment={moment} state={state} opening={opening} demo={demo} audio={models} command={send} onStudyWord={setWord} onTrial={()=>setTrial(true)} onSpeech={setSpeech} renderDemoCheck={renderDemoCheck} onClose={onClose} /><p role="status">{note}</p></>;
}
