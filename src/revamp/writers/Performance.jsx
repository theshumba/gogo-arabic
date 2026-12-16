import { useRef, useState } from 'react';
import { Button, Language } from './Writing.jsx';
import { linesOn, tokens } from './forms.js';
import { roleSlot } from './proofs.js';
import { checkText, noteKey } from './studio.js';
import { answers, runningOrder, cueId, spoken, progress } from './performance.js';

function MyLine({ speaker, who, line, pair, typing, type, accept, help, options }) {
  const [attempt, enter] = useState('');
  const [feedback, tell] = useState('');
  const [prompt, hint] = useState(false);
  const words = tokens(speaker.ar);
  function check(e) {
    e.preventDefault();
    const mismatch = checkText(attempt, words);
    if (mismatch === -1) accept();
    else
      tell(
        mismatch >= words.length
          ? 'You’ve added a word.'
          : 'Try word ' + (mismatch + 1) + ' again. You can leave off the vowel marks.'
      );
  }
  return (
    <>
      <strong>
        {who} · {line ? 'Give the reply' : 'Start with the line'} you kept in rehearsal.
      </strong>
      {typing ? (
        <form onSubmit={check} className="wl-inset">
          <label>
            {words.length} words · Private practice
            <input
              aria-label="My part"
              data-nav
              data-nav-first
              lang="ar"
              dir="rtl"
              autoComplete="off"
              spellCheck={false}
              maxLength={500}
              value={attempt}
              onChange={(e) => {
                enter(e.target.value);
                tell('');
              }}
            />
          </label>
          {prompt && (
            <span lang="ar" dir="rtl">
              {words[0]}
            </span>
          )}
          <div className="wl-row">
            <Button type="submit" main disabled={!attempt.trim()}>
              Give my line
            </Button>
            {!prompt && <Button onClick={() => hint(true)}>First word</Button>}
          </div>
        </form>
      ) : (
        options.map((row, k) => (
          <Button
            key={k}
            data-actor={k}
            first={k === 0}
            onClick={() =>
              k === pair[line]
                ? accept()
                : tell('You kept the other line. Ask the prompter or try again.')
            }
          >
            <Language text={row} help={help} />
          </Button>
        ))
      )}
      <small role="status">{feedback}</small>
      <div className="wl-row">
        <Button
          onClick={() => {
            type(!typing);
            tell('');
          }}
          aria-pressed={typing}
        >
          {typing ? 'Show both lines' : 'Write from memory'}
        </Button>
        <Button onClick={accept}>Ask the prompter</Button>
      </div>
    </>
  );
}

function castLabel(book, k) {
  if (!book.voices) return k ? 'Take the second part' : 'Take the first part';
  return 'Play ' + book.voices[k].replace(/^The /, 'the ');
}

