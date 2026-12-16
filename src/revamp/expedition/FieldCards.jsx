import { useState } from 'react';
import { chart, worlds, siteFor, surveyed, countMarks, effort } from './routes.js';
import {
  benefits,
  chapter,
  field,
  progress,
  fittings,
  guides,
  links,
  nextPort,
} from './fieldProgress.js';
import { WORDS } from '../../data/opening/learning.js';
import { plans, flags } from './shipping.js';
import { stories } from './stories.js';
import { fieldNotes } from './fieldNotes.js';
import { bearings } from './country.js';
import { Order, Reading, Clue } from './FieldWords.jsx';

const quantity = (n, noun, plural = noun + 's') => n + ' ' + (n === 1 ? noun : plural);
export function Chronicle({ st, go }) {
  const logs = field(st),
    c = worlds[siteFor(st.site).world].c;
  const [selected, choose] = useState(c);
  const chapterCount = stories.filter((_, i) => chapter(st, i).step === 4).length;
  const picked = chapter(st, selected),
    world = worlds[selected * 25];
  const pages = Object.entries(logs.studies).filter(([, v]) => v === 3);
  const keepsakes = [...new Set(pages.map(([id]) => worlds[siteFor(id).world].type))];
  const [page, read] = useState(keepsakes[0]);
  const parcelSites = Object.entries(logs.care).filter(
    ([id, record]) =>
      siteFor(id).id === id && Number.isInteger(record?.due) && record.due <= st.turn
  );
  const [parcel, selectParcel] = useState(parcelSites[0]?.[0]);
  return (
    <div className="ex-grid">
      <section>
        <div className="ex-kicker">{chapterCount}/12 letters home</div>
        <h3>The post road</h3>
        <p>Choose a story. Your current stop in each cluster stays marked here.</p>
        <div className="ex-list">
          {stories.map((story, i) => (
            <button key={story.title} aria-pressed={selected === i} onClick={() => choose(i)}>
              <small>
                {worlds[i * 25].cluster} · {chapter(st, i).step}/4
              </small>
              {story.title}
            </button>
          ))}
        </div>
        {chapterCount === 12 && (
          <p>
            Every desk has sent a reply. When the next traveller opens the ledger, your twelve
            little keepsakes hold the places. The last page is blank, ready for their name.
          </p>
        )}
      </section>
      <section className="ex-side">
        <div className="ex-kicker">{picked.keeper}</div>
        <h3>{picked.title}</h3>
        <p>{picked.step === 4 ? picked.route.ending : picked.opening}</p>
        {picked.step === 4 ? (
          <>
            <p>
              {picked.route.keepsake} · {benefits[picked.choice]}
            </p>
            <button onClick={() => go(picked.home)}>Visit {worlds[picked.home.world].name}</button>
          </>
        ) : (
          <>
            {picked.step > 0 && (
              <p>
                {picked.route.label} · Next stop, {worlds[picked.target.world].name},{' '}
                {picked.target.name}.
              </p>
            )}
            <button
              className="primary"
              onClick={() =>
                go(picked.target || (c === selected ? siteFor(st.site) : world.sites[0]))
              }
            >
              Continue story
            </button>
          </>
        )}
        <hr />
        <div className="ex-kicker">
          {quantity(pages.length, 'box', 'boxes')} · {keepsakes.length}/64 field pages
        </div>
        <h3>Found in the field</h3>
        <p>
          {quantity(Object.values(logs.studies).filter((n) => n >= 2).length, 'report')} ·{' '}
          {quantity(logs.voyages, 'freight run')} · {quantity(logs.spares, 'spare part')}
        </p>
        {parcel && (
          <div className="ef-pickup">
            <label>
              Ready to collect · {quantity(parcelSites.length, 'parcel')}
              <select
                aria-label="Choose a parcel"
                value={parcel}
                onChange={(e) => selectParcel(e.target.value)}
              >
                {parcelSites.map(([id]) => (
                  <option key={id} value={id}>
                    {worlds[siteFor(id).world].name} · {siteFor(id).name}
                  </option>
                ))}
              </select>
            </label>
            <button onClick={() => go(siteFor(parcel), 'Habitat')}>Go to the habitat</button>
          </div>
        )}
        {page ? (
          <>
            <select aria-label="Field page" value={page} onChange={(e) => read(e.target.value)}>
              {keepsakes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
            <p>{fieldNotes[page].page}</p>
          </>
        ) : (
          <p>
            Take a reading at an observation plot. File the report and follow the directions to the
            box.
          </p>
        )}
      </section>
    </div>
  );
}

export function Story({ st, board, here, act, go, walk }) {
  const arc = chapter(st),
    there = arc.target && arc.target.id !== st.site;
  const due = here?.id === arc.stop && !there;
  const destination = board.pins[arc.stop];
  return (
    <article className="ef-letter">
      <div className="ex-kicker">
        {arc.keeper} · {arc.step}/4
      </div>
      <h3>{arc.title}</h3>
      {arc.step === 4 ? (
        <>
          <p>{arc.route.ending}</p>
          <small>Kept · {arc.route.keepsake}</small>
          <p>{benefits[arc.choice]}</p>
        </>
      ) : there ? (
        <>
          <p>
            {arc.step === 2
              ? 'Your findings are ready. Take them to the next outpost.'
              : arc.step === 3
                ? 'A reply has reached the original outpost.'
                : 'The evidence is still at your first stop.'}
          </p>
          <button className="primary" onClick={() => go(arc.target)}>
            Travel to {worlds[arc.target.world].name}
          </button>
        </>
      ) : !due ? (
        <>
          <p>{arc.route?.label || 'Someone at the outpost has a request.'}</p>
          <button className="primary" onClick={() => walk(destination)}>
            Walk to {destination.name}
          </button>
        </>
      ) : arc.step === 0 ? (
        <>
          <p>{arc.opening}</p>
          {arc.branches.map((b, i) => (
            <button className="ef-option" key={b.label} onClick={() => act('accept', i)}>
              {b.label}
              <small>{benefits[i]}</small>
            </button>
          ))}
        </>
      ) : arc.step === 3 ? (
        <>
          <p>{arc.route.ending}</p>
          <button className="primary" onClick={() => act('reply')}>
            Keep the letter
          </button>
        </>
      ) : (
        <>
          <p>{arc.step === 1 ? arc.route.clue : arc.route.receipt}</p>
          <Order
            key={arc.step}
            seed={board.seed + arc.step}
            labels={arc.step === 1 ? arc.route.pick : arc.route.handOver}
            answer={(value) => act('reply', value)}
          />
        </>
      )}
    </article>
  );
}
export function Survey({ st, board, here, apply, onActivity }) {
  const pin = chart(board.site)[here.id],
    marks = surveyed(st, board.site),
    done = marks & (1 << pin.i),
    need = effort(st, pin);
  const [take, collect] = useState(true);
  const habitat = st.health[board.world.id] ?? 3;
  return (
    <>
      <div className="ex-kicker">
        {pin.kind} · {done ? 'Mapped' : need + ' provisions'}
      </div>
      <h3>{pin.title}</h3>
      {done ? (
        <>
          <p>Mapped in your travel chart. The habitat is at {habitat}/5.</p>
          {onActivity && (
            <button className="primary" onClick={() => onActivity(guides[pin.i])}>
              Open {links[pin.i]}
            </button>
          )}
        </>
      ) : pin.i === 4 && countMarks(marks) < 3 ? (
        <p>Map three other landmarks to open the vault.</p>
      ) : need > st.supplies ? (
        <p>Rest to replenish your provisions.</p>
      ) : (
        <>
          <p>{pin.question}</p>
          <Order
            labels={[pin.right, ...pin.options.filter((id) => id !== pin.right)]}
            seed={board.seed + pin.i}
            answer={(answer) =>
              apply(
                { type: 'survey', index: pin.i, answer, collect: take },
                'Survey filed in the chart.'
              )
            }
          />
          <p>After a correct answer</p>
          <div className="ex-actions">
            <button
              aria-pressed={take && habitat > 1}
              disabled={habitat <= 1}
              onClick={() => collect(true)}
            >
              Take a sample
            </button>
            <button aria-pressed={!take || habitat <= 1} onClick={() => collect(false)}>
              Protect for a fare
            </button>
          </div>
        </>
      )}
    </>
  );
}

export function Workshop({ st, act, apply, sail }) {
  const data = field(st);
  const [yard, open] = useState(false);
  if (yard) return <Boatyard st={st} data={data} act={act} back={() => open(false)} />;
  return (
    <>
      <div className="ex-kicker">
        Field station · {data.spares} spare {data.spares === 1 ? 'part' : 'parts'}
      </div>
      <h3>{st.ship ? 'Freight office' : 'Shipyard'}</h3>
      {st.ship ? (
        <>
          <p>
            Take a parcel to {worlds[nextPort(st).world].name} and earn{' '}
            {data.flag === 'color_red' ? 'two fares' : 'one fare'}. A voyage takes one day.
          </p>
          <button className="primary" onClick={sail}>
            {data.boat?.site === st.site && data.boat?.port === nextPort(st).id
              ? 'Resume run'
              : 'Pilot your ship'}
          </button>
          <button className="ex-link" onClick={() => open(true)}>
            {data.flag ? 'Change pennant' : 'Outfit ship'}
          </button>
          {data.flag && <p>{flags.find((f) => f.id === data.flag).reward}</p>}
        </>
      ) : (
        <>
          <p>
            Map landmarks to collect samples. Build once to unlock free one-day travel and freight
            runs.
          </p>
          <button
            className="primary"
            disabled={st.samples < 6}
            onClick={() => apply({ type: 'build' }, 'The hull is ready.')}
          >
            Build ship · {Math.min(6, st.samples)}/6 samples
          </button>
        </>
      )}
      <p>Earn parts at the survey desk and in field boxes.</p>
      {fittings.map(([name, cost, note], i) => {
        const fitted = !!(data.gear & (1 << i));
        return (
          <button
            className="ef-option"
            key={name}
            disabled={fitted || data.spares < cost}
            onClick={() => act('fit', i)}
          >
            {name} · {fitted ? 'Fitted' : cost + ' parts'}
            <small>{note}</small>
          </button>
        );
      })}
    </>
  );
}

export function Research({ st, board, here, act, walk, scout }) {
  const { world, site, source, record, cache } = board;
  const recordPage = fieldNotes[world.type],
    level = progress(st);
  if (level === 3)
    return (
      <>
        <div className="ex-kicker">Field page · {world.type}</div>
        <h3>{world.activity}</h3>
        <p>{recordPage.page}</p>
        <button onClick={() => walk(board.inn)}>Go to field station</button>
      </>
    );
  if (level === 2 && here?.id === 'cache')
    return (
      <>
        <h3>The survey box</h3>
        <p>
          A page from an earlier trip, a spare part, fresh provisions and a sample of{' '}
          {world.resource}.
        </p>
        <button className="primary" onClick={() => act('claim')}>
          Open the box
        </button>
      </>
    );
  if (level === 2)
    return (
      <>
        <div className="ex-kicker">Report filed · {world.type}</div>
        <h3>A pencilled route</h3>
        <p>
          Count squares from the survey desk. Read each pair from left to right, direction then
          distance.
        </p>
        <Clue tags={bearings(board).flatMap(([key, n]) => [key, 'num_' + n])} />
        <p>
          {scout
            ? 'Your marker shows the box.'
            : 'The box appears when you come within two squares.'}
        </p>
        {scout ? (
          <button className="primary" onClick={() => walk(cache)}>
            Follow the marker
          </button>
        ) : (
          here?.id !== 'record' && <button onClick={() => walk(record)}>Return to desk</button>
        )}
      </>
    );
  if (level === 0 && here?.id === 'source')
    return <Reading key={st.turn} st={st} submit={(n) => act('read', n)} />;
  return (
    <>
      <div className="ex-kicker">{site.name}</div>
      <h3>{world.activity}</h3>
      {level === 0 ? (
        <>
          <p>
            Take a reading at the observation plot, then file it across the water for parts and a
            fare.
          </p>
          <button className="primary" onClick={() => walk(source)}>
            Walk to observation plot
          </button>
        </>
      ) : (
        <>
          <p>{recordPage.finding}</p>
          {here?.id === 'record' ? (
            <>
              <p>{recordPage.question}</p>
              <Order
                labels={recordPage.labels}
                seed={board.seed + 78}
                answer={(value) => act('report', value)}
              />
            </>
          ) : (
            <button className="primary" onClick={() => walk(record)}>
              Walk to survey desk
            </button>
          )}
        </>
      )}
    </>
  );
}

export function Landing({ here, board, cross, ownShip }) {
  const [, name, verb, detail] = board.vehicle;
  const east = here.id === 'west';
  const [personal, sail] = useState(false);
  return (
    <>
      <div className="ex-kicker">
        {here.name} · {name}
      </div>
      <h3>{personal ? 'Set sail' : verb}</h3>
      {ownShip && board.vehicle[0] === 'ferry' && (
        <button aria-pressed={personal} onClick={() => sail(!personal)}>
          {personal ? 'Take the ferry instead' : 'Use your own ship'}
        </button>
      )}
      <p>{detail}</p>
      <p>Choose {east ? 'east' : 'west'} to reach the other landing. The crossing is free.</p>
      <Order
        labels={east ? ['sharq', 'janub', 'gharb'] : ['gharb', 'sharq', 'shamal']}
        seed={board.seed + (east ? 145 : 149)}
        answer={(word) => cross(word, personal)}
      />
      {board.vehicle[0] === 'horse' && (
        <small>After the first ride, borrow a horse for the trail.</small>
      )}
    </>
  );
}

function Boatyard({ st, data, act, back }) {
  const plan = plans[data.fitted],
    level = data.fitted;
  return (
    <>
      <div className="ex-kicker">Station boatyard · {level}/3</div>
      <h3>{plan?.name || 'Choose your pennant'}</h3>
      <svg
        className={'ef-plan ' + (data.flag || '')}
        viewBox="0 0 116 53"
        role="img"
        aria-label="Outfitting the survey ship"
        shapeRendering="crispEdges"
      >
        <rect width="116" height="53" fill="var(--surface-frame-soft)" />
        <path d="M0 43h116v10H0z" fill="var(--field-lake)" />
        <path d="M9 37h98l-6 5h-4l-6 5H26l-9-5z" fill="var(--ink)" />
        <path
          d="M16 38h84l-9 7H26z"
          fill={level ? 'var(--accent-dark)' : 'var(--surface-panel-shade)'}
        />
        <path d="M14 37h90v2H14zM22 41h72v1H22z" fill="var(--accent-light)" />
        <path d="M57 6h2v31h-2z" fill="var(--accent)" />
        {level > 1 && <path d="M22 37L57 11L86 36" stroke="var(--ink-on-dark-muted)" fill="none" />}
        {level > 2 && <path d="M54 11v22H29zM62 15v18h19z" fill="var(--surface-panel-light)" />}
        {data.flag && <path d="M58 4h16l-5 3 5 3H58z" fill="var(--flag)" />}
        <path
          d="M4 45h11v1H4zM99 48h13v1H99zM29 50h18v1H29zM72 48h8v1h-8z"
          fill="var(--surface-panel-light)"
        />
      </svg>
      {plan ? (
        <>
          <p>{plan.prompt}</p>
          <Order
            key={level}
            seed={siteFor(st.site).seed + level}
            labels={plan.labels}
            answer={(value) => act('assemble', value)}
          />
        </>
      ) : (
        <>
          <p>Each colour carries a different commission. You can change it at any field station.</p>
          {flags.map((f) => (
            <button
              key={f.id}
              className={'ef-option ef-pennant ' + f.id}
              aria-pressed={data.flag === f.id}
              onClick={() => act('flag', f.id)}
            >
              <span>{f.name}</span>
              <bdi dir="rtl" lang="ar">
                {WORDS[f.id].ar}
              </bdi>{' '}
              · {WORDS[f.id].tr}
              <small>{f.reward}</small>
            </button>
          ))}
        </>
      )}
      <button className="ex-link" onClick={back}>
        Back to station
      </button>
    </>
  );
}
