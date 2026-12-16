import { useState, useEffect, useRef } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { careers, guilds } from './guilds.js';
import {
  key,
  passport,
  restore,
  book,
  stats,
  order,
  update,
  branches,
  backgrounds,
  gear,
  price,
} from './work.js';
import './careers.css';

// Tiny district signs cut into an eight-sided brass seal.
const signs = [
  'M5 13h2v-2h10v2h2v4H5zM8 7h2v3H8zm4-2h2v5h-2z',
  'M11 18V8h2v10zm2-9V6h5v5h-5zm-7 1h5v5H6z',
  'M6 7h12v2H6zm0 8h12v2H6zm1-6h3v6H7zm5 0h2v6h-2zm4 0h1v6h-1z',
  'M5 7h5v1h1v9h-1v-1H5zm14 0h-5v1h-1v9h1v-1h5z',
  'M5 14h14v1h-2v2H7v-2H5zm6-9h2v8h-2zm-1 3v5H6v-2h2V8zm4 0h2v3h2v2h-4z',
  'M5 16h14v2H5zm1-6h2v5H6zm5 0h2v5h-2zm5 0h2v5h-2zM5 9V7h4V5h6v2h4v2z',
];
function Badge({ district }) {
  return (
    <svg viewBox="0 0 24 24" width="82" height="82" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="var(--accent-dark)" d="M5 2h14v3h3v14h-3v3H5v-3H2V5h3z" />
      <path fill="var(--accent)" d="M6 3h12v3h3v12h-3v2H6v-2H3V6h3z" />
      <path fill="var(--surface-frame-deep)" d={signs[district]} />
    </svg>
  );
}
const count = (n, noun) => n + ' ' + noun + (n === 1 ? '' : 's');
function read() {
  try {
    return restore(localStorage.getItem(key));
  } catch {
    return restore(null);
  }
}
export default function Careers({ onClose }) {
  const [state, set] = useState(read),
    [tab, show] = useState('Orders'),
    [spec, choose] = useState(0);
  const [hint, reveal] = useState(false),
    [note, say] = useState(''),
    [failed, warn] = useState(false);
  const panel = useRef(null);
  useEffect(() => {
    panel.current?.focus();
    function close(e) {
      if (e.code === 'Escape') onClose();
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [onClose]);
  function change(type, arg) {
    const next = update(state, type, arg);
    if (next === state) return;
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      warn(false);
    } catch {
      warn(true);
    }
    if (type === 'answer') {
      const after = book(next);
      const gain = Math.min(after.earned, 120) - Math.min(b.earned, 120);
      say(
        after.orders > b.orders
          ? WORDS[arg].tr +
              ' · ' +
              WORDS[arg].en +
              '  /  +' +
              (after.tokens - b.tokens) +
              ' tokens' +
              (gain ? ' · +' + gain + (gain === 1 ? ' point' : ' points') : ' · Master')
          : WORDS[arg].tr + ' means ' + WORDS[arg].en + '. Try again.'
      );
    } else say(type === 'rest' ? 'A fresh shift. Your order is still here.' : '');
  }
  const b = book(state),
    s = stats(state),
    job = careers[state.career],
    request = order(state);
  const available = state.background !== null;
  function switchTab(name) {
    say('');
    show(name);
  }
  return (
    <div
      ref={panel}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Careers"
      className="cr-profile"
    >
      <div className="cr-ledger">
        <header>
          <div className="cr-id">
            <Badge district={job.district} />
            <div>
              <small>
                {job.guild} · Rank {s.level} / 40
              </small>
              <h2>{job.title}</h2>
            </div>
          </div>
          <button onClick={onClose}>Back to story</button>
        </header>
        {failed && <p role="alert">This browser could not save your last action.</p>}
        <div className="cr-controls">
          <select
            aria-label="Choose a trade"
            value={state.career}
            onChange={(e) => {
              change('select', Number(e.target.value));
              switchTab('Orders');
              choose(0);
            }}
          >
            {guilds.map((g, i) => (
              <optgroup key={g} label={g}>
                {careers.map(
                  (c, index) =>
                    c.district === i && (
                      <option value={index} key={c.title}>
                        {c.title}
                        {state.books[index] ? ' · ' + state.books[index].orders : ''}
                      </option>
                    )
                )}
              </optgroup>
            ))}
          </select>
          {available &&
            ['Orders', 'Skills', 'Gear', 'Profile'].map((t) => (
              <button key={t} aria-pressed={t === tab} onClick={() => switchTab(t)}>
                {t}
                {t === 'Skills' ? ' (' + s.spare + ')' : ''}
              </button>
            ))}
        </div>
        {!available ? (
          <section className="cr-start">
            <h3>Where did you learn your trade?</h3>
            <p>
              Choose one background for all {careers.length} trades. You can change jobs whenever
              you like. Your skills and gear stay with each trade.
            </p>
            <div className="cr-cards">
              {backgrounds.map(([name, perk], i) => (
                <button key={name} onClick={() => change('start', i)}>
                  <strong>{name}</strong>
                  <span>{perk}</span>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <div className="cr-columns">
            <section>
              {tab === 'Orders' && (
                <>
                  <small>
                    {job.specs[b.sequence % 3]} · {request.large ? 'Large order' : 'Order'}{' '}
                    {b.orders + 1} · {s.pay * (request.large ? 2 : 1)} tokens
                  </small>
                  <h3>{job.task}</h3>
                  <p>
                    Find the label for <strong>{WORDS[request.right].en}</strong>.
                  </p>
                  {s.energy === 0 ? (
                    <button onClick={() => change('rest')}>Rest and begin another shift</button>
                  ) : (
                    <div className="cr-words">
                      {request.options.map((id) => (
                        <button className="cr-word" key={id} onClick={() => change('answer', id)}>
                          <span lang="ar" dir="rtl">
                            {WORDS[id].ar}
                          </span>
                          {WORDS[id].tr}
                          {hint && <strong>{WORDS[id].en}</strong>}
                        </button>
                      ))}
                    </div>
                  )}
                  <p aria-live="polite">
                    {note || 'Each try costs 1 energy. Fill an order to gain a skill point.'}
                  </p>
                  <button aria-pressed={hint} onClick={() => reveal(!hint)}>
                    {hint ? 'Hide meanings' : 'Show meanings'}
                  </button>
                </>
              )}
              {tab === 'Skills' && (
                <>
                  <small>Choose a specialism · {count(s.spare, 'point')} available</small>
                  <div className="cr-specs">
                    {job.specs.map((sp, i) => (
                      <button key={sp} aria-pressed={i === spec} onClick={() => choose(i)}>
                        {sp}
                      </button>
                    ))}
                  </div>
                  {branches.map(([name, description], i) => {
                    const index = 4 * spec + i,
                      rank = b.ranks[index];
                    return (
                      <div key={name} className="cr-branch">
                        <div>
                          <strong>{name}</strong> · {description}
                          <div className="cr-nodes">
                            {Array.from({ length: 10 }, (_, i) => (
                              <i key={i} className={rank > i ? 'filled' : ''} />
                            ))}
                          </div>
                        </div>
                        <button
                          disabled={rank >= 10 || !s.spare}
                          aria-label={'Train ' + name}
                          onClick={() => change('train', index)}
                        >
                          {rank}/10 +
                        </button>
                      </div>
                    );
                  })}
                  <p>
                    All skills help this trade. Every four steps in {job.specs[spec]} add 1 token to
                    matching orders.
                  </p>
                  <button disabled={!b.ranks.some(Boolean)} onClick={() => change('respec')}>
                    Refund all {job.title.toLowerCase()} skills
                  </button>
                </>
              )}
              {tab === 'Profile' && (
                <>
                  <small>
                    Trade passport ·{' '}
                    {count(
                      Object.values(state.books).reduce((sum, x) => sum + x.orders, 0),
                      'order'
                    )}
                  </small>
                  <h3>District seals</h3>
                  <p>
                    Earn a rank every 3 skill points. At rank 10, your trade adds 1 energy to every
                    job in its district.
                  </p>
                  <div className="cr-stamps">
                    {passport(state).map(({ district, orders, trained, bonus }, i) => (
                      <div className={orders ? 'cr-stamp active' : 'cr-stamp'} key={district}>
                        <Badge district={i} />
                        <div>
                          <strong>{district}</strong>
                          <br />
                          {count(trained, 'trade')} · {count(orders, 'order')}
                          <br />+{bonus} energy
                        </div>
                      </div>
                    ))}
                  </div>
                  <p>
                    {job.title} · {Math.min(b.earned, 120)} / 120 skill points · +{s.district}{' '}
                    district energy
                  </p>
                  <progress value={Math.min(b.earned, 120)} max="120" />
                </>
              )}
              {tab === 'Gear' && (
                <>
                  <small>Trade tools · Permanent upgrades</small>
                  <h3>{job.guild} supplies</h3>
                  {gear.map(([name, perk], i) => {
                    const max = i === 2 ? 1 : 5;
                    return (
                      <div key={name} className="cr-branch">
                        <div>
                          <strong>
                            {name} · {b.gear[i]} / {max}
                          </strong>
                          <br />
                          {perk}
                        </div>
                        <button
                          onClick={() => change('buy', i)}
                          disabled={b.gear[i] === max || b.tokens < price(b, i)}
                        >
                          {b.gear[i] === max ? 'Fitted' : price(b, i) + ' tokens'}
                        </button>
                      </div>
                    );
                  })}
                  <p>Use the tokens you earn here. Story coins stay in your pocket.</p>
                </>
              )}
            </section>
            <aside>
              <small>Your background</small>
              <h3>{backgrounds[state.background][0]}</h3>
              <p>{backgrounds[state.background][1]}.</p>
              <hr />
              <strong>
                {count(b.tokens, 'token')} · {count(b.orders, 'order')}
              </strong>
              <p>
                Energy · {s.energy} / {s.cap}
                <progress value={s.energy} max={s.cap} />
              </p>
              <p>
                Study · {b.study} / 100 (+{s.practice})<progress value={b.study} max="100" />
              </p>
              <p>
                Rest · {b.rest} / 100 (+{s.recovery})<progress value={b.rest} max="100" />
              </p>
              <small>At 100 marks, study gives 1 skill point and rest restores 2 energy.</small>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