export function Performance({ v, help, notes, point }) {
  const [cue, reveal] = useState(0);
  const [part, ask] = useState(-1);
  const [answer, cast] = useState(false);
  const [choice, pick] = useState(null);
  const [seen, keep] = useState(() => new Set());
  const [typing, type] = useState(false);
  const first = useRef(null);
  const { book: w, f } = v;
  const index = Math.floor(cue / 2);
  const line = cue % 2;
  const scenes = runningOrder(w, choice);
  const no = scenes[index],
    p = w.pages[no - 1],
    pair = f.bound[no - 1];
  const page = w.form === 'play' ? no - 1 : index;
  const id = cueId(no, line);
  const who = spoken(w, no, line);
  const speaking = part === roleSlot(w, no, line);
  const delivered = !speaking || answer;
  const lines = linesOn(p, pair);
  const speaker = lines[line];
  const privateLine = notes[noteKey(w, no - 1)];
  const end = cue === scenes.length * 2 - 1;
  const vote = w.fork && cue === 31;
  const { missed, complete } = progress(scenes, seen, delivered ? id : -1);
  function mark() {
    if (delivered && !seen.has(id)) keep((prev) => new Set([...prev, id]));
  }
  function take(k) {
    mark();
    ask(part === k ? -1 : k);
    cast(false);
  }
  function move(next, branch = choice) {
    mark();
    if (branch !== choice) pick(branch);
    const i = Math.floor(next / 2);
    point(w.form === 'play' ? runningOrder(w, branch)[i] - 1 : i);
    reveal(next);
    cast(false);
    first.current?.scrollIntoView?.({ block: 'nearest' });
  }
  return (
    <>
      <strong ref={first}>
        Scene {page + 1} · {p.title}
      </strong>
      <div className="wl-row">
        {[0, 1].map((k) => (
          <Button key={k} data-take={k} aria-pressed={part === k} onClick={() => take(k)}>
            {part === k ? 'Let the actors speak' : castLabel(w, k)}
          </Button>
        ))}
      </div>
      {line === 1 && (
        <div className="wl-inset">
          <small>{spoken(w, no, 0)}</small>
          <Language text={lines[0]} help={help} />
          {privateLine && (
            <p className="wl-note" dir="auto">
              {privateLine}
            </p>
          )}
        </div>
      )}
      {delivered ? (
        <>
          <div data-delivered={id}>
            <small>{who}</small>
            <Language text={speaker} help={help} />
          </div>
          <div className="wl-reply">{speaker.response}</div>
          {vote ? (
            <div className="wl-inset">
              <strong>The audience has the next line. What was on Salwa’s sleeve?</strong>
              {answers.map((row, k) => (
                <Button key={k} data-fork={k} first={k === 0} onClick={() => move(32, k)}>
                  <Language text={row} help={help} />
                </Button>
              ))}
            </div>
          ) : end ? (
            <div className="wl-inset" role="status">
              <strong>
                Curtain ·{' '}
                {missed < 0
                  ? 'All ' + complete + ' scenes performed'
                  : 'Scene ' + scenes.length + ' of ' + scenes.length}
              </strong>
              {missed >= 0 && (
                <>
                  <small>
                    {complete} of {scenes.length} scenes seen in full.
                  </small>
                  <Button first onClick={() => move(missed)}>
                    Find the first missed line
                  </Button>
                </>
              )}
              {w.fork && (
                <>
                  <small>
                    {choice ? 'Flour' : 'Snow'} ending · You rehearsed two endings. The audience
                    chooses one per show.
                  </small>
                  <Button
                    data-other-ending
                    first={missed === -1}
                    onClick={() => move(32, 1 - choice)}
                  >
                    Try the other ending
                  </Button>
                </>
              )}
              <Button
                first={!w.fork && missed === -1}
                onClick={() => {
                  move(0, null);
                  keep(new Set());
                }}
              >
                Start a new performance
              </Button>
            </div>
          ) : (
            <Button first main data-cue={cue} onClick={() => move(cue + 1)}>
              {line ? 'Next scene' : 'Give the answer'}
            </Button>
          )}
        </>
      ) : (
        <MyLine
          key={id}
          speaker={speaker}
          who={who}
          pair={pair}
          line={line}
          options={p.parts[line]}
          typing={typing}
          type={type}
          help={help}
          accept={() => cast(true)}
        />
      )}
      <div className="wl-row">
        {cue > 0 && <Button onClick={() => move(cue - 1)}>One line back</Button>}
        <select
          data-nav
          aria-label="Choose scene"
          value={index}
          onChange={(e) => move(Number(e.target.value) * 2)}
        >
          {scenes.map((n, j) => (
            <option value={j} key={n}>
              {w.form === 'play' ? n : j + 1}. {w.pages[n - 1].title}
            </option>
          ))}
        </select>
      </div>
      {w.form === 'play' && (
        <small>
          Your text download includes the cast, stage directions{w.fork ? ', both endings' : ''} and
          any personal paragraphs.
        </small>
      )}
    </>
  );
}
