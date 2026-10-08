import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS} from '../../data/opening/learning.js';
import {FARM_WORKSHOPS_STUDY} from '../../data/oasis/farmWorkshopsCurriculum.js';
import {FARM_WORKSHOPS_CASES,FARM_WORKSHOPS_READING,FARM_WORKSHOPS_TALK_WORDS,freshFarmWorkshops,farmWorkshopsCase,farmWorkshopsTurn,farmWorkshopsLine,writtenFarmWorkshopsReply,farmWorkshopsObjective,farmWorkshopsStock} from '../../data/oasis/farmWorkshops.js';
import {farmWorkshopsMakerAt} from '../../data/oasis/farmWorkshopsWork.js';
import {farmWorkshopsCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function FarmWorkshopsMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),s=useSelector(s=>s.oasisJourney.farmWorkshops||freshFarmWorkshops());
 const [view,setView]=useState(moment.trial?'trial':moment.activity),[word,setWord]=useState(null),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null),[example,setExample]=useState(null);
 const alive=useRef(true),locked=useRef(false),command=(type,extra={})=>dispatch(farmWorkshopsCommand({type,...extra})),taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to Farm Workshops</button></>;
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const missing=ids=>study(ids.filter(id=>!opening.words[id]?.taughtAt));
 const skip=(id,answer)=><div data-farm-workshops-check={id}><DemoCheckActions checkId={`farmWorkshops:${id}`} answer={answer} onContinue={()=>command('skip',{id})} onSkip={()=>command('skip',{id})} /></div>;
 const picture=(asset,alt,w=80,h=48)=><img className={`${styles.observationPicture} ${styles.provisionPicture}`} src={`${import.meta.env.BASE_URL}assets/opening/farm-workshops-${asset}.png`} width={w*3} height={h*3} alt={alt} />;
 const c=farmWorkshopsCase(s),spec=farmWorkshopsTurn(s),objective=<p>{farmWorkshopsObjective(moment.map,s,facts)}</p>,local=FARM_WORKSHOPS_STUDY[moment.study||moment.map];
 const inspect=()=>s.phase==='inspecting'&&moment.inspection&&<button data-farm-workshops-inspect={moment.inspection} aria-pressed={s.inspected.includes(moment.inspection)} onClick={()=>command('inspect',{id:moment.inspection})}>Inspect this {moment.inspection.replaceAll('-',' ')}</button>;
 const revisit=id=>s.reports.length>0&&<button data-farm-workshops-return={id} onClick={()=>{command('return',{id});setNote('Your delivered orders are remembered.');}}>Visit this work again</button>;
 if(word)return <NativeWord id={word} scope="farmWorkshops" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise explaining the order aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{farmWorkshopsLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(view==='trial')return <DistrictTrial district="farmWorkshops" audio={audio} onClose={()=>setView('farm-workshops-plan')} />;
 if(view==='farm-workshops-study')return <><h2>{local.title}</h2>{study(local.words)}{back}</>;
 if(view==='farm-workshops-plan')return <><h2>Sadiq’s two finished orders</h2>{objective}{picture(s.reported?'plan-done':s.reports.includes('mill')?'plan-mill':'plan-open','The supported board remembers the flour and empty tray orders')}
  {s.phase==='idle'&&<><p>Bring one wheat parcel to Marwan and two planks to Imran. Each maker produces a different finished item for a different place.</p><button onClick={()=>command('start')}>Help coordinate the two orders</button></>}
  {s.phase==='inspecting'&&<p>{s.inspected.length} of 6 places inspected. Visit the wheat stock, plank rack, both workbenches and both receiving tables.</p>}
  {s.phase==='talking'&&(!taught(FARM_WORKSHOPS_TALK_WORDS)?<><p>Learn these words before agreeing the material, first action and finished item’s destination.</p>{missing(FARM_WORKSHOPS_TALK_WORDS)}</>:<ModelledExchange key={`${c.id}:${s.turn}`} state={s} spec={spec} order={c} actor="Sadiq" busy={busy} play={play} command={command} lineOf={id=>farmWorkshopsLine(id,WORDS)} writtenReply={text=>writtenFarmWorkshopsReply(s,text,WORDS)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-farm-workshops-reply" />)}
  {s.phase==='returning'&&<button data-farm-workshops-report={c.id} onClick={()=>command('report',{id:c.id})}>Report the delivered {c.id==='mill'?'flour':'tray'} to Sadiq</button>}{revisit('court')}
  {study(local.words)}{skip('inspect','Inspect all six supported stock, work and receiving places.')}{skip('mill-plan','Agree the wheat, mill work and flour destination.')}{skip('mill','Deliver one produced flour parcel and report it.')}{skip('joinery-plan','Agree the two planks, carpenter’s work and tray destination.')}{skip('work','Deliver both finished items and report both orders.')}
  <button onClick={()=>setView('trial')}>Try the Farm Workshops word trial</button>{back}</>;
 const job=FARM_WORKSHOPS_CASES.find(c=>c.id===moment.case),active=c?.id===job?.id;
 if(view==='farm-workshops-source'){
  const stock=farmWorkshopsStock(s,job.id),wheat=job.id==='mill';
  return <><h2>{wheat?'Samira’s wheat stock':'Imran’s plank rack'}</h2>{picture(wheat?'wheat-stock-'+stock.atSource:'plank-rack-'+stock.atSource,'Reserved materials stay supported until collected')}
   <p>{stock.atSource} {wheat?'wheat parcels':'planks'} remain at the source; {stock.reserved} reserved for this order.</p>{inspect()}{objective}
   {active&&['reserving','input-ready'].includes(s.phase)&&(!taught(FARM_WORKSHOPS_TALK_WORDS)?missing(FARM_WORKSHOPS_TALK_WORDS):FARM_WORKSHOPS_CASES.map(option=><button key={option.id} disabled={busy} data-farm-workshops-input={option.input} onClick={()=>play(option.material,()=>{command(s.phase==='reserving'?'reserve':'collect-input',{id:job.id,input:option.input,quantity:option.quantity});setNote(option.id===job.id?(s.phase==='reserving'?'The agreed material is reserved here. Collect it for the maker.':'The reserved material is carried to the agreed bench.'):'This order needs its agreed material and quantity. Stock is unchanged.');})}>{s.phase==='reserving'?'Reserve':'Collect'} {option.id==='mill'?'one wheat parcel':'two planks'}</button>))}
   {moment.map==='workshopseedstore'&&revisit('store')}{study(local.words)}{back}</>;
 }
 if(view==='farm-workshops-station'||view==='farm-workshops-maker'){
  const id=job.id,at=farmWorkshopsMakerAt(s,id),stage=s.outputCollected.includes(id)?'collected':s.produced.includes(id)?'output':s.placed.includes(id)?s.progress[id]?'working-'+s.progress[id]:'input':'empty';
  return <><h2>{id==='mill'?'Marwan’s mill bench':'Imran’s joinery bench'}</h2>{picture(id+'-station-'+stage,'Input and finished output have separate supported places',96,64)}{inspect()}{objective}
   {view==='farm-workshops-maker'&&active&&['input-carrying','output-ready'].includes(s.phase)&&<p>Look at the supported workbench beside the maker to place or collect this order.</p>}
   {view==='farm-workshops-station'&&active&&s.phase==='input-carrying'&&(!at?<p>Close this view and leave the bench’s service square clear while the maker walks here.</p>:!taught(FARM_WORKSHOPS_TALK_WORDS)?missing(FARM_WORKSHOPS_TALK_WORDS):<button disabled={busy} data-farm-workshops-place={id} onClick={()=>play(job.first,()=>command('place-input',{id,input:job.input,quantity:job.quantity}))}>Place the agreed {id==='mill'?'wheat parcel':'two planks'} on this workbench</button>)}
   {active&&s.phase==='producing'&&<p>{s.progress[id]} of 3 work steps are complete. Close this view to let the maker continue. The finished item stays on the bench until you collect it.</p>}
   {view==='farm-workshops-station'&&active&&s.phase==='output-ready'&&(!at?<p>Close this view while the maker returns to the service square.</p>:!taught([...FARM_WORKSHOPS_TALK_WORDS,'jahiz',id==='mill'?'daqiq':'siniyya'])?missing([...FARM_WORKSHOPS_TALK_WORDS,'jahiz',id==='mill'?'daqiq':'siniyya']):<button disabled={busy} data-farm-workshops-output={job.output} onClick={()=>play(job.result,()=>command('collect-output',{id,output:job.output,quantity:1}))}>Collect the finished {id==='mill'?'flour parcel':'empty seed tray'}</button>)}
   {view==='farm-workshops-maker'&&revisit(id==='mill'?'miller':'joiner')}{study(local.words)}{back}</>;
 }
 if(view==='farm-workshops-deliver'){
  const flour=job.id==='mill';return <><h2>{flour?'The court’s flour table':'The seed store’s tray table'}</h2>{picture((flour?'flour':'tray')+'-delivery-'+(s.delivered.includes(job.id)?1:0),'The finished order rests separately from source stock')}{inspect()}{objective}
   {s.phase==='output-carrying'&&(!taught(FARM_WORKSHOPS_TALK_WORDS)?missing(FARM_WORKSHOPS_TALK_WORDS):<button disabled={busy} data-farm-workshops-deliver={job.id} onClick={()=>play(c.recipient,()=>{command('deliver',{id:c.id,output:c.output,quantity:1});setNote(c.id===job.id?'The finished order is delivered. Report it to Sadiq.':'This finished item belongs at the other receiving table. Keep carrying it there.');})}>Deliver the carried {c.id==='mill'?'flour parcel':'empty seed tray'} here</button>)}
   {moment.map==='workshopseedstore'&&revisit('store')}{study(local.words)}{back}</>;
 }
 if(view==='farm-workshops-personal')return <><h2>Nuh’s work note</h2><p>Keep a milling or carpenter’s work note on the home table. You can change it when you return.</p>{!taught(['athhan','ujahhiz'])?missing(['athhan','ujahhiz']):['mill','joinery'].map(id=><button key={id} disabled={busy} aria-pressed={s.personal===id} onClick={()=>play(id==='mill'?'fwCardMill':'fwCardJoinery',()=>command('personal',{id}))}>Hear and choose {id==='mill'?'milling':'carpenter’s work'}</button>)}{study(local.words)}{back}</>;
 if(view==='farm-workshops-discover')return <><h2>Bushra’s sequence note</h2><p>First names the beginning, then connects the next step, and finally marks the last step. Follow the complete instruction and its destination.</p><button onClick={()=>{command('discover');setNote('The sequence note is remembered.');}}>{s.discovery?'Read the note again':'Remember the sequence note'}</button>{study(local.words)}{objective}{back}</>;
 if(view==='farm-workshops-return')return <><h2>{moment.map==='millroute'?'Bushra’s mill route':'Samira’s seed store'}</h2>{objective}{revisit(moment.returnId)}{study(local.words)}{back}</>;
 return <><h2>Nuh’s before-and-after examples</h2><p>Compare the complete input and finished-output examples for the two different makers.</p>
  {!s.reported&&<p>Deliver and report both finished orders before studying these four comparisons.</p>}
  {FARM_WORKSHOPS_READING.map(r=><button key={r.id} disabled={busy||!s.reported} onClick={()=>{setExample(r);setNote('');}}>Study {r.id}{s.readings.includes(r.id)?' again':''}</button>)}
  {example&&<><p>{example.hint}</p>{!taught(example.words)?missing(example.words):<><div className={styles.choices}>{example.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('reading-model',{id:example.id,line:id}))}>Hear complete model {i+1}</button>)}</div>{s.readingModels[example.id]?.length===2&&example.models.map(id=><button key={id} disabled={busy} data-farm-workshops-reading={id} onClick={()=>{command('reading',{id:example.id,selected:id});setNote(id===example.answer?'This complete example matches before or after this work.':'Compare the input and finished item again.');}}><span lang="ar" dir="rtl">{farmWorkshopsLine(id,WORDS).ar}</span><br />{farmWorkshopsLine(id,WORDS).en}</button>)}</>}</>}
  <p>{s.readings.length} of 4 supported comparisons studied.</p>{study(local.words)}{skip('reading','Remember all four supported before-and-after comparisons.')}{back}</>;
}
