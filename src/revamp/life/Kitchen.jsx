import { quickLot, sourceText } from '../household/labels.js';
import { bought, homeCount } from './purchases.js';
import { Supper, ReturnToSupper } from './Supper.jsx';
import { PrepBench } from './PrepBench.jsx';
import { PrepJump } from './PrepJump.jsx';
import { CarryDish } from './Tasting.jsx';
import { batchKey } from './dayMarket.js';
import { fromCrop } from './pickings.js';
import { pantryLots, pickLot } from './dishLabels.js';
import './prep.css';
import { useState, useMemo, useRef, useEffect } from 'react';
import { cuisines, sequence } from './cuisine.js';
import {
  cookbookList,
  recipeCost,
  kitchenRound,
  tryCard,
  completeRound,
  counterPrice,
  groceryPrices,
  servingPlaces,
} from './cooking.js';
import { equivalents, foodGroup } from './nursery.js';
import { recipes, byRecipe, pantryPrices, seedBank, arabic, kitchenWords } from './catalog.js';
import { price } from './farm.js';
import { entries, describe } from './workshop.js';
import { Arabic, Search, Pick, Tabs, Quantities, Pages, matches } from './Common.jsx';
import { Pin } from './Project.jsx';
import { MealOrders } from './MealOrders.jsx';
import { dailyTicket, standsToday } from './counter.js';
import { HearthGame } from './HearthGame.jsx';
import { stationFor } from './hearth.js';
import { MealArt } from './MealArt.jsx';

const shelves = ['Cookbook', 'Pantry', 'Serve', 'Meal orders', 'Cook-off'];
const filters = ['With main ingredient', 'Ready now', 'Favourites', 'New dishes', 'All recipes'];
const shopping = ['Supplies', 'Crops', 'All groceries'];

function Round({ recipe, finish, cancel, allowed, charge }) {
  const [state, update] = useState(() => kitchenRound(recipe));
  const done = completeRound(recipe, state);
  const [show, help] = useState(false);
  return (
    <>
      <MealArt recipe={recipe} stage={state.done.length} />
      <div>
        <small>
          Kitchen round · {state.done.length} / {state.order.length}
        </small>
        <h3>{recipe.name}</h3>
      </div>
      <p>Choose the cooking steps in order. Your ingredients stay on the shelf until you finish.</p>
      <progress aria-label="Cooking progress" value={state.done.length} max={state.order.length} />
      {state.done.length > 0 && <p>{state.done.join(' · ')}</p>}
      {!done && (
        <div className="hs-recipes">
          {state.options.map((card) => (
            <button
              key={card}
              disabled={state.done.includes(card)}
              onClick={() => update(tryCard(state, card))}
            >
              {card}
            </button>
          ))}
        </div>
      )}
      <p role="status">
        {state.hint ||
          (done
            ? 'Ready. Keep the scraps for compost.'
            : show
              ? 'Next · ' + state.order[state.done.length]
              : 'Which step comes next?')}
      </p>
      <div className="hs-row">
        {done ? (
          <button className="hs-primary" disabled={!allowed} onClick={() => finish(state)}>
            Finish dish{charge ? ' · ' + charge + ' coins' : ''}
          </button>
        ) : (
          <button aria-pressed={show} onClick={() => help(!show)}>
            {show ? 'Hide clue' : 'Show clue'}
          </button>
        )}
        <button onClick={cancel}>Back to recipe</button>
      </div>
    </>
  );
}

