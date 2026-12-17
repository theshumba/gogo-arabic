// Keep rehearsal data outside the runtime and actual keepsakes.
import { empty, canOpen, done, previous } from '../../../src/revamp/threeRoads/archive.js';
import { step, page } from '../../../src/revamp/threeRoads/route.js';
export function play(s, second = false) {
  const { kind, part, job, talk, prompt, r } = page(s);
  if (job?.kind === 'amend' && (r.fixed ?? 0) < job.target.length)
    return step(s, 'amend', job.target[r.fixed ?? 0]);
  if (kind === 'talk') return step(s, kind, second && talk.options[1].good ? 1 : 0);
  if (kind === 'write') return step(s, kind, part.line[0]);
  if (kind === 'final') return step(s, kind, prompt.right);
  if (kind === 'read') return step(s, kind, job?.target ?? job?.goal);
  throw Error('No more pages');
}
export function walkTo(id) {
  let s = empty();
  if (!canOpen(s, id)) {
    const prior = previous(id);
    if (!prior) throw Error('No previous stop ' + id);
    s = walkTo(prior);
    let calls = 0;
    while (!done(s, prior)) {
      if (++calls > 120) throw Error('Cannot complete ' + prior);
      s = play(s);
    }
  }
  return step(s, 'go', id);
}
