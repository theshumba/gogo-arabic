import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { neighbours, times, toDate, fairs } from './town.js';
import {
  eventFor,
  calendar,
  attendedToday,
  festivalDate,
  festivalEntry,
  festivalChoices,
  attend,
  trail,
  trails,
  onSite,
} from './festival.js';
import { Word } from './Journal.jsx';

function TrailLink({ s, update, go, route }) {
  const host = neighbours[route.host];
  return (
    <div className="ts-quote">
      <strong>
        {route.title} · {route.step}/3
      </strong>
      {route.done ? (
        <p>{route.finish}</p>
      ) : (
        <>
          <p>{host.name} has a clue. It stays here until you’re ready.</p>
          <button
            onClick={() => {
              update({ ...s, id: host.id });
              go('Trail');
            }}
          >
            Follow the trail
          </button>
        </>
      )}
    </div>
  );
}
export function FairNotice({ s, go }) {
  const e = eventFor(s.day);
  return (
    <div className="ts-row ts-quote">
      <div>
        <strong>{e.title}</strong>
        <small>
          {e.street} Lane · {times[e.period]}
          {attendedToday(s) ? ' · Visited' : ''}
        </small>
      </div>
      <button onClick={() => go('Calendar')}>Street calendar</button>
    </div>
  );
}
export function Calendar({ s, update, go }) {
  const today = eventFor(s.day);
  const [selected, pick] = useState(today.index);
  const e = calendar[selected];
  const active = selected === today.index,
    visited = festivalDate(s, selected) != null;
  const complete = calendar.filter((e) => festivalDate(s, e.index) != null).length;
  return (
    <>
      <div className="ts-row">
        <h3>Street calendar</h3>
        <button onClick={() => go('Fair')}>Fair stall</button>
      </div>
      <div className="ts-quote">
        <small>
          {active ? 'Today' : 'Next in ' + ((28 + selected - today.index) % 28) + ' days'} ·{' '}
          {toDate(selected)} · {e.street} Lane · {times[e.period]}
        </small>
        <h3>{e.title}</h3>
        <p>{visited ? e.reply : e.clue}</p>
        {active ? (
          <button
            disabled={attendedToday(s)}
            onClick={() => {
              update(festivalEntry(s));
              go('Walk');
            }}
          >
            {attendedToday(s)
              ? 'Visited today'
              : 'Visit ' + e.street + ' Lane · ' + times[e.period]}
          </button>
        ) : (
          <button onClick={() => pick(today.index)}>Show today</button>
        )}
        {active && !attendedToday(s) && (
          <small>Join the shift, then walk to the flag. The day stays the same.</small>
        )}
      </div>
      <small>
        {complete}/28 visits · {trails(s).filter((t) => t.done).length}/4 hidden pennants
      </small>
      {fairs.map((title, season) => {
        const route = trail(s, season);
        return (
          <section key={title} className="ts-season-list">
            <strong>{title}</strong>
            <div className="ts-fair-week">
              {calendar.slice(season * 7, season * 7 + 7).map((e, i) => (
                <button
                  key={e.index}
                  aria-label={toDate(e.index) + ' · ' + e.title}
                  title={e.title}
                  aria-current={e.index === today.index ? 'date' : undefined}
                  aria-pressed={e.index === selected}
                  data-done={festivalDate(s, e.index) != null}
                  onClick={() => pick(e.index)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            {route && season === e.season && <TrailLink {...{ s, update, go, route }} />}
          </section>
        );
      })}
      <p>
        Each fair lasts seven days. Visit any flag in its season to start a hidden trail. Every
        event returns next year.
      </p>
    </>
  );
}
export function StreetEvent({ s, update, go, pos, target }) {
  const event = eventFor(s.day);
  const [note, say] = useState(''),
    [hint, show] = useState(false);
  if (target.key !== event.key || !onSite(s, pos)) return null;
  if (attendedToday(s)) {
    const route = trail(s, event.season);
    return (
      <section>
        <h3>{event.title}</h3>
        <p>{event.reply}</p>
        <small>Received 4 coins · {neighbours[event.host].name} remembers your help.</small>
        {route && <TrailLink {...{ s, update, go, route }} />}
        <button onClick={() => go('Calendar')}>Street calendar</button>
      </section>
    );
  }
  return (
    <div className="ts-quote">
      <small>{event.fair} · 4 coins</small>
      <strong>{event.title}</strong>
      <p>{event.clue}</p>
      <p>Find the label for {WORDS[event.word].en}.</p>
      <div className="ts-sample">
        {festivalChoices(s).map((word) => (
          <button
            key={word}
            onClick={() => {
              const next = attend(s, pos, word);
              if (next === s) {
                say(WORDS[word].tr + ' means ' + WORDS[word].en + '. Have another look.');
                return;
              }
              update(next);
            }}
          >
            <Word id={word} reveal={hint} />
          </button>
        ))}
      </div>
      <button aria-pressed={hint} onClick={() => show(!hint)}>
        {hint ? 'Hide meanings' : 'Show meanings'}
      </button>
      {note && <small role="status">{note}</small>}
    </div>
  );
}
