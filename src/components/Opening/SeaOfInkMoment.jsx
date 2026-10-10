import { useEffect, useRef, useState } from 'react';
import {
  freshSeaOfInk,
  seaOfInkObjective,
  seaOfInkConversation,
  seaOfInkTurn,
  SEA_OF_INK_RETURNS,
  SEA_OF_INK_READINGS,
  SEA_OF_INK_WORK_MODELS,
} from '../../data/oasis/seaOfInk.js';
import { SEA_OF_INK_LINES, seaOfInkOriginal } from '../../data/oasis/seaOfInkLines.js';
import { SEA_OF_INK_CAST, SEA_OF_INK_NOTICE } from '../../data/oasis/seaOfInkPlaces.js';
import {
  seaOfInkProfile,
  seaOfInkCanWrite,
  seaOfInkWordsTaught,
  seaOfInkNeededWord,
} from '../../data/oasis/seaOfInkLearning.js';
import {
  seaOfInkWorkStep,
  seaOfInkLedger,
  SEA_OF_INK_DRY_MS,
} from '../../data/oasis/seaOfInkWork.js';
import { SEA_OF_INK_WORK_TARGETS } from '../../data/oasis/seaOfInkPhysical.js';
import styles from './OpeningWorld.module.css';
const names = Object.fromEntries(SEA_OF_INK_CAST.map(([id, name]) => [id, name]));
export default function SeaOfInkMoment({
  moment,
  state = freshSeaOfInk(),
  opening = {},
  audio,
  command,
  onLearn,
  onClose,
  demo = false,
}) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [text, setText] = useState(''),
    [variant, setVariant] = useState('workshop-first'),
    alive = useRef(false),
    lock = useRef(false),
    epoch = useRef(0),
    current = useRef(null),
    context = [
      moment.id,
      moment.map,
      opening.profile,
      state.phase,
      state.turn,
      state.revision,
    ].join(':'),
    c = seaOfInkConversation(state),
    t = seaOfInkTurn(state),
    profile = seaOfInkProfile(opening),
    step = seaOfInkWorkStep(state.work),
    r = SEA_OF_INK_READINGS.find((r) => r.object === moment.id);
  current.current = context;
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      epoch.current++;
      audio?.stop?.();
    };
  }, [audio]);
  useEffect(() => {
    setText('');
  }, [state.phase, state.turn]);
  const stamp = { revision: state.revision },
    fire = (e) => {
      const accepted = command({ ...e, ...stamp });
      if (accepted === false) setError('Return to the current support and use the current model.');
      return accepted;
    };
  async function play(line, type, extra = {}) {
    if (lock.current || !audio?.play) return;
    lock.current = true;
    setBusy(true);
    setError('');
    const captured = context,
      token = epoch.current,
      event = { ...extra, type, line, ...stamp };
    try {
      await audio.play(line);
      if (
        alive.current &&
        token === epoch.current &&
        current.current === captured &&
        command(event) === false
      )
        setError('The support or work changed. Hear the current model again.');
    } catch (e) {
      if (alive.current && token === epoch.current && current.current === captured)
        setError(e.message || 'The voice could not play.');
    } finally {
      if (token === epoch.current) {
        lock.current = false;
        if (alive.current) setBusy(false);
      }
    }
  }
  const model = (id) => (
      <span lang="ar" dir="rtl" className={styles.arabic}>
        {SEA_OF_INK_LINES[id].ar}
      </span>
    ),
    choices = (ids, type, extra = {}, heard = []) =>
      ids.map((id, i) => (
        <div key={id}>
          <button disabled={busy || !audio?.play} onClick={() => play(id, type, extra)}>
            Hear model {i + 1}
          </button>
          {profile !== 'beginner' || opening.showSupport ? (
            <p>
              {model(id)}
              {SEA_OF_INK_LINES[id].en}
            </p>
          ) : null}
        </div>
      )),
    needed = seaOfInkNeededWord(opening),
    ready = seaOfInkWordsTaught(opening, undefined, demo);
  return (
    <>
      <h2>{names[moment.id] || 'Sea of Ink’s finite edition'}</h2>
      <p>{seaOfInkObjective(state)}</p>
      <details>
        <summary>About this fictional workshop</summary>
        <p>{SEA_OF_INK_NOTICE}</p>
      </details>
      <p>
        {profile === 'beginner'
          ? 'Hear the complete models first. Meaning support is always available.'
          : profile === 'letters'
            ? 'Hear the complete models, then follow joined words and restore meanings.'
            : 'Hear each model before choosing, with optional familiar writing.'}
      </p>
      {state.originalDraft && (
        <details open>
          <summary>The retained draft and separately witnessed proof</summary>
          <p>
            {model(state.originalDraft)}
            {SEA_OF_INK_LINES[state.originalDraft].en}
          </p>
          {state.witness && <p>Witnessed wording: {model(state.witness)}</p>}
          {state.proof && (
            <p>
              Correction: {model(state.proof)}
              {state.acknowledged
                ? ' Acknowledged by Nadia.'
                : ' Awaiting Nadia’s acknowledgement.'}
            </p>
          )}
          <p>
            Finished booklets: {state.work.edition.length} of 3. Draft, proof and edition stay
            distinct.
          </p>
        </details>
      )}
      {state.phase === 'idle' && moment.id === 'seaOfInkNadia' && (
        <>
          <label>
            Observed sign edition{' '}
            <select value={variant} onChange={(e) => setVariant(e.target.value)}>
              <option value="workshop-first">Workshop before reading islet</option>
              <option value="islet-first">Reading islet before workshop</option>
            </select>
          </label>
          <button onClick={() => fire({ type: 'start', variant })}>Ask about three booklets</button>
        </>
      )}
      {!ready && state.phase !== 'idle' ? (
        <>
          <p>Learn this contextual word in its current mode, then return.</p>
          <button disabled={!onLearn} onClick={() => onLearn?.(needed)}>
            Learn {needed}
          </button>
        </>
      ) : (
        <>
          {c?.person === moment.id && (
            <>
              <button disabled={busy || !audio?.play} onClick={() => play(t.prompt, 'hear')}>
                Hear {names[c.person]}
              </button>
              {state.heard && (
                <>
                  <p>{profile !== 'beginner' || state.supported ? model(t.prompt) : null}</p>
                  <button disabled={busy} onClick={() => fire({ type: 'help' })}>
                    Show meanings and models
                  </button>
                  {state.supported && <p>{SEA_OF_INK_LINES[t.prompt].en}</p>}
                  {choices(t.choices, 'model')}
                  {t.repeat && (
                    <button disabled={busy} onClick={() => play(t.repeat, 'replay')}>
                      Request and hear a repeat
                    </button>
                  )}
                  {state.models.length === 2 && (!t.repeat || state.replayed) && (
                    <>
                      {seaOfInkCanWrite(opening, state, demo) && (
                        <>
                          <label>
                            Write the familiar practised reply
                            <textarea
                              lang="ar"
                              dir="rtl"
                              maxLength={300}
                              value={text}
                              onChange={(e) => setText(e.target.value)}
                            />
                          </label>
                          <button
                            disabled={busy || !text.trim()}
                            onClick={() => {
                              if (fire({ type: 'answer', mode: 'written', text })) setText('');
                            }}
                          >
                            Use my written reply
                          </button>
                        </>
                      )}
                      {t.choices.map((id, i) => (
                        <button
                          key={id}
                          disabled={busy}
                          onClick={() => {
                            if (
                              fire({ type: 'answer', mode: 'selected', selected: id }) &&
                              id !== t.answer
                            )
                              setError('Compare both heard models and try again.');
                          }}
                        >
                          {profile === 'beginner' && !state.supported ? (
                            'Use heard reply ' + (i + 1)
                          ) : (
                            <>
                              {model(id)}
                              {state.supported && SEA_OF_INK_LINES[id].en}
                            </>
                          )}
                        </button>
                      ))}
                    </>
                  )}
                </>
              )}
            </>
          )}
          {state.phase === 'witness' && moment.id === 'seaOfInk-witness-sign' && (
            <>
              {choices(['siWorkshopFirst', 'siIsletFirst'], 'witness-model')}
              {state.witnessModels.length === 2 &&
                ['siWorkshopFirst', 'siIsletFirst'].map((id, i) => (
                  <button
                    key={id}
                    disabled={busy}
                    onClick={() => fire({ type: 'witness', selected: id })}
                  >
                    {profile === 'beginner' ? 'Use heard order ' + (i + 1) : model(id)}
                  </button>
                ))}
            </>
          )}
          {state.phase === 'proof' && moment.id === 'seaOfInk-proof-stand' && (
            <>
              {choices(['siWorkshopFirst', 'siIsletFirst'], 'proof-model')}
              {state.proofModels.length === 2 &&
                ['siWorkshopFirst', 'siIsletFirst'].map((id, i) => (
                  <button
                    key={id}
                    disabled={busy}
                    onClick={() => fire({ type: 'proof', selected: id, keepOriginal: true })}
                  >
                    {profile === 'beginner' ? 'Keep heard proof ' + (i + 1) : model(id)}
                  </button>
                ))}
            </>
          )}
          {state.phase === 'work' && moment.id === SEA_OF_INK_WORK_TARGETS[step]?.object && (
            <>
              <button
                disabled={busy || !audio?.play}
                onClick={() => play(SEA_OF_INK_WORK_MODELS[step], 'work-model')}
              >
                Hear this physical work instruction
              </button>
              {state.workModels.includes(
                state.work.actions.length + ':' + SEA_OF_INK_WORK_MODELS[step]
              ) && (
                <button disabled={busy} onClick={() => fire({ type: step })}>
                  {seaOfInkObjective(state)}
                </button>
              )}
              {step === 'dry' && (
                <p>
                  The pair stays on its support for at least {SEA_OF_INK_DRY_MS / 1000} seconds.
                  Continue when dry.
                </p>
              )}
            </>
          )}
          {state.phase === 'complete' && r && (
            <>
              {choices([r.line, 'siReadingWrong'], 'reading-model', { id: r.id })}
              {[r.line, 'siReadingWrong'].every((line) =>
                state.readingModels.includes(r.id + ':' + line)
              ) &&
                !state.readings.includes(r.id) &&
                [r.line, 'siReadingWrong'].map((line, i) => (
                  <button
                    key={line}
                    disabled={busy}
                    onClick={() => {
                      if (!fire({ type: 'reading', id: r.id, selected: line }))
                        setError('Compare the two heard accounts with this supported reading.');
                    }}
                  >
                    {profile === 'beginner' ? 'Keep heard account ' + (i + 1) : model(line)}
                  </button>
                ))}
            </>
          )}
          {state.phase === 'complete' && SEA_OF_INK_RETURNS[moment.id] && (
            <>
              <button
                disabled={busy || !audio?.play}
                onClick={() =>
                  play(SEA_OF_INK_RETURNS[moment.id], 'return-model', { person: moment.id })
                }
              >
                Hear {names[moment.id]} remember this work
              </button>
              {state.returnModels.includes(moment.id) && !state.returns.includes(moment.id) && (
                <button disabled={busy} onClick={() => fire({ type: 'return', person: moment.id })}>
                  Remember this individual return
                </button>
              )}
            </>
          )}
          {state.phase === 'complete' && moment.id === 'seaOfInk-rest-target' && (
            <>
              <button disabled={busy || !audio?.play} onClick={() => play('siRest', 'rest-model')}>
                Hear the rest suggestion
              </button>
              {state.restModels.length > 0 && !state.rested && (
                <button disabled={busy} onClick={() => fire({ type: 'rest' })}>
                  Rest beside the finished work
                </button>
              )}
            </>
          )}
          {moment.id === 'seaOfInk-version-mark' &&
            state.readings.length === 4 &&
            state.returns.length === 6 && (
              <>
                {choices(['siDiscovery', 'siDiscoveryWrong'], 'discovery-model')}
                {state.discoveryModels.length === 2 &&
                  !state.discovered &&
                  ['siDiscovery', 'siDiscoveryWrong'].map((line, i) => (
                    <button
                      key={line}
                      disabled={busy}
                      onClick={() => {
                        if (!fire({ type: 'discover', selected: line }))
                          setError(
                            'Compare the heard explanations with the separate draft and edition.'
                          );
                      }}
                    >
                      {profile === 'beginner' ? 'Use heard explanation ' + (i + 1) : model(line)}
                    </button>
                  ))}
                {state.discovered && (
                  <>
                    {choices(['siPartner', 'siCompare'], 'thread-model')}
                    {state.threadModels.length === 2 &&
                      state.thread === null &&
                      ['partner', 'compare'].map((choice) => (
                        <button
                          disabled={busy}
                          key={choice}
                          onClick={() => fire({ type: 'thread', choice })}
                        >
                          {choice === 'partner'
                            ? 'Read with a partner'
                            : 'Compare the instructions again'}
                        </button>
                      ))}
                  </>
                )}
              </>
            )}
        </>
      )}
      {demo && state.phase !== 'idle' && state.phase !== 'complete' && (
        <button disabled={busy} onClick={() => fire({ type: 'skip', phase: state.phase })}>
          Continue this physical story step for the demo
        </button>
      )}
      <p>
        Conserved: {seaOfInkLedger(state.work).paper} sheets, {seaOfInkLedger(state.work).ink} ink
        portions, {seaOfInkLedger(state.work).cord} cords.
      </p>
      <p role="status">{error}</p>
      <button onClick={onClose}>Back to the workshop</button>
    </>
  );
}
