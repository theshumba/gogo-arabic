import {useState} from 'react';
import {IS_DEMO} from '../../services/playMode.js';
import styles from './OpeningWorld.module.css';
import {modelledReplyChoices} from '../../data/opening/modelledReplyChoices.js';
// One heard prompt, optional familiar writing, explicit models and a real repeat.
// The district command remains responsible for room, teaching and save guards.
export default function ModelledExchange({state,spec,order,actor,busy,play,command,lineOf,writtenReply,onSpeech,onNote,replyAttribute,canWrite}){
 const [text,setText]=useState('');
 const submit=async(selected,mode='selected')=>{
  if(mode==='written')selected=writtenReply(text);
  if(!selected){onNote('Use a familiar complete reply, or restore the models.');return;}
  const answer=()=>{command('answer',{id:order.id,turn:state.turn,selected,mode,text:mode==='written'?text:undefined,token:crypto.randomUUID(),at:Date.now()});setText('');if(selected!==spec.answer)onNote('Hear the question again and compare the reply models with this request.');};
  if(spec.repeat&&selected===spec.answer)await play(spec.repeat,()=>{command('replay');answer();});else answer();
 };
 const choices=modelledReplyChoices(spec.choices,order.id,state);
 const written=canWrite??(IS_DEMO||spec.choices.every(id=>state.practised.includes(id)));
 return <><p>{spec.cue}</p><button disabled={busy} onClick={()=>play(spec.prompt,()=>command('hear',{id:order.id,turn:state.turn}))}>Hear {actor}</button>
 {state.supported&&<><p className={styles.arabic} lang="ar" dir="rtl">{lineOf(spec.prompt).ar}</p><p>{lineOf(spec.prompt).en}</p></>}
 {state.heard&&<>{written&&<><label htmlFor="modelled-reply" className={styles.replyLabel}>Write the reply you have practised.</label><textarea rows={2} style={{resize:'vertical'}} id="modelled-reply" className={styles.arabicReply} lang="ar" dir="rtl" autoComplete="off" maxLength={120} disabled={busy} value={text} onChange={e=>setText(e.target.value)} /><button disabled={busy||!text.trim()} onClick={()=>submit(null,'written')}>Use my written reply</button></>}
 <button disabled={busy} onClick={()=>command('help')}>Show the meaning and reply models</button><div className={styles.choices}>{choices.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('model',{id}))}>Hear reply model {i+1}</button>)}</div>
 {state.models.length===2&&<div className={styles.choices}>{choices.map(id=><button key={id} disabled={busy} {...{[replyAttribute]:id}} onClick={()=>submit(id)}><span lang="ar" dir="rtl">{lineOf(id).ar}</span><br />{lineOf(id).en}</button>)}</div>}
 <button disabled={busy} onClick={()=>{command('help');onSpeech(spec.answer);}}>Practise saying this request</button></>}</>;
}
