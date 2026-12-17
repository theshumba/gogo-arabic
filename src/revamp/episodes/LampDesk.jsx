import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../shell/settings.js';
import { WORLDS } from '../atlas.js';
import { Action } from '../mumsRoad/Line.jsx';
import { canEnter } from '../mumsRoad/road.js';
import { Bilingual, Caption } from './Play.jsx';
import { getKit, image } from './Picture.jsx';
import { books } from './stories/index.js';
import { site } from './locations.js';
import { recall, answer, mail, nextDesk, openDesk } from './lamp.js';
import { emblems, knobs, patches, paint } from './art/lamp.js';
import { ids } from './archive.js';
import { mix } from '../study/text.js';

function Earlier({ s, id, help }) {
  const [active, toggle] = useState(false);
  const [picked, choose] = useState(null);
  const { speaker, answers, chosen, text } = recall(s, books[id]);
  const matched = chosen === picked,
    shown = matched ? answers[chosen] : null;
  const order = mix(
    answers.map((_, i) => i),
    id
  );
  return (
    <div className="mr-stack">
      <Action data-remember aria-expanded={active} onClick={() => toggle(!active)}>
        {active ? 'Fold the earlier scene' : 'Which words were yours?'}
      </Action>
      {active && (
        <div className="mr-inset">
          <strong>
            {site[id].title} · {speaker}
          </strong>
          <Bilingual row={text} help={help} />
          {shown ? (
            <div className="mr-strip" role="status" data-remembered>
              <strong>That was your line.</strong>
              <Bilingual row={shown.text} help={help} />
              {help && <span>{shown.effect}</span>}
            </div>
          ) : (
            <>
              <small>
                Find the line you used on your first visit. This leaves your story as it happened.
              </small>
              {picked !== null && (
                <div role="status" data-another>
                  That was another way to answer. Try again or look below.
                </div>
              )}
              {order.map((i) => (
                <Action
                  key={i}
                  data-before={i}
                  aria-pressed={picked === i}
                  onClick={() => choose(i)}
                >
                  <Bilingual row={answers[i].text} help={help} />
                </Action>
              ))}
              <Action data-reveal onClick={() => choose(chosen)}>
                Show my line
              </Action>
            </>
          )}
        </div>
      )}
    </div>
  );
}
function Cabinet({ view, press }) {
  const [kit] = useState(getKit);
  const surface = useRef(null),
    calm = useSettings().reducedMotion;
  const closed = view.world == null;
  useEffect(() => {
    let alive = true,
      tick;
    const g = surface.current.getContext('2d');
    image().then((people) => {
      function draw() {
        if (!alive) return;
        paint(g, people, { ...view, ...kit }, calm ? 0 : Math.floor(performance.now() / 209));
        if (closed && view.waiting && !calm) tick = setTimeout(draw, 209);
      }
      draw();
    });
    return () => {
      alive = false;
      clearTimeout(tick);
    };
  }, [view, kit, calm, closed]);
  return (
    <div className="mr-art ep-art">
      <canvas
        width={320}
        height={192}
        ref={surface}
        aria-label={
          closed
            ? 'Eight painted drawers below Mum’s lamp'
            : 'Your stitched replies from ' + WORLDS[view.world].en
        }
        data-quilt={view.rows.flat().join('')}
      />
      {(closed ? knobs : patches).map(([x, y, w, h], i) => (
        <button
          type="button"
          tabIndex={-1}
          key={i}
          data-knob={i}
          style={{
            left: x / 3.2 + '%',
            top: y / 1.92 + '%',
            width: w / 3.2 + '%',
            height: h / 1.92 + '%',
          }}
          aria-label={closed ? WORLDS[i].en : site[view.local[i]].title}
          onClick={() => press(i)}
        />
      ))}
    </div>
  );
}

