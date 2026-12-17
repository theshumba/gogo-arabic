import { useLayoutEffect, useRef, useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { Arabic, OwnVoice } from '../Practice.jsx';
import { quiet, stopWord } from '../../shell/sound.js';
import { Script, Accounts, Companion, Btn } from './Cards.jsx';
import { Pictures, BalconyView } from './View.jsx';
import {
  addressOrder,
  checkLine,
  compose,
  pictureOrder,
  places,
  sourceOrder,
  testimonyOrder,
} from './roads.js';
import { row, finished } from './archive.js';

function Parcels({ v, stage, act, round }) {
  // Start at the left edge. Choosing the correct parcel here would give
  // away each new order, even after the counter gets shuffled.
  const [selected, study] = useState(() => pictureOrder(v, 0, round)[0]);
  const [picked, choose] = useState(null);
  const [show, reveal] = useState(false);
  const delivery = stage === 2,
    learning = stage === 0;
  const target = delivery ? v.destination : v.word;
  const items = delivery ? addressOrder(v, round) : pictureOrder(v, stage, round);
  const pair = delivery ? places[target] : v.order;
  function pick(k) {
    if (learning) {
      study(k);
      return;
    }
    if (k === target) {
      act('next');
      return;
    }
    choose(k);
    act('miss');
  }
  const help = () => act('help');
  const description = delivery
    ? 'Where does it go?'
    : learning
      ? 'Meet the three parcels'
      : 'Which one did they ask for?';
  return (
    <div className="bp-scene">
      <div className="bp-top">
        <Pictures
          v={v}
          items={items}
          addresses={delivery}
          select={pick}
          study={learning}
          chosen={selected}
        />
        {learning && (
          <div className="bp-index">
            {items.map((k) => (
              <Btn key={k} light aria-pressed={selected === k} onClick={() => pick(k)}>
                {WORDS[k].en}
              </Btn>
            ))}
          </div>
        )}
        {!learning && (
          <div className="bp-index">
            {items.map((k, i) => (
              <Btn key={k} light aria-label={'Choose picture ' + (i + 1)} onClick={() => pick(k)}>
                {show ? (delivery ? places[k][1] : WORDS[k].en) : ['Left', 'Middle', 'Right'][i]}
              </Btn>
            ))}
          </div>
        )}
      </div>
      <div className="bp-bottom">
        <h3>{description}</h3>
        {learning ? (
          <>
            <Companion key={selected} id={selected} />
            <p className="bp-hint">
              Touch a picture to meet its word. Then close the labels. The seller will move things
              around.
            </p>
            <Script pair={pair} expanded />
            <Btn opening onClick={() => act('next')}>
              Close the labels
            </Btn>
          </>
        ) : (
          <>
            <Script pair={pair} large help={help} />
            {picked && (
              <div role="status" className="bp-feedback">
                <small>
                  {delivery
                    ? 'You chose a different place. Look again.'
                    : 'That belongs to another order. Try again.'}
                </small>
                <Companion key={picked} id={delivery ? places[picked][2] : picked} />
              </div>
            )}
            <div className="bp-links">
              <Btn
                light
                aria-expanded={show}
                onClick={() => {
                  if (!show) help();
                  reveal(!show);
                }}
              >
                {show ? 'Hide the labels' : 'Show the labels'}
              </Btn>
              {!delivery && (
                <Btn
                  light
                  onClick={() => {
                    help();
                    reveal(true);
                  }}
                >
                  Word to look for
                </Btn>
              )}
            </div>
            {show && <Companion id={delivery ? places[target][2] : target} help={help} />}
          </>
        )}
      </div>
    </div>
  );
}
function WriteBack({ v, lane, round, act }) {
  const [picked, pick] = useState([]);
  const [keyboard, input] = useState(false);
  const [text, set] = useState('');
  const [result, compare] = useState('');
  const [open, show] = useState(false);
  const { model, parts, tray, join } = compose(v, lane, round),
    answer = keyboard ? text : picked.map((i) => tray[i]).join(join);
  const gloss = lane ? v.report[1] : v.tag.en;
  function help() {
    act('help');
  }
  function check() {
    const what = checkLine(answer, model);
    if (what === 'exact' || what === 'letters') {
      act('next');
      return;
    }
    if (what !== 'empty') act('miss');
    compare(what);
  }
  function type() {
    input(!keyboard);
    compare('');
  }
  const keyboardTray = useRef(null);
  function add(i, e) {
    keyboardTray.current = e.detail === 0 ? e.currentTarget.parentElement : null;
    if (!picked.includes(i)) pick([...picked, i]);
    compare('');
  }
  useLayoutEffect(() => {
    const trayElement = keyboardTray.current;
    keyboardTray.current = null;
    // A chosen piece disables itself. Keep the cursor in the tray, then
    // offer the completed line to the clerk without submitting it.
    if (!trayElement?.isConnected) return;
    const first = trayElement.querySelector('button:enabled');
    (first || trayElement.parentElement.querySelector('.bp-links > button:enabled'))?.focus();
  }, [picked]);
  function undo() {
    if (keyboard) set('');
    else pick(picked.slice(0, -1));
    compare('');
  }
  return (
    <div className="bp-writing">
      <h3>{lane ? 'Set the report in order' : 'Write the parcel label'}</h3>
      <p>{lane ? gloss : 'Put together the word for ' + gloss + '. Start on the right.'}</p>
      {keyboard ? (
        <textarea
          dir="rtl"
          lang="ar"
          aria-label={lane ? 'Copy the report' : 'Write a label'}
          rows={lane ? 3 : 1}
          value={text}
          maxLength={320}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => {
            set(e.target.value);
            compare('');
          }}
        />
      ) : (
        <div aria-label="Your line" className="bp-line" aria-live="polite" dir="rtl">
          {answer ? (
            <Arabic ar={answer} large={lane === 0} />
          ) : (
            <span lang="en" dir="ltr">
              {lane ? 'Choose the first group' : 'Choose the first letter'}
            </span>
          )}
        </div>
      )}
      {!keyboard && (
        <div dir="rtl" className="bp-pieces">
          {tray.map((part, i) => (
            <Btn
              key={i}
              opening={i === 0}
              disabled={picked.includes(i)}
              onClick={(e) => add(i, e)}
              aria-label={'Piece ' + (i + 1) + ' ' + part}
            >
              <Arabic ar={part} large={!lane} />
            </Btn>
          ))}
        </div>
      )}
      {keyboard ? (
        <p className="bp-hint">
          You can leave off all the vowel marks. A line with marks is compared to this edition.
        </p>
      ) : (
        <p className="bp-hint">
          {picked.length} / {parts.length} {lane ? 'groups' : 'letters'} in place
        </p>
      )}
      {result && (
        <p className="bp-feedback" role="status">
          {result === 'empty'
            ? 'Give the clerk a line to read.'
            : result === 'marks'
              ? 'All the letters match. Look closely at the marks or try it without any.'
              : 'The line differs from the one on file. Compare the order or open the model.'}
        </p>
      )}
      <div className="bp-links">
        <Btn onClick={check} disabled={!answer.trim()}>
          {lane ? 'File the report' : 'Tie the label'}
        </Btn>
        <Btn light onClick={undo} disabled={!answer}>
          {keyboard ? 'Clear' : 'Undo'}
        </Btn>
        <Btn light onClick={type}>
          {keyboard ? 'Use the pieces' : 'Use my keyboard'}
        </Btn>
        <Btn
          light
          aria-expanded={open}
          onClick={() => {
            if (!open) help();
            show(!open);
          }}
        >
          {open ? 'Cover the model' : 'Show the model'}
        </Btn>
      </div>
      {open && <Script large pair={[model, gloss]} expanded help={help} />}
      {open && !keyboard && (
        <Btn
          light
          onClick={() => {
            const next = parts.findIndex((word, i) => word !== tray[picked[i]]);
            if (next === -1) return;
            const kept = picked.slice(0, next);
            const add = tray.findIndex((word, i) => word === parts[next] && !kept.includes(i));
            pick([...kept, add]);
            compare('');
          }}
        >
          Help me place the next piece
        </Btn>
      )}
    </div>
  );
}

