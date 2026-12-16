import { useMemo, useState } from 'react';
import { field } from '../fieldProgress.js';
import { neighbourhoods } from '../ports/people.js';
import { Clue, Token } from '../FieldWords.jsx';
import { countMarks } from '../routes.js';
import { findFor } from './findings.js';
import { account } from './custodians.js';
import {
  margin,
  emblem,
  tint,
  dirs,
  label,
  pointerHint,
  pushOn,
  nextPush,
  wordList,
} from './puzzles.js';
import { names, point, wagonPlan, roomNames } from './rooms.js';

const notes = [
  'Match both the size and the colour on the delivery slip.',
  'Push the cart onto the brass catch between the pillars.',
  'Turn the three pointers to the bearings in the weather book.',
  'Cross the water on foot. Open the two side sluices before the middle one.',
  'Collect stamps, then stand on each seal in the order on the vault door.',
  'Restore the folding map. Each peg is linked to the ones around it.',
];
const buttons = (go, id, title) => (
  <button data-action onClick={() => go(id)}>
    {title}
  </button>
);
const Option = ({ go, id, children }) => (
  <button data-action className="ef-option" onClick={() => go(id)}>
    {children}
  </button>
);
const Act = ({ click, children }) => (
  <button className="primary" onClick={click}>
    {children}
  </button>
);
const passages = ['left', 'right', 'exit', 'passage'];

function Trace({ q, b, act, near, go }) {
  const used = !!(q.tags & (1 << b.n));
  const count = countMarks(q.tags);
  if (b.n === 5)
    return !(q.read & 32) && near?.id !== 'note' ? (
      <Option go={go} id="note">
        Read the last note
      </Option>
    ) : null;
  if (near?.id === 'mark')
    return (
      <>
        <h3>Copper tag</h3>
        <p>
          A narrow rubbing fits across the join in the vault wall. Keep three different impressions
          to find the catch after you open the case.
        </p>
        {used ? (
          <p>Impression saved. You have {count} of 5.</p>
        ) : (
          <Act click={() => act('tag', null, 'The shape is in your notebook.')}>Take a rubbing</Act>
        )}
        <p>
          <small>One tag in each room from the outpost to the vault.</small>
        </p>
      </>
    );
  return (
    <div className="er-imprint">
      <small>Copper tags · {count}/5</small>
      {b.n !== 0 && near?.id !== 'note' && !(q.read & (1 << b.n)) && (
        <button className="ex-link" onClick={() => go('note')}>
          Read the margin
        </button>
      )}
      {!used && (
        <button className="ex-link" onClick={() => go('mark')}>
          Look for a tag
        </button>
      )}
      {q.hidden && b.n === 4 && buttons(go, 'passage', 'Find the side door')}
    </div>
  );
}

export function Brief({ b, q }) {
  return (
    <>
      <h3>{roomNames[b.n]}</h3>
      <p>{notes[b.n]}</p>
      <small>
        Work order · {q.weather.season}, {q.weather.temperature}°C
      </small>
    </>
  );
}
function Read({ q, b, go, act, near }) {
  const ready = !!(q.read & (1 << b.n));
  const log = ['counter', 'work', 'work', 'work', 'vault', 'work'][b.n];
  const place = b.get(log);
  if (ready) return null;
  if (near?.id === log || near?.id === 'note' || near?.id === 'scope') {
    return (
      <Act click={() => act('read', null, 'Slip copied into the work book.')}>
        {b.n === 0 ? 'Take delivery slip' : 'Copy the work order'}
      </Act>
    );
  }
  return <Act click={() => go(log)}>{place.label}</Act>;
}

