import { useRef, useEffect, useState } from 'react';
import { playWord, voiceFor, quiet, stopWord } from '../shell/sound.js';
import { Question } from './Question.jsx';
import { Ar, Btn, Card, Write } from './Pieces.jsx';
import { units, forms, spots, solutions } from './writing.js';

const rows = ['First six', 'Last six'];
export function Sort({ l, index, finish, help }) {
  const rack = l.racks[index],
    answers = solutions(l, index);
  const [marked, select] = useState([]),
    [tip, tell] = useState('');
  const labels = forms(l);
  function check() {
    const extra = marked.find((k) => !answers.includes(k));
    if (extra != null) {
      tell('Look again at “' + rack[extra].en + '”. Leave it on the shelf.');
      return;
    }
    if (answers.some((k) => !marked.includes(k))) {
      const n = answers.length - marked.length;
      tell('Still ' + n + ' more ' + (n === 1 ? 'word' : 'words') + ' to find.');
      return;
    }
    finish();
  }
  return (
    <>
      <p>{l.clue}</p>
      {labels.length > 0 && (
        <div className="hb-forms">
          {labels.map(([g, name]) => (
            <span key={name}>
              <Ar>{g}</Ar>
              <small>{name}</small>
            </span>
          ))}
        </div>
      )}
      <p>
        <b>{rows[index]}</b> · Pick every match, then check.
      </p>
      <div className="hb-rack">
        {rack.map((w, i) => (
          <Btn
            key={w.id}
            first={i === 0}
            data-card={i}
            aria-pressed={marked.includes(i)}
            onClick={() => {
              tell('');
              select(marked.includes(i) ? marked.filter((j) => i !== j) : [...marked, i]);
            }}
          >
            <Card w={w} meaning={help} />
          </Btn>
        ))}
      </div>
      <div role="status">{tip}</div>
      <Btn main data-sort onClick={check}>
        Check {marked.length} picked
      </Btn>
    </>
  );
}
export function Sorted({ l, index }) {
  const rack = l.racks[index],
    answers = solutions(l, index);
  return (
    <>
      <p>
        {rows[index]} · You found {answers.length}. The line under each one shows where to look.
      </p>
      <div className="hb-rack">
        {answers.map((k) => (
          <div key={k}>
            <Card w={rack[k]} lesson={l} />
          </div>
        ))}
      </div>
    </>
  );
}
export function Listening({ l, finish }) {
  const w = l.listen;
  const { id, line, speaker } = w;
  const clip = voiceFor(id, line, speaker);
  const audio =
    clip?.modelId === 'eleven_v4' && clip?.text === line && clip?.language === 'ar' && !quiet();
  const alive = useRef(true),
    [heard, set] = useState(false),
    [playing, play] = useState(false);
  const [caption, show] = useState(!audio),
    [read, seen] = useState(!audio),
    [error, fail] = useState(false);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      stopWord();
    };
  }, []);
  function fallback() {
    if (!alive.current) return;
    fail(true);
    play(false);
    show(true);
    seen(true);
  }
  async function hear() {
    if (playing) {
      stopWord();
      play(false);
      return;
    }
    play(true);
    const started = await playWord(id, line, speaker, (on, reason) => {
      if (!alive.current) return;
      if (reason !== 'waiting') play(on);
      if (reason === 'ended') set(true);
      else if (reason === 'error') fallback();
    });
    if (!started) fallback();
  }
  const sentence = line !== w.ar;
  return (
    <>
      <p>
        {sentence
          ? 'Write the ' + ['first', 'second', 'third'][w.at] + ' word of Wafa’s line.'
          : 'Write the word Wafa chose.'}{' '}
        {audio && !error
          ? 'Replay as often as you like.'
          : 'For quiet practice, read the word and cover it to write from memory.'}
      </p>
      <div className="hb-bar">
        {audio && !error && (
          <Btn first main data-hear onClick={hear}>
            {playing ? 'Stop' : heard ? 'Hear again' : 'Hear the recording'}
          </Btn>
        )}
        <Btn
          first={!audio || error}
          data-caption
          aria-expanded={caption}
          onClick={() => {
            show(!caption);
            seen(true);
          }}
        >
          {caption ? 'Cover the line' : 'Read the line'}
        </Btn>
      </div>
      <div role="status">
        {error
          ? 'The clip did not play. You can carry on in writing.'
          : playing
            ? 'Playing…'
            : heard
              ? 'Heard the line.'
              : ''}
      </div>
      {caption && (
        <div className="hb-quote">
          <Ar>{line}</Ar>
          <small>{w.gloss}</small>
          {sentence && (
            <div className="hb-model">
              <Card w={w} />
            </div>
          )}
        </div>
      )}
      {(heard || read) && (
        <Write {...{ l, w }} mode="Listen" finish={(helped) => finish(heard && !helped && !read)} />
      )}
    </>
  );
}
export function Delivery({ l, finish, help }) {
  const [wrong, suggest] = useState(''),
    [open, start] = useState(false);
  const [counted, choose] = useState([]),
    [advice, advise] = useState('');
  // Rafiq asks for both knots, the cartographer for both gaps.
  const special = l.number === 24 || l.number === 36;
  const extra = l.number === 24 ? l.racks.flat().find((w) => spots(l, w.ar).length === 2) : l.send;
  const picks = special ? spots(l, extra.ar) : [];
  const [solved, confirm] = useState(false);
  function check() {
    if (picks.length === counted.length && picks.every((i) => counted.includes(i))) {
      confirm(true);
      advise('');
    } else
      advise(
        l.number === 24
          ? 'Two mīms. A little knot at the start, another at the end.'
          : 'Each break comes after a letter that lets go. The last letter has nobody left.'
      );
  }
  if (open)
    return (
      <Write l={l} w={l.send} mode="Deliver" finish={() => finish()} first>
        <p>{l.request}</p>
        <p>
          <strong>{l.send.en}</strong> · Write your choice on the slip.
        </p>
      </Write>
    );
  if (special && !solved)
    return (
      <>
        <p>
          {l.number === 24
            ? 'One slip has two mīms. Find them both for Rafiq.'
            : 'Before we label the map, pick each letter that leaves a gap before the next one.'}
        </p>
        <div className="hb-model">
          <Card w={extra} />
        </div>
        <div className="hb-bank" dir="rtl">
          {units(extra.ar).map((c, k) => (
            <Btn
              key={k}
              first={!k}
              data-account={k}
              aria-pressed={counted.includes(k)}
              onClick={() => {
                advise('');
                choose(counted.includes(k) ? counted.filter((n) => k !== n) : [...counted, k]);
              }}
            >
              <Ar>{c}</Ar>
            </Btn>
          ))}
        </div>
        <div role="status">{advice}</div>
        <Btn main data-count onClick={check}>
          Check the line
        </Btn>
      </>
    );
  return (
    <>
      <Question l={l} help={help} />
      <p>{l.request}</p>
      <p>Choose the word to put on the slip.</p>
      <div className="hb-rack">
        {l.mail.map((w, k) => (
          <Btn
            key={w.id}
            first={!k}
            data-letter={w.id}
            onClick={() => {
              if (w.id === l.send.id) start(true);
              else suggest(l.feedback[w.id]);
            }}
          >
            <Card w={w} meaning={help} />
          </Btn>
        ))}
      </div>
      <div role="status">{wrong}</div>
    </>
  );
}
export function Delivered({ l }) {
  return (
    <>
      <div className="hb-quote">
        <Ar>{l.answer}</Ar>
        <p>{l.meaning}</p>
      </div>
      <details>
        <summary>What if I had sent something else?</summary>
        {l.mail
          .filter((w) => w !== l.send)
          .map((w) => (
            <div key={w.id} className="hb-row">
              <Card w={w} />
              <p>{l.feedback[w.id]}</p>
            </div>
          ))}
      </details>
    </>
  );
}
