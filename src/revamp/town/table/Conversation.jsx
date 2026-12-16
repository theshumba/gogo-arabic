import { useEffect, useMemo, useRef, useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { readCharacter } from '../../character/profile.js';
import { readLook } from '../../shell/looks.js';
import { useSettings } from '../../shell/settings.js';
import { useMenuPad } from '../../vault/deckInput.js';
import { times, lanes, toDate, neighbours, visit, nextDay } from '../town.js';
import { bond, record } from '../society.js';
import { Word, Pin, selectStreet, BirthdayLine } from '../Journal.jsx';
import { memoryOf } from '../memories.js';
import { placeCards, dimensions, drawPorch, pickTopic } from './porch.js';
import {
  ask,
  respond,
  remember,
  welcome,
  introduce,
  desk,
  memoryCards,
  invite,
  choices,
  identify,
  decide,
  closeCircle,
  openPages,
} from './table.js';
import Spread from './Spread.jsx';
import { draft, bound, shelf } from './shared.js';
import './table.css';

const [width, height] = dimensions;
const title = (p) => p.name.split(' ')[0];
const label = (id) => WORDS[id].en;
const sayName = (p) => (
  <strong>
    {p.name} · {p.job}
  </strong>
);
const phaseTitles = {
  new: 'Invite two guests',
  invite: 'Hear the other side',
  recall: 'Return their words',
  decide: 'Choose together',
  tomorrow: 'Come back tomorrow',
  ready: 'See what changed',
  done: 'Read the ending',
};
let portrait;
function loadPortrait() {
  if (!portrait) {
    const img = new Image();
    img.src = import.meta.env.BASE_URL + 'assets/opening/people.png';
    portrait = Promise.resolve()
      .then(() => img.decode())
      .then(() => img)
      .catch((e) => {
        portrait = null;
        throw e;
      });
  }
  return portrait;
}
function Porch({ s, n, c, slot, guest, show }) {
  const canvas = useRef(null);
  const place = useMemo(() => placeCards(s, s.id, guest), [s, guest]);
  const still = useSettings().reducedMotion;
  const [missing, hide] = useState(false);
  useEffect(() => {
    let here = true,
      timer;
    const img = canvas.current;
    const profile = readCharacter();
    const display = {
      row: readLook().row,
      fit: profile.enabled ? profile.fit : null,
      selected: slot,
      book: n.marked != null,
      ready: welcome(s) || c.phase === 'ready',
      keepsake: c.phase === 'done' ? c.choice.keepsake : null,
      bonds: [n.asked, n.chosen, n.marked, n.joined].filter((v) => v != null).length,
    };
    loadPortrait()
      .then((people) => {
        if (!img || !here) return;
        const ctx = img.getContext('2d');
        let tick = 0;
        function paint() {
          if (document.hidden && tick > 0) return;
          drawPorch(ctx, people, place, display, tick++);
        }
        paint();
        if (!still) timer = setInterval(paint, 130);
      })
      .catch(() => {
        if (here) hide(true);
      });
    return () => {
      here = false;
      clearInterval(timer);
    };
  }, [s, n, c, slot, place, still]);
  return (
    <>
      {missing ? (
        <p>The picture is unavailable. Use the three buttons below.</p>
      ) : (
        <canvas
          className="ts-porch"
          ref={canvas}
          width={width}
          height={height}
          aria-label={
            'Shared table at the ' +
            place.spot.toLowerCase() +
            ' with ' +
            place.host.name +
            (place.guest ? ' and ' + place.guest.name : '') +
            '. Choose a tray below.'
          }
          onClick={(e) => {
            const b = e.currentTarget.getBoundingClientRect();
            const index = pickTopic(
              place,
              ((e.clientX - b.left) * width) / b.width,
              ((e.clientY - b.top) * height) / b.height
            );
            if (index >= 0) show(index);
          }}
        />
      )}
      <div className="ts-trays" role="group" aria-label="Three trays">
        {place.cups.map(({ name }, index) => (
          <button
            type="button"
            key={name}
            onClick={() => show(index)}
            aria-pressed={slot === index}
            aria-keyshortcuts={String(index + 1)}
          >
            <span>{index + 1} </span>
            {name}
          </button>
        ))}
      </div>
    </>
  );
}
function MemoryGame({ word, deck, act, children }) {
  const [wrong, missed] = useState(null);
  const [hint, reveal] = useState(false);
  return (
    <>
      <div>{children}</div>
      <div className="ts-speaker-cards">
        {deck.map((id) => (
          <button type="button" key={id} onClick={() => (id === word ? act(id) : missed(id))}>
            <Word id={id} reveal={hint || wrong === id} />
          </button>
        ))}
      </div>
      {wrong ? (
        <p className="ts-quote" role="status">
          That means {label(wrong)}. Look for <strong>{label(word)}</strong>.
        </p>
      ) : null}
      <button type="button" className="ts-note" onClick={() => reveal(!hint)}>
        {hint ? 'Hide meanings' : 'Show meanings'}
      </button>
    </>
  );
}
function Chat({ s, d, show, update }) {
  const { p, n, voice: v, responses: r } = d;
  return (
    <>
      <strong>From {title(p)}’s first story</strong>
      <p className="ts-quote">“{memoryOf(p)[0]}”</p>
      {n.asked == null ? (
        <button className="ts-go" onClick={() => update(ask(s))}>
          {v.question}
        </button>
      ) : (
        <>
          <b>{v.question}</b>
          <p className="ts-quote">“{v.answer}”</p>
          {n.chosen == null ? (
            <>
              <strong>What would you ask next?</strong>
              {r.map(([line], index) => (
                <button key={line} onClick={() => update(respond(s, index))}>
                  {line}
                  <small>{index ? 'Meet family' : 'Meet a neighbour'}</small>
                </button>
              ))}
            </>
          ) : (
            <>
              <b>{r[n.way][0]}</b>
              <p className="ts-quote">“{r[n.way][1]}”</p>
              <button className="ts-go" onClick={() => show(1)}>
                {n.marked == null ? 'Keep a word from this story' : 'Turn to the memory'}
              </button>
            </>
          )}
        </>
      )}
    </>
  );
}
function Memory({ s, d, show, update, open }) {
  const { p, n, guest, voice: v, responses: r } = d;
  if (n.chosen == null)
    return (
      <>
        <p>{title(p)} is waiting to hear what you’d like to ask.</p>
        <button onClick={() => show(0)}>Back to the question</button>
      </>
    );
  if (n.marked == null)
    return (
      <>
        <strong>Write in the margin</strong>
        <p className="ts-quote">“{v.answer}”</p>
        <Word id={v.word} />
        <MemoryGame word={v.word} deck={memoryCards(s)} act={(id) => update(remember(s, id))}>
          Which word means <b>{label(v.word)}</b> in {title(p)}’s story?
        </MemoryGame>
      </>
    );
  if (welcome(s))
    return (
      <>
        <strong>{title(p)} saved a seat</strong>
        <p>“I told {guest.name} about our conversation. Can you remember the word we chose?”</p>
        <p className="ts-quote">“{v.answer}”</p>
        <MemoryGame
          key="recall"
          word={v.word}
          deck={memoryCards(s)}
          act={(id) => update(introduce(s, id))}
        >
          Find <b>{label(v.word)}</b> to welcome {title(guest)}.
        </MemoryGame>
      </>
    );
  return (
    <>
      <strong>
        {toDate(n.marked)} · {title(p)}’s word
      </strong>
      <Word id={v.word} />
      {n.joined == null ? (
        <>
          <p>
            “Come back another day. I’ll introduce you to{' '}
            {n.way ? 'someone in my family' : 'one of my neighbours'}.”
          </p>
          <small>
            {guest.name} · {guest.job} · {lanes[guest.lane]} Lane
          </small>
          <p>Your word is saved. You can invite two other neighbours now.</p>
        </>
      ) : (
        <>
          <p className="ts-quote">“{r[n.way][2]}”</p>
          {sayName(guest)}
          <p className="ts-quote">“{memoryOf(guest)[0]}”</p>
          <button className="ts-go" onClick={() => open(guest.id)}>
            Sit with {guest.name}
          </button>
        </>
      )}
      <BirthdayLine s={s} id={s.id} update={update} />
      <button onClick={() => show(2)}>Open the invitation</button>
      <button onClick={() => show(3)}>
        {draft(s)
          ? 'Continue the shared page'
          : bound(s)
            ? 'Read the shared page'
            : 'Write a shared page'}
      </button>
    </>
  );
}
function Invite({ s, d, update, show, open, guest, seat }) {
  const { n, c } = d;
  const { current: m, story, guests } = c;
  const index = guests.findIndex((g) => g.id === guest);
  const path = index >= 0 ? story.paths[index] : null;
  const other = m.proof === 1 ? 1 : m.proof === 2 ? 0 : index >= 0 ? index : 0;
  const speaker = guests[other],
    line = story.paths[other];
  return (
    <>
      <strong>
        {lanes[c.lane]} Lane · {story.title}
      </strong>
      {c.phase !== 'done' && <p className="ts-quote">“{story.opening}”</p>}
      {!c.here && c.phase !== 'done' ? (
        <>
          <p>
            {neighbours[c.host].name} is hosting this conversation. {phaseTitles[c.phase]}.
          </p>
          <button onClick={() => open(c.host, 2)}>Return to {neighbours[c.host].name}</button>
        </>
      ) : c.phase === 'done' ? (
        <>
          <strong>{c.choice.action}</strong>
          <p className="ts-quote">“{c.choice.ending}”</p>
          <small>
            On the lane’s table · {c.choice.keepsake} · {toDate(m.finished)}
          </small>
          {guests.map((g) => (
            <button key={g.id} onClick={() => open(g.id)}>
              Sit with {g.name}
            </button>
          ))}
          <button onClick={() => show(1)}>Back to the memory</button>
        </>
      ) : n.marked == null ? (
        <>
          <p>Talk with {title(d.p)} and save a word before inviting anyone.</p>
          <button onClick={() => show(d.section)}>{d.prompt}</button>
        </>
      ) : (
        <>
          {c.phase === 'new' && <p>Who would you like to hear first? Both have a plan.</p>}
          {c.phase === 'invite' && path && (
            <>
              {sayName(guests[index])}
              <p className="ts-quote">“{path.reply}”</p>
              <Word id={path.word} />
            </>
          )}
          {['new', 'invite'].includes(c.phase) &&
            guests.map(
              (g, i) =>
                !(m.seen & (1 << i)) && (
                  <button
                    key={g.id}
                    onClick={() => {
                      update(invite(s, i));
                      seat(g.id);
                    }}
                  >
                    Invite {g.name}
                    <small>{g.job}</small>
                  </button>
                )
            )}
          {c.phase === 'recall' && (
            <>
              {sayName(speaker)}
              <p className="ts-quote">“{line.reply}”</p>
              <Word id={line.word} />
              <MemoryGame
                key={other}
                word={line.word}
                deck={choices(s.id, line.word, other, [story.paths[1 - other].word])}
                act={(word) => {
                  update(identify(s, other, word));
                  seat(guests[1 - other].id);
                }}
              >
                Pass <strong>{label(line.word)}</strong> to {title(speaker)}.{' '}
                {m.proof ? 'One more word.' : 'Listen to both plans.'}
              </MemoryGame>
            </>
          )}
          {c.phase === 'decide' && (
            <>
              <p>Both ideas can work. Which would you like the lane to keep?</p>
              {story.paths.map((a, i) => (
                <div className="ts-option" key={a.action}>
                  <strong>{guests[i].name}</strong>
                  <p>“{a.reply}”</p>
                  <button
                    onClick={() => {
                      seat(guests[i].id);
                      update(decide(s, i));
                    }}
                  >
                    {a.action}
                  </button>
                </div>
              ))}
              <small>This decision stays in the lane book.</small>
            </>
          )}
          {['tomorrow', 'ready'].includes(c.phase) && (
            <>
              <b>{c.choice.action}</b>
              <p>“{c.choice.reply}”</p>
              <Word id={c.choice.word} />
              {c.phase === 'ready' ? (
                <button className="ts-go" onClick={() => update(closeCircle(s))}>
                  See what changed
                </button>
              ) : (
                <>
                  <p>“Come back tomorrow and see how it turned out.”</p>
                  <small>
                    Return any time from {toDate(m.chosen + 1)}. You’ll find this invitation in the
                    notebook.
                  </small>
                </>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
const searchable = (text) => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();
function Index({ pages, s, open, close, share }) {
  const [section, choose] = useState(pages.due.length ? 'Ready' : 'People');
  const [term, type] = useState('');
  const [offset, move] = useState(0);
  const all = section === 'Ready' ? pages.due : pages.entries;
  const query = searchable(term);
  const list = !query
    ? all
    : all.filter((id) => {
        const { p, n, voice: v } = desk(s, id);
        const w = WORDS[v.word];
        return searchable(
          [
            p.name,
            p.job,
            lanes[p.lane],
            memoryOf(p)[0],
            v.answer,
            ...(n.marked == null ? [] : [w.en, w.tr, w.ar]),
          ].join(' ')
        ).includes(query);
      });
  const size = 5;
  return (
    <div className="ts-ledger">
      <div className="ts-row">
        <strong>Conversation book</strong>
        <button onClick={close}>Back to table</button>
      </div>
      {(draft(s) || desk(s).n.marked != null || shelf(s).length > 0) && (
        <button onClick={share}>{draft(s) ? 'Continue the shared page' : 'Shared pages'}</button>
      )}
      <div className="ts-trays">
        {['Ready', 'People', 'Lanes'].map((t) => (
          <button
            key={t}
            aria-pressed={section === t}
            onClick={() => {
              choose(t);
              move(0);
              type('');
            }}
          >
            {t} · {{ Ready: pages.due, People: pages.entries, Lanes: pages.groups }[t].length}
          </button>
        ))}
      </div>
      {section === 'Lanes' ? (
        <>
          {!pages.groups.length && (
            <p>Talk to a resident, keep their word and invite a guest to begin a lane story.</p>
          )}
          {pages.groups.map((c) => (
            <button className="ts-note" key={c.lane} onClick={() => open(c.host, 2)}>
              <b>
                {lanes[c.lane]} · {c.story.title}
              </b>
              <small>
                {neighbours[c.host].name} · {phaseTitles[c.phase]}
              </small>
              {c.phase === 'done' ? (
                <small>
                  {c.choice.action} · {c.choice.keepsake}
                </small>
              ) : null}
            </button>
          ))}
        </>
      ) : (
        <>
          {all.length > 0 && (
            <input
              type="search"
              value={term}
              aria-label="Search conversations"
              placeholder="Name, job, memory or word"
              onChange={(e) => {
                type(e.target.value);
                move(0);
              }}
            />
          )}
          {all.length > 0 && !list.length && <p>No match in this part of the notebook.</p>}
          {!all.length && (
            <p>
              {section === 'Ready'
                ? 'No one is waiting yet. Keep a resident’s word and come back another day.'
                : 'Ask a resident a question to begin your book.'}
            </p>
          )}
          {list.length > size && (
            <div className="ts-row">
              <button onClick={() => move(offset - size)} disabled={offset === 0}>
                Previous
              </button>
              <small>
                {offset + 1} to {Math.min(offset + size, list.length)} of {list.length}
              </small>
              <button onClick={() => move(offset + size)} disabled={offset + size >= list.length}>
                Next
              </button>
            </div>
          )}
          {list.slice(offset, offset + size).map((id) => {
            const d = desk(s, id);
            return (
              <button key={id} className="ts-note" onClick={() => open(id)}>
                {sayName(d.p)}
                <small>
                  {d.prompt} · {lanes[d.p.lane]} Lane
                </small>
                {d.n.marked != null ? <Word id={d.voice.word} /> : null}
              </button>
            );
          })}
        </>
      )}
    </div>
  );
}
export default function Conversation({ s, update, go, initial }) {
  const d = useMemo(() => desk(s), [s]);
  const { p, n, c } = d;
  const [slot, select] = useState(() => initial ?? d.section);
  const [book, read] = useState(false);
  const [seated, seat] = useState(null);
  const panel = useRef(null);
  const pages = useMemo(() => openPages(s), [s]);
  const guest =
    slot === 2 && c.here
      ? c.phase === 'recall' && [1, 2].includes(c.current.proof)
        ? c.guests[c.current.proof === 1 ? 1 : 0].id
        : (seated ?? c.guests[c.current.last]?.id)
      : slot === 1 && n.joined != null
        ? n.guest
        : null;
  function show(index) {
    read(false);
    select(index);
    const parent = panel.current?.closest('.ts-book');
    if (parent) parent.scrollTop = 0;
  }
  function open(id, tab) {
    update(visit({ ...s, id }));
    const index = tab ?? desk(s, id).section;
    if (id === s.id) show(index);
    else go('Conversation', index);
  }
  useMenuPad(panel, true, () => (book ? read(false) : slot === 3 ? show(1) : go('Visit')));
  useEffect(() => {
    const key = (e) => {
      if (
        e.repeat ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.target?.closest?.('select,input,textarea')
      )
        return;
      if (['1', '2', '3'].includes(e.key)) {
        e.preventDefault();
        show(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  return (
    <section className="ts-talk" aria-label="At the table" ref={panel}>
      <div className="ts-row">
        <div>
          <strong>
            {p.name} · {p.job}
          </strong>
          <small>
            {lanes[p.lane]} Lane · {d.spot} · {times[s.period]}
          </small>
        </div>
        <div className="ts-actions">
          <button onClick={() => read(!book)} aria-pressed={book}>
            Notebook{pages.due.length ? ' · ' + pages.due.length : ''}
          </button>
          <button onClick={() => go('Visit')}>Leave table</button>
        </div>
      </div>
      {slot === 3 && !book ? (
        <Spread {...{ s, go, open, update, loadPortrait }} close={() => show(1)} />
      ) : (
        <div className="ts-talk-body">
          <div>
            <Porch {...{ s, n, c, slot, guest, show }} />
            <div className="ts-row ts-talking">
              <span>
                {bond(s, s.id)} · {record(s, s.id).points}/20
              </span>
              <b>{toDate(s.day)}</b>
            </div>
            <div className="ts-row ts-table-foot">
              <Pin s={s} id={s.id} update={update} />
              <button
                onClick={() => {
                  update(selectStreet(s, s.id));
                  go('Walk');
                }}
              >
                Walk this lane
              </button>
            </div>
          </div>
          {book ? (
            <Index {...{ s, pages, open }} close={() => read(false)} share={() => show(3)} />
          ) : (
            <div className="ts-dialogue" aria-live="polite">
              {slot === 0 ? (
                <Chat {...{ s, d, show, update }} />
              ) : slot === 1 ? (
                <Memory {...{ s, d, show, update, open }} />
              ) : (
                <Invite {...{ s, d, show, update, open, guest, seat }} />
              )}
            </div>
          )}
        </div>
      )}
      <div className="ts-row ts-clock">
        <small>
          {pages.marked.length} memories · {pages.joined.length} introductions ·{' '}
          {pages.groups.filter((g) => g.phase === 'done').length}/{lanes.length} lane stories
          <br />
          Draft conversations · Arabic from your lessons
        </small>
        <div className="ts-actions">
          <button onClick={() => go('Neighbours')}>Find a neighbour</button>
          <button
            onClick={() => {
              update(nextDay(s));
              go('Conversation', slot === 3 ? 3 : null);
            }}
          >
            Next day
          </button>
        </div>
      </div>
      <small>A new day moves the farm and the whole town forward. You can return later.</small>
    </section>
  );
}
