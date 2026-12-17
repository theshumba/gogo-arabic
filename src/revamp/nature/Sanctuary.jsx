import Station from './rangers/Station.jsx';
import { countFinished } from './rangers/patrol.js';
import { benefit } from './benefits.js';
import { select as selectPartner } from './keeperJobs.js';
import { readPerks } from '../careers/links.js';
import { bonus as earnedBonus } from '../progress/trades.js';
import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { coatFilter } from './coats.js';
import { FieldCue, FieldWord, Memory } from './FieldWords.jsx';
import { atlas } from './assets.js';
import { wildSprites, spriteSize } from './trailArt.js';
import { companions, core, companionCare, getTrailBonuses, trainee } from './companion.js';
import { sites, conditions, restore, nextTide, careFor, friends } from './field.js';
import {
  selectTrail,
  takeAlong,
  saddle,
  leadId,
  updateCare,
  practiceCare,
  environment,
  keep,
} from './wildlife.js';

const extended = {
  goose: {
    home: 'Pond shelter',
    care: ['Set out grain', 'Fill bath', 'Lay straw'],
    gift: 'Marks a wider fishing ring.',
  },
  camel: {
    home: 'Caravan yard',
    care: ['Bring hay', 'Brush coat', 'Check the shade'],
    gift: 'Carries extra compost, slows insect surveys and can be ridden on trails.',
  },
  cow: {
    home: 'Cattle shed',
    care: ['Refill trough', 'Brush coat', 'Lay straw'],
    gift: 'Restores two reed beds at once.',
  },
  chicken: {
    home: 'Hen house',
    care: ['Scatter feed', 'Refresh bath', 'Line the nest'],
    gift: 'Finds extra compost at harvest.',
  },
};
function lookAfter(s, id, i, careBonus) {
  if (core.includes(id)) return careFor(s, i, careBonus);
  return updateCare(s, id, (p) =>
    p.needs[i]
      ? {
          ...p,
          needs: p.needs.map((n, k) => (k === i ? 0 : n)),
          bond: Math.min(30, p.bond + 1 + earnedBonus(careBonus)),
        }
      : p
  );
}
export function Portrait({ id, coat }) {
  const size = spriteSize(id);
  return (
    <svg
      viewBox={'0 0 ' + size + ' ' + size}
      width={size * 2}
      height={size * 2}
      aria-hidden="true"
      overflow="hidden"
    >
      <svg
        y={id === 'camel' ? 7 : 0}
        width={size}
        height={id === 'camel' ? 32 : size}
        overflow="hidden"
      >
        <image
          style={{ filter: coatFilter(id, coat) }}
          href={import.meta.env.BASE_URL + atlas[wildSprites[id]]}
        />
      </svg>
    </svg>
  );
}
export default function Sanctuary(props) {
  if (props.destination === 'rangers') return <Station {...props} />;
  return <Companions {...props} />;
}

