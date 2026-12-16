import { Invitation } from './RequestDesk.jsx';
import Workshop from './Workshop.jsx';
import { useMenuPad } from '../vault/deckInput.js';
import { useState, useRef, useEffect } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { playWord, quiet, stopWord } from '../shell/sound.js';
import { guilds } from './guilds.js';
import { ExhibitLink } from './Exhibition.jsx';
import { districtReport } from './district.js';
import { jobs } from './occupations.js';
import { key, restore, book, stats, order, update, backgrounds } from './work.js';
import { station } from './fieldwork.js';
import { readPractice, practiceEvent } from './links.js';
import { domains, entitlement, endorsement } from './practice.js';
import { Practice, Record, Skills, Gear } from './Training.jsx';
import { Fieldwork, Powers } from './Puzzle.jsx';
import { Atelier, Meter, count } from './Atelier.jsx';
import './careers.css';

const pages = ['Orders', 'Workshop', 'Commissions', 'Skills', 'Gear', 'Practice', 'Profile'];
const sections = [...pages, 'Projects', 'Exhibitions'];
const unsaved = 'Storage unavailable. You can play, but these changes will not be saved.';
function openBook() {
  try {
    const raw = localStorage.getItem(key);
    return { raw, state: restore(raw), warning: '' };
  } catch {
    return { raw: null, state: restore(null), warning: unsaved };
  }
}

function TradePicker({ state, select }) {
  return (
    <select
      aria-label="Choose a trade"
      value={state.career}
      onChange={(e) => select(+e.target.value)}
    >
      {guilds.map((g, i) => (
        <optgroup key={g} label={g}>
          {jobs
            .filter((job) => job.district === i)
            .map((j) => {
              const learned = state.books[j.index];
              return (
                <option value={j.index} key={j.title}>
                  {j.title}
                  {learned ? ' · Rank ' + Math.min(40, 1 + Math.floor(learned.earned / 3)) : ''}
                </option>
              );
            })}
        </optgroup>
      ))}
    </select>
  );
}