export function Lamp({
  s,
  o,
  desk,
  open,
  save,
  go,
  help,
  explain,
  paper,
  onActivity,
  onClose,
  stories,
}) {
  const state = openDesk(s, desk);
  const { world, index } = desk,
    { filled, waiting, showing, rows, complete } = state;
  const first = nextDesk(s),
    next = nextDesk(s, showing?.id);
  const worldName = world == null ? 'By the lamp' : WORLDS[world].en;
  const turn = (i) => {
    if (world == null) open({ world: i });
    else if (rows[world][i] !== -1) open({ world, index: i });
    else go(state.local[i]);
  };
  const family = () => (canEnter(o) && onActivity ? onActivity('mumsRoad') : onClose());
  function respond(i) {
    const nextState = answer(s, o, showing.id, i);
    if (nextState !== s) save(nextState);
  }
  return (
    <div className="mr-room">
      <div className="mr-window">
        <Cabinet view={state} press={turn} />
        <div className="ep-track" aria-label="Your replies">
          {(world == null ? rows : rows[world]).map((n, k) => {
            const row = Array.isArray(n) ? n : [n];
            return (
              <span
                key={k}
                className={
                  row.every((i) => i === 0 || i === 1)
                    ? 'ep-ink'
                    : row.includes(2)
                      ? 'ep-point'
                      : ''
                }
              />
            );
          })}
        </div>
        <small>
          Draft Arabic · {filled} of {ids.length} stitched · {waiting} waiting
        </small>
      </div>
      <main
        ref={paper}
        className="mr-stack"
        key={[world, index, filled].join('-')}
        data-lamp={world ?? 'home'}
        data-open={showing?.id}
      >
        {!showing && (
          <>
            <h3>{worldName}</h3>
            {world == null ? (
              <p>
                {complete
                  ? 'Mum has set out tea for two. Every letter has an answer. Open a drawer to see what happened.'
                  : waiting
                    ? 'A sealed envelope means someone wrote back. Choose a reply and Mum will stitch its picture into the cloth.'
                    : 'Finish a district story and a letter will come here. The seven spaces in each drawer belong to one world.'}
              </p>
            ) : (
              <p>Open a letter or choose an empty space to visit its story.</p>
            )}
            {world == null && first ? (
              <Action first primary data-unread onClick={() => open(first)}>
                Open a letter from {site[ids[first.world * 7 + first.index]].world}
              </Action>
            ) : null}
            {world == null ? (
              <div className="ep-answers">
                {rows.map((row, j) => {
                  const unread = row.filter((i) => i === 2).length;
                  return (
                    <Action
                      key={j}
                      first={!first && !j && !complete}
                      data-drawer={j}
                      onClick={() => turn(j)}
                    >
                      <strong>{WORLDS[j].en}</strong>
                      <span>
                        {emblems[j]} ·{' '}
                        {unread
                          ? unread + ' to read'
                          : row.filter((i) => i >= 0).length + '/7 stitched'}
                      </span>
                    </Action>
                  );
                })}
              </div>
            ) : (
              state.local.map((id, j) => {
                const val = rows[world][j],
                  entry = mail.get(id);
                const focus = rows[world].includes(2) ? rows[world].indexOf(2) : 0;
                return (
                  <Action
                    key={id}
                    first={j === focus && !complete}
                    data-envelope={id}
                    onClick={() => turn(j)}
                  >
                    <strong>
                      {j + 1} · {val < 0 ? site[id].title : entry.title}
                    </strong>
                    <span>
                      {val === 2
                        ? 'Read · ' + entry.from
                        : val < 0
                          ? 'Visit this story'
                          : entry.options[val].badge + ' · Answered'}
                    </span>
                  </Action>
                );
              })
            )}
          </>
        )}
        {showing && (
          <>
            <div className="ep-status">
              <strong>{showing.from}</strong>
              <small>
                {worldName} · {index + 1}/7
              </small>
            </div>
            {showing.response ? (
              <>
                <div className="mr-strip" data-result={showing.response.badge} role="status">
                  <strong>Later · {showing.response.badge}</strong>
                  <Caption
                    story={books[showing.id]}
                    pair={showing.response.after}
                    help={help}
                    change={explain}
                  />
                </div>
                <div className="mr-inset">
                  <strong>Your reply to {showing.from}</strong>
                  <Bilingual row={showing.response.offer} help={help} />
                </div>
                {next && (
                  <Action first primary data-unread onClick={() => open(next)}>
                    Next letter · {WORLDS[next.world].en}
                  </Action>
                )}
                <div className="mr-inset">
                  <strong>The letter · {showing.title}</strong>
                  <Bilingual row={showing.heard} help={help} />
                  <Bilingual row={showing.question} help={help} />
                </div>
              </>
            ) : (
              <>
                <Caption
                  story={books[showing.id]}
                  pair={showing.heard}
                  help={help}
                  change={explain}
                />
                <div className="mr-inset">
                  <Bilingual row={showing.question} help={help} />
                </div>
                <small>Choose one reply to keep. Its picture will stay on this cloth.</small>
                <div className="ep-answers">
                  {showing.options.map(({ badge, offer }, j) => (
                    <Action key={badge} first={!j} data-stitch={j} onClick={() => respond(j)}>
                      <Bilingual row={offer} help={help} />
                      <small>Stitch · {badge}</small>
                    </Action>
                  ))}
                </div>
              </>
            )}
            <Earlier s={s} id={showing.id} help={help} />
            <Action data-source onClick={() => go(showing.id)}>
              Return to the story · {site[showing.id].title}
            </Action>
          </>
        )}
        {complete && world != null && (
          <Action first primary data-tea onClick={() => open({})}>
            Mum has brought tea for two. See the table
          </Action>
        )}
        <div className="mr-row">
          {showing && (
            <Action
              data-drawer-back
              first={!!showing.response && !next && !complete}
              onClick={() => open({ world })}
            >
              Other letters
            </Action>
          )}
          {world != null && (
            <Action data-drawers onClick={() => open({})}>
              All drawers
            </Action>
          )}
          <Action data-to-stories onClick={stories}>
            District stories
          </Action>
          <Action
            first={complete && world == null}
            primary={complete && world == null}
            data-family
            onClick={family}
          >
            {canEnter(o) && onActivity ? 'Sit with Mum' : 'Back to the game'}
          </Action>
        </div>
      </main>
    </div>
  );
}
