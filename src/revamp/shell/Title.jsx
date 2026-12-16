import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { BUILT_PLACES, FIRST_PLACE } from '../places.js';
import { hasSave, heardWords, wordOfTheDay, readPlace, placeLabel } from './save.js';
import { voiceFor, quiet, playWord, stopWord } from './sound.js';
import { lastTrip } from '../story/activities.js';
import { panelFor } from './panels/index.js';
import { nextMorning } from '../story/morning.js';
import { useNavKeys } from './keys.js';

const ICONS = `${import.meta.env.BASE_URL}assets/opening/`;
const wordsText = (n) => `${n} ${n === 1 ? 'word' : 'words'}`;

function WordOfTheDay({ opening }) {
  const { id, met } = wordOfTheDay(opening);
  const word = WORDS[id];
  const [icon, setIcon] = useState(true);
  useEffect(() => () => stopWord(), []);
  if (!word) return null;
  return (
    <section className="wod" aria-label="Word of the day">
      <div className="wod-label">Word of the day <span lang="ar">كَلِمَةُ الْيَوْمِ</span></div>
      <div className="wod-word">
        {icon && <img className="wod-icon" src={`${ICONS}word-${id}.png`} alt="" onError={() => setIcon(false)} />}
        <span className="wod-ar" lang="ar" dir="rtl">{word.ar}</span>
      </div>
      <div className="wod-en">{word.en} · <span className="wod-tr">{`"${word.tr}"`}</span></div>
      <div className="wod-note">{met ? 'A word you have met. It changes every day.' : 'Your first word.'}</div>
      <button hidden={quiet() || !voiceFor(id,word.ar)} type="button" className="wod-play" data-nav onClick={() => playWord(id, word.ar)}><i className="tri tri-r" /> Hear it</button>
    </section>
  );
}

function ConfirmNewGame({ words, where, onKeep, onWipe }) {
  const ref = useRef(null);
  useNavKeys(ref, { onBack: onKeep });
  return (
    <div className="screen-dim" role="dialog" aria-modal="true" aria-label="Start a new game?">
      <div className="ppanel confirm" ref={ref}>
        <h2 className="ptitle">Start a new game?</h2>
        <p className="confirm-text">
          This clears your journey on this device: {where ? <>where you are ({where.label}) and </> : 'where you are and '}
          the {wordsText(words)} you have met. Your settings stay as they are.
        </p>
        <div className="confirm-actions">
          <button type="button" className="pbtn" data-nav data-nav-first onClick={onKeep}>Keep my journey</button>
          <button type="button" className="pbtn danger" data-nav onClick={onWipe}>Start again</button>
        </div>
      </div>
    </div>
  );
}

/** The title screen (approved mockup "Koi menu with word of the day"). */
export function Title({ opening, still, onContinue, onNewGame, onSettings }) {
  const ref = useRef(null);
  const saved = hasSave(opening);
  const words = heardWords(opening).length;
  const away = lastTrip(opening, panelFor);
  const [where, setWhere] = useState(null);
  const [confirm, setConfirm] = useState(false);
  useNavKeys(ref, { active: !confirm });

  useEffect(() => {
    if (!saved) { setWhere(null); return undefined; }
    let live = true;
    placeLabel(readPlace(BUILT_PLACES, FIRST_PLACE).id).then((p) => { if (live) setWhere(p); });
    return () => { live = false; };
  }, [saved]);

  return (
    <div className={`title-screen${still ? ' is-still' : ''}`}>
      <div className="title-shade" />
      <div className="title-col" ref={ref} aria-hidden={confirm || undefined}>
        <h1 className="title-name">Gogo Arabic</h1>
        <div className="title-ar" lang="ar" dir="rtl">يَلَّا عَرَبِي</div>
        <WordOfTheDay opening={opening} />
        <div className="title-buttons">
          {saved && (
            <button type="button" className="pbtn title-btn" data-nav data-nav-first onClick={onContinue}>
              <span>Continue</span>
              <small>{away ? 'Return to ' + away.label : nextMorning(opening, readPlace(BUILT_PLACES, FIRST_PLACE).id)}</small>
              <small>{where ? <>{where.label}{where.labelAr && <> <bdi lang="ar">{where.labelAr}</bdi></>} · </> : null}{wordsText(words)}</small>
            </button>
          )}
          <button type="button" className="pbtn title-btn" data-nav data-nav-first={saved ? undefined : ''}
            onClick={() => (saved ? setConfirm(true) : onNewGame())}>New game</button>
          <button type="button" className="pbtn title-btn" data-nav onClick={onSettings}>Settings</button>
        </div>
      </div>
      {confirm && <ConfirmNewGame words={words} where={where} onKeep={() => setConfirm(false)} onWipe={() => { setConfirm(false); onNewGame(); }} />}
    </div>
  );
}
