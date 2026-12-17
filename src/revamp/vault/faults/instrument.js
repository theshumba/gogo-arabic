// A profile describes an actual extra mechanism fitted to one of the
// headworks. It belongs to that job, independent of route and crew size.
// Each action either produces a new physical reading or is blocked.
// A stopped machine can always be wound back to its last known position.
const pins = (s) => Array.from(s, Number);
export function fit(id, labels, limits, initial, target, ar, en, tip, after, ...actions) {
  return {
    id,
    labels: labels.split('|'),
    caps: pins(limits),
    first: pins(initial),
    last: pins(target),
    ar,
    en,
    tip,
    after,
    actions: actions.map(([name, move]) => ({ name, move })),
  };
}
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
export const aligned = (panel, state) => same(state, panel.last);
export function move(panel, state, key) {
  if (!Number.isInteger(key) || !panel.actions[key] || aligned(panel, state)) return;
  const candidate = panel.actions[key].move(...state);
  if (!candidate || candidate.length !== panel.caps.length || same(candidate, state)) return;
  if (candidate.every((x, i) => Number.isInteger(x) && x >= 0 && x <= panel.caps[i]))
    return candidate;
}
const code = (state) => state.join('');
// Explore the complete directed graph for the current mechanism only.
// Backtrack from the goal to give a shortest repair even after a slip.
// Invalid or jammed states get a way back rather than an invented move.
const memo = new WeakMap();
export function diagram(panel) {
  if (memo.has(panel)) return memo.get(panel);
  const states = [panel.first],
    index = new Map([[code(panel.first), 0]]);
  const routes = [],
    reverse = [];
  for (let i = 0; i < states.length; i++) {
    routes.push(
      panel.actions.map((_, j) => {
        const next = move(panel, states[i], j);
        if (!next) return -1;
        const key = code(next);
        if (!index.has(key)) {
          index.set(key, states.length);
          states.push(next);
        }
        const to = index.get(key);
        (reverse[to] ??= []).push([i, j]);
        return to;
      })
    );
  }
  const finish = index.get(code(panel.last));
  if (finish === undefined) throw Error('Unreachable reading for machine ' + panel.id);
  const queue = [finish],
    paths = new Map([[finish, '']]);
  for (const position of queue) {
    for (const [from, action] of reverse[position] ?? []) {
      if (!paths.has(from)) {
        paths.set(from, String(action) + paths.get(position));
        queue.push(from);
      }
    }
  }
  const result = {
    states,
    routes,
    finish,
    index,
    path: (state) => paths.get(index.get(code(state))),
    par: paths.get(0),
  };
  memo.set(panel, result);
  return result;
}
export function unwind(panel, tape) {
  if (typeof tape !== 'string' || tape.length > 144 || /[^0-3]/.test(tape)) return;
  let state = panel.first;
  for (const c of tape) {
    state = move(panel, state, Number(c));
    if (!state) return;
  }
  return state;
}
export function rescue(panel, tape) {
  const plan = diagram(panel);
  for (let i = tape.length; i >= 0; i--) {
    const state = unwind(panel, tape.slice(0, i));
    if (!state) continue;
    const path = plan.path(state);
    if (path !== undefined && i + path.length <= 144) return { rewind: tape.length - i, path };
  }
}
