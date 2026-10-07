import { newTown, restoreTown, advanceTown, act, dayOf, isOpen } from '../../game/living/simulation.js';

export const COURTYARD_SOURCE_KEY = 'gogo-living-courtyard-v1';
export const freshOasisLife = () => ({ version: 1, town: null, workers: {}, deliveryMinute: null, lastResult: null, importSource: null, importBackup: null });
export const householdBreadServed = (town, deliveryMinute = null) => Boolean(town && town.lastDeliveryDay === dayOf(town) && (deliveryMinute === null || town.minute - deliveryMinute >= 5));
export function townAtMinute(minute) {
  if (!Number.isSafeInteger(minute) || minute < 0) throw new Error('The world clock is not valid.');
  return { ...newTown(), minute, player: [3, 15] };
}
export function alignTown(town, minute) {
  if (!Number.isSafeInteger(minute) || minute < town.minute) return town;
  const next = advanceTown(town, minute - town.minute);
  next.minute = minute; // A large legacy jump remains bounded to one day of production.
  return next;
}
export function performOasisWork(town, action, map) {
  const unchanged = (message) => ({ state: town, message });
  if (action !== 'repair' && map !== 'backlanes') return unchanged('That work belongs at the bakery workyard.');
  if (action === 'repair' && map !== 'grovechannel') return unchanged(town.deliveries ? 'Follow the northern road into the groves, then follow the water east to Omar at the sluice.' : 'Help Yasmin keep her first bread promise. Omar will show you the blocked channel afterwards.');
  if (action === 'water' && town.bag.bread) return unchanged('Take the bread to Hassan first. Your hands are full.');
  if (action === 'collect' && town.bag.water) return unchanged('Give Yasmin your jug before collecting the bread.');
  if (!['water', 'supply', 'collect', 'deliver', 'repair'].includes(action)) return unchanged('Choose a place to rest.');
  const result = act(town, action);
  if (action === 'water' && !town.bag.water) result.message = 'You fill a jug from the well. Take it to Yasmin at the mixing table.';
  if (action === 'deliver' && !town.deliveries && result.state.deliveries === 1) result.message = 'You kept my promise to the neighbours. Thank you. Follow the grove road and the water east to help Omar clear the sluice.';
  return result;
}
export function oasisObjective(town, roadOpen = true) {
  if (!town) return 'Meet Yasmin in the workyard east of the village.';
  if (!isOpen(town)) return 'The bakehouse is resting. Visit the low table to wait until morning.';
  if (town.lastDeliveryDay === dayOf(town)) return town.channelRepaired ? 'The bakehouse has a steady supply. Rest at the low table and visit again tomorrow.' : roadOpen ? 'Follow the grove water east and help Omar clear the sluice.' : 'Omar needs the grove road. Finish the village word trial with Tariq.';
  if (town.bag.bread) return "Take the three loaves to Hassan's stall east of the oven.";
  if (town.stock.bread >= 3) return 'Collect three finished loaves from the table below the oven.';
  if (town.phase !== 'waiting') return 'Yasmin is making the bread. Watch her work or explore the groves.';
  if (!town.stock.water && !town.channelRepaired) return town.bag.water ? 'Give the water to Yasmin at the mixing table.' : 'Draw a jug of water from the workyard well.';
  return 'Omar keeps the supplies coming. The next batch will begin shortly.';
}
export function oasisWorkerGoals(town, workplaces) {
  if (!isOpen(town)) return { yasmin: workplaces.home, omar: workplaces.flour, hassan: workplaces.delivery };
  return {
    yasmin: town.phase === 'mixing' ? workplaces.mixing : town.phase === 'baking' ? workplaces.baking : town.phase === 'cooling' ? workplaces.counter : workplaces.home,
    omar: town.channelRepaired && town.minute % 45 < 15 ? workplaces.garden : workplaces.flour,
    hassan: workplaces.delivery,
  };
}
export function previewCourtyardImport(raw, minute) {
  if (typeof raw === 'string' && raw.length > 100000) throw new Error('This courtyard file is too large.');
  const restored = restoreTown(raw);
  if (!restored) throw new Error('This courtyard save is invalid or belongs to another version.');
  const source = Object.fromEntries(Object.keys(newTown()).map((key) => [key, restored[key]]));
  if (source.channelRepaired && !source.deliveries || source.deliveries && source.lastDeliveryDay < 0 || !source.deliveries && source.lastDeliveryDay >= 0) throw new Error('This courtyard work history is inconsistent. The original record has not been changed.');
  const target = townAtMinute(minute);
  const deliveredToday = source.lastDeliveryDay === dayOf(source);
  const age = source.lastDeliveryDay < 0 ? null : dayOf(source) - source.lastDeliveryDay;
  const town = { ...source, minute: target.minute, player: target.player,
    lastDeliveryDay: deliveredToday ? dayOf(target) : age === null ? -1 : Math.max(-1, dayOf(target) - age) };
  return { town, sourceMinute: source.minute, deliveredToday, summary: `${source.deliveries} bread deliveries, ${source.batches} batches, channel ${source.channelRepaired ? 'clear' : 'blocked'}. Carried: ${source.bag.bread} loaves and ${source.bag.water} jug.` };
}
