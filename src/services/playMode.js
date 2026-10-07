// Fixed for this page lifetime. Switching saves reloads before creating a store.
export function resolvePlayMode(location, session) {
  const choice = new URLSearchParams(location?.search || '').get('mode');
  try {
    if (choice === 'demo' || choice === 'normal') {
      session?.setItem('gogo-play-mode', choice);
      return choice;
    }
    return session?.getItem('gogo-play-mode') === 'demo' ? 'demo' : 'normal';
  } catch {
    return choice === 'demo' ? 'demo' : 'normal';
  }
}

export const PLAY_MODE = (() => {
  if (typeof window === 'undefined') return 'normal';
  try { return resolvePlayMode(window.location, window.sessionStorage); }
  catch { return resolvePlayMode(window.location, null); }
})();
export const IS_DEMO = PLAY_MODE === 'demo';
export const DEMO_PREFIX = 'gogo-demo:';

export function scopedStorage(storage, mode = PLAY_MODE) {
  const key = (id) => mode === 'demo' ? `${DEMO_PREFIX}${id}` : id;
  return {
    getItem: (id) => storage.getItem(key(id)),
    setItem: (id, value) => storage.setItem(key(id), value),
    removeItem: (id) => storage.removeItem(key(id)),
  };
}

// Resolve localStorage lazily so unavailable storage still reaches callers' error handling.
export const gameStorage = scopedStorage({
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
  removeItem: (key) => window.localStorage.removeItem(key),
});

export function modeURL(mode, path = '') {
  const [route, fragment] = path.split('#');
  const [pathname, query] = route.split('?');
  const params = new URLSearchParams(query);
  params.set('mode', mode);
  return `${import.meta.env.BASE_URL}${pathname}?${params}${fragment ? `#${fragment}` : ''}`;
}
