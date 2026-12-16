import { travel } from '../grounds/maps.js';
import { routeCall } from '../grounds/phrases.js';
import { useState } from 'react';
import { Signature } from './Handbook.jsx';
import { WORDS } from '../../../data/opening/learning.js';
import { athletes, kit, teamColours } from '../athletes.js';
import { lanes } from '../court.js';
import { focus } from './circuit.js';
import { signalFor } from './signals.js';
import { budget, eventFor, gateMap, stage } from './rules.js';

const ledger = ['allowance', 'camps', 'beacons', 'skills', 'events', 'signals'];
export function Receipt({ g, p }) {
  if (!p.earnings) return null;
  const start = budget(g.config).start;
  return (
    <div className="ba-receipt">
      <div>
        Opening <b>{start}</b>
      </div>
      {ledger.map((k) => (
        <div key={k}>
          {k} <b>+{p.earnings[k]}</b>
        </div>
      ))}
      <div>
        Kit <b>−{p.spending}</b>
      </div>
      <div>
        Total <b>{p.coins}</b>
      </div>
    </div>
  );
}

export function Signal({ g, p, send, back }) {
  const [period, change] = useState(stage(g));
  const call = signalFor({ ...g, tick: period * 30 });
  const submitted = p.answers.find((row) => row.period === period);
  const decoded = p.decoded === period || submitted?.code === call.token;
  const missed = submitted && submitted.code !== call.token;
  const next = period !== stage(g);
  const closest = call.cells.reduce((a, b) => (travel(g, p.pos, a) <= travel(g, p.pos, b) ? a : b));
  return (
    <>
      <div className="ba-line">
        <strong>Signal desk · {athletes[p.id].name}</strong>
        <button onClick={back}>Back to pitch</button>
      </div>
      <div className="ba-signal">
        <bdi lang="ar" dir="rtl" className="ba-lang">
          {call.phrase ?? call.words.map((id) => WORDS[id].ar).join(' ')}
        </bdi>
        {decoded || missed ? (
          <p role="status">
            {missed ? 'The call meant' : decoded ? 'Signal collected.' : ''}{' '}
            {call.choices[call.token]}
            {missed && <>. You chose {call.choices[submitted.code]}.</>}
            {!next && missed && !decoded && ' Cross a blue diamond for the same reward.'}
          </p>
        ) : (
          <>
            <p>
              Read the call in order. A correct answer gives a sprint, two stamina and{' '}
              {athletes[p.id].job === 'Bookbinder' ? 10 : 5} supply tokens. Each guess takes one
              beat.
            </p>
            <div className="ba-choices">
              {call.choices.map((line, i) => (
                <button key={line} onClick={() => send({ code: i })}>
                  {line}
                </button>
              ))}
            </div>
          </>
        )}
        {(decoded || missed) && (
          <div className="ba-choices">
            {call.pieces
              ? call.pieces.map(([ar, en], i) => (
                  <div key={i}>
                    <bdi className="ba-lang" dir="rtl" lang="ar">
                      {ar}
                    </bdi>
                    <small>{en}</small>
                  </div>
                ))
              : call.words.map((id, index) => (
                  <div key={index}>
                    <bdi lang="ar" dir="rtl" className="ba-lang">
                      {WORDS[id].ar}
                    </bdi>
                    <small>
                      {WORDS[id].tr} · {WORDS[id].en}
                    </small>
                  </div>
                ))}
          </div>
        )}
        <p>{call.tip}</p>
        {call.phrase && (
          <>
            <p>
              Follow the route on the pitch for two stamina and a strength boost. Any matching stop
              counts, even if the supplies are gone.
            </p>
            {!next && decoded && p.delivered !== stage(g) && (
              <button
                className="ba-main"
                onClick={() => {
                  send({ routeRun: true });
                  back();
                }}
              >
                Run this route
              </button>
            )}
            {!next && p.delivered === stage(g) && <p>Route complete.</p>}
          </>
        )}
        {next && <button onClick={() => change(stage(g))}>Read next call</button>}
        {!decoded && !next && (
          <button
            onClick={() => {
              send({ goal: closest, decode: true });
              back();
            }}
          >
            Run to blue diamond
          </button>
        )}
        <p>
          One reward per runner every 30 beats. Reading the call and crossing either blue diamond
          give the same reward. You can still run after missing a call.
        </p>
      </div>
    </>
  );
}

export function FixtureEvent({ g, p, send, disabled, signal }) {
  const event = eventFor(g),
    gates = gateMap(g),
    goal = focus(g, p, event),
    done = g.meet.winner != null;
  const target = lanes.findIndex((l) => l.cell === goal);
  const progress = event?.k === 1 ? g.meet.relay[p.team] : p.pickup;
  const label =
    event?.k === 2
      ? 'Stand on the clock'
      : target >= 0
        ? 'Run to ' + lanes[target].name
        : 'Run to mark ' + (progress + 1);
  return (
    <div className="ba-objective">
      {event && (
        <div>
          <div className="ba-line">
            <b>
              {event.name} · +{event.points}
            </b>
            <span>{event.remaining} beats</span>
            {!done && send && (
              <button
                className="ba-main"
                disabled={disabled}
                onClick={() => send(target >= 0 ? { lane: target } : { goal })}
              >
                {label}
              </button>
            )}
          </div>
          {done ? (
            <span>
              {teamColours[g.meet.winner]} completed this event. Hold your rings until the next
              whistle.
            </span>
          ) : (
            <span>
              {event.description} {event.lane && 'Finish at ' + event.lane + '.'}{' '}
              {event.k === 2 && p.held + '/3 beats.'}
            </span>
          )}
        </div>
      )}
      <div className="ba-line">
        {gates.length > 0 && (
          <small>
            Gates at{' '}
            {gates
              .filter((_, i) => i % 2 === 0)
              .map((gate) => lanes[gate.lane].name)
              .join(' and ')}{' '}
            · Move in {gates[0].remain}
          </small>
        )}
        {signal && (
          <button disabled={disabled} onClick={signal}>
            Signal desk{p.decoded === stage(g) ? ' · Collected' : routeCall(g) ? ' · Route' : ''}
          </button>
        )}
      </div>
    </div>
  );
}

export function RunnerLog({ g, p }) {
  if (!g.meet) return null;
  return (
    <>
      <div className="ba-line">
        <b>{athletes[p.id].name}</b>
        <small>
          {p.events} events · {p.reads} calls read · {p.signals - p.reads} diamonds
        </small>
      </div>
      {p.ringTime && (
        <small>
          {p.customs > 0 && p.customs + ' local bonuses · '}
          {p.pads} sprint mats · {p.sunk} ridge delays · {p.deliveries} routes · North / Crossing /
          South {p.ringTime.join(' / ')} beats
        </small>
      )}
      <Signature id={p.id} player={p} />
      <p>{p.bag.length ? p.bag.map((i) => kit[i].name).join(' · ') : 'No kit equipped'}</p>
      <Receipt g={g} p={p} />
    </>
  );
}
