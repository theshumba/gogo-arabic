import { Miniature } from './Cabinet.jsx';
import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { describe, rules } from './boards.js';
import { toolBonus } from './careerMastery.js';
import { signs } from './service.js';
import { fieldBenefits, prior } from './lessons.js';
import { count } from './Atelier.jsx';

function Word({ term, text = true }) {
  const w = WORDS[term];
  return (
    <span className="ws-word">
      <b lang="ar" dir="rtl">
        {w.ar}
      </b>
      {w.tr}
      {text && <small>{w.en}</small>}
    </span>
  );
}
function Label({ d, send }) {
  const { job, other, spec, label, run, step, grade } = d;
  const [gloss, show] = useState(false);
  const [wrong, choose] = useState(null);
  const need = label.answer.split('/');
  const asking = step.word === 1,
    check = step.word === 2;
  const set = signs(job, spec, run);
  const titles = [
    'Collect the stock label',
    'Answer the ' + other.title.toLowerCase(),
    'Check the two tickets',
  ];
  return (
    <div className="cr-stack">
      <h3>{titles[step.word]}</h3>
      {asking ? (
        <div className="ws-request">
          <p>What does this word mean?</p>
          <Word term={need[0]} text={gloss} />
        </div>
      ) : (
        <p>
          {check ? 'Match both slips in this order' : 'Find the Arabic for'}{' '}
          <strong>{need.map((t) => WORDS[t].en).join(' then ')}</strong>.
        </p>
      )}
      <div className="cr-two ws-labels">
        {label.choices.map((id, i) => (
          <button
            key={id}
            aria-label={
              asking
                ? WORDS[id].en
                : id
                    .split('/')
                    .map((w) => WORDS[w].ar)
                    .join(' / ')
            }
            data-first={i === 0 ? 'yes' : undefined}
            data-wrong={id === wrong}
            data-choice={id}
            onClick={() => {
              choose(id);
              send('word', id);
            }}
          >
            {asking ? (
              <strong>{WORDS[id].en}</strong>
            ) : (
              id.split('/').map((w, i) => (
                <span key={w}>
                  {check && <small>{i ? '2' : '1'}</small>}
                  <Word term={w} text={gloss} />
                </span>
              ))
            )}
          </button>
        ))}
      </div>
      {wrong && (
        <p role="status">
          {asking
            ? 'The word means ' + WORDS[need[0]].en
            : 'That reads ' +
              wrong
                .split('/')
                .map((w) => WORDS[w].en)
                .join(' then ')}
          . Try again.
        </p>
      )}
      <button aria-pressed={gloss} onClick={() => show(!gloss)}>
        {gloss ? 'Hide meanings' : 'Show meanings'}
      </button>
      <small>
        {run.misses} corrections · {grade.free} allowed for gold. You can always look up a word.
      </small>
      {check && (
        <details>
          <summary>Review the two labels</summary>
          <div className="cr-two">
            {set.slice(0, 2).map((s) => (
              <Word key={s.answer} term={s.answer} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
const rows = (k) => ['L', 'M', 'P', 'C'].includes(k);
function symbol(k, n) {
  if (k === 'P' || k === 'C') return n ? 'On' : 'Off';
  if (k === 'L' && n === 0) return 'Gap';
  return n;
}
function Tile({ kind, n }) {
  if (kind === 'D')
    return (
      <>
        <i aria-hidden="true" className="ws-hand" data-angle={n} />
        <b>{n}</b>
      </>
    );
  if (kind === 'P' || kind === 'C')
    return (
      <>
        <i aria-hidden="true" className="ws-seal" data-on={n} />
        <small>{symbol(kind, n)}</small>
      </>
    );
  if (kind === 'W')
    return (
      <>
        <b>{n}</b>
        <span aria-hidden="true" className="ws-masses">
          {Array.from({ length: n }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      </>
    );
  if (!n) return <small>Gap</small>;
  return (
    <>
      <i aria-hidden="true" className="ws-ribbon" data-colour={n} />
      <b>{n}</b>
    </>
  );
}
function Face({ kind, values, actions, move, reference, hint }) {
  const interactive = actions && ['D', 'P', 'C', 'W', 'L'].includes(kind);
  const narrate = values.map((n) => symbol(kind, n)).join(' · ');
  const label = (actions ? 'Your work' : 'Target') + ' · ' + narrate;
  return (
    <div
      className={'ws-tiles' + (actions ? '' : ' ws-goal') + (rows(kind) ? ' ws-compact' : '')}
      style={{ '--ws-cols': rows(kind) ? 3 : values.length }}
      role={interactive ? 'group' : 'img'}
      aria-label={label}
    >
      {values.map((n, i) => {
        const content = <Tile kind={kind} n={n} />;
        const enabled = interactive && actions.includes(i);
        const match = reference?.[i] === n;
        return enabled ? (
          <button
            key={i}
            className="ws-tile"
            data-first={i === actions[0] ? 'yes' : undefined}
            data-place={i}
            data-marked={i === hint}
            data-match={match}
            onClick={() => move(i)}
            aria-label={describe(kind, i) + ' · ' + symbol(kind, n)}
          >
            {content}
          </button>
        ) : (
          <div className="ws-tile" key={i} data-match={match} aria-hidden="true">
            {content}
          </div>
        );
      })}
    </div>
  );
}
function Board({ d, b, send }) {
  const { desk, job, run, grade, step, info, story } = d;
  const { card, lesson, playing, log, cost, limit, allowance, usedTool } = desk;
  const k = card.kind;
  const advice = log.advice,
    [ask, confirm] = useState(false);
  const [name, how] = rules[k];
  const enabled = advice ? playing.hint : null;
  const move = (i) => {
    confirm(false);
    send('move', i);
  };
  const tool = run.kit ? story.tool : b.equipped === 2 ? job.instrument : job.tool;
  const uses = 1 + Number(job.resource === 'Charge') + (grade.bonus.leverage || 0);
  const allowed = log.actions.length < 180;
  const known = prior(b, b.focus);
  return (
    <div className="cr-stack ws-board">
      <div>
        <div className="ws-token">
          <Miniature id={story.id} />
          <h3>{lesson.titles[0]}</h3>
        </div>
        <p>
          <strong>{name}.</strong> {how}
        </p>
      </div>
      <div>
        <small>Target</small>
        <Face kind={k} values={card.target} />
      </div>
      <div>
        <div className="cr-row cr-ends">
          <small>Your work</small>
          <small>
            {count(log.actions.length, 'move')} · {limit} for gold
          </small>
        </div>
        <Face
          kind={k}
          values={playing.visible}
          reference={card.target}
          move={move}
          actions={allowed ? playing.available : []}
          hint={enabled}
        />
      </div>
      {['F', 'R', 'S', 'M'].includes(k) && (
        <div className="ws-operations">
          {playing.available.map((i, j) => (
            <button
              key={i}
              disabled={!allowed}
              data-place={i}
              data-first={j === 0 ? 'yes' : undefined}
              data-marked={i === enabled}
              onClick={() => move(i)}
            >
              {describe(k, i)}
            </button>
          ))}
        </div>
      )}
      {advice && (
        <p role="status">
          Next move · {describe(k, playing.hint)}. {count(playing.moves, 'move')} left by the
          shortest path.
        </p>
      )}
      {!allowed && <p>Card full. Undo or reset the card to keep playing.</p>}
      <div className="cr-row">
        <button
          disabled={!allowed || advice}
          onClick={() => {
            send('hint');
          }}
        >
          Hint · {log.hints} used
        </button>
        <button
          disabled={log.actions.length <= log.toolAt + 1}
          onClick={() => {
            send('undo');
          }}
        >
          Undo
        </button>
        <button disabled={!log.actions.length} onClick={() => confirm(!ask)}>
          Reset
        </button>
      </div>
      {ask && (
        <div className="cr-row">
          <p>Clear these moves? Hints and resource costs stay.</p>
          <button
            onClick={() => {
              confirm(false);
              send('reset');
            }}
          >
            Clear card
          </button>
          <button onClick={() => confirm(false)}>Keep moves</button>
        </div>
      )}
      <small>
        {count(allowance, 'hint')} allowed for gold. Moves can be undone up to the last tool use.
      </small>
      {!usedTool && (
        <button
          disabled={cost > info.power || !allowed}
          onClick={() => {
            confirm(false);
            send('use');
          }}
        >
          {tool} · advance {Math.min(playing.moves, uses)} ·{' '}
          {cost ? cost + ' ' + job.resource : 'free'}
        </button>
      )}
      <small>
        {usedTool ? 'Tool used. ' : ''}
        {job.resource !== 'Charge' ? toolBonus[job.resource] : 'The tool can move two places.'}
      </small>
      {step.partner && grade.joined && !log.assisted && (
        <button onClick={() => send('assist')}>
          Ask the {d.other.title.toLowerCase()} for two extra moves
        </button>
      )}
      <details>
        <summary>Skills for this card</summary>
        {lesson.titles.map((s, t) => (
          <p key={t}>
            {known.has(t * 10 + step.card) ? 'Trained · ' : ''}
            {s}. {fieldBenefits[t]}.
          </p>
        ))}
      </details>
    </div>
  );
}
export function WorkCard({ d, b, send }) {
  const { step, run, job, other } = d;
  const [ready, accept] = useState(false);
  const switchAt =
    run.duo && (step.kind === 'handover' || (d.route[run.step - 1]?.partner && !step.partner));
  const role = step.partner ? other.title : job.title;
  if (switchAt && !ready)
    return (
      <div className="cr-stack ws-pass">
        <small>Pass the device · {step.partner ? 'Player two' : 'Player one'}</small>
        <h3>{role}’s turn</h3>
        <p>
          {step.partner
            ? 'Read the handover and take any partner card, then give the device back.'
            : 'Check both labels and take the order to the dispatch desk.'}
        </p>
        <button className="cr-primary" data-first onClick={() => accept(true)}>
          Ready · {role}
        </button>
      </div>
    );
  return d.label ? <Label d={d} send={send} /> : <Board {...{ d, b, send }} />;
}
