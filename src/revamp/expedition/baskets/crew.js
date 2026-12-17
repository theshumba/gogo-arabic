// The same operator who left the bedroom. No study credit or trade XP is
// given for opening a workroom, changing the loadout or replaying a route.
import { readCharacter, bonuses, item, loadout, mastered } from '../../character/profile.js';
import { equipment } from '../../character/equipment.js';
import { readPractice } from '../../careers/links.js';
import { careers } from '../../careers/guilds.js';
import { key, readPassport } from '../../careers/passport.js';
import { domainFor, mastery, endorsement, domains } from '../../careers/practice.js';
export const workSkills = {
  gardening: 'Spring stops return extra charge.',
  cooking: 'A packed lunch makes the first hand pulls quicker.',
  crafting: 'Insulated grips raise the heat limit.',
  trading: 'Your first delivery earns extra fares.',
  learning: 'A reading desk at each loading post returns charge.',
  riding: 'An upward motor pull costs less charge.',
  scouting: 'You can pass some headwinds without losing a pull.',
  fishing: 'Passing a spring releases extra heat.',
  care: 'The nursery receives an extra point of care on your first delivery.',
  industry: 'A workshop battery carries extra charge.',
};
export const packSkills = {
  rest: 'Return charge after this pull.',
  stride: 'Save a pull on a slow crossing.',
  steady: 'Cancel the cost of a headwind.',
  room: 'Reduce the draw on a loaded motor.',
  wrap: 'Keep the motor cooler.',
  align: 'Keep this lift level with the next pulley.',
  recover: 'Keep an extra provision on a first delivery.',
  cool: 'Release heat from the line.',
};
export function operator(p, passport, practice = {}) {
  const stats = bonuses(p),
    capacity = loadout(p).cap;
  const trade = passport?.background != null ? careers[passport.career] : null;
  const book = trade ? passport.books[passport.career] : null,
    spec = book?.focus ?? 0;
  const domain = trade ? domainFor(trade, spec) : null;
  const rank = domain ? mastery(practice[domain] || 0).rank : 0;
  const skill = domain
    ? Math.min(
        3,
        1 +
          Number(rank >= 3 || endorsement(book, spec) >= 1) +
          Number(rank >= 8 || endorsement(book, spec) === 2)
      )
    : 0;
  const powers = domain ? { [domain]: skill } : {};
  const kit = p.enabled
    ? p.kit
        .map((_, i) => equipment(p.work, item(p, i), i))
        .filter((tool) => tool && tool.wear < tool.life)
    : [];
  const battery =
    6 +
    Math.min(2, Math.floor((stats.stamina + stats.carry) / 3)) +
    Math.floor((capacity.power - 14) / 2) +
    (powers.industry || 0);
  const limit =
    6 +
    Math.min(2, Math.floor((stats.craft + stats.safety) / 3)) +
    Math.floor((capacity.heat - 13) / 2) +
    (powers.crafting || 0);
  const charge = 2 + Number(stats.focus >= 3);
  const release = 2 + Number(stats.care >= 3);
  const breeze = Number(stats.pace >= 3) + (powers.scouting || 0);
  const packing = mastered(p);
  const title = trade ? trade.title + ' · ' + trade.specs[spec] : 'Helper';
  const role = domain ? domains[domain][0] : '';
  const stamp = [
    battery,
    limit,
    charge,
    release,
    breeze,
    domain || '',
    skill,
    ...kit.map((t) => [t.uid, t.tier, t.path, t.cost, t.heat].join('.')),
  ].join('-');
  return {
    battery,
    limit,
    charge,
    release,
    breeze,
    domain,
    skill,
    packing,
    rank,
    role,
    powers,
    kit,
    title,
    stamp,
  };
}
export function readOperator(storage) {
  let passport;
  try {
    passport = readPassport((storage ?? globalThis.localStorage).getItem(key));
  } catch {
    passport = null;
  }
  return operator(readCharacter(storage), passport, readPractice(storage));
}