function Reason({ v, stage, act, round }) {
  const [expanded, open] = useState(false);
  const [tried, answer] = useState(false);
  const [translated, show] = useState(false);
  const help = () => act('help');
  const proof = stage === 3;
  const choices = proof ? sourceOrder(v, round) : testimonyOrder(v, round);
  const correct = proof ? v.proof : 0;
  function respond(i) {
    if (i === correct) act('next');
    else {
      act('miss');
      answer(true);
    }
  }
  return (
    <>
      <h3>{proof ? 'Who can establish this?' : 'Which report can you stand behind?'}</h3>
      {proof && <Script pair={v.question} help={help} />}
      <div className="bp-links">
        <Btn light onClick={() => open(!expanded)} aria-expanded={expanded}>
          {expanded ? 'Fold the accounts' : 'Read both accounts again'}
        </Btn>
        {!proof && (
          <Btn
            light
            onClick={() => {
              if (!translated) help();
              show(!translated);
            }}
            aria-expanded={translated}
          >
            {translated ? 'Hide translations' : 'Translate the reports'}
          </Btn>
        )}
      </div>
      {expanded &&
        [v.first, v.second].map((pair, i) => (
          <article key={i} className="bp-statement">
            <Script pair={pair} help={help}>
              <strong>{v.voices[i]}</strong>
            </Script>
          </article>
        ))}
      {tried && (
        <p role="status" className="bp-feedback">
          {proof ? v.why : v.lesson} Try once more.
        </p>
      )}
      <div className={proof ? 'bp-sources' : 'bp-reports'}>
        {choices.map((n, index) => (
          <Btn key={n} data-choice={index} onClick={() => respond(n)}>
            {proof ? (
              v.say[n]
            ) : (
              <>
                <Arabic ar={v.versions[n][0]} large={false} />
                {translated && <span>{v.versions[n][1]}</span>}
              </>
            )}
          </Btn>
        ))}
      </div>
    </>
  );
}

