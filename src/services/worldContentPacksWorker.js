// Unapplied module-worker entry, bundled by the future guarded build step.
import { worldContentPacksStorage } from './worldContentPacksStorage.js';
import { worldContentPacksResponse } from './worldContentPacksDownload.js';
import { createWorldContentPacksShell } from './worldContentPacksShell.js';
import { worldContentPacksFetchHandler } from './worldContentPacksOffline.js';
export function registerWorldContentPacksWorker(scope, configuration) {
  const storage = worldContentPacksStorage(scope.indexedDB),
    baseURL = scope.registration.scope,
    shell = createWorldContentPacksShell({
      caches: scope.caches,
      fetch: scope.fetch.bind(scope),
      baseURL,
    }),
    config = configuration;
  if (!config?.shellManifest || !config.sourceCohort)
    throw Error('Pinned offline shell/source configuration is required');
  const handler = worldContentPacksFetchHandler({
    baseURL,
    shell,
    shellManifest: config.shellManifest,
    contentResponse: (path, selection) => worldContentPacksResponse(storage, path, selection),
    resolveSelection: async (path) => {
      const state = await storage.read(),
        matches = Object.values(state.packs)
          .flatMap((p) => [p.active, p.previous])
          .filter(
            (p) => p?.sourceCohort === config.sourceCohort && p.assets.some((a) => a.path === path)
          );
      if (!matches.length) return null;
      const hashes = new Set(matches.map((p) => p.assets.find((a) => a.path === path).sha256));
      if (hashes.size !== 1)
        throw Error('Downloaded editions disagree; keep the earlier game document');
      return { version: matches[0].version, sourceCohort: config.sourceCohort };
    },
    network: scope.fetch.bind(scope),
  });
  scope.addEventListener('install', (event) =>
    event.waitUntil(
      shell.install(config.shellManifest, {
        currentVersion: config.previousShellVersion,
        previousVersion: config.olderShellVersion,
      })
    )
  );
  scope.addEventListener('activate', (event) => event.waitUntil(scope.clients.claim()));
  scope.addEventListener('fetch', (event) => {
    if (
      event.request.method === 'GET' &&
      new URL(event.request.url).origin === new URL(baseURL).origin
    )
      event.respondWith(handler(event.request));
  });
  // The host's existing review queue handlers are retained separately, never moved into download storage.
  return { storage, shell };
}
