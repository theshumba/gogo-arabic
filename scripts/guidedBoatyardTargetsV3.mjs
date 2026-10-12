// Node-only pointer planning against the exact actual scene hit-test, no game writes.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MOUNTAIN_SHELTER_IDS} from '../src/data/oasis/mountainShelterPlaces.js';
import {MOUNTAIN_WEATHER_IDS} from '../src/data/oasis/mountainWeatherPlaces.js';
import {MOUNTAIN_HEARTH_IDS} from '../src/data/oasis/mountainHearthPlaces.js';
import {MOUNTAIN_ARRIVAL_IDS} from '../src/data/oasis/mountainArrivalPlaces.js';
import {MOUNTAIN_HEALER_IDS} from '../src/data/oasis/mountainHealerPlaces.js';
const bytes=fs.readFileSync(new URL('../src/game/scenes/OpeningScene.js',import.meta.url));
assert.equal(createHash('sha256').update(bytes).digest('hex'),'5adc9a3b9555e4aa70cb070c7bd7cdfa2eafbaac4a4299fb12d867fd24ce0f41');
const source=bytes.toString(),start=source.indexOf('  targetAt(x, y) {'),end=source.indexOf('\n  interact(target) {',start);
assert(start>=0&&end>start,'Require the unchanged actual scene targetAt method');
const scope={MOUNTAIN_SHELTER_IDS,MOUNTAIN_WEATHER_IDS,MOUNTAIN_HEARTH_IDS,MOUNTAIN_ARRIVAL_IDS,MOUNTAIN_HEALER_IDS};
const targetAt=Function(...Object.keys(scope),'return function '+source.slice(start,end).trim())(...Object.values(scope));
export const guidedBoatyardActualTargetAt=(map,x,y)=>targetAt.call({map},x,y);
export function guidedBoatyardPointerTarget(map,target){
  const bounds=target.bounds||{x:target.x,y:target.y,width:1,height:1};
  assert([bounds.x,bounds.y,bounds.width,bounds.height].every(Number.isInteger)&&bounds.width>0&&bounds.height>0&&bounds.width*bounds.height<=256,'Require bounded authored pointer geometry');
  for(let y=bounds.y;y<bounds.y+bounds.height;y++)for(let x=bounds.x;x<bounds.x+bounds.width;x++){
    if(guidedBoatyardActualTargetAt(map,x,y)?.id===target.id)return {x,y};
  }
  throw Error('No actual pointer tile selects requested target '+target.id);
}
