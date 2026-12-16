import { useMemo, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { RoomBuyer } from './FarmRounds.jsx';
import { atAddress, annexActions } from './annex.js';
import { visit } from './walk.js';
import { arabic, findPiece } from './catalog.js';
import { labels } from './farm.js';
import RoomWalk, { StepPad } from './RoomWalk.jsx';
import { MealMemory } from './Tasting.jsx';
import { Board, WalkPanel, TableService } from './Board.jsx';
import { RoomEditor } from './RoomEditor.jsx';
import { Vocabulary } from './StreetPanel.jsx';
import { Arabic } from './Common.jsx';
import { stopWord } from '../shell/sound.js';
import './address.css';

function Station({ shift, plan, index, act, busy, walkTo, recover }) {
  const [reveal, show] = useState(null);
  if (shift.complete)
    return (
      <div className="hs-form hs-ticket">
        <strong>
          Finished here · {shift.times} {shift.times === 1 ? 'visit' : 'visits'}
        </strong>
        <p>{plan.thanks}</p>
        <small>Come back tomorrow for another shift.</small>
      </div>
    );
  const here = shift.at === index,
    word = WORDS[shift.task.word];
  const list = plan.work.map((t) => t.word);
  const first = (index + shift.progress + shift.times + 1) % list.length;
  const options = list.slice(first).concat(list.slice(0, first));
  return (
    <div className="hs-form hs-ticket">
      <strong>
        Help out · {shift.progress + 1}/3 · Earn 1 {plan.reward}
      </strong>
      {shift.progress === 0 && <p>{plan.note}</p>}
      <p>{shift.task.hint}</p>
      {shift.at === null ? (
        <>
          <p>{shift.label} is in the cupboard.</p>
          <button disabled={busy || shift.held < 0} onClick={recover}>
            Unpack the fitting
          </button>
        </>
      ) : !here ? (
        <button disabled={busy} onClick={() => walkTo(shift.at)}>
          Walk to {shift.label.toLowerCase()} · {shift.at + 1}
        </button>
      ) : (
        <>
          <strong>Find the tag for {word.en}</strong>
          <div className="hs-row hs-word-choices">
            {options.map((id) => (
              <button
                disabled={busy}
                onClick={() => {
                  if (id === shift.task.word) act({ type: 'help', name: id });
                  else show(id);
                }}
                key={id}
              >
                <bdi dir="rtl" lang="ar">
                  {WORDS[id].ar}
                </bdi>
              </button>
            ))}
          </div>
          {reveal && (
            <>
              <Vocabulary id={reveal} />
              <small>
                {reveal === shift.task.word ? 'Pick this tag to continue.' : 'Try a different one.'}
              </small>
            </>
          )}
          {reveal !== shift.task.word && (
            <button onClick={() => show(shift.task.word)}>Show the word</button>
          )}
        </>
      )}
    </div>
  );
}
function Shelter({ data, book, talk, act, busy, index, walkTo, recover }) {
  const { plan, shift, host } = data;
  const spoken = book.town.friends[host.id]?.talk === book.town.day;
  const [working, set] = useState(true);
  return (
    <>
      <div className="hs-row">
        <button aria-pressed={working} onClick={() => set(!working)}>
          {working ? 'Hide work' : 'Help out'}
        </button>
        <button disabled={busy || spoken} onClick={() => talk(host)}>
          {spoken ? 'Spoken to ' : 'Greet '}
          {host.name}
        </button>
      </div>
      {working && (
        <Station
          key={shift.progress + '-' + book.day}
          {...{ plan, shift, index, act, busy, walkTo, recover }}
        />
      )}
      {working && shift.progress > 0 && (
        <details>
          <summary>Words from this shift</summary>
          {plan.work.slice(0, shift.progress).map((s) => (
            <Vocabulary id={s.word} key={s.word} />
          ))}
        </details>
      )}
    </>
  );
}
export default function AddressVisit(props) {
  const {
    farm,
    startAt,
    remember,
    place: area,
    index: site,
    act: apply,
    navigate: travelTo,
    book,
    talk,
    walking,
    setWalking,
    destination,
    travel,
    zoom,
    magnify,
    controls,
    canvas,
    photo,
    peace,
    look,
    fit,
    notify,
    scroller,
    relax,
    perks,
  } = props;
  const data = useMemo(() => atAddress(farm, area, site), [farm, area, site]);
  const { plan, view, shift } = data,
    place = 'Loft';
  const [index, setIndex] = useState(startAt),
    cursor = useRef(startAt);
  const [move, moving] = useState(null),
    [sample, preview] = useState(null);
  const [readIndex, read] = useState(null),
    [section, choosePage] = useState(''),
    [focusName, mark] = useState('');
  const dresser = useRef(null),
    entry = useRef(null);
  const action = visit(view, place, index, perks);
  const busy = destination !== null;
  const carrying =
    props.supper?.at === index &&
    !!view.Loft[index] &&
    (!!farm.dishes[props.supper.name] || view.lastMeal?.i === index);
  function focus(i) {
    cursor.current = i;
    remember(i);
    setIndex(i);
    read(null);
  }
  function arrive(i) {
    focus(i);
    travel(null);
    notify('Plot ' + (i + 1) + ' · ' + labels(view.Loft[i]));
  }
  function act(command) {
    if (annexActions.includes(command.type))
      return apply({ type: 'inside', op: { i: cursor.current, ...command } });
    return apply(command);
  }
  function mode(value) {
    stopWord();
    moving(null);
    read(null);
    preview(null);
    travel(null);
    choosePage('');
    mark('');
    setWalking(value);
    if (scroller.current) scroller.current.scrollTop = 0;
  }
  function choose(i) {
    if (move != null) {
      if (!act({ type: 'move', from: move, i })) return;
      moving(null);
    }
    focus(i);
  }
  function edit(page = '', held = -1) {
    const empty = Array.from({ length: 24 }, (_, i) => i).find((i) => !view.Loft[i]);
    mode(false);
    if (empty === undefined) {
      notify('Pack one piece to free a space.');
      return;
    }
    focus(empty);
    choosePage(page);
    mark(held >= 0 ? String(held) : '');
  }
  function navigate(to, sub = null, specific = null, name = '') {
    if (to === place && sub === 'Joinery') {
      edit('Joinery');
      return;
    }
    if (to === area) {
      travelTo(area, 'Door', site);
      return;
    }
    travelTo(to, sub, specific, name);
  }
  function interact(part, arrived = false) {
    if (!arrived && busy) return;
    const a = visit(
      view,
      place,
      cursor.current,
      perks,
      typeof part === 'string' ? part : undefined
    );
    if (a.read) {
      const count = Object.keys(arabic).length;
      read(readIndex == null ? (view.day - 1) % count : (readIndex + 1) % count);
    } else if (a.action) act(a.action);
    else if (a.relax) relax();
    else if (a.tab) navigate(a.tab, a.section);
    else if (a.dress) {
      if (!walking) mode(true);
      requestAnimationFrame(() => {
        if (!dresser.current) return;
        dresser.current.open = true;
        dresser.current.querySelector('button')?.focus();
      });
    } else mode(false);
  }
  const base = {
    farm: view,
    place,
    index,
    act,
    navigate,
    interact,
    relax,
    action,
    preview,
    section,
    focusName,
    startMove: () => moving(index),
  };
  return (
    <div className="hs-content">
      {walking ? (
        <div className="hs-stage">
          <RoomWalk
            {...{
              place,
              index,
              canvas,
              controls,
              photo,
              zoom,
              entry,
              destination,
              travel,
              arrive,
              navigate,
              interact,
              peace,
              fit,
            }}
            farm={view}
            focusPlot={focus}
            row={look.row}
          />
          {!photo && (
            <div className="hs-stage-tools">
              <StepPad controls={controls} />
              <button disabled={busy} aria-pressed={zoom} onClick={() => magnify(!zoom)}>
                {zoom ? 'Whole room' : 'Follow me'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <Board
          farm={view}
          {...{ place, index, photo, canvas, walking, destination, arrive, peace, fit, choose }}
          row={look.row}
          preview={!photo && sample?.index === index ? sample.cell : null}
        />
      )}
      {!photo && (
        <aside>
          <div className="hs-row hs-sides">
            <h3>{plan.title}</h3>
            <small>
              {area} {site + 1} · Plot {index + 1}
            </small>
          </div>
          <div className="hs-row">
            <button onClick={() => navigate(area)}>Back outside</button>
            <button disabled={busy} onClick={() => mode(!walking)}>
              {walking ? 'Edit layout' : 'Walk'}
            </button>
          </div>
          {walking ? (
            <>
              {carrying && (
                <TableService
                  farm={view}
                  {...{ place, index, busy, act, relax, navigate }}
                  selected={props.supper.name}
                />
              )}
              <MealMemory farm={farm} host={data.host} />
              <RoomBuyer
                farm={farm}
                plan={plan}
                host={data.host}
                act={act}
                busy={busy}
                chosen={props.batch}
              />
              <Shelter
                {...{ data, book, talk, act, busy, index }}
                walkTo={(i) => controls.current?.visit(i)}
                recover={() => edit('Stored', shift.held)}
              />
              <WalkPanel
                {...base}
                {...{ look, destination, dresser, readIndex, controls }}
                canReset={!!farm.outfit}
                carrying={carrying}
                roving
                interact={(part) => controls.current?.use(typeof part === 'string' ? part : 'main')}
              />
            </>
          ) : move != null ? (
            <>
              <strong>Moving {findPiece(view.Loft[move]?.item)?.shape || 'furniture'}</strong>
              <p>Choose a free plot. To move your own piece to another room, pack it first.</p>
              <button onClick={() => moving(null)}>Cancel move</button>
            </>
          ) : (
            <>
              <button onClick={() => act({ type: 'textile' })}>
                {view.textile ? 'Roll up runners' : 'Lay out runners'}
              </button>
              <button onClick={() => act({ type: 'arrange' })}>
                {view.arranged ? 'Separate counters' : 'Join counters'}
              </button>
              <small>Walk to see connected counters. Move either piece to separate a pair.</small>
              {view.Loft[index]?.loan && (
                <small>
                  Original fittings stay at this address. Pack one to put it in the local cupboard.
                </small>
              )}
              <RoomEditor key={section + '-' + index} {...base} />
              {farm[area][site].inside && (
                <details>
                  <summary>Restore the original layout</summary>
                  <p>
                    Your pieces go back to storage and loose supplies to the workshop. The original
                    walls, fittings and tables return. Your work diary stays intact.
                  </p>
                  <button
                    onClick={() => {
                      if (act({ type: 'restoreRoom' })) {
                        mode(true);
                        focus(8);
                      }
                    }}
                  >
                    Pack my pieces and restore
                  </button>
                </details>
              )}
              {readIndex != null && (
                <>
                  <strong>{Object.keys(arabic)[readIndex]}</strong>
                  <Arabic name={Object.keys(arabic)[readIndex]} />
                </>
              )}
            </>
          )}
        </aside>
      )}
    </div>
  );
}