function Receipt({ v, s, practice, onAgain, done }) {
  const [, support, wrong] = row(s),
    [speak, request] = useState(false);
  return (
    <>
      <h3>
        {practice
          ? 'Practice finished'
          : s.lane
            ? 'The clerk files your report'
            : 'The parcel arrived'}
      </h3>
      <Script pair={s.lane ? v.report : [v.tag.ar, v.tag.en]} expanded large={!s.lane} />
      {!s.lane ? (
        <Script pair={v.returnLine} expanded />
      ) : (
        <>
          <p>{v.lesson}</p>
          <p className="bp-feedback">
            <strong>{v.say[v.proof]}</strong> · {v.why}
          </p>
        </>
      )}
      <p className="bp-hint">
        {practice
          ? 'Your first visit is still on file.'
          : support || wrong
            ? 'Kept with ' +
              [support ? 'help' : '', wrong ? 'a second try' : ''].filter(Boolean).join(' and ') +
              '.'
            : 'Three first choices matched without opening help.'}{' '}
        This is practice. Your district trial stays separate.
      </p>
      <div className="bp-links">
        <Btn opening onClick={done}>
          Back to the balcony
        </Btn>
        <Btn light onClick={onAgain}>
          Practise again
        </Btn>
        {!quiet() && (
          <Btn light onClick={() => request(!speak)}>
            {speak ? 'Finish speaking' : 'Say it myself'}
          </Btn>
        )}
      </div>
      {speak && <OwnVoice stopModel={stopWord} />}
    </>
  );
}
export function Visit({ v, s, act, round, done, available, onAgain }) {
  const [stage] = row(s);
  const practice = round !== 0,
    lane = s.lane;
  const rack = !lane && stage < 3;
  const attempt =
    stage === 4 ? (
      <Receipt {...{ v, s, practice, onAgain, done }} />
    ) : (!lane && stage === 3) || (lane && stage === 2) ? (
      <WriteBack {...{ v, lane, round, act }} />
    ) : rack ? (
      <Parcels {...{ v, stage, round, act }} />
    ) : stage === 0 ? (
      <Accounts
        v={v}
        practice={practice}
        help={(op) => {
          if (op === 'next') act('next');
        }}
      />
    ) : (
      <Reason {...{ v, stage, act, round }} />
    );
  if (rack) return attempt;
  return (
    <div className="bp-scene">
      <div className="bp-top">
        <BalconyView v={v} lane={lane} done={finished(s, lane, v.w)} available={available} />
        <p className="bp-hint">
          {!lane
            ? 'The clerk needs a label so the parcel reaches the right person.'
            : stage === 0
              ? 'Read what each person says. Then choose a report, put it back together and check one last claim.'
              : stage === 3
                ? 'Use only what was said. A guess can sound convincing.'
                : 'Keep the evidence distinct from a guess.'}
        </p>
      </div>
      <div className="bp-bottom">{attempt}</div>
    </div>
  );
}
