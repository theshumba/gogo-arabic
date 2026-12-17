import { dirs, point } from './floor.js';
import { tools, sleeves, metal, material } from './tools.js';
import { can } from './round.js';
import { coordinate } from './guide.js';
export const buttonNames = {
  tap: 'Light',
  press: 'Heavy',
  guard: 'Guard',
  dash: 'Dodge',
  rest: 'Rest',
  lock: 'Lock',
  up: 'Up',
  left: 'Left',
  down: 'Down',
  right: 'Right',
};
export function Tool({ r, change }) {
  const tool = tools[r.tool];
  return (
    <>
      <label className="gl-choice">
        Tool
        <select
          aria-label="Tool"
          value={r.tool}
          onChange={(e) => change('tool@' + Number(e.target.value))}
        >
          {tools.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </label>
      <p>{tool.tip}</p>
      <p>
        Reach {tool.reach} · {metal(material(tool.id, r.sleeve))} ·{' '}
        {tool.recovery === 0 ? 'Ready every beat' : tool.recovery + ' to recover'}
      </p>
    </>
  );
}
export function Rack({ r, command }) {
  return (
    <div className="gl-sleeves" role="group" aria-label="Sleeves">
      {sleeves.map((v) => (
        <button
          className="gl-sleeve"
          data-sleeve={v.id}
          key={v.name}
          aria-pressed={r.sleeve === v.id}
          onClick={() => command('sleeve@' + v.id)}
          title={v.tip}
        >
          <i aria-hidden="true" />
          {v.name}
        </button>
      ))}
    </div>
  );
}
const arrows = ['up', 'right', 'down', 'left'];
function Arrow({ dir }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" width={18} height={18}>
      <path
        d="M7 3h4v2h2v2h2v2h-4v6H7V9H3V7h2V5h2z"
        transform={'rotate(' + arrows.indexOf(dir) * 90 + ' 9 9)'}
        fill="currentColor"
      />
    </svg>
  );
}
export function Deck({ r, command, aiming, toggle, full }) {
  const key = (k) => (
    <button
      type="button"
      key={k}
      aria-label={buttonNames[k]}
      data-key={k}
      onClick={() => command(k)}
      disabled={k !== 'lock' && !(aiming && Object.hasOwn(dirs, k)) && (full || !can(r, k))}
    >
      {arrows.includes(k) ? <Arrow dir={k} /> : buttonNames[k]}
    </button>
  );
  return (
    <>
      <Rack r={r} command={command} />
      <div className="gl-pad">
        <div className="gl-turn" role="group" aria-label={aiming ? 'Move aim' : 'Walk'}>
          {arrows.map(key)}
          <button
            type="button"
            onClick={toggle}
            className="gl-target"
            aria-pressed={aiming}
            aria-label="Aim with arrows"
          >
            <svg aria-hidden="true" viewBox="0 0 22 22" width={22} height={22}>
              <path
                d="M11 0v7m0 8v7M0 11h7m8 0h7M4 8V4h4m6 0h4v4m0 6v4h-4M8 18H4v-4"
                stroke="currentColor"
                strokeWidth={2}
                fill="none"
              />
              <rect fill="currentColor" x="9" y="9" width="4" height="4" />
            </svg>
          </button>
        </div>
        <div className="gl-press">{['tap', 'press', 'guard', 'dash', 'lock', 'rest'].map(key)}</div>
      </div>
    </>
  );
}
function name(cmd) {
  const [kind, num] = cmd.split('@');
  if (kind === 'aim') return coordinate(+num);
  if (kind === 'sleeve') return sleeves[num].name;
  if (kind === 'tool') return tools[num].name;
  return buttonNames[kind] || 'Lock';
}
export function Plan({ queue, commit, undo }) {
  return (
    <div className="gl-plan">
      <span>{queue.length ? queue.map(name).join(' · ') : 'Plan up to five beats.'}</span>
      <button disabled={!queue.length} onClick={undo}>
        Undo
      </button>
      <button className="gl-main-action" disabled={!queue.length} onClick={commit}>
        Play plan
      </button>
    </div>
  );
}
export function inspect(r) {
  const [x, y] = point(r.aim);
  return 'Aiming at column ' + (x + 1) + ', row ' + (y + 1);
}
