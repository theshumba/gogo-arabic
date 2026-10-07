import { freshSpringRoute, validateSpringRoute } from './springRoute.js';
export const SPRING_ECHO_WORDS = ['maa', 'jamal', 'birka'];
export const freshSpring = () => ({ supply: 'idle', requestHeard: false, supported: false, discoveries: [], echoVisited: false, recorded: {}, attempts: [], route: freshSpringRoute() });
export function validateSpring(value) {
  if (value === undefined) return freshSpring();
  const fail = () => { throw new Error('This Spring record is invalid. Your current game has not changed.'); };
  if (!value || !['idle','requested','carrying','delivered'].includes(value.supply) || ['requestHeard','supported','echoVisited'].some((id) => typeof value[id] !== 'boolean') || value.supply === 'idle' && value.requestHeard || !Array.isArray(value.discoveries) || value.discoveries.length > 2 || new Set(value.discoveries).size !== value.discoveries.length || value.discoveries.some((id) => !['ledge','cave'].includes(id)) || !value.recorded || typeof value.recorded !== 'object' || Array.isArray(value.recorded) || Object.entries(value.recorded).some(([id, at]) => !SPRING_ECHO_WORDS.includes(id) || !Number.isFinite(at) || at <= 0) || !Array.isArray(value.attempts) || value.attempts.length > 24) fail();
  const tokens = new Set(), attempts = value.attempts.map((a) => {
    if (!a || typeof a.token !== 'string' || !a.token || tokens.has(a.token) || !['maa','nabta'].includes(a.selected) || !Number.isFinite(a.at) || a.at <= 0 || typeof a.supported !== 'boolean' || a.correct !== (a.selected === 'maa')) fail();
    tokens.add(a.token); return { token: a.token, selected: a.selected, correct: a.correct, supported: a.supported, at: a.at, task: 'heard-request-with-world-cues' };
  });
  return { supply: value.supply, requestHeard: value.requestHeard, supported: value.supported, discoveries: [...value.discoveries], echoVisited: value.echoVisited, recorded: { ...value.recorded }, attempts, route: validateSpringRoute(value.route) };
}
export function springObjective(map, spring = freshSpring()) {
  if (!['springpool','waterfallledge','reedbanks','caveentry','cavepool'].includes(map)) return null;
  const route = spring.route || freshSpringRoute();
  if (route.phase === 'talking') return 'Return to Khadija at the Spring table to continue the water-route conversation.';
  if (route.phase === 'searching') return 'Compare three outlets: below the stones, above the pool and behind the waterfall. Khadija described blue.';
  if (route.phase === 'opened') return 'Water reaches the reed-bank planting bed. Return to Khadija at the Spring table and report where you found the source.';
  if (route.phase === 'returned') return 'Khadija remembers the blue route behind the waterfall. The reed-bank bed has water. Study or prepare for her Spring trial.';
  if (map === 'cavepool') return 'Try a model word at the pool or notes. Speaking and recording are optional. Return south through the outer cave.';
  if (map === 'caveentry') return 'Look at the notes beside the falls, then go through the northern arch to the echo pool.';
  if (map === 'waterfallledge') return 'Look at the ledge marker. Follow the eastern cliff to the cave entrance.';
  if (map === 'reedbanks') return spring.supply === 'requested' ? 'Hear Khadija’s request again, then choose its supply on the drying shelf or worktable.' : spring.supply === 'carrying' ? 'Take the water jar west to Khadija’s table beside the Spring.' : 'The drying shelf and worktable face the reed pool. Return west to Khadija.';
  return spring.supply === 'idle' ? 'Meet Khadija beside the western table to find the missing water route. The eastern stones lead to the waterfall ledge.' : spring.supply === 'requested' ? 'Follow the eastern path to the reed banks for Khadija’s supply.' : spring.supply === 'carrying' ? 'Put the water jar on Khadija’s clear table.' : !spring.echoVisited ? 'Khadija remembers your help. Follow the eastern stones and find the quiet pool behind the falls.' : 'The jar is on Khadija’s table and the echo pool is in your journal. Return west to the Groves whenever you wish.';
}
