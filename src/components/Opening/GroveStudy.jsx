import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { WORDS } from '../../data/opening/learning.js';
import { freshGroveReading, GROVE_ARTICLES, GROVE_LABELS, GROVE_TALK, GROVE_REPLIES, groveReadingReady } from '../../data/oasis/groveReading.js';
import { hearGroveArticle, hearGroveTalk, supportGroveStudy, checkGroveStudy, skipDemoGroveStudy, recordGroveReply } from '../../store/slices/oasisJourneySlice.js';
import { hearOpeningWord } from '../../store/slices/openingSlice.js';
import { shuffled, OpeningWordImage } from './OpeningLesson.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

function useStudy() {
  const dispatch = useDispatch(), opening = useSelector((s) => s.opening), demo = useSelector((s) => s.demo);
  const reading = useSelector((s) => s.oasisJourney.groves?.reading) || freshGroveReading();
  const live = useRef(true), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  const play = async (audio, ids, done = () => {}) => {
    setBusy(true); setError('');
    try { for (const id of ids) { await audio.play(id); if (!live.current) return; } done(); }
    catch (failure) { if (live.current) setError(failure.message); }
    finally { if (live.current) setBusy(false); }
  };
  const answer = (kind, id, selected, supported) => dispatch(checkGroveStudy({ kind, id, selected, supported, token: crypto.randomUUID(), at: Date.now() }));
  return { dispatch, opening, profile: IS_DEMO ? demo.profile : opening.profile, reading, play, answer, busy, error, setError };
}
const Arabic = ({ children }) => <span lang="ar" dir="rtl">{children}</span>;

function ArticleExample({ item, audio, study }) {
  const { dispatch, reading: r, play, answer, busy, error } = study;
  const [choices] = useState(() => shuffled(['noun', 'definite']));
  const heard = (form) => play(audio, [form === 'noun' ? item.id : item.audio], () => dispatch(hearGroveArticle({ id: item.id, form })));
  return <div data-grove-article={item.id}><p>Example {r.articleIndex + 1} of 3. Hear both complete forms, then find “{item.en}”.</p>
    <p className={styles.arabic}><Arabic>{WORDS[item.id].ar}</Arabic> <span> / </span> <Arabic>{item.ar}</Arabic></p>
    <p><Arabic>اَلْـ</Arabic> attaches to the beginning. In these moon-letter words you hear Lam. The definite form has one final vowel instead of tanwin.</p>
    <button disabled={busy} onClick={() => heard('noun')}>Hear the noun</button><button disabled={busy} onClick={() => heard('definite')}>Hear the definite form</button>
    {r.articleSupported && <p><Arabic>{item.ar}</Arabic> means {item.en}. Look for the attached Alif and Lam.</p>}
    {!IS_DEMO && <><div className={styles.choices}>{choices.map((form) => <button key={form} disabled={busy || r.articleHeard.length !== 2} onClick={() => answer('article', item.id, form, true)}><Arabic>{form === 'noun' ? WORDS[item.id].ar : item.ar}</Arabic></button>)}</div>
      {!r.articleSupported && <button onClick={() => dispatch(supportGroveStudy('article'))}>Show the meaning</button>}</>}
    <p role="status">{error || (r.articleSupported ? 'Use the attached article and try again.' : '')}</p></div>;
}
export function GroveArticle({ audio, onClose }) {
  const study = useStudy(), { dispatch, opening, reading } = study;
  const ready = groveReadingReady(opening, GROVE_ARTICLES.map((item) => item.id), 'ال');
  const finish = () => { dispatch(skipDemoGroveStudy('article')); onClose(); };
  return <><h2>Omar’s word board</h2>{reading.articleIndex === 3 ? <p>You studied “the” with house, ring and bread. Read the three labels back at the farm. The Caravan Road introduces the full sun-letter lesson later.</p>
    : !IS_DEMO && !ready ? <p>Learn house, ring and bread first. Return when their letters, Alif and Lam are familiar. The word book and the ring on the sheltered path can help.</p>
      : <ArticleExample key={reading.articleIndex} item={GROVE_ARTICLES[reading.articleIndex]} audio={audio} study={study} />}
    <DemoCheckActions checkId="groves:article" answer={GROVE_ARTICLES.map((item) => `${item.ar}: ${item.en}`).join('; ')} onContinue={finish} onSkip={finish} />
    <p>This is supported study. It does not strengthen word recall or assess speech.</p><button onClick={onClose}>Back to the hut</button></>;
}

