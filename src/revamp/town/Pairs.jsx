import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { wares, cardDeck } from './town.js';
export default function Pairs({ s, update }) {
  const [round, setRound] = useState(0),
    [face, setFace] = useState([]),
    [kept, setKept] = useState([]),
    [moves, setMoves] = useState(0);
  const deck = cardDeck(s.day, round);
  function turn(i) {
    const other = face[0];
    if (face.length !== 1) {
      setFace([i]);
      return;
    }
    if (other === i) return;
    setMoves(moves + 1);
    if (deck[other].index !== deck[i].index) {
      setFace([other, i]);
      return;
    }
    setKept([...kept, other, i]);
    setFace([]);
    if (kept.length === 6 && (!s.bestPairs || s.bestPairs > moves + 1))
      update({ ...s, bestPairs: moves + 1 });
  }
  return (
    <>
      <p>
        Turn two cards. Pair an Arabic word with its meaning. Choose another card to cover a
        mismatch.
      </p>
      <div className="ts-pairs">
        {deck.map(({ index, arabic }, i) => {
          const word = WORDS[wares[index]];
          const seen = kept.includes(i) || face.includes(i);
          return (
            <button
              key={i}
              disabled={kept.includes(i)}
              aria-pressed={face.includes(i)}
              onClick={() => turn(i)}
            >
              {seen ? (
                arabic ? (
                  <bdi dir="rtl" lang="ar">
                    {word.ar}
                  </bdi>
                ) : (
                  word.en
                )
              ) : (
                i + 1
              )}
            </button>
          );
        })}
      </div>
      <p role="status">
        {kept.length === 8 ? 'All paired! ' : face.length === 2 ? 'Try another pair. ' : ''}
        {kept.length / 2} / 4 pairs · {moves} turns · Best {s.bestPairs || 'unset'}
      </p>
      <button
        onClick={() => {
          setRound(round + 1);
          setFace([]);
          setKept([]);
          setMoves(0);
        }}
      >
        New cards
      </button>
    </>
  );
}
