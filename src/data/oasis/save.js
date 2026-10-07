import { restoreTown } from '../../game/living/simulation.js';
import { freshOasisLife, COURTYARD_SOURCE_KEY } from './life.js';
import { getOpeningMap, openingBlocked } from '../opening/placements.js';
const object = (value) => value && typeof value === 'object' && !Array.isArray(value);
const fail = () => { throw new Error('This connected workyard save is invalid. Your current game has not changed.'); };
export function validateOasisLife(raw, allowBackup = true) {
  if (!object(raw) || raw.version !== 1 || !object(raw.workers)) return fail();
  const town = raw.town === null ? null : restoreTown(raw.town);
  if (raw.town !== null && !town) return fail();
  if (town && (town.channelRepaired && !town.deliveries || !town.deliveries && town.lastDeliveryDay >= 0)) return fail();
  const map = getOpeningMap('backlanes'), workers = {};
  for (const [id, position] of Object.entries(raw.workers)) {
    if (!['yasmin', 'omar', 'hassan'].includes(id) || !object(position) || !['up', 'down', 'left', 'right'].includes(position.dir) || openingBlocked(map, position.x, position.y, false)) return fail();
    workers[id] = { x: position.x, y: position.y, dir: position.dir };
  }
  if (raw.lastResult != null && (typeof raw.lastResult !== 'string' || raw.lastResult.length > 2000)) return fail();
  const deliveryMinute = raw.deliveryMinute ?? null;
  if (deliveryMinute !== null && (!Number.isSafeInteger(deliveryMinute) || deliveryMinute < 0 || !town?.deliveries || deliveryMinute > town.minute || Math.floor(deliveryMinute / 1440) !== town.lastDeliveryDay)) return fail();
  let importSource = null;
  if (raw.importSource != null) {
    const source = raw.importSource;
    if (!object(source) || source.key !== COURTYARD_SOURCE_KEY || !Number.isSafeInteger(source.sourceMinute) || source.sourceMinute < 0 || !Number.isFinite(source.importedAt) || source.importedAt <= 0) return fail();
    importSource = { key: source.key, sourceMinute: source.sourceMinute, importedAt: source.importedAt };
  }
  // A copied delivery can predate day zero of this clock. Its source provenance
  // keeps that history without treating an old delivery as today's order.
  if (town?.deliveries && town.lastDeliveryDay < 0 && !importSource) return fail();
  if (raw.importBackup && !allowBackup) return fail();
  const importBackup = raw.importBackup ? validateOasisLife(raw.importBackup, false) : null;
  return { ...freshOasisLife(), town, workers, deliveryMinute, lastResult: raw.lastResult ?? null, importSource, importBackup };
}