export function GroveLabel({ id, audio, onLearn, onClose }) {
  const study = useStudy(), { dispatch, opening, reading, play, answer, busy, error } = study;
  const [choices] = useState(() => shuffled(GROVE_LABELS));
  const last = [...reading.attempts].reverse().find((a) => a.kind === 'label' && a.id === id);
  const [support, setSupport] = useState(Boolean(last && !last.correct)), ready = groveReadingReady(opening, GROVE_LABELS), done = reading.labels.includes(id);
  const finish = () => { dispatch(skipDemoGroveStudy(id)); onClose(); };
  return <div data-grove-label={id}><h2>A harvest label</h2><p className={styles.arabic}><Arabic>{WORDS[id].ar}</Arabic></p>
    {done ? <p>You matched this label in its place. Omar’s wall board in the hut has the article lesson.</p> : !IS_DEMO && !ready ? <><p>Meet palm, dates and sand and their letters first. You can still hear this complete word or learn it now.</p><button onClick={onLearn}>Learn the label’s word</button></>
      : <><p>Read the complete label, then choose what it names.</p>{support && <p>{WORDS[id].en}: {WORDS[id].tr}</p>}
        {!IS_DEMO && <div className={styles.choices}>{choices.map((choice) => <button key={choice} onClick={() => { answer('label', id, choice, support); if (choice !== id) setSupport(true); }}><OpeningWordImage id={choice} /><span>{WORDS[choice].en}</span></button>)}</div>}
        {!support && <button onClick={() => setSupport(true)}>Restore the meaning</button>}</>}
    <button disabled={busy} onClick={() => { setSupport(true); play(audio, [id], () => { if (!IS_DEMO) dispatch(hearOpeningWord({ id, at: Date.now() })); }); }}>Hear the label</button>
    <p role="status">{error || (!done && last && !last.correct ? 'That belongs at another place. Use the meaning and try again.' : '')}</p>
    <DemoCheckActions checkId={`groves:label:${id}`} answer={`${WORDS[id].ar}: ${WORDS[id].en}`} onContinue={finish} onSkip={finish} />
    <p>The surroundings help you. This reading visit stays separate from independent word review.</p><button onClick={onClose}>Back to the farm</button></div>;
}

function TalkTurn({ audio, study, onReply }) {
  const { dispatch, profile, reading: r, play, answer, busy, error, setError } = study, turn = GROVE_TALK[r.talkStage];
  const [choices] = useState(() => shuffled(turn.choices));
  const support = profile !== 'beginner' || r.talkSupported;
  return <div data-grove-talk={r.talkStage}><p>Turn {r.talkStage + 1} of 4. {turn.instruction}</p>
    {support && <><p className={styles.arabic}><Arabic>{turn.ar}</Arabic></p><p>{turn.en}</p>{profile !== 'reader' && <p>{turn.tr}</p>}</>}
    <button disabled={busy} onClick={() => play(audio, [turn.audio], () => dispatch(hearGroveTalk(r.talkStage)))}>Hear Omar’s complete prompt</button>
    {!IS_DEMO && <div className={styles.choices}>{choices.map((choice) => <button key={choice} disabled={busy || !r.talkHeard} onClick={() => {
      if (choice !== turn.answer) { answer('talk', String(r.talkStage), choice, support); setError('Use the meaning and try a reply that continues this order.'); return; }
      play(audio, [GROVE_REPLIES[choice].audio, ...(choice === 'repeat' ? [turn.audio] : [])], () => { answer('talk', String(r.talkStage), choice, support); onReply(choice); });
    }}><span>Choose {GROVE_REPLIES[choice].en}</span>{support && <Arabic>{GROVE_REPLIES[choice].ar}</Arabic>}</button>)}</div>}
    {!support && <button onClick={() => dispatch(supportGroveStudy('talk'))}>Show the prompt and meaning</button>}
    <p role="status">{error}</p></div>;
}
export function GroveTalk({ audio, onDone, onClose }) {
  const study = useStudy(), { dispatch, reading: r } = study, [reply, setReply] = useState(null);
  const finish = () => { dispatch(skipDemoGroveStudy('talk')); onDone(); };
  if (reply && ['yes','whatDo','repeat'].includes(reply)) return <><h2>Say your reply, if you like</h2><p className={styles.arabic}><Arabic>{GROVE_REPLIES[reply].ar}</Arabic></p>
    <OpeningSpeech audio={audio} id={GROVE_REPLIES[reply].audio} onRecorded={() => dispatch(recordGroveReply({ id: reply, at: Date.now() }))} onDone={() => setReply(null)} /></>;
  return <><h2>Omar’s harvest request</h2>{r.talkStage === 4 ? <><p>Omar repeated “count the dates”. Hear each changing quantity before filling the basket. You can ask him to repeat any quantity.</p><button onClick={onDone}>Return to the counting bench</button></>
    : <TalkTurn key={r.talkStage} audio={audio} study={study} onReply={setReply} />}
    <DemoCheckActions checkId="groves:conversation" answer="Offer help, choose dates, ask what to do, then ask Omar to repeat. The counting order can begin." onContinue={finish} onSkip={finish} />
    <p>Selected replies and optional recordings are separate. Neither is assessed speaking.</p><button onClick={onClose}>Leave for now</button></>;
}
