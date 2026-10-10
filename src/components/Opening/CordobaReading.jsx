import {useEffect,useRef,useState} from 'react';
import {CORDOBA_LINES} from '../../data/oasis/cordoba.js';
import {cordobaWordsTaught,cordobaNeededWord,cordobaProfile} from '../../data/oasis/cordobaLearning.js';
import styles from './OpeningWorld.module.css';
export default function CordobaReading({reading,state,opening,audio,command,demo,onLearn}){
 const [busy,setBusy]=useState(false),[note,setNote]=useState(''),[support,setSupport]=useState(false),alive=useRef(true),lock=useRef(false),current=useRef(null);const context=`${reading.id}:${state.revision}`;current.current=context;
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio?.stop?.();};},[audio]);
 const next=cordobaNeededWord(opening,reading.words),profile=cordobaProfile(opening),call=e=>command({...e,id:reading.id,revision:state.revision});
 async function play(line){if(lock.current||!audio?.play)return;const captured=context,e={type:'reading-model',id:reading.id,line,revision:state.revision};lock.current=true;setBusy(true);setNote('');try{await audio.play(line);if(alive.current&&current.current===captured&&command(e)===false)setNote('This account changed or you moved away. Hear its current model again.');}catch(error){if(alive.current&&current.current===captured)setNote(error.message||'The model could not play.');}finally{lock.current=false;if(alive.current)setBusy(false);}}
 const heard=reading.models.every(line=>state.readingModels.includes(reading.id+':'+line));
 return <><h3>The supported {reading.id} account</h3><p>{reading.notice}</p><p>Remembering this supported account does not teach a word or establish mastery or speaking.</p>{!cordobaWordsTaught(opening,reading.words,demo)?<button disabled={!onLearn} data-cordoba-next-word={next} onClick={()=>onLearn?.(next)}>Learn {next}</button>:<>
 {reading.models.map((line,i)=><button key={line} data-cordoba-reading-model={line} disabled={busy||!audio?.play} onClick={()=>play(line)}>Hear complete account model {i+1}</button>)}<button disabled={busy} onClick={()=>setSupport(true)}>Restore this account’s meaning support</button>
 {heard&&reading.models.map((line,i)=><button key={line} data-cordoba-reading={line} disabled={busy||state.readings.includes(reading.id)} onClick={()=>call({type:'reading',selected:line})}>{profile==='beginner'&&!support?`Use heard account ${i+1}`:<><span className={styles.arabic} lang="ar" dir="rtl">{CORDOBA_LINES[line].ar}</span>{support&&<p>{CORDOBA_LINES[line].en}</p>}</>}</button>)}
 {state.readings.includes(reading.id)&&<p>This supported account is remembered.</p>}
 </>}<p role="status">{note}</p></>;
}
