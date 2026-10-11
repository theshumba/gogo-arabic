// Observe existing databases with readonly transactions. Never create a save DB.
export async function worldRuntimeEvidenceStorage(page) {
  return page.evaluate(async () => {
    if (!indexedDB.databases) throw Error('Exact readonly database inventory is unsupported on this host');
    const databases = await indexedDB.databases(), local = {};
    for (let i = 0; i < localStorage.length; i++) { const key = localStorage.key(i); local[key] = localStorage.getItem(key); }
    const output = {};
    for (const name of ['gogo-arabic-idb', 'gogo-arabic-demo-idb', 'worldContentPacks-v1']) {
      const exists = databases.find(d => d.name === name); if (!exists) { output[name] = { exists: false }; continue; }
      output[name] = await new Promise((resolve, reject) => {
        const request = indexedDB.open(name, exists.version); request.onupgradeneeded = () => { request.transaction.abort(); reject(Error('Database changed during readonly inventory')); };
        request.onerror = () => reject(request.error); request.onsuccess = () => {
          const db = request.result, stores = [...db.objectStoreNames], values = {}; if (!stores.length) { db.close(); resolve({ exists: true, stores: values }); return; }
          const tx = db.transaction(stores, 'readonly'); tx.onerror = () => { db.close(); reject(tx.error); };
          for (const store of stores) { const s = tx.objectStore(store), keys = s.getAllKeys(), rows = s.getAll(); rows.onsuccess = () => { values[store] = rows.result.map((value, i) => ({ key: keys.result[i], value: name === 'worldContentPacks-v1' && store === 'blobs' ? { storedBytes: value?.bytes?.byteLength || value?.size || null } : value })); }; }
          tx.oncomplete = () => { db.close(); resolve({ exists: true, stores: values }); };
        };
      });
    }
    return { local, databases: output };
  });
}
export function worldRuntimeEvidenceNormalStorage(snapshot) {
  return { local: Object.fromEntries(Object.entries(snapshot.local).filter(([k]) => !k.startsWith('gogo-demo:')).sort(([a], [b]) => a.localeCompare(b))), database: snapshot.databases['gogo-arabic-idb'] };
}
