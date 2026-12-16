import { useState } from 'react';
import { neighbours, lanes, toDate } from './town.js';
import { Word } from './Journal.jsx';
import { corners, placeNames, teaGame, teaHint, swap, teaCards } from './tea.js';

function Card({ story }) {
  return (
    <div className="ts-panel">
      <strong>{story.title}</strong>
      <p>
        <Word id={story.word} />
      </p>
      <p>“{story.memory}”</p>
    </div>
  );
}
export function TeaBook({ s, update, go }) {
  const cards = teaCards(s).sort((a, b) => b.day - a.day);
  return (
    <details>
      <summary>Tea stories · {cards.length}/25 lanes</summary>
      <small>Speak to a host, set the visitor’s table and play the packing game.</small>
      {cards.map((story) => (
        <div key={story.lane}>
          <p>
            {lanes[story.lane]} Lane · {toDate(story.day)}
          </p>
          <Card {...{ story }} />
          <small>Shared with</small>
          <div className="ts-actions">
            {[story.host, story.guest].map((id) => (
              <button
                key={id}
                onClick={() => {
                  update({ ...s, id });
                  go('Visit');
                }}
              >
                {neighbours[id].name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </details>
  );
}
export function PackTea({ s, act }) {
  const game = teaGame(s);
  const [board, set] = useState(() => game?.start);
  const [open, play] = useState(false),
    [pick, select] = useState(null),
    [show, help] = useState(false);
  if (!game || !board) return null;
  if (game.done)
    return (
      <>
        <p role="status">You can reread this story in Post, under Workrooms.</p>
        <Card story={game.note} />
      </>
    );
  if (!open) return <button onClick={() => play(true)}>Pack the tray · Tea story</button>;
  const hint = teaHint(game, board);
  function swapTile(i) {
    if (pick === null) {
      select(i);
      return;
    }
    set(swap(board, pick, i));
    select(null);
  }
  return (
    <section>
      <strong>{lanes[game.host.lane]} Lane · Packing game</strong>
      {hint ? (
        <>
          <p>
            Tap two items to swap them. Next place <Word id={game.goal[hint[0]]} reveal={show} />{' '}
            here
          </p>
          <div className="ts-row">
            {corners[hint[0]].map((k) => (
              <Word key={k} id={k} reveal={show} />
            ))}
          </div>
          <div className="ts-sample ts-tray">
            {board.map((word, i) => (
              <button
                key={i}
                aria-pressed={pick === i}
                disabled={game.goal[i] === word}
                onClick={() => swapTile(i)}
              >
                <span>{placeNames[i]}</span>
                <Word id={word} reveal={show} />
              </button>
            ))}
          </div>
          {show && (
            <p role="status">
              Swap {placeNames[hint[1]].toLowerCase()} with {placeNames[hint[0]].toLowerCase()}.
            </p>
          )}
          <button aria-pressed={show} onClick={() => help(!show)}>
            {show ? 'Hide directions' : 'Show directions'}
          </button>
        </>
      ) : (
        <button onClick={() => act({ kind: 'pack', board })}>Keep the tea story</button>
      )}
    </section>
  );
}
