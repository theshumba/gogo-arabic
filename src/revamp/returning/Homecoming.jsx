import { useEffect, useMemo, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { useNavKeys } from '../shell/keys.js';
import { quiet, voiceFor, playWord, stopWord } from '../shell/sound.js';
import { nextMorning } from '../story/morning.js';
import { makeTray, roadNotes, adilsSlip } from './road.js';
import './homecoming.css';

const items = import.meta.env.BASE_URL + 'assets/revamp/ui/items/';
function Leaf({ children, back }) {
  const ref = useRef(null);
  useNavKeys(ref, { onBack: back });
  useEffect(() => () => stopWord(), []);
  return (
    <div className="ppanel door-leaf" ref={ref}>
      {children}
    </div>
  );
}
function Reading({ id, ar, speaker }) {
  const [missed, fail] = useState(false);
  return (
    <span className="door-reading">
      <bdi className="door-ar" dir="rtl" lang="ar">
        {ar.split(' ').map((word, i) => (
          <span className="reply-word" key={i} style={{ animationDelay: 140 * i + 'ms' }}>
            {i ? ' ' : ''}
            {word}
          </span>
        ))}
      </bdi>
      {!quiet() && voiceFor(id, ar, speaker) && (
        <button
          type="button"
          data-nav
          className="door-hear"
          onClick={async () => fail(!(await playWord(id, ar, speaker)))}
        >
          Hear {speaker || 'it'}
        </button>
      )}
      {missed && <small role="status">Recording unavailable. Follow the words on the page.</small>}
    </span>
  );
}
const Button = ({ children, main, onClick, ...rest }) => (
  <button
    type="button"
    className={'pbtn' + (main ? ' primary' : '')}
    onClick={onClick}
    data-nav
    {...rest}
  >
    {children}
  </button>
);
function Match({ card, onNext, onExit, slip }) {
  const [answer, choose] = useState(null);
  const word = WORDS[card.id],
    picked = answer && WORDS[answer];
  return (
    <>
      <div className="door-heading">
        <img alt="" src={items + (slip ? 'message' : 'tray') + '.png'} />
        <h2>{slip ? 'Adil’s account' : 'Fatima’s tray'}</h2>
      </div>
      {slip ? <p>“{slip.mistake}”</p> : <p>{card.which}. “I’ve kept your place.”</p>}
      <p>
        {slip ? (
          slip.question
        ) : (
          <>
            Choose the label for <strong>{word.en}</strong>.
          </>
        )}
      </p>
      {!answer ? (
        <div className="door-answers">
          {card.choices.map((id) => (
            <Button key={id} onClick={() => choose(id)}>
              <bdi className="door-ar" lang="ar" dir="rtl">
                {WORDS[id].ar}
              </bdi>
            </Button>
          ))}
          <Button onClick={() => choose('show')}>
            {slip ? 'Let Adil remember' : 'Ask Fatima'}
          </Button>
        </div>
      ) : (
        <>
          <div className="door-prompt" role="status">
            {picked && answer !== card.id && <p>That was {picked.en}.</p>}
            <Reading id={card.id} ar={word.ar} />
            <p>{slip ? slip.truth : word.tr + ' · ' + word.en}</p>
          </div>
          <Button main data-nav-first onClick={onNext}>
            {slip ? 'Back to the basket' : 'Next'}
          </Button>
        </>
      )}
      <button type="button" data-nav className="door-hear" onClick={onExit}>
        Put this away
      </button>
    </>
  );
}

export function Homecoming({ opening, placeId, onClose, onActivity }) {
  const [leaf, turn] = useState('basket');
  const [index, at] = useState(0);
  const [seed] = useState(() => Math.floor(Date.now() / 86400000));
  const tray = useMemo(() => makeTray(opening, seed), [opening, seed]);
  const notes = useMemo(() => roadNotes(opening), [opening]);
  const slip = adilsSlip(opening);
  const home = () => {
    turn('basket');
    at(0);
  };
  const back = leaf === 'basket' ? onClose : home;
  const next = nextMorning(opening, placeId);
  const where = notes.at(-1);
  return (
    <div className="door-veil" role="dialog" aria-modal="true" aria-label="The way home">
      <Leaf key={leaf + index} back={back}>
        {leaf === 'basket' && (
          <>
            <div className="door-heading">
              <img alt="" src={items + 'bread.png'} />
              <div>
                <h2>The way home</h2>
                <small>Mum has kept your place.</small>
              </div>
            </div>
            <div className="door-prompt">
              <Reading ar={PHRASES.sabah.ar} id="sabah" speaker="Mum" />
              <p>“Good morning. Come and sit a minute.”</p>
            </div>
            {where && <p>{where.message}</p>}
            <div className="door-choice">
              <Button data-nav-first main onClick={onClose}>
                Carry on<small>{next}</small>
              </Button>
              {tray.length > 0 && <Button onClick={() => turn('tray')}>Sit with Fatima</Button>}
              {slip && <Button onClick={() => turn('slip')}>Let Adil tell it</Button>}
              {notes.length > 0 && (
                <Button onClick={() => turn('thread')}>Follow the thread</Button>
              )}
              <Button onClick={() => onActivity('study')}>Find my Arabic</Button>
            </div>
            <small>You keep your place on the road. These memories leave your reviews alone.</small>
          </>
        )}
        {leaf === 'thread' && (
          <>
            <div className="door-heading">
              <img alt="" src={items + 'pages.png'} />
              <h2>Every knot</h2>
            </div>
            <ol className="door-knots">
              {notes.map((n, i) => (
                <li key={i}>
                  <img src={items + n.icon + '.png'} alt="" />
                  <div>
                    <strong>{n.title}</strong>
                    <p>{n.message}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p>{next}</p>
            <Button onClick={()=>onActivity('thread')}>Open promises</Button>
            <Button onClick={home}>Back to the basket</Button>
          </>
        )}
        {leaf === 'tray' && (
          <Match
            card={tray[index]}
            onExit={home}
            onNext={() => (index + 1 < tray.length ? at(index + 1) : turn('enough'))}
          />
        )}
        {leaf === 'slip' && (
          <Match
            card={{ id: slip.key, choices: slip.ids }}
            slip={slip}
            onExit={home}
            onNext={home}
          />
        )}
        {leaf === 'enough' && (
          <>
            <div className="door-heading">
              <img src={items + 'portion.png'} alt="" />
              <h2>Outside the bakery</h2>
            </div>
            <p>Hassan looks up. “What have you got there?”</p>
            <p>
              {opening.facts.loafShared
                ? 'He breaks the bread in half. This time he keeps the bigger piece.'
                : opening.facts.loafLayla
                  ? '“Give Layla my share. She still owes me the end of that story.”'
                  : 'He takes the basket by the other handle. You walk together.'}
            </p>
            <div className="door-choice">
              <Button main onClick={home}>
                Back to the basket
              </Button>
              <Button onClick={onClose}>Carry on</Button>
            </div>
          </>
        )}
      </Leaf>
    </div>
  );
}
