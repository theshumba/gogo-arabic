import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { SOUK_STUDY } from '../../data/oasis/soukCurriculum.js';
import { freshSouk, SOUK_LINES, SOUK_TALK, SOUK_SHOP_WORDS, SOUK_WEAVE, soukReady, writtenSoukReply } from '../../data/oasis/souk.js';
import { WORDS } from '../../data/opening/learning.js';
import { introduceSouk, beginSoukShop, hearSoukTurn, hearSoukModel, supportSoukTurn, hearSoukCraft, checkSouk, collectSoukMeal, skipDemoSouk,reportSoukMarket } from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import SoukPrices from './SoukPrices.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import {modelledReplyChoices} from '../../data/opening/modelledReplyChoices.js';
import styles from './OpeningWorld.module.css';

export default function SoukMoment({ moment,audio,onClose }) {
  const dispatch=useDispatch(),souk=useSelector((s) => s.oasisJourney.souk||freshSouk()),opening=useSelector((s) => s.opening),profile=useSelector((s) => IS_DEMO?s.demo.profile:s.opening.profile);
  const [study,setStudy]=useState(moment.activity==='souk-study'?moment.study:null),[word,setWord]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial)),[speech,setSpeech]=useState(null),[shop,setShop]=useState(moment.activity==='souk-shop'),[busy,setBusy]=useState(false),[note,setNote]=useState(''),[text,setText]=useState('');
  const alive=useRef(true),locked=useRef(false);
  useEffect(() => {alive.current=true;return () => {alive.current=false;audio.stop();};},[audio]);
  const play=async (ids,done) => {
    if(locked.current)return;locked.current=true;setBusy(true);setNote('');
    try{for(const id of [].concat(ids))await audio.play(id);if(alive.current)done?.();}
    catch(e){if(alive.current)setNote(e.message);}
    finally{locked.current=false;if(alive.current)setBusy(false);}
  };
  const caption=(id) => <><p className={styles.arabic} lang="ar" dir="rtl">{(SOUK_LINES[id]||WORDS[id]).ar}</p><p>{(SOUK_LINES[id]||WORDS[id]).en}</p></>;
  const teach=(ids) => <div className={styles.choices}>{ids.filter((id) => IS_DEMO||!opening.words[id]?.taughtAt).map((id) => <button key={id} onClick={() => setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
  const skip=(kind) => {dispatch(skipDemoSouk(kind));onClose();};
  const answer=(kind,index,selected,mode='selected',raw) => dispatch(checkSouk({kind,index,selected,mode,...(raw===undefined?{}:{text:raw}),token:crypto.randomUUID(),at:Date.now()}));
  const demo=(kind,label) => <DemoCheckActions checkId={`souk:${kind}`} answer={label} onContinue={() => skip(kind)} onSkip={() => skip(kind)} />;
  if(word)return <NativeWord key={word} id={word} scope="souk" map={moment.map} audio={audio} onClose={() => setWord(null)} />;
  if(moment.activity==='souk-prices')return <SoukPrices moment={moment} audio={audio} onClose={onClose} />;
  if(trial)return <DistrictTrial district="souk" audio={audio} onClose={onClose} />;
  if(speech)return <><h2>Your reply to Zahra</h2>{caption(speech)}<OpeningSpeech key={speech} id={speech} audio={audio} onDone={() => setSpeech(null)} /></>;
  if(study){const group=SOUK_STUDY[study];return <><h2>{group.title}</h2><p>Hear and learn the whole words. Letter discoveries wait until there is only one unfamiliar letter.</p><div className={styles.choices}>{group.words.map((id) => <button key={id} onClick={() => setWord(id)}>{WORDS[id].en}</button>)}</div><button onClick={onClose}>Back to the Souk</button></>;}
  if(shop){
    if(souk.phase==='idle')return <><h2>Zahra’s honey counter</h2><p>Hassan’s travellers need two jars of honey. You have ten order coins. Agree the price before spending them.</p>{teach(SOUK_SHOP_WORDS)}<button onClick={() => {dispatch(introduceSouk());dispatch(beginSoukShop());}}>Talk about the price</button>{demo('purchase','Agree four dirhams per jar, pay eight for two jars, then thank Zahra. Two order coins remain.')}<button onClick={onClose}>Back to the Souk</button></>;
    if(['carrying','placed'].includes(souk.phase))return <><h2>Zahra remembers the purchase</h2><p>Two jars cost eight dirhams. Two of the ten order coins remain. {souk.honeyPlaced?'The jars stand on the caravanserai meal table.':'The jars are yours. Bring them to the clear meal table in the caravanserai yard.'}</p><button onClick={onClose}>Back to the Souk</button></>;
    const index=souk.talkIndex,turn=SOUK_TALK[index],choices=modelledReplyChoices(turn.choices,'souk-purchase',{turn:index});
    const submit=async (selected,mode='selected') => {
      if(mode==='written'&&!writtenSoukReply(text,index)){setNote('This does not match the practised reply. You can hear a model and try again.');return;}
      const correct=(mode==='written'?writtenSoukReply(text,index):selected)===turn.answer;
      const complete=() => {answer('talk',index,selected,mode,mode==='written'?text:undefined);setText('');if(!correct)setNote('Try the reply that continues this order.');else if(SOUK_LINES[turn.answer])setSpeech(turn.answer);};
      if(correct&&(turn.repeat||turn.follow))await play(turn.repeat||turn.follow,complete);else complete();
    };
    return <><h2>Buying honey with Zahra</h2><p>Turn {index+1} of 6. {turn.purpose} {souk.coins} order coins remain.</p>{!soukReady(opening)&&!IS_DEMO&&<><p>Learn these whole words before completing the order.</p>{teach(SOUK_SHOP_WORDS)}</>}
      <button disabled={busy} onClick={() => play(turn.prompt,() => dispatch(hearSoukTurn(index)))}>Hear Zahra</button>{(souk.supported||profile!=='beginner')&&caption(turn.prompt)}
      <button onClick={() => dispatch(supportSoukTurn())}>Show the words and meaning</button>
      {turn.writing&&!IS_DEMO&&<><label className={styles.replyLabel} htmlFor="souk-reply">Write a reply in Arabic, or hear the reply models below.</label><input className={styles.arabicReply} id="souk-reply" lang="ar" dir="rtl" value={text} maxLength={100} onChange={(e) => setText(e.target.value)} autoComplete="off" /><button disabled={busy||!souk.heard||!soukReady(opening)||!text.trim()} onClick={() => submit(turn.answer,'written')}>Use my written reply</button><p>Use the familiar reply from memory, or hear the models first.</p></>}
      <div className={styles.choices}>{choices.map((id) => <div key={id}><button disabled={busy} onClick={() => play(id,() => dispatch(hearSoukModel(id)))}>Hear reply: {(SOUK_LINES[id]||WORDS[id]).en}</button>{souk.models.includes(id)&&caption(id)}{!IS_DEMO&&<button disabled={busy||!souk.heard||souk.models.length!==2||!soukReady(opening)} onClick={() => submit(id)}>Choose reply: {(SOUK_LINES[id]||WORDS[id]).en}</button>}</div>)}</div>
      {demo('purchase','Agree four dirhams for each jar. Pay eight for two, then thank Zahra.')}<p role="status">{note}</p><button disabled={busy} onClick={onClose}>Pause this purchase</button></>;
  }
  if(moment.activity==='souk-meal')return <><h2>The traders’ meal table</h2><p>{souk.complete?'The honey, cloth and bread are together. Hassan remembers the shared meal.':'The traders’ separate work meets here. Place each finished piece once.'}</p>
    <p>Honey: {souk.honeyPlaced?'on the table':souk.phase==='carrying'?'ready to place':'agree the purchase with Zahra'}.</p><p>Cloth: {souk.clothPlaced?'on the table':souk.weave===3?'ready to place':'work with Maryam at her loom'}.</p><p>Bread: {souk.breadPlaced?'on the table':souk.bake==='ready'?'ready to place':souk.bake==='baking'?'still baking':'help Bilal in the bakery'}.</p>
    {moment.map==='soukyard'&&<>{souk.phase==='carrying'&&<button onClick={() => dispatch(collectSoukMeal('honey'))}>Place the honey jars</button>}{souk.weave===3&&!souk.clothPlaced&&<button onClick={() => dispatch(collectSoukMeal('cloth'))}>Lay the woven cloth</button>}{souk.bake==='ready'&&<button onClick={() => dispatch(collectSoukMeal('bread'))}>Place the bread</button>}</>}
    <button onClick={onClose}>Back to the Souk</button></>;
  if(['souk-weave','souk-smith','souk-bake'].includes(moment.activity)){
    const kind=moment.activity.slice(5)==='smith'?'key':moment.activity.slice(5)==='weave'?'weave':'bake',ids=kind==='key'?['miftah','sabun']:kind==='weave'?['color_red','color_blue','khayt','qumash']:['daqiq','sabun'];
    const finished=kind==='key'?souk.key:kind==='weave'?souk.weave===3:souk.bake!=='idle',index=kind==='weave'?souk.weave:0,target=kind==='key'?'miftah':kind==='weave'?SOUK_WEAVE[index]:'daqiq',choices=kind==='weave'?['color_red','color_blue']:ids.slice(0,2);
    return <><h2>{kind==='key'?'Abbas’s repaired key':kind==='weave'?'Maryam’s meal cloth':'Bilal’s meal bread'}</h2><p>{kind==='key'?'The thread cupboard needs a key. Hear the object and choose it.':kind==='weave'?'Follow each heard colour to weave three strips for the meal table.':'Choose the flour, then let the bread bake for five game minutes while you visit the other traders.'}</p>{teach(ids)}
      {finished?<p>{kind==='key'?'Maryam can open her thread cupboard.':kind==='weave'?'The cloth is woven. It is ready for the caravanserai yard table.':souk.bake==='baking'?'The bread is baking. Return after five game minutes.':souk.bake==='placed'?'The bread is on the meal table.':'The bread is ready for the caravanserai yard table.'}</p>:kind==='weave'&&!souk.key?<p>Visit Abbas in the smith’s workshop for the repaired cupboard key.</p>:<><button disabled={busy} onClick={() => play(target,() => dispatch(hearSoukCraft()))}>Hear the {kind==='weave'?'next colour':'needed object'}</button>{souk.craftHeard&&caption(target)}{kind==='weave'&&<p>{souk.weave} of 3 strips woven.</p>}<div className={styles.choices}>{choices.map((id) => <button key={id} disabled={busy||!souk.craftHeard||!soukReady(opening,ids)} onClick={() => {answer(kind,index,id);if(id!==target)setNote('Hear the needed object again, then try the matching one.');}}>{WORDS[id].en}</button>)}</div></>}
      {demo(kind,kind==='key'?'Take the repaired key.':kind==='weave'?'Weave red, blue, red.':'Bake the meal bread.')}<p role="status">{note}</p><button onClick={onClose}>Back to the Souk</button></>;
  }
  if(moment.activity==='souk-word')return <NativeWord id={moment.word} scope="souk" map={moment.map} audio={audio} onClose={onClose} />;
  return <><h2>Hassan beside the fountain</h2><p>{souk.complete?'The neighbours have prepared the travellers’ meal together. The jars, bread and cloth stay on the yard table.':'The travellers have beds, but their meal table is empty. Zahra has honey, Maryam can weave a cloth and Bilal can bake bread. Help them bring their work together.'}</p>
    {(souk.complete||IS_DEMO)&&<p>{souk.market?.stage==='reported'?'Hassan remembers the clear price cards. Yasir has more quotes for a later visit.':souk.market?.stage==='ready'?'Yasir’s three price cards are ready for the travellers.':'Yasir needs price cards for the travellers. Visit his counter inside the spice shop, north of the fountain.'}</p>}
    {souk.market?.stage==='ready'&&<button onClick={() => dispatch(reportSoukMarket())}>Tell Hassan about the price cards</button>}
    <button onClick={() => dispatch(introduceSouk())}>{souk.introduced?'Remember the meal plan':'Help the traders prepare the meal'}</button><button onClick={() => setStudy('souksquare')}>Study Hassan’s market notes</button><button onClick={() => setTrial(true)}>Try the Souk word trial</button><button onClick={onClose}>Go to the traders</button></>;
}
