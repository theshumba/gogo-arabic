import assert from 'node:assert/strict';
import {reviewHTML} from './campaignCompleteQualifiedReviewForm.mjs';

export function compositionReviewHTML(binding, items, facets, verdicts, artifacts, sources, origin, currentMedia) {
  assert(/^http:\/\/127\.0\.0\.1:\d{4,5}\/$/.test(origin), 'Only the actual local product origin');
  let html = reviewHTML(binding, items, facets, verdicts, artifacts, sources);
  function replace(before, after) {assert.equal(html.split(before).length, 2, 'Frozen form anchor changed'); html = html.replace(before, after);}
  const bindings = currentMedia.map(row => ({file: row.file, sha256: row.sha256, bytes: row.bytes, servedBacking: row.servedBacking, currentManualURL: origin + row.file}));
  const data = JSON.stringify(bindings).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026');
  replace("const status=text=>", 'const currentOrigin=' + JSON.stringify(origin) + ',currentBindings=new Map(' + data + '.map(row=>[row.file,row]));\nconst status=text=>');
  replace('JSON.stringify({...r,selectedSource:', 'JSON.stringify({...r,currentProductMediaBinding:currentBindings.get(r.audio?.file||r.file),selectedSource:');
  replace('a.src=audio.manualURL;', 'a.src=currentBindings.get(audio.file||r.file)?.currentManualURL||audio.manualURL;');
  replace('image.src=r.manualURL;', 'image.src=currentBindings.get(r.file)?.currentManualURL||r.manualURL;');
  replace('Choose the JSONL files from this packet folder', 'Choose the exact inherited JSONL files from the V8 packet folder and the new JSONL files from this composition folder');
  return html;
}
