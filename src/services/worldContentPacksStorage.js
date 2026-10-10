import {
  worldContentPacksFresh,
  worldContentPacksValidateState,
} from './worldContentPacksState.js';
export const WORLD_CONTENT_PACKS_DB = 'worldContentPacks-v1';
// Blob writes and metadata pointers commit in the SAME IndexedDB transaction.
export function worldContentPacksStorage(indexedDB = globalThis.indexedDB) {
  let connection;
  const open = () =>
    (connection ||= new Promise((resolve, reject) => {
      let abandoned = false;
      const r = indexedDB.open(WORLD_CONTENT_PACKS_DB, 1);
      r.onupgradeneeded = () => {
        r.result.createObjectStore('state');
        r.result.createObjectStore('blobs');
      };
      r.onsuccess = () => {
        if (abandoned) {
          r.result.close();
          return;
        }
        r.result.onversionchange = () => {
          r.result.close();
          connection = null;
        };
        resolve(r.result);
      };
      r.onerror = () => reject(r.error);
      r.onblocked = () => {
        abandoned = true;
        reject(Error('Close the other download window and retry'));
      };
    }).catch((error) => {
      connection = null;
      throw error;
    }));
  return {
    async read() {
      const db = await open();
      return new Promise((resolve, reject) => {
        const t = db.transaction('state', 'readonly'),
          r = t.objectStore('state').get('current');
        r.onsuccess = () => {
          try {
            resolve(worldContentPacksValidateState(r.result || worldContentPacksFresh()));
          } catch (error) {
            reject(error);
          }
        };
        r.onerror = () => reject(r.error);
      });
    },
    async bytes(hash) {
      const db = await open();
      return new Promise((resolve, reject) => {
        const r = db.transaction('blobs', 'readonly').objectStore('blobs').get(hash);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
    },
    async atomic(update) {
      const db = await open();
      return new Promise((resolve, reject) => {
        const t = db.transaction(['state', 'blobs'], 'readwrite'),
          states = t.objectStore('state'),
          blobs = t.objectStore('blobs'),
          r = states.get('current');
        let next;
        r.onsuccess = () => {
          try {
            const old = worldContentPacksValidateState(r.result || worldContentPacksFresh()),
              change = update(structuredClone(old));
            if (change?.then) throw Error('No asynchronous work inside storage transaction');
            next = worldContentPacksValidateState(change.state);
            for (const row of change.put || []) {
              if (next.assets[row.sha256]?.bytes !== row.bytes.byteLength)
                throw Error('Blob metadata mismatch');
              blobs.put(row.bytes, row.sha256);
            }
            for (const h of change.remove || []) {
              if (next.assets[h]) throw Error('Referenced blob cannot be pruned');
              blobs.delete(h);
            }
            states.put(next, 'current');
          } catch (e) {
            reject(e);
            t.abort();
          }
        };
        t.oncomplete = () => resolve(next);
        t.onerror = () => reject(t.error || Error('Offline download could not be saved'));
        t.onabort = () => reject(t.error || Error('Offline download transaction interrupted'));
      });
    },
    async close() {
      if (connection) {
        const db = await connection;
        db.close();
        connection = null;
      }
    },
  };
}
