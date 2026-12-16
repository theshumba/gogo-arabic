import { RoomNotes } from './RoomNotes.jsx';
import { studioList, studioStory } from './resident.js';
import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { neighbours, lanes, times, spots, place, toDate, seasons } from './town.js';
import { projects } from './projects.js';
import {
  stage,
  plan,
  recipient,
  partner,
  enrol,
  track,
  finish,
  tracked,
  record,
  mailDue,
  readMail,
  thankYou,
  cardWord,
  sendLine,
  savedPins,
  pin,
  occasion,
  greet,
  wishes,
  links,
  address,
  worksite,
  invitation,
  expectedVisit,
  recollection,
  bond,
} from './society.js';
import { isHome, districtOf } from './lane.js';
import { roots, surname, tale, findObject } from './families.js';
import { words, collected } from './discoveries.js';
import {
  lessons,
  progress,
  professions,
  teachers,
  nextShift,
  tutor,
  nextLesson,
  arrangement,
  teach,
} from './workshop.js';

export function Word({ id, reveal = true }) {
  const word = WORDS[id];
  return (
    <span className="ts-term">
      <bdi dir="rtl" lang="ar">
        {word.ar}
      </bdi>
      {reveal && (
        <span>
          {word.tr} · {word.en}
        </span>
      )}
    </span>
  );
}
export const selectStreet = (s, id, type = 'person') => ({
  ...s,
  id: type === 'project' ? s.id : id,
  civic: { ...s.civic, target: type + id },
});
export function Pin({ s, id, update }) {
  const kept = savedPins(s).includes(id);
  return (
    <button aria-pressed={kept} onClick={() => update(pin(s, id))}>
      {kept ? 'Unpin' : 'Pin neighbour'}
    </button>
  );
}
export function BirthdayLine({ s, id, update }) {
  const word = cardWord(s, id),
    info = record(s, id);
  if (!word || !occasion(s, id)) return null;
  return info.cardMemory === s.day ? (
    <p>
      Birthday word sent · <Word id={word} /> · Look in Post tomorrow.
    </p>
  ) : (
    <button onClick={() => update(sendLine(s, id, word))}>
      {info.wish === s.day ? 'Add your word' : 'Send a birthday card'} · <Word id={word} />
    </button>
  );
}
export function Birthday({ s, id, update }) {
  const info = record(s, id);
  if (!occasion(s, id) && !mailDue(s, id)) return null;
  return (
    <div className="ts-panel">
      {occasion(s, id) && (
        <>
          <b>Birthday today</b>
          {info.wish === s.day ? (
            <p>
              {info.card ? 'You sent birthday wishes.' : 'You left a card.'} Look in Post tomorrow.
            </p>
          ) : (
            <div className="ts-actions">
              {wishes.map((label, k) => (
                <button key={k} onClick={() => update(greet(s, id, k))}>
                  {label}
                </button>
              ))}
            </div>
          )}
          <BirthdayLine {...{ s, id, update }} />
          <small>Greeting someone is free. A favourite gift adds four points today.</small>
        </>
      )}
      {mailDue(s, id) && (
        <>
          <p>“{thankYou(s, id)}”</p>
          <button onClick={() => update(readMail(s, id))}>Keep note</button>
        </>
      )}
    </div>
  );
}
function help(s, id, update, go) {
  const contact = recipient(s, id);
  update(selectStreet(track(s, id), contact));
  go('Walk');
}
export function Invitation({ s, id, update, go }) {
  const next = expectedVisit(s, id);
  return (
    <div className="ts-panel">
      <b>{address(id)}</b>
      <p>
        {invitation(s, id)
          ? isHome(s, id)
            ? 'The reception room is open.'
            : 'Next visit · ' + toDate(next.day) + ' · ' + times[next.period]
          : 'Reach five friendship points for a visit in the public reception room.'}
      </p>
      <button
        onClick={() => {
          update(selectStreet(s, id, 'house'));
          go('Walk');
        }}
      >
        Find their door
      </button>
      {invitation(s, id) && <TutorInvite s={s} id={id} update={update} go={go} />}
    </div>
  );
}
export function Project({ s, id, update, go }) {
  const state = stage(s, id);
  if (state === 'new') return null;
  const lane = neighbours[id].lane,
    project = projects[lane];
  const other = recipient(s, id),
    person = neighbours[other],
    chosen = plan(s, id);
  return (
    <div className="ts-panel">
      <small>
        {lanes[lane]} Lane · {project.title}
      </small>
      {state === 'open' ? (
        <>
          <p>“{project.problem}”</p>
          {project.choices.map((option, i) => (
            <div className="ts-row ts-rule" key={option.word}>
              <div>
                <b>{option.name}</b>
                <small>
                  {i ? 'Family contact' : 'Local contact'} · {neighbours[partner(id, i)].name}
                </small>
              </div>
              <button onClick={() => update(enrol(s, id, i))}>
                Suggest {WORDS[option.word].en}
              </button>
            </div>
          ))}
          <small>Choose one plan to carry to a neighbour. No purchase needed.</small>
        </>
      ) : (
        <>
          <h3>{chosen.name}</h3>
          {state === 'carry' && (
            <>
              <p>“Take this idea to {person.name}. Look for this word on the order slip.”</p>
              <Word id={chosen.word} />
              <p>
                {lanes[person.lane]} Lane · {spots[place(other, s.day, s.period)]} ·{' '}
                {times[s.period]}
              </p>
              <button onClick={() => help(s, id, update, go)}>Find {person.name}</button>
            </>
          )}
          {state === 'tomorrow' && (
            <>
              <p>
                {person.name} · “{chosen.answer}”
              </p>
              <small>
                Your reply arrives on {toDate(s.day + 1)}. Finishing a day also moves the farm
                forward.
              </small>
            </>
          )}
          {state === 'reply' && (
            <>
              <p>
                {person.name} sent an answer about the {WORDS[chosen.word].en}.
              </p>
              <button onClick={() => update(finish(s, id))}>Read reply together</button>
            </>
          )}
          {state === 'done' && (
            <>
              <p>{chosen.ending}</p>
              <p>“{recollection(s, id)}”</p>
              <div className="ts-actions">
                <button
                  onClick={() => {
                    update(selectStreet({ ...s, id }, lane, 'project'));
                    go('Walk');
                  }}
                >
                  See the project
                </button>
                <button
                  onClick={() => {
                    update({ ...s, id: other });
                    go('Visit');
                  }}
                >
                  Visit {person.name}
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export function ProjectBoard({ s, lane, update, go }) {
  const work = worksite(s, lane),
    title = work.project.title;
  return (
    <>
      <h3>{title}</h3>
      <p>
        {work.total}/20 neighbours helped ·{' '}
        {work.next ? 'Next change at ' + work.next : 'Street complete'}
      </p>
      <progress aria-label="Street progress" value={work.total} max={20} />
      {work.project.choices.map((c, i) => (
        <div key={i} className="ts-panel">
          <b>
            {c.name} · {work.votes[i]}
          </b>
          <p>{work.votes[i] ? c.ending : 'Speak to a neighbour to suggest this idea.'}</p>
          <Word id={c.word} />
        </div>
      ))}
      <p>
        Each shared answer adds to the project. The board changes at one, five, twelve and twenty
        replies.
      </p>
      {neighbours
        .filter((n) => n.lane === lane)
        .map((n) => (
          <div key={n.id} className="ts-row ts-rule">
            <span>
              {n.name}
              <small>{status[stage(s, n.id)]}</small>
            </span>
            <button
              onClick={() => {
                update({ ...s, id: n.id });
                go('Visit');
              }}
            >
              Visit
            </button>
          </div>
        ))}
    </>
  );
}
export const status = {
  new: 'Say hello',
  open: 'Ready for ideas',
  carry: 'Carry a request',
  tomorrow: 'Reply tomorrow',
  reply: 'New reply',
  done: 'Project joined',
};
function Heading({ s, id }) {
  const n = neighbours[id];
  return (
    <div>
      <b>{n.name}</b> · {n.job}
      <small>
        {address(id)} · {bond(s, id)} · {record(s, id).points}/20
      </small>
    </div>
  );
}
function Calendar({ s, update, go }) {
  const [pick, mark] = useState(s.day % 28);
  const cycle = s.day % 28,
    away = (pick + 28 - cycle) % 28;
  const people = neighbours.filter((n) => n.birthday === pick);
  return (
    <>
      <h3>Birthdays · Year {Math.floor(s.day / 28) + 1}</h3>
      <p>
        Today is {toDate(s.day)}. Pick a date to plan ahead. The household clock stays where it is.
      </p>
      {seasons.map((name, j) => (
        <div key={name} className="ts-season">
          <small>{name}</small>
          {Array.from({ length: 7 }, (_, i) => {
            const day = 7 * j + i;
            return (
              <button
                key={i}
                aria-label={toDate(day)}
                aria-pressed={pick === day}
                aria-current={cycle === day ? 'date' : undefined}
                onClick={() => mark(day)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      ))}
      <h3>
        {toDate(pick)} · {away ? 'in ' + away + (away === 1 ? ' day' : ' days') : 'today'}
      </h3>
      <p>{people.length} birthdays. Send a greeting on the day or pin a name to remember it.</p>
      {people.map((n) => (
        <div className="ts-rule" key={n.id}>
          <div className="ts-row">
            <Heading s={s} id={n.id} />
            <div className="ts-actions">
              <Pin s={s} id={n.id} update={update} />
              <button
                onClick={() => {
                  update({ ...s, id: n.id });
                  go('Visit');
                }}
              >
                Visit
              </button>
            </div>
          </div>
          {!away && <Birthday s={s} id={n.id} update={update} />}
        </div>
      ))}
    </>
  );
}
export function Post({ s, update, go }) {
  const groups = links(s),
    [page, turn] = useState('Inbox');
  const pins = savedPins(s),
    current = tracked(s);
  const pending = groups.carry.length + groups.tomorrow.length;
  const roomReplies = studioList(s).filter((id) => {
    const h = studioStory(s, id);
    return h.reply && !h.read;
  }).length;
  return (
    <>
      <div className="ts-row">
        <h3>Post and calendar</h3>
        <small>
          {groups.reply.length + groups.letters.length + roomReplies} new · {pending} in progress
        </small>
      </div>
      <div className="ts-actions">
        {[
          'Inbox',
          'Birthdays',
          'Pins',
          'Streets',
          'Craft album',
          'Street book',
          'Families',
          'Workrooms',
        ].map((label) => (
          <button key={label} aria-pressed={page === label} onClick={() => turn(label)}>
            {label}
          </button>
        ))}
      </div>
      {page === 'Workrooms' && <RoomNotes {...{ s, update, go }} />}
      {page === 'Inbox' && roomReplies > 0 && (
        <button className="ts-go" onClick={() => turn('Workrooms')}>
          Workroom replies · {roomReplies}
        </button>
      )}
      {page === 'Families' && <FamilyBook s={s} update={update} go={go} />}
      {page === 'Street book' && (
        <>
          <h3>
            Street book · {collected(s).length}/{words.length}
          </h3>
          <p>Tap a detail on a walk. Your first visit adds its word here.</p>
          <button
            onClick={() => {
              update(selectStreet(s, s.id));
              go('Walk');
            }}
          >
            Walk this lane
          </button>
          {collected(s).map((w) => {
            const stamp = s.civic.words[w];
            return (
              <div className="ts-row ts-rule" key={w}>
                <Word id={w} />
                <small>
                  {lanes[stamp.lane]} Lane · {toDate(stamp.day)}
                </small>
              </div>
            );
          })}
        </>
      )}
      {page === 'Craft album' && <Album s={s} update={update} go={go} />}
      {page === 'Birthdays' && <Calendar s={s} update={update} go={go} />}
      {page === 'Inbox' && (
        <>
          {!pending && !groups.reply.length && !groups.letters.length && (
            <>
              <p>
                Talk to a neighbour, suggest an idea and carry their request to start a
                correspondence.
              </p>
              <button onClick={() => go('Visit')}>Visit {neighbours[s.id].name}</button>
            </>
          )}
          {groups.letters.map((id) => (
            <div key={id} className="ts-rule">
              <Heading s={s} id={id} />
              <Birthday s={s} id={id} update={update} />
            </div>
          ))}
          {['reply', 'carry', 'tomorrow'].map(
            (group) =>
              groups[group].length > 0 && (
                <div key={group}>
                  <h3>
                    {status[group]} · {groups[group].length}
                  </h3>
                  {groups[group].map((id) => (
                    <div className="ts-panel" key={id}>
                      <Heading s={s} id={id} />
                      <p>
                        {id === current ? 'Tracked · ' : ''}
                        {plan(s, id).name} · {neighbours[recipient(s, id)].name}
                      </p>
                      {group === 'carry' ? (
                        <button onClick={() => help(s, id, update, go)}>Carry request</button>
                      ) : (
                        <button
                          onClick={() => {
                            update({ ...s, id });
                            go('Visit');
                          }}
                        >
                          {group === 'reply' ? 'Open reply' : 'Review'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )
          )}
        </>
      )}
      {page === 'Pins' && (
        <>
          {!pins.length && <p>Pin a neighbour from a visit or the birthday calendar.</p>}
          {pins.map((id) => (
            <div className="ts-row ts-rule" key={id}>
              <Heading s={s} id={id} />
              <div className="ts-actions">
                <Pin s={s} id={id} update={update} />
                <button
                  onClick={() => {
                    update({ ...s, id });
                    go('Visit');
                  }}
                >
                  Visit
                </button>
              </div>
            </div>
          ))}
        </>
      )}
      {page === 'Streets' && (
        <>
          <p>{groups.done.length}/500 replies shared. Each street has two ideas to try.</p>
          {lanes.map((lane, i) => {
            const w = worksite(s, i);
            return (
              <div className="ts-row ts-rule" key={lane}>
                <div>
                  <b>
                    {lane} Lane · {w.total}/20
                  </b>
                  <small>{w.project.title}</small>
                </div>
                <button
                  onClick={() => {
                    update(selectStreet({ ...s, id: i * 20 }, i, 'project'));
                    go('Walk');
                  }}
                >
                  Visit project
                </button>
              </div>
            );
          })}
        </>
      )}
    </>
  );
}

function TutorInvite({ s, id, update, go }) {
  const n = neighbours[id];
  const i = nextLesson(s, n.job);
  const slot = nextShift(s, id);
  return (
    <div className="ts-rule">
      <h3>
        {n.job} · {progress(s, n.job)}/3 lessons
      </h3>
      {i < 0 ? (
        <p>All three conversations are in Post, in the craft album.</p>
      ) : (
        <>
          <b>{lessons[i].title}</b>
          <p>
            {record(s, id).teaching === s.day
              ? 'One lesson with each friend per day.'
              : districtOf(s, id) === 2
                ? 'At the workshop now.'
                : 'Workshop shift · ' + toDate(slot.day) + ' · ' + times[slot.period]}
          </p>
          {record(s, id).teaching !== s.day && districtOf(s, id) === 2 && (
            <button
              onClick={() => {
                update(selectStreet(s, id));
                go('Walk');
              }}
            >
              Meet at work
            </button>
          )}
        </>
      )}
    </div>
  );
}

export function Lesson({ s, id, pos, update, go }) {
  const [placed, set] = useState([]),
    [show, hint] = useState(false),
    [message, say] = useState('');
  const n = neighbours[id],
    index = nextLesson(s, n.job),
    row = lessons[index];
  if (!invitation(s, id) || districtOf(s, id) !== 2) return null;
  if (record(s, id).teaching === s.day) {
    const learned = lessons.find(
      (_, j) => tutor(s, j)?.teacher === id && tutor(s, j).day === s.day
    );
    return (
      <div className="ts-panel">
        <b>Added to the craft album · {learned?.title}</b>
        <p>“{learned?.reply}”</p>
        <button onClick={() => go('Post')}>Go to Post</button>
      </div>
    );
  }
  if (!row) return <p>All three {n.job.toLowerCase()} lessons are in the album.</p>;
  function pick(word) {
    if (word !== row.words[placed.length]) {
      say(
        'That means ' +
          WORDS[word].en +
          '. We need ' +
          WORDS[row.words[placed.length]].en +
          ' first.'
      );
      return;
    }
    const result = [...placed, word];
    if (result.length === 3) {
      const next = teach(s, id, pos, index, result);
      if (next !== s) update(next);
    } else {
      set(result);
      say(WORDS[word].tr + ' · ' + WORDS[word].en + '. Which one comes next?');
    }
  }
  return (
    <div className="ts-panel">
      <small>
        Learn with {n.name} · {row.index + 1}/3
      </small>
      <b>{row.title}</b>
      <p>“{row.prompt}”</p>
      <p>Pick the words in order. The shop supplies everything.</p>
      {placed.length > 0 && (
        <ol>
          {placed.map((w) => (
            <li key={w}>
              <Word id={w} />
            </li>
          ))}
        </ol>
      )}
      <div className="ts-actions">
        {arrangement(index, id).map((w) => (
          <button key={w} disabled={placed.includes(w)} onClick={() => pick(w)}>
            <Word id={w} reveal={show} />
          </button>
        ))}
        <button onClick={() => hint(!show)}>{show ? 'Hide meanings' : 'Show meanings'}</button>
      </div>
      <p role="status">{message}</p>
    </div>
  );
}
function Album({ s, update, go }) {
  const [job, choose] = useState(neighbours[s.id].job);
  const mentors = teachers(s, job);
  const colleagues = neighbours.filter(
    (n) => n.job === job && districtOf(s, n.id) === 2 && !mentors.includes(n)
  );
  function visit(n) {
    update(selectStreet(s, n.id));
    go('Visit');
  }
  return (
    <>
      <h3>
        Craft album · {progress(s)}/{lessons.length}
      </h3>
      <p>
        Reach five friendship points and visit your friend on a workshop shift. Each friend teaches
        once a day. Their door gains a gold badge.
      </p>
      <select aria-label="Choose a craft" value={job} onChange={(e) => choose(e.target.value)}>
        {professions.map((j) => (
          <option key={j} value={j}>
            {j} · {progress(s, j)}/3
          </option>
        ))}
      </select>
      {lessons.map((row, i) => {
        if (row.job !== job) return null;
        const entry = tutor(s, i);
        return (
          <div className="ts-rule" key={row.title}>
            <h3>
              {row.index + 1}. {row.title}
            </h3>
            {entry ? (
              <>
                <small>
                  {neighbours[entry.teacher].name} · {toDate(entry.day)}
                </small>
                <p>“{row.prompt}”</p>
                <ol>
                  {row.words.map((w) => (
                    <li key={w}>
                      <Word id={w} />
                    </li>
                  ))}
                </ol>
                <p>“{row.reply}”</p>
                <button onClick={() => visit(neighbours[entry.teacher])}>Visit teacher</button>
              </>
            ) : (
              <small>
                {i === nextLesson(s, job) ? 'Next lesson' : 'Finish the previous lesson first'}
              </small>
            )}
          </div>
        );
      })}
      {!!mentors.length && <h3>Friends</h3>}
      {mentors.map((n) => (
        <div key={n.id} className="ts-panel">
          <Heading s={s} id={n.id} />
          <TutorInvite s={s} id={n.id} update={update} go={go} />
        </div>
      ))}
      {colleagues.length > 0 && (
        <>
          <h3>At work now</h3>
          {colleagues.map((n) => (
            <div className="ts-row ts-rule" key={n.id}>
              <Heading s={s} id={n.id} />
              <button onClick={() => visit(n)}>Visit</button>
            </div>
          ))}
        </>
      )}
    </>
  );
}

export function FamilyBook({ s, update, go, single = false }) {
  const [name, choose] = useState(surname(neighbours[s.id]));
  const family = roots.find((f) => f.name === name);
  const history = tale(s, family);
  const started = history.open > 0;
  const entries = family.people.filter(
    (n) => Number.isInteger(record(s, n.id).read) && !mailDue(s, n.id)
  );
  return (
    <>
      {!single && (
        <>
          <h3>Family stories · {roots.filter((f) => tale(s, f).open === 4).length}/25</h3>
          <select aria-label="Choose family" value={name} onChange={(e) => choose(e.target.value)}>
            {roots.map((f) => (
              <option key={f.name} value={f.name}>
                {f.name} · {tale(s, f).open}/4
              </option>
            ))}
          </select>
        </>
      )}
      <div className="ts-panel">
        <small>
          {name} · {history.count}/20 met · {history.open}/4 pages
        </small>
        <h3>{family.title}</h3>
        {family.parts.slice(0, history.open).map((line) => (
          <p key={line}>{line}</p>
        ))}
        <strong>{history.hint}</strong>
        {started && (
          <div className="ts-row">
            <Word id={family.word} />
            <button
              onClick={() => {
                update(findObject(s, family.word));
                go('Walk');
              }}
            >
              {s.civic?.words?.[family.word] ? 'Revisit the keepsake' : 'Find the keepsake'}
            </button>
          </div>
        )}
        {history.trusted && <small>A trusted friend of the {name} family</small>}
      </div>
      {!!entries.length && (
        <>
          <h3>Kept notes</h3>
          {entries.map((n) => (
            <p className="ts-quote" key={n.id}>
              {n.name} · “{thankYou(s, n.id)}”
            </p>
          ))}
        </>
      )}
      {family.people.map((n) => (
        <div key={n.id} className="ts-rule">
          <div className="ts-row">
            <Heading s={s} id={n.id} />
            <button
              onClick={() => {
                update({ ...s, id: n.id });
                go('Visit');
              }}
            >
              Visit
            </button>
          </div>
          {Number.isInteger(record(s, n.id).talk) && <p>“{recollection(s, n.id)}”</p>}
        </div>
      ))}
    </>
  );
}
