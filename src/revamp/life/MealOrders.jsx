import { useState, useMemo } from 'react';
import { sourceText } from '../household/labels.js';
import { counterPlate, plateSummary } from './dishLabels.js';
import {
  dailyTicket,
  standsToday,
  ticketMenu,
  sideOptions,
  counterTotal,
  extraSide,
} from './counter.js';
import { price } from './farm.js';
import { foodGroup } from './nursery.js';
import { byRecipe } from './catalog.js';
import { MealArt } from './MealArt.jsx';
import { Arabic, Tabs, Pick, Search, matches, Pages } from './Common.jsx';

function Match({ ticket, onAnswer }) {
  const [choice, guess] = useState('');
  const [hint, show] = useState(false);
  return (
    <section className="hs-ticket hs-form">
      <h3>Read the order</h3>
      <Arabic name={ticket.answer} />
      <p>Which ingredient belongs in the dish?</p>
      <div className="hs-recipes">
        {ticket.choices.map((name) => (
          <button key={name} onClick={() => (name === ticket.answer ? onAnswer() : guess(name))}>
            {name}
          </button>
        ))}
      </div>
      {choice && (
        <div role="status">
          <p>Try again. {choice} looks like this.</p>
          <Arabic name={choice} />
        </div>
      )}
      {hint && <p>The kitchen needs {ticket.answer.toLowerCase()}.</p>}
      <button aria-pressed={hint} onClick={() => show(!hint)}>
        {hint ? 'Hide hint' : 'Show hint'}
      </button>
    </section>
  );
}
function Options({ ticket, farm, act, navigate, initial }) {
  const [side, pick] = useState('Dish only'),
    [query, write] = useState('');
  const [chosen, select] = useState(initial || '');
  const rows = useMemo(() => ticketMenu(farm, ticket), [farm, ticket]);
  const list = rows.filter(({ recipe }) => matches(recipe.name, query));
  const item = list.find((row) => row.recipe.name === chosen) || list[0];
  const supplies = sideOptions(farm);
  const chosenSide = supplies.includes(side) ? side : '';
  const plate = item && counterPlate(farm, item.recipe.name);
  const picking = extraSide(farm, chosenSide);
  const sale =
    item && counterTotal(ticket, item.recipe, chosenSide, chosenSide ? price(farm, side) : 0);
  return (
    <div className="hs-split hs-book">
      <section className="hs-form">
        <div className="hs-row">
          <Arabic name={ticket.answer} />
          <strong>
            {ticket.answer} · +{ticket.fee} coins
          </strong>
        </div>
        <Search value={query} set={write} placeholder="Search matching dishes" />
        <Pages data={list} size={6}>
          {(choices) => (
            <div className="hs-recipes">
              {choices.map(({ recipe, shelf, short, charge }) => (
                <button
                  key={recipe.name}
                  aria-pressed={recipe === item?.recipe}
                  onClick={() => select(recipe.name)}
                >
                  <strong>{recipe.name}</strong>
                  <small>
                    {shelf
                      ? 'On your shelf'
                      : short
                        ? 'Need ' + recipe.ingredient
                        : charge
                          ? 'Sides · ' + charge + ' coins'
                          : 'Ready to cook'}
                  </small>
                </button>
              ))}
            </div>
          )}
        </Pages>
      </section>
      {item && (
        <section className="hs-ticket hs-form">
          <MealArt recipe={item.recipe} />
          <h3>{item.recipe.name}</h3>
          <p>{Object.keys(item.recipe.ingredients).join(' · ')}</p>
          {item.shelf ? (
            <>
              {plate && <small>{plateSummary(plate)}</small>}
              {supplies.length ? (
                <>
                  <Pick
                    label="Add a side"
                    options={['Dish only', ...supplies]}
                    selected={chosenSide || 'Dish only'}
                    onChange={pick}
                  />
                  {picking && <small>Side · {sourceText({ picking })}</small>}
                  <small>
                    {chosenSide
                      ? foodGroup(chosenSide) === ticket.answer
                        ? 'Matching side · market price plus 5 coins.'
                        : 'Fresh side · market price plus 2 coins.'
                      : 'Bring an extra portion from today’s harvest. A matching side earns more.'}
                  </small>
                </>
              ) : (
                <p>Optional · Harvest a crop today to offer an extra side.</p>
              )}
              <button
                className="hs-primary"
                onClick={() =>
                  act({
                    type: 'tradeMeal',
                    day: ticket.day,
                    stand: ticket.stand,
                    answer: ticket.answer,
                    name: item.recipe.name,
                    side: chosenSide,
                  })
                }
              >
                Deliver · {sale} coins
              </button>
            </>
          ) : (
            <>
              <p>Order pays {sale} coins.</p>
              <button
                className="hs-primary"
                onClick={() =>
                  navigate(
                    'Kitchen',
                    'Cookbook',
                    null,
                    'ticket|' + ticket.stand + '|' + item.recipe.name
                  )
                }
              >
                Cook for this order
              </button>
            </>
          )}
        </section>
      )}
    </div>
  );
}
function Ticket({ farm, act, navigate, stand, returned }) {
  const ticket = useMemo(() => dailyTicket(farm.day, stand), [farm.day, stand]);
  const [solved, mark] = useState(() =>
    Boolean(byRecipe[returned] && ticket.eligible(byRecipe[returned]))
  );
  const receipt = farm.receipts?.[stand];
  if (receipt?.day === farm.day)
    return (
      <section className="hs-ticket hs-form">
        <MealArt recipe={byRecipe[receipt.name]} />
        <h3>{stand} delivered</h3>
        <p>
          {receipt.name}
          {receipt.side ? ' with ' + receipt.side : ''} · {receipt.paid} coins
        </p>
        {receipt.plate && <small>{plateSummary(receipt.plate)}</small>}
        {receipt.picking && <small>Side · {sourceText({ picking: receipt.picking })}</small>}
        <small>New orders arrive tomorrow.</small>
      </section>
    );
  return solved ? (
    <Options {...{ ticket, farm, act, navigate }} initial={returned} />
  ) : (
    <Match ticket={ticket} onAnswer={() => mark(true)} />
  );
}
export function MealOrders(props) {
  const { farm, focusName } = props;
  const [from, meal] = (focusName || '').split('|');
  const [stand, change] = useState(
    standsToday.includes(from)
      ? from
      : standsToday.find((s) => farm.receipts?.[s]?.day !== farm.day) || standsToday[0]
  );
  const daily = standsToday.filter((name) => farm.receipts?.[name]?.day === farm.day).length;
  return (
    <section className="hs-form">
      <div className="hs-row hs-sides">
        <Tabs options={standsToday} chosen={stand} pick={change} label="Daily orders" />
        <small>
          {daily} / 3 today · {farm.counterServed || 0} served
        </small>
      </div>
      <Ticket
        key={stand + '-' + farm.day}
        {...props}
        stand={stand}
        returned={stand === from ? meal : ''}
      />
    </section>
  );
}
