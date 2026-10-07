import { useEffect,useRef,useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { WORDS,LETTERS } from '../../data/opening/learning.js';
import { ALPHABET } from '../../../experiments/five/shared/data.js';
import { SCHOLARS_STUDY } from '../../data/oasis/scholarsCurriculum.js';
import { SCHOLARS_QURAN } from '../../data/oasis/scholarsQuran.js';
import { freshScholars,CATALOGUE_LABELS,CATALOGUE_WORDS,scholarsReady,writtenCatalogue } from '../../data/oasis/scholars.js';
import { beginScholarsCatalogue,supportCatalogue,checkScholarsCatalogue,reportScholarsCatalogue,skipDemoCatalogue,openScholarsQuran } from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
import TownRecordsMoment from './TownRecordsMoment.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import { townRecordsCommand } from '../../store/slices/oasisJourneySlice.js';

export default function ScholarsMoment({moment,audio,onClose}) {
  const dispatch=useDispatch(),opening=useSelector((s) => s.opening),demo=useSelector((s) => s.demo),scholars=useSelector((s) => s.oasisJourney.scholars||freshScholars());
  const [word,setWord]=useState(null),[study,setStudy]=useState(moment.activity==='scholars-study'?moment.study:null),[panel,setPanel]=useState(moment.activity),[text,setText]=useState(''),[label,setLabel]=useState(moment.label||'book'),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null),[verse,setVerse]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
  const alive=useRef(true),locked=useRef(false);
  useEffect(() => {alive.current=true;return () => {alive.current=false;audio.stop();};},[audio]);
  const play=async(id,done) => {if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
  const back=<button disabled={busy} onClick={onClose}>Back to the Quarter</button>;
  const teach=(ids) => <div className={styles.choices}>{ids.filter((id) => IS_DEMO||!opening.words[id]?.taughtAt).map((id) => <button key={id} onClick={() => setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
  if(!IS_DEMO&&!opening.facts.soukPassed)return <><h2>The Scholars’ Quarter</h2><p>Finish Hassan’s Souk word trial before beginning the school and library visits.</p>{back}</>;
  if(trial)return <DistrictTrial district="scholars" audio={audio} onClose={onClose} />;
  if(word)return <NativeWord key={word} id={word} scope="scholars" map={moment.map} audio={audio} onClose={() => setWord(null)} />;
  if(speech)return <><h2>Read the word aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{WORDS[speech].ar}</p><OpeningSpeech id={speech} audio={audio} onDone={() => setSpeech(null)} /></>;
  if(study){const group=SCHOLARS_STUDY[study];return <><h2>{group.title}</h2><p>Hear and learn the whole words. One unfamiliar letter is introduced at a time.</p><div className={styles.choices}>{group.words.map((id) => <button key={id} onClick={() => setWord(id)}>{WORDS[id].en}</button>)}</div>{study==='scholarhome'&&<p>{scholars.stage==='reported'?'Ibrahim’s home notebook remembers the three repaired library labels.':'Ibrahim’s home notebook lists the library’s missing book, pen and gold labels.'}</p>}{back}</>;}
  if(panel==='scholars-word')return <NativeWord id={moment.word} scope="scholars" map={moment.map} audio={audio} onClose={onClose} />;
  if(['scholars-records','scholars-record-site','scholars-paper-talk'].includes(panel))return <TownRecordsMoment moment={{...moment,activity:panel}} audio={audio} onClose={onClose} onWord={setWord} />;
  if(panel==='scholars-writing')return <><h2>Your name on the writing desk</h2><p>Try writing your name in Arabic, or practise a familiar letter. This is your scratch paper. It is not marked or saved.</p><ScratchPaper /><button onClick={() => setWord('qalam')}>Learn pen</button><button onClick={() => setWord('ism')}>Learn name</button>{back}</>;
  if(panel==='scholars-board') {
    const found=(letter) => IS_DEMO?['opening','road','groves','spring','souk','scholars'].some((prefix) => demo.completedChecks[`${prefix}:letter:${letter}`]):Boolean(opening.letters[letter]?.recognized);
    const recognized=ALPHABET.filter(found);
    return <><h2>Samira’s letter board</h2><p>{IS_DEMO?`${recognized.length} of 28 letters marked in this demo.`:`${recognized.length} of 28 letters found through letter practice. Hamza and ta marbuta are separate discoveries.`}</p><div className={styles.letterBoard} dir="rtl">{ALPHABET.map((letter) => <span key={letter} lang="ar" data-found={found(letter)} aria-label={`${letter}, ${found(letter)?'found':'not found yet'}`}>{letter}</span>)}</div>
      {!IS_DEMO&&opening.profile!=='beginner'&&<p>You chose reading support. That choice does not mark letters as practised.</p>}
      <p>The garden gazelle introduces the final letter after its earlier neighbours. Revisit any familiar word whenever you need its model.</p>
      <div className={styles.choices}>{LETTERS.filter((step) => ['num_3','dhahab','tariq','zill','ard','ghazal'].includes(step.word)).map((step) => <button key={step.letter} onClick={() => setWord(step.word)}>Revisit {WORDS[step.word].en}</button>)}</div>{back}</>;
  }
  if(panel==='scholars-quran') {
    const current=SCHOLARS_QURAN.find((p) => p.word===verse);
    return <><h2>Familiar words in Quran pages</h2><p>Water, palm and house connect this notebook to your earlier visits. These are reading pages, with no score.</p>{teach(['maa','nakhla','bayt'])}
      <div className={styles.choices}>{SCHOLARS_QURAN.map((p) => <button key={p.word} disabled={!IS_DEMO&&!opening.words[p.word]?.taughtAt} onClick={() => {dispatch(openScholarsQuran(p.word));setVerse(p.word);}}>{WORDS[p.word].en}: {p.surah}:{p.ayah}</button>)}</div>
      {current&&<><p>Quran {current.surah}:{current.ayah}</p><p className={styles.arabic} lang="ar" dir="rtl">{current.text.split(current.token).map((part,i) => <span key={i}>{i>0&&<mark>{current.token}</mark>}{part}</span>)}</p><p>The highlighted form belongs to the familiar {WORDS[current.word].en} word. Its spelling and ending can differ here.</p><button disabled={busy} onClick={() => play(current.word)}>Hear the familiar teaching word</button><p>This plays the teaching word, not a recitation of the verse.</p></>}
      <p role="status">{note}</p>{back}</>;
  }
  if(panel==='scholars-catalogue') {
    const spec=CATALOGUE_LABELS.find((l) => l.id===label),complete=scholars.labels.includes(label),supported=scholars.supported.includes(label);
    const check=(selected,mode='selected') => {if(mode==='written'&&!writtenCatalogue(text)){setNote('This does not match a practised catalogue word. Hear a model or try again.');return;}dispatch(checkScholarsCatalogue({label,selected,mode,text:mode==='written'?text:undefined,token:crypto.randomUUID(),at:Date.now()}));setText('');setNote('');};
    return <><h2>Ibrahim’s catalogue labels</h2><p>{scholars.labels.length} of 3 labels repaired. Each label stays beside its object on the southern desks.</p>{teach(CATALOGUE_WORDS)}
      {scholars.stage==='idle'?<button onClick={() => dispatch(beginScholarsCatalogue())}>Begin the catalogue repair</button>:<><div className={styles.choices}>{CATALOGUE_LABELS.map((l) => <button key={l.id} onClick={() => {setLabel(l.id);setText('');setNote('');}}>{l.object}</button>)}</div>
        <p>Write or choose the familiar word for {spec.object}.</p><img className={styles.wordImage} alt="" src={`${import.meta.env.BASE_URL}assets/opening/scholars-${spec.id}.png`} />
        {complete?<><p>This label is on the desk: <span lang="ar" dir="rtl">{WORDS[spec.word].ar}</span>.</p><button onClick={() => setSpeech(spec.word)}>Practise saying the label</button></>:<>
          {!IS_DEMO&&<><label className={styles.replyLabel} htmlFor="catalogue-word">Write the practised catalogue word.</label><input id="catalogue-word" className={styles.arabicReply} lang="ar" dir="rtl" maxLength={60} value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" /><button disabled={busy||!scholarsReady(opening)||!text.trim()} onClick={() => check(spec.word,'written')}>Use my written label</button></>}
          <button disabled={busy} onClick={() => play(spec.word,() => dispatch(supportCatalogue(label)))}>Hear the label model</button>{supported&&<p className={styles.arabic} lang="ar" dir="rtl">{WORDS[spec.word].ar}</p>}
          <div className={styles.choices}>{supported?CATALOGUE_WORDS.map((id) => <button key={id} lang="ar" disabled={IS_DEMO||busy||!scholarsReady(opening)} onClick={() => check(id)}>{WORDS[id].ar}</button>):<button onClick={() => dispatch(supportCatalogue(label))}>Show word choices</button>}</div>
        </>}
        {scholars.stage==='ready'&&<button onClick={() => dispatch(reportScholarsCatalogue())}>Tell Ibrahim the catalogue is repaired</button>}{scholars.stage==='reported'&&<p>Ibrahim remembers your three repaired labels. The desks are ready for readers.</p>}
      </>}
      <DemoCheckActions checkId="scholars:catalogue" answer="Book, pen and gold labels return to their own desks." onContinue={() => {dispatch(skipDemoCatalogue());onClose();}} onSkip={() => {dispatch(skipDemoCatalogue());onClose();}} />
      <p role="status">{note}</p>{back}</>;
  }
  if(panel==='scholars-librarian')return <><h2>Ibrahim’s library</h2><p>{scholars.stage==='reported'?'The catalogue is readable again. Ibrahim has kept the three labels beside their objects for returning readers.':'Three catalogue labels came loose while the books were moved. Read the objects at the southern desks, then restore their book, pen and gold words.'}</p>
    <button onClick={() => {dispatch(beginScholarsCatalogue());setPanel('scholars-catalogue');}}>Work on the catalogue labels</button><button onClick={() => setStudy('ibrahimlibrary')}>Study the library words</button><button onClick={() => setPanel('scholars-quran')}>Read the familiar Quran word pages</button><button onClick={() => setTrial(true)}>Try the Scholars’ Quarter word trial</button>
    <p>{scholars.townRecords?.phase==='reported'?'Ibrahim remembers the three town records: water at the well, bread at the market and pens at the school.':'Samira has paper for the town records. The stairs in the southeast corner lead to the writing room.'}</p>{scholars.townRecords?.phase==='ready'&&<button onClick={() => dispatch(townRecordsCommand({type:'report'}))}>Tell Ibrahim the town records are written</button>}{back}</>;
  return <><h2>{panel==='scholars-teacher'?'Samira in the letter school':'Sami in the courtyard'}</h2><p>{panel==='scholars-teacher'?'The desks hold books and pens. Familiar things can teach the next letter. The board keeps track of the letters you have actually practised.':'Hassan sent you from the Souk. The school is west of the white dome, Ibrahim’s library is east, and his home is through the school garden.'}</p><button onClick={() => setStudy(panel==='scholars-teacher'?'kuttab':'scholarscourtyard')}>Study these words</button>{panel==='scholars-teacher'&&<><button onClick={() => setPanel('scholars-board')}>Look at the letter board</button><button onClick={() => setPanel('scholars-writing')}>Use the writing desk</button><button onClick={() => setPanel('scholars-paper-talk')}>Prepare paper for the town records</button></>}{back}</>;
}

function ScratchPaper() {
  const paper=useRef(null),last=useRef(null);
  const point=(e) => {const box=paper.current.getBoundingClientRect();return {x:(e.clientX-box.left)*320/box.width,y:(e.clientY-box.top)*160/box.height};};
  const move=(e) => {if(!last.current)return;const next=point(e),ctx=paper.current.getContext('2d');ctx.strokeStyle=getComputedStyle(paper.current).color;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(last.current.x,last.current.y);ctx.lineTo(next.x,next.y);ctx.stroke();last.current=next;};
  return <><canvas ref={paper} className={styles.scratchPaper} width={320} height={160} aria-label="Unscored Arabic writing paper" onPointerDown={(e) => {paper.current.setPointerCapture(e.pointerId);last.current=point(e);const ctx=paper.current.getContext('2d');ctx.fillStyle=getComputedStyle(paper.current).color;ctx.beginPath();ctx.arc(last.current.x,last.current.y,1.5,0,Math.PI*2);ctx.fill();}} onPointerMove={move} onPointerUp={() => {last.current=null;}} onPointerCancel={() => {last.current=null;}} /><button onClick={() => {paper.current.getContext('2d').clearRect(0,0,320,160);last.current=null;}}>Clear this paper</button></>;
}
