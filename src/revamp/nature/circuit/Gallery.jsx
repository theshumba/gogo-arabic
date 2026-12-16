import { useRef, useState, useEffect } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { useDeckInput, useMenuPad } from '../../vault/deckInput.js';
import { tankNames } from '../aquarium.js';
import { SPECIES } from '../catalogue.js';
import { waters, gear, rigs, surveyZone, poles, baits } from '../beds.js';
import { sites, track, displayFish } from '../field.js';
import { keep } from '../wildlife.js';
import { FieldWord } from '../FieldWords.jsx';
import { lensCount } from './lensBenefit.js';
import { paintGlass, ports, pointOf, glassSize } from './glass.js';
import {
  activeLens,
  headings,
  opening,
  focus,
  undo,
  quit,
  projections,
  lensHint,
  plates,
  glassSummary,
  visitorBooks,
  projected,
  hallText,
  caption,
  print,
} from './light.js';
import { Picture } from './Picture.jsx';

const arrows = ['↑', '→', '↓', '←'];
const via = ['north', 'east', 'south', 'west'];
const compassWords = ['shamal', 'sharq', 'janub', 'gharb'];
function Screen({ tank, slot, items, lit, board, point }) {
  return (
    <Picture
      paint={paintGlass}
      dimensions={glassSize}
      label={tankNames[tank] + ' projection wall'}
      view={{ id: tank, items, unlocked: lit, active: slot, board }}
      point={(_, x, y) => point(pointOf(x, y))}
    />
  );
}
function Puzzle({ s, save, lens, go, saved }) {
  const { memo, state, board, par, ready, profile } = lens,
    { slot, tank, item } = memo;
  const [hint, show] = useState(false),
    [brake, hold] = useState(false),
    [message, tell] = useState(''),
    [choice, choose] = useState(0);
  const ref = useRef(null),
    next = projections(lens),
    step = hint && lensHint(lens),
    preview = caption(lens);
  const { lit } = glassSummary(s, tank);
  const plates = Array.from({ length: 6 }, () => null);
  plates[slot] = item ?? { best: 0 };
  const title = item ? SPECIES[item.fish][0] : 'Practice image';
  const act = (direction, steady = brake) => {
    const n = headings.indexOf(direction);
    if (n < 0 || ready) return;
    const use = steady && next[n + 4] !== -1;
    const after = focus(s, direction, use);
    if (after === s) {
      tell(
        state.moves >= 180
          ? 'The film is full. Undo or rewind for another try.'
          : 'Move around the wooden screens.'
      );
      return;
    }
    const scene = activeLens(after);
    tell(
      scene.ready
        ? 'The image is in focus. Add a caption.'
        : scene.board.shots.length < board.shots.length
          ? 'Light collected.'
          : use
            ? 'Held steady.'
            : Math.abs(scene.state.position - state.position) !== [9, 1, 9, 1][n]
              ? 'A current moved the lens.'
              : ''
    );
    save(after);
    hold(false);
  };
  const aim = (p) => {
    if (p == null || ready) return;
    const i = [-9, 1, 9, -1].indexOf(p - state.position);
    if (i < 0) {
      tell('Tap the next square beside the white frame.');
      return;
    }
    act(headings[i]);
  };
  function finish(word) {
    const next = print(s, word);
    if (next === s) {
      tell('Read the three captions again. Look for ' + WORDS[preview.label].en + '.');
      return;
    }
    saved(
      next,
      slot,
      item
        ? 'Framed ' +
            title +
            ' in ' +
            state.moves +
            ' moves. ' +
            (state.moves <= par ? 'Gold frame earned.' : 'The image is in your collection.')
        : 'Practice complete. Display a fish from your survey to open a real plate.'
    );
  }
  const rewind = (all) => {
    save(undo(s, all));
    tell('');
    hold(false);
  };
  useEffect(() => {
    ref.current?.scrollIntoView?.({ block: 'start' });
  }, []);
  function input(a, pad) {
    if (headings.includes(a)) {
      if (ready) choose((choice + (a === 'up' || a === 'left' ? 2 : 1)) % 3);
      else act(a);
    } else if (a === 'tap' || a === 'primary') {
      if (ready) finish(preview.choices[choice]);
      else if (step) act(step.dir, step.brake);
      else show(true);
    } else if (a === 'secondary' || a === 'press') rewind(false);
    else if (a === 'hint' || a === 'guard') show(!hint);
    else if (a === 'pause') go('Museum');
    else if (a === 'lead' || a === 'dash') {
      if (!pad && a === 'dash' && document.activeElement?.tagName === 'BUTTON') return false;
      if (state.brakes) hold(!brake);
    } else if (ready && ['crew0', 'crew1', 'crew2'].includes(a))
      finish(preview.choices[Number(a.slice(4))]);
    else return false;
  }
  useDeckInput(input);
  return (
    <div ref={ref} className="cc-play">
      <div className="cc-strip">
        <strong>
          {title} · {tankNames[tank]}
        </strong>
        <span>
          {state.moves} moves · Aim for {par}
        </span>
        <button onClick={() => go('Museum')}>Pause in Museum</button>
      </div>
      <div className="cc-split">
        <div>
          <Screen {...{ tank, slot, lit, board }} items={plates} point={aim} />
          <div className="cc-stats">
            <span>
              {board.shots.length} {board.shots.length === 1 ? 'light' : 'lights'} left
            </span>
            <span>
              {state.brakes} {state.brakes === 1 ? 'hold' : 'holds'}
            </span>
            <span>
              Column {(state.position % 9) + 1} · Row {Math.floor(state.position / 9) + 1}
            </span>
          </div>
        </div>
        <div className="cc-orders">
          {ready ? (
            <>
              <div className="cc-goal">
                <strong>Caption the plate · {WORDS[preview.label].en}</strong>
                <small>
                  {item?.weather
                    ? 'Weather at your last lift'
                    : item
                      ? 'Sign at the survey bank'
                      : 'Name the water'}
                </small>
              </div>
              <div className="cc-signs">
                {preview.choices.map((k, i) => (
                  <button key={k} aria-pressed={choice === i} onClick={() => finish(k)}>
                    <small>{i + 1}</small> <FieldWord id={k} explain={hint} listen={false} />
                  </button>
                ))}
              </div>
              <button onClick={() => show(!hint)}>
                {hint ? 'Hide translations' : 'Show translations'}
              </button>
            </>
          ) : (
            <>
              <div className="cc-goal">
                <strong>
                  {board.shots.length
                    ? 'Move the white frame to the green squares, then the fish.'
                    : 'Now frame the fish on gold.'}
                </strong>
                <span>{hallText[tank]}</span>
              </div>
              <div className="cc-compass">
                {headings.map((d, n) => (
                  <button
                    key={d}
                    aria-label={'Lens ' + d}
                    className={step && step.dir === d ? 'fg-gold' : ''}
                    disabled={next[n] === -1}
                    onClick={() => act(d)}
                  >
                    {arrows[n]} <small>{via[n]}</small>
                  </button>
                ))}
              </div>
              <div className="cc-buttons">
                <button disabled={!state.brakes} aria-pressed={brake} onClick={() => hold(!brake)}>
                  {brake ? 'Hold ready' : 'Hold steady'}
                </button>
                <button disabled={!state.moves} onClick={() => rewind(false)}>
                  Undo
                </button>
                <button aria-pressed={hint} onClick={() => show(!hint)}>
                  Guide
                </button>
              </div>
              {hint &&
                (step ? (
                  <div className="cc-goal">
                    <FieldWord id={compassWords[headings.indexOf(step.dir)]} />
                    <button onClick={() => act(step.dir, step.brake)}>
                      {step.brake ? 'Hold and move ' : 'Move '}
                      {via[headings.indexOf(step.dir)]} · {step.remaining} left
                    </button>
                  </div>
                ) : (
                  <p>There’s no clear route from this square. Undo or rewind.</p>
                ))}
            </>
          )}
          <div className="cc-status" role="status">
            {message ||
              'A hold keeps the next arrow from pushing the frame. You can undo without losing a move.'}
          </div>
          <details>
            <summary>Controls and equipment</summary>
            <p>
              Tap a neighbouring square or move with arrows, WASD or the D-pad. Use F or Y to hold
              steady, X or B to undo. Z or A offers a guide, then follows one step. Complete the
              caption with 1, 2 or 3.
            </p>
            <p>
              There’s no clock. A matching survey rig and a prime tide each add one hold. A survey
              score of 80 adds a move to the gold target.
            </p>
            <p>
              {profile.matched ? 'Matching rig. ' : ''}
              {item?.prime ? 'Prime tide. ' : ''}
              {item?.clear ? 'Clear survey. ' : ''}
            </p>
          </details>
          <div className="cc-buttons">
            <button disabled={!state.moves} onClick={() => rewind(true)}>
              Rewind
            </button>
            <button onClick={() => saved(quit(s), slot, 'Earlier plates are safe.')}>
              Leave plate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function Gallery({ state: s, save, go }) {
  const lens = activeLens(s),
    tank = s.reserve.tankIndex,
    g = projected(s),
    items = plates(s);
  const [active, pick] = useState(0),
    [message, tell] = useState(''),
    [plate, set] = useState(null);
  const ref = useRef(null);
  useMenuPad(ref, !lens, () => go('Museum'));
  const { done, lit, best } = glassSummary(s, tank);
  const slot = items[active] ? active : 0,
    item = items[slot],
    fish = item?.fish;
  const [title, request] = visitorBooks[tank];
  const options = Object.keys(s.guide)
    .map(Number)
    .filter((i) => SPECIES[i] && !items.some((a) => a.fish === i));
  const added = options.includes(plate) ? plate : options[0];
  const count = item ? lensCount(s, fish) : 0;
  const next = item
    ? SPECIES.findIndex(
        (_, n) =>
          n !== fish &&
          gear(n).site === gear(fish).site &&
          surveyZone(n) === surveyZone(fish) &&
          !s.guide[n]
      )
    : null;
  function place(id) {
    const copy = displayFish(s, id);
    save(copy);
    pick(plates(copy).findIndex((a) => a.fish === id));
    set(null);
    tell('Added ' + SPECIES[id][0] + ' to ' + tankNames[tank] + '.');
  }
  function saved(next, i, note) {
    save(next);
    pick(i);
    tell(note);
  }
  const list = items.length
    ? items.map((a) => ({ ...a, seen: done.includes(a.fish) }))
    : [{ best: 0 }];
  if (lens)
    return (
      <div className="cc-panel">
        <Puzzle {...{ s, go, lens, saved, save }} />
      </div>
    );
  return (
    <div className="cc-panel" ref={ref}>
      <div className="cc-strip">
        <strong>Projection room · {title}</strong>
        <button onClick={() => go('Museum')}>Arrange aquarium</button>
      </div>
      <div className="cc-split">
        <div>
          <div className="cc-buttons cc-switch">
            {tankNames.map((name, i) => (
              <button
                key={name}
                aria-pressed={tank === i}
                onClick={() => {
                  save(keep(s, { tankIndex: i }));
                  pick(0);
                  tell('');
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <Screen
            {...{ tank, slot, lit }}
            items={list}
            point={(p) => {
              const i = ports.indexOf(p);
              if (items[i]) {
                pick(i);
                tell('');
              }
            }}
          />
          <div className="cc-stats">
            <span>
              {done.length}/{SPECIES.length} framed
            </span>
            <span>{lit}/6 lamps</span>
            <span>{best} gold frames</span>
          </div>
        </div>
        <section className="cc-orders">
          <p role="status" className="cc-story">
            {message || request}
          </p>
          {item ? (
            <>
              <select
                aria-label="Projection plate"
                value={slot}
                onChange={(e) => {
                  pick(Number(e.target.value));
                  tell('');
                }}
              >
                {items.map((a, i) => (
                  <option key={a.fish} value={i}>
                    {i + 1} · {SPECIES[a.fish][0]}
                    {done.includes(a.fish) ? ' · framed' : ''}
                  </option>
                ))}
              </select>
              <strong>
                {item.best} marks · {item.trophy ? 'Trophy · ' : ''}
                <i>{SPECIES[fish][1]}</i>
              </strong>
              <span>
                {sites[gear(fish).site]} · {waters(fish)[0]} · {poles[gear(fish).pole]} ·{' '}
                {baits[gear(fish).bait]}
              </span>
              {item.tide && (
                <span>
                  {item.tide} tide · {rigs[item.rig].name}
                  {item.weather && (
                    <>
                      {' '}
                      · <FieldWord id={item.weather} />
                    </>
                  )}
                </span>
              )}
              {done.includes(fish) && (
                <small>
                  Framed in {g.shots[fish][tank][0]} moves.{' '}
                  {g.shots[fish][tank][1] ? 'Gold achieved.' : 'Try a shorter route.'}
                </small>
              )}
            </>
          ) : (
            <p>Try the practice glass. Display a survey record here to light the gallery.</p>
          )}
          <button className="fg-gold" onClick={() => save(opening(s, slot))}>
            {item ? 'Focus this plate' : 'Try the practice glass'}
          </button>
          <small>
            Guide a lens across the current to collect light. The shadows stand for records. Every
            fish was released.
          </small>
          {item && (
            <section className="cc-challenge">
              <strong>
                {waters(fish)[0]} · {count} framed
              </strong>
              <p>
                {count >= 3
                  ? 'One extra ring mark at this survey bank.'
                  : 'Frame three different fish here to widen the survey ring.'}
              </p>
              {next != null && next >= 0 && (
                <button
                  disabled={!!s.reserve.cup}
                  onClick={() => {
                    save(track(s, next));
                    go('Shore');
                  }}
                >
                  Track {SPECIES[next][0]}
                </button>
              )}
            </section>
          )}
        </section>
      </div>
      {options.length > 0 && (
        <div className="cc-crew">
          <select
            aria-label="Survey record"
            value={added}
            onChange={(e) => set(Number(e.target.value))}
          >
            {options.map((i) => (
              <option key={i} value={i}>
                {SPECIES[i][0]} · {waters(i)[0]}
              </option>
            ))}
          </select>
          <button onClick={() => place(added)}>
            {items.length < 6 ? 'Add to aquarium' : 'Replace first display'}
          </button>
        </div>
      )}
      <p>
        The first picture of a species in each room clears one disturbance at its bank. Each new
        subject lights a lamp until all six glow.
      </p>
      <div className="cc-buttons">
        <button onClick={() => go('Shore')}>Return to shore</button>
        <button onClick={() => go('Fish')}>Survey catalogue</button>
      </div>
    </div>
  );
}