function RecipeCard({ farm, act, recipe, navigate, served, preferredSeed, lotHint, round, play }) {
  const station = stationFor(recipe);
  const record = farm.prepDrafts?.[recipe.name];
  const supper = farm.windowDrafts?.[recipe.name];
  const saved = round === 'prep' ? record || supper : supper || record;
  const [auto, setAuto] = useState(saved?.groceries !== false);
  const [chosenLot, pickLabel] = useState(lotHint || saved?.label || '');
  const stocked = equivalents(farm.crops);
  const options = Object.keys(recipe.ingredients).flatMap((name) => stocked.get(name) || []);
  const [wanted, prefer] = useState(preferredSeed || saved?.preferred || 'Use stock');
  const preferred = options.includes(wanted) || wanted === 'Exact stock' ? wanted : 'Use stock';
  const { short, charge, missing, need, swaps } = recipeCost(
    farm.crops,
    recipe,
    preferred,
    stocked
  );
  const labels = pantryLots(farm, need);
  const lot = pickLot(farm, recipe, need, chosenLot, preferred);
  const label = lot ? batchKey(lot) : '';
  const origin = lot ? fromCrop(lot) + ' · ' + lot.label + ' · Day ' + lot.day : '';
  const payable = charge === 0 || (auto && charge <= farm.coins);
  const allowed = !short && payable;
  const favourite = Boolean(farm.bookmarks[recipe.name]);
  const finish = (game, stove = null, prep = null, supperLog) => {
    if (!allowed) return;
    if (
      act({
        type: 'cook',
        recipe,
        groceries: auto,
        round: game,
        stove,
        preferred,
        label,
        prep,
        supper: supperLog,
      })
    ) {
      play(false);
      const table = supperLog?.atTable;
      if (table) navigate(table.place, 'Meal', table.i, recipe.name);
      else served(recipe);
    }
  };
  if (round === 'supper')
    return (
      <Supper
        {...{ recipe, act, allowed, charge, preferred, label, auto, origin, need, missing }}
        tables={servingPlaces(farm).filter(
          (t) =>
            farm.lastMeal?.day !== farm.day ||
            farm.lastMeal?.place !== t.place ||
            farm.lastMeal?.i !== t.i
        )}
        record={supper}
        stock={farm.crops}
        best={farm.windowBests?.[recipe.name]}
        finish={(log) => finish(null, null, null, log)}
        cancel={() => play(false)}
      />
    );
  if (round === 'prep')
    return (
      <PrepBench
        {...{ recipe, act, record, allowed, charge, preferred, label, auto, origin, need, missing }}
        stock={farm.crops}
        best={farm.prepBests?.[recipe.name]}
        finish={(log) => finish(null, null, log)}
        cancel={() => play(false)}
      />
    );
  if (round === 'stove')
    return (
      <HearthGame
        {...{ charge, recipe, allowed }}
        best={farm.stoveBests?.[recipe.name]}
        finish={(stove) => finish(null, stove)}
        cancel={() => play(false)}
      />
    );
  if (round)
    return (
      <Round
        charge={charge}
        recipe={recipe}
        finish={finish}
        cancel={() => play(false)}
        allowed={allowed}
      />
    );
  return (
    <>
      <div className="hs-feature hs-row">
        <MealArt recipe={recipe} />
        <div>
          <small>
            {recipe.source} · {recipe.method}
          </small>
          <h3>{recipe.name}</h3>
          <p>
            {farm.mastered[recipe.name]
              ? 'Kitchen round complete'
              : farm.found[recipe.name]
                ? 'Cooked before'
                : 'New to your kitchen'}
          </p>
          <button onClick={() => act({ type: 'bookmark', name: recipe.name })}>
            {favourite ? 'Remove favourite' : 'Save favourite'}
          </button>
        </div>
      </div>
      <Arabic
        name={
          lot && kitchenWords[foodGroup(lot.name)]
            ? lot.name
            : Object.keys(recipe.ingredients).find((name) => kitchenWords[foodGroup(name)])
        }
      />
      {options.length > 0 && (
        <Pick
          label="Use variety"
          options={['Use stock', 'Exact stock', ...options]}
          selected={preferred}
          onChange={prefer}
        />
      )}
      {Object.keys(swaps).length > 0 && (
        <small>
          {Object.keys(swaps)
            .map((s) => s + ' replaces ' + foodGroup(s).toLowerCase())
            .join(' · ')}
        </small>
      )}
      {lot && (
        <div className="hs-plate-note">
          {labels.length > 1 ? (
            <Pick
              numeric
              label="Label the dish"
              options={labels.map(
                (p) =>
                  fromCrop(p) +
                  ' · ' +
                  p.place +
                  ' ' +
                  (p.i + 1) +
                  ' · ' +
                  p.label +
                  ' · Day ' +
                  p.day
              )}
              selected={labels.indexOf(lot)}
              onChange={(i) => pickLabel(batchKey(labels[i]))}
            />
          ) : (
            <small>From your harvest · {origin}</small>
          )}
        </div>
      )}
      <Quantities need={need} stock={farm.crops} />
      {charge > 0 && <Pin {...{ farm, act }} kind="dish" name={recipe.name} />}
      <p>{sequence(recipe.method).join(' · ')}</p>
      {short > 0 ? (
        <p>
          Bring {short} more {recipe.ingredient.toLowerCase()} to start.
        </p>
      ) : charge > 0 ? (
        <div className="hs-form">
          <button aria-pressed={auto} onClick={() => setAuto(!auto)}>
            Buy missing sides · {charge} coins · {auto ? 'On' : 'Off'}
          </button>
          <small>
            {describe(missing)}
            {charge > farm.coins ? ' · Sell a harvest first.' : ''}
          </small>
        </div>
      ) : (
        <p>You have every ingredient.</p>
      )}
      <div className="hs-row">
        {(allowed || supper) && (
          <button className="hs-primary" onClick={() => play('supper')}>
            {supper ? 'Resume supper' : 'Cook by the window'}
          </button>
        )}
        {allowed ? (
          <>
            {station && (
              <button className="hs-primary" onClick={() => play('prep')}>
                {record
                  ? 'Resume board'
                  : recipe.category === 'Bakery'
                    ? 'Fit a tray'
                    : 'Measure a drink'}
              </button>
            )}
            {station && <button onClick={() => play('stove')}>{station.title}</button>}
            <button onClick={() => play(true)}>Play kitchen round</button>
            <button onClick={() => finish(null)}>
              Make now{charge ? ' · ' + charge + ' coins' : ''}
            </button>
          </>
        ) : (
          <>
            <button onClick={() => navigate('Market', 'Buy', null, Object.keys(missing)[0])}>
              Find groceries
            </button>
            {seedBank[Object.keys(missing)[0]] && (
              <button onClick={() => navigate('Garden', 'Plant', null, Object.keys(missing)[0])}>
                Grow it
              </button>
            )}
          </>
        )}
      </div>
    </>
  );
}