function Dispatch({ b, near, q, act, go, st }) {
  const { words } = q.shipment;
  const c = b.c,
    contact = neighbourhoods[c];
  const done = !!q.sent,
    slip = !!(q.read & 1);
  const withClerk = near?.id === 'counter';
  const route = q.snapshot.story && q.story.branches[q.snapshot.story - 1].label;
  return (
    <>
      <h3>{withClerk ? near.who : 'The delivery slip'}</h3>
      {!slip && <p>{account(c).start}</p>}
      {withClerk && (
        <p>
          {q.letter
            ? 'The port still has your receipt.'
            : q.snapshot.port
              ? contact.choices[q.snapshot.port - 1] + '.'
              : reviewPermit(q)}{' '}
          {route ? 'Your post road choice is in the register. ' + route + '.' : ''}
        </p>
      )}
      {done ? (
        <p>Parcel {q.sent} is with the courier. Your book carries the outpost stamp.</p>
      ) : slip ? (
        <>
          <p>Bring the right parcel to the clerk. Both details matter.</p>
          <div className="eb-word">
            <bdi lang="ar" dir="rtl">
              {wordList(words)}
            </bdi>
          </div>
          <Clue tags={words} />
          <div className="er-rack">
            {q.packed.map(({ large, hue }, i) => {
              const id = 'parcel' + i,
                at = near?.id === id;
              return (
                <button
                  key={id}
                  className={at ? 'primary' : ''}
                  onClick={() =>
                    at
                      ? act(
                          'match',
                          null,
                          q.bonuses.label === 1 ? 'One fare added.' : 'Two fares with your print.',
                          'That parcel differs from the slip. Compare the ribbon and the size.'
                        )
                      : go(id)
                  }
                >
                  {at ? 'Send' : 'Visit'} {i + 1}{' '}
                  <small>
                    {large ? 'Big' : 'Small'} · {label(tint(hue))}
                  </small>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <Read {...{ q, b, go, act, near }} />
      )}
      {withClerk && !q.permit && (
        <details>
          <summary>Trade for a shorter vault order</summary>
          <p>
            Two stamps will do. You can also earn this by mapping three landmarks or filing a field
            report here.
          </p>
          <div className="ex-actions">
            <button
              disabled={!st.samples}
              onClick={() => act('supply', 1, 'Permit filed. Two stamps now open the seal room.')}
            >
              Give a sample · {st.samples}
            </button>
            <button
              disabled={!field(st).spares}
              onClick={() => act('supply', 2, 'Permit filed. Two stamps now open the seal room.')}
            >
              Give a spare · {field(st).spares}
            </button>
          </div>
        </details>
      )}
      {done && (
        <Option go={go} id="right">
          Through to {names[c][1]}
        </Option>
      )}
    </>
  );
}
function reviewPermit(q) {
  return q.permit
    ? q.copies.permit
      ? 'The restoration crew signed a permit for this whole world.'
      : q.reported >= 2
        ? 'The survey desk sent a copy of your report.'
        : q.survey >= 3
          ? 'Three of your survey marks are already here.'
          : q.port.project
            ? 'Your port project earned a permit.'
            : q.story.step === 4
              ? 'The postmaster signed a permit for your work.'
              : 'A permit is on file.'
    : 'A permit cuts the requirement from three stamps to two.';
}
function Ruins({ b, near, q, act, go, at, aim }) {
  const [helper, set] = useState(false);
  const answer = useMemo(
    () => (!q.moved && helper ? nextPush(b, at) : null),
    [at, b, helper, q.moved]
  );
  const cart = point(q.wagon),
    goal = point(wagonPlan(q.site).goal),
    where = near?.id === 'wagon';
  const move = pushOn(b, at, q.wagon);
  const aligned = answer && at.x === answer.x && at.y === answer.y;
  const push = cart.x > at.x ? 'east' : cart.x < at.x ? 'west' : cart.y < at.y ? 'north' : 'south';
  return (
    <>
      <h3>{q.moved ? 'Catch locked' : 'The handcart'}</h3>
      {(near?.id === 'work' || near?.id === 'note' || q.moved) && <p>{account(b.c).arch}</p>}
      {q.moved ? (
        <>
          <p>
            The arch has lifted.{' '}
            {q.bonuses.cart === 1
              ? 'The loose fitting is yours. One spare part added.'
              : 'Your print earns you two spare parts.'}
          </p>
          <Option go={go} id="right">
            Go on to {names[b.c][2]}
          </Option>
        </>
      ) : (
        <>
          <p>
            Push from behind or walk into the cart. Steer it between the pillars onto the brass
            catch.
          </p>
          <p>
            <small>
              Cart · {cart.x}, {cart.y} &nbsp; Catch · {goal.x}, {goal.y}
            </small>
          </p>
          {where ? (
            <div className="ex-actions">
              <button
                className="primary"
                disabled={move == null}
                onClick={() => act('push', null, 'Cart moved ' + push + '.')}
              >
                Push {push}
              </button>
              <button
                disabled={q.wagon === wagonPlan(q.site).start}
                onClick={() => act('reset', null, 'Cart returned to its starting point.')}
              >
                Reset cart
              </button>
            </div>
          ) : (
            <Act click={() => go('wagon')}>Walk to cart</Act>
          )}
          <button className="ex-link" aria-pressed={helper} onClick={() => set(!helper)}>
            {helper ? 'Hide guide' : 'Find a good push'}
          </button>
          {helper &&
            (answer ? (
              <div className="er-info">
                <p>
                  Push {answer.direction.toLowerCase()} from {answer.x}, {answer.y}.
                </p>
                {!aligned && (
                  <button onClick={() => aim(answer, 'wagon')}>Stand behind the cart</button>
                )}
              </div>
            ) : (
              <p>The cart is stuck. Stand next to it and reset it.</p>
            ))}
        </>
      )}
    </>
  );
}
const cardinal = ['↑', '→', '↓', '←'];
function Lookout({ q, near, act, go, b }) {
  const [help, toggle] = useState(false),
    { weather } = q;
  const by = near?.kind === 'wheel' ? near.index : null;
  const neighbour = by + (q.handed ? -1 : 1);
  const next = pointerHint(q);
  return (
    <>
      <h3>{q.aligned ? 'Bearings match' : 'The weather book'}</h3>
      {near?.id === 'scope' && (
        <p>
          {q.world.activity} · {q.world.flora}. {findFor(q.world)[1]}
        </p>
      )}
      {q.aligned ? (
        <>
          <p>All three marks line up. The lookout crew have filled your provisions.</p>
          <Option go={go} id="right">
            Go down to {names[b.c][3]}
          </Option>
        </>
      ) : (
        <>
          <p>
            {weather.weather} · {weather.temperature}°C. The {q.handed ? 'right' : 'left'} pointer
            drives the next one. Turn from the {q.handed ? 'right' : 'left'} end first.
          </p>
          <Clue tags={q.target.map((k) => dirs[k])} />
          <div className="er-rack">
            {q.angles.map((angle, i) => (
              <button
                key={i}
                aria-label={(i === by ? 'Turn pointer ' : 'Walk to pointer ') + (i + 1)}
                className={i === by ? 'primary' : ''}
                onClick={() =>
                  i === by ? act('rotate', null, 'Quarter turn clockwise.') : go('wheel' + i)
                }
              >
                <b>{cardinal[angle]}</b>
                {i === by ? 'Turn' : 'Visit'} {i + 1}
                <small>
                  {label(dirs[angle])}
                  {angle === q.target[i] ? ' ✓' : ''}
                </small>
              </button>
            ))}
          </div>
          {by !== null && (
            <small>
              Turning {by + 1} moves{' '}
              {neighbour >= 0 && neighbour <= 2
                ? 'pointer ' + (neighbour + 1) + ' too.'
                : 'only that pointer.'}
            </small>
          )}
          <div>
            <button className="ex-link" aria-pressed={help} onClick={() => toggle(!help)}>
              {help ? 'Hide guide' : 'Check my bearings'}
            </button>
          </div>
          {help && (
            <p>
              Turn {next + 1} clockwise until it faces {label(dirs[q.target[next]])}.
            </p>
          )}
        </>
      )}
    </>
  );
}
function Spring({ q, b, act, near, go }) {
  const banks = q.first === 'west' ? ['west', 'east'] : ['east', 'west'];
  const next = [...banks, 'release'][q.flow];
  const found = near?.id === next;
  const words = banks.map((id) => (id === 'west' ? 'gharb' : 'sharq'));
  const action = next === 'release' ? 'Open the centre gate' : 'Lift the ' + next + ' sluice';
  return (
    <>
      <h3>{q.released ? 'Water flowing' : 'The two banks'}</h3>
      {q.released ? (
        <>
          <p>The channels stay open. Provisions full. The habitat gains up to {q.bonuses.water}.</p>
          <Option go={go} id="right">
            Enter {names[b.c][4]}
          </Option>
        </>
      ) : (
        <>
          <p>
            {q.damp
              ? 'The water has risen.'
              : q.dust
                ? 'Dust is building on the boards.'
                : 'The gauge is steady.'}{' '}
            Open the banks in this order. The first moves the crossings.
          </p>
          <div className="eb-word">
            <bdi lang="ar" dir="rtl">
              {wordList(words)}
            </bdi>
          </div>
          <Clue tags={words} />
          <div className="er-rack">
            {['west', 'release', 'east'].map((id) => (
              <button key={id} disabled={id === near?.id} onClick={() => go(id)}>
                {id === 'release' ? 'Centre' : id === 'west' ? 'West' : 'East'}
                {banks.slice(0, q.flow).includes(id) ? ' ✓' : ''}
              </button>
            ))}
          </div>
          {found ? (
            <Act
              click={() =>
                act(
                  next === 'release' ? 'release' : 'switch',
                  null,
                  next === 'release'
                    ? 'The channel is open.'
                    : 'Crossings shifted. Check the other bank.'
                )
              }
            >
              {action}
            </Act>
          ) : near?.kind === 'sluice' || near?.kind === 'valve' ? (
            <p>
              {near.id === 'release'
                ? 'The centre is still locked.'
                : banks.slice(0, q.flow).includes(near.id)
                  ? 'This bank is open.'
                  : 'This bank must wait.'}
            </p>
          ) : null}
          {q.flow === 2 && !found && <Act click={() => go('release')}>Walk to the centre gate</Act>}
          <p>
            <small>
              {q.restored
                ? 'The habitat crew have cleared a second channel.'
                : 'Tend the habitat outside for a stronger flow.'}
            </small>
          </p>
        </>
      )}
    </>
  );
}
function History({ q, b, act, go, near, onActivity }) {
  const [title, story, use] = findFor(q.world);
  const former = account(b.c);
  return (
    <>
      <h3>{title}</h3>
      {!q.choice ? (
        <>
          <p>{story}</p>
          <p>The keeper can {use}. Who should take the first tracing?</p>
          <div className="ex-actions">
            <Act click={() => act('share', 1, 'Two fares. Come back tomorrow to see the work.')}>
              Road crew · two fares
            </Act>
            <button onClick={() => act('share', 2, 'One sample. The habitat gains up to two.')}>
              Gardeners · sample and care
            </button>
          </div>
          <p>
            <small>Your choice changes the map repair and tomorrow’s visit.</small>
          </p>
        </>
      ) : (
        <>
          <p>
            {q.due || q.returned
              ? q.choice === 1
                ? former.road
                : former.garden
              : 'The ' +
                (q.choice === 1 ? 'road crew' : 'gardeners') +
                ' have the tracing. Rest a day in the field, then look in this case again.'}
          </p>
          {q.due &&
            (near?.id === 'case' ? (
              <Act
                click={() =>
                  act('return', null, 'Every vault on this world now accepts two stamps.')
                }
              >
                Collect {q.choice === 1 ? 'a spare' : 'a sample and provisions'} and a permit
              </Act>
            ) : (
              buttons(go, 'case', 'Check yesterday’s work')
            ))}
          {q.returned && <small>The restoration permit covers all of {q.world.name}.</small>}
          {q.returned && onActivity && (
            <button
              className="ex-link"
              onClick={() => onActivity(q.choice === 1 ? 'careers' : 'homestead')}
            >
              {q.choice === 1 ? 'Browse the field trades' : 'Visit your garden at home'}
            </button>
          )}
          {b.n === 4 &&
            (!q.hidden ? (
              <p>Take three copper rubbings to undo the panel on the right.</p>
            ) : (
              <Option go={go} id="passage">
                Find {names[b.c][5]}
              </Option>
            ))}
          {b.n === 5 && (
            <Option go={go} id="map">
              Return to the folding map
            </Option>
          )}
        </>
      )}
    </>
  );
}
function Archive(props) {
  const { q, near, act, go } = props;
  if (q.open && near?.id === 'case') return <History {...props} />;
  if (q.open)
    return (
      <>
        <h3>{q.choice ? 'Restoration record' : 'The doors are open'}</h3>
        <p>
          {q.due
            ? 'Yesterday’s work is ready.'
            : q.choice
              ? q.hidden
                ? 'Your rubbings fit the side panel.'
                : 'Find three copper tags for the side panel.'
              : 'The old case still has its original label.'}
        </p>
        <Act click={() => go('case')}>{q.due ? 'Collect the reply' : 'Walk to the case'}</Act>
      </>
    );
  if (!q.ready)
    return (
      <>
        <h3>
          {q.need - q.marks === 1
            ? 'One stamp left'
            : 'Collect ' + (q.need - q.marks) + ' more stamps'}
        </h3>
        <p>{reviewPermit(q)}</p>
        <p>
          {[q.sent, q.moved, q.aligned, q.released]
            .map((yes, i) => (yes ? null : roomNames[i]))
            .filter(Boolean)
            .join(' · ')}
        </p>
        <Act click={() => go('left')}>Go back through the spring</Act>
      </>
    );
  const onSeal = near?.kind === 'seal';
  return (
    <>
      <h3>Seal {q.sequence + 1} of 3</h3>
      <p>
        Stand on the coloured seals. Press them in the order carved above the door. A wrong press
        starts a new sequence.
      </p>
      <Clue tags={q.sealOrder.map(tint)} />
      <div className="er-rack">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            className={onSeal && near.index === i ? 'primary' : ''}
            onClick={() => {
              if (onSeal && near.index === i)
                act(
                  'seal',
                  null,
                  q.sealOrder[q.sequence] === i ? 'The catch slid across.' : 'Sequence restarted.'
                );
              else go('seal' + i);
            }}
          >
            {onSeal && near.index === i ? 'Press' : 'Visit'}{' '}
            <small>
              {label(tint(i))} · {emblem(i)}
            </small>
          </button>
        ))}
      </div>
    </>
  );
}
function Fold({ q, act }) {
  const f = q.folio;
  const [help, toggle] = useState(false);
  return (
    <>
      <h3>{f.title}</h3>
      {f.solved ? (
        q.pinned ? (
          <p>
            {q.pinned === 1
              ? 'Crossings on this world refill provisions.'
              : 'All field boxes on this world are visible after a report.'}{' '}
            {q.completed} of {q.world.sites.length} maps filed here.
          </p>
        ) : (
          <>
            <p>
              The map is whole again. Choose which service gets the original. This choice holds
              across {q.world.name}.
            </p>
            <button
              className="ef-option"
              data-action
              onClick={() => act('pin', 1, 'Filed with the ferries. One spare added.')}
            >
              Landings · one spare
              <small>
                Refill provisions on every crossing.{q.copies.pier ? ' Already active.' : ''}
              </small>
            </button>
            <button
              className="ef-option"
              data-action
              onClick={() => act('pin', 2, 'Filed at the desk. One fare added.')}
            >
              Survey desk · one fare
              <small>
                Spot field boxes from afar after a report.{q.copies.trail ? ' Already active.' : ''}
              </small>
            </button>
            <small>Finish every map here to earn a second fitting.</small>
          </>
        )
      ) : (
        <>
          <p>
            {f.description} {f.rules}
          </p>
          <Clue tags={f.layers} />
          <p>
            Match each peg to its label. The first word means a solid peg, the second an empty one.
          </p>
          <div className="er-map">
            {Array.from({ length: 9 }, (_, i) => {
              const bit = 1 << i,
                active = !!(f.visible & bit),
                id = f.layers[Number(!(f.target & bit))];
              return (
                <button
                  key={i}
                  data-action
                  aria-label={'Peg ' + (i + 1) + (active ? ' solid' : ' empty')}
                  aria-pressed={active}
                  onClick={() => act('turn', i)}
                >
                  <small>
                    {i + 1} · {active ? '●' : '○'}
                  </small>
                  <bdi dir="rtl" lang="ar">
                    {wordList([id])}
                  </bdi>
                </button>
              );
            })}
          </div>
          <div className="ex-actions">
            <button className="ex-link" aria-pressed={help} onClick={() => toggle(!help)}>
              {help ? 'Hide guide' : 'Suggest one peg'}
            </button>
            <button
              className="ex-link"
              disabled={f.remaining === f.start}
              onClick={() => act('unfold')}
            >
              Start over
            </button>
          </div>
          {help && <p>Press peg {f.hint + 1}.</p>}
        </>
      )}
    </>
  );
}
function Annex(props) {
  const { q, b, near, go } = props;
  if (near?.id === 'map') return <Fold {...props} />;
  if (near?.id === 'case') return <History {...props} />;
  return (
    <>
      <h3>{q.folio.title}</h3>
      <p>{account(b.c).annex}</p>
      <Act click={() => go('map')}>Examine the folding map</Act>
      {q.due && (
        <Option go={go} id="case">
          Inspect the restoration
        </Option>
      )}
    </>
  );
}

function Margin({ q, b, act, near }) {
  const [help, hint] = useState(false);
  const done = !!(q.read & (1 << b.n));
  const all = countMarks(q.read & 31);
  const note = margin(q, b.n);
  if (done)
    return (
      <p className="ef-companion">
        Marked in the work book · {all}/5. {all === 5 ? 'The field sample is yours.' : ''}
        {q.read === 63 ? ' The keeper added a spare for the final note.' : ''}
      </p>
    );
  if (!['note', 'work', 'scope', 'vault'].includes(near?.id)) return null;
  const reward =
    all === 4 && b.n !== 5 ? 'Five notes filed. Sample earned.' : 'Filed in the work book.';
  return (
    <div className="ef-companion">
      <strong>In the margin · {all}/5</strong>
      <p>{note.question}</p>
      <div className="er-rack">
        {note.choices.map((id) => (
          <button
            key={id}
            data-action
            onClick={() =>
              act('read', id, reward, 'That label means ' + label(id) + '. Check the room again.')
            }
          >
            <Token id={id} show={help} />
          </button>
        ))}
      </div>
      <button className="ex-link" aria-pressed={help} onClick={() => hint(!help)}>
        {help ? 'Hide meanings' : 'Show margin meanings'}
      </button>
      <p>
        File the delivery slip and four margin notes for a sample. A full set, including the annex
        note, earns a spare.
      </p>
    </div>
  );
}
const pages = [Dispatch, Ruins, Lookout, Spring, Archive, Annex];
export function Journal(props) {
  const { b, near, act, q, go, feedback } = props;
  const Page = pages[b.n];
  if (near?.id === 'mark')
    return (
      <>
        <Trace {...props} />
        <Option go={go} id="note">
          Read the work order
        </Option>
      </>
    );
  if (passages.includes(near?.id)) {
    if (near.id === 'passage' && !q.hidden)
      return (
        <>
          <h3>The side panel</h3>
          <p>It needs three copper rubbings and a signed restoration record from the case.</p>
          <Option go={go} id={q.open ? 'case' : 'vault'}>
            {q.open ? 'Visit the case' : 'Try the vault door'}
          </Option>
          <Trace {...props} />
        </>
      );
    return (
      <>
        <h3>{near.id === 'passage' ? names[b.c][5] : near.label}</h3>
        <p>
          {near.id === 'exit'
            ? 'These steps lead straight to the ' +
              roomNames[Math.min(4, b.n)].toLowerCase() +
              '. Back to field retraces your original route.'
            : 'Press E to step through. Your work here is saved.'}
        </p>
        <Act click={() => act('door')}>{near.id === 'exit' ? 'Step outside' : 'Step through'}</Act>
        <Option go={go} id={b.n === 5 ? 'map' : 'note'}>
          Stay in {b.name}
        </Option>
      </>
    );
  }
  return (
    <>
      <Page {...props} />
      {b.n > 0 && <Margin {...props} />}
      {feedback && <p className="er-receipt">{feedback}</p>}
      <Trace {...props} />
    </>
  );
}
