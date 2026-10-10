// Parent registers this controlled candidate after actual shared interfaces exist.
import {useMemo,useState} from 'react';
import CoastalIsletsMoment from './CoastalIsletsMoment.jsx';
import {freshCoastalIslets,coastalIsletsLine} from '../../data/oasis/coastalIslets.js';
import {coastalIsletsReadiness} from '../../data/oasis/coastalIsletsReadiness.js';
import {coastalIsletsBoundAudio,coastalIsletsRegisteredWord,coastalIsletsMomentAllowed} from '../../data/oasis/coastalIsletsPlayerBridge.js';
import {coastalIsletsAudioBinding} from '../../data/oasis/coastalIsletsAudio.js';
import {COASTAL_ISLETS_WORDS} from '../../data/oasis/coastalIsletsWords.js';

export default function CoastalIsletsConnectedMoment({moment,snapshot,demo=false,audio,manifest,registeredWords,command,physical,startTrial,NativeWordComponent,TrialComponent,SpeechComponent,renderDemoCheck,onClose}){
 const[word,setWord]=useState(null),[trial,setTrial]=useState(Boolean(moment?.trial)),[speech,setSpeech]=useState(null),[note,setNote]=useState('');
 const models=useMemo(()=>coastalIsletsBoundAudio(audio,manifest),[audio,manifest]);
 if(!snapshot||!coastalIsletsMomentAllowed(snapshot,moment,{demo}))return <><p>The completed Travel story and word trial and this current route place are required.</p><button onClick={onClose}>Back to the route</button></>;
 const opening=demo?{...snapshot.opening,...snapshot.demo.opening,profile:snapshot.demo.profile}:snapshot.opening,state=snapshot.oasisJourney?.coastalIslets||freshCoastalIslets();
 const boundWord=word&&coastalIsletsRegisteredWord(word,registeredWords);
 if(word)return !boundWord||!NativeWordComponent||COASTAL_ISLETS_WORDS[word]&&!coastalIsletsAudioBinding(word,manifest)?<><p role="status">The exact contextual word and voice are not registered yet.</p><button onClick={()=>setWord(null)}>Back to the route</button></>:<NativeWordComponent key={word} id={word} scope="coastalIslets" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(trial)return !TrialComponent||typeof startTrial!=='function'?<><p role="status">The route trial is not registered yet.</p><button onClick={()=>setTrial(false)}>Back to the route</button></>:<TrialComponent district="coastalIslets" eligible={!demo&&coastalIsletsReadiness(snapshot).ready} startTrialAction={startTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(speech)return SpeechComponent?<><h2>Practise this complete reply aloud, if you like</h2><p lang="ar" dir="rtl">{coastalIsletsLine(speech)?.ar}</p><SpeechComponent id={speech} audio={models} onDone={()=>setSpeech(null)} /></>:<><p>No speaking assessment is registered here.</p><button onClick={()=>setSpeech(null)}>Back to the route</button></>;
 const send=event=>{const pose=physical?.();if(!pose||typeof command!=='function'){setNote('The current physical route command is not registered yet.');return false;}return command(event,pose);};
 return <><CoastalIsletsMoment moment={moment} state={state} opening={opening} demo={demo} audio={models} command={send} onStudyWord={setWord} onTrial={()=>setTrial(true)} onSpeech={setSpeech} renderDemoCheck={renderDemoCheck} onClose={onClose} /><p role="status">{note}</p></>;
}
