import { useLayoutEffect, useRef } from 'react';
import { CAST_URL, readLook } from '../shell/looks.js';
import { traveller, drawPerson } from '../character/traveller.js';
import { drawRoom, size } from './scene.js';
export function Scene({ room = 'school', phase = 0 }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const c = ref.current.getContext('2d');
    if (!c) return;
    const image = new Image();
    const draw = (ready) =>
      drawRoom(
        (x, y, w, h, ink) => {
          c.fillStyle = ink;
          c.fillRect(x, y, w, h);
        },
        room,
        phase,
        (row, dir, x, y) => {
          if (ready) drawPerson(c, image, row, x, y, dir);
        },
        undefined,
        traveller(readLook().row)
      );
    image.onload = () => draw(true);
    image.src = CAST_URL;
    draw(image.complete && image.naturalWidth > 0);
    return () => {
      image.onload = null;
    };
  }, [room, phase]);
  return (
    <canvas
      className="rr-window iq-strip"
      aria-hidden="true"
      width={size[0]}
      height={size[1]}
      ref={ref}
    />
  );
}
