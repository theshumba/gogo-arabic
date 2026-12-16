import { useRef, useState } from 'react';
import { Button, Dispatch, Language } from './Writing.jsx';
import { linesOn, partLabel } from './forms.js';
import { issues } from './clippings.js';
import { noteKey } from './studio.js';
const paperTitles = {
  book: 'Read my bound book',
  project: 'Read the finished copy',
  news: 'Read both editions',
  play: 'Perform my play',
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
function PrintedWork({ v, help, notes }) {
  const [reverse, reorder] = useState(false);
  const { book: w, f } = v;
  const cut = w.finalPages;
  const order = cut ? cut.map((i) => i - 1) : w.pages.map((_, i) => i);
  if (w.form === 'book' && reverse) order.unshift(order.pop());
  return (
    <>
      {w.form === 'book' && (
        <Button onClick={() => reorder(!reverse)}>
          {reverse ? 'Put the beginning back at the end' : 'Read the beginning first'}
        </Button>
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
          <div className="wl-inset" key={j}>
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
  const playing = v.book.form === 'play';
  return (
    <div className="wl-paper" data-finished={v.book.form}>
      <small>
        {playing ? 'Performance' : 'Reading copy'} · {v.book.world}
      </small>
      <h3>{v.book.title}</h3>
      {playing ? <Play {...props} point={point} /> : <PrintedWork {...props} />}
      {v.book.form === 'news' && <Issues {...props} />}
      <div className="wl-row">
        <Button onClick={() => show(!help)}>{help ? 'Hide meaning' : 'Help with Arabic'}</Button>
        {v.book.finalPages && <Button onClick={props.clean}>Download reading copy (.txt)</Button>}
        <Button onClick={props.copy}>Download this work (.txt)</Button>
        <Button onClick={() => point(null)}>Return to pages</Button>
      </div>
    </div>
  );
}
