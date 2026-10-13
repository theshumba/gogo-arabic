import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,sha,stable,read,ref,pin,capacity} from './campaignCompleteNativeEditionCore.mjs';
export {ROOT,sha,stable,read,ref,pin,capacity};
export const OUT='.local/campaignCompletePocketRecitations';
export const PINS=Object.freeze({
  nativeReady:{path:'.local/campaignCompleteNativeEdition/source-ready.json',sha256:'3baa3b802fc3b547c66ef268d6c23652bc4df72870ea46c12310a90145ead773'},
  compact:{path:'.local/campaignCompleteNativeEdition/compact/full384-compact-01/compact-preparation.json',sha256:'fb1f78fd3769604141580c071a0ff57a0ee22d740f55365a2fda0ee8f0b19e18'},
  parentIndex:{path:'.local/campaignCompleteNativeEdition/preparations/full384-native-03/source/src/services/campaignCompleteNativeEditionIndex.json',sha256:'e272a4fa6c2c46eb871dfca3bebee3175498cc958a870b468db246fc878e7930',bytes:11621251},
  parentStableIndex:'4d6e8ea46fd495beb06af5f1a546fa24ec833c079f590a4083e6a15783e5656a',
  parentSource:'ad0f07ea3f2c5cb2fb24dcdd82b87bb508c1585db238e055958bfa14e808d6e7',
  originBootstrap:{path:'.local/campaignCompletePlayableProduct/next-origin/3250-v1/source/src/services/campaignCompleteNativeEditionBootstrap.js',sha256:'dcae033dfb983b7fd59e70987740a58afe4b837ed78331eed075c005eaf50a26',bytes:1336},
  actualParentProduct:{path:'.local/campaignCompletePlayableProduct/builds/complete384-v4-20261013T0020Z/final-product.json',sha256:'488c196ab06d4229bf16a5753bd04046928abdf53f8b532ba301faef538ed844'},
  quran:{path:'asset-library/data/quran/quran-uthmani.txt',sha256:'bf4f57b968d03f4131c070b1e285da9be0e0a108a21c910e872801ca273312c8'},
});
export async function writeNew(file,value){assert(file.startsWith(OUT+'/')&&!file.includes('..')&&!path.isAbsolute(file));const bytes=typeof value==='string'||value instanceof Uint8Array?value:JSON.stringify(value,null,2)+'\n';await capacity(Math.max(104857600,Buffer.byteLength(bytes)));await fs.mkdir(path.dirname(path.join(ROOT,file)),{recursive:true});await fs.writeFile(path.join(ROOT,file),bytes,{flag:'wx'});return ref(file);}
export const once=(text,before,after)=>{assert.equal(text.split(before).length,2,'Exact Pocket recitation source delta');return text.replace(before,after);};
