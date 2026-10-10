import {MOUNTAIN_SCHOLAR_IDS} from '../src/data/oasis/mountainScholarPlaces.js';
import {COASTAL_ARRIVAL_IDS} from '../src/data/oasis/coastalArrivalPlaces.js';
import {MOUNTAIN_PASS_IDS} from '../src/data/oasis/mountainPassPlaces.js';
import {MOUNTAIN_SHELTER_IDS} from '../src/data/oasis/mountainShelterPlaces.js';
import {MOUNTAIN_WEATHER_IDS} from '../src/data/oasis/mountainWeatherPlaces.js';
import {MOUNTAIN_HEARTH_IDS} from '../src/data/oasis/mountainHearthPlaces.js';
import {MOUNTAIN_HEALER_IDS} from '../src/data/oasis/mountainHealerPlaces.js';
import {MOUNTAIN_ARRIVAL_IDS} from '../src/data/oasis/mountainArrivalPlaces.js';
import {BEDOUIN_DEPARTURE_IDS} from '../src/data/oasis/bedouinDeparturePlaces.js';
import {BEDOUIN_STARS_IDS} from '../src/data/oasis/bedouinStarsPlaces.js';
import {BEDOUIN_STORIES_IDS} from '../src/data/oasis/bedouinStoriesPlaces.js';
import {BEDOUIN_WEAVERS_IDS} from '../src/data/oasis/bedouinWeaversPlaces.js';
import assert from 'node:assert/strict';
import { OPENING_PLACEMENTS, openingBlocked, getOpeningMap } from '../src/data/opening/placements.js';

import {openingCameraFocus} from '../src/data/opening/camera.js';
import {BEDOUIN_HERDS_IDS} from '../src/data/oasis/bedouinHerdsPlaces.js';
import {BEDOUIN_WELCOME_IDS} from '../src/data/oasis/bedouinWelcomePlaces.js';

// Public controls and this disposable page's persisted position, without development hooks.
export function bedouinStoriesProduction(page, { interactionRetryMs = 60000 } = {}) {
  const opening = () => page.evaluate(() => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}').demo || '{}').opening);
  const journey = () => page.evaluate(() => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}').oasisJourney || '{}'));
  async function travel(map) {
    await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
    await page.getByLabel('Opening place', { exact: true }).selectOption(map);
    await page.getByRole('button', { name: 'Travel', exact: true }).click();
    await page.waitForFunction((map) => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}').demo || '{}').opening?.map === map, map);
    await page.getByText('Opening the village...', { exact: true }).waitFor({ state: 'hidden' });
    await page.waitForTimeout(100);
  }
  async function projector(map,position){
    const guide=await page.locator('[data-opening-guide]').boundingBox();
    const inset=(MOUNTAIN_SCHOLAR_IDS[map.id]||COASTAL_ARRIVAL_IDS[map.id]||MOUNTAIN_PASS_IDS[map.id]||BEDOUIN_WELCOME_IDS[map.id]||BEDOUIN_HERDS_IDS[map.id]||BEDOUIN_WEAVERS_IDS[map.id]||BEDOUIN_STORIES_IDS[map.id]||BEDOUIN_STARS_IDS[map.id]||BEDOUIN_DEPARTURE_IDS[map.id]||MOUNTAIN_SHELTER_IDS[map.id]||MOUNTAIN_WEATHER_IDS[map.id]||MOUNTAIN_HEARTH_IDS[map.id]||MOUNTAIN_ARRIVAL_IDS[map.id]||MOUNTAIN_HEALER_IDS[map.id])&&guide?Math.ceil(844-guide.y+12):0;
    const focus=openingCameraFocus(map,position,390,844,2,inset);
    return cell=>({x:195+(cell.x*16+8-focus.x)*2,y:422+(cell.y*16+8-focus.y)*2});
  }
  const visible = (p, bottom) => p.x > 16 && p.x < 374 && p.y > 80 && p.y < bottom;
  const navigation=[];
  async function settlePosition(){
    let previous=null,stable=0;
    for(let n=0;n<300;n++){
      if(await page.getByRole('dialog',{name:'Opening moment'}).isVisible())return;
      const current=await opening(),key=current.map+':'+current.position.x+','+current.position.y;
      stable=key===previous?stable+1:0;if(stable>=4)return;previous=key;await page.waitForTimeout(100);
    }
    throw new Error('Public player did not settle after the pointer command.');
  }
  async function approach(id, person=false) {
    for (let attempt = 0; attempt < 28; attempt++) {
      await settlePosition();if(await page.getByRole('dialog',{name:'Opening moment'}).isVisible())return;
      const saved = await opening(), map = getOpeningMap(saved.map, {}, null, undefined, await journey()), target = (person?map.people:map.interactions).find((p) => p.id === id);
      assert.ok(target, `Built production target ${id}`);
      await page.waitForTimeout(100);const project=await projector(map,saved.position),point=project(target);
      const worldBottom = Math.min(670, await page.getByRole('button', { name: 'Look or talk', exact: true }).evaluate(el => el.parentElement.parentElement.getBoundingClientRect().top) - 12);
      if (visible(point, worldBottom)) {
        await page.mouse.click(point.x, point.y);
        try {
          await page.getByRole('dialog', { name: 'Opening moment' }).waitFor({ timeout: interactionRetryMs }); return;
        } catch (error) {
          // A worker may reserve a square after the tap. Read the resulting position and tap again.
          if (interactionRetryMs === 60000 || error.name !== 'TimeoutError') throw error;
          continue;
        }
      }
      const key = (p) => `${p.x},${p.y}`, start = saved.position, queue = [start], previous = new Map([[key(start), null]]);
      const portals = new Set(map.interactions.filter((p) => p.warp).map(key)); let end;
      for (let i = 0; i < queue.length; i++) {
        const current = queue[i];
        if (Math.abs(current.x - target.x) + Math.abs(current.y - target.y) <= 1) { end = current; break; }
        for (const [dx, dy] of [[0,1],[-1,0],[1,0],[0,-1]]) {
          const next = { x: current.x + dx, y: current.y + dy }, nextKey = key(next);
          if (previous.has(nextKey) || openingBlocked(map, next.x, next.y) || portals.has(nextKey)) continue;
          previous.set(nextKey, key(current)); queue.push(next);
        }
      }
      assert.ok(end, `Collision-valid production route to ${id}`);
      const path = [];
      for (let cursor = key(end); cursor && cursor !== key(start); cursor = previous.get(cursor)) { const [x,y] = cursor.split(',').map(Number); path.unshift({ x,y }); }
      let waypoint;
      for (const next of path) { if (!visible(project(next), worldBottom)) break; waypoint = next; }
      assert.ok(waypoint, `Visible production waypoint towards ${id}`);
      const screen = project(waypoint);navigation.push({id,start:saved.position,waypoint,screen});
      await page.mouse.click(screen.x, screen.y);
      await page.waitForFunction((target) => {
        const position = JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}').demo || '{}').opening?.position;
        return position?.x === target.waypoint.x && position?.y === target.waypoint.y || position?.x!==target.start.x || position?.y!==target.start.y;
      }, {waypoint,start:saved.position},{timeout:5000});
      await page.waitForTimeout(100);
    }
    throw new Error(`Production controls did not reach ${id}`);
  }
  return { travel, approach, opening, journey, projector, navigation };
}
