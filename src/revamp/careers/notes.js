import { distanceToStop } from './puzzles.js';

// At the fourth Practice node the apprentice can consult a trade-specific
// aid. These measure and annotate the board instead of playing a move.
export const fieldNotes = {
  steps: ['Checklist', 'See the step immediately after a named task.'],
  agenda: ['Time card', 'Check a fixed slot in the timetable.'],
  inspect: ['Inspection frame', 'Count corrections left in each row.'],
  sort: ['Manifest', 'Count the remaining lots for each range.'],
  weigh: ['Packing slip', 'See the difference and the smallest number of boxes for a full load.'],
  path: ['Trail gauge', 'Read the shortest distance to the next stop.'],
  weave: ['Repeat chart', 'Read the number of shifts remaining on each row.'],
  flow: ['Grid tracing', 'See the rows used by the workshop plan.'],
};
export function readNotes(p) {
  const steps = p.chosen.length;
  switch (p.kind) {
    case 'steps': {
      const i = Math.min(steps + 1, p.order.length - 1);
      return p.order[i - 1] + ' comes just before ' + p.order[i] + '.';
    }
    case 'agenda': {
      const k = Math.min(steps + 1, p.order.length - 1);
      return 'The booking for slot ' + (k + 1) + ' is ' + p.order[k] + '.';
    }
    case 'weigh': {
      const diff = p.target - p.total;
      return (
        (diff < 0 ? 'Remove ' : 'Add ') +
        Math.abs(diff) +
        ' ' +
        p.noun +
        '. The shortest packing list uses ' +
        p.par +
        ' ' +
        (p.par === 1 ? 'box' : 'boxes') +
        '.'
      );
    }
    case 'inspect': {
      const left = [0, 0, 0];
      for (const i of p.faults) if (!p.chosen.includes(i)) left[Math.floor(i / p.n)]++;
      return 'Changes left, top to bottom · ' + left.join(' / ');
    }
    case 'sort': {
      const pending = p.lots.slice(steps);
      return (
        p.lanes
          .map(
            (lane, i) =>
              lane + ' ' + pending.filter((n) => Math.floor((n - 1) / p.span) === i).length
          )
          .join(' · ') + ' remaining'
      );
    }
    case 'flow': {
      const rows = [1, 2, 3, 4].map(
        (y) => p.route.filter((v) => Math.floor(v / 4) === y - 1).length
      );
      return 'One solution uses these tile counts from top to bottom · ' + rows.join(' / ');
    }
    case 'weave': {
      const remaining = p.fabric.map((row, i) => row.indexOf(p.target[i][0]));
      return 'Shifts remaining, top to bottom · ' + remaining.join(' / ');
    }
    case 'path': {
      const n = distanceToStop(p);
      return (
        (p.visited ? p.end : p.via) +
        ' is ' +
        n +
        (n === 1 ? ' step' : ' steps') +
        ' away by the shortest route.'
      );
    }
  }
}
