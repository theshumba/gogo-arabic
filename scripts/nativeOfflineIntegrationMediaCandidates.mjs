import assert from 'node:assert/strict';
export const nativeOfflineIntegrationMediaSuccessors = Object.freeze({
  'src/services/worldContentPacksManifest.js': [['png|webp|jpg|jpeg|wav|ogg|mp3|woff2?', 'png|webp|jpg|jpeg|wav|ogg|mp3|m4a|woff2?']],
  'src/services/worldContentPacksDownload.js': [["path.endsWith('.ogg') ? 'ogg' : 'mpeg'", "path.endsWith('.ogg') ? 'ogg' : path.endsWith('.m4a') ? 'mp4' : 'mpeg'"]],
  'src/services/worldContentPacksLoader.js': [["row.path.endsWith('.wav') ? 'wav' : 'mpeg'", "row.path.endsWith('.wav') ? 'wav' : row.path.endsWith('.ogg') ? 'ogg' : row.path.endsWith('.m4a') ? 'mp4' : 'mpeg'"]],
  'src/services/worldContentPacksShell.js': [[": 'font/woff2',", ": f.path.endsWith('.ttf') ? 'font/ttf' : f.path.endsWith('.otf') ? 'font/otf' : f.path.endsWith('.woff') ? 'font/woff' : 'font/woff2',"]],
  'src/services/nativeRuntimeEditionAudio.js': [["row.path.endsWith('.wav')?'audio/wav':'audio/mpeg'", "row.path.endsWith('.wav')?'audio/wav':row.path.endsWith('.ogg')?'audio/ogg':row.path.endsWith('.m4a')?'audio/mp4':'audio/mpeg'"]],
});
// Only exact retained container extension/MIME successors. No source path aliases, transcode or budget changes.
export function nativeOfflineIntegrationMediaCandidate(file, before) {
  const edits = nativeOfflineIntegrationMediaSuccessors[file]; assert(edits, 'Named media adapter only');
  let text = before;
  for (const [anchor, replacement] of edits) { assert.equal(text.split(anchor).length, 2, 'Exact media anchor in ' + file); text = text.replace(anchor, replacement); }
  return text;
}
