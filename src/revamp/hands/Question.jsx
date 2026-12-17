import ReadingGuide from '../study/slips/Slip.jsx';
import { useState } from 'react';
import { mix } from '../study/text.js';
import { Ar, Btn } from './Pieces.jsx';
import { questions } from './questions.js';

export function Question({ l, help }) {
  const [line, translation] = questions[l.number - 1];
  const [open, tryIt] = useState(false),
    [used, write] = useState([]),
    [tip, hint] = useState(false),
    [model, show] = useState(false);
  const words = line.split(' ');
  const buttons = mix(
    words.map((s, i) => i),
    l.id + '-slip'
  );
  if (buttons.every((k, i) => k === i)) buttons.reverse();
  const done = used.length === words.length;
  function add(i) {
    if (words[i] !== words[used.length]) {
      hint(true);
      return;
    }
    hint(false);
    write([...used, i]);
  }
  return (
    <section className="hb-stack">
      <div className="hb-quote">
        {(!open || model || done) && <Ar>{line}</Ar>}
        {(!open || model || done) && <ReadingGuide ar={line} en={translation} />}
        {help && <p>{translation}</p>}
        {open && !done && <Ar>{used.map((k) => words[k]).join(' ')} …</Ar>}
      </div>
      <div className="hb-bar">
        <Btn
          data-quote
          aria-expanded={open}
          onClick={() => {
            tryIt(!open);
            hint(false);
            write([]);
            show(false);
          }}
        >
          {open ? 'Back to the label' : 'Rebuild her question'}
        </Btn>
        {open && !done && (
          <Btn aria-pressed={model} onClick={() => show(!model)}>
            {model ? 'Fold question' : 'Check original'}
          </Btn>
        )}
      </div>
      {open && !done && (
        <>
          <p>Copy Najwa’s exact order from memory. You may move on to the label at any time.</p>
          <div role="status">
            {tip ? 'Her next word starts with ' : ''}
            {tip && <Ar>{words[used.length].match(/^.\p{Mark}*/u)?.[0]}</Ar>}
          </div>
          <div className="hb-bank" dir="rtl">
            {buttons.map((i) => (
              <Btn key={i} data-recall={i} disabled={used.includes(i)} onClick={() => add(i)}>
                <Ar>{words[i]}</Ar>
              </Btn>
            ))}
          </div>
        </>
      )}
      {done && (
        <p role="status">You have Najwa’s question word for word. Pick a label for her below.</p>
      )}
    </section>
  );
}
