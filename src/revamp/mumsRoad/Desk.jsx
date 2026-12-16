import { useState, useRef, useLayoutEffect } from 'react';
import { Action, Pair, Arabic } from './Line.jsx';
import { indexWords, written, nextLine } from './road.js';
import { tiles, comparison, script, plainWords } from './script.js';
import { inks } from '../life/pixels.js';

function Compose({ r, story, which, help, leave, choose, keep }) {
  const [typing, type] = useState(false),
    [attempt, write] = useState(''),
    [row, place] = useState([]);
  const [tip, tell] = useState(''),
    [peek, look] = useState(true);
  const [complete, finish] = useState(false);
  const line = script(story, which),
    model = line[0];
  const list = plainWords(model),
    bank = tiles(model);
  const draft = typing ? attempt : row.map((i) => list[i]).join(' ');
  function check(e) {
    e.preventDefault();
    const miss = comparison(draft, model);
    if (miss === -1) {
      keep(which);
      finish(true);
      return;
    }
    tell(
      miss >= list.length
        ? 'There’s an extra word at the end.'
        : 'Try word ' + (miss + 1) + ' again. Compare your line with the model.'
    );
  }
  const rest = nextLine(r);
  if (complete)
    return (
      <section className="mr-inset">
        <strong>Line {which + 1} is in your notebook.</strong>
        <Pair row={line} help={help} />
        {rest !== null && (
          <Action first primary onClick={() => choose(rest)}>
            Write another line
          </Action>
        )}
        <Action first={rest === null} onClick={leave}>
          Back to my notebook
        </Action>
      </section>
    );
  return (
    <form onSubmit={check} className="mr-stack">
      <div className="mr-row">
        <Action onClick={leave}>My notebook</Action>
        <strong>
          Line {which + 1} · {list.length} words
        </strong>
      </div>
      <p>{line[1]}</p>
      {peek && (
        <div data-model>
          <Arabic text={model} />
        </div>
      )}
      <div className="mr-row">
        <Action aria-pressed={!peek} onClick={() => look(!peek)}>
          {peek ? 'Hide the model' : 'Show the model'}
        </Action>
        <Action
          onClick={() => {
            type(!typing);
            tell('');
          }}
        >
          {typing ? 'Use word tiles' : 'Type in Arabic'}
        </Action>
      </div>
      {typing ? (
        <label>
          Copy the words in order. Vowel marks are optional.
          <input
            dir="rtl"
            lang="ar"
            aria-label="Notebook line"
            maxLength={500}
            autoComplete="off"
            spellCheck={false}
            value={attempt}
            onChange={(e) => {
              tell('');
              write(e.target.value);
            }}
          />
        </label>
      ) : (
        <>
          <div className="mr-inset" data-attempt>
            {draft ? <Arabic instant text={draft} /> : <span>Pick up the first word.</span>}
          </div>
          <div dir="rtl" className="mr-row">
            {bank.map(({ word, i }) => (
              <Action
                data-tile={i}
                key={i}
                disabled={row.includes(i)}
                onClick={() => {
                  tell('');
                  place([...row, i]);
                }}
              >
                <bdi lang="ar" dir="rtl">
                  {word}
                </bdi>
              </Action>
            ))}
          </div>
        </>
      )}
      <small role="status">{tip}</small>
      <div className="mr-row">
        {!typing && (
          <Action
            disabled={!row.length}
            onClick={() => {
              place(row.slice(0, -1));
              tell('');
            }}
          >
            Lift last word
          </Action>
        )}
        <Action primary type="submit" disabled={!draft.trim()}>
          Keep this line
        </Action>
      </div>
    </form>
  );
}
const colours = [
  ['Night', inks.night],
  ['Brick', inks.red],
  ['Sea', inks.sea],
  ['Leaf', inks.pine],
  ['Honey', inks.ochre],
];
function image(g, items) {
  g.fillStyle = inks.glint;
  g.fillRect(0, 0, 384, 240);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.lineWidth = 2;
  for (const [colour, start, ...line] of items) {
    g.fillStyle = colour;
    g.fillRect(start[0], start[1], 2, 2);
    if (!line.length) continue;
    g.strokeStyle = colour;
    g.beginPath();
    g.moveTo(...start);
    for (const p of line) g.lineTo(...p);
    g.stroke();
  }
}
export function sketchFile(strokes) {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 240;
  image(canvas.getContext('2d'), strokes);
  return canvas.toDataURL('image/png');
}
function Sketch({ strokes, add, save }) {
  const [pen, select] = useState(0),
    active = useRef(null);
  const canvas = useRef(null);
  useLayoutEffect(() => image(canvas.current.getContext('2d'), strokes), [strokes]);
  function point(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    return [
      Math.round(((e.clientX - rect.left) * 384) / rect.width),
      Math.round(((e.clientY - rect.top) * 240) / rect.height),
    ];
  }
  function down(e) {
    if (strokes.length >= 300 || active.current || !e.isPrimary) return;
    canvas.current.setPointerCapture(e.pointerId);
    active.current = [colours[pen][1], point(e)];
    image(canvas.current.getContext('2d'), [...strokes, active.current]);
  }
  function move(e) {
    if (!e.isPrimary || !active.current || active.current.length > 1800) return;
    const p = point(e),
      last = active.current.at(-1);
    if (p[0] === last[0] && p[1] === last[1]) return;
    const g = canvas.current.getContext('2d');
    g.strokeStyle = active.current[0];
    g.beginPath();
    g.moveTo(...last);
    g.lineTo(...p);
    g.stroke();
    active.current.push(p);
  }
  function up(e) {
    if (e.isPrimary && active.current) {
      add([...strokes, active.current]);
      active.current = null;
    }
  }
  return (
    <>
      <div className="mr-row">
        {colours.map(([name, colour], i) => (
          <Action key={name} aria-pressed={i === pen} onClick={() => select(i)}>
            <i style={{ backgroundColor: colour }} />
            {name}
          </Action>
        ))}
      </div>
      <canvas
        width={384}
        height={240}
        ref={canvas}
        className="mr-sketch"
        aria-label="Private sketch on paper"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onLostPointerCapture={up}
        onPointerCancel={up}
      />
      {strokes.length >= 300 && (
        <p>The sheet is full. Keep a copy or undo a stroke to make room.</p>
      )}
      <div className="mr-row">
        <Action disabled={!strokes.length} onClick={() => add(strokes.slice(0, -1))}>
          Undo stroke
        </Action>
        <Action disabled={!strokes.length} onClick={save}>
          Download sketch (.png)
        </Action>
      </div>
    </>
  );
}
export function Desk({
  r,
  story,
  help,
  dispatch,
  home,
  note,
  edit,
  strokes,
  add,
  save,
  saveDrawing,
  sheet,
}) {
  const [which, choose] = useState(null);
  const [mode, set] = useState(sheet);
  const next = nextLine(r);
  const pages = indexWords(r);
  const count = pages
    .filter((i) => written(r, i))
    .reduce((sum, j) => sum + plainWords(script(story, j)[0]).length, 0);
  if (which !== null)
    return (
      <Compose
        key={which}
        {...{ r, story, which, help, choose }}
        leave={() => choose(null)}
        keep={(i) => dispatch('write', i)}
      />
    );
  return (
    <>
      <div className="mr-row">
        {['guide', 'notes', 'sketch'].map((k, i) => (
          <Action key={k} aria-pressed={mode === k} onClick={() => set(k)}>
            {['Keep a line', 'My own words', 'Sketch'][i]}
          </Action>
        ))}
      </div>
      {mode === 'guide' ? (
        <>
          <strong>
            {count} words copied · {pages.filter((i) => written(r, i)).length} of 6 lines
          </strong>
          {next !== null && (
            <Action primary first onClick={() => choose(next)}>
              Write line {next + 1}
            </Action>
          )}
          {pages.length < 6 && (
            <p>
              Each pair of moments gives you a line for this page. You can come back to any of them.
            </p>
          )}
          {pages.map((i) => (
            <section className="mr-inset" key={i}>
              {written(r, i) ? (
                <Pair row={script(story, i)} help={help} />
              ) : (
                <span>{script(story, i)[1]}</span>
              )}
              <Action data-line={i} onClick={() => choose(i)}>
                {written(r, i) ? 'Practise again' : 'Write this line'}
              </Action>
            </section>
          ))}
          <Action onClick={save} disabled={!r.answers.length && !note.trim()}>
            Download evening (.txt)
          </Action>
        </>
      ) : (
        <>
          <p>
            Personal writing and sketches stay in this open room. Keep a local copy before leaving
            or reloading.
          </p>
          {mode === 'notes' ? (
            <>
              <label>
                My own words
                <textarea
                  value={note}
                  dir="auto"
                  rows={6}
                  spellCheck={false}
                  autoComplete="off"
                  maxLength={8000}
                  onChange={(e) => edit(e.target.value)}
                />
              </label>
              <small>
                {note.trim() ? note.trim().split(/\s+/u).length : 0} words · Your writing is
                included in this text file.
              </small>
              <Action onClick={save} disabled={!r.answers.length && !note.trim()}>
                Download evening (.txt)
              </Action>
            </>
          ) : (
            <Sketch strokes={strokes} add={add} save={saveDrawing} />
          )}
        </>
      )}
      <Action first={mode === 'guide' && next === null} onClick={home}>
        Back to Mum
      </Action>
    </>
  );
}
