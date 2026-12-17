import { mix } from '../../../study/text.js';
import { HOURS, jobLimit } from '../../serialLog.js';
import { rounds } from './jobs.js';
import { times } from './clock.js';
export const schedule = rounds
  .trim()
  .split('\n\n')
  .map((section, i) => {
    const [header, ...rows] = section.split('\n').map((s) => s.split('|'));
    const [number, tick, ar, en] = header;
    if (+number !== i + 1 || rows.length !== 4) throw Error('Incomplete morning rota');
    const duties = rows.map(([ar, en, clue, guide], k) => ({
      ar,
      en,
      clue,
      guide,
      time: times[+tick + k],
    }));
    return { ar, en, duties };
  });
export function nextDuty(file) {
  const n = file.jobs ?? 0;
  if (n >= jobLimit(file)) return null;
  const group = Math.floor(n / 4),
    at = n % 4,
    section = schedule[group];
  const duties = section.duties;
  const active = duties[at],
    remaining = duties.slice(at);
  return {
    group,
    at,
    active,
    previous: duties.slice(0, at),
    choices: mix(remaining, HOURS + ':' + group + ':' + at),
  };
}
export function assign(log, value) {
  const file = log.series?.[HOURS];
  const duty = file && nextDuty(file);
  if (!duty || duty.active.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [HOURS]: { ...file, jobs: (file.jobs ?? 0) + 1 } },
  };
}
