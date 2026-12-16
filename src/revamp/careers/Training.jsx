import { prior, canLearn } from './lessons.js';
import { chapter } from './catalogue.js';
import { capstone } from './careerMastery.js';
import { mastered } from './service.js';
import { Exhibition } from './Exhibition.jsx';
import { useState } from 'react';
import { jobs } from './occupations.js';
import { book, gear, price, passport } from './work.js';
import { skillTree, limits, branches, gearEffect, toolPrice } from './skills.js';
import {
  domains,
  allDomains,
  domainFor,
  entitlement,
  mastery,
  playerPerks,
  endorsement,
} from './practice.js';
import { districtPlans, districtReport } from './district.js';
import { Tabs, count, Meter } from './Atelier.jsx';

function Tree({ job, b, s, act, go }) {
  const [focused, setFocus] = useState(null);
  const [confirm, ask] = useState(false);
  const tree = skillTree(job, b.focus);
  const story = chapter(job, b.focus);
  const record = b.workshops?.[b.focus];
  const known = prior(b, b.focus);
  const allowed = (n) => canLearn(story.id, known, n.index);
  const def = tree.find(allowed);
  const node = tree.find((it) => it.id === focused) || def || tree[0];
  const next = allowed(node),
    owned = known.has(node.index);
  const badge = record && mastered(record);
  const inspect = (entry, target) => {
    setFocus(entry.id);
    ask(false);
    if (target) target.focus();
  };
  function key(e, index) {
    const stride = getComputedStyle(e.currentTarget.parentElement).gridTemplateColumns.split(
      ' '
    ).length;
    const change = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: stride, ArrowUp: -stride }[e.key];
    if (!change) return;
    e.preventDefault();
    const k = index + change;
    if (!tree[k]) return;
    const el = e.currentTarget.closest('.cr-skillset').querySelector('[data-node="' + k + '"]');
    inspect(tree[k], el);
  }
  function learn() {
    if (!next || s.spare < 1) return;
    act('learn', node.index);
    ask(false);
    if (node.tier < 10) setFocus(tree[node.branch * 10 + node.tier].id);
    else setFocus(null);
  }
  return (
    <>
      <div className="cr-row cr-ends">
        <strong>{count(s.spare, 'point')} available</strong>
        <small>{known.size}/40 trained here</small>
      </div>
      <div className="cr-skillset">
        {branches.map(([name], branch) => (
          <div key={name} className="cr-tree-row">
            <small>
              {name} · {b.ranks[branch + 4 * b.focus]}/10
            </small>
            <div className="cr-nodes">
              {tree.slice(branch * 10, branch * 10 + 10).map((n) => {
                const chosen = n === node;
                const status = known.has(n.index) ? 'trained' : allowed(n) ? 'next' : 'locked';
                const index = branch * 10 + n.tier - 1;
                return (
                  <button
                    key={n.id}
                    data-node={index}
                    tabIndex={chosen ? 0 : -1}
                    aria-pressed={chosen}
                    aria-label={n.track + ' ' + n.tier + ' · ' + n.skill + ' · ' + status}
                    title={n.skill + ' · ' + n.field}
                    data-status={status}
                    onClick={() => inspect(n)}
                    onKeyDown={(e) => key(e, index)}
                  >
                    {n.tier}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <section className="cr-ticket cr-stack">
        <small>
          {node.track} · Step {node.tier}
        </small>
        <strong>{node.skill}</strong>
        <p>{node.field}</p>
        <p>{node.effect}</p>
        {next ? (
          <button
            className="cr-primary"
            disabled={!s.spare}
            aria-label={'Train ' + node.track}
            onClick={learn}
          >
            {s.spare ? 'Train for 1 point' : 'Finish an order or a commission first'}
          </button>
        ) : (
          <div className="cr-row">
            {owned ? (
              <small>Trained</small>
            ) : (
              <>
                <small>Learn either</small>
                {node.parents.map((i) => (
                  <button key={i} onClick={() => inspect(tree[i])}>
                    {tree[i].track} {tree[i].tier} · {tree[i].skill}
                  </button>
                ))}
              </>
            )}
            {owned && def && <button onClick={() => inspect(def)}>Next open step</button>}
          </div>
        )}
      </section>
      <p>
        Start with any step 1. A step opens the next one in its row and a crossing into another row.
        Choose a locked step to see both ways in. Rank benefits apply across this trade. The other
        effects belong to {job.specs[b.focus].toLowerCase()}.
      </p>
      <div className="cr-ticket cr-stack">
        <strong>
          {story.capstone} · {badge ? 'Mastered' : 'Master trial'}
        </strong>
        <p>{capstone(story.id).text}</p>
        <button onClick={() => go('Workshop')}>Visit {story.title}</button>
      </div>
      {confirm ? (
        <div className="cr-row">
          <p>Choose which points to return. Your XP, tools and work records stay with you.</p>
          <button
            onClick={() => {
              act('respec');
              setFocus(null);
              ask(false);
            }}
          >
            Refund all points
          </button>
          <button
            disabled={!known.size}
            onClick={() => {
              act('returnSpec');
              setFocus(null);
              ask(false);
            }}
          >
            Refund {job.specs[b.focus]} only
          </button>
          <button onClick={() => ask(false)}>Keep skills</button>
        </div>
      ) : (
        <button disabled={!b.ranks.some(Boolean)} onClick={() => ask(true)}>
          Refund all {job.title.toLowerCase()} skills
        </button>
      )}
    </>
  );
}
export function Skills(props) {
  return (
    <div className="cr-stack">
      <Tabs {...props} />
      <Tree {...props} key={props.job.title + props.b.focus} />
    </div>
  );
}
export function Gear({ b, job, act, station, go }) {
  const workshop = chapter(job, b.focus);
  return (
    <div className="cr-stack">
      <h3>{job.title} tools</h3>
      <p>Fit one tool at a time. Bought tools stay in your chest.</p>
      {[
        [1, job.tool],
        [2, job.instrument],
      ].map(([id, name]) => {
        const cost = toolPrice(station.info, id);
        const owned = Boolean(b.tools & id);
        const fitted = b.equipped === id;
        return (
          <div key={name} className="cr-branch">
            <div>
              <strong>{name}</strong>
              <p>{gearEffect[id]}</p>
            </div>
            <button
              aria-pressed={fitted}
              disabled={!owned && b.tokens < cost}
              onClick={() => act('equip', fitted ? 0 : id)}
            >
              {fitted ? 'Put away' : owned ? 'Fit tool' : 'Buy · ' + cost}
            </button>
          </div>
        );
      })}
      <div className="cr-branch">
        <div>
          <strong>{workshop.tool}</strong>
          <p>
            {b.workshops?.[b.focus]?.complete
              ? 'Collect at Specialist kit for a free first use each shift.'
              : 'Finish the first chapter in ' + job.specs[b.focus] + ' to earn it.'}
          </p>
        </div>
        <button onClick={() => go('Workshop')}>Specialist kit</button>
      </div>
      <h3>Permanent upgrades</h3>
      {gear.map(([name, effect], i) => {
        const max = i === 2 ? 1 : 5;
        const complete = b.gear[i] >= max;
        return (
          <div key={name} className="cr-branch">
            <div>
              <strong>
                {name} · {b.gear[i]} / {max}
              </strong>
              <p>{effect}.</p>
            </div>
            <button disabled={complete || b.tokens < price(b, i)} onClick={() => act('buy', i)}>
              {complete ? 'Fitted' : price(b, i) + ' tokens'}
            </button>
          </div>
        );
      })}
      <small>Use career tokens here. Story coins stay in your pocket.</small>
    </div>
  );
}

function matching(domain) {
  return jobs.flatMap((job) =>
    job.specs.flatMap((name, spec) =>
      domainFor(job, spec) === domain ? [{ job, spec, name }] : []
    )
  );
}
const tips = {
  gardening: 'Harvest ripe beds or gather food on the foraging path.',
  cooking: 'Prepare dishes in the kitchen.',
  crafting: 'Open the furniture catalogue in the workshop and build a piece.',
  trading: 'Sell a crop or a dish to a neighbour.',
  learning: 'Match a new item independently at the long table.',
  riding: 'Travel to a new stop by mount.',
  scouting: 'Survey an unmarked point on an expedition.',
  fishing: 'Catch a fish at the shore.',
  care: 'Earn trust by meeting an animal’s needs in the sanctuary.',
  industry: 'Make supplies at a workshop station.',
};
const places = {
  gardening: ['homestead', 'garden', 'Garden'],
  cooking: ['homestead', 'kitchen', 'Kitchen'],
  crafting: ['homestead', 'workshop', 'Workshop'],
  trading: ['town', 'My shop', 'Shop'],
  learning: ['study', undefined, 'Study room'],
  riding: ['expedition', 'Travel', 'Travel'],
  scouting: ['expedition', 'Field', 'Expeditions'],
  fishing: ['nature', 'fish', 'Shore'],
  care: ['nature', 'sanctuary', 'Sanctuary'],
  industry: ['homestead', 'workshop', 'Workshop'],
};
export function Practice({
  b,
  job,
  units,
  state,
  act,
  switchSpecialism,
  onActivity,
  openDomain,
  onSection,
}) {
  const active = domainFor(job, b.focus);
  const [domain, pick] = useState(openDomain || active);
  const [label, key, effect] = domains[domain];
  const [where, section, room] = places[domain];
  const total = units[domain] || 0;
  const xp = entitlement(state, domain, total);
  const earned = playerPerks(state, jobs)[key];
  const list = matching(domain);
  const cap = b.earned >= limits.points;
  return (
    <div className="cr-stack">
      <div className="cr-two cr-domains">
        {allDomains.map((k) => {
          const remaining = entitlement(state, k, units[k] || 0);
          return (
            <button
              key={k}
              aria-pressed={domain === k}
              onClick={() => {
                pick(k);
                onSection?.('Practice ' + k);
              }}
            >
              <strong>{domains[k][0]}</strong>
              <small>
                {remaining
                  ? remaining + ' XP available'
                  : 'Mastery ' + mastery(units[k] || 0).rank + ' / 10'}
              </small>
            </button>
          );
        })}
      </div>
      <section className="cr-ticket cr-stack">
        <div className="cr-row cr-ends">
          <h3>{label}</h3>
          <small>
            {total} recorded · {state.claimed?.[domain] || 0} XP used
          </small>
        </div>
        <p>
          {tips[domain]} Every three recorded uses give one career XP to a matching job, once across
          the whole account.
        </p>
        {onActivity && <button onClick={() => onActivity(where, section)}>Visit {room}</button>}
        <Meter name="Mastery" value={mastery(total).rank} max={10} />
        <small>
          {mastery(total).next
            ? 'Next rank at ' + mastery(total).next + ' uses.'
            : 'Mastery complete.'}{' '}
          Account bonus · +{earned} {effect}.
        </small>
        <small>
          Spend 3 XP from this activity to allow one extra move for gold in every matching trade. At
          12 spent, earn another XP per matching commission.
        </small>
        {domain === active ? (
          <button
            disabled={!xp || cap}
            className="cr-primary"
            onClick={() => act('claim', { domain, total })}
          >
            {cap
              ? 'Rank full. Pick a different job.'
              : xp
                ? 'Add ' + Math.min(120 - b.earned, xp) + ' XP to ' + job.title
                : 'Next XP in ' + count(3 - (total % 3), 'use')}
          </button>
        ) : (
          <p>Choose a matching specialism below to spend this experience.</p>
        )}
        <div className="cr-row">
          {list.map(({ job: j, spec, name }) => (
            <button
              key={j.title + spec}
              aria-pressed={j.index === job.index && b.focus === spec}
              onClick={() => switchSpecialism(j.index, spec)}
            >
              {j.title} · {name}
            </button>
          ))}
        </div>
      </section>
      <small>Career XP and trade bonuses cannot change Arabic answers, time or scores.</small>
    </div>
  );
}

function Passport({ state, b, s, job, act }) {
  const [confirm, ask] = useState(false);
  const sum = Object.values(state.books).reduce((a, c) => a + c.orders, 0);
  const projects = Object.values(state.books).reduce(
    (a, c) => a + c.completed.reduce((n, v) => n + v, 0),
    0
  );
  const prestige = b.prestige < limits.prestige;
  return (
    <div className="cr-stack">
      <h3>{job.title} · Trade passport</h3>
      <Meter
        name={'Rank ' + s.level + ' / 40 · Career XP'}
        value={Math.min(120, b.earned)}
        max={120}
      />
      {job.specs.map((name, k) => {
        const [, , bonus] = domains[domainFor(job, k)];
        return (
          <div key={name} className="cr-row cr-ends">
            <div>
              <strong>{name}</strong>
              <p>
                {count(b.completed[k], 'commission')} ·{' '}
                {['No seal', 'Bronze', 'Silver', 'Gold'][b.ratings[k]]}
              </p>
            </div>
            <small>
              +{endorsement(b, k)} {bonus}
            </small>
          </div>
        );
      })}
      <section className="cr-ticket cr-stack">
        <strong>
          Prestige · {b.prestige} / {limits.prestige}
        </strong>
        <p>
          At 120 XP, start this trade again with your tools, tokens, completed commissions and best
          seals. Each prestige adds one token to its commissions and one energy to every trade, up
          to six account energy.
        </p>
        {confirm ? (
          <div className="cr-row">
            <p>Reset {job.title} to rank 1 and clear its allocated skills?</p>
            <button
              onClick={() => {
                act('prestige');
                ask(false);
              }}
            >
              Begin next apprenticeship
            </button>
            <button onClick={() => ask(false)}>Keep current rank</button>
          </div>
        ) : (
          <button disabled={!prestige || b.earned < 120} onClick={() => ask(true)}>
            {prestige ? 'Start prestige' : 'All three prestige seals earned'}
          </button>
        )}
      </section>
      <details>
        <summary>How ranks and bonuses work</summary>
        <p>
          Every three XP raise your rank by one. At rank 10 your trade adds one energy across its
          district. This stays after prestige.
        </p>
        <p>
          Starting energy is 8, plus background, equipment, skills, district and prestige bonuses.
          Above 40, each two extra energy give one more slot. Energy caps at 60 and your special
          resource at 12.
        </p>
        <p>
          Three completed jobs in a specialism open its advanced boards and ultimate. After six,
          each job adds 2 more tokens and another XP. Eight points in that specialism unlock its
          ultimate early.
        </p>
        <p>
          Each commission pays your base rate, specialism premium, quality, skill and partner
          bonuses, up to 80 tokens and 12 XP. Orders pay the base rate and matching premium. A large
          order doubles its pay.
        </p>
        <p>
          Use two commissions in a specialism, or one commission with four skill points, to unlock
          its first account bonus. Complete five with 20 assigned points or a prestige for the
          second. Only your strongest version of each bonus applies.
        </p>
      </details>
      <h3>District seals</h3>
      <p>
        {count(sum, 'order')} · {count(projects, 'commission')} across all careers
      </p>
      <div className="cr-two">
        {passport(state).map(({ district, orders, bonus }, i) => {
          const trained = jobs.filter(
            (j) =>
              j.district === i &&
              state.books[j.index] &&
              (book({ ...state, career: j.index }).earned > 0 || state.books[j.index].prestige)
          ).length;
          return (
            <div key={district} className="cr-ticket">
              <strong>{district}</strong>
              <p>
                {trained} trades · {orders} orders · +{bonus} energy
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Projects({ state, job, switchSpecialism, go }) {
  const [chosen, pick] = useState(job.district);
  const plan = districtReport(state, chosen);
  const reports = districtPlans.map((_, i) => districtReport(state, i));
  function take(t) {
    switchSpecialism(t.job.index, t.spec);
    go('Commissions');
  }
  return (
    <div className="cr-stack">
      <select
        aria-label="District project"
        value={chosen}
        onChange={(e) => pick(Number(e.target.value))}
      >
        {reports.map((d) => (
          <option key={d.title} value={d.d}>
            {d.title} · {d.total} / 7
          </option>
        ))}
      </select>
      <div>
        <h3>{plan.title}</h3>
        <p>
          {plan.purpose} Complete a commission in each listed trade and specialism, in any order.
        </p>
      </div>
      <Meter name={plan.complete ? 'Open' : 'Trades involved'} value={plan.total} max={7} />
      <p>
        Two trades add bunting and four add tilework. Seven light the district lamps and unlock a
        permanent bonus for all trades.
      </p>
      <strong>{plan.benefit}</strong>
      <div className="cr-two cr-domains">
        {plan.tasks.map((t) => (
          <button key={t.task} onClick={() => take(t)} data-done={t.done}>
            <strong>
              {t.done ? 'Done · ' : ''}
              {t.task}
            </strong>
            <small>
              {t.job.title} · {t.job.specs[t.spec]}
            </small>
          </button>
        ))}
      </div>
      <p>{reports.filter((d) => d.complete).length} / 6 projects open across town.</p>
    </div>
  );
}
export function Record(props) {
  const { tab, go } = props;
  return (
    <div className="cr-stack">
      <div className="cr-gallery-tabs">
        <button aria-pressed={tab === 'Profile'} onClick={() => go('Profile')}>
          Passport
        </button>
        <button aria-pressed={tab === 'Projects'} onClick={() => go('Projects')}>
          District projects
        </button>
        <button aria-pressed={tab === 'Exhibitions'} onClick={() => go('Exhibitions')}>
          Exhibition
        </button>
      </div>
      {tab === 'Exhibitions' ? (
        <Exhibition {...props} />
      ) : tab === 'Projects' ? (
        <Projects {...props} />
      ) : (
        <Passport {...props} />
      )}
    </div>
  );
}
