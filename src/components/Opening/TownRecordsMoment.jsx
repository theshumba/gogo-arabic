import { useEffect,useRef,useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { WORDS } from '../../data/opening/learning.js';
import { RECORD_LINES,RECORD_TALK,RECORD_TALK_WORDS,TOWN_RECORDS,RECORD_PLACES,freshTownRecords,taughtRecordWords,writtenRecordReply,recordAnswer } from '../../data/oasis/townRecords.js';
import { townRecordsCommand,answerTownRecords } from '../../store/slices/oasisJourneySlice.js';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function TownRecordsMoment({moment,audio,onClose,onWord}) {
  const dispatch=useDispatch(),opening=useSelector((s) => s.opening),r=useSelector((s) => s.oasisJourney.scholars?.townRecords||freshTownRecords());
  const [record,setRecord]=useState(moment.record||'well'),[text,setText]=useState(''),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null);
  const alive=useRef(true),locked=useRef(false),command=(type,id) => dispatch(townRecordsCommand({type,id}));
  useEffect(() => {alive.current=true;return () => {alive.current=false;audio.stop();};},[audio]);
  const play=async(id,done) => {if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
  const line=(id) => RECORD_LINES[id]||WORDS[id];
  const teach=(ids) => <div className={styles.choices}>{ids.filter((id) => IS_DEMO||!opening.words[id]?.taughtAt).map((id) => <button key={id} disabled={busy} onClick={() => onWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
  const back=<button disabled={busy} onClick={onClose}>Back to the town</button>;
  const submit=async(kind,id,selected,mode='selected') => {
    if(mode==='written')selected=writtenRecordReply(kind,id,text,WORDS);
    if(!selected){setNote('This does not match a familiar reply. Restore the models or try again.');return;}
    const send=() => {dispatch(answerTownRecords({kind,id,selected,mode,text:mode==='written'?text:undefined,token:crypto.randomUUID(),at:Date.now()}));setText('');setNote(selected===recordAnswer(kind,id)?'':kind==='talk'?'That reply does not fit this request. Hear the models or try again.':'That place word belongs to another record. Look again or hear the model.');};
    if(kind==='talk'&&r.turn===2&&selected==='recordsRepeat')await play('recordsInstruction',() => {command('replay',2);send();});
    else send();
  };
  const writing=(kind,id) => <><label className={styles.replyLabel} htmlFor="town-record-reply">{kind==='talk'?'Write the familiar reply.':'Write the familiar place word.'}</label><input id="town-record-reply" className={styles.arabicReply} lang="ar" dir="rtl" autoComplete="off" value={text} disabled={busy} onChange={(e) => setText(e.target.value)} /><button disabled={busy||!text.trim()} onClick={() => submit(kind,id,null,'written')}>Use my written {kind==='talk'?'reply':'place word'}</button></>;
  if(speech)return <><h2>Practise the reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{line(speech).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={() => setSpeech(null)} /></>;
  if(moment.activity==='scholars-paper-talk') {
    const spec=RECORD_TALK[r.turn],ready=IS_DEMO||taughtRecordWords(opening,RECORD_TALK_WORDS);
    return <><h2>Paper for the town records</h2>{teach(RECORD_TALK_WORDS)}
      {r.phase==='idle'?<><p>Samira has paper for the writing room behind Ibrahim’s library. Ask for it, answer where you will write, ask her to repeat and thank her.</p><button disabled={!ready||busy} onClick={() => command('start')}>Ask Samira for paper</button></>:r.phase==='talking'?<>
        <p>{spec.cue}</p><p>Turn {r.turn+1} of 4.</p><button disabled={busy} onClick={() => play(spec.prompt,() => command('hear',r.turn))}>Hear Samira</button>
        {r.supported&&<><p className={styles.arabic} lang="ar" dir="rtl">{line(spec.prompt).ar}</p><p>{line(spec.prompt).en}</p></>}
        {r.heard&&<>{writing('talk',String(r.turn))}<button disabled={busy} onClick={() => command('help')}>Show the meaning</button><div className={styles.choices}>{spec.choices.map((id,i) => <button key={id} disabled={busy} onClick={() => play(id,() => command('model',id))}>Hear reply {i+1}</button>)}</div>
          {r.models.length===2&&<div className={styles.choices}>{spec.choices.map((id) => <button key={id} lang="ar" dir="rtl" disabled={busy} onClick={() => submit('talk',String(r.turn),id)}>{line(id).ar}</button>)}</div>}
          {r.supported&&spec.choices.filter((id) => r.models.includes(id)).map((id) => <p key={id}>{line(id).en}</p>)}
          <button disabled={busy} onClick={() => {command('help');setSpeech(spec.answer);}}>Practise saying this reply</button></>}
        {r.turn>0&&<button disabled={busy} onClick={() => setSpeech(RECORD_TALK[r.turn-1].answer)}>Practise the previous reply</button>}
      </>:<p>{r.phase==='reported'?'Ibrahim remembers the written town records.':'Samira’s paper is ready on the three desks upstairs in Ibrahim’s library. Visit the well, market and school before writing their place words.'}</p>}
      <DemoCheckActions checkId="scholars:town-records:paper" answer="Request paper, answer in the library, ask Samira to repeat and thank her." onContinue={() => {command('skip','talk');onClose();}} onSkip={() => {command('skip','talk');onClose();}} />
      <p role="status">{note}</p>{back}</>;
  }
  if(moment.activity==='scholars-record-site') {
    const spec=TOWN_RECORDS.find((p) => p.id===record),observed=r.observed.includes(record),ready=IS_DEMO||taughtRecordWords(opening,spec.words);
    return <><h2>Town record: {spec.object}</h2><p>You are beside {spec.place}. Read this place word, then remember it at the writing-room desk.</p>{teach(spec.words)}
      {r.phase==='idle'||r.phase==='talking'?<p>Ask Samira for the writing-room paper first.</p>:observed?<p>This place has been observed. Its word is ready to remember at the writing-room desk.</p>:<button disabled={busy||!ready} onClick={() => play(spec.word,() => command('observe',record))}>Read this place word</button>}
      {observed&&<p className={styles.arabic} lang="ar" dir="rtl">{WORDS[spec.word].ar}</p>}
      <DemoCheckActions checkId={`scholars:town-records:site:${record}`} answer={WORDS[spec.word].ar} onContinue={() => {command('skip',`site:${record}`);onClose();}} onSkip={() => {command('skip',`site:${record}`);onClose();}} />
      <p role="status">{note}</p>{back}</>;
  }
  const spec=TOWN_RECORDS.find((p) => p.id===record),complete=r.confirmed.includes(record),help=r.helped.includes(record);
  return <><h2>The town-record desks</h2><p>{r.confirmed.length} of 3 records written.</p>
    {r.turn<4?<p>Ask Samira in the school for paper. The library stairs lead back to these desks.</p>:<>
      <div className={styles.choices}>{TOWN_RECORDS.map((p) => <button key={p.id} disabled={busy} onClick={() => {setRecord(p.id);setText('');setNote('');}}>{p.object}</button>)}</div>
      <p>Where did you observe the {spec.object}?</p>{teach(spec.words)}
      {!r.observed.includes(record)?<p>Visit {spec.place} and read its place word before writing this record.</p>:complete?<><p>This place word is written on its supported record.</p><p className={styles.arabic} lang="ar" dir="rtl">{WORDS[spec.word].ar}</p></>:<>
        {writing('record',record)}<button disabled={busy} onClick={() => play(spec.word,() => command('record-help',record))}>Hear the place model</button><button disabled={busy} onClick={() => command('record-help',record)}>Show place choices</button>
        {help&&<div className={styles.choices}>{RECORD_PLACES.map((id) => <button key={id} lang="ar" dir="rtl" disabled={busy} onClick={() => submit('record',record,id)}>{WORDS[id].ar}</button>)}</div>}
      </>}
      {r.phase==='ready'&&<p>Three records are ready. Return downstairs and tell Ibrahim.</p>}{r.phase==='reported'&&<p>Ibrahim keeps these completed records for readers returning to the town.</p>}
    </>}
    <DemoCheckActions checkId="scholars:town-records:writing" answer="Well, market and school words complete the three observed records." onContinue={() => {command('skip','records');onClose();}} onSkip={() => {command('skip','records');onClose();}} />
    <p role="status">{note}</p>{back}</>;
}
