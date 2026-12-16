import { useRef, useState } from 'react';
import { Button, Dispatch, Language } from './Writing.jsx';
import { homeShelf, pairPages, firstPages } from './bindings.js';
import { linesOn, partLabel, ideas } from './forms.js';
import { issues } from './clippings.js';
import { keptVisits, recallVisit, transcript } from './encounters.js';
import { tokens } from './forms.js';
import { checkText } from './studio.js';
import { noteKey } from './studio.js';
const paperTitles = {
  book: 'Read my bound book',
  project: 'Read the finished copy',
  news: 'Read both editions',
  play: 'Perform my play',
  visitor: 'Read our exchange',
};
export const actionFor = (w) => paperTitles[w.form];
function Play({ v, help, notes, point }) {
  const [cue, reveal] = useState(0);
  const [tryIt, ask] = useState(false);
  const [miss, say] = useState(false);
  const [answer, cast] = useState(false);
  const { book: w, f } = v;
  const index = Math.floor(cue / 2),
    line = cue % 2;
  const p = w.pages[index],
    pair = f.bound[index];
  const speaker = linesOn(p, pair)[line];
  const privateLine = notes[noteKey(w, index)];
  const end = cue === 2 * w.pages.length - 1;
  const first = useRef(null);
  function move(next) {
    const i = Math.floor(next / 2);
    point(i);
    reveal(next);
    cast(false);
    say(false);
    first.current?.scrollIntoView?.({ block: 'nearest' });
  }
  return (
    <>
      <strong ref={first}>
        Scene {index + 1} · {p.title}
      </strong>
      <div className="wl-row">
        <Button
          aria-pressed={tryIt}
          onClick={() => {
            ask(!tryIt);
            say(false);
          }}
        >
          {tryIt ? 'Let the actors speak' : 'Take the second part'}
        </Button>
      </div>
      {line === 1 && (
        <div className="wl-inset">
          <small>The cue</small>
          <Language text={linesOn(p, pair)[0]} help={help} />
          {privateLine && (
            <p className="wl-note" dir="auto">
              {privateLine}
            </p>
          )}
        </div>
      )}
      {line === 1 && tryIt && !answer ? (
        <>
          <p>Give the reply you kept in rehearsal.</p>
          {p.parts[1].map((row, k) => (
            <Button key={k} data-actor={k} onClick={() => (k === pair[1] ? cast(true) : say(true))}>
              <Language text={row} help={help} />
            </Button>
          ))}
          <small role="status">
            {miss
              ? 'That line was in the first draft. Your prompter can remind you of the final one.'
              : ''}
          </small>
          <Button onClick={() => cast(true)}>Ask the prompter</Button>
        </>
      ) : (
        <>
          <small>{line ? 'The answer' : 'The cue'}</small>
          <Language text={speaker} help={help} />
          <div className="wl-reply">{speaker.response}</div>
          {end ? (
            <strong>Curtain · All {w.pages.length} scenes performed</strong>
          ) : (
            <Button first main data-cue={cue} onClick={() => move(cue + 1)}>
              {line ? 'Next scene' : 'Give the answer'}
            </Button>
          )}
        </>
      )}
      <div className="wl-row">
        {cue > 0 && <Button onClick={() => move(cue - 1)}>One line back</Button>}
        <select
          data-nav
          aria-label="Choose scene"
          value={index}
          onChange={(e) => move(Number(e.target.value) * 2)}
        >
          {w.pages.map((p, j) => (
            <option value={j} key={j}>
              {j + 1}. {p.title}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
function Issues({ s, v, journal, act }) {
  const bound = issues(s);
  if (bound.length < 2) return null;
  const selected = bound.findIndex((w) => w.id === v.book.id);
  const next = bound[selected + 1] || bound[0];
  return (
    <div className="wl-inset">
      <strong>My harbour paper</strong>
      <small>{bound.length} reports with letters and replies</small>
      <select
        data-nav
        aria-label="Read issue"
        value={v.book.id}
        onChange={(ev) => act('open', ev.target.value)}
      >
        {bound.map((w) => (
          <option key={w.id} value={w.id}>
            {w.id.slice(-2)} · {w.title}
          </option>
        ))}
      </select>
      <Button onClick={() => act('open', next.id)}>
        {selected === bound.length - 1 ? 'First' : 'Next'} report · {next.title}
      </Button>
      <Button onClick={journal}>Download my whole paper (.txt)</Button>
      <small>
        Includes your private paragraphs on these completed reports. Unfinished reports stay
        separate.
      </small>
    </div>
  );
}
function FromMemory({ card, help, act }) {
  const [answer, mark] = useState(null);
  const [typing, put] = useState(false);
  const [line, set] = useState('');
  const [where, miss] = useState(-1);
  if (!card) return null;
  const { previous, question, prompt, which, slots, choice } = card;
  const actual = slots[choice];
  function check() {
    const mismatch = checkText(line, tokens(actual.ar));
    if (mismatch === -1) mark(choice);
    miss(mismatch);
  }
  return (
    <section className="wl-inset" data-revisit={previous.id}>
      <small>Another visit · {previous.world}</small>
      <strong>{previous.title}</strong>
      <p>{question}</p>
      <Language text={prompt} help={help} />
      {answer === choice ? (
        <div className="wl-reply" data-recalled>
          <small>My {which === 1 ? 'last line' : 'opening'} that day</small>
          <Language text={actual} help={help} />
          <p>{actual.response}</p>
          <Button onClick={() => act('open', previous.id)}>Look at that visit</Button>
        </div>
      ) : (
        <>
          <p>
            Can you remember your {which === 1 ? 'last line' : 'opening'}? This is private practice.
          </p>
          {typing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                check();
              }}
            >
              <input
                lang="ar"
                dir="rtl"
                autoComplete="off"
                spellCheck={false}
                maxLength={500}
                aria-label="Write from memory"
                value={line}
                onChange={(e) => {
                  set(e.target.value);
                  miss(-1);
                }}
              />
              {where >= 0 && (
                <p role="status">
                  {where >= tokens(actual.ar).length
                    ? 'You wrote a little more than the original.'
                    : 'Check word ' + (where + 1) + ' or look back at your page.'}
                </p>
              )}
              <Button onClick={check} disabled={!line.trim()}>
                Check against my page
              </Button>
            </form>
          ) : (
            <>
              {slots.map((a, i) => (
                <Button key={i} data-memory={i} onClick={() => mark(i)}>
                  <Language text={a} help={help} />
                </Button>
              ))}
              {answer !== null && <small role="status">You kept the other line that day.</small>}
            </>
          )}
          <div className="wl-row">
            <Button onClick={() => put(!typing)}>
              {typing ? 'Show both lines' : 'Write from memory'}
            </Button>
            <Button onClick={() => mark(choice)}>Show my line</Button>
          </div>
        </>
      )}
    </section>
  );
}
function Exchange({ s, v, help, notes, act, allowed, visitors }) {
  const { book: w, pair, selected } = v;
  const all = keptVisits(s, allowed);
  const other = recallVisit(s, w, allowed);
  const note = notes[noteKey(w, 0)];

  const [fold, hide] = useState(false);
  return (
    <>
      <Button aria-pressed={fold} onClick={() => hide(!fold)}>
        {fold ? 'Show my lines' : 'Cover my lines'}
      </Button>
      {transcript(w, pair).map(([label, line], i) => (
        <section key={i} className={i % 2 ? 'wl-inset' : 'wl-reply'} data-exchange={i}>
          <small>{label}</small>
          {i % 2 && fold ? (
            <span>Try your line from memory.</span>
          ) : (
            <Language text={line} help={help} />
          )}
        </section>
      ))}
      {note && (
        <div className="wl-inset">
          <small>My own words</small>
          <p dir="auto" className="wl-note">
            {note}
          </p>
        </div>
      )}
      <p>
        {selected[0].response} {selected[1].response}
      </p>
      <FromMemory card={other} help={help} act={act} />
      {all.length > 1 && (
        <section className="wl-inset">
          <strong>My visitors</strong>
          <select
            data-nav
            value={w.id}
            aria-label="Read visit"
            onChange={(e) => act('open', e.target.value)}
          >
            {all.map((book) => (
              <option key={book.id} value={book.id}>
                {book.world} · {book.title}
              </option>
            ))}
          </select>
          <Button onClick={visitors}>Download all my exchanges (.txt)</Button>
          <small>Includes your private paragraphs on these {all.length} completed visits.</small>
        </section>
      )}
    </>
  );
}
function LoosePages({ s, v, allowed, help, gather, act }) {
  const books = homeShelf(s, allowed);
  const [kind, pick] = useState(7);
  const [at, turn] = useState(() => books.indexOf(v.book));
  const [attempt, match] = useState(null);
  if (books.length < 2)
    return <small>Bind a second book to compare pages from both in the scrap drawer.</small>;
  const pair = pairPages(s, books, kind, at);
  if (!pair) return null;
  const { correct, options } = pair;
  const done = attempt === correct;
  const guessed = options[attempt];
  return (
    <details className="wl-inset" data-loose>
      <summary>Scrap drawer · {books.length} books</summary>
      <p>
        Pair two lines from the same page. Both are yours. The other choice belongs to another book.
      </p>
      <select
        data-nav
        aria-label="Compare pages"
        value={kind}
        onChange={(e) => {
          pick(Number(e.target.value));
          match(null);
        }}
      >
        {ideas.map((title, i) => (
          <option key={title} value={i}>
            {title}
          </option>
        ))}
      </select>
      <section data-pair={pair.book} className="wl-paper">
        <small>
          {pair.reader} · {at + 1} / {books.length}
        </small>
        <Language text={pair.first} help={help} />
        <strong>{pair.question}</strong>
        {done ? (
          <>
            <div data-paired className="wl-reply">
              <small>
                {pair.title} · {pair.subtitle}
              </small>
              <Language text={pair.last} help={help} />
              <p>{pair.last.response}</p>
            </div>
            <Button
              main
              onClick={() => {
                turn((at + 1) % books.length);
                match(null);
              }}
            >
              Pair another page
            </Button>
            <Button onClick={() => act('open', pair.book)}>Go to this book</Button>
          </>
        ) : (
          <>
            {options.map((o, i) => (
              <Button data-join={i} key={o.book} onClick={() => match(i)}>
                <Language text={o.last} help={help} />
              </Button>
            ))}
            {guessed && (
              <small role="status">
                You wrote that one for {guessed.title}. Which words complete the other page?
              </small>
            )}
          </>
        )}
      </section>
      <small>
        Collect this kind of page from all your completed books. Your private paragraphs on these
        pages go into the download too.
      </small>
      <Button onClick={() => gather(kind)}>Download these pages (.txt)</Button>
    </details>
  );
}
function PrintedWork({ v, help, notes, reverse, reorder, ...props }) {
  const { book: w, f } = v;
  const cut = w.finalPages;
  const order =
    w.form === 'book'
      ? firstPages(reverse)
      : cut
        ? cut.map((i) => i - 1)
        : w.pages.map((_, i) => i);
  return (
    <>
      {w.form === 'book' && (
        <>
          <LoosePages {...props} v={v} help={help} />
          <Button onClick={() => reorder(!reverse)}>
            {reverse ? 'Put the beginning back at the end' : 'Read the beginning first'}
          </Button>
        </>
      )}
      {w.finalPages && (
        <p>
          These are the edited pages for your readers. The earlier drafts and your notes are in
          Contents.
        </p>
      )}
      {order.map((j) => {
        const p = w.pages[j],
          row = linesOn(p, f.bound[j]),
          extra = notes[noteKey(w, j)];
        return (
          <div data-leaf={j} className="wl-inset" key={j}>
            <small>
              {partLabel(w, j)} · {p.title}
            </small>
            <Dispatch page={p} help={help} />
            {w.id === 'NEW-51' && !extra ? (
              <Language
                text={{
                  ar: row[0].ar + ' ' + row[1].ar,
                  tr: row[0].tr + ' ' + row[1].tr,
                  en: row[0].en + ' ' + row[1].en,
                }}
                help={help}
              />
            ) : (
              <>
                <Language text={row[0]} help={help} />
                {extra && (
                  <p className="wl-note" dir="auto">
                    {extra}
                  </p>
                )}
                <Language text={row[1]} help={help} />
              </>
            )}
          </div>
        );
      })}
    </>
  );
}
export function Reading({ point, ...props }) {
  const { v, show, help } = props;
  const [reverse, reorder] = useState(false);
  const playing = v.book.form === 'play';
  return (
    <div className="wl-paper" data-finished={v.book.form}>
      <small>
        {playing ? 'Performance' : 'Reading copy'} · {v.book.world}
      </small>
      <h3>{v.book.title}</h3>
      {playing ? (
        <Play {...props} point={point} />
      ) : v.book.form === 'visitor' ? (
        <Exchange {...props} />
      ) : (
        <PrintedWork {...props} reverse={reverse} reorder={reorder} />
      )}
      {v.book.form === 'news' && <Issues {...props} />}
      <div className="wl-row">
        <Button onClick={() => show(!help)}>{help ? 'Hide meaning' : 'Help with Arabic'}</Button>
        {v.book.finalPages && <Button onClick={props.clean}>Download reading copy (.txt)</Button>}
        <Button onClick={reverse && v.book.form === 'book' ? props.beginning : props.copy}>
          Download this work (.txt)
        </Button>
        <Button onClick={() => point(null)}>Return to pages</Button>
      </div>
    </div>
  );
}
