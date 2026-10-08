import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS} from '../../data/opening/learning.js';
import {CANAL_STUDY} from '../../data/oasis/canalJunctionCurriculum.js';
import {CANAL_READING,CANAL_TALK_WORDS,freshCanal,canalOrder,canalTurn,canalLine,writtenCanalReply,canalObjective,canalNextOperation} from '../../data/oasis/canalJunction.js';
import {canalCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
export default function CanalJunctionMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),s=useSelector(s=>s.oasisJourney.water||freshCanal());
 const [view,setView]=useState(moment.trial?'trial':moment.activity),[word,setWord]=useState(null),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null),[example,setExample]=useState(null);
 const alive=useRef(true),locked=useRef(false),command=(type,extra={})=>dispatch(canalCommand({type,...extra})),taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to Canal Junction</button></>;
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const missing=ids=>study(ids.filter(id=>!opening.words[id]?.taughtAt));
 const skip=(id,answer)=><div data-canal-check={id}><DemoCheckActions checkId={`canal:${id}`} answer={answer} onContinue={()=>command('skip',{id})} onSkip={()=>command('skip',{id})} /></div>;
 const picture=(asset,alt,w=80,h=48)=><img className={`${styles.observationPicture} ${styles.provisionPicture}`} src={`${import.meta.env.BASE_URL}assets/opening/canal-${asset}.png`} width={w*3} height={h*3} alt={alt} />;
 const objective=<p>{canalObjective(moment.map,s,facts)}</p>,o=canalOrder(s),spec=canalTurn(s);
 const exchange=()=>!taught(CANAL_TALK_WORDS)?<><p>Learn these words before agreeing the complete route.</p>{missing(CANAL_TALK_WORDS)}</>:<ModelledExchange key={`${o.id}:${s.turn}`} state={s} spec={spec} order={o} actor="Hamid" busy={busy} play={play} command={command} lineOf={id=>canalLine(id,WORDS)} writtenReply={text=>writtenCanalReply(s,text,WORDS)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-canal-reply" />;
 const inspect=id=>s.phase==='inspecting'&&<button aria-pressed={s.inspected.includes(id)} onClick={()=>{command('inspect',{id});setNote('This part of the water route is remembered.');}}>Inspect {({source:'the single source',selector:'the direction selector','left-control':'the left gate','right-control':'the right gate','garden-basin':'the garden basin','store-basin':'the store basin'})[id]}</button>;
 const revisit=id=>s.delivered.length>0&&<button data-canal-return={id} onClick={()=>{command('return',{id});setNote('The controls and supplied basins remember the route you completed.');}}>Visit this work again</button>;
 if(word)return <NativeWord id={word} scope="canal" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise describing the water route aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{canalLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(view==='trial')return <DistrictTrial district="canal" audio={audio} onClose={()=>setView('canal-plan')} />;
 if(view==='canal-study'){const set=CANAL_STUDY[moment.study||moment.map];return <><h2>{set.title}</h2>{study(set.words)}{back}</>;}
 if(view==='canal-plan')return <><h2>Hamid’s two water routes</h2>{objective}{picture(s.reported?'plan-done':s.delivered.includes('garden')?'plan-garden':'plan-open','The garden and store routes share one supported plan board')}
 {s.phase==='idle'&&<><p>One source supplies two receiving basins. Begin with the garden on the left, then change the route for the pump store on the right. The plants are already established.</p><button onClick={()=>command('start')}>Help with the two water routes</button></>}
 {s.phase==='inspecting'&&<p>{s.inspected.length} of 6 parts inspected. Both basins and all three controls have dry service squares.</p>}
 {s.phase==='talking'&&exchange()}{s.phase==='returning'&&<button data-canal-report={o.id} onClick={()=>command('report',{id:o.id})}>Report the {o.id==='garden'?'garden':'store'} basin to Hamid</button>}{revisit('caretaker')}
 {study(CANAL_STUDY.canaljunction.words)}{skip('inspect','Inspect the source, selector, two gates and two basins.')}{skip('garden-plan','Agree the left garden route.')}{skip('garden','Direct left, open left, observe the garden basin and report.')}{skip('store-plan','Agree the different order for the right store route.')}{skip('work','Close left, redirect right, open right, observe the store basin and report.')}
 <button onClick={()=>setView('trial')}>Try the Canal Junction word trial</button>{back}</>;
 if(view==='canal-inspect')return <><h2>The single source</h2><p>The pool feeds this junction. Its marker stands on the dry bank. The selector chooses one branch, and each raised gate handle controls that branch.</p>{picture('source-post','The source marker stands on a supported post',32,32)}{inspect('source')}{objective}{study(CANAL_STUDY.canaljunction.words)}{back}</>;
 if(view==='canal-control'){
  const control=moment.control,selector=control==='selector',words=['iftahi','aghliqi','wajjihi','aftah','ughliq','uwajjih','yasar','yamin','maa','qanaa','tartib'];
  const operations=selector?['redirect:left','redirect:right']:[`open:${control}`,`close:${control}`];
  return <><h2>{selector?'The direction selector':`The ${control} gate`}</h2>{picture(selector?'selector-'+(s.direction||'none'):'gate-'+(s.open===control?'open':'closed'),selector?'An arrow remembers the selected direction':'A raised barrier shows an open gate',selector?48:32,32)}
  <p>{selector?'Change the direction only when both branches are closed.':`The ${control} branch is ${s.open===control?'open':'closed'}. Closing a branch leaves its supplied basin filled.`}</p>{inspect(selector?'selector':control+'-control')}{objective}
  {s.phase==='operating'&&(!taught(words)?missing(words):operations.map(operation=>{const [action,side]=operation.split(':');return <button key={operation} disabled={busy} data-canal-operation={operation} onClick={()=>play(action==='redirect'?(side==='left'?'cwLeft':'cwRight'):action==='open'?(side==='left'?'cwOpenLeft':'cwOpenRight'):(side==='left'?'cwCloseLeft':'cwCloseRight'),()=>{const correct=operation===canalNextOperation(s);command('operate',{operation,control});setNote(correct?'The control has changed. Follow the next part of the agreed route.':'Keep the agreed side and order. The controls and basins are unchanged.');})}>{action==='redirect'?`Direct the source ${side}`:action==='open'?`Open the ${side} gate`:`Close the ${side} gate`}</button>;}))}
  {study(CANAL_STUDY.canaljunction.words)}{back}</>;
 }
 if(view==='canal-basin'){
  const destination=moment.destination,filled=s.delivered.includes(destination),words=['maa','hawd','yasar','yamin'];
  return <><h2>{destination==='garden'?'Hanan’s garden basin':'Faris’s store basin'}</h2>{picture('basin-'+(filled?'full':'empty'),filled?'Water remains inside the raised receiving basin':'The receiving basin waits for this route',64,48)}
  <p>{filled?'This basin retains its delivered water after the branch closes.':destination==='garden'?'The left branch reaches the receiving basin beside established plants.':'The right branch enters a closed conduit to this basin. The working aisle stays dry.'}</p>{inspect(destination+'-basin')}{objective}
  {s.phase==='observing'&&(!taught(words)?missing(words):['garden','store'].map(id=><button key={id} disabled={busy} data-canal-observe={id} onClick={()=>play('hawd',()=>{command('observe',{id});setNote(id===destination&&id===o.id?'The water in this receiving basin is remembered. Report it to Hamid.':'Check the actual basin and current request. Neither delivery record has changed.');})}>Observe the {id} basin</button>))}{filled&&revisit(destination)}{study(CANAL_STUDY[moment.map].words)}{back}</>;
 }
 if(view==='canal-personal')return <><h2>Ibtisam’s route card</h2><p>Keep a left-route or right-route card on the home table. You can change it when you return.</p>{!taught(['qanaa','yasar','yamin'])?missing(['qanaa','yasar','yamin']):['left','right'].map(id=><button key={id} disabled={busy} aria-pressed={s.personal===id} onClick={()=>play(id==='left'?'cwCardLeft':'cwCardRight',()=>command('personal',{id}))}>Hear and choose {id}</button>)}{study(CANAL_STUDY.caretakerhome.words)}{back}</>;
 if(['canal-discover','canal-return'].includes(view))return <><h2>Shafi’s channel note</h2><p>The branch may close while its receiving basin stays supplied. The second request changes the route rather than adding a second source. Today’s route does not change the age of the plants.</p><button onClick={()=>{command('discover');setNote('The note about a closed channel and retained basin water is remembered.');}}>{s.discovery?'Read the channel note again':'Remember the channel note'}</button>{revisit('selector')}{study(CANAL_STUDY.channelroute.words)}{objective}{back}</>;
 return <><h2>Lubna’s instruction examples</h2><p>Commands tell Amal what to do; her replies describe her own action. Hear both complete models, then match the action or ordered plan.</p>{CANAL_READING.map(r=><button key={r.id} disabled={busy} onClick={()=>{setExample(r);setNote('');}}>Study {r.id}{s.readings.includes(r.id)?' again':''}</button>)}
 {example&&<><p>{example.hint}</p>{!taught(example.words)?missing(example.words):<><div className={styles.choices}>{example.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('reading-model',{id:example.id,line:id}))}>Hear complete model {i+1}</button>)}</div>{s.readingModels[example.id]?.length===2&&example.models.map(id=><button key={id} disabled={busy} data-canal-reading={id} onClick={()=>{command('reading',{id:example.id,selected:id});setNote(id===example.answer?'This action or order fits the instruction.':'Compare the action, side and order again.');}}><span lang="ar" dir="rtl">{canalLine(id,WORDS).ar}</span><br />{canalLine(id,WORDS).en}</button>)}</>}</>}
 <p>{s.readings.length} of 4 supported instruction examples studied.</p>{study(CANAL_STUDY.sluicehouse.words)}{skip('reading','Remember all four supported instruction examples.')}{back}</>;
}
