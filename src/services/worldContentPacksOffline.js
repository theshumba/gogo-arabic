// Call the existing account-free saveManager public interfaces, never cloud APIs or pack metadata as game progress.
export function worldContentPacksOfflineSaves({ buildBackup, readBackup, applySave }) {
  if ([buildBackup, readBackup, applySave].some((f) => typeof f !== 'function'))
    throw Error('Existing public save interfaces are required');
  return {
    export(state) {
      const body = buildBackup(state),
        text = typeof body === 'string' ? body : JSON.stringify(body, null, 2);
      if (new TextEncoder().encode(text).byteLength > 16 * 1024 * 1024)
        throw Error('Backup exceeds the local import limit');
      return text;
    },
    import: async (text) => {
      if (typeof text !== 'string' || new TextEncoder().encode(text).byteLength > 16 * 1024 * 1024)
        throw Error('Choose a valid local backup file');
      const parsed = readBackup(text);
      await applySave(parsed);
      return parsed;
    },
  };
}
// Unapplied worker fetch adapter. No API/auth responses enter content storage.
export function worldContentPacksFetchHandler({
  baseURL,
  shell,
  shellManifest,
  contentResponse,
  resolveSelection,
  network = globalThis.fetch,
}) {
  const base = new URL(baseURL);
  return async (request) => {
    const url = new URL(request.url);
    if (
      url.origin !== base.origin ||
      !url.pathname.startsWith(base.pathname) ||
      request.method !== 'GET'
    )
      return network(request);
    const path = url.pathname.slice(base.pathname.length);
    if (path.startsWith('api/')) return network(request);
    if (path.startsWith('assets/opening/')) {
      const selected = await resolveSelection(path);
      if (selected) {
        const cached = await contentResponse(path, selected);
        if (cached) return cached;
      }
      return new Response('Download this place or voice before using it offline', { status: 503 });
    }
    const cached = await shell.response(request, shellManifest);
    return cached || network(request);
  };
}
