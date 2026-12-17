import { useEffect, useRef, useState } from 'react';
import { CAST_URL, readLook } from '../shell/looks.js';
import { readCharacter } from '../character/profile.js';
import { useSettings } from '../shell/settings.js';
import { sceneState, targets } from './actions.js';
import { paint as oasis } from './art/oasis.js';

import { paint as library } from './art/library.js';
import { paint as market } from './art/market.js';
import { paint as farm } from './art/farm.js';
import { paint as camp } from './art/camp.js';
import { paint as mountain } from './art/mountain.js';
import { paint as coast } from './art/coast.js';
import { paint as palace } from './art/palace.js';
const render = [oasis, library, market, farm, camp, mountain, coast, palace];
export function getKit() {
  try {
    const p = readCharacter();
    return p.enabled ? { fit: p.fit } : { look: readLook().row };
  } catch {
    return { look: 0 };
  }
}
import { planting } from './farm.js';
let cast;
export function image() {
  return (cast ??= new Promise((resolve) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = CAST_URL;
  }));
}
export function Picture({
  p,
  dispatch,
  swap,
  enabled,
  firstRow,
  delivery,
  clayNail,
  sour,
  long,
  spring,
}) {
  const [kit] = useState(getKit),
    surface = useRef(null);
  const calm = useSettings().reducedMotion;
  const { id, story, at, stage, route, action, answers } = p;
  const { late, here, jar, back } = p.tide ?? {};
  const state = sceneState(story, route, at, stage, swap);
  const work = action && !action.ready;
  const spots = enabled ? targets(id, at, state, action) : [];
  useEffect(() => {
    let alive = true,
      frame;
    const g = surface.current?.getContext('2d');
    if (!g) return;
    image().then((people) => {
      if (!alive) return;
      const s = sceneState(story, route, at, stage, swap);
      if (id === 'STO-CST-1') {
        s.here = here;
        s.late = late;
      }
      if (id === 'STO-CST-5' && jar !== undefined) s.jar = jar;
      if (id === 'MAS-CST') s.back = back;
      if (id === 'STO-FRM-1' && s.sacks === null && delivery !== undefined)
        s.sacks = delivery === '2';
      if (id === 'STO-MTN-3') {
        s.long = long;
        s.sour = sour;
      }
      if (id === 'STO-CMP-5') s.peg = clayNail;
      if (id === 'MAS-FRM') {
        if (firstRow) {
          s.other = s.row;
          s.row = planting(firstRow);
        }
        s.grown = !!firstRow || (spring && at === story.turns.length);
      }
      function draw() {
        if (!alive) return;
        const tick = calm ? 0 : Math.floor(performance.now() / 182);
        render[story.chapter](g, people, { ...s, ...kit }, tick);
        if (
          !calm &&
          [
            'STO-OAS-1',
            'STO-OAS-3',
            'STO-CMP-4',
            'STO-MTN-3',
            'STO-CST-1',
            'STO-CST-4',
            'STO-CST-5',
            'STO-CST-6',
          ].includes(id)
        )
          frame = setTimeout(draw, 180);
      }
      draw();
    });
    return () => {
      alive = false;
      clearTimeout(frame);
    };
  }, [
    story,
    route,
    at,
    stage,
    swap,
    kit,
    calm,
    id,
    late,
    here,
    jar,
    back,
    firstRow,
    delivery,
    clayNail,
    sour,
    long,
    spring,
  ]);
  return (
    <div className="mr-art ep-art">
      <canvas
        width={320}
        height={192}
        ref={surface}
        data-jar={id === 'STO-CST-5' ? jar : undefined}
        data-guest={id === 'STO-CST-1' ? (here ? 'quay' : 'soup') : undefined}
        data-loaf={
          id === 'STO-MTN-3' ? (long ? 'long' : 'short') + (sour ? '-sour' : '-sweet') : undefined
        }
        data-plots={
          id === 'MAS-FRM'
            ? state.closed
              ? 'closed'
              : firstRow
                ? 'two'
                : spring && at === story.turns.length
                  ? 'leaf'
                  : 'sown'
            : undefined
        }
        aria-label={story.title + ' · ' + story.world}
      />
      {spots.map(([x, y, w, h], i) => (
        <button
          type="button"
          key={i}
          tabIndex={-1}
          data-spot={i}
          style={{
            left: x / 3.2 + '%',
            top: y / 1.92 + '%',
            width: w / 3.2 + '%',
            height: h / 1.92 + '%',
          }}
          aria-label={work ? action.items[i][1] : answers[i].text[1]}
          onClick={() => dispatch(work ? 'item' : 'talk', i)}
        />
      ))}
    </div>
  );
}
