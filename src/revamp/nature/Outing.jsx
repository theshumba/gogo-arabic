import { lensCount } from './circuit/lensBenefit.js';
import { poleEffects } from './beds.js';
import Survey from './Survey.jsx';
import { useState, useRef, useEffect } from 'react';
import { useSettings } from '../shell/settings.js';
import { FieldWord } from './FieldWords.jsx';
import { SPECIES } from './catalogue.js';
import { insects, insectRoute } from './insects.js';
import {
  encounter,
  land,
  sweep,
  conditions,
  sites,
  poles,
  baits,
  primeTide,
  baitEffects,
  nextTide,
} from './field.js';
import { cups, currentEvent, cupWins, enterCup } from './contests.js';
import { plantNames, environment, keep } from './wildlife.js';
import Water from './Water.jsx';
import Landing from './shore/Landing.jsx';
import Angler, { RodBook, FishForecast } from './shore/Angler.jsx';
import { forecast, resumable } from './shore/line.js';

function League({ s, save, go }) {
  const previous = s.reserve.lastCup;
  return (
    <details className="fg-league">
      <summary>
        Keeper’s league · {cupWins(s)} / {cups.length} cups
      </summary>
      <p>
        Each centre lift scores 100 points. Every cup has a fixed rival score. Calm mode counts too.
      </p>
      {previous && (
        <p className="fg-caption">
          {cups[previous.site].name} · {previous.scores.join(' + ')} = {previous.total}.{' '}
          {previous.won ? 'Cup won!' : 'Try a second run.'}
        </p>
      )}
      {cups.map((event, i) => (
        <div key={event.name} className="fg-entry">
          <div>
            <strong>{event.name}</strong> · {event.rival} · {event.target} points
            <small>{event.rule}</small>
            <small>
              Best {s.reserve.cups[i] ?? 0} / {event.events.length * 100}
              {s.reserve.cups[i] >= event.target ? ' · Won' : ''}
            </small>
          </div>
          <button
            disabled={s.contest?.length < 3}
            onClick={() => {
              save(enterCup(s, i));
              go('Shore');
            }}
          >
            Enter {event.name}
          </button>
        </div>
      ))}
    </details>
  );
}
export default function Outing({ state: s, save, sound, go }) {
  const [round, setRound] = useState(null);
  const [withRod, toggleRod] = useState(false);
  const line = forecast(s);
  const waiting = resumable(s, line);
  const [baseMode, setMode] = useState(s.reserve.bugTarget != null ? 'insects' : 'fish');
  const cup = s.reserve.cup;
  const race = cup ? cups[s.site] : null;
  const mode = cup ? (currentEvent(s) === 'b' ? 'insects' : 'fish') : baseMode;
  const preview = encounter(s, mode === 'insects');
  const [last, setLast] = useState(''),
    [manual, setManual] = useState(false);
  const settings = useSettings();
  const competing = s.contest && s.contest.length < 3;
  const calm = manual || settings.reducedMotion;
  const [where, setWhere] = useState(0);
  const marker = useRef(null),
    current = useRef(0);
  useEffect(() => {
    if (!round || calm) return;
    let frame, start;
    function advance(now) {
      start ??= now;
      current.current = sweep(now - start, round);
      if (marker.current) marker.current.style.left = current.current + '%';
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [round, calm]);
  function act() {
    if (!round) {
      setWhere(0);
      current.current = 0;
      setLast('');
      setRound(encounter(s, mode === 'insects'));
      sound?.shot('page');
      return;
    }
    const [next, note] = land(s, round, calm ? where : current.current);
    save(next);
    if (cup && !next.reserve.cup) {
      const result = next.reserve.lastCup;
      setLast(
        race.name +
          ' · ' +
          result.total +
          ' points. ' +
          (result.won ? 'Cup won!' : 'Target ' + race.target + '. Try again.') +
          ' ' +
          note
      );
    } else setLast(note);
    setRound(null);
    sound?.shot(next.guide !== s.guide || next.bugs !== s.bugs ? 'word-added' : 'page');
  }
  const { weather, tide } = conditions(s);
  const editing = (k, v) => {
    setLast('');
    save({
      ...s,
      [k]: Number(v),
      target: null,
      contest: k === 'site' ? null : s.contest,
      reserve: { ...s.reserve, bugTarget: null },
    });
  };
  const canCast = mode === 'fish' && !cup && !competing && !round;
  const openRod = () => {
    setLast('');
    toggleRod(true);
  };
  if (withRod && canCast)
    return (
      <Angler
        s={s}
        save={save}
        sound={sound}
        manual={manual}
        setManual={setManual}
        leave={(note) => {
          setLast(note);
          toggleRod(false);
        }}
      />
    );
  return (
    <>
      <div className="fg-row">
        <strong>
          {sites[s.site]} · {tide} tide
        </strong>
        <FieldWord id={weather} />
      </div>
      {cup && (
        <div className="fg-row fg-caption">
          <strong>
            {race.name} · Round {cup.scores.length + 1} of {race.events.length}
          </strong>
          <span>
            {cup.scores.reduce((a, b) => a + b, 0)} points · {race.rival} {race.target}
          </span>
          {!round && (
            <button
              onClick={() => {
                save(keep(s, { cup: null }));
                setLast('Cup left. Previous bests are safe.');
              }}
            >
              Leave cup
            </button>
          )}
        </div>
      )}
      <div className="fg-view">
        {canCast ? (
          <Landing view={line} still={calm} />
        ) : (
          <Water state={s} round={round} still={calm} />
        )}
        {round && (
          <div ref={marker} className="fg-net" style={{ left: calm ? where + '%' : '0%' }} />
        )}
      </div>
      <div className="fg-caption" role="status">
        {last ||
          (round
            ? calm
              ? 'Move the slider to the gold ring, then lift.'
              : 'Lift when your net crosses the gold ring.'
            : mode === 'insects'
              ? 'Look for ' + insects[preview.id] + '. Release it among the reeds.'
              : s.target != null
                ? 'Looking for ' + SPECIES[s.target][0] + '.'
                : canCast
                  ? waiting
                    ? 'Your line is waiting. Resume before the tide or your kit changes.'
                    : 'Fish with a rod or use the quick net. Every fish goes straight back.'
                  : 'Cast a baited net. Every fish goes straight back.')}
      </div>
      {!round && mode === 'fish' && lensCount(s, preview.id) >= 3 && (
        <small>Gallery lens · one extra ring mark here, up to 21.</small>
      )}
      {round && calm && (
        <label>
          Net position{' '}
          <input
            type="range"
            min="0"
            max="100"
            value={where}
            onChange={(e) => setWhere(Number(e.target.value))}
          />{' '}
          {where} / 100 · Aim for {round.centre}
        </label>
      )}
      <div className="fg-row">
        {canCast && (
          <button className="fg-gold" onClick={openRod}>
            {waiting ? 'Resume line' : 'Fish with a rod'}
          </button>
        )}
        <button className={canCast ? '' : 'fg-gold'} onClick={act}>
          {round ? 'Lift net' : mode === 'fish' ? 'Cast net' : 'Sweep reeds'}
        </button>
        {round ? (
          <button onClick={() => setRound(null)}>Stop</button>
        ) : (
          <>
            {!cup && (
              <button
                onClick={() => {
                  setMode(mode === 'fish' ? 'insects' : 'fish');
                  save(keep({ ...s, target: null }, { bugTarget: null }));
                  setLast('');
                }}
              >
                {mode === 'fish' ? 'Find insects' : 'Go fishing'}
              </button>
            )}
            <button
              onClick={() => {
                save(nextTide(s));
                setLast('Weather and tide moved on.');
              }}
            >
              Next tide
            </button>
            {!settings.reducedMotion && (
              <label>
                <input
                  type="checkbox"
                  checked={manual}
                  onChange={(e) => setManual(e.target.checked)}
                />{' '}
                Calm mode
              </label>
            )}
          </>
        )}
      </div>
      {!round && (
        <div className="fg-controls">
          {[
            ['site', 'Station', sites],
            ['pole', 'Rod', poles],
            ['bait', 'Bait', baits],
          ]
            .slice(0, mode === 'fish' ? 3 : 1)
            .map(([k, name, list]) => (
              <label key={k}>
                {name}
                <select
                  disabled={k === 'site' && (!!competing || !!cup)}
                  value={s[k]}
                  onChange={(e) => editing(k, e.target.value)}
                >
                  {list.map((text, i) => (
                    <option key={text} value={i}>
                      {text}
                    </option>
                  ))}
                </select>
              </label>
            ))}
        </div>
      )}
      {!round && (
        <p className="fg-small">
          {mode === 'fish' ? (
            <>
              {poleEffects[s.pole]} · {baitEffects[s.bait]} · Best tide for {SPECIES[preview.id][0]}{' '}
              · {primeTide(preview.id)}
            </>
          ) : (
            <>Garden lure · {plantNames[insectRoute(preview.id).plant]}</>
          )}{' '}
          {preview.prime ? ' · Active' : ''}
          {environment(s).water <= 1 ? ' · Disturbed bank. Clear it in Trails.' : ''}
        </p>
      )}
      {canCast && <FishForecast s={s} id={preview.id} save={save} />}
      {canCast && <RodBook s={s} save={save} open={openRod} />}
      {!cup && !round && mode === 'fish' && (
        <Survey {...{ s, preview, save, go, competing }} note={setLast} />
      )}
      {!cup && mode === 'fish' && (
        <>
          <div className="fg-row">
            <strong>Three casts · Best here {s.records[s.site]} / 300</strong>
            {!round && (
              <button
                onClick={() => {
                  save({ ...s, contest: competing ? null : [], target: null });
                  setLast('');
                }}
              >
                {competing ? 'Leave contest' : 'Start contest'}
              </button>
            )}
          </div>
          {s.contest && (
            <p role="status">
              {competing
                ? 'Lift three times. Aim for the centre for 100 points each.'
                : 'Finished!'}{' '}
              {s.contest.join(' + ')}{' '}
              {s.contest.length === 3
                ? ' = ' + s.contest.reduce((sum, n) => sum + n, 0) + ' points'
                : ''}
            </p>
          )}
        </>
      )}
      {!cup && !round && (
        <League
          s={s}
          save={(next) => {
            setLast('');
            save(next);
          }}
          go={go}
        />
      )}
      <p className="fg-small">
        {mode === 'fish'
          ? 'Each rod and bait attracts a different group. Cork moves faster and ash moves slower. '
          : 'Visit at another tide to find a different insect. '}
        Rain and high tide widen the ring. Wind speeds up the net. A prime tide adds six size marks
        and clean water adds two.
      </p>
    </>
  );
}
