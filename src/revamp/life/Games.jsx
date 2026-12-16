import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { stopWord } from '../shell/sound.js';
import { Arabic, Tabs } from './Common.jsx';
import { MealArt } from './MealArt.jsx';
import { arabic, seasons } from './catalog.js';
import { season } from './gardens.js';
import { describe } from './workshop.js';
import { sequence } from './cuisine.js';
import { completeRound } from './cooking.js';
import {
  cardTable,
  turnCard,
  pairCounts,
  kitchenTray,
  special,
  cookoffCalendar,
  assembled,
  pickIngredient,
  pickStation,
  resultFor,
  ribbons,
} from './challenges.js';

function WordPairs({ farm, act }) {
  const [table, set] = useState(() => cardTable(farm.day, 3));
  const { matches, turns, count, showing } = table;
  const done = matches.length === count;
  const best = farm.pairBests[count];
  function restart(n = count) {
    stopWord();
    set(cardTable(farm.day, n, table.deal + 1));
  }
  function select(i) {
    const changed = turnCard(table, i);
    if (changed === table) return;
    stopWord();
    set(changed);
    if (changed.matches.length === count) act({ type: 'pairs', table: changed });
  }
  return (
    <>
      <div className="hs-row hs-sides">
        <div className="hs-row">
          {pairCounts.map((n) => (
            <button key={n} aria-pressed={count === n} onClick={() => restart(n)}>
              {n} pairs
            </button>
          ))}
        </div>
        <span>
          {matches.length} / {count} · {turns} turns{best ? ' · Best ' + best : ''}
        </span>
      </div>
      <div className="hs-row hs-sides">
        <p>Turn an English card and find its Arabic match. Choose either colour first.</p>
        <button onClick={() => restart()}>{done ? 'Play again' : 'New deal'}</button>
      </div>
      <div className={'hs-cards-table hs-pairs-' + count}>
        {table.cards.map(({ lang, name }, i) => {
          const matched = matches.includes(name),
            open = matched || showing.includes(i);
          const isAr = lang === 'ar';
          const word = WORDS[arabic[name]].ar;
          const label = (isAr ? 'Arabic' : 'English') + ' card ' + (Math.floor(i / 2) + 1);
          return (
            <button
              key={i}
              disabled={matched}
              className={
                (open ? 'hs-face' : 'hs-back') +
                (isAr ? ' hs-card-ar' : '') +
                (matched ? ' hs-matched' : '')
              }
              aria-label={open ? label + ' · ' + (isAr ? word : name) : label}
              onClick={() => select(i)}
            >
              {open ? (
                isAr ? (
                  <b lang="ar" dir="rtl">
                    {word}
                  </b>
                ) : (
                  <strong>{name}</strong>
                )
              ) : (
                <span>
                  {isAr ? 'Ar' : 'En'} · {Math.floor(i / 2) + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="hs-row hs-sides">
        <strong role="status">
          {done
            ? 'All ' + count + ' pairs in ' + turns + ' turns.'
            : table.hint || 'Choose a card to begin.'}
        </strong>
        {matches.length > 0 && (
          <div className="hs-row">
            <strong>{matches.at(-1)}</strong>
            <Arabic name={matches.at(-1)} />
          </div>
        )}
      </div>
    </>
  );
}

function CookOff({ farm, act, navigate }) {
  const [tray, update] = useState(() => kitchenTray(farm.day));
  const [stage, start] = useState('brief');
  const [earned, show] = useState(false);
  const recipe = special(farm.day);
  const { name, method, ingredients } = recipe;
  const { kitchen, selected } = tray;
  const steps = sequence(method);
  const stocked = assembled(tray),
    done = completeRound(recipe, kitchen);
  const seasonIndex = season(farm.day);
  const week = cookoffCalendar[seasonIndex];
  const dayInWeek = (farm.day - 1) % 7;
  const title = seasons[seasonIndex] + ' cook-off · Day ' + (dayInWeek + 1) + ' / 7';
  const reward = farm.festivalDay !== farm.day;
  const best = ribbons[farm.ribbons[name]];
  const podium = stage === 'award' && best;
  function finish() {
    if (act({ type: 'challenge', tray })) {
      show(reward);
      start('award');
    }
  }
  function replay() {
    update(kitchenTray(farm.day));
    start('brief');
    show(false);
  }
  if (podium)
    return (
      <div className="hs-split">
        <section className="hs-ticket hs-form">
          <div className="hs-row hs-feature">
            <MealArt recipe={recipe} />
            <div>
              <small>{name}</small>
              <h3>{ribbons[resultFor(tray)]} ribbon</h3>
              <p>Your best · {best}</p>
            </div>
          </div>
          <p>
            {earned
              ? 'One dish added to your serving shelf.'
              : 'The festival has given out today’s dish. Come back tomorrow for another.'}
          </p>
          {earned && (
            <button className="hs-primary" onClick={() => navigate('Kitchen', 'Serve', null, name)}>
              Serve or sell
            </button>
          )}
          <button onClick={() => navigate('Home', 'Ribbons')}>Hang ribbons at home</button>
          <button onClick={replay}>Try again</button>
        </section>
        <Week {...{ farm, title, week, dayInWeek }} />
      </div>
    );
  if (stage === 'brief' || stage === 'award')
    return (
      <div className="hs-split">
        <section className="hs-ticket hs-form">
          <div className="hs-row hs-feature">
            <MealArt recipe={recipe} />
            <div>
              <small>
                {recipe.category} · {method}
              </small>
              <h3>{name}</h3>
              <p>{best ? 'Your best · ' + best : 'First visit'}</p>
            </div>
          </div>
          <Arabic name={recipe.ingredient} />
          <strong>{describe(ingredients)}</strong>
          <p>{steps.join(' · ')}</p>
          <p>
            Remember the ingredients and the four steps. The festival provides everything.
            {reward ? ' Finish to take a dish home.' : ' Today’s dish is already claimed.'}
          </p>
          <button className="hs-primary" onClick={() => start('cook')}>
            Start cooking
          </button>
        </section>
        <Week {...{ farm, title, week, dayInWeek }} />
      </div>
    );
  const choices = stocked ? kitchen.options : tray.foods;
  const checked = stocked ? kitchen.done : selected;
  const clue = stocked ? kitchen.clue : tray.clue;
  const next = stocked
    ? steps[kitchen.done.length]
    : Object.keys(ingredients).find((n) => !selected.includes(n));
  return (
    <div className="hs-ticket hs-form hs-contest">
      <div className="hs-row hs-feature">
        <MealArt recipe={recipe} stage={kitchen.done.length} />
        <div>
          <small>{title}</small>
          <h3>{name}</h3>
          <p>
            {done
              ? 'Ready to serve'
              : stocked
                ? 'Choose the next step · ' + kitchen.done.length + ' / 4'
                : 'Fill the basket · ' + selected.length + ' / ' + Object.keys(ingredients).length}
          </p>
        </div>
      </div>
      <p>
        {done
          ? steps.join(' · ')
          : stocked
            ? 'Picked · ' + selected.join(' · ')
            : 'Choose each ingredient once. The kitchen measures it for you.'}
      </p>
      <div className="hs-recipes">
        {!done &&
          choices.map((card) => (
            <button
              key={card}
              disabled={checked.includes(card)}
              onClick={() => update(stocked ? pickStation(tray, card) : pickIngredient(tray, card))}
            >
              {card}
            </button>
          ))}
      </div>
      <strong role="status">
        {done
          ? 'You finished all four steps.'
          : clue
            ? 'Next · ' + next
            : stocked
              ? kitchen.hint || kitchen.done.join(' · ') || 'Basket complete.'
              : tray.hint || 'Three things stay on the shelf.'}
      </strong>
      <div className="hs-row">
        {done ? (
          <button className="hs-primary" onClick={finish}>
            Collect ribbon
          </button>
        ) : (
          <button
            aria-pressed={!!clue}
            disabled={!!clue}
            onClick={() =>
              update(
                stocked ? { ...tray, kitchen: { ...kitchen, clue: true } } : { ...tray, clue: true }
              )
            }
          >
            Show clue
          </button>
        )}
        <button onClick={replay}>Back to recipe</button>
      </div>
    </div>
  );
}
function Week({ farm, title, week, dayInWeek }) {
  return (
    <section className="hs-form">
      <h3>{title}</h3>
      <p>
        Finishing earns bronze. A perfect basket or a perfect cooking round earns silver. Do both
        without clues for gold.
      </p>
      <ol className="hs-week">
        {week.map((dish, k) => (
          <li key={dish} aria-current={k === dayInWeek ? 'date' : undefined}>
            <span>
              {k + 1} · {dish}
            </span>
            <small>{ribbons[farm.ribbons[dish]] || ''}</small>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Games(props) {
  const [game, choose] = useState(props.section === 'Cook-off' ? 'Cook-off' : 'Word pairs');
  return (
    <>
      <Tabs
        label="Table games"
        options={['Word pairs', 'Cook-off']}
        chosen={game}
        pick={(g) => {
          stopWord();
          choose(g);
        }}
      />
      {game === 'Cook-off' ? <CookOff {...props} key={props.farm.day} /> : <WordPairs {...props} />}
    </>
  );
}
