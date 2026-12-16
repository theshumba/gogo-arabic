import { useRef, useEffect, useState } from 'react';
import { origins, skills, perks } from '../profile.js';
import { CardWord } from '../delivery.jsx';
import { merchantWord, region, waypoints } from '../quays.js';
import { cards, silks } from './patterns.js';
import { visits } from './friends.js';
import { makers } from './makers.js';
import { threadChoice } from './book.js';
import { Room, Reading, Ruler } from './Shuttles.jsx';
import {
  project,
  sew,
  order,
  progress,
  pattern,
  nextPull,
  advanced,
  suit,
  target,
  master,
  mechanisms,
  cue,
} from './loom.js';
import './loom.css';

const skill = (id, branch) => origins[id][branch ? 'secondary' : 'primary'];
const name = (id, branch) => skills[skill(id, branch)];
const bonus = (id, branch) => '+1 ' + name(id, branch);
export function Wearing({ p, open }) {
  const extra = threadChoice(p);
  if (!extra) return null;
  const { id, branch } = extra;
  return (
    <div className="wc-thread-wearing">
      <b>
        {cards[id].name} · {bonus(id, branch)}
      </b>
      <small>
        {makers[id].name} taught you this stitch. {perks[skill(id, branch)]}
      </small>
      {open && <button onClick={() => open(id)}>View pattern</button>}
    </div>
  );
}
function Catalogue({ p, id, go }) {
  const book = p.sewing;
  return (
    <div className="wc-thread-switch">
      <button onClick={() => go((id + 23) % 24)} aria-label="Previous pattern">
        ‹
      </button>
      <select aria-label="Choose a pattern" value={id} onChange={(e) => go(+e.target.value)}>
        {waypoints.map((d) => (
          <optgroup key={d.i} label={d.title}>
            {d.people.map((i) => {
              const record = book.records[i];
              return (
                <option key={i} value={i}>
                  {cards[i].name} · {origins[i].name}
                  {record ? (record.best.every(Boolean) ? ' · double' : ' · sewn') : ''}
                </option>
              );
            })}
          </optgroup>
        ))}
      </select>
      <button onClick={() => go((id + 1) % 24)} aria-label="Next pattern">
        ›
      </button>
    </div>
  );
}
function Selection({ p, id, begin, pick, apply, harbour, delivery, branch }) {
  const maker = makers[id],
    record = p.sewing.records[id],
    has = !!record?.best[branch],
    both = record?.best.every(Boolean);
  const next = record ? 1 - record.first : null;
  return (
    <>
      <div className="wc-line">
        <h2>
          {maker.name} · {origins[id].name}
        </h2>
      </div>
      {record ? (
        <div className="wc-thread-replies">
          {both && (
            <div className="wc-line">
              {maker.jobs.map((_, k) => (
                <button key={k} aria-pressed={branch === k} onClick={() => pick(k)}>
                  {record.first === k ? 'Front' : 'Reverse'} · {bonus(id, k)}
                </button>
              ))}
            </div>
          )}
          <p>{maker.jobs[branch].reply}</p>
          <small>
            {maker.jobs[branch].task} · Best {record.best[branch]}{' '}
            {record.best[branch] === 1 ? 'pull' : 'pulls'}
            {record.clean[branch] ? ' · Woven unaided' : ''}
          </small>
          <p>
            <b>{bonus(id, branch)} on deliveries</b> · {perks[skill(id, branch)]}
          </p>
          <div className="wc-line">
            <button className="wc-main" data-task="" onClick={() => apply(false)}>
              Try this hem
            </button>
            <button onClick={() => apply(true)}>Try the full look</button>
          </div>
          <small>
            The full look includes a head wrap, drape, keepsake and greeting. It keeps your supports
            and personal colours.
          </small>
          {!both && (
            <div className="wc-thread-next">
              <b>Return favour · {bonus(id, next)}</b>
              <p>{maker.jobs[next].task}</p>
              {advanced(p, id) ? (
                <button onClick={() => begin(next)}>Weave the reverse</button>
              ) : (
                <>
                  <small>
                    Unlock the reverse with either of these routes for {origins[id].name}.
                  </small>
                  <div className="wc-line">
                    <button onClick={() => delivery(id)}>Short delivery</button>
                    <button onClick={() => harbour(id)}>Harbour order</button>
                  </div>
                </>
              )}
            </div>
          )}
          {p.work.seals & (1 << id) ? (
            <details>
              <summary>{maker.name} signed this pattern</summary>
              <p>{visits[id]}</p>
            </details>
          ) : (
            <p>
              Wear this hem and greet {maker.name} at the {origins[id].name} stall in Harbour to
              collect a signature.
            </p>
          )}
          {has && (
            <details>
              <summary>Read the request and labels again</summary>
              <p>{maker.story}</p>
              {order({ id, branch }).map((word) => (
                <CardWord id={word} key={word} />
              ))}
              <button onClick={() => begin(branch)}>Replay this side</button>
            </details>
          )}
        </div>
      ) : (
        <>
          <p>{maker.story}</p>
          <h3>What will you make?</h3>
          <div className="wc-options wc-thread-jobs">
            {maker.jobs.map((job, k) => (
              <button key={job.task} data-task={k === 0 ? '' : undefined} onClick={() => begin(k)}>
                {job.task}
                <small>
                  {bonus(id, k)} · {perks[skill(id, k)]}
                </small>
              </button>
            ))}
          </div>
          <small>
            Read three labels. Slide each row to match the cloth. Your first choice sets the front
            of the hem.
          </small>
        </>
      )}
    </>
  );
}
function Sample({ id }) {
  const preview = useRef();
  useEffect(() => {
    const g = preview.current.getContext('2d');
    const palette = silks[makers[id].spool];
    for (const [y, row] of cards[id].rows.entries())
      for (let x = 0; x < 9; x++) {
        g.fillStyle = palette[+row[x] + 1];
        g.fillRect(x, y, 1, 1);
      }
  }, [id]);
  return <canvas ref={preview} aria-hidden="true" className="wc-mini-hem" width={9} height={5} />;
}
function Book({ book, id, go, seals }) {
  const rank = progress(book);
  const index = useRef(null);
  return (
    <details ref={index} className="wc-thread-notes">
      <summary>
        {rank.rank} · {rank.total} / 24 hems · {rank.pairs} reversible
      </summary>
      <p>
        {rank.next
          ? 'Make ' +
            (rank.next[0] - rank.total - rank.pairs) +
            (rank.next[0] - rank.total - rank.pairs === 1
              ? ' more side to become '
              : ' more sides to become ') +
            rank.next[1] +
            '.'
          : 'All 48 sides complete.'}{' '}
        {rank.clean} woven without a guide or second guesses.
      </p>
      <p>{makers.filter((_, i) => seals & (1 << i)).length} / 24 signatures at harbour stalls.</p>
      <div className="wc-thread-index">
        {cards.map((card, k) => {
          const r = book.records[k];
          return (
            <button
              key={k}
              aria-pressed={id === k}
              onClick={() => {
                go(k);
                index.current.open = false;
                const selector = index.current.closest('.wc-loom').querySelector('select');
                selector?.focus({ preventScroll: true });
                selector?.scrollIntoView?.({ block: 'nearest' });
              }}
            >
              <Sample id={k} />
              {card.name}
              <small>
                {makers[k].name} · {!!(seals & (1 << k)) && 'Signed · '}{' '}
                {r ? (r.best.every(Boolean) ? 'Double cloth' : 'One side') : 'Visit'}
              </small>
            </button>
          );
        })}
      </div>
    </details>
  );
}
export default function Loom({ p, first, save, edit, harbour, delivery, fit }) {
  const book = p.sewing,
    a = book.active;
  const [current, select] = useState(
    a?.id ?? first ?? (p.fit.signature ? p.fit.signature - 1 : p.origin)
  );
  const [picked, pick] = useState(null),
    [selected, choose] = useState(null),
    [confirm, ask] = useState(false);
  const [complete, finish] = useState(false),
    [dye, tint] = useState(null);
  const id = a?.id ?? current,
    maker = makers[id],
    record = book.records[id];
  const wearing = p.fit.signature === id + 1;
  const branch =
    a?.branch ??
    picked ??
    (wearing && p.fit.reverse && record?.best.every(Boolean)
      ? 1 - record.first
      : (record?.first ?? 0));
  const reverse = record && record.first !== branch ? 1 : 0;
  const cloth = a ? target(a) : suit(id, reverse, dye ?? (wearing ? p.fit.spool : maker.spool));
  const board = a?.labels === 3 ? pattern(a) : null;
  const row = board && !board.full ? (selected ?? nextPull(a).row) : undefined;
  const orderList = a ? order(a) : [];
  const preview = { ...p.fit, ...cloth, tools: p.kit, stance: 0, idle: 1 };
  const request = useRef(null);
  useEffect(() => {
    if (a?.labels === 0 || complete) request.current?.scrollIntoView?.({ block: 'nearest' });
  }, [a?.labels, complete]);
  function send(event) {
    return save(sew(book, event));
  }
  function go(n) {
    select(n);
    pick(null);
    finish(false);
    tint(null);
    ask(false);
  }
  function begin(k) {
    const next = project(p, id, k, cloth.spool);
    if (next !== book && save(next)) {
      choose(null);
      ask(false);
      finish(false);
      tint(null);
    }
  }
  function move(k, dir) {
    if (send({ type: 'pull', row: k, move: dir })) choose(k);
  }
  function bind() {
    const next = sew(book, { type: 'bind' });
    if (next !== book && save(next)) {
      pick(branch);
      finish(true);
      tint(cloth.spool);
      ask(false);
    }
  }
  function apply(all) {
    edit({
      ...cloth,
      ...(all
        ? {
            wrap: 1 + (id % 6),
            mantle: 1 + Math.floor(id / 4),
            carry: maker.carry,
            gesture: 20,
            idle: 11,
            stance: 0,
          }
        : {}),
    });
    fit(all);
  }
  return (
    <section className="wc-loom">
      <div className="wc-loom-main">
        <div>
          {a ? (
            <div className="wc-line">
              <h2>
                {cards[id].name} · {master(a) ? 'Reverse' : 'Front'}
              </h2>
              <small>Saved as you weave</small>
            </div>
          ) : (
            <Catalogue {...{ p, id, go }} />
          )}
          <Room fit={preview} project={cloth} {...{ row, board, choose, move }} />
          {!a && (
            <div className="wc-thread-dyes">
              {silks.map(([label, bg, fg, mid], i) => (
                <button
                  key={label}
                  aria-label={label + ' silk'}
                  aria-pressed={cloth.spool === i}
                  onClick={() => tint(i)}
                >
                  <i style={{ '--base-thread': bg, '--lit-thread': fg, '--mid-thread': mid }} />
                </button>
              ))}
            </div>
          )}
          {board && <Ruler {...{ a, row, board, choose, move, send, bind }} />}
          {!a && (
            <>
              <div className="wc-line">
                <CardWord id={merchantWord(id)} />
                <small>{silks[cloth.spool][0]} · Preview</small>
              </div>
              <small>
                {waypoints[region(id)].title} · {id === p.origin ? 'Your community. ' : ''}
                {id === p.origin && origins[id].story}
              </small>
            </>
          )}
        </div>
        <div ref={request} className="wc-thread-request">
          {a ? (
            <>
              <h3>
                {maker.name} · {maker.jobs[branch].task}
              </h3>
              {board ? (
                <>
                  <p>
                    {master(a) ? (
                      <>
                        <b>{mechanisms[region(id)][0]}</b> · {mechanisms[region(id)][1]} Work from
                        the top down.
                      </>
                    ) : (
                      'Match the small pattern above the frame. A green tick below the cloth marks each matching row.'
                    )}
                  </p>
                  {master(a) && !board.full && <p aria-live="polite">{cue(a, row)}</p>}
                  <small>
                    Drag across a row or tap its arrows. On a keyboard, focus the cloth and use up
                    or down to select, left or right to slide.
                  </small>
                </>
              ) : (
                <Reading {...{ a, send }} />
              )}
              {a.labels > 0 && (
                <div className="wc-thread-picked">
                  <b>Labels gathered</b>
                  {orderList.slice(0, a.labels).map((word) => (
                    <CardWord key={word} id={word} />
                  ))}
                </div>
              )}
              {confirm ? (
                <div className="wc-thread-next">
                  <p>
                    Return this request? This side will start again. Completed hems stay in your
                    notebook.
                  </p>
                  <div className="wc-line">
                    <button
                      onClick={() => {
                        if (send({ type: 'return' })) go(id);
                      }}
                    >
                      Return request
                    </button>
                    <button onClick={() => ask(false)}>Keep weaving</button>
                  </div>
                </div>
              ) : (
                <button onClick={() => ask(true)}>Set aside</button>
              )}
            </>
          ) : (
            <>
              {complete && (
                <p className="wc-message" role="status">
                  {cards[id].name} saved. Choose a silk and try it on.
                </p>
              )}
              <Selection {...{ p, id, begin, pick, apply, harbour, delivery, branch }} />
            </>
          )}
        </div>
      </div>
      {!a && <Book {...{ book, id, go }} seals={p.work.seals} />}
    </section>
  );
}
