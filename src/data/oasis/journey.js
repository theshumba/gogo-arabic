// Story and control practice only. Word recall stays in opening's existing learning record.
export const freshOasisJourney = () => ({ version: 1, road: { introduced: false, runSteps: 0, ledgeCrossed: false, strawFound: false } });
export function validateOasisJourney(value) {
  const road = value?.road;
  if (value?.version !== 1 || !road || ['introduced', 'ledgeCrossed', 'strawFound'].some((key) => typeof road[key] !== 'boolean') || !Number.isInteger(road.runSteps) || road.runSteps < 0 || road.runSteps > 6 || road.runSteps && !road.introduced) throw new Error('This Oasis journey record is invalid. Your current game has not changed.');
  return { version: 1, road: { introduced: road.introduced, runSteps: road.runSteps, ledgeCrossed: road.ledgeCrossed, strawFound: road.strawFound } };
}
export function roadObjective(map, journey) {
  if (map !== 'northroad') return null;
  const road = journey.road;
  return !road.introduced ? 'Look at the sign beside the long path to try running.' : road.runSteps < 6 ? 'Choose Run or hold Shift, then follow the path towards the camel pen.' : !road.strawFound ? 'Look for straw on the feed stand inside the camel pen.' : !road.ledgeCrossed ? 'The grove gate is north. On the way home, hop down the low ledge.' : 'Follow the northern gate into the groves, or return south to Palm Village.';
}