function Cookbook({ farm, act, section, navigate, serve, focusName, stand, enterDoor, lotHint }) {
  const ticket = stand && dailyTicket(farm.day, stand);
  const [query, search] = useState(focusName || '');
  const [filter, setFilter] = useState(
    focusName || cuisines.includes(section) ? 'All recipes' : filters[0]
  );
  const [category, setCategory] = useState(cuisines.includes(section) ? section : 'All stations');
  const [source, setSource] = useState('Whole book');
  const [chosen, pick] = useState(byRecipe[focusName] || null);
  const [finished, finish] = useState(null);
  const [round, play] = useState(false);
  const result = useRef(null);
  useEffect(() => {
    if (finished) result.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [finished]);
  const pantry = useMemo(() => {
    const choices = equivalents(farm.crops);
    // During a paused board only its own receipt can change. Avoid pricing
    // the entire shelf on every pour, while keeping a live basket total.
    const source = round && chosen ? [chosen] : cookbookList;
    return new Map(
      source.map((r) => {
        const { short, charge } = recipeCost(farm.crops, r, '', choices);
        return [r, { short, charge }];
      })
    );
  }, [farm.crops, round, chosen]);
  const typed = Object.keys(farm.crops).find(
    (name) =>
      farm.crops[name] &&
      foodGroup(name) !== name &&
      name.toLowerCase() === query.trim().toLowerCase()
  );
  const filtered =
    round && chosen
      ? [chosen]
      : cookbookList.filter((r) => {
          if (category !== 'All stations' && r.category !== category) return false;
          if (source !== 'Whole book' && source !== r.source) return false;
          const stock = pantry.get(r);
          if (filter === filters[0] && stock.short) return false;
          if (filter === filters[1] && stock.charge > 0) return false;
          if (filter === filters[2] && !farm.bookmarks[r.name]) return false;
          if (filter === filters[3] && farm.found[r.name]) return false;
          return (
            !query ||
            (typed && r.ingredients[foodGroup(typed)]) ||
            matches([r.name, ...Object.keys(r.ingredients)].join(' '), query)
          );
        });
  const rank = (r) => {
    const { charge } = pantry.get(r);
    if (pantry.get(r).short) return 4;
    return charge === 0 ? 0 : charge > farm.coins ? 3 : r.source === 'House' ? 1 : 2;
  };
  const ranked =
    filter === filters[0] || typed
      ? filtered
          .map((r) => [r, rank(r)])
          .sort((a, b) => a[1] - b[1])
          .map(([r]) => r)
      : filtered;
  const exactTitle = query.trim().toLowerCase();
  const index = exactTitle
    ? ranked.findIndex((recipe) => recipe.name.toLowerCase() === exactTitle)
    : -1;
  const list =
    index < 1 ? ranked : [ranked[index], ...ranked.slice(0, index), ...ranked.slice(index + 1)];
  const selected = chosen && list.includes(chosen) ? chosen : list[0];
  const jump = (recipe, resume, mode = 'prep') => {
    if (resume) {
      setFilter('All recipes');
      setSource('Whole book');
      setCategory('All stations');
      search(recipe.name);
    }
    pick(recipe);
    finish(null);
    play(mode);
  };
  return (
    <div
      className={
        'hs-split hs-book' +
        (finished ? ' hs-complete' : '') +
        (round ? ' hs-active-round' : '') +
        (round === 'supper' ? ' hs-at-window' : '')
      }
    >
      <section className="hs-form">
        {!round && !ticket && (
          <ReturnToSupper farm={farm} resume={(recipe) => jump(recipe, true, 'supper')} />
        )}
        {!round && !ticket && <PrepJump {...{ farm, pantry, list }} start={jump} />}
        <Search
          value={query}
          set={(q) => {
            search(q);
            pick(null);
            if (q) setFilter('All recipes');
            finish(null);
          }}
          placeholder="Find a dish or ingredient"
        />
        <div className="hs-two">
          <select
            aria-label="Cookbook filter"
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              finish(null);
            }}
          >
            {filters.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
          <select
            aria-label="Kitchen station"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              finish(null);
            }}
          >
            {['All stations', ...cuisines].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>
        <Pick
          label="Recipe book"
          options={['Whole book', 'House', 'Seasonal', 'Simple']}
          selected={source}
          onChange={(v) => {
            setSource(v);
            finish(null);
          }}
        />
        <Pages data={list} size={8} empty="Try All recipes, or search for a crop.">
          {(items) => (
            <div className="hs-recipes">
              {items.map((r) => (
                <button
                  key={r.name}
                  aria-pressed={r === selected && !finished}
                  onClick={() => {
                    pick(r);
                    finish(null);
                  }}
                >
                  <strong>{r.name}</strong>
                  <small>
                    {r.category} ·{' '}
                    {pantry.get(r).short
                      ? 'Need ' + r.ingredient
                      : pantry.get(r).charge
                        ? 'Needs sides'
                        : 'Ready'}
                  </small>
                </button>
              ))}
            </div>
          )}
        </Pages>
        <p>
          {Object.keys(farm.found).length} / {recipes.length} discoveries ·{' '}
          {Object.keys(farm.mastered).length} kitchen rounds ·{' '}
          {Object.keys(farm.stoveBests || {}).length} station records ·{' '}
          {Object.keys(farm.prepBests || {}).length} boards ·{' '}
          {Object.keys(farm.windowBests || {}).length} suppers
        </p>
      </section>
      <section ref={result} className="hs-ticket hs-form">
        {finished && farm.dishes[finished.name] ? (
          <>
            <MealArt recipe={finished} />
            <h3>{finished.name}</h3>
            <p>On the shelf · {farm.dishes[finished.name]}</p>
            <CarryDish farm={farm} name={finished.name} enterDoor={enterDoor} />
            <div className="hs-row">
              <button className="hs-primary" onClick={() => serve(finished.name)}>
                Serve or sell
              </button>
              {ticket?.eligible(finished) ? (
                <button
                  className="hs-primary"
                  onClick={() =>
                    navigate('Market', 'Meal orders', null, ticket.stand + '|' + finished.name)
                  }
                >
                  Take to counter
                </button>
              ) : standsToday.some(
                  (s) =>
                    farm.receipts?.[s]?.day !== farm.day &&
                    dailyTicket(farm.day, s).eligible(finished)
                ) ? (
                <button onClick={() => navigate('Market', 'Meal orders')}>Find a meal order</button>
              ) : null}
              <button onClick={() => finish(null)}>Keep cooking</button>
            </div>
          </>
        ) : selected ? (
          <RecipeCard
            key={selected.name + '-' + (typed || '')}
            {...{ round, play }}
            preferredSeed={typed}
            lotHint={lotHint}
            {...{ farm, act, navigate }}
            recipe={selected}
            served={finish}
          />
        ) : (
          <>
            <h3>Cook from your harvest</h3>
            <p>Bring the first ingredient. The shop can supply the others.</p>
            <button onClick={() => navigate('Garden')}>Visit the garden</button>
          </>
        )}
      </section>
    </div>
  );
}

