import { useEffect,useRef,useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { WORDS } from '../../data/opening/learning.js';
import { MARKET_GOODS,MARKET_WORDS,MARKET_LINES,freshMarket,marketPrice,marketQuote,marketQuestion,marketChoices,marketReady,writtenMarketReply } from '../../data/oasis/soukMarket.js';
import { startSoukMarket,hearMarket,supportMarket,repeatMarket,checkSoukMarket,skipDemoMarket } from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function SoukPrices({moment,audio,onClose}) {
  const dispatch=useDispatch(),souk=useSelector((s) => s.oasisJourney.souk),market=souk?.market||freshMarket(),opening=useSelector((s) => s.opening),profile=useSelector((s) => IS_DEMO?s.demo.profile:s.opening.profile);
  const [good,setGood]=useState(MARKET_GOODS.includes(moment.good)?moment.good:MARKET_GOODS[0]),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[busy,setBusy]=useState(false),[note,setNote]=useState(''),[text,setText]=useState(''),[writing,setWriting]=useState(profile==='reader');
  const alive=useRef(true),locked=useRef(false);
  useEffect(() => {alive.current=true;return () => {alive.current=false;audio.stop();};},[audio]);
  const play=async(ids,done) => {
    if(locked.current)return;locked.current=true;setBusy(true);setNote('');
    try {for(const id of [].concat(ids))await audio.play(id);if(alive.current)done?.();}
    catch(error){if(alive.current)setNote(error.message);}
    finally {locked.current=false;if(alive.current)setBusy(false);}
  };
  const caption=(id) => <><p className={styles.arabic} lang="ar" dir="rtl">{MARKET_LINES[id].ar}</p><p>{MARKET_LINES[id].en}</p></>;
  const learned=marketReady(opening),confirmed=market.confirmed.includes(good),supported=market.supported.includes(good),heard=market.heard.includes(good),price=marketPrice(market,good);
  const chooseGood=(id) => {setGood(id);setText('');setNote('');};
  const answer=(selected,mode='selected') => {
    if(mode==='written'){selected=writtenMarketReply(text);if(selected===null){setNote('Use the practised dirham reply. You can hear the reply models and try again.');return;}}
    dispatch(checkSoukMarket({good,selected,mode,...(mode==='written'?{text}:{}),token:crypto.randomUUID(),at:Date.now()}));
    setText('');setNote(selected===price?'The card now matches Yasir’s quote.':'That amount does not match the quote. Hear it again, or show the words and meaning.');
  };
  const demo= <DemoCheckActions checkId="souk:market-prices" answer={`Honey ${marketPrice(market,'asal')}, cloth ${marketPrice(market,'qumash')}, soap ${marketPrice(market,'sabun')} dirhams.`} onContinue={() => {dispatch(skipDemoMarket());onClose();}} onSkip={() => {dispatch(skipDemoMarket());onClose();}} />;
  if(word)return <NativeWord key={word} id={word} scope="souk" map={moment.map} audio={audio} onClose={() => setWord(null)} />;
  if(speech)return <><h2>Repeat the price to Yasir</h2>{caption(speech)}<OpeningSpeech key={speech} id={speech} audio={audio} onDone={() => setSpeech(null)} /></>;
  if(!IS_DEMO&&!souk?.complete)return <><h2>Yasir’s price cards</h2><p>Prepare the travellers’ shared meal first. Afterwards, Yasir needs clear price cards beside these goods.</p><button onClick={onClose}>Back to the Souk</button></>;
  if(market.stage==='idle'||market.stage==='reported')return <><h2>{market.stage==='reported'?'Yasir remembers the price cards':'Yasir’s price cards'}</h2><p>{market.stage==='reported'?'The travellers can see the checked prices. Another set of quotes is ready whenever you want to practise again.':'The travellers have eaten. Help Yasir put the right price beside honey, cloth and soap. Ask each price, then put the heard amount on its card.'}</p><button onClick={() => {dispatch(startSoukMarket());setNote('');setText('');}}>{market.stage==='reported'?'Check the next quotes':'Check the price cards'}</button>{demo}<button onClick={onClose}>Back to the Souk</button></>;
  return <><h2>Price cards for the travellers</h2><p>{market.confirmed.length} of 3 cards checked. Hear Yasir’s current quote; the prices can change on your next visit.</p>
    {!learned&&!IS_DEMO&&<><p>Learn the goods, money and number words before writing a card.</p><div className={styles.choices}>{MARKET_WORDS.filter((id) => !opening.words[id]?.taughtAt).map((id) => <button key={id} onClick={() => setWord(id)}>Learn {WORDS[id].en}</button>)}</div></>}
    <div className={styles.choices}>{MARKET_GOODS.map((id) => <button key={id} disabled={busy} aria-pressed={id===good} onClick={() => chooseGood(id)}>{WORDS[id].en}{market.confirmed.includes(id)?' · checked':''}</button>)}</div>
    {confirmed?<><p>The {WORDS[good].en} card shows {price} dirhams.</p><button disabled={busy} onClick={() => play(`marketReply_${price}`,() => setSpeech(`marketReply_${price}`))}>Practise saying this price</button></>:<>
      <button disabled={busy} onClick={() => play([marketQuestion(good),marketQuote(market,good)],() => dispatch(hearMarket(good)))}>Ask Yasir the price</button>
      <button disabled={busy||!heard} onClick={() => play(['marketRepeat',marketQuote(market,good)],() => dispatch(repeatMarket(good)))}>Ask Yasir to repeat</button>
      <button disabled={busy} onClick={() => dispatch(supportMarket(good))}>Show the words and meaning</button>{supported&&caption(marketQuote(market,good))}
      {!IS_DEMO&&<><button disabled={busy} onClick={() => setWriting(!writing)}>{writing?'Use price choices':'Write the price in Arabic'}</button>
      {writing&&<><label className={styles.replyLabel} htmlFor="market-reply">Write the practised dirham reply.</label><input className={styles.arabicReply} id="market-reply" lang="ar" dir="rtl" value={text} maxLength={100} onChange={(e) => setText(e.target.value)} autoComplete="off" /><button disabled={busy||!heard||!learned||!text.trim()} onClick={() => answer(null,'written')}>Use my written price</button></>}
      <div className={styles.choices}>{marketChoices(market,good).map((amount) => <button key={amount} disabled={busy||!heard||!learned} onClick={() => answer(amount)}>{amount} dirhams</button>)}</div></>}
      <button disabled={busy} onClick={() => {dispatch(supportMarket(good));play(marketChoices(market,good).map((amount) => `marketReply_${amount}`));}}>Hear the reply models</button>
    </>}
    {market.stage==='ready'&&<p>All three cards are in place. Tell Hassan beside the fountain.</p>}
    {demo}<p role="status">{note}</p><button disabled={busy} onClick={onClose}>Pause the price cards</button>
  </>;
}
