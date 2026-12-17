import { expect, it } from 'vitest';
import { isRoads, done } from './archive.js';
import { step, page } from './route.js';
import { play, walkTo } from '../../../scripts/revamp/threeRoads/playbook.mjs';

it('keeps one slip per person, resumes between neighbours and requires all forty original corrections', () => {
  const id = 'ROA-TEA-5';
  let s = walkTo(id),
    tally = 0;
  const owners = new Set(),
    lines = new Set();
  while (!done(s, id)) {
    const { r, job } = page(s);
    const inject = (fixed) => isRoads({ ...s, records: { ...s.records, [id]: { ...r, fixed } } });
    expect(inject(0)).toBe(false);
    expect(inject('name')).toBe(false);
    if (job?.kind !== 'amend') {
      expect(inject(1)).toBe(false);
      s = play(s);
      continue;
    }
    const at = r.fixed ?? 0;
    expect(inject(job.target.length + 1)).toBe(false);
    expect(inject(1)).toBe(true);
    expect(tally).toBe(job.previous + at);
    if (at < job.target.length) {
      const right = job.target[at];
      expect(step(s, 'read', job.target)).toBe(s);
      expect(step(s, 'amend', 1 - right)).toBe(s);
      expect(step(s, 'amend', String(right))).toBe(s);
      expect(job.sides[at][right][0]).not.toBe(job.sides[at][1 - right][0]);
      owners.add(job.owners[at]);
      lines.add(job.steps[at][0]);
      tally++;
    } else expect(step(s, 'amend', 0)).toBe(s);
    const next = play(s);
    expect(next).not.toBe(s);
    s = JSON.parse(JSON.stringify(next));
    expect(isRoads(s)).toBe(true);
    expect(s.records[id].fixed).toBe(at < job.target.length ? at + 1 : undefined);
  }
  expect([owners.size, lines.size, tally]).toEqual([40, 40, 40]);
});
it('a seat on each side of the gate leads to a different rehearsal on return', () => {
  const jobs = [];
  for (const choice of [false, true]) {
    let s = walkTo('ROA-TEA-6');
    for (let i = 0; i < 34; i++) s = play(s, choice);
    const { job } = page(JSON.parse(JSON.stringify(s)));
    jobs.push(job);
    expect(step(s, 'read', job.target)).not.toBe(s);
  }
  expect(jobs[0].steps).not.toEqual(jobs[1].steps);
  expect(jobs[0].target).not.toEqual(jobs[1].target);
});
