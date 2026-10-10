// Read all actual and frozen earlier namespaces. No lexical aliases or source-text guessing.
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
import {WORDS} from '../src/data/opening/learning.js';
export async function coastalDeliveriesEarlierWordBank(){const bank={...WORDS};for(const file of fs.readdirSync('src/data/oasis').filter(f=>f.endsWith('Words.js')&&!f.startsWith('coastalDeliveries')))for(const[key,value]of Object.entries(await import(pathToFileURL(path.resolve('src/data/oasis/'+file)))))if(key.endsWith('_WORDS')&&value&&typeof value==='object'&&!Array.isArray(value))for(const[id,word]of Object.entries(value))if(word?.ar){if(bank[id]&&bank[id].ar!==word.ar)throw Error('Earlier canonical ID conflict '+id);bank[id]??=word;}return bank;}
if(process.argv[1]===new URL(import.meta.url).pathname)console.log(JSON.stringify(await coastalDeliveriesEarlierWordBank()));
