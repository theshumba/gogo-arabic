import { useLayoutEffect, useState, useRef } from 'react';
import { Action, Pair } from './Line.jsx';
import { loom, spoolAt, dayAt, yarns } from './loom.js';

function Cloth({ game, rows, yarn, choose, jump }) {
  const view = useRef(null);
  useLayoutEffect(() => {
    const g = view.current.getContext?.('2d');
    if (g) loom(g, { rows, yarn });
  }, [rows, yarn]);
  function tap(e) {
    if (e.button !== 0) return;
    const b = view.current.getBoundingClientRect();
    const x = (320 * (e.clientX - b.left)) / b.width,
      y = (224 * (e.clientY - b.top)) / b.height;
    const next = spoolAt(x, y);
    if (next >= 0) choose?.(next);
    else if (jump && dayAt(x, y) >= 0) jump(dayAt(x, y));
  }
  const names = rows
    .map(([y, m]) => game.yarns[y][1] + ' ' + game.motifs[m][1].toLowerCase())
    .join(', ');
  return (
    <canvas
      ref={view}
      className="mr-mill"
      data-beam="off"
      data-loom={rows.length}
      width="320"
      height="224"
      role="img"
      aria-label={
        'The loom, ' +
        (rows.length ? 'bottom to top · ' + names : 'empty') +
        '. ' +
        (yarn >= 0 ? game.yarns[yarn][1] + ' wool selected.' : '')
      }
      onPointerUp={tap}
    />
  );
}
function Controls({ game, help, picked, change }) {
  const select = (group, i) => {
    const next = picked.slice();
    next[group] = i;
    change(next);
  };
  return (
    <>
      {[game.yarns, game.motifs].map((options, j) => (
        <div className="mr-route" key={j}>
          <strong>{j ? 'Pattern' : 'Wool'}</strong>
          <div className="mr-pans">
            {options.map((row, i) => (
              <Action
                key={i}
                data-weave={j + '-' + i}
                first={!i && !j}
                aria-pressed={picked[j] === i}
                onClick={() => select(j, i)}
              >
                {!j && <i style={{ backgroundColor: yarns[i][0] }} aria-hidden="true" />}
                <Pair row={row} help={help} />
              </Action>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
const lines = (game) => game.rounds.map(([, goal]) => goal);
export function Weave({ game, at, help, go }) {
  const [cue, goal, hints] = game.rounds[at];
  const [picked, select] = useState([0, -1]),
    [feedback, tell] = useState(''),
    [remove, undo] = useState(at === 4);
  const rows = lines(game).slice(0, at);
  if (remove) rows.push([0, 1]);
  const preview = !remove && picked[1] >= 0;
  if (preview) rows.push(picked);
  function change(next) {
    tell('');
    select(next);
  }
  function submit() {
    if (remove) {
      tell('Lift the extra red steps before you weave the next row.');
      return;
    }
    if (picked[0] !== goal[0]) tell(hints[0]);
    else if (picked[1] !== goal[1]) tell(hints[1]);
    else go();
  }
  return (
    <div className="mr-route">
      <Pair row={cue} help={help} />
      <Cloth
        game={game}
        rows={rows}
        yarn={picked[0]}
        choose={remove ? null : (v) => change([v, picked[1]])}
      />
      {remove ? (
        <Action
          data-unweave={0}
          first
          onClick={() => {
            undo(false);
            tell('');
          }}
        >
          Take out the red steps
        </Action>
      ) : (
        <>
          <small aria-live="polite">
            {preview
              ? 'Preview · day ' +
                (at + 1) +
                ' · ' +
                game.yarns[picked[0]][1] +
                ' · ' +
                game.motifs[picked[1]][1]
              : 'Choose the pattern to see the next stripe.'}
          </small>
          <Controls {...{ game, help, picked, change }} />
        </>
      )}
      <Action primary data-send={0} disabled={remove} onClick={submit}>
        {game.challenge}
      </Action>
      {feedback && (
        <div role="status" className="mr-inset">
          {feedback}
        </div>
      )}
    </div>
  );
}
function download(rows) {
  const sheet = document.createElement('canvas');
  sheet.width = 320;
  sheet.height = 224;
  const context = sheet.getContext('2d');
  loom(context, { rows, yarn: -1 });
  const print = document.createElement('canvas');
  print.width = 960;
  print.height = 672;
  const g = print.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(sheet, 0, 0, 960, 672);
  const link = document.createElement('a');
  link.href = print.toDataURL('image/png');
  link.download = 'six-days-at-camp.png';
  link.click();
}
export function Studio({ game, help }) {
  const [active, set] = useState(false),
    [day, jump] = useState(0),
    [rows, put] = useState(() => lines(game));
  const [history, remember] = useState([]),
    [feedback, tell] = useState('');
  const current = rows[day];
  function change(next) {
    if (next.every((v, i) => v === current[i])) return;
    remember([...history.slice(-29), { day, value: current }]);
    put(rows.map((p, j) => (j === day ? next : p)));
    tell('');
  }
  function back() {
    const { day: i, value } = history.at(-1);
    jump(i);
    put(rows.map((p, j) => (j === i ? value : p)));
    remember(history.slice(0, -1));
    tell('');
  }
  function save() {
    try {
      download(rows);
      tell('If the download opened, look for six-days-at-camp.png.');
    } catch {
      tell(
        'The download didn’t open. Stay here and take a screenshot of the loom to keep your cloth.'
      );
    }
  }
  return (
    <div className="mr-route">
      <Cloth
        game={game}
        rows={active ? rows : lines(game)}
        yarn={active ? current[0] : -1}
        jump={active ? jump : null}
        choose={active ? (v) => change([v, current[1]]) : null}
      />
      <Action
        data-own-strip
        first={!active}
        primary={!active}
        aria-pressed={active}
        onClick={() => {
          set(!active);
          tell('');
        }}
      >
        {active
          ? 'Compare with Mum’s strip'
          : history.length
            ? 'Return to my strip'
            : 'Design my own strip'}
      </Action>
      {active && (
        <>
          <p>
            Tap any stripe, or choose a day. Change its wool and pattern. Download your picture
            before you leave the loom or play again. It is only here for this visit.
          </p>
          <div className="mr-row" aria-label="Days from bottom to top">
            {rows.map((r, i) => (
              <Action key={i} data-day={i} aria-pressed={day === i} onClick={() => jump(i)}>
                {i + 1}
              </Action>
            ))}
          </div>
          <strong aria-live="polite">
            Day {day + 1} · {game.yarns[current[0]][1]} · {game.motifs[current[1]][1]}
          </strong>
          <div className="mr-row">
            <Action data-undo-weave disabled={!history.length} onClick={back}>
              Undo edit
            </Action>
            <Action primary onClick={save}>
              Download my strip (.png)
            </Action>
          </div>
          {feedback && <p role="status">{feedback}</p>}
          <Controls game={game} help={help} picked={current} change={change} />
        </>
      )}
    </div>
  );
}