function Pantry({ farm, act, navigate, cook }) {
  const [query, search] = useState('');
  const rows = entries(farm.crops).filter(([name]) => matches(name, query));
  return (
    <>
      <div className="hs-row">
        <Search value={query} set={search} placeholder="Search the pantry" />
        <button onClick={() => navigate('Market', 'Buy')}>Buy groceries</button>
        <button onClick={() => navigate('Workshop')}>Mill, churn and dry</button>
      </div>
      <Pages
        data={rows}
        size={9}
        empty="No matching ingredients. Bring a harvest or visit the market."
      >
        {(data) => (
          <div className="hs-stock">
            {data.map(([name, n]) => (
              <div key={name}>
                <strong>
                  {name} × {n}
                </strong>
                <Arabic name={name} />
                <div className="hs-row">
                  {name === 'Wool' ? (
                    <button onClick={() => navigate('Workshop', 'Loom')}>Weave</button>
                  ) : (
                    <button onClick={() => cook(name)}>Find dishes</button>
                  )}
                  <button onClick={() => act({ type: 'sell', name })}>
                    Sell · {price(farm, name)}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Pages>
    </>
  );
}
function Serve({ farm, act, chosen, cook, navigate, table, enterDoor }) {
  const [target, pick] = useState(0);
  const tables = servingPlaces(farm, table),
    spot = tables[target] || tables[0];
  const setTable = (name) => {
    if (act({ type: 'serve', name, table: spot })) navigate(spot.place, 'Meal', spot.i, name);
  };
  const [query, search] = useState('');
  const stock = Object.keys(farm.dishes)
    .filter((n) => byRecipe[n] && matches(n, query))
    .sort((a, b) => (a === chosen ? -1 : b === chosen ? 1 : 0));
  return (
    <>
      <div className="hs-row">
        <Search value={query} set={search} placeholder="Find a prepared dish" />
        <button onClick={() => cook('')}>Make another dish</button>
      </div>
      {tables.length ? (
        <Pick
          numeric
          label="Serve at"
          options={tables.map((t) => t.label)}
          selected={target}
          onChange={pick}
        />
      ) : (
        <button onClick={() => navigate('Home', 'Furnish', null, 'Dining table')}>
          Place a dining table
        </button>
      )}
      {farm.lastMeal && (
        <p>
          Last meal · {farm.lastMeal.name} · Day {farm.lastMeal.day}
        </p>
      )}
      <Pages data={stock} size={6} empty="Your serving shelf is empty. Prepare a dish first.">
        {(data) => (
          <div className="hs-stock">
            {data.map((name) => (
              <div key={name}>
                <MealArt recipe={byRecipe[name]} />
                <strong>
                  {name} × {farm.dishes[name]}
                </strong>
                <details>
                  <summary>Take to a neighbour</summary>
                  <CarryDish {...{ farm, name, enterDoor }} />
                </details>
                <div className="hs-row">
                  <button disabled={!spot} onClick={() => setTable(name)}>
                    Serve
                  </button>
                  <button onClick={() => act({ type: 'sell', name, recipe: byRecipe[name] })}>
                    Sell · {counterPrice(byRecipe[name])}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Pages>
    </>
  );
}
export function Kitchen(props) {
  const { section, focusName } = props;
  const [page, open] = useState(shelves.includes(section) ? section : 'Cookbook');
  const [target, lotHint] = (focusName || '').split('@');
  const [, stand, dish] = target.split('|');
  const [item, choose] = useState(dish || target || '');
  const to = (page, name) => {
    open(page);
    choose(name);
  };
  return (
    <>
      <Tabs
        label="Kitchen"
        options={shelves}
        chosen={page}
        pick={(p) =>
          p === 'Cook-off'
            ? props.navigate('Games', 'Cook-off')
            : p === 'Meal orders'
              ? props.navigate('Market', 'Meal orders')
              : to(p, '')
        }
      />
      {page === 'Cookbook' ? (
        <Cookbook
          {...props}
          lotHint={lotHint}
          stand={stand}
          focusName={item}
          serve={(n) => to('Serve', n)}
        />
      ) : page === 'Pantry' ? (
        <Pantry {...props} cook={(n) => to('Cookbook', n)} />
      ) : (
        <Serve {...props} chosen={item} cook={(n) => to('Cookbook', n)} />
      )}
    </>
  );
}

function Buy({ farm, act, focusName }) {
  const [query, search] = useState(focusName || '');
  const [shelf, open] = useState(focusName ? shopping[2] : shopping[0]);
  const [qty, setQty] = useState('1');
  const lines = entries(groceryPrices).filter(
    ([name]) =>
      (shelf === shopping[2] || (shelf === shopping[0] ? pantryPrices[name] : seedBank[name])) &&
      matches(name, query)
  );
  return (
    <>
      <div className="hs-row">
        <Search
          value={query}
          set={(q) => {
            search(q);
            if (q) open(shopping[2]);
          }}
          placeholder="Search groceries"
        />
        <Pick label="Shelf" selected={shelf} options={shopping} onChange={open} />
        <Pick label="Quantity" selected={qty} options={['1', '2', '3', '5']} onChange={setQty} />
      </div>
      {farm.recentSale && (
        <small>
          Last sale · Day {farm.recentSale.day} · {farm.recentSale.name} · {farm.recentSale.paid}{' '}
          coins · {sourceText(farm.recentSale.lot)}
        </small>
      )}
      <Pages data={lines} size={9}>
        {(data) => (
          <div className="hs-stock">
            {data.map(([name, cost]) => (
              <div key={name}>
                <strong>
                  {name} · {farm.crops[name] || 0} at home
                </strong>
                <Arabic name={name} />
                <button
                  disabled={farm.coins < cost * +qty}
                  onClick={() => act({ type: 'buy', name, quantity: +qty })}
                >
                  Buy {qty} · {cost * +qty} coins
                </button>
              </div>
            ))}
          </div>
        )}
      </Pages>
    </>
  );
}
function Sell({ farm, act }) {
  const [hint, show] = useState(false),
    [query, search] = useState('');
  const ids = Object.keys(arabic),
    target = ids[farm.orders % ids.length];
  const lines = entries({ ...farm.dishes, ...farm.crops }).filter(([name]) => matches(name, query));
  return (
    <>
      <div className="hs-row">
        <strong>Order · 12 coins</strong>
        <Arabic name={target} />
        <button onClick={() => show(!hint)}>{hint ? 'Hide hint' : 'Hint'}</button>
        <Search value={query} set={search} placeholder="Find stock" />
      </div>
      {hint && (
        <p>
          {target}.{' '}
          {target === 'Honey'
            ? 'Keep a hive near flowers.'
            : target === 'Date'
              ? 'Collect dates from an orchard.'
              : 'Plant it in the garden.'}
        </p>
      )}
      <p>
        Orders need your own harvest. You can cook with bought groceries or sell them for the price
        shown.
      </p>
      {farm.recentSale && (
        <small>
          Last sale · Day {farm.recentSale.day} · {farm.recentSale.name} · {farm.recentSale.paid}{' '}
          coins · {sourceText(farm.recentSale.lot)}
        </small>
      )}
      <Pages data={lines} size={9} empty="No matching stock. Check the pantry.">
        {(data) => (
          <div className="hs-stock">
            {data.map(([name, count]) => {
              const recipe = byRecipe[name];
              const batch = sourceText(quickLot(farm, recipe ? 'dishes' : 'crops', name));
              return (
                <div key={name}>
                  <strong>
                    {name} × {count}
                  </strong>
                  {batch !== 'Pantry' && batch !== 'Shop purchase' && <small>{batch}</small>}
                  {!!bought(farm, name) && <small>From the shop · {bought(farm, name)}</small>}
                  <div className="hs-row">
                    <button onClick={() => act({ type: 'sell', name, recipe })}>
                      Sell · {recipe ? counterPrice(recipe) : price(farm, name)}
                    </button>
                    {arabic[foodGroup(name)] && !!homeCount(farm, name) && (
                      <button
                        onClick={() => {
                          show(false);
                          act({ type: 'order', name });
                        }}
                      >
                        Deliver
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Pages>
    </>
  );
}
export function Market(props) {
  const { section, onActivity } = props;
  const options = ['Sell', 'Buy', 'Meal orders'];
  const [page, pick] = useState(options.includes(section) ? section : 'Sell');
  return (
    <>
      <div className="hs-row hs-sides">
        <Tabs label="Market counter" options={options} chosen={page} pick={pick} />
        {onActivity && (
          <button className="hs-primary" onClick={() => onActivity('town')}>
            Visit Town square
          </button>
        )}
      </div>
      {page === 'Meal orders' ? (
        <MealOrders {...props} />
      ) : page === 'Buy' ? (
        <Buy {...props} focusName={section === 'Buy' ? props.focusName : ''} />
      ) : (
        <Sell {...props} />
      )}
    </>
  );
}
