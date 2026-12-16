import { useState } from 'react';
import { SPECIES } from './catalogue.js';
import { FieldWord } from './FieldWords.jsx';
import { completedBanks, gear, habitats, rigs, surveyBoard, surveyZone } from './beds.js';
import { conditions, track } from './field.js';
import { cleanBank, keep, zone } from './wildlife.js';

function recommendation(s, bed) {
  const ids = SPECIES.map((_, i) => i).filter(
    (id) => gear(id).site === s.site && surveyZone(id) === bed
  );
  return (
    ids.find((i) => !s.guide[i]) ??
    ids.slice().sort((a, b) => s.guide[a].count - s.guide[b].count)[0]
  );
}
export default function Survey({ s, preview, competing, save, go, note }) {
  const [message, say] = useState('');
  const rig = s.reserve.rig ?? 0;
  const rows = surveyBoard(s),
    here = rows[preview.bed];
  const local = zone(s);
  const { tide } = conditions(s);
  function fit(value) {
    note('');
    say('');
    save(keep(s, { rig: value }));
  }
  function plan(row) {
    const id = recommendation(s, row.bed);
    save(keep(track(s, id), { rig: row.bed + 1 }));
    say('Ready at ' + row.name + '. Cast a net for ' + SPECIES[id][0] + '.');
    note(row.name + ' · ' + SPECIES[id][0] + ' · ' + row.rig.name);
  }
  return (
    <section className="fg-survey">
      <div className="fg-row">
        <label>
          Tackle{' '}
          <select value={rig} onChange={(e) => fit(Number(e.target.value))}>
            {rigs.map(({ name }, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <strong>
          {here.name} · {habitats[here.bed]}
        </strong>
      </div>
      <small>
        {rigs[rig].hint} {preview.matched ? 'Matched to this habitat.' : ''}
      </small>
      <details>
        <summary>Survey log · {completedBanks(s)}/24 protected areas</summary>
        <p>
          Record two tides in each area. For one lift, score at least 80 with matching tackle, a
          planted reed bed and no more than two disturbance marks after release.
        </p>
        <div className="fg-row">
          <strong>
            Reed beds {s.tended[s.site]}/4 · Disturbance {local.pressure}/8
          </strong>
          <div className="fg-actions">
            {s.tended[s.site] < 4 && <button onClick={() => go('Sanctuary')}>Plant reeds</button>}
            <button
              disabled={!local.pressure}
              onClick={() => {
                save(cleanBank(s));
                say('Cleared the bank. Visit the trail garden to use the compost.');
              }}
            >
              Clear litter
            </button>
          </div>
        </div>
        <small>
          One outing adds a mark. Let the tide pass to take one away. Clear litter to remove up to
          four.
        </small>
        {message && <p role="status">{message}</p>}
        {rows.map((row) => {
          const r = row.report;
          return (
            <div className="fg-entry" key={row.name}>
              <div>
                <strong>
                  {row.name} · {row.done ? 'Protected' : habitats[row.bed]}
                </strong>
                <small>
                  Landmark · <FieldWord id={row.word} listen={false} />
                </small>
                <small>
                  {row.rig.name} · {r.protected ? 'Clean lift recorded' : 'Clean lift needed'}
                </small>
                <small>
                  {r.count ? r.count + ' lifts · ' + r.tides.join(' · ') : 'No lifts yet'}
                </small>
                {r.tides?.length === 1 && r.tides.includes(tide) && (
                  <small>Advance a tide for a second reading.</small>
                )}
              </div>
              <button disabled={competing} onClick={() => plan(row)}>
                Plan {row.name}
              </button>
            </div>
          );
        })}
        <small>
          Survey notes are drafts. Areas, sizes and preferences are game rules. Fish names come from
          the US FDA Seafood List.
        </small>
      </details>
    </section>
  );
}
