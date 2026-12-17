import { useEffect, useState, useRef } from 'react';
import { readCoast, saveCoast } from './logbook.js';
import { weeks } from './council.js';
import { periods, quantity } from './briefing.js';
import { Harbour, Banner, Brief, Council, Trophy, Roster, Book, SeasonEnd } from './Charts.jsx';
import { Helm, Guide, Signal, Huddle, Finish } from './Helm.jsx';
import { Postmaster } from './Dispatch.jsx';
import './lantern.css';
import { Watch } from '../watch/Watch.jsx';

const pages = ['Map', 'Watch', 'Crew', 'Council', 'Cup', 'Journal'];
export default function Lantern({ leader, size, back, onClose }) {
  const [initial] = useState(() => readCoast(leader, size));
  const [s, set] = useState(initial.state),
    [failed, warn] = useState(initial.failed);
  const [tab, show] = useState(initial.state.watch?.active ? 'Watch' : 'Map'),
    [paused, pause] = useState(true);
  const shell = useRef(null),
    g = s.active,
    underWay = !!s.watch?.active;
  const screen = !s.clubJoined
    ? 'Join'
    : underWay
      ? 'Watch'
      : g
        ? g.finished
          ? 'Finish'
          : pages.includes(tab)
            ? 'Route'
            : tab
        : pages.includes(tab)
          ? tab
          : 'Map';
  function go(next) {
    pause(true);
    show(next);
  }
  const aux = g && !['Route', 'Finish'].includes(screen);
  function leave() {
    if (underWay) back();
    else if (aux) go('Route');
    else if (!g && pages.includes(screen) && screen !== 'Map') go('Map');
    else back();
  }
  const cancel = useRef(null);
  cancel.current = leave;
  useEffect(() => {
    const down = (e) => {
      if (e.code !== 'Escape' || e.repeat) return;
      e.preventDefault();
      cancel.current();
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, []);
  useEffect(() => {
    if (!initial.failed && !saveCoast(s)) warn(true);
  }, [s, initial]);
  useEffect(() => {
    const node = shell.current;
    if (node) {
      node.scrollTop = 0;
      node.focus({ preventScroll: true });
    }
  }, [screen, underWay]);
  function retire() {
    const game = { ...g, retired: true, finished: true, winner: 1 };
    set({ ...s, active: game });
    go('Route');
  }
  return (
    <section
      role="dialog"
      aria-label="Lantern Coast"
      className="relay ba lc"
      tabIndex={-1}
      ref={shell}
    >
      <div className="relay-card">
        <header>
          <b>Lantern Coast</b>
          {(g || underWay) && <button onClick={back}>Save and leave</button>}
          {!g && !underWay && <button onClick={back}>Beacon trials</button>}
          <button onClick={onClose}>Close</button>
        </header>
        {failed && (
          <p className="lc-box" role="alert">
            This coast ledger could not be read or saved. Play here will last only while this screen
            is open.
          </p>
        )}
        {!g && !underWay && s.clubJoined && (
          <>
            <div className="lc-line lc-tally">
              <b>
                <Banner id={s.club} />
              </b>
              <span>
                {periods[s.season % 4]} {s.season + 1} ·{' '}
                {s.week >= weeks ? 'Complete' : 'Week ' + (s.week + 1) + ' / ' + weeks}
              </span>
              <span>
                {quantity(s.boards, 'board', 'boards')} · {quantity(s.travel, 'pass', 'passes')} ·{' '}
                {quantity(s.favour, 'favour', 'favours')}
              </span>
            </div>
            <nav aria-label="Coast offices">
              {pages.map((t) => (
                <button key={t} aria-pressed={screen === t} onClick={() => go(t)}>
                  {t}
                </button>
              ))}
            </nav>
          </>
        )}
        {screen === 'Join' && <Harbour s={s} set={set} />}
        {screen === 'Map' &&
          (s.week >= weeks ? (
            <SeasonEnd s={s} set={set} />
          ) : (
            <Brief key={s.selected} s={s} set={set} />
          ))}
        {screen === 'Watch' && <Watch s={s} set={set} go={go} />}
        {screen === 'Crew' && <Roster s={s} set={set} />}
        {screen === 'Journal' && <Book s={s} set={set} go={go} />}
        {screen === 'Council' && <Council s={s} set={set} />}
        {screen === 'Cup' && <Trophy s={s} set={set} />}
        {screen === 'Route' && <Helm s={s} set={set} go={go} paused={paused} pause={pause} />}
        {screen === 'Crossing' && <Postmaster s={s} set={set} go={go} />}
        {screen === 'Signal' && <Signal s={s} set={set} go={go} />}
        {screen === 'Help' && <Guide s={s} go={go} />}
        {screen === 'Crew orders' && <Huddle s={s} set={set} go={go} />}
        {screen === 'Retire' && (
          <div className="lc-box">
            <h3>Retire from this run?</h3>
            <p>Retiring records a loss. Use Save and leave to come back to the same beat.</p>
            <div className="lc-line">
              <button onClick={() => go('Route')}>Back to route</button>
              <button onClick={retire}>Record a loss</button>
            </div>
          </div>
        )}
        {screen === 'Finish' && <Finish s={s} set={set} go={go} />}
      </div>
    </section>
  );
}
