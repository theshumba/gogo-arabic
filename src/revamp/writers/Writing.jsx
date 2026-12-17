import ReadingGuide from '../study/slips/Slip.jsx';
import { useState, useEffect } from 'react';
import { ids as told } from '../mumsRoad/archive.js';
import { roleName } from './proofs.js';
import { clipping } from './clippings.js';
import { Line } from '../thread/Reading.jsx';
import { WORDS } from '../../data/opening/learning.js';
import { quiet, voiceFor, playWord, stopWord } from '../shell/sound.js';
import { dispatch, publication, tokens, partLabel } from './forms.js';
import { noteKey, choicesFor, checkText, fromTiles } from './studio.js';
export function Button({ children, first, main, ...props }) {
  return (
    <button
      type="button"
      data-nav
      data-nav-first={first || undefined}
      className={'wl-action' + (main ? ' wl-primary' : '')}
      {...props}
    >
      {children}
    </button>
  );
}
export function Language({ text, help = true }) {
  return (
    <span className="wl-language">
      <Line key={text.ar} ar={text.ar} />
      {help && (
        <span className="wl-gloss">
          <small>{text.tr}</small>
          <span>{text.en}</span>
        </span>
      )}
    </span>
  );
}
function WordSlip({ id }) {
  const word = WORDS[id];
  const [missing, set] = useState(false);
  useEffect(() => () => stopWord(), [id]);
  if (!word) return null;
  const clip = !quiet() && voiceFor(id, word.ar);
  return (
    <aside className="wl-word">
      <span>Word card</span>
      <Language text={word} />
      {clip?.file?.startsWith('assets/voices/v4/') && !missing && (
        <Button
          onClick={async () => {
            if (!(await playWord(id, word.ar))) set(true);
          }}
        >
          Hear this word
        </Button>
      )}
      {missing && (
        <small role="status">The recording didn’t open. You can use the reading above.</small>
      )}
    </aside>
  );
}
export function ReadingSlip({ v, help, show }) {
  const { page } = v;
  const [t, again] = useState(0);
  return (
    <div className="wl-inset">
      <strong>{page.person}</strong>
      <ReadingGuide row={page.witness} />
      <Language key={t} text={page.witness} help={help} />
      <div className="wl-row">
        <Button onClick={() => again(t + 1)}>Read again</Button>
        <Button onClick={() => show(!help)}>{help ? 'Hide meaning' : 'Help with Arabic'}</Button>
      </div>
      {help && <WordSlip id={page.word} />}
    </div>
  );
}
function Remember({ v, act, help }) {
  const { book, recall: r } = v;
  const p = book.pages[r.i];
  const [miss, see] = useState(false);
  return (
    <>
      <p>
        {book.form === 'news'
          ? 'A week later, a reader has written in. Read your first report back to them.'
          : 'Your reader wants to hear a line from an earlier page.'}
      </p>
      <p>Which opening did you keep for “{p.title}”?</p>
      {p.parts[0].map((a, i) => (
        <Button
          key={i}
          first={!i}
          data-recall={i}
          onClick={() => {
            if (!act('remember', i)) see(true);
          }}
        >
          <Language text={a} help={help} />
        </Button>
      ))}
      {miss && <p role="status">You kept the other version. You can read it here.</p>}
      <Button onClick={() => see(!miss)}>{miss ? 'Close earlier page' : 'Look back'}</Button>
      {miss && (
        <section className="wl-inset">
          <small>From {p.title}</small>
          {r.lines.map((text, j) => (
            <Language key={j} text={text} help />
          ))}
        </section>
      )}
    </>
  );
}
export function Earlier({ s, v, help, act }) {
  const saved = clipping(s, v.book);
  if (!saved) return null;
  return (
    <details data-earlier={saved.id}>
      <summary>
        {saved.rows.length ? 'From my paper' : 'Previous issue'} · {saved.title}
      </summary>
      {saved.rows.length ? (
        <>
          <p>{saved.question}</p>
          {saved.rows.map((row) => (
            <div className="wl-inset" key={row.name}>
              <strong>{row.name}</strong>
              {row.lines.map((t) => (
                <Language key={t.ar} text={t} help={help} />
              ))}
            </div>
          ))}
        </>
      ) : (
        <p>You can write the earlier story first or begin here.</p>
      )}
      {saved.rows.length < 2 && (
        <Button onClick={() => act('open', saved.id)}>
          {saved.rows.length ? 'Finish' : 'Open'} the earlier issue
        </Button>
      )}
    </details>
  );
}
function Repeat({ line }) {
  const [n, repeat] = useState(0);
  const words = line.ar.split(' ');
  return (
    <div>
      {n > 0 && (
        <p lang="ar" dir="rtl" className="kt-ar" role="status">
          {words.slice(0, n).join(' ')}
        </p>
      )}
      <div className="wl-row">
        <Button onClick={() => repeat(n === words.length ? 1 : n + 1)}>
          {n === 0 ? 'Read word by word' : n === words.length ? 'Read again' : 'Next word'}
        </Button>
        {n > 0 && <Button onClick={() => repeat(0)}>Fold reading</Button>}
      </div>
    </div>
  );
}
function Margin({ s, v, act, help, show }) {
  const [tip, say] = useState('');
  const { page, draft } = v;
  const words = tokens(page.witness.ar);
  const count = page.proof.length;
  return (
    <>
      {(!page.answers || help) && <p>{page.context}</p>}
      <Earlier s={s} v={v} help={help} act={act} />
      <div className="wl-inset">
        <strong>{page.person}</strong>
        <Language text={page.witness} help={help} />
        <ReadingGuide row={page.witness} />
        {!!page.answers && <Repeat line={page.witness} />}
        <Button onClick={() => show(!help)}>{help ? 'Hide meaning' : 'Help with Arabic'}</Button>
      </div>
      <p>{page.question}</p>
      <div className="wl-pieces" dir="rtl">
        {words.map((word, i) => {
          const ok = page.proof.slice(0, draft.proof).includes(i);
          return (
            <Button
              key={i}
              first={!i}
              data-mark={i}
              main={ok}
              disabled={ok}
              onClick={() => {
                if (!act('mark', i))
                  say(
                    count === 1
                      ? 'Try another word. The meaning is under Help with Arabic.'
                      : 'Read from the right. Choose the words in the same order as the line.'
                  );
                else say('Keep that word. Now choose the next.');
              }}
            >
              <span lang="ar">{word}</span>
            </Button>
          );
        })}
      </div>
      <small role="status">
        {tip ||
          'Touch ' +
            (count === 1 ? 'one word' : count + ' words in order') +
            ' to keep in the margin.'}
      </small>
      {help && <WordSlip id={page.word} />}
    </>
  );
}
function SortCopy({ v, act, help }) {
  const { draft, page } = v;
  const { cut: c } = page;
  const at = draft.proof - page.proof.length;
  const [clue, hint] = useState(false);
  return (
    <>
      <small>
        {c.heading} · {at + 1} / {c.steps.length}
      </small>
      <div className="wl-direction">
        <p>{c.steps[at]}</p>
        {clue && <small role="status">{c.clue}</small>}
      </div>
      {at > 0 && (
        <div className="wl-inset">
          {c.order.slice(0, at).map((i) => (
            <Line key={i} ar={c.rows[i].ar} />
          ))}
        </div>
      )}
      {c.rows.map((item, i) =>
        c.order.slice(0, at).includes(i) ? null : (
          <Button
            key={i}
            data-set={i}
            first={i === c.rows.findIndex((_r, n) => !c.order.slice(0, at).includes(n))}
            onClick={() => hint(!act('set', i))}
          >
            <Language text={item} help={help} />
          </Button>
        )
      )}
      {c.sample && (
        <details data-press-slips>
          <summary>Read my saved pages</summary>
          {c.sample.map((item, index) => (
            <div className="wl-inset" key={index}>
              <small>
                {index === 3 ? 'First draft · ' : ''}
                {item.title}
              </small>
              <Language text={item.text} help={help} />
            </div>
          ))}
        </details>
      )}
      {v.book.id === 'NEW-46' && v.recall && (
        <details>
          <summary>Look back at my first review</summary>
          {v.recall.lines.map((r) => (
            <Language key={r.ar} text={r} help={help} />
          ))}
        </details>
      )}
    </>
  );
}
export function Dispatch({ page, help }) {
  const rows = dispatch(page);
  if (!rows.length) return null;
  return (
    <section data-copy={rows.length}>
      {rows.map((r) => (
        <Language text={r} help={help} key={r.ar} />
      ))}
    </section>
  );
}
function Pair({ v, act, help }) {
  const { pair, page, selected, book, i } = v,
    j = pair.length;
  const two = book.form === 'book' && i === 6;
  const start =
    roleName(book, i + 1, 0) ||
    (two ? 'Your column' : book.form === 'play' ? 'Your cue' : 'Opening line');
  return (
    <>
      {(!page.answers || help) && <p>{page.context}</p>}
      <Dispatch page={page} help={help} />
      {page.answers && !j ? (
        <div className="wl-inset">
          <small>{page.person}</small>
          <Language text={page.witness} help={help} />
        </div>
      ) : j === 0 ? (
        <aside className="wl-margin">
          <small>{page.cut ? page.cut.heading : 'In the margin'}</small>
          <Line ar={page.proof.map((n) => tokens(page.witness.ar)[n]).join(' ')} />
        </aside>
      ) : (
        <div className="wl-inset">
          <small>{start}</small>
          <Language text={selected[0]} help={help} />
          <Button onClick={() => act('rewind', 0)}>Change opening</Button>
        </div>
      )}
      {page.answers && j === 1 && (
        <div className="wl-reply" data-follow={pair[0]}>
          <small>{page.answers[pair[0]].person} · In reply</small>
          <Language text={page.answers[pair[0]]} help={help} />
          <Repeat line={page.answers[pair[0]]} />
        </div>
      )}
      <strong>
        {roleName(book, i + 1, j) ||
          (j
            ? two
              ? 'Their column'
              : book.form === 'play'
                ? 'Your reply'
                : 'Choose the last line'
            : start)}
      </strong>
      {page.parts[j].map((a, index) => (
        <Button key={index} data-choice={index} first={!index} onClick={() => act('choose', index)}>
          <Language text={a} help={help} />
        </Button>
      ))}
    </>
  );
}
function PickLine({ v, act, help }) {
  return (
    <>
      <p>Choose one line to write. You can return for the other.</p>
      {v.selected.map((text, j) => (
        <Button first={!j} key={j} data-write={j} onClick={() => act('line', j)}>
          <Language text={text} help={help} />
        </Button>
      ))}
      <Button onClick={() => act('rewind', 1)}>Change last line</Button>
    </>
  );
}
function Write({ v, act }) {
  const { draft, words, write, book, i } = v;
  const [writing, type] = useState(false);
  const [peek, look] = useState(false);
  const [value, put] = useState('');
  const [tip, tell] = useState('');
  const buttons = choicesFor(write, book.id + i);
  const visible = writing ? value : draft.tiles.map((k) => words[k]).join(' ');
  function enter() {
    const input = writing ? value : undefined;
    if (act('check', input)) return;
    const n = writing ? checkText(value, words) : fromTiles(draft.tiles, words);
    tell(
      n === words.length
        ? 'There are extra words at the end.'
        : 'Look again at word ' + (n + 1) + '. You can open the original line.'
    );
  }
  return (
    <>
      <p>{write.en}</p>
      <div className="wl-row">
        <Button
          onClick={() => {
            type(!writing);
            tell('');
          }}
        >
          {writing ? 'Use word tiles' : 'Type in Arabic'}
        </Button>
        <Button onClick={() => look(!peek)}>{peek ? 'Cover model' : 'See the line'}</Button>
      </div>
      {peek && (
        <aside className="wl-inset">
          <Language text={write} />
        </aside>
      )}
      {writing ? (
        <label>
          Write the line as it appeared. Vowel marks are optional.
          <input
            value={value}
            lang="ar"
            dir="rtl"
            autoComplete="off"
            spellCheck={false}
            aria-label="Write the chosen line"
            maxLength={500}
            onChange={(e) => {
              put(e.target.value);
              tell('');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) enter();
            }}
          />
        </label>
      ) : (
        <>
          <small>Rebuild your line from the right. Tap a placed word to lift it.</small>
          <div dir="rtl" className="wl-pieces wl-paste" aria-label="My line">
            {draft.tiles.map((k, n) => (
              <Button
                key={k}
                data-lift={n}
                onClick={() => {
                  act('lift', n);
                  tell('');
                }}
              >
                <span lang="ar">{words[k]}</span>
              </Button>
            ))}
          </div>
          <div dir="rtl" className="wl-pieces">
            {buttons.map(({ word, i }) => (
              <Button
                key={i}
                data-tile={i}
                first={i === buttons[0].i}
                disabled={draft.tiles.includes(i)}
                onClick={() => {
                  act('tile', i);
                  tell('');
                }}
              >
                <span lang="ar">{word}</span>
              </Button>
            ))}
          </div>
        </>
      )}
      <small role="status">{tip}</small>
      <div className="wl-row">
        <Button main disabled={!visible} onClick={enter}>
          Check my line
        </Button>
        <Button onClick={() => act('switch')}>Switch line</Button>
      </div>
      <small>Word tiles stay in the save. Typed practice clears when you leave this step.</small>
    </>
  );
}
export function Printed({ v, help, note }) {
  const { book, i, selected } = v;
  const two = book.form === 'book' && i === 6;
  return (
    <div className={'wl-printed' + (two ? ' wl-two' : '')}>
      <section>
        <Dispatch page={v.page} help={help} />
        {two && <strong>My account</strong>}
        {roleName(book, i + 1, 0) && <small>{roleName(book, i + 1, 0)}</small>}
        <Language text={selected[0]} help={help} />
      </section>
      {note && (
        <p className="wl-note" dir="auto">
          {note}
        </p>
      )}
      <section>
        {two && <strong>Their account</strong>}
        {roleName(book, i + 1, 1) && <small>{roleName(book, i + 1, 1)}</small>}
        <Language text={selected[1]} help={help} />
      </section>
    </div>
  );
}
export function MemoryMargin({ v, notes, edit, help, full = false, visitMum }) {
  const w = v.book;
  const [bundle, pick] = useState(0);
  const [at, turn] = useState(0);
  const pages = w.pages.flatMap((p, i) => (p.cut?.memory ? [i] : []));
  const i = full ? pages[bundle] : v.i;
  const key = noteKey(w, i);
  const { world, rows } = w.pages[i].cut;
  const slip = rows[at];
  const quote = '«' + slip.ar + '»';
  const saved = notes[key] || '';
  const already = saved.includes(quote);
  const value = saved + (saved && !saved.endsWith('\n') ? '\n' : '') + quote;
  const room = value.length <= 8000;
  function choose(n) {
    pick(n);
    turn(0);
  }
  return (
    <details className="wl-inset" data-evenings>
      <summary>{full ? 'Mum’s 48 evenings' : 'Mum’s six evenings · ' + world}</summary>
      {full && (
        <label>
          Bundle
          <select
            data-nav
            aria-label="Choose a bundle"
            value={bundle}
            onChange={(e) => choose(Number(e.target.value))}
          >
            {pages.map((j, k) => (
              <option key={j} value={k}>
                {w.pages[j].cut.world}
              </option>
            ))}
          </select>
        </label>
      )}
      <small>
        From Mum · {world} · {at + 1} of 6
      </small>
      <Language text={slip} help={help} />
      {visitMum && told.includes(slip.id) && (
        <Button data-visit-mum={slip.id} onClick={() => visitMum(slip.id)}>
          Sit with Mum for this evening
        </Button>
      )}
      <div className="wl-row">
        <Button onClick={() => turn((at + 5) % 6)}>Earlier</Button>
        <Button onClick={() => turn((at + 1) % 6)}>Another evening</Button>
        {full && <Button onClick={() => choose((bundle + 1) % pages.length)}>Next place</Button>}
      </div>
      <p>
        You can quote Mum on “{w.pages[i].title}”. This adds the Arabic to your personal paragraph.
        Download a copy to keep it when you leave.
      </p>
      <Button data-memory={slip.id} disabled={!room || already} onClick={() => edit(key, value)}>
        {already
          ? 'In my paragraph'
          : room
            ? 'Add this memory to my page'
            : 'No room left in this paragraph'}
      </Button>
      {full && saved && (
        <details>
          <summary>Edit the paragraph</summary>
          <textarea
            value={saved}
            dir="auto"
            spellCheck={false}
            autoComplete="off"
            maxLength={8000}
            rows="4"
            aria-label="Edit this memory"
            onChange={(e) => edit(key, e.target.value)}
          />
        </details>
      )}
    </details>
  );
}
export function Personal({ v, notes, edit, copy, help, visitMum }) {
  const key = noteKey(v.book, v.i);
  const shown = notes[key] || '';
  const [open, set] = useState(!!shown);
  return (
    <section className="wl-personal">
      {v.page.cut?.memory && <MemoryMargin {...{ v, notes, edit, help, visitMum }} />}
      <Button aria-expanded={open} onClick={() => set(!open)}>
        {open ? 'Fold my writing' : shown ? 'Edit my writing' : 'Add my own words'}
      </Button>
      {open && (
        <>
          <p>
            Write freely between the lines. This part stays only while the room is open. Download a
            copy before leaving. Nobody receives or grades it.
          </p>
          <label>
            Personal paragraph
            <textarea
              value={shown}
              dir="auto"
              spellCheck={false}
              autoComplete="off"
              maxLength={8000}
              rows="5"
              onChange={(e) => edit(key, e.target.value)}
            />
          </label>
          <small>
            {shown.trim() ? shown.trim().split(/\s+/u).length : 0} words · Private to this open room
          </small>
          <Button onClick={copy}>Download this work (.txt)</Button>
        </>
      )}
    </section>
  );
}
function Proof(props) {
  const { v, act, help } = props;
  const { draft, book, i } = v;
  return (
    <>
      <small>
        {draft.at < v.f.bound.length
          ? 'Revised copy · The original is kept until you replace it.'
          : 'Ready to read back'}
      </small>
      <Printed v={v} help={help} />
      <Personal {...props} />
      <Button main first onClick={() => act('file')} data-publish>
        {draft.at < v.f.bound.length ? 'Replace my page' : publication(book, i)}
      </Button>
      <div className="wl-row">
        {draft.written.length === 1 && (
          <Button onClick={() => act('line', 1 - draft.written[0])}>Write the other line</Button>
        )}
        <Button onClick={() => act('rewind', 0)}>Change opening</Button>
        <Button onClick={() => act('rewind', 1)}>Change last line</Button>
      </div>
    </>
  );
}
export function Writing(props) {
  const { v, show, help } = props;
  const { book, i, page, stage } = v;
  const Step = {
    source: Margin,
    sort: SortCopy,
    remember: Remember,
    choose: Pair,
    line: PickLine,
    write: Write,
    proof: Proof,
  }[stage];
  return (
    <div className="wl-paper" data-phase={stage}>
      <small>
        {partLabel(book, i)} · {i + 1} of {book.pages.length}
      </small>
      <h3>{page.title}</h3>
      <Step {...props} />
      {stage !== 'source' && stage !== 'remember' && (
        <>
          <div className="wl-row">
            <Button onClick={() => show(!help)}>
              {help ? 'Hide meaning' : 'Help with Arabic'}
            </Button>
          </div>
          <details>
            <summary>Read the source again</summary>
            <ReadingSlip {...props} />
          </details>
        </>
      )}
      {stage === 'remember' && (
        <Button onClick={() => show(!help)}>{help ? 'Hide meaning' : 'Help with Arabic'}</Button>
      )}
    </div>
  );
}
