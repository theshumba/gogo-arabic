import { useState } from 'react';
import { Ar, Reading } from './Page.jsx';
import { mix } from '../study/text.js';
import { cut, listen } from './strip.js';

export default function Strip({ t, chapter }) {
  const [open, unfold] = useState(false);
  const [caption, show] = useState(false);
  const [selected, write] = useState([]);
  const [reply, answer] = useState(null);
  const story = t.rehearsals?.[chapter];
  if (!story) return null;
  const order = mix(
    story.slips.map((_, i) => i),
    t.id + ':strip:' + chapter
  );
  function place(i) {
    write(cut(story, selected, i));
    answer(null);
  }
  return (
    <section className="ls-strip" aria-label="Halima’s strip">
      <button data-nav aria-expanded={open} onClick={() => unfold(!open)}>
        {open ? 'Put the strip away' : 'Try Halima’s strip'} · {story.title}
      </button>
      {open && (
        <>
          <h3>{story.prompt}</h3>
          <p>Choose three lines. Tap a line again to lift it. You can take as long as you like.</p>
          <button data-nav aria-pressed={caption} onClick={() => show(!caption)}>
            {caption ? 'Fold meanings' : 'Show meanings'}
          </button>
          <div className="ls-threads">
            {order.map((i) => {
              const row = story.slips[i],
                pos = selected.indexOf(i);
              return (
                <button
                  key={i}
                  data-nav
                  aria-pressed={pos >= 0}
                  disabled={pos < 0 && selected.length === 3}
                  onClick={() => place(i)}
                >
                  {pos >= 0 && <small>{pos + 1} · </small>}
                  <Ar>{row.ar}</Ar>
                  {caption && <span>{row.en}</span>}
                </button>
              );
            })}
          </div>
          <div role="group" aria-label="Your three lines" className="ls-tape" dir="rtl">
            {Array.from({ length: 3 }, (_, i) => {
              const k = selected[i];
              return k === undefined ? (
                <p key={i}>
                  <small dir="ltr">Line {i + 1}</small>
                </p>
              ) : (
                <button key={i} data-nav onClick={() => place(k)}>
                  <Ar>{story.slips[k].ar}</Ar>
                </button>
              );
            })}
          </div>
          <div className="ls-row">
            <button
              data-nav
              disabled={selected.length !== 3}
              onClick={() => answer(listen(story, selected))}
            >
              Speak through the door
            </button>
            <button
              data-nav
              disabled={!selected.length}
              onClick={() => {
                write([]);
                answer(null);
              }}
            >
              Start another strip
            </button>
          </div>
          {reply && (
            <div className="ls-bank" role="status">
              <strong>{reply.delivered ? 'A voice from the council' : 'Halima asks'}</strong>
              {reply.ar ? <Reading t={t} line={reply} /> : <p>{reply.en}</p>}
            </div>
          )}
        </>
      )}
    </section>
  );
}
