import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { store } from '../../store/store.js';
import { hearOpeningWord } from '../../store/slices/openingSlice.js';
import { playWord, quiet, stopWord, voiceFor } from '../shell/sound.js';
import { useSettings } from '../shell/settings.js';
import {
  cols,
  rows,
  square,
  tile,
  lanes,
  camps,
  gameLength,
  frameLength,
  siteAt,
  isTarget,
} from './court.js';
import { athletes, kit, teamColours } from './athletes.js';
import { elements, scale } from './match.js';
import { canUse, canBuy, ceiling, laneType, strength, weatherRule } from './arena.js';
import { loadArt, paint } from './courtArt.js';
import { Skills } from './Lineup.jsx';

function Word({ id }) {
  const word = WORDS[id];
  return (
    <span className="ba-word">
      <bdi className="ba-lang" dir="rtl" lang="ar">
        {word.ar}
      </bdi>
      <small>
        {word.tr} · {word.en}
      </small>
    </span>
  );
}
function Hear({ id }) {
  const word = WORDS[id];
  const [muted, mute] = useState(false);
  useEffect(() => {
    mute(false);
    return () => stopWord();
  }, [id]);
  if (quiet() || muted || !voiceFor(id, word.ar)) return null;
  return (
    <button
      onClick={async () => {
        if (await playWord(id, word.ar)) store.dispatch(hearOpeningWord({ id, at: Date.now() }));
        else mute(true);
      }}
    >
      Hear
    </button>
  );
}

function Pitch({ game, select, aim, send, animate, speed }) {
  const ref = useRef(null);
  const [art, set] = useState(null);
  const { reducedMotion } = useSettings();
  const data = useRef();
  data.current = { game, aim };
  useEffect(() => {
    let active = true;
    loadArt()
      .then((images) => {
        if (active) set(images);
      })
      .catch(() => {
        if (active) set(false);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!art) return;
    let id,
      last = 0,
      old = null,
      first = 0;
    const live = animate && !reducedMotion;
    function draw(time) {
      const { game, aim } = data.current;
      if (old !== game) {
        first = time;
        old = game;
      }

      if (!live || time - last >= 25) {
        const t = live ? Math.min(1, ((time - first) * speed) / frameLength) : 1;
        paint(ref.current, art, game, live ? Math.floor((time * speed) / 115) : 0, t, aim);
        last = time;
      }
      if (live) id = requestAnimationFrame(draw);
    }
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [art, animate, reducedMotion, speed]);
  useEffect(() => {
    if (art && (!animate || reducedMotion)) paint(ref.current, art, game, 0, 1, aim);
  }, [art, game, aim, animate, reducedMotion]);
  return (
    <>
      <canvas
        ref={ref}
        width={cols * square}
        height={rows * square}
        className="ba-pitch"
        aria-label={
          select
            ? 'Choose a runner to follow.'
            : 'Tap the field to run. The three lanes and four camps are also buttons.'
        }
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const x = Math.floor(((e.clientX - box.left) * cols) / box.width),
            y = Math.floor(((e.clientY - box.top) * rows) / box.height);
          const cell = tile(x, y);
          if (select) {
            const idx = game.people.findIndex((p) => p.pos === cell || p.pos === cell + cols);
            if (idx >= 0) select(idx);
            return;
          }
          const lane = siteAt(cell),
            centre = lanes.findIndex((l) => l.cell === cell);
          const target = lane !== -1 ? lane : centre;
          if (target !== -1) send({ lane: target });
          else if (isTarget(cell)) send({ goal: cell });
        }}
      />
      {art === false && (
        <p role="alert">
          The pitch could not load. You can still direct your team with the lane buttons.
        </p>
      )}
    </>
  );
}

function Scores({ g }) {
  return (
    <div className="ba-line ba-scores">
      {g.score.map((v, i) => (
        <span key={i} className={'ba-side-' + i}>
          {teamColours[i]} <b>{v}</b>
        </span>
      ))}
      <b>{g.tick === gameLength ? 'Final' : gameLength - g.tick + ' beats left'}</b>
    </div>
  );
}
function Markets({ p, send, back }) {
  return (
    <>
      <div className="ba-line">
        <strong>Supply stall · {p.coins} tokens</strong>
        <button onClick={back}>Back to pitch</button>
      </div>
      <p>
        Pick up to two items. Both teams pay the same prices. Everyone starts with 25 tokens and
        earns five every 18 beats. A new match resets the kit.
      </p>
      <div className="ba-stock">
        {kit.map((item, i) => (
          <section className="ba-line" key={item.name}>
            <div>
              <b>{item.name}</b>
              <small>{item.detail}</small>
            </div>
            <button
              aria-label={'Buy ' + item.name}
              disabled={!canBuy(p, i)}
              onClick={() => send({ buy: i })}
            >
              {p.bag.includes(i) ? 'Equipped' : item.price + ' tokens'}
            </button>
          </section>
        ))}
      </div>
      <p>Buying one item uses one beat. Time then stops until you go back.</p>
    </>
  );
}

