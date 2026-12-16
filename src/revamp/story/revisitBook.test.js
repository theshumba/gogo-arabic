import { it, expect } from 'vitest';
import { PALACE_STORY } from './palace.js';
const sakina = PALACE_STORY['manuscript-hall'].talk.sakina;
const speak = (facts) => sakina({ facts: { royalMasterPassed: true, ...facts } });
it('never binds the same book twice and can stay in the hall when coming back to Sakina', () => {
  const first = speak({});
  expect(first.filter((t) => t.kind === 'run')).toHaveLength(1);
  expect(first.at(-1).options[0].key).toBe('home');
  for (const heardMumRoad of [false, true]) {
    const again = speak({ boundManuscript: true, heardMumRoad, guidedSami: true });
    expect(again.some((x) => x.kind === 'run')).toBe(false);
    expect(again.some((x) => x.en.includes('sandals'))).toBe(true);
    const { options } = again.at(-1);
    expect(options[0].key).toBe('stay');
    expect(options[0].then().some((x) => x.kind === 'travel')).toBe(false);
    const echo = options.find((x) => x.key === 'knots');
    expect(!!echo).toBe(heardMumRoad);
    if (echo) expect(echo.then().filter((x) => x.ar)).toHaveLength(3);
    expect(options.at(-1).then()).toEqual([{ kind: 'travel', to: 'downstairs' }]);
  }
});
