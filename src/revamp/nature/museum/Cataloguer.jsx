import { useState } from 'react';
import { Line } from '../../thread/Reading.jsx';
import { fossils, sites } from '../field.js';
import { headings, labels, means, challenge } from './visitors.js';
import { pressStops } from './plants.js';
import { ShelfOrder } from './Invitation.jsx';
const routeNames = [
  'Open fossil drawer',
  'Take a net to the shore',
  'Observe and release',
  'Go to the foraging path',
  'Tend the shore garden',
];
function directions(state, site, kind) {
  return [
    state.excavated.includes(site)
      ? 'Turn the four pieces of the ' + fossils[site] + ' stamp until the drawing matches.'
      : 'Dig to find the ' +
        fossils[site] +
        '. It is find ' +
        (site + 1) +
        ' of six. Each distance counts across and down.',
    'Use the net or rod at ' +
      sites[site] +
      '. Choose a calm cast to set the position without a clock.',
    'Sweep the reeds at ' + sites[site] + '. Line up the net and let the insect go.',
    'Gather at the ' +
      pressStops[site].toLowerCase() +
      ' in Homestead. A different plant grows each season.',
    'Sow, add compost, water and turn the tide. Harvest a bloom to return the stalks to this shore’s soil.',
  ][kind];
}
export function Cataloguer({ hall, state, act, leave, advance, onActivity }) {
  const { site, room, sources, labels: shown } = hall;
  const kind = room.focus;
  const list = sources[kind];
  const current = shown[kind];
  const [picked, pick] = useState(current?.id ?? list[0]?.id);
  const record = list.find((o) => o.id === picked) ?? list[0];
  const [gloss, tell] = useState(false),
    [wrong, setWrong] = useState(null);
  const need = record && challenge(site, kind, record.id);
  const same = current && current.id === record?.id;
  const block =
    (kind === 3 && !onActivity) ||
    ([1, 2, 4].includes(kind) &&
      !!(state.reserve.cup || (state.contest && state.contest.length < 3)));
  const go = (
    <>
      {!list.length && <p>{directions(state, site, kind)}</p>}
      {block && kind !== 3 && <p>Finish the current contest on the shore first.</p>}
      <button className={!record ? 'fg-gold' : ''} disabled={block} onClick={() => leave(kind)}>
        {routeNames[kind]}
      </button>
    </>
  );
  return (
    <>
      <h3>{'Case ' + (room.order.indexOf(kind) + 1) + ' · ' + headings[kind]}</h3>
      {!record ? (
        go
      ) : (
        <>
          {list.length > 1 ? (
            <label className="mu-list">
              From your notebook
              <select
                value={record.id}
                onChange={(e) => {
                  pick(+e.target.value);
                  setWrong(null);
                  tell(false);
                }}
              >
                {list.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                    {o.id === current?.id ? ' · On view' : ''}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <strong>{record.name}</strong>
          )}
          <small>{record.tag}</small>
          <div className="mu-copy">
            <Line ar={need.line[0]} />
          </div>
          {gloss && <p>{need.line[1]}</p>}
          {same ? (
            <div className="mu-confirm">
              <Line ar={labels[kind]} /> <strong>On view</strong>
            </div>
          ) : (
            <>
              <strong>{current ? 'Replace ' + current.name : 'Find the Arabic label'}</strong>
              <div className="mu-labels">
                {need.picks.map((k) => (
                  <button
                    className="mu-label"
                    key={k}
                    onClick={() => {
                      if (kind === k) act({ type: 'attach', kind, id: record.id, answer: k });
                      else setWrong(k);
                    }}
                  >
                    <bdi dir="rtl" lang="ar">
                      {labels[k]}
                    </bdi>
                    {gloss && <small>{means[k]}</small>}
                  </button>
                ))}
              </div>
              {wrong !== null && (
                <p role="status">
                  You picked “{means[wrong].toLowerCase()}”. Try a label for {record.name}.
                </p>
              )}
            </>
          )}
          <div className="mu-inline">
            <button aria-pressed={gloss} onClick={() => tell(!gloss)}>
              {gloss ? 'Hide meaning' : 'Show meaning'}
            </button>
            {same && hall.count < 5 && (
              <button className="fg-gold" onClick={advance}>
                Next empty case
              </button>
            )}
          </div>
        </>
      )}
      <details>
        <summary>Arrange the cases</summary>
        <ShelfOrder hall={hall} kind={kind} act={act} />
        {current && (
          <button onClick={() => act({ type: 'store', kind })}>Put away {current.name}</button>
        )}
      </details>
      {record && (
        <details>
          <summary>Collect another record</summary>
          <p>{directions(state, site, kind)}</p>
          {go}
        </details>
      )}
      <small>
        Fish and insects use the field guide’s shared pictures. Cases hold records. Animals stay
        outside.
      </small>
    </>
  );
}
