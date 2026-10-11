export const WORLD_STREAMING_LOADER_LEASES = new WeakMap();
export function worldStreamingAbortable(promise, signal) {
  return new Promise((resolve, reject) => {
    const abort = () => {
        clean();
        reject(new DOMException('Place loading cancelled', 'AbortError'));
      },
      clean = () => signal?.removeEventListener('abort', abort);
    signal?.addEventListener('abort', abort, { once: true });
    if (signal?.aborted) return abort();
    Promise.resolve(promise).then(
      (value) => {
        clean();
        signal?.aborted ? abort() : resolve(value);
      },
      (error) => {
        clean();
        reject(error);
      }
    );
  });
}
// LoaderPlugin.reset() clears sets, but installed 3.90 source does not explicitly abort XHR/image callbacks.
// Own File methods must become inert before reset/dispose; never intercept a foreign file.
export function worldStreamingGuardFile(file, alive) {
  const original = {};
  for (const method of ['addToCache', 'onProcessComplete', 'onProcessError'])
    if (typeof file[method] === 'function') {
      original[method] = file[method];
      file[method] = function (...args) {
        if (alive()) return original[method].apply(this, args);
      };
    }
  const loader = file.loader;
  if (loader)
    file.loader = new Proxy(loader, {
      get(target, key) {
        const value = Reflect.get(target, key);
        if (['nextFile', 'fileProcessComplete', 'flagForRemoval'].includes(key))
          return (...args) => (alive() ? value.apply(target, args) : undefined);
        return value;
      },
    });
  return () => {
    const xhr = file.xhrLoader;
    if (xhr) {
      xhr.onload = null;
      xhr.onerror = null;
      xhr.onabort = null;
      xhr.onprogress = null;
      xhr.abort?.();
    }
    const image = file.data;
    if (image && typeof image.src === 'string') {
      image.onload = null;
      image.onerror = null;
      if (typeof image.src === 'string' && image.src.startsWith('blob:'))
        URL.revokeObjectURL(image.src);
      image.removeAttribute?.('src');
    }
  };
}
