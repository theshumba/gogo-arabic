import { LEARNER_VOICE_LIMITS as L, learnerVoiceMode, learnerVoiceValidateClip } from './learnerVoiceLimits.js';
// A new database per play mode, never the original campaign, courtyard or FSRS database.
// No eviction, upload, transcript, automatic import/export or game-progress migration.
export function learnerVoiceStorage({ mode, indexedDB = globalThis.indexedDB, modelFor }) {
  learnerVoiceMode(mode);
  let connection;
  const open = () => (connection ||= new Promise((resolve, reject) => {
    if (!indexedDB) { reject(Error('Device storage is unavailable. Moment-only practice still works.')); return; }
    const r = indexedDB.open('learnerVoice-pocket-v1-' + mode, 1); let abandoned = false;
    r.onupgradeneeded = () => r.result.createObjectStore('clips', { keyPath: 'modelID' });
    r.onblocked = () => { abandoned = true; reject(Error('Close another practice window and retry.')); };
    r.onerror = () => reject(r.error);
    r.onsuccess = () => {
      if (abandoned) { r.result.close(); return; }
      r.result.onversionchange = () => { r.result.close(); connection = null; };
      resolve(r.result);
    };
  }).catch(e => { connection = null; throw e; }));
  const validate = row => learnerVoiceValidateClip(row, mode, modelFor(row.modelID));
  return {
    async read(id) {
      const model = modelFor(id), db = await open();
      return new Promise((resolve, reject) => {
        const t = db.transaction('clips', 'readonly'), r = t.objectStore('clips').get(model.id);
        let result;
        r.onsuccess = () => { try { result = r.result ? validate(r.result) : null; } catch (e) { reject(e); } };
        t.oncomplete = () => resolve(result); t.onerror = t.onabort = () => reject(t.error || Error('Clip could not be read.'));
      });
    },
    async keep(clip) {
      validate(clip); const db = await open();
      return new Promise((resolve, reject) => {
        const t = db.transaction('clips', 'readwrite'), s = t.objectStore('clips'), r = s.getAll();
        r.onsuccess = () => {
          try {
            const rows = r.result.map(validate).filter(row => row.modelID !== clip.modelID);
            if (rows.length + 1 > L.savedClips || rows.reduce((n,r) => n + r.bytes.byteLength, 0) + clip.bytes.byteLength > L.savedBytes)
              throw Error('Device practice storage is full. Forget a saved practice clip before keeping another.');
            s.put(clip);
          } catch (e) { reject(e); t.abort(); }
        };
        t.oncomplete = () => resolve(clip); t.onerror = t.onabort = () => reject(t.error || Error('Clip was not saved. Previous clips remain.'));
      });
    },
    // Only called by an explicit future user Forget gesture, never automatically.
    async forget(id) {
      const model = modelFor(id), db = await open();
      return new Promise((resolve, reject) => {
        const t = db.transaction('clips', 'readwrite'); t.objectStore('clips').delete(model.id);
        t.oncomplete = () => resolve(); t.onerror = t.onabort = () => reject(t.error || Error('Clip could not be forgotten.'));
      });
    },
    async close() { if (connection) { const db = await connection; db.close(); connection = null; } },
  };
}
