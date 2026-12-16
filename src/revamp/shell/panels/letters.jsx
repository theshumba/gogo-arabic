import { useRef, useState, useEffect } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { useNavKeys } from '../keys.js';
import { playWord, stopWord, quiet } from '../sound.js';
import { delivered, letters, memory, readPost, savePost } from '../../letters/post.js';
import '../../letters/post.css';
import { LongLetters, Correspondence } from '../../letters/Correspondence.jsx';

function Letter({ letter, echo, choice, send, next, finished }) {
  const [stamp, setStamp] = useState(choice !== undefined ? letter.target : null);
  const [hints, setHints] = useState(false);
  const [missing, setMissing] = useState(null);
  const [practice, setPractice] = useState(false);
  const solved = stamp === letter.target;
  const previous = letter.options[choice];
  const word = WORDS[letter.target];
  const page = useRef(null);
  useEffect(() => () => stopWord(), []);
  useEffect(() => {
    const first =
      page.current?.querySelector('[data-nav-first], .post-options button, .post-strong') ||
      page.current?.querySelector('[data-nav]');
    first?.focus({ preventScroll: true });
  }, [solved, choice]);
  async function hear(id) {
    if (!(await playWord(id, WORDS[id].ar))) setMissing(id);
  }
  return (
    <article className="post-letter" ref={page}>
      <header>
        <div>
          <small>
            {letter.world} · Letter {(letter.index % 6) + 1} of 6
          </small>
          <h3>{letter.title}</h3>
        </div>
        <span className="post-seal" aria-hidden="true">
          {String(letter.index + 1).padStart(2, '0')}
        </span>
      </header>
      {echo && <p className="post-echo">{echo}</p>}
      <p className="post-text">{letter.prompt}</p>
      {!solved ? (
        <section>
          <div className="post-row">
            <strong>Find the stamp for “{word.en}”</strong>
            <button data-nav onClick={() => setHints(!hints)}>
              {hints ? 'Hide hints' : 'Show hints'}
            </button>
          </div>
          <div className="post-words">
            {letter.picks.map((id) => {
              const w = WORDS[id];
              return (
                <div key={id}>
                  <button
                    data-nav
                    data-nav-first={id === letter.picks[0] ? true : undefined}
                    onClick={() => setStamp(id)}
                  >
                    <b lang="ar" dir="rtl">
                      {w.ar}
                    </b>
                    {hints && (
                      <small>
                        {w.tr} · {w.en}
                      </small>
                    )}
                  </button>
                  {!quiet() && (
                    <button data-nav onClick={() => hear(id)}>
                      {missing === id ? 'Text only' : 'Hear'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <p role="status">
            {stamp
              ? 'That means “' + WORDS[stamp].en + '”. Try another stamp.'
              : 'Match the word to open your reply.'}
          </p>
        </section>
      ) : (
        <section>
          <div className="post-row post-answer" role="status">
            <b lang="ar" dir="rtl">
              {word.ar}
            </b>{' '}
            <span>
              {word.tr} · {word.en}
            </span>
            {!quiet() && (
              <button data-nav onClick={() => hear(letter.target)}>
                {missing === letter.target ? 'Text only' : 'Hear'}
              </button>
            )}
          </div>
          {previous ? (
            <>
              <div className="post-outcome" role="status">
                <small>{practice ? 'Stamp matched · ' : ''}Reply sent</small>
                <h4>{previous.reply}</h4>
                <p>{previous.result}</p>
              </div>
              <div className="post-row">
                <button
                  data-nav
                  onClick={() => {
                    setPractice(true);
                    setHints(false);
                    setStamp(null);
                  }}
                >
                  Practise word
                </button>
                {next && (
                  <button className="post-strong" data-nav onClick={next}>
                    Next unopened
                  </button>
                )}
              </div>
              {!next && (
                <p>
                  {finished
                    ? 'All 48 replies are in your desk.'
                    : 'Pass another district trial to receive more letters.'}
                </p>
              )}
            </>
          ) : (
            <>
              <strong>Choose a reply to send</strong>
              <div className="post-options">
                {letter.options.map((opt, k) => (
                  <button key={k} data-nav onClick={() => send(k)}>
                    {opt.reply}
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      )}
    </article>
  );
}

function Post({ opening, onClose }) {
  const ref = useRef(null);
  const [long, setLong] = useState(false);
  useNavKeys(ref, { onBack: onClose, active: !long });
  const mail = delivered(opening);
  const [sent, setSent] = useState(readPost);
  const pending = mail.filter((c) => sent[c.id] === undefined);
  const [current, setCurrent] = useState(() => pending[0] || mail.at(-1));
  const [stored, setStored] = useState(true);
  useEffect(() => {
    ref.current?.querySelector('[aria-current=true]')?.scrollIntoView({ block: 'nearest' });
  }, [current]);
  if (!current) return null;
  const here = mail.indexOf(current);
  const move = (i) => setCurrent(mail[(i + mail.length) % mail.length]);
  const goNext = pending.find((c) => c.index > current.index) || pending[0];
  const count = mail.length - pending.length;
  function send(k) {
    if (sent[current.id] !== undefined) return;
    const updated = { ...sent, [current.id]: k };
    setSent(updated);
    setStored(savePost(updated));
  }
  return (
    <>
      {long && (
        <Correspondence
          mail={mail}
          bound={!!opening?.facts?.boundManuscript}
          leave={() => setLong(false)}
          onClose={onClose}
        />
      )}
      <div
        style={long ? { display: 'none' } : undefined}
        className="post-desk"
        role="dialog"
        aria-modal="true"
        aria-label="Letters"
        ref={ref}
      >
        <div className="post-frame">
          <header className="post-row">
            <h2>Letters</h2>
            <span>
              {count} / {letters.length} sent
            </span>
            <button data-nav onClick={onClose}>
              Close
            </button>
          </header>
          {!stored && (
            <p role="alert">
              Storage unavailable. Your replies will last until you close the desk.
            </p>
          )}
          <div className="post-body">
            <nav aria-label="Inbox">
              <LongLetters
                mail={mail}
                open={() => {
                  stopWord();
                  setLong(true);
                }}
              />
              <div className="post-row">
                <button
                  data-nav
                  aria-label="Previous letter"
                  disabled={mail.length === 1}
                  onClick={() => move(here - 1)}
                >
                  ‹
                </button>
                <span>{pending.length} to send</span>
                <button
                  data-nav
                  aria-label="Next letter"
                  disabled={mail.length === 1}
                  onClick={() => move(here + 1)}
                >
                  ›
                </button>
              </div>
              <div className="post-list">
                {mail.map((letter) => (
                  <button
                    key={letter.id}
                    aria-current={letter === current ? 'true' : undefined}
                    onClick={() => setCurrent(letter)}
                  >
                    <span className="post-envelope" aria-hidden="true" />
                    <span>
                      <small>
                        {letter.world} · {sent[letter.id] !== undefined ? 'Sent' : 'New'}
                      </small>
                      {letter.title}
                    </span>
                  </button>
                ))}
              </div>
            </nav>
            <Letter
              key={current.id}
              letter={current}
              echo={memory(current, mail, sent)}
              choice={sent[current.id]}
              send={send}
              next={goNext ? () => setCurrent(goNext) : null}
              finished={count === letters.length}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default {
  id: 'letters',
  order: 6,
  label: 'Letters',
  unlocked: (o) => delivered(o).length > 0,
  Panel: Post,
};
