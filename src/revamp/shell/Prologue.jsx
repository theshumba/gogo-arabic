import { useEffect, useRef } from 'react';
import { nightSky } from '../art/firstLight.js';

// Keep the original ten-beat crawl, including the pauses, over a separate night sky.
export function Prologue({ still, onFinish }) {
  const sky = useRef(null);
  useEffect(() => {
    sky.current.getContext('2d').drawImage(nightSky(), 0, 0);
    const skip = (e) => {
      if (!e.repeat && ['Escape', 'Space', 'Enter', 'KeyZ'].includes(e.code)) {
        e.preventDefault();
        onFinish();
      }
    };
    window.addEventListener('keydown', skip);
    const timer = setTimeout(onFinish, 11200);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', skip);
    };
  }, [onFinish]);
  return (
    <div className="prologue">
      <canvas ref={sky} width="400" height="240" aria-hidden="true" />
      <div className={still ? 'prose' : 'prose unfolding'}>
        <div lang="ar" dir="rtl">
          <span>فِي </span>
          <span>زَمَنٍ </span>
          <span>بَعِيدٍ...</span>
        </div>
        <div>In a time long past...</div>
        <div>
          A young scholar discovers an ancient manuscript
          <br />
          hidden in the sands of a forgotten oasis.
        </div>
        <div lang="ar" dir="rtl">
          الْعَرَبِيَّةُ
        </div>
        <div>Arabic.</div>
        <div>Your journey begins here.</div>
      </div>
      <button className="pbtn" onClick={onFinish}>
        Skip
      </button>
    </div>
  );
}
