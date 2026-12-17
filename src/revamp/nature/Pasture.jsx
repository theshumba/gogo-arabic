import House from './shelter/House.jsx';
import { manage } from './shelter/beds.js';
import { Family } from './circuit/Lesson.jsx';
import { penOn } from './calendar.js';
import { toDate } from '../town/town.js';
import { select as selectPartner } from './keeperJobs.js';
import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { trainee, paddockIds, companionCare, perks } from './companion.js';
import { atlas } from './assets.js';
import { wildSprites } from './trailArt.js';
import { coatFilter } from './coats.js';
import { FieldCue, FieldWord } from './FieldWords.jsx';
import { useSettings } from '../shell/settings.js';
import {
  pasture,
  capacity,
  breeds,
  chores,
  seasonOf,
  traits,
  stage,
  mood,
  care,
  reason,
  pair,
  canRest,
  advance,
  prompts,
  wordFor,
  mentor,
  assignmentRule,
  trainAdult,
} from './herd.js';
import './pasture.css';

const art = import.meta.env.BASE_URL + 'assets/';
const opening = art + 'opening/';
const sceneOrchard = [
  [6, -22],
  [47, -38],
  [85, -24],
  [121, -39],
  [195, -25],
  [237, -27],
  [267, -32],
];
function Pasture({ p, kind, select, focus }) {
  const { reducedMotion } = useSettings();
  const season = seasonOf(p);
  const animal = paddockIds[kind];
  const size = animal === 'camel' ? 48 : 32;

  const houseReady = p.herd.every((a) => !a.needs[2]);
  const showShade = p.prepared && season === 1;
  return (
    <svg
      className={'ranch-grass ranch-season-' + season}
      viewBox="0 0 288 132"
      shapeRendering="crispEdges"
      aria-label={breeds[kind].home + ' and pasture'}
    >
      <rect width="288" height="132" fill="var(--grass)" />
      {Array.from({ length: 192 }, (_, i) => (
        <g key={i}>
          <rect
            x={(i * 107) % 288}
            y={(i * 51) % 131}
            width={2 + (i % 6)}
            height="1"
            fill={i % 2 ? 'var(--blade)' : 'var(--sun-tip)'}
          />
          {i % 5 === 0 && (
            <rect
              x={((i * 107) % 288) + 1}
              y={((i * 51) % 131) - 2}
              width="1"
              height="2"
              fill="var(--blade)"
            />
          )}
        </g>
      ))}
      {sceneOrchard.map(([x, y]) => (
        <image key={x} href={opening + 'palm.png'} x={x} y={y} />
      ))}
      <rect y="28" width="288" height="4" fill="var(--wood)" />
      <rect y="34" width="288" height="3" fill="var(--wood)" />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i}>
          <rect x={2 + i * 19} y={23} width="5" height="18" fill="var(--beam)" />
          <rect x={2 + i * 19} y={23} width="4" height="16" fill="var(--wood)" />
          <rect x={2 + i * 19} y={23} width="4" height="2" fill="var(--sun-tip)" />
          {season === 0 && i % 2 === 0 && <image href={opening + 'flower.png'} x={i * 19} y={33} />}
        </g>
      ))}
      <ellipse cx="51" cy="78" rx="44" ry="9" fill="var(--grass-shadow)" />
      <rect x="10" y="32" width="70" height="47" fill="var(--beam)" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x="12" y={33 + 5 * i} width="66" height="4" fill="var(--wood)" />
      ))}
      <rect x="26" y="40" width="35" height="39" fill="var(--beam)" />
      <rect x="29" y="43" width="29" height="35" fill="var(--stable)" />
      {houseReady && (
        <>
          <rect x="26" y="73" width="35" height="6" fill="var(--straw)" />
          <rect x="32" y="71" width="18" height="3" fill="var(--sun-tip)" />
        </>
      )}
      <path d="M3 36L18 10H71L87 36Z" fill="var(--beam)" />
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <rect x={19 - i * 3} y={11 + i * 5} width={51 + i * 6} height="4" fill="var(--roof)" />
          <rect
            x={19 - i * 3}
            y={11 + i * 5}
            width={51 + i * 6}
            height="1"
            fill="var(--roof-light)"
          />
        </g>
      ))}
      <image href={opening + 'pond9.png'} x="16" y="83" />
      <image href={opening + 'flower.png'} x="57" y="103" />
      <image href={opening + 'flower.png'} x="2" y="91" />

      {p.prepared &&
        season === 0 &&
        [5, 8, 11, 14].map((i) => (
          <g key={i}>
            <rect x={i * 19 + 1} y="25" width="7" height="15" fill="var(--beam)" />
            <rect x={i * 19 + 2} y="26" width="5" height="13" fill="var(--straw)" />
          </g>
        ))}
      {showShade && (
        <g>
          <path d="M90 7H283V26H90Z" fill="var(--shade-cloth)" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={90 + i * 16} y="7" width="8" height="19" fill="var(--awning)" />
          ))}
          <rect x="90" y="25" width="193" height="3" fill="var(--beam)" />
        </g>
      )}
      {p.prepared &&
        season === 2 &&
        [68, 76].map((x) => (
          <g key={x}>
            <rect x={x} y="89" width="8" height="15" fill="var(--beam)" />
            <rect x={x + 1} y="90" width="6" height="13" fill="var(--wood)" />
            <rect x={x + 1} y="89" width="6" height="3" fill="var(--fg-shallows)" />
          </g>
        ))}
      {p.prepared &&
        season === 3 &&
        Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x="89" y={12 + i * 4} width="195" height="3" fill="var(--wood)" />
        ))}

      {p.herd.map((a, i) => {
        const x = 95 + (i % 4) * 47,
          y = 44 + Math.floor(i / 4) * 42;
        const child = stage(p, a) === 'Young';
        const scale = child ? 0.7 : 1;
        const filter = coatFilter(animal, a.coat);
        return (
          <g key={a.id} onClick={() => select(a.id)} style={{ cursor: 'pointer' }}>
            <ellipse cx={x + 16} cy={y + 28} rx={14 * scale} ry="4" fill="var(--grass-shadow)" />
            {i === focus && (
              <rect
                x={x - 4}
                y={y - 1}
                width="39"
                height="37"
                fill="none"
                strokeWidth="2"
                stroke="var(--accent-light)"
              />
            )}
            <svg
              x={x + 16 - (size * scale) / 2}
              y={y + (1 - scale) * 26}
              width={size * scale}
              height={32 * scale}
              viewBox={'0 0 ' + size + ' 32'}
              overflow="hidden"
            >
              <image
                className={reducedMotion ? '' : 'ranch-idle'}
                style={{
                  filter,
                  '--animal-frame': -size + 'px',
                  animationDelay: -(i * 0.32) + 's',
                  animationDuration: 1.8 + i * 0.13 + 's',
                }}
                href={import.meta.env.BASE_URL + atlas[wildSprites[animal]]}
              />
            </svg>
            {!a.needs[0] && (
              <>
                <rect x={x + 4} y={y + 29} width="24" height="4" fill="var(--beam)" />
                <rect x={x + 4} y={y + 29} width="24" height="2" fill="var(--straw)" />
              </>
            )}
            <rect x={x - 3} y={y - 1} width="39" height="37" fill="transparent" />
          </g>
        );
      })}
      {season === 3 &&
        Array.from({ length: 61 }, (_, i) => (
          <rect
            key={i}
            x={(i * 53) % 286}
            y={(i * 31) % 130}
            width="1"
            height="4"
            fill="var(--rain)"
          />
        ))}
    </svg>
  );
}

