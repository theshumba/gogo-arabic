/** Serializable town state. One simulation minute is one second of active play. */
export const SAVE_VERSION = 1;
const PHASES = ['waiting', 'mixing', 'baking', 'cooling'];
export const dayOf = (s) => Math.floor(s.minute / 1440);
export const hourOf = (s) => Math.floor((s.minute % 1440) / 60);
export const isOpen = (s) => hourOf(s) >= 6 && hourOf(s) < 20;
export const PHASE_LENGTH = { mixing: 3, baking: 6, cooling: 2 };
export function newTown() {
  return {
    version: SAVE_VERSION,
    minute: 540,
    stock: { flour: 2, water: 0, bread: 0 },
    bag: { water: 0, bread: 0 },
    phase: 'waiting',
    remaining: 0,
    batches: 0,
    helpedYasmin: false,
    channelRepaired: false,
    lastDeliveryDay: -1,
    deliveries: 0,
    heard: [],
    player: [16, 13],
  };
}
const copy = (s) => ({
  ...s,
  stock: { ...s.stock },
  bag: { ...s.bag },
  heard: [...s.heard],
  player: [...s.player],
});
export function advanceTown(input, minutes) {
  const s = copy(input);
  // Explicit rests are bounded. No wall-clock catch-up or offline resource windfall.
  const count = Number.isFinite(minutes) ? Math.max(0, Math.min(1440, Math.floor(minutes))) : 0;
  for (let i = 0; i < count; i++) {
    s.minute++;
    if (s.channelRepaired && isOpen(s) && s.minute % 45 === 0) {
      s.stock.flour = Math.min(3, s.stock.flour + 1);
      s.stock.water = Math.min(3, s.stock.water + 1);
    }
    if (s.phase === 'waiting') {
      if (isOpen(s) && s.stock.flour > 0 && s.stock.water > 0 && s.stock.bread <= 3) {
        s.stock.flour--;
        s.stock.water--;
        s.phase = 'mixing';
        s.remaining = PHASE_LENGTH.mixing;
      }
    } else if (isOpen(s) || s.phase === 'baking' || s.phase === 'cooling') {
      s.remaining--;
      if (s.remaining <= 0) {
        if (s.phase === 'mixing') {
          s.phase = 'baking';
          s.remaining = PHASE_LENGTH.baking;
        } else if (s.phase === 'baking') {
          s.phase = 'cooling';
          s.remaining = PHASE_LENGTH.cooling;
        } else {
          s.stock.bread += 3;
          s.batches++;
          s.phase = 'waiting';
          s.remaining = 0;
        }
      }
    }
  }
  return s;
}
export function act(input, action) {
  const s = copy(input);
  const result = (message, extra = {}) => ({ state: s, message, ...extra });
  const hear = (id) => {
    if (!s.heard.includes(id)) s.heard.push(id);
  };
  if (action === 'water') {
    hear('water_1');
    if (s.bag.water)
      return result('Your jug is already full. Yasmin needs it at the bakery.', {
        word: 'water_1',
      });
    s.bag.water = 1;
    return result('You fill a jug from the well. Take it to Yasmin beside the oven.', {
      word: 'water_1',
    });
  }
  if (action === 'supply') {
    if (!isOpen(s)) return result('Yasmin has finished for the night. The bakery opens at six.');
    if (!s.bag.water) {
      if (s.stock.bread >= 3)
        return result('The bread is ready on the counter. Hassan is waiting for three loaves.');
      if (s.phase !== 'waiting')
        return result(
          s.phase === 'mixing'
            ? 'I like to knead slowly. Good bread needs a little patience.'
            : s.phase === 'baking'
              ? 'I watch the oven closely. A warm crust is worth waiting for.'
              : 'Let the loaves cool a little, then take three from the counter.'
        );
      return result(
        s.helpedYasmin
          ? 'I remember that first jug you brought. You helped us keep a promise to our neighbours.'
          : 'The water channel is blocked. Could you bring me a jug from the well?'
      );
    }
    if (s.stock.water >= 3)
      return result('There is enough water for now. Keep your jug for later.');
    s.bag.water--;
    s.stock.water++;
    s.helpedYasmin = true;
    return result(
      'That is just what I needed. I can prepare the dough now. Hassan is waiting for three loaves.'
    );
  }
  if (action === 'collect') {
    hear('bread_1');
    if (s.bag.bread >= 3)
      return result('You are carrying three loaves. Take them to Hassan’s stall.', {
        word: 'bread_1',
      });
    if (s.stock.bread < 3)
      return result(
        s.phase === 'waiting'
          ? 'The counter is waiting for the next batch. Yasmin needs flour and water.'
          : 'The bread is not ready yet. Watch Yasmin prepare it and tend the oven.',
        { word: 'bread_1' }
      );
    s.stock.bread -= 3;
    s.bag.bread += 3;
    return result('Three warm loaves, ready for Hassan. His stall is east of the bakery.', {
      word: 'bread_1',
    });
  }
  if (action === 'deliver') {
    if (!isOpen(s)) return result('Hassan’s stall is closed. He will be here after six.');
    if (s.lastDeliveryDay === dayOf(s))
      return result('The neighbours loved the bread. I remember your help. Come back tomorrow.');
    if (s.bag.bread < 3)
      return result(
        s.deliveries
          ? 'Good to see you again. Could you bring today’s three loaves from Yasmin?'
          : 'I promised the neighbours fresh bread. Could you bring three loaves from Yasmin’s counter?'
      );
    s.bag.bread -= 3;
    s.lastDeliveryDay = dayOf(s);
    s.deliveries++;
    return result(
      s.deliveries === 1
        ? 'You kept my promise to the neighbours. Thank you. Omar by the flour store can help us keep the bakery supplied.'
        : 'You remembered us again. The neighbours know they can count on you now.'
    );
  }
  if (action === 'repair') {
    if (!isOpen(s)) return result('Omar is resting. He returns at six.');
    if (s.channelRepaired)
      return result(
        'The channel is clear. I bring flour and water through the day, so you do not have to carry every jug.'
      );
    if (!s.deliveries)
      return result(
        'I have flour ready, but the bakery’s water channel is blocked. Help Yasmin with today’s bread first, then we can clear it together.'
      );
    s.channelRepaired = true;
    s.stock.flour = Math.min(3, s.stock.flour + 1);
    s.stock.water = Math.min(3, s.stock.water + 1);
    return result(
      'Together you clear the channel. Omar can keep the bakery supplied now. The water begins to flow.'
    );
  }
  if (action === 'rest-hour')
    return {
      state: advanceTown(s, 60),
      message: 'You share a quiet hour at the tea table. Work continues around the courtyard.',
    };
  if (action === 'rest-dawn') {
    const today = s.minute % 1440;
    const untilDawn = today < 360 ? 360 - today : 1440 - today + 360;
    return {
      state: advanceTown(s, untilDawn),
      message: 'A new morning. The town remembers yesterday, and Hassan has a new bread order.',
    };
  }
  return result('There is nothing to do here yet.');
}
export function objective(s) {
  if (!isOpen(s)) return 'The courtyard is resting. Visit the tea table to wait until morning.';
  if (s.lastDeliveryDay === dayOf(s))
    return s.channelRepaired
      ? 'The bakery has a steady supply. Rest at the tea table, then visit again tomorrow.'
      : 'Speak to Omar by the flour store to clear the water channel together.';
  if (s.bag.bread) return 'Take the three loaves east to Hassan’s stall.';
  if (s.stock.bread >= 3) return 'The bread is ready. Collect three loaves at the bakery counter.';
  if (s.phase !== 'waiting')
    return 'Yasmin is making the bread. Watch her work, or explore the courtyard.';
  if (!s.stock.water && !s.channelRepaired)
    return s.bag.water
      ? 'Bring your water to Yasmin beside the bakery.'
      : 'Draw water from the well, southwest of the bakery.';
  return 'The bakery has supplies. The next batch will begin shortly.';
}
export function workerGoals(s, world) {
  const w = world.workplaces;
  if (!isOpen(s)) return { yasmin: w.home, omar: w.flour, hassan: [28, 12] };
  return {
    yasmin:
      s.phase === 'mixing'
        ? w.mixing
        : s.phase === 'baking'
          ? w.baking
          : s.phase === 'cooling'
            ? w.counter
            : [17, 12],
    omar: s.channelRepaired
      ? s.minute % 45 < 15
        ? w.garden
        : s.minute % 45 < 30
          ? w.flour
          : [18, 12]
      : w.flour,
    hassan: [27, 12],
  };
}
/** Strict boundary: unknown versions or malformed state are never treated as valid saves. */
export function restoreTown(raw) {
  let s;
  try {
    s = typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    return null;
  }
  if (!s || s.version !== SAVE_VERSION || !PHASES.includes(s.phase)) return null;
  const int = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max;
  if (
    !int(s.minute, 0, 1e8) ||
    !int(s.remaining, 0, 6) ||
    !int(s.batches, 0, 1e7) ||
    !int(s.deliveries, 0, 1e7) ||
    !int(s.lastDeliveryDay, -1, dayOf(s))
  )
    return null;
  if (
    s.phase === 'waiting'
      ? s.remaining !== 0
      : s.remaining < 1 || s.remaining > PHASE_LENGTH[s.phase]
  )
    return null;
  for (const k of ['flour', 'water', 'bread'])
    if (!int(s.stock?.[k], 0, k === 'bread' ? 6 : 3)) return null;
  if (!int(s.bag?.water, 0, 1) || ![0, 3].includes(s.bag?.bread)) return null;
  if (typeof s.helpedYasmin !== 'boolean' || typeof s.channelRepaired !== 'boolean') return null;
  if (
    !Array.isArray(s.heard) ||
    s.heard.some((x) => !['water_1', 'bread_1'].includes(x)) ||
    new Set(s.heard).size !== s.heard.length
  )
    return null;
  if (!Array.isArray(s.player) || s.player.length !== 2 || !s.player.every((v) => int(v, 0, 1000)))
    return null;
  return { ...newTown(), ...copy(s) };
}
