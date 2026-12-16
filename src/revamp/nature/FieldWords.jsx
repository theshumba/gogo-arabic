import { useEffect, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { store } from '../../store/store.js';
import { hearOpeningWord } from '../../store/slices/openingSlice.js';
import { playWord, quiet, stopWord, voiceFor } from '../shell/sound.js';
import { cueWords, carePattern } from './wildlife.js';

export function FieldWord({ id, explain = true, listen = true }) {
  const w = WORDS[id];
  const [silent, setSilent] = useState(false);
  useEffect(() => {
    setSilent(false);
    return () => {
      if (listen) stopWord();
    };
  }, [id, listen]);
  const show = listen && !quiet() && !silent && voiceFor(id, w.ar);
  async function hear() {
    const played = await playWord(id, w.ar);
    if (played) store.dispatch(hearOpeningWord({ id, at: Date.now() }));
    else setSilent(true);
  }
  return (
    <span className="fg-word">
      <bdi dir="rtl" lang="ar">
        {w.ar}
      </bdi>
      {explain && (
        <span>
          {w.tr} · {w.en}
        </span>
      )}
      {show && (
        <button className="fg-hear" onClick={hear}>
          Hear
        </button>
      )}
      {silent && <small>Recording unavailable.</small>}
    </span>
  );
}

// This is an assisted activity, not a graded lesson. Hide the translation only
// for words the player has already learned in the written modality.
export function FieldCue({ id }) {
  const opening = store.getState().opening;
  const word = opening?.words?.[id];
  const guided =
    !word?.modalities?.read?.taughtAt || opening.showSupport || opening.profile === 'beginner';
  return <FieldWord id={id} explain={guided} />;
}

export function Memory({ id, round, complete, hard = false }) {
  const [show, setShow] = useState(true),
    [index, setIndex] = useState(0),
    [miss, setMiss] = useState(false);
  const order = carePattern(id, round, hard ? 4 : 3);
  return (
    <div className="fg-practice">
      <strong>{hard ? 'Keeper’s round' : 'Read the keeper’s checklist'}</strong>
      {show ? (
        <>
          <ol>
            {order.map((name, i) => (
              <li key={i}>
                <FieldWord id={name} />
              </li>
            ))}
          </ol>
          <button className="fg-gold" onClick={() => setShow(false)}>
            Remember the order
          </button>
        </>
      ) : (
        <>
          <p role="status">
            {miss ? 'Try that step again. ' : ''}Step {index + 1} of {order.length} ·{' '}
            {index
              ? order
                  .slice(0, index)
                  .map((n) => WORDS[n].en)
                  .join(' · ')
              : 'Which came first?'}
          </p>
          <div className="fg-choices">
            {cueWords.map((n) => (
              <button
                key={n}
                onClick={() => {
                  if (order[index] !== n) {
                    setMiss(true);
                    return;
                  }
                  setMiss(false);
                  if (index + 1 === order.length) {
                    complete();
                    return;
                  }
                  setIndex(index + 1);
                }}
              >
                <FieldWord id={n} listen={false} />
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setShow(true);
              setMiss(false);
            }}
          >
            Read again
          </button>
        </>
      )}
    </div>
  );
}
