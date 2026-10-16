import { lazy, Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useSearchParams } from 'react-router-dom';
import { IS_DEMO, modeURL } from '../../services/playMode.js';
import { persistor } from '../../store/store.js';
import { POEMS, getPoemBlanks } from '../../data/poems.js';
import { startPoetryBattle, cancelPoetryBattle } from '../../store/slices/poetrySlice.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import styles from './DemoControls.module.css';
import { POETRY_DEMO_PREVIEWS as previewPoems } from '../../services/poetryPreview.js';

const Reading = lazy(() => import('../Reading/ReadingPassageOverlay.jsx'));
const Writing = lazy(() => import('../Writing/WritingPracticeOverlay.jsx'));
const Conversation = lazy(() => import('../Conversation/ConversationPracticeOverlay.jsx'));
const Poetry = lazy(() => import('../Poetry/PoetryBattleOverlay.jsx'));
const Listening = lazy(() => import('./DemoListening.jsx'));
const Idiom = lazy(() => import('../Idioms/IdiomQuiz.jsx'));
const activities = { reading: Reading, writing: Writing, conversation: Conversation, listening: Listening };
export default function DemoPractice() {
  const [params] = useSearchParams();
  const dispatch = useDispatch();
  const checks = useSelector((state) => state.demo.completedChecks);
  const [poemId, setPoemId] = useState(null);
  const activity = params.get('activity');
  const Activity = activities[activity];
  useEffect(() => {
    if (!IS_DEMO) return;
    const closePoetry = () => { dispatch(cancelPoetryBattle()); setPoemId(null); };
    EventBus.on(EVENTS.POETRY_BATTLE_END, closePoetry);
    return () => { EventBus.off(EVENTS.POETRY_BATTLE_END, closePoetry); dispatch(cancelPoetryBattle()); };
  }, [dispatch]);
  if (!IS_DEMO) return <Navigate to="/opening" replace />;
  const close = async () => { await persistor.flush(); window.location.assign(modeURL('demo', 'game')); };
  if (Activity) return <Suspense fallback={<p>Opening practice...</p>}><Activity onClose={close} /></Suspense>;
  if (activity === 'idiom') return <main className={styles.practice}><button onClick={close}>Return to the world</button>
    <Suspense fallback={<p>Opening idioms...</p>}><Idiom count={5} onBack={close} /></Suspense></main>;
  if (activity !== 'poetry') return <Navigate to="/opening" replace />;
  if (poemId) return <Suspense fallback={<p>Opening poetry...</p>}><Poetry key={poemId} /></Suspense>;
  return <main className={styles.practice}>
    <button onClick={close}>Return to the world</button>
    <h1>Existing poetry exercises</h1>
    <p>Text and attribution await verification and native review. Demo visits do not save learning scores.</p>
    {POEMS.map((poem) => <button key={poem.id} disabled={!previewPoems.has(poem.id)} onClick={() => {
      dispatch(startPoetryBattle({ poemId: poem.id, poetId: 'demo-poet', blanks: getPoemBlanks(poem) }));
      setPoemId(poem.id);
    }}>{poem.titleEnglish}, {previewPoems.has(poem.id) ? (checks[`poetry:${poem.id}`] ? 'visited in demo' : 'draft preview') : 'held for content review'}</button>)}
  </main>;
}