function Introduction({ state, job, b, act, select }) {
  return (
    <section className="cr-columns cr-opening">
      <div className="cr-stack">
        <Atelier {...{ job, b, state }} />
        <TradePicker {...{ state, select }} />
        <strong>{job.role}</strong>
        <p>{job.specs.join(' · ')}</p>
      </div>
      <div className="cr-stack">
        <h3>Where did you learn your trade?</h3>
        <p>
          Choose one background for all {jobs.length} trades. You can move between jobs and keep
          your skills, tools and work in progress.
        </p>
        <div className="cr-two cr-backgrounds">
          {backgrounds.map(([name, perk], i) => (
            <button key={name} onClick={() => act('start', i)}>
              <strong>{name}</strong>
              <span>{perk}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
function Orders({ state, b, s, job, act, notice, go }) {
  const req = order(state);
  const [hint, reveal] = useState(false),
    [missing, report] = useState(null);
  const target = WORDS[req.right];
  return (
    <div className="cr-stack">
      <small>
        {job.specs[b.sequence % 3]} · {req.large ? 'Large order' : 'Order'} {b.orders + 1} ·{' '}
        {s.pay * (req.large ? 2 : 1)} tokens
      </small>
      <h3>{job.task}</h3>
      <div className="cr-row cr-ends">
        <p>
          Find the label for <strong>{target.en}</strong>.
        </p>
        {!quiet() &&
          (missing === req.right ? (
            <small>Text only</small>
          ) : (
            <button
              onClick={async () => {
                if (!(await playWord(req.right, target.ar))) report(req.right);
              }}
            >
              Hear word
            </button>
          ))}
      </div>
      {s.energy === 0 ? (
        <button className="cr-primary" onClick={() => act('rest')}>
          Rest and begin another shift
        </button>
      ) : (
        <div className="cr-two cr-words">
          {req.options.map((id) => (
            <button
              key={id}
              className="cr-word"
              onClick={() => {
                stopWord();
                act('answer', id);
              }}
            >
              <span lang="ar" dir="rtl">
                {WORDS[id].ar}
              </span>
              {WORDS[id].tr}
              {hint && <strong>{WORDS[id].en}</strong>}
            </button>
          ))}
        </div>
      )}
      <p role="status">
        {notice ||
          'Every try costs 1 energy. Correct labels earn trade tokens, career XP and ' +
            job.resource.toLowerCase() +
            '.'}
      </p>
      <div className="cr-row cr-ends">
        <button aria-pressed={hint} onClick={() => reveal(!hint)}>
          {hint ? 'Hide meanings' : 'Show meanings'}
        </button>
        <button className="cr-primary" onClick={() => go('Commissions')}>
          Take a commission
        </button>
        <button onClick={() => go('Workshop')}>Enter workshop</button>
      </div>
      <Invitation {...{ state, act, go }} />
    </div>
  );
}

function Side({ state, b, s, job, station, tab, act, units, go, select, receipt }) {
  const { info } = station;
  const zone = info.studied;
  const [activity, , effect] = domains[zone];
  const available = entitlement(state, zone, units[zone]);
  const active = endorsement(b, b.focus);
  const project = districtReport(state, job.district);
  return (
    <aside className="cr-stack">
      <Atelier {...{ job, b, state }} />
      <div className="cr-stack cr-side">
        <strong>{job.role}</strong>
        <div className="cr-two cr-desktop">
          <Meter name="Energy" max={s.cap} value={s.energy} />
          <Meter name={job.resource} max={info.cap} value={info.power} />
        </div>
        {tab === 'Commissions' && !receipt ? (
          <div className="cr-desktop">
            <Powers {...{ station, act, s }} />
          </div>
        ) : (
          <>
            {tab === 'Orders' && (
              <>
                <Meter name={'Study · +' + s.practice} value={b.study} max={100} />
                <Meter name={'Rest · +' + s.recovery} value={b.rest} max={100} />
                <small>At 100 marks, study gives 1 career XP and rest restores 2 energy.</small>
              </>
            )}
            {tab !== 'Orders' && (
              <>
                <strong>{backgrounds[state.background][0]}</strong>
                <small>{backgrounds[state.background][1]}.</small>
              </>
            )}
            <div className="cr-row cr-ends">
              <span>
                {activity} · +{active} {effect}
              </span>
              {tab !== 'Practice' && available > 0 && (
                <button onClick={() => go('Practice')}>{available} XP available</button>
              )}
            </div>
          </>
        )}
        <details>
          <summary>Partner · {job.partner}</summary>
          <p>
            {info.joined
              ? 'Working together adds one token and an extra move for gold.'
              : 'Earn 3 career XP as a ' +
                job.partner.toLowerCase() +
                ' to add 1 token and an extra move for gold.'}
          </p>
          <button onClick={() => select(job.partnerId)}>Visit {job.partner}</button>
        </details>
        {tab !== 'Projects' && (
          <button onClick={() => go('Projects')}>
            {project.title} · {project.total}/7
          </button>
        )}
        {tab !== 'Exhibitions' && <ExhibitLink {...{ state, job, b, go }} />}
      </div>
    </aside>
  );
}

export default function Careers({ onClose, entry, onSection, onActivity }) {
  const [loaded] = useState(openBook);
  const [state, set] = useState(loaded.state),
    [warning, warn] = useState(loaded.warning);
  const practiceSection =
    typeof entry === 'string' && entry.startsWith('Practice ') ? entry.slice(9) : undefined;
  const openDomain = Object.hasOwn(domains, practiceSection) ? practiceSection : null;
  const [tab, show] = useState(
      openDomain ? 'Practice' : sections.includes(entry) ? entry : 'Orders'
    ),
    [notice, say] = useState(''),
    [receipt, sign] = useState(null);
  const [units, countUses] = useState(() => readPractice());
  const panel = useRef(null),
    current = useRef(loaded.state),
    saved = useRef(loaded.raw);
  const b = book(state),
    s = stats(state),
    job = jobs[state.career];
  const work = station(state, b);
  useEffect(() => {
    panel.current?.focus();
    function back(e) {
      if (e.code === 'Escape' && !e.repeat) onClose();
    }
    function refresh() {
      countUses(readPractice());
    }
    window.addEventListener('keydown', back);
    window.addEventListener(practiceEvent, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      stopWord();
      window.removeEventListener('keydown', back);
      window.removeEventListener(practiceEvent, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [onClose]);
  function go(page) {
    stopWord();
    show(page);
    say('');
    sign(null);
    onSection?.(page);
    if (panel.current) panel.current.scrollTop = 0;
  }
  function act(type, arg) {
    const before = current.current;
    const next = update(before, type, arg);
    if (next === before) return;
    current.current = next;
    set(next);
    if (!warning) {
      try {
        if (localStorage.getItem(key) !== saved.current)
          warn('Another visit changed this passport. Reopen it to continue saving.');
        else {
          const text = JSON.stringify(next);
          localStorage.setItem(key, text);
          saved.current = text;
        }
      } catch {
        warn(unsaved);
      }
    }
    const was = book(before),
      after = book(next);
    if (type === 'answer') {
      const gain = after.earned - was.earned;
      say(
        after.orders > was.orders
          ? WORDS[arg].tr +
              ' · ' +
              WORDS[arg].en +
              ' / +' +
              (after.tokens - was.tokens) +
              ' tokens' +
              (gain ? ' · +' + gain + ' career XP' : ' · Master')
          : WORDS[arg].tr + ' means ' + WORDS[arg].en + '. Try again.'
      );
    } else if (
      type === 'request' ||
      type === 'take' ||
      type === 'focus' ||
      type === 'select' ||
      type === 'exhibit'
    ) {
      say('');
      sign(null);
    } else if (after.completed[after.focus] > was.completed[after.focus]) {
      sign(after.last);
      say('');
    } else
      say(
        {
          rest: 'A fresh shift. Your work stays where you left it.',
          equip: 'Tool selection saved.',
          buy: 'Upgrade fitted.',
          train: 'One point spent.',
          learn: 'One point spent.',
          returnSpec: 'Specialism points returned.',
          respec: 'Points refunded.',
          pin: arg === null ? 'Stamp unpinned.' : 'Stamp pinned for all trades.',
          prestige: 'A new apprenticeship has begun.',
          claim: 'Added ' + (after.earned - was.earned) + ' career XP.',
          ultimate: job.ultimate + ' is ready for this commission.',
          signature: job.signature + ' applied.',
        }[type] || ''
      );
  }
  function select(i) {
    act('select', i);
    go('Orders');
  }
  function switchSpecialism(career, focus, exhibit = false) {
    act('take', { career, focus, exhibit });
  }
  const props = {
    tab,
    state,
    b,
    s,
    job,
    openDomain,
    onSection,
    act,
    onActivity,
    select,
    units,
    notice,
    go,
    receipt,
    station: work,
    switchSpecialism,
  };
  const started = state.background !== null;
  const activePage = pages.includes(tab) ? tab : 'Profile';
  useMenuPad(panel, !started || activePage !== 'Workshop', onClose);
  const Screen = {
    Orders,
    Workshop,
    Commissions: Fieldwork,
    Skills,
    Gear,
    Profile: Record,
    Practice,
  }[activePage];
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
          <div>
            <small>
              {job.guild} · Rank {s.level} / 40
            </small>
            <h2>{job.title}</h2>
          </div>
          {started && (
            <div className="cr-bank">
              <strong>{count(b.tokens, 'token')}</strong>
              <small>
                {count(b.orders, 'order')} · {Math.min(120, b.earned)} / 120 XP
              </small>
            </div>
          )}
          <button onClick={onClose}>Back to story</button>
        </header>
        {warning && <p role="alert">{warning}</p>}
        {!started ? (
          <Introduction {...props} />
        ) : (
          <>
            <nav
              className={activePage === 'Workshop' ? 'cr-controls ws-nav' : 'cr-controls'}
              aria-label="Career pages"
            >
              <TradePicker
                {...{ state, select: activePage === 'Workshop' ? (i) => act('select', i) : select }}
              />
              {activePage === 'Workshop' && (
                <select
                  className="ws-page"
                  aria-label="Career page"
                  value={activePage}
                  onChange={(e) => go(e.target.value)}
                >
                  {pages.map((page) => (
                    <option key={page} value={page}>
                      {page}
                      {page === 'Skills' ? ' (' + s.spare + ')' : ''}
                    </option>
                  ))}
                </select>
              )}
              {pages.map((n) => (
                <button key={n} aria-pressed={activePage === n} onClick={() => go(n)}>
                  {n}
                  {n === 'Skills' ? ' (' + s.spare + ')' : ''}
                </button>
              ))}
            </nav>
            {activePage === 'Workshop' ? (
              <Workshop {...props} key={state.career} />
            ) : (
              <>
                <div className="cr-mobile">
                  <Atelier {...{ job, b, state }} />
                  <Meter name="Energy" value={s.energy} max={s.cap} />
                  <Meter name={job.resource} value={work.info.power} max={work.info.cap} />
                </div>
                <div className="cr-columns">
                  <section className="cr-stack">
                    <Screen
                      {...props}
                      key={tab === 'Practice' ? tab : tab + state.career}
                      advance={() => sign(null)}
                    />
                    {tab !== 'Orders' && notice && <small role="status">{notice}</small>}
                  </section>
                  <Side {...props} />
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
