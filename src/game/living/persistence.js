import { newTown, restoreTown } from './simulation.js';
export const SAVE_KEY = 'gogo-living-courtyard-v1';
export function loadTown(storage) {
  try {
    const raw = storage.getItem(SAVE_KEY);
    if (!raw)
      return { state: newTown(), message: 'Progress saves on this device.', writable: true };
    const state = restoreTown(raw);
    if (state)
      return { state, message: 'Your courtyard progress has been restored.', writable: true };
    // Keep unreadable data intact. Do not silently replace it with a fresh state.
    return {
      state: newTown(),
      message:
        'This courtyard save cannot be read. Playing without saving; the original is preserved.',
      writable: false,
    };
  } catch {
    return {
      state: newTown(),
      message: 'Browser storage is unavailable. This visit will not be saved.',
      writable: false,
    };
  }
}
export function saveTown(storage, state) {
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
