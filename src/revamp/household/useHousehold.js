import { householdMilestones, noteMilestones } from '../progress/trades.js';
import { useState, useCallback, useRef } from 'react';
import {
  joinHousehold,
  readHousehold,
  reconcile,
  saveHousehold,
  updateHousehold,
} from './ledger.js';

const unavailable = 'Storage unavailable. Changes this visit cannot be saved.';
function start() {
  try {
    return { book: readHousehold(), warning: '' };
  } catch {
    return {
      book: joinHousehold(),
      warning: 'Could not open this save. You can explore without changing it.',
    };
  }
}

export function useHousehold() {
  const [active, set] = useState(start);
  const current = useRef(active);
  const commit = useCallback((next) => {
    const { book, warning } = current.current;
    if (!next || next === book) return !warning;
    let result;
    if (warning) result = { book: reconcile(next), warning };
    else
      try {
        result = { book: saveHousehold(book, next), warning: '' };
      } catch (e) {
        result = {
          book: reconcile(next),
          warning: e.message?.startsWith('Another visit') ? e.message : unavailable,
        };
      }
    if (!result.warning) noteMilestones(householdMilestones(result.book));
    current.current = result;
    set(result);
    return !result.warning;
  }, []);
  const change = useCallback(
    (part, next) => commit(updateHousehold(current.current.book, part, next)),
    [commit]
  );
  return { ...active, commit, change };
}
