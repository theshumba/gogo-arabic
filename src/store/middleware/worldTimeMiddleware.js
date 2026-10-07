// Weather and NPC schedules project the same clock used by production and active play.
// No independent wall-clock timer runs while a menu is open or the browser is asleep.
import { projectWorldTime, setWeatherBatch, rollWeather, getTimePeriodFromValue } from '../slices/worldTimeSlice.js';
export const CORE_ZONE_IDS = ['oasis_village', 'ancient_library', 'desert_marketplace', 'farmland', 'bedouin_camp', 'mountain_village', 'coastal_port', 'royal_palace'];
export function clearWorldTimeClock() {} // Compatibility with callers from the former interval.
export function rollAllZoneWeather(seed) {
  return Object.fromEntries(CORE_ZONE_IDS.map((id, index) => [id, rollWeather(id, seed + index)]));
}
export const worldTimeMiddleware = (api) => (next) => (action) => {
  const result = next(action);
  if (['time/tickTime', 'time/advanceTime', 'persist/REHYDRATE', 'save/load'].includes(action.type)) {
    const state = api.getState(), minute = state.time?.totalGameMinutes;
    if (!Number.isSafeInteger(minute) || minute < 0) return result;
    const previous = getTimePeriodFromValue(state.worldTime.currentTime);
    api.dispatch(projectWorldTime(minute));
    const period = getTimePeriodFromValue(api.getState().worldTime.currentTime);
    if (period !== previous || Object.keys(state.worldTime.weatherByZone).length === 0) {
      // Stable for a given day and period, so repeated reloads cannot reroll the weather.
      api.dispatch(setWeatherBatch(rollAllZoneWeather(Math.floor(minute / 1440) * 4 + ['dawn', 'day', 'dusk', 'night'].indexOf(period))));
    }
  }
  return result;
};
