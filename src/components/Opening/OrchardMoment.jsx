import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS} from '../../data/opening/learning.js';
import {ORCHARD_STUDY} from '../../data/oasis/orchardCurriculum.js';
import {ORCHARD_LOTS,ORCHARD_READING,ORCHARD_TALK_WORDS,freshOrchard,orchardOrder,orchardTurn,orchardLine,writtenOrchardReply,orchardObjective,orchardAvailable,orchardPacked} from '../../data/oasis/orchard.js';
import {orchardCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function OrchardMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),s=useSelector(s=>s.oasisJourney.orchard||freshOrchard());
 const [view,setView]=useState(moment.trial?'trial':moment.activity),[word,setWord]=useState(null),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null),[example,setExample]=useState(null);
 const alive=useRef(true),locked=useRef(false),command=(type,extra={})=>dispatch(orchardCommand({type,...extra})),taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to Orchard</button></>;
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const missing=ids=>study(ids.filter(id=>!opening.words[id]?.taughtAt));
 const skip=(id,answer)=><div data-orchard-check={id}><DemoCheckActions checkId={`orchard:${id}`} answer={answer} onContinue={()=>command('skip',{id})} onSkip={()=>command('skip',{id})} /></div>;
 const picture=(asset,alt,w=80,h=48)=><img className={`${styles.observationPicture} ${styles.provisionPicture}`} src={`${import.meta.env.BASE_URL}assets/opening/orchard-${asset}.png`} width={w*3} height={h*3} alt={alt} />;
 const objective=<p>{orchardObjective(moment.map,s,facts)}</p>,o=orchardOrder(s),spec=orchardTurn(s);
 const exchange=()=>!taught(ORCHARD_TALK_WORDS)?<><p>Learn these words before agreeing on the fruit, qualities, quantity and destination.</p>{missing(ORCHARD_TALK_WORDS)}</>:<ModelledExchange key={`${o.id}:${s.turn}`} state={s} spec={spec} order={o} actor="Salih" busy={busy} play={play} command={command} lineOf={id=>orchardLine(id,WORDS)} writtenReply={text=>writtenOrchardReply(s,text,WORDS)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-orchard-reply" />;
 const inspect=(id,label)=>s.phase==='inspecting'&&<button aria-pressed={s.inspected.includes(id)} onClick={()=>{command('inspect',{id});setNote('This batch or receiving bench is remembered.');}}>Inspect {label}</button>;
 const revisit=id=>s.delivered.length>0&&<button data-orchard-return={id} onClick={()=>{command('return',{id});setNote('The remaining stock and completed deliveries are remembered.');}}>Visit this work again</button>;
 if(word)return <NativeWord id={word} scope="orchard" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise explaining your choice aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{orchardLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(view==='trial')return <DistrictTrial district="orchard" audio={audio} onClose={()=>setView('orchard-plan')} />;
 if(view==='orchard-study'){const set=ORCHARD_STUDY[moment.study||moment.map];return <><h2>{set.title}</h2>{study(set.words)}{back}</>;}
 if(view==='orchard-plan')return <><h2>Salih’s two fruit requests</h2>{objective}{picture(s.reported?'plan-done':s.delivered.includes('store')?'plan-store':'plan-open','The supported plan remembers two different uses for the fruit')}
 {s.phase==='idle'&&<><p>The four batches hold eleven filled baskets. Compare them and both receiving benches before choosing suitable fruit for the store and shared kitchen.</p><button onClick={()=>command('start')}>Help with the two fruit requests</button></>}
 {s.phase==='inspecting'&&<p>{s.inspected.length} of 6 batches and benches inspected. Visit the four labelled stock benches, then the store and kitchen.</p>}
 {s.phase==='talking'&&exchange()}{s.phase==='returning'&&<button data-orchard-report={o.id} onClick={()=>command('report',{id:o.id})}>Report the {o.id==='store'?'store':'kitchen'} delivery to Salih</button>}{revisit('sorter')}
 {study(ORCHARD_STUDY.sortingyard.words)}{skip('inspect','Inspect all four fruit batches and both receiving benches.')}{skip('store-plan','Agree on two baskets of ripe, firm apples for the store.')}{skip('store','Sort, carry and deliver two firm-apple baskets, then report.')}{skip('kitchen-plan','Agree on three baskets of soft, sweet grapes for the kitchen.')}{skip('work','Sort and deliver both finite basket requests, then report.')}
 <button onClick={()=>setView('trial')}>Try the Orchard word trial</button>{back}</>;
 if(view==='orchard-lot'){
  const lot=ORCHARD_LOTS.find(l=>l.id===moment.lot),words=[lot.fruit,...lot.qualities,'akhtar','afriz','salla','num_2','num_3'],count=orchardAvailable(s,lot.id);
  return <><h2>The {lot.id.replaceAll('-',' ')} batch</h2>{picture('stock-'+lot.id+'-'+count,`${count} filled baskets remain on this supported stock bench`)}
  <p>{count} filled baskets remain here. Compare this fruit and its qualities with Salih’s current request. The numbers count baskets.</p>{inspect(lot.id,'this fruit batch')}{objective}
  {s.phase==='sorting'&&(!taught(words)?missing(words):[2,3].map(quantity=><button key={quantity} disabled={busy} data-orchard-allocate={`${lot.id}:${quantity}`} onClick={()=>play('afriz',()=>{const correct=lot.id===o.lot&&quantity===o.quantity;command('allocate',{id:o.id,lot:lot.id,bench:lot.id,quantity});setNote(correct?'The matching baskets move to the packing bench. Collect them there.':'Compare the fruit, qualities and basket count again. The stock is unchanged.');})}>Set aside {quantity} baskets from this batch</button>))}
  {study(words)}{back}</>;
 }
 if(view==='orchard-load'){
  const packed=orchardPacked(s);
  return <><h2>The packing bench</h2>{picture('packing-'+(packed?(packed.id==='store'?'apples':'grapes'):'empty'),packed?'The reserved baskets wait on the packing bench':'The supported packing bench has no reserved batch')}
  {packed&&<p>{packed.quantity} reserved baskets are ready for the {packed.id==='store'?'store':'kitchen'}. They have already left the stock bench.</p>}
  {packed&&(!taught(['salla','num_2','num_3'])?missing(['salla','num_2','num_3']):<button disabled={busy} data-orchard-load={packed.id} onClick={()=>play(packed.id==='store'?'ohStore':'ohKitchen',()=>{command('load',{id:packed.id});setNote('Carry this reserved batch to its receiving bench. The packing bench is now empty.');})}>Carry the {packed.quantity} reserved baskets</button>)}{objective}{study(ORCHARD_STUDY.sortingyard.words)}{back}</>;
 }
 if(view==='orchard-deliver'){
  const id=moment.order,received=s.delivered.includes(id),destination=moment.destination;
  return <><h2>{id==='store'?'Fouad’s store bench':'Asma’s kitchen bench'}</h2>{picture('receiving-'+(received?(id==='store'?'apples':'grapes'):'empty'),received?'The delivered baskets remain at their receiving bench':'The receiving bench waits for its agreed batch')}
  <p>{received?'This request was supplied once. Its baskets remain here.':id==='store'?'The store display needs two baskets of ripe, firm apples.':'The shared fruit bowl needs three baskets of soft, sweet grapes.'}</p>{inspect(moment.inspection,'this receiving bench')}{objective}
  {s.carried&&<>{picture('carried-'+(s.carried.id==='store'?'apples':'grapes'),'Your held batch uses its own small world drawing',14,12)}<p>You carry {s.carried.quantity} baskets for the {s.carried.id==='store'?'store':'kitchen'}.</p>
  {!taught(ORCHARD_TALK_WORDS)?missing(ORCHARD_TALK_WORDS):['fruitstore','preservingkitchen'].map(place=><button key={place} disabled={busy} data-orchard-deliver={place} onClick={()=>play(place==='fruitstore'?'ohStore':'ohKitchen',()=>{const correct=place===destination&&o.destination===destination;command('deliver',{id:o.id,destination:place});setNote(correct?'The held baskets move to this receiving bench once. Report the delivery to Salih.':'This bench and request need the agreed destination. Your held batch is unchanged.');})}>Deliver the held batch to the {place==='fruitstore'?'store':'kitchen'}</button>)}</>}
  {received&&revisit(id)}{study(ORCHARD_STUDY[moment.map].words)}{back}</>;
 }
 if(view==='orchard-personal')return <><h2>Najat’s fruit card</h2><p>Keep an apple or grape card on the home table. You can change it when you return.</p>{!taught(['tuffah','inab','akhtar'])?missing(['tuffah','inab','akhtar']):['apples','grapes'].map(id=><button key={id} disabled={busy} aria-pressed={s.personal===id} onClick={()=>play(id==='apples'?'ohCardApple':'ohCardGrape',()=>command('personal',{id}))}>Hear and choose {id}</button>)}{study(ORCHARD_STUDY.orchardhome.words)}{back}</>;
 if(view==='orchard-gate')return <><h2>Dalia’s orchard labels</h2><p>Follow the fruit path to Salih’s sorting yard. The stock there is already picked into finite batches; choosing a batch does not age the trees.</p>{objective}{study(ORCHARD_STUDY.orchardgate.words)}{back}</>;
 if(['orchard-discover','orchard-return'].includes(view))return <><h2>Husam’s fruit-path note</h2><p>Compare a batch with its intended use. Big and small describe size; firm and soft describe texture; sweet and sour describe taste. The trees and vines keep their established growth.</p><button onClick={()=>{command('discover');setNote('The note about different fruit qualities is remembered.');}}>{s.discovery?'Read the fruit-path note again':'Remember the fruit-path note'}</button>{revisit('path')}{study(ORCHARD_STUDY.fruitpath.words)}{objective}{back}</>;
 return <><h2>Najat’s comparison cards</h2><p>Dalia’s cards pair a complete fruit choice with its size, texture or taste. Hear both models and match the stated qualities.</p>{ORCHARD_READING.map(r=><button key={r.id} disabled={busy} onClick={()=>{setExample(r);setNote('');}}>Study {r.id}{s.readings.includes(r.id)?' again':''}</button>)}
 {example&&<><p>{example.hint}</p>{!taught(example.words)?missing(example.words):<><button disabled={busy} onClick={()=>play(example.prompt)}>Hear the example request</button><div className={styles.choices}>{example.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('reading-model',{id:example.id,line:id}))}>Hear complete model {i+1}</button>)}</div>{s.readingModels[example.id]?.length===2&&example.models.map(id=><button key={id} disabled={busy} data-orchard-reading={id} onClick={()=>{command('reading',{id:example.id,selected:id});setNote(id===example.answer?'This complete choice matches the stated fruit qualities.':'Compare the fruit and its qualities again.');}}><span lang="ar" dir="rtl">{orchardLine(id,WORDS).ar}</span><br />{orchardLine(id,WORDS).en}</button>)}</>}</>}
 <p>{s.readings.length} of 4 supported comparison examples studied.</p>{study(ORCHARD_STUDY.orchardhome.words)}{skip('reading','Remember all four supported comparison examples.')}{back}</>;
}