export default function Ranch({ state: s, save, house, go, advanceDay, destination, remember }) {
  const [kind, change] = useState(s.pastureKind ?? 0);
  const [focus, select] = useState(0);
  const [f, setF] = useState(0),
    [m, setM] = useState(3);
  const [note, say] = useState('');
  const p = house ? penOn(s, kind, house.book.town.day) : (s.pastures?.[kind] ?? pasture());
  const group = breeds[kind];
  const current = p.herd[focus];
  const [season, task, id] = chores[seasonOf(p)];
  const companion = paddockIds[kind];
  const status = companionCare(s, companion);
  const assigned = trainee(s, companion)?.id === focus;
  const warning = assignmentRule(p, current);
  const block = reason(p, f, m);
  const prompt = wordFor(p, kind);
  const [answer, showAnswer] = useState('');
  function practice(key) {
    const next = mentor(s, kind, key);
    if (next !== s) {
      save(next);
      showAnswer('');
      return;
    }
    showAnswer(WORDS[key].tr + ' means ' + WORDS[key].en + '. Try again.');
  }

  function commit(next, msg = '') {
    save({ ...s, pastureKind: kind, pastures: { ...s.pastures, [kind]: next } });
    say(msg);
  }
  function day() {
    showAnswer('');
    const next = advance(p);
    const arrival = next.herd.length !== p.herd.length;
    if (
      advanceDay &&
      !advanceDay({ ...s, pastureKind: kind, pastures: { ...s.pastures, [kind]: p } })
    )
      return;
    if (arrival) select(next.herd.length - 1);
    if (!advanceDay) commit(next);
    say(
      arrival
        ? 'Welcome ' +
            group.names[next.herd.length - 1] +
            ', a new ' +
            group.young.toLowerCase() +
            '.'
        : 'A fresh day in the pasture.'
    );
  }
  const detail = (a) =>
    group.names[a.id] + ' · ' + (stage(p, a) === 'Young' ? group.young : group.adult);
  function choose(which, value, set) {
    return (
      <label>
        {which ? 'Female' : 'Male'}{' '}
        <select value={value} onChange={(e) => set(Number(e.target.value))}>
          {p.herd
            .filter((a) => a.female === which)
            .map((a) => (
              <option value={a.id} key={a.id}>
                {group.names[a.id]}
              </option>
            ))}
        </select>
      </label>
    );
  }
  if (destination === 'shelter' && status)
    return (
      <House
        {...{ p, kind, commit, day }}
        seasonTask={task}
        back={(id) => {
          select(id);
          remember('paddocks');
          say('');
        }}
      />
    );
  return (
    <div className="ranch">
      <div className="fg-row">
        <select
          aria-label="Pasture"
          value={kind}
          onChange={(e) => {
            const index = Number(e.target.value);
            showAnswer('');
            change(index);
            select(0);
            setF(0);
            setM(3);
            say('');
            save({ ...s, pastureKind: index });
          }}
        >
          {breeds.map((g, i) => (
            <option value={i} key={g.home} disabled={!companionCare(s, paddockIds[i])}>
              {g.home} · {g.adult}
              {!companionCare(s, paddockIds[i]) ? ' · Track first' : ''}
            </option>
          ))}
        </select>
        <strong>
          {house ? toDate(house.book.town.day) : season} · Round {p.day + 1} · {p.herd.length}/
          {capacity}
        </strong>
      </div>
      <Pasture p={p} kind={kind} focus={focus} select={select} />
      {status && remember && (
        <div className="fg-row">
          <button
            className="fg-gold"
            onClick={() => {
              commit(manage(p, kind, { type: 'focus', id: focus }));
              remember('shelter');
            }}
          >
            Night round
          </button>
          <small>Settle each animal, choose a bed and open the morning book.</small>
        </div>
      )}
      {house && (
        <div className="fg-row">
          <small>
            {house.book.coins} shared coins · A new care day also moves town and farm forward.
          </small>
          <button
            onClick={() => {
              house.change('town', selectPartner(house.book.town, companion));
              go('Yard');
            }}
          >
            Keeper’s yard
          </button>
        </div>
      )}
      <div className="fg-row">
        <select aria-label="Animal" value={focus} onChange={(e) => select(Number(e.target.value))}>
          {p.herd.map((a) => (
            <option key={a.id} value={a.id}>
              {detail(a)}
            </option>
          ))}
        </select>
        <strong>
          Trust {current.trust}/30 · {mood(current)}
        </strong>
      </div>
      <p>
        {current.female ? 'Female' : 'Male'} · {group.coats[current.coat]} · {traits[current.trait]}{' '}
        · {p.day - current.born} care days old{current.variant ? ' · Rare coat' : ''}
      </p>
      {current.parents.length > 0 && (
        <small>Parents · {current.parents.map((i) => group.names[i]).join(' and ')}</small>
      )}
      <details>
        <summary>
          {group.names[current.id]} · {assigned ? 'Helping on trails' : 'Trail training'}
        </summary>
        <p>
          {traits[current.trait]} · {perks[current.trait]}
        </p>
        {warning ? (
          <small>{warning}</small>
        ) : (
          <button
            disabled={assigned}
            onClick={() => {
              save(trainAdult(s, kind, focus));
              say(
                group.names[focus] +
                  (status.needs.some((n) => n >= 6)
                    ? ' is assigned. Visit Sanctuary for care before heading out.'
                    : ' can now help on field outings.')
              );
            }}
          >
            {assigned ? 'Assigned' : 'Choose this animal'}
          </button>
        )}
        <p className="fg-small">
          Extra help pauses when an animal needs care or parental rest. Meet more companions on
          Trails to open their pastures.
        </p>
      </details>
      {house && status && (
        <Family s={s} save={save} go={go} p={p} kind={kind} a={current} day={house.book.town.day} />
      )}
      <p role="status" className="fg-caption">
        {note || 'Care for the whole group, then complete the seasonal job.'}
      </p>
      <div className="fg-row">
        {group.care.map((label, i) => (
          <button
            key={i}
            disabled={p.herd.every((a) => !a.needs[i])}
            onClick={() =>
              commit(
                care(p, i),
                ['Everyone has eaten.', 'Grooming complete.', 'The shelter is ready.'][i]
              )
            }
          >
            {label}
          </button>
        ))}
      </div>
      <div className="fg-row">
        <button
          disabled={p.prepared || p.herd.some((a) => a.needs.some(Boolean))}
          onClick={() =>
            commit(
              { ...p, prepared: true },
              'The pasture is ready. You can now plan a family or start a new day.'
            )
          }
        >
          {p.prepared ? 'Job done' : task}
        </button>
        <FieldWord id={id} />
      </div>
      <div className="fg-row">
        <strong>Family register</strong>
        <button className="fg-gold" disabled={!canRest(p)} onClick={day}>
          Next care day
        </button>
      </div>
      {p.expecting ? (
        <p>
          {p.expecting.parents.map((i) => group.names[i]).join(' and ')} · {group.young} due in
          round {p.expecting.due + 1}.
        </p>
      ) : (
        <>
          {p.herd.length < capacity && (
            <div className="fg-row">
              {choose(true, f, setF)}
              {choose(false, m, setM)}
              <button
                disabled={!!block}
                onClick={() => commit(pair(p, f, m), 'A place is reserved for the new arrival.')}
              >
                Pair adults
              </button>
            </div>
          )}
          <p>
            {block ||
              'Unrelated adults with space and care ready. A young animal arrives in two care days.'}
          </p>
        </>
      )}
      {canRest(p) && (
        <div className="ranch-lesson">
          <strong>
            Sanctuary bond · {group.adult} · {status?.bond || 0}/30
          </strong>
          {p.taught ? (
            <p role="status">The keeper thanks you. Come back next care day.</p>
          ) : (
            <>
              <p>Read with the keeper to strengthen your bond.</p>
              <FieldCue id={prompt} />
              <div className="fg-row">
                {prompts.map((key) => (
                  <button key={key} onClick={() => practice(key)}>
                    {WORDS[key].en}
                  </button>
                ))}
              </div>
              {answer && <p role="status">{answer}</p>}
            </>
          )}
        </div>
      )}
      <small>
        One household day advances every fully cared-for group by one round. Unfinished rounds wait.
        Young animals grow up in three care rounds and normally inherit one parent’s colour and the
        other’s temperament. A rare coat can appear every fourth round with two different colours
        and six trust each. Parents rest for three rounds. These are game rules.
      </small>
    </div>
  );
}
