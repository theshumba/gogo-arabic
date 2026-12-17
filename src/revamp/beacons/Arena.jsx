import Sash from './pennant/Sash.jsx';
import { startSash, tagged } from './pennant/season.js';
import { AwayDesk } from './grounds/Trips.jsx';
import { awayGame } from './grounds/away.js';
import { Yearbook } from './circuit/Almanac.jsx';
import { pick } from './athletes.js';
import { annotate } from './circuit/history.js';
import { secondSeat } from './circuit/rules.js';
import { partnerStep, partnerSkill, queueOrder } from './circuit/controls.js';
import RivalDraft from './circuit/RivalDraft.jsx';
import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../shell/settings.js';
import { inPlay } from './arena.js';
import { begin, leave, progress, readLeague, resume } from './scoreboard.js';
import { modes } from './athletes.js';
import { cols, frameLength } from './court.js';
import { Lobby, Draft } from './Lineup.jsx';
import { Table, Review, Replays, EndCard } from './Standings.jsx';
import Live from './Pitch.jsx';
import './arena.css';

const direction = {
  ArrowUp: -cols,
  ArrowLeft: -1,
  ArrowDown: cols,
  ArrowRight: 1,
  KeyW: -cols,
  KeyA: -1,
  KeyS: cols,
  KeyD: 1,
};
const controls = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3 };
export default function Arena({ relay, update, back, onClose, sound, failed }) {
  const { reducedMotion, calmTrials } = useSettings();
  const [init] = useState(() => {
    const league = readLeague(relay.arena, relay.runner);
    if (!relay.arena) league.draft.calm = calmTrials || reducedMotion;
    return { league, game: resume(league.active) };
  });
  const [{ league, game }, set] = useState(init);
  const [stopId, visit] = useState(null),
    [guest, scout] = useState(null);
  const [page, go] = useState(init.game ? 'live' : 'lobby');
  const [paused, pause] = useState(!!init.game),
    [locked, lock] = useState(false);
  const [calm, tempo] = useState(init.game?.config.calm || reducedMotion);
  const [aim, select] = useState(0),
    [speed, changeSpeed] = useState(1),
    [tape, choose] = useState(0);
  const active = page === 'live' && inPlay(game);
  const latest = useRef(init),
    queue = useRef({}),
    held = useRef(null),
    heldTwo = useRef(null),
    buttons = useRef(null);
  const shell = useRef(null);
  const live = active && !calm && !paused && !locked;
  function commit(next) {
    latest.current = next;
    set(next);
    update({ arena: next.league });
  }
  function change(next) {
    commit({ game: latest.current.game, league: next });
  }
  function show(next) {
    held.current = null;
    heldTwo.current = null;
    queue.current = {};
    lock(false);
    go(next);
    if (shell.current) shell.current.scrollTop = 0;
  }
  function watch(i) {
    choose(i);
    show('replay');
  }
  function desk(id) {
    visit(id);
    show('away');
  }
  function sash(id) {
    visit(id);
    show('sash');
  }
  function openSash(i) {
    startGame(startSash(league, i));
  }
  function start(awayId) {
    const next = Number.isInteger(awayId)
      ? begin(league, awayId, true)
      : begin(league, relay.course);
    startGame(next);
  }
  function startGame(next) {
    if (!next.active) return;
    const first = resume(next.active);
    commit({ league: next, game: first });
    select(0);
    changeSpeed(1);
    pause(false);
    tempo(first.config.calm);
    show('live');
    sound?.shot('page');
  }
  function advance(command, steps) {
    const { league, game } = latest.current;
    if (!inPlay(game) || !league.active) return;
    const next = progress(league, game, command, steps);
    if (next.game.feed[0] !== game.feed[0] && next.game.feed[0]?.kind === 'flag')
      sound?.shot('word-added');
    commit(next);
    if (!inPlay(next.game)) {
      show('result');
      pause(true);
    }
  }
  function send(command) {
    if (!active) return;
    if (
      command.buy != null ||
      command.two_buy != null ||
      command.code != null ||
      command.two_code != null ||
      command.planRun ||
      command.two_planRun ||
      command.decode ||
      command.routeRun ||
      command.two_routeRun ||
      command.shape != null ||
      command.two_shape != null
    ) {
      advance(command, 1);
      return;
    }
    if (paused || locked) return;
    if (calm) {
      advance(
        command,
        command.step != null ||
          command.two_step != null ||
          (secondSeat(game.config) >= 0 && Object.keys(command).length)
          ? 1
          : 4
      );
      return;
    }
    queue.current = queueOrder(queue.current, command);
  }
  function stop(value) {
    held.current = null;
    heldTwo.current = null;
    queue.current = {};
    pause(value);
  }
  function next() {
    if (!active || !live) return;
    const input = { ...queue.current };
    if (held.current != null) Object.assign(input, { step: held.current });
    if (heldTwo.current != null) Object.assign(input, { two_step: heldTwo.current });
    queue.current = {};
    advance(input, 1);
  }
  buttons.current = {
    playerTwo: game && secondSeat(game.config) >= 0,
    send,
    stop,
    next,
    paused,
    active,
    locked,
    calm,
    page,
    back,
    show,
  };
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => buttons.current.next(), frameLength / speed);
    return () => clearInterval(id);
  }, [live, speed]);
  useEffect(() => {
    const clear = () => {
      if (buttons.current.active) buttons.current.stop(true);
    };
    function key(e) {
      const cur = buttons.current;
      if (e.code === 'Escape' && !e.repeat) {
        if (cur.locked) return;
        if (cur.active) cur.stop(!cur.paused);
        else if (cur.page === 'lobby') cur.back();
        else cur.show(cur.page === 'replay' ? 'tapes' : 'lobby');
        return;
      }
      if (
        !cur.active ||
        cur.locked ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        (/INPUT|SELECT/.test(e.target.tagName) && e.target.type !== 'checkbox')
      )
        return;
      if (e.code === 'KeyP' && !e.repeat) {
        cur.stop(!cur.paused);
        return;
      }
      if (cur.paused) return;
      if (cur.playerTwo && e.code in partnerStep) {
        e.preventDefault();
        if (e.repeat) return;
        if (!cur.calm) heldTwo.current = partnerStep[e.code];
        cur.send({ two_step: partnerStep[e.code] });
      } else if (cur.playerTwo && e.code in partnerSkill) {
        e.preventDefault();
        if (!e.repeat) cur.send({ two_skill: partnerSkill[e.code] });
      } else if (e.code in controls) {
        e.preventDefault();
        if (!e.repeat) cur.send({ skill: controls[e.code] });
      } else if (e.code in direction) {
        e.preventDefault();
        if (e.repeat) return;
        if (!cur.calm) held.current = direction[e.code];
        cur.send({ step: direction[e.code] });
      } else if (e.code === 'Space' && cur.calm && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        if (!e.repeat) cur.send({});
      }
    }
    function release(e) {
      if (direction[e.code] === held.current) held.current = null;
      if (partnerStep[e.code] === heldTwo.current) heldTwo.current = null;
    }
    window.addEventListener('keydown', key);
    window.addEventListener('keyup', release);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('keyup', release);
      window.removeEventListener('blur', clear);
    };
  }, []);
  useEffect(() => {
    if (!active) return;
    let id,
      last = [],
      heldAt = 0;
    function scan(now) {
      const pad = navigator.getGamepads?.()[0];
      const cur = buttons.current;
      if (pad && !cur.locked) {
        last = [0, 1, 2, 3, 9, 12, 13, 14, 15].map((button, i) => {
          const down = pad.buttons[button]?.pressed;
          if (down && (!last[i] || (i >= 5 && !cur.calm && now - heldAt >= 130))) {
            if (i === 4) cur.stop(!cur.paused);
            else if (i < 4) cur.send({ skill: i });
            else {
              heldAt = now;
              cur.send({ step: [-cols, cols, -1, 1][i - 5] });
            }
          }
          return down;
        });
      }
      id = requestAnimationFrame(scan);
    }
    id = requestAnimationFrame(scan);
    return () => cancelAnimationFrame(id);
  }, [active]);
  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-label="Team arena"
      className="relay ba"
      ref={shell}
    >
      <div className="relay-card">
        <header>
          <b>Team arena</b>
          {active ? (
            <strong>
              {modes.find(([k]) => k === game.config.format)[1]} · {calm ? 'Calm' : 'Live'}
            </strong>
          ) : (
            <button onClick={() => (page === 'lobby' ? back() : show('lobby'))}>
              {page === 'lobby' ? 'Beacon trials' : 'Teams'}
            </button>
          )}
          <button onClick={onClose}>{active ? 'Save and close' : 'Close'}</button>
        </header>
        {failed && <p role="alert">Storage unavailable. This match may not be saved.</p>}
        {page === 'lobby' ? (
          <Lobby
            league={league}
            course={relay.course}
            show={show}
            change={change}
            start={() => start()}
            sash={() => sash(null)}
            tour={() => desk(null)}
            calmDefault={calmTrials}
          />
        ) : page === 'sash' ? (
          <Sash initial={stopId} league={league} change={change} play={openSash} />
        ) : page === 'away' ? (
          <AwayDesk opening={stopId} league={league} play={start} change={change} />
        ) : page === 'scout' ? (
          <Review
            entry={guest}
            back={() => show('table')}
            scout
            saveMark={(at, seat, topic) => {
              const a = { results: [guest] };
              scout(annotate(a, 0, at, seat, topic).results[0]);
            }}
          />
        ) : page === 'rivals' ? (
          <RivalDraft
            league={league}
            course={relay.course}
            change={change}
            back={() => show('lobby')}
          />
        ) : page === 'draft' ? (
          <Draft league={league} course={relay.course} change={change} back={() => show('lobby')} />
        ) : page === 'book' ? (
          <Yearbook
            league={league}
            change={(id) => {
              change({ ...league, draft: pick(league.draft, 0, id) });
              show('lobby');
            }}
            back={() => show('lobby')}
          />
        ) : page === 'table' ? (
          <Table
            league={league}
            watch={(entry) => {
              scout(entry);
              show('scout');
            }}
          />
        ) : page === 'tapes' ? (
          <Replays league={league} watch={watch} change={change} />
        ) : page === 'replay' ? (
          <Review
            entry={tape < 0 ? league.saved : league.results[tape]}
            saveMark={(...values) => change(annotate(league, tape, ...values))}
            back={() => show('tapes')}
          />
        ) : page === 'result' ? (
          <EndCard
            g={game}
            league={league}
            change={change}
            watch={watch}
            again={() => start(awayGame(game.config) ? game.config.course : undefined)}
            desk={desk}
            sash={sash}
            table={() => show('table')}
            back={() => show('lobby')}
          />
        ) : (
          <Live
            game={game}
            send={send}
            paused={paused}
            pause={stop}
            lock={lock}
            calm={calm}
            aim={aim}
            select={select}
            speed={speed}
            faster={() => changeSpeed(speed === 4 ? 1 : speed * 2)}
            changeTempo={(value) => {
              tempo(value);
              const config = { ...game.config, calm: value };
              commit({
                game: { ...game, config },
                league: {
                  ...league,
                  active: { ...league.active, config },
                  draft: { ...league.draft, calm: value },
                },
              });
              queue.current = {};
              held.current = null;
              heldTwo.current = null;
            }}
            leave={() => {
              commit({ league: leave(league), game: null });
              if (tagged(game.config)) sash(game.config.pennant);
              else if (awayGame(game.config)) desk(game.config.course);
              else show('lobby');
            }}
          />
        )}
      </div>
    </section>
  );
}