function Tactical({ g, send, p, call, setCall }) {
  return (
    <>
      <div className="ba-orders">
        {lanes.map((l, i) => {
          const t = g.towers[i],
            surface = laneType(g, i);
          return (
            <button
              key={l.name}
              aria-label={'Run ' + l.name}
              aria-pressed={p.goal === l.cell}
              onClick={() => send({ lane: i, rally: call })}
            >
              <strong>
                {l.name}
                {i === g.hot ? ' ×2' : ''}
              </strong>
              <span className="ba-lang" dir="rtl" lang="ar">
                {WORDS[l.word].ar}
              </span>
              <small>
                {t.claim == null ? 'Unlit' : teamColours[t.claim]} · {t.progress}%
                {t.owner != null ? ' lit' : ''}
              </small>
              <small>
                {elements[surface]} ×{scale(athletes[p.id].element, surface)}
              </small>
            </button>
          );
        })}
      </div>
      <div className="ba-line">
        {g.config.format !== 'open' && (
          <label>
            <input type="checkbox" checked={call} onChange={(e) => setCall(e.target.checked)} />{' '}
            Call a teammate
          </label>
        )}
        <button onClick={() => send({ hold: true })}>Hold here</button>
      </div>
    </>
  );
}

function ActionBar({ g, send }) {
  const p = g.people[0];
  const [detail, pick] = useState(0);
  const a = athletes[p.id];
  return (
    <>
      <div className="ba-line">
        <b>{a.name}</b>
        <span>
          Stamina {p.stamina}/{ceiling(p)}
        </span>
      </div>
      <div className="ba-abilities">
        {a.skills.map((s, i) => (
          <button
            key={s.name}
            className={p.cd[i] ? 'ba-rest' : ''}
            onFocus={() => pick(i)}
            onMouseEnter={() => pick(i)}
            disabled={!canUse(p, i)}
            onClick={() => {
              pick(i);
              send({ skill: i });
            }}
          >
            <strong>
              {i + 1} · {s.name}
            </strong>
            <small>{p.cd[i] ? 'Ready in ' + p.cd[i] : s.cost ? s.cost + ' stamina' : 'Free'}</small>
          </button>
        ))}
      </div>
      <small>{a.skills[detail].detail}</small>
    </>
  );
}
function Supplies({ g, send }) {
  return (
    <div className="ba-camps">
      {camps.map((c, i) => (
        <button key={c.cell} onClick={() => send({ goal: c.cell })}>
          {c.name}
          <small>
            {g.stock[i]
              ? 'Refills in ' + g.stock[i]
              : c.type === 'spring'
                ? 'Sprint · +4 stamina'
                : g.weather === 'Dust storm'
                  ? '25 tokens'
                  : '20 tokens'}
          </small>
        </button>
      ))}
    </div>
  );
}
function Tips({ g }) {
  return (
    <>
      <p>
        Gold is yours. Tap a tower or press the lane button to run into its ring. A white marker
        follows your runner. Keep more strength inside the ring than your opponents. Strength fills
        the bar and steals a rival’s lead.
      </p>
      <p>
        Light a tower for three points. It scores again every four beats while lit. The ×2 lane
        switches every 30 beats and the running surfaces change with it. The largest score after 180
        beats wins.
      </p>
      <p>
        A spring usually gives five tokens, four stamina and a sprint. A market gives 20 tokens.
        Both refill after 40 beats. Visit either on your way to a lane to keep running afterwards.
      </p>
      <p>
        Call a teammate and use a lane button to bring the nearest teammate for 24 beats. Arrows or
        WASD take a step. Use 1 to 4 for skills, Space to advance in calm play and P to pause.
      </p>
      <p>
        On a controller use the direction pad to move, the four face buttons for skills and Start to
        pause.
      </p>
      <p>
        {g.weather} · {weatherRule[g.weather]}
      </p>
      <Skills id={g.people[0].id} />
    </>
  );
}
function Events({ g }) {
  return (
    <div className="ba-events">
      {g.feed.length ? (
        g.feed.map((e, i) => (
          <p key={i}>
            {e.at} · {e.note}
          </p>
        ))
      ) : (
        <p>The opening whistle is yet to sound.</p>
      )}
    </div>
  );
}
export function TeamStats({ game: g, aim, select }) {
  return (
    <div className="ba-stats">
      <span>Runner</span>
      <span>Towers</span>
      <span>On ring</span>
      <span>Helps</span>
      <span>Stops</span>
      {g.people.map((p, i) => (
        <button
          key={i}
          aria-pressed={aim === i}
          onClick={() => select(i)}
          className={'ba-side-' + p.team}
        >
          <span>{athletes[p.id].name}</span>
          <span>{p.captures}</span>
          <span>{p.time}</span>
          <span>{p.assists}</span>
          <span>{p.stops}</span>
        </button>
      ))}
    </div>
  );
}
export function ScoreView({ game, aim, select, playing, speed = 1 }) {
  return (
    <>
      <Scores g={game} />
      <Pitch game={game} aim={aim} select={select} animate={playing} speed={speed} />
      <div className="ba-line">
        <b>Following {athletes[game.people[aim].id].name}</b>
        <small>
          Beat {game.tick} of {gameLength}
        </small>
      </div>
    </>
  );
}
export default function Live({
  game: g,
  send,
  pause,
  paused,
  lock,
  calm,
  changeTempo,
  leave,
  aim,
  select,
  speed,
  faster,
}) {
  const [call, setCall] = useState(false),
    [panel, open] = useState('play');
  const viewer = g.config.watching,
    p = g.people[viewer ? aim : 0];
  const word = p.cue;
  useEffect(() => {
    // Escape from a sub-menu returns to a paused pitch.
    if (panel === 'play') return;
    function dismiss(e) {
      if (e.code === 'Escape' && !e.repeat) {
        open('play');
        lock(false);
      }
    }
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [panel, lock]);
  const lane = siteAt(p.pos);
  const next = g.feed[0];
  const expiry = g.order?.expires - g.tick;
  const lastChange = g.tick >= 150;
  const partner = expiry > 0 ? g.people[g.order.slot] : null;
  function order(command) {
    if (command.lane != null && call) {
      command.rally = true;
      setCall(false);
    }
    send(command);
  }
  function openPanel(key) {
    open(key);
    lock(true);
    pause(true);
  }
  function back() {
    open('play');
    lock(false);
    pause(false);
  }
  if (panel === 'buy') return <Markets p={p} send={send} back={back} />;
  if (panel === 'help' || panel === 'stats')
    return (
      <>
        <div className="ba-line">
          <b>{panel === 'help' ? 'How to play' : 'Match log'}</b>
          <button onClick={back}>Back to pitch</button>
        </div>
        {panel === 'help' ? (
          <Tips g={g} />
        ) : (
          <>
            <TeamStats game={g} aim={aim} select={select} />
            <Events g={g} />
          </>
        )}
      </>
    );
  if (panel === 'leave')
    return (
      <>
        <h3>Leave this match?</h3>
        <p>
          {g.config.ranked
            ? 'Leaving records a loss. Close Beacon trials to save this game instead.'
            : 'You can start another match at any time.'}
        </p>
        <div className="ba-line">
          <button onClick={back}>Keep playing</button>
          <button onClick={leave}>End match</button>
        </div>
      </>
    );
  return (
    <>
      <Scores g={g} />
      <div className="ba-field">
        <section>
          <Pitch
            game={g}
            aim={viewer ? aim : 0}
            select={viewer ? select : null}
            send={order}
            animate={!calm && !paused}
            speed={speed}
          />
          <div className="ba-line ba-call">
            <Word id={word} />
            <Hear id={word} />
            <span>{lane !== -1 ? strength(g, p, lane) + ' strength' : athletes[p.id].title}</span>
          </div>
          <small>
            {g.weather} · {weatherRule[g.weather]}{' '}
            {lastChange
              ? 'Final stretch'
              : 'Next ×2 · ' + lanes[(g.hot + 1) % 3].name + ' in ' + (30 - (g.tick % 30))}
            {partner &&
              ' · ' +
                athletes[partner.id].name +
                ' at ' +
                lanes[g.order.lane].name +
                ' for ' +
                expiry}
          </small>
          <p role="status" className="ba-flash">
            {paused
              ? 'Paused. Resume when you are ready.'
              : (next?.note ??
                (viewer
                  ? 'Choose a runner to follow.'
                  : 'Tap a lane. Stand in its ring until the tower lights.'))}
          </p>
          <div className="ba-line">
            <button onClick={() => pause(!paused)}>{paused ? 'Resume' : 'Pause'}</button>
            {calm ? (
              <button className="ba-main" disabled={paused} onClick={() => send({})}>
                Advance 4 beats
              </button>
            ) : null}
            <button onClick={() => changeTempo(!calm)}>
              {calm ? 'Use live play' : 'Use calm turns'}
            </button>
            {!viewer && <button onClick={() => openPanel('buy')}>Shop · {p.coins}</button>}
          </div>
        </section>
        <section>
          {viewer ? (
            <>
              <div className="ba-line">
                <strong>Following {athletes[p.id].name}</strong>
                {!calm && <button onClick={faster}>Speed ×{speed}</button>}
              </div>
              <TeamStats game={g} aim={aim} select={select} />
              <Events g={g} />
            </>
          ) : (
            <fieldset disabled={paused} className="ba-fieldset">
              <Tactical g={g} p={p} send={order} call={call} setCall={setCall} />
              <ActionBar g={g} send={order} />
              <Supplies g={g} send={order} />
            </fieldset>
          )}
        </section>
      </div>
      <div className="ba-line">
        <button onClick={() => openPanel('help')}>How to play</button>
        <button onClick={() => openPanel('stats')}>Match log</button>
        <button onClick={() => openPanel('leave')}>Leave arena</button>
      </div>
    </>
  );
}