function Companions({ state: s, save, go, house }) {
  const [careBonus] = useState(() => readPerks().careBonus);
  const id = leadId(s),
    status = companionCare(s, id),
    bonus = getTrailBonuses(s);
  const pet = extended[id] ?? friends[s.friend];
  const [training, train] = useState(false),
    [note, say] = useState(''),
    [answer, respond] = useState(null);
  const prompt = conditions(s).weather;
  const ready = !!bonus.id;
  const available = Object.keys(companions).filter((name) => !!companionCare(s, name));
  const toFind = Object.keys(companions).filter((name) => !companionCare(s, name));
  const taught = s.reserve.practice?.[id] === s.turn;
  function finish() {
    save(keep(practiceCare(s, id), { practice: { ...s.reserve.practice, [id]: s.turn } }));
    say('Checklist complete. Your companion is rested and ready.');
    train(false);
  }
  return (
    <>
      <div className="fg-row">
        <button onClick={() => go('Sanctuary', 'rangers')}>Ranger station</button>
        <small>Quiet crossings · {countFinished(s)}/12</small>
      </div>
      <div className="fg-row">
        <strong>Choose a companion · {available.length}/7</strong>
        <FieldWord id="riaya" />
      </div>
      <div className="fg-friends">
        {available.map((name) => (
          <button
            key={name}
            aria-pressed={name === id}
            onClick={() => {
              save(takeAlong(s, name));
              say('');
              train(false);
            }}
          >
            <Portrait id={name} coat={trainee(s, name)?.coat} />
            {companions[name].name}
          </button>
        ))}
      </div>
      <div className="fg-row">
        <strong>
          {companions[id].role} · {pet.home}
        </strong>
        {bonus.mount && (
          <button
            onClick={() => {
              save(saddle(s));
              go('Trails');
            }}
          >
            {s.reserve.ride ? 'Dismount' : 'Ride on trail'}
          </button>
        )}
      </div>
      <p>
        Bond {status.bond}/30 · {ready ? 'Ready to help' : 'Needs care'}. {pet.gift}
      </p>
      {s.reserve.badges?.[id] && (
        <p className="fg-caption">
          Keeper badge · {benefit[id]} {ready ? '' : 'Rest first.'}
        </p>
      )}
      {!!careBonus && <p>Animal care training · +{careBonus} bond when you meet a need.</p>}
      <div className="fg-row">
        {pet.care.map((label, i) => (
          <button
            key={label}
            disabled={!status.needs[i]}
            onClick={() => {
              save(lookAfter(s, id, i, careBonus));
              say('');
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="fg-row">
        {['Hunger', 'Grooming', 'Bedding'].map((name, i) => (
          <label key={i}>
            {['duck', 'goose', 'chicken'].includes(id) && i === 1 ? 'Water' : name}{' '}
            <meter min="0" max="6" value={status.needs[i]} />
          </label>
        ))}
      </div>
      <small>
        Outings create needs. Time away does not. Meet a need or practise together to start a bond.
        Help pauses when any meter fills.
      </small>
      <div className="fg-actions">
        <button disabled={taught} onClick={() => train(!training)}>
          {taught ? 'Practised this tide' : training ? 'Close practice' : 'Practise care'}
        </button>
        <button onClick={() => go('Trails')}>Walk together</button>
        {house && (
          <button
            onClick={() => {
              house.change('town', selectPartner(house.book.town, id));
              go('Yard');
            }}
          >
            Work together
          </button>
        )}
      </div>
      {training && <Memory key={id} id={id} round={s.turn} hard complete={finish} />}
      <p role="status">{note}</p>
      {toFind.length > 0 && (
        <details>
          <summary>Meet the other companions</summary>
          <p>Follow their tracks and complete the keeper’s checklist.</p>
          <div className="fg-choices">
            {toFind.map((name) => (
              <button
                disabled={!!s.reserve.cup}
                key={name}
                onClick={() => {
                  save(selectTrail(s, name));
                  go('Trails');
                }}
              >
                Track {name}
              </button>
            ))}
          </div>
        </details>
      )}
      <h3>
        {sites[s.site]} · {s.tended[s.site]}/4 reed beds
      </h3>
      {s.tended[s.site] >= 4 ? (
        <p>These reeds are flourishing. Visit another shore.</p>
      ) : (
        <>
          <p>Read the forecast. Match the word to restore a reed bed and widen the ring.</p>
          <FieldCue id={prompt} />
          <div className="fg-actions">
            {['shams', 'sahab', 'matar', 'rih'].map((key) => (
              <button
                key={key}
                onClick={() => {
                  if (key === prompt) {
                    save(nextTide(restore(s)));
                    say('New reeds planted. The tide has changed.');
                    respond(null);
                  } else {
                    respond(key);
                    say('Try another forecast.');
                  }
                }}
              >
                {WORDS[key].en}
              </button>
            ))}
            <button onClick={() => respond(prompt)}>Help</button>
          </div>
          {answer && <FieldWord id={answer} />}
        </>
      )}
      <small>
        Habitat {environment(s).health}/12 · Reeds, water and garden diversity each add up to four
        points.
      </small>
    </>
  );
}
