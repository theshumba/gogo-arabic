import { useState, useRef, useEffect } from 'react';
import { useDeckInput, menuAction } from '../../vault/deckInput.js';
import { useSettings } from '../../shell/settings.js';
import { FieldWord } from '../FieldWords.jsx';
import { breeds, traits, chores } from '../herd.js';
import { Picture, stride } from './Picture.jsx';
import { directions, stepOf, vectors } from './places.js';
import { district, season, kin, familyMarks, ledger, write, history } from './league.js';
import {
  call,
  programme,
  command,
  rewind,
  practiceMap,
  success,
  spanOf,
  turnArrows,
  directionWords,
  plan,
  terms,
  openLesson,
} from './school.js';
const lengthName = (span) =>
  span === 20 ? 'To next mark' : span === 1 ? 'One step' : span + ' steps';
export function Family({ s, save, go, p, kind, a, day }) {
  const family = kin(p, a),
    breed = breeds[kind],
    h = history(s, kind, a.id);
  const tree = (member, depth = 0) => {
    if (!member || depth > 3) return null;
    return (
      <li key={member.id}>
        <strong>{breed.names[member.id]}</strong> · {breed.coats[member.coat]} ·{' '}
        {traits[member.trait]}
        {member.parents.length > 0 && (
          <ul>{member.parents.map((i) => tree(p.herd[i], depth + 1))}</ul>
        )}
      </li>
    );
  };
  const useful = terms.filter((_, i) => a.signals?.[i]);
  const role = programme(s, kind, a.id, day);
  return (
    <details>
      <summary>Family tree and signal school · {useful.length}/4</summary>
      <ul>{tree(a)}</ul>
      {family.born != null && (
        <p>Born in {chores[family.born][0]}. Three extra steps per break in the same season.</p>
      )}
      <p>
        Favourite breaks · {family.marks.map((n) => familyMarks[n][0]).join(', ')}. Young animals
        learn familiar stops from both parents. The coat and temperament rules belong to this game.
      </p>
      <p>
        {h.wins} league walks · {h.sites.length}/12 places. {role.rule}
      </p>
      {useful.map((t) => (
        <p key={t.name}>
          <strong>{t.name}</strong> · {t.award}
        </p>
      ))}
      {ledger(s).run ? (
        <button onClick={() => go('League')}>Return to league walk</button>
      ) : (
        <button
          disabled={!role.a || !!role.a.rule}
          onClick={() => {
            save(write(s, { student: { kind, member: a.id } }));
            go('League');
          }}
        >
          Take {breed.names[a.id]} to school
        </button>
      )}
    </details>
  );
}
export function Lessons({ s, day, kind, member, study }) {
  const p = programme(s, kind, member, day);
  if (!p.animal) return null;
  return (
    <div className="cc-more">
      <strong>Signal school · {p.learned.filter(Boolean).length}/4</strong>
      <p>
        Guide a volunteer with short Arabic direction calls. A new lesson adds one trust and a
        lasting skill. Choose one each day. Review previous ones at any time after care.
      </p>
      {p.rule && <p>{p.rule}</p>}
      {terms.map((term, i) => (
        <div className="cc-subject" key={i}>
          <div>
            <strong>{term.name}</strong> · {term.award}
            {p.learned[i] && <small> Best · {p.learned[i].best} calls</small>}
          </div>
          <button
            disabled={!!p.a?.rule || !!ledger(s).run || (!!p.rule && !p.learned[i])}
            onClick={() => study(i)}
          >
            {p.learned[i] ? 'Review' : 'Learn'} {i + 1}
          </button>
        </div>
      ))}
    </div>
  );
}
export default function Lesson({ s, day, period, lesson: l, save, go, close }) {
  const { kind, member, term, position, route } = l;
  const course = practiceMap(kind, term),
    { m, marks, goal, best } = course;
  const p = programme(s, kind, member, day);
  const noCall = p.a?.rule || (p.rule && !p.learned[term]);
  const pupil = p.a,
    complete = success(course, l);
  const [span, setSpan] = useState(1),
    [help, hint] = useState(false),
    [note, say] = useState('');
  const [animation, animate] = useState(null);
  const reduced = useSettings().reducedMotion;
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.scrollIntoView?.({ block: 'start' });
  }, []);
  useEffect(() => {
    if (!animation) return;
    const timer = setTimeout(() => {
      const [companion, ...rest] = animation.steps;
      animate(rest.length ? { companion, steps: rest, time: performance.now() } : null);
    }, stride);
    return () => clearTimeout(timer);
  }, [animation]);
  const done = complete && !animation;
  const guide = help ? plan(course, l)[0] : null;
  function signal(dir, limit = span) {
    if (animation || complete || noCall) return;
    const cmd = command(course, l, dir, limit);
    if (!cmd) {
      say('This way is closed. Try another direction.');
      return;
    }
    const changed = call(s, day, dir, limit);
    if (changed === s) {
      say('Undo a call or start again to leave room in this notebook.');
      return;
    }
    if (!reduced) animate({ companion: position, steps: cmd.route, time: performance.now() });
    save(changed);
    say('');
  }
  function again() {
    save(openLesson(s, kind, member, term, day));
    say('');
  }
  function input(a, pad) {
    if (pad && ['secondary', 'pause'].includes(a)) {
      close();
      return;
    }
    if (noCall || done) {
      if (pad) menuAction(ref.current, a);
      return false;
    }
    if (animation) return false;
    if (directions.includes(a)) signal(a);
    else if (a === 'tap' || a === 'primary') {
      if (guide) signal(...guide);
      else hint(true);
    } else if (a === 'hint' || a === 'guard') hint(!help);
    else if (a === 'lead' || a === 'dash') {
      const sizes = spanOf(term);
      setSpan(sizes[(sizes.indexOf(span) + 1) % sizes.length]);
    } else if (a === 'press' || a === 'rest') save(rewind(s));
    else return false;
  }
  useDeckInput(input);
  const base = animation?.companion ?? position,
    at = animation?.steps[0] ?? position;
  const marker = marks.filter((_, i) => !(l.found & (1 << i)));
  const home = term === 3;
  const triggers = marker.length ? marker : [goal];
  const view = {
    id: m.id,
    helper: pupil.id,
    coat: pupil.coat,
    head: stepOf(base, at) === 'right' ? 'left' : 'right',
    position: m.start,
    companion: at,
    keeper: 11 + m.id * 4,
    season: season(day),
    period,
    level: district(s, m.id).level,
    dir: 'up',
    goal: home || marker.length ? null : course.mat,
    marks: home ? triggers : marker,
    finished: done,
    route: guide ? command(course, l, ...guide).route : [],
  };
  return (
    <div className="cc-play" ref={ref}>
      <div className="cc-strip">
        <strong>
          {terms[term].name} · {pupil.name}
        </strong>
        <span>
          {route.length} calls · Aim for {best}
        </span>
        <button onClick={close}>{done ? 'Finish lesson' : 'Leave lesson'}</button>
      </div>
      <div className="cc-split">
        <section>
          <Picture
            view={view}
            walker={animation ? { time: animation.time, companion: base } : null}
            point={(q) => {
              const dir = directions.find((d) => vectors[d] + position === q);
              if (dir) signal(dir);
              else say('Tap an adjacent square or choose a direction.');
            }}
          />
          <div className="cc-stats">
            <span>{m.name}</span>
            <span>
              Column {(position % 20) + 1} · Row {Math.floor(position / 20) + 1}
            </span>
          </div>
        </section>
        <section className="cc-orders">
          {noCall && !done ? (
            <>
              <p>{noCall}</p>
              <button onClick={() => go('Paddock')}>Paddock</button>
              <button onClick={() => go('Sanctuary')}>Sanctuary</button>
            </>
          ) : done ? (
            <>
              <strong role="status">{pupil.name} knows the signal.</strong>
              <p>{terms[term].award}</p>
              <button className="fg-gold" onClick={close}>
                Return to jobs
              </button>
              <button onClick={again}>Practise again</button>
            </>
          ) : (
            <>
              <div className="cc-goal">
                <strong>
                  {marker.length
                    ? marker.length === 1
                      ? 'Reach the gold diamond.'
                      : 'Reach both gold diamonds.'
                    : home
                      ? 'Return to the diamond beside you.'
                      : 'Guide ' + pupil.name + ' to mat ' + (course.mat + 1)}
                </strong>
                <span>
                  {terms[term].mode} {terms[term].rule}
                </span>
                <FieldWord id={terms[term].word} />
              </div>
              <div className="cc-buttons">
                {spanOf(term).map((n) => (
                  <button key={n} aria-pressed={span === n} onClick={() => setSpan(n)}>
                    {lengthName(n)}
                  </button>
                ))}
              </div>
              <div className="cc-compass">
                {directions.map((d) => (
                  <button
                    key={d}
                    aria-label={'Call ' + d}
                    disabled={!!animation || !command(course, l, d, span)}
                    onClick={() => signal(d)}
                    className={guide?.[0] === d ? 'fg-gold' : ''}
                  >
                    {turnArrows[d]} <FieldWord id={directionWords[d]} listen={false} />
                  </button>
                ))}
              </div>
              <div className="cc-buttons">
                <button disabled={!route.length || !!animation} onClick={() => save(rewind(s))}>
                  Undo call
                </button>
                <button aria-pressed={help} onClick={() => hint(!help)}>
                  Guide
                </button>
              </div>
              {guide && (
                <button disabled={!!animation} onClick={() => signal(...guide)}>
                  {turnArrows[guide[0]]} Follow · {lengthName(guide[1])}
                </button>
              )}
              <p role="status">
                {note || 'The keeper waits at the entrance. Only your partner moves.'}
              </p>
              <small>
                Arrows or D-pad to call. F or Y changes distance. Z or A offers guidance. X undoes.
                B leaves the lesson.
              </small>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
