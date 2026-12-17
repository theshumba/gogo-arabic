import { useRef, useState } from 'react';
import { units, spots, keysFor, append, attempt } from './writing.js';

export function Btn({ main, first, children, ...rest }) {
  return (
    <button
      type="button"
      data-nav
      data-nav-first={first || undefined}
      className={main ? 'hb-go' : undefined}
      {...rest}
    >
      {children}
    </button>
  );
}
export function Ar({ children, ...rest }) {
  return (
    <bdi lang="ar" dir="rtl" {...rest}>
      {children}
    </bdi>
  );
}
export function Card({ w, meaning = true, lesson }) {
  const highlights = lesson ? spots(lesson, w.ar) : [];
  const runs = [];
  for (const [i, piece] of units(w.ar).entries()) {
    const active = highlights.includes(i);
    if (runs.at(-1)?.active === active) runs.at(-1).text += piece;
    else runs.push({ active, text: piece });
  }
  const core = runs.map(({ active, text }, i) =>
    active ? (
      <span className="hb-spot" key={i}>
        {text}
      </span>
    ) : (
      text
    )
  );
  return (
    <>
      <Ar>{core}</Ar>
      {meaning && (
        <small>
          {w.tr} · {w.en}
        </small>
      )}
    </>
  );
}

// Private scratchpad. Never serialised or sent anywhere, and recognition
// is not guessed from a stroke count. Confirm the exact text underneath.
function Pad({ w, revealModel }) {
  const paper = useRef(null),
    history = useRef([]),
    stroke = useRef(null);
  const [visible, set] = useState(false);
  function point(e) {
    const r = paper.current.getBoundingClientRect();
    return [((e.clientX - r.left) * 640) / r.width, ((e.clientY - r.top) * 196) / r.height];
  }
  function draw(c, a, b) {
    c.strokeStyle = getComputedStyle(paper.current).color;
    c.beginPath();
    c.lineCap = 'round';
    c.lineWidth = 5;
    c.moveTo(...a);
    c.lineTo(...b);
    c.stroke();
  }
  function start(e) {
    if (stroke.current || history.current.length >= 120) return;
    const a = point(e);
    e.currentTarget.setPointerCapture(e.pointerId);
    stroke.current = { id: e.pointerId, points: [a] };
    history.current.push(stroke.current.points);
    draw(paper.current.getContext('2d'), a, [a[0] + 0.1, a[1]]);
  }
  function move(e) {
    if (stroke.current?.id !== e.pointerId) return;
    const row = stroke.current.points;
    if (row.length > 1200) return;
    const b = point(e);
    draw(paper.current.getContext('2d'), row.at(-1), b);
    row.push(b);
  }
  function redraw(all) {
    const c = paper.current.getContext('2d');
    c.clearRect(0, 0, 640, 196);
    stroke.current = null;
    if (all) history.current = [];
    else history.current.pop();
    for (const line of history.current) {
      const f = line[0];
      draw(c, f, [f[0] + 0.1, f[1]]);
      for (let j = 1; j < line.length; j++) draw(c, line[j - 1], line[j]);
    }
  }
  return (
    <div className="hb-stack">
      <p>
        Draw right to left. Only the letters you enter below are checked. Ink stays here until you
        leave this task.
      </p>
      <div className="hb-paper">
        {visible && <Ar>{w.ar}</Ar>}
        <canvas
          width={640}
          height={196}
          data-paper
          ref={paper}
          onPointerDown={start}
          onPointerMove={move}
          onLostPointerCapture={(e) => {
            if (stroke.current?.id === e.pointerId) stroke.current = null;
          }}
          aria-label="Private handwriting practice"
        />
      </div>
      <div className="hb-bar">
        <Btn onClick={() => redraw(false)}>Undo stroke</Btn>
        <Btn onClick={() => redraw(true)}>Wipe</Btn>
        <Btn
          aria-pressed={visible}
          onClick={() => {
            set(!visible);
            revealModel();
          }}
        >
          Compare
        </Btn>
      </div>
    </div>
  );
}

export function Write({ l, w, finish, mode, children, first }) {
  const [letters, put] = useState(''),
    [hint, set] = useState(''),
    [peek, show] = useState(mode === 'Copy'),
    [drawing, reveal] = useState(false);
  const [helped, help] = useState(false);
  const { keys, accents } = keysFor(l, w),
    copy = mode === 'Copy';
  function update(s) {
    put(s);
    set('');
  }
  function check() {
    const { ok, feedback } = attempt(l, w, letters);
    if (!ok) set(feedback);
    else finish(helped);
  }
  return (
    <div className="hb-stack">
      {children}
      {peek && (
        <div className="hb-model">
          <Card w={w} lesson={l} />
        </div>
      )}
      <div className="hb-bar">
        <Btn
          data-peek
          aria-expanded={peek}
          onClick={() => {
            show(!peek);
            help(true);
          }}
        >
          {peek ? 'Cover the word' : copy ? 'Check the copy' : 'See the word'}
        </Btn>
        <Btn
          aria-expanded={drawing}
          data-draw
          onClick={() => {
            reveal(!drawing);
          }}
        >
          {drawing ? 'Fold practice paper' : 'Try by hand'}
        </Btn>
      </div>
      <div hidden={!drawing}>
        <Pad w={w} revealModel={() => help(true)} />
      </div>
      <p>
        {l.marks
          ? 'Add each mark just after its letter. Write all the marks.'
          : 'Tap letters or type in Arabic. Short marks are optional.'}
      </p>
      <div className="hb-ink">
        <input
          value={letters}
          type="text"
          dir="rtl"
          lang="ar"
          aria-label="Your Arabic word"
          onChange={(e) => update(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
              e.preventDefault();
              check();
            }
          }}
          maxLength={36}
          autoCapitalize="off"
          autoComplete="off"
          spellCheck={false}
        />
        <Btn disabled={!letters} onClick={() => update(letters.slice(0, -1))}>
          Undo
        </Btn>
      </div>
      <div className="hb-bank" dir="rtl">
        {keys.map((c, i) => (
          <Btn key={c} first={first && !i} data-tile={c} onClick={() => update(append(letters, c))}>
            <Ar>{c}</Ar>
          </Btn>
        ))}
      </div>
      {accents.length > 0 && (
        <div className="hb-bank" dir="rtl">
          {accents.map((c) => (
            <Btn data-tile={c} key={c} onClick={() => update(append(letters, c))}>
              <Ar>◌{c}</Ar>
            </Btn>
          ))}
        </div>
      )}
      <div role="status">{hint}</div>
      <div className="hb-bar">
        <Btn data-check main onClick={check}>
          {mode === 'Deliver' ? 'Send the slip' : 'Check my word'}
        </Btn>
        {letters && <Btn onClick={() => update('')}>Start over</Btn>}
      </div>
    </div>
  );
}
