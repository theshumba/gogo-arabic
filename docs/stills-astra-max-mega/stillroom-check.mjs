// Exercise the existing read-only readers without starting a server or touching review records.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)), DOCS=path.dirname(here);
const source=fs.readFileSync(path.join(DOCS,'review-tool/server.mjs'),'utf8');
const scan=source.slice(source.indexOf('const NAMES ='),source.indexOf('const readReview ='));
const reader=source.slice(source.indexOf('function thingsHere('),source.indexOf('function whatIsHere('));
const ctx={fs,path,crypto,DOCS};
vm.runInNewContext(scan+reader+'\nglobalThis.sets=scan();globalThis.readThings=thingsHere;',ctx);
const set=ctx.sets.find(s=>s.id==='stills-astra-max-mega');
assert.equal(set.images.length,44);assert.equal(set.sub,'png');
const data=JSON.parse(fs.readFileSync(path.join(here,'manifest.json')));
let resolved=0;
for(const r of data){
 const result=ctx.readThings(set.id,r.file,{x0:0,y0:0,x1:1,y1:1},r.width,r.height);
 assert.ok(result?.things&&result.people.length,r.file);resolved++;
}
const result={set:set.id,discoveredImages:set.images.length,metadataScreensResolved:resolved,reader:'Existing Stillroom scan() and thingsHere()',reviewRecordsWritten:false};
fs.writeFileSync(path.join(here,'stillroom-results.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result));
