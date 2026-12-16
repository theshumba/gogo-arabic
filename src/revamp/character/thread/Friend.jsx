import { useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { visit } from './friends.js';
import { cards } from './patterns.js';
import { CardWord } from '../delivery.jsx';
export default function Friend({ p, id, answer }) {
  const tag = visit(p, id);
  const [wrong, retry] = useState(null);
  if (!tag) return null;
  const t = p.work.active;
  if (t.seals & (1 << id))
    return (
      <>
        <b>{tag.maker} signed your pattern</b>
        <p>{tag.story}</p>
        <CardWord id={tag.word} />
        <small>
          Free steps left · {t.drive} · Offcuts for this order · {t.scrap} / 4
        </small>
      </>
    );
  return (
    <div>
      <b>
        {tag.maker} recognised {cards[id].name}
      </b>
      <p>Point to the label from our work together. Which one means {WORDS[tag.word].en}?</p>
      <div className="wc-options wc-thread-labels">
        {tag.list.map((word, i) => (
          <button
            key={word}
            data-task={i === 0 ? '' : undefined}
            onClick={() => (word === tag.word ? answer(word) : retry(word))}
          >
            <bdi dir="rtl" lang="ar">
              {WORDS[word].ar}
            </bdi>
          </button>
        ))}
      </div>
      {wrong && (
        <div role="status">
          Try another label.
          <CardWord id={wrong} />
        </div>
      )}
      <small>
        You can earn two free steps and an extra offcut for this order. The offcut pocket holds
        four.
      </small>
    </div>
  );
}
