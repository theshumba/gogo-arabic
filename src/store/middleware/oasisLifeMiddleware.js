import { syncOasisMinute } from '../slices/oasisLifeSlice.js';
export const oasisLifeMiddleware = (api) => (next) => (action) => {
  const before = api.getState().time.totalGameMinutes;
  const result = next(action);
  if (['time/tickTime', 'time/advanceTime'].includes(action.type)) {
    const minute = api.getState().time.totalGameMinutes;
    if (minute !== before && api.getState().oasisLife.town) api.dispatch(syncOasisMinute(minute));
  }
  return result;
};
