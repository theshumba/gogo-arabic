import { useState, useEffect, useRef } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { plotLabels, seedBank } from './catalog.js';
import { loadArt } from './paint.js';
import { tools } from './pixels.js';
import { seedHead } from './seedHeads.js';
import { paintFruitTree } from './groveArt.js';
import { Arabic, Pick, Tabs } from './Common.jsx';
import { ready, season, weather, growth, fieldSummary, livestock } from './gardens.js';
import {
  alreadyCut,
  soilBonus,
  soilNotes,
  fasterGlass,
  honeySeason,
  glassModes,
  activeFields,
  waterReserve,
  wateringBeds,
} from './seasonWork.js';
import { specialPick, fromCrop } from './pickings.js';
import { batchKey, buyerFor, tagQuestion, premium, localFood } from './dayMarket.js';
import { price } from './farm.js';
import { Vocabulary } from './StreetPanel.jsx';

export function SeedPicture({ name }) {
  const ref = useRef(null),
    seed = seedBank[name];
  useEffect(() => {
    let cancelled = false;
    const surface = ref.current;
    if (!seed || !surface) return;
    loadArt().then((art) => {
      if (cancelled) return;
      const g = surface.getContext('2d'),
        t = tools(g);
      g.clearRect(0, 0, surface.width, surface.height);
      if (seed.orchard) paintFruitTree(t, name, 1, 4);
      else seedHead(t, g, art.crops, seed, 8, 15, 5);
    });
    return () => {
      cancelled = true;
    };
  }, [name, seed]);
  if (!seed) return null;
  return (
    <canvas
      ref={ref}
      width={seed.orchard ? 48 : 16}
      height={seed.orchard ? 48 : 16}
      style={{
        width: seed.orchard ? 48 : 32,
        height: seed.orchard ? 48 : 32,
        imageRendering: 'pixelated',
        margin: 'auto',
      }}
      aria-hidden="true"
    />
  );
}
function labelLot(b) {
  return (
    fromCrop(b) +
    ' · ' +
    b.label +
    ' × ' +
    b.count +
    ' · Day ' +
    b.day +
    ' · ' +
    plotLabels[b.place] +
    ' ' +
    (b.i + 1)
  );
}
function lots(f) {
  const found = new Set();
  return (f.pickings || []).filter((v) => {
    if (found.has(batchKey(v))) return false;
    found.add(batchKey(v));
    return true;
  });
}
export function HarvestBox({ farm, navigate, enterDoor }) {
  const [name, set] = useState('');
  const list = lots(farm);
  const v = list.find((b) => batchKey(b) === name) || list[0];
  if (!v) return <p>Pick a harvest to see the lot, its kitchen use and the next buyer.</p>;
  const buyer = buyerFor(farm, v);
  return (
    <div className="hs-form hs-basket">
      {list.length > 1 && (
        <Pick
          label="Your harvest"
          options={list.map(labelLot)}
          numeric
          selected={list.indexOf(v)}
          onChange={(i) => set(batchKey(list[i]))}
        />
      )}
      <div className="hs-row">
        <SeedPicture name={v.name} />
        <div>
          <strong>
            {fromCrop(v)} × {v.count}
          </strong>
          <small>
            Day {v.day} · {plotLabels[v.place]} {v.i + 1}
          </small>
          <small>
            {v.label}
            {specialPick(v) ? ' · +4 at delivery' : ''}
          </small>
        </div>
        <Arabic name={v.name} />
      </div>
      {buyer ? (
        <button className="hs-primary" onClick={() => enterDoor(buyer.place, buyer.i, batchKey(v))}>
          Take one to {buyer.host.name} · {buyer.id} ·{' '}
          {price(farm, v.name) + premium(farm, v, buyer.id)} coins
        </button>
      ) : (
        <small>Build a market or wait until tomorrow for another buyer.</small>
      )}
      <div className="hs-row">
        {v.name === 'Wool' ? (
          <button onClick={() => navigate('Workshop', 'Make supplies', null, 'Spin wool')}>
            Spin wool
          </button>
        ) : (
          <button onClick={() => navigate('Kitchen', 'Cookbook', null, v.name + '@' + batchKey(v))}>
            Cook with {v.name}
          </button>
        )}
        <button onClick={() => navigate(v.place, 'Collect', v.i)}>Visit plot {v.i + 1}</button>
      </div>
      <small>
        Labels track up to 120 recent lots in the pantry. Each shop type buys one sample a day.
      </small>
    </div>
  );
}
function Delivery({ v, host, plan, act, farm, busy }) {
  const [hint, reveal] = useState('');
  const { answer, choices } = tagQuestion(v, farm.day);
  const paid = price(farm, v.name) + premium(farm, v, plan.item);
  return (
    <div className="hs-field-card">
      <strong>
        {fromCrop(v)} × 1 · {paid} coins
      </strong>
      <p>
        {host.name} needs the label for “{WORDS[answer].en}”. Choose it to sell.
      </p>
      <div className="hs-row hs-word-choices">
        {choices.map((id) => (
          <button
            key={id}
            disabled={busy}
            onClick={() => {
              if (id === answer) act({ type: 'hostSale', batch: batchKey(v), answer: id });
              else reveal(id);
            }}
          >
            <bdi lang="ar" dir="rtl">
              {WORDS[id].ar}
            </bdi>
          </button>
        ))}
      </div>
      {hint && (
        <>
          <Vocabulary id={hint} />
          <small>
            {hint === answer
              ? 'Choose this label to hand over the sample.'
              : 'Keep the sample and try again.'}
          </small>
        </>
      )}
      {hint !== answer && <button onClick={() => reveal(answer)}>Read the label</button>}
    </div>
  );
}
export function RoomBuyer({ farm, plan, host, act, busy, chosen }) {
  const list = localFood(farm, plan.item);
  const [current, choose] = useState(chosen || '');
  const v = list.find((b) => batchKey(b) === current) || list[0];
  const sold = farm.fieldSales?.[plan.item];
  if (sold?.day === farm.day)
    return (
      <small>
        Delivered {sold.name} · {sold.paid} coins · {sold.visits}{' '}
        {sold.visits === 1 ? 'visit' : 'visits'}
      </small>
    );
  if (!v) return null;
  return (
    <details open={!!chosen}>
      <summary>Sell a harvest sample · {list.length}</summary>
      {list.length > 1 && (
        <Pick
          label="Choose a sample"
          numeric
          options={list.map((b, i) => i + 1 + ' · ' + labelLot(b))}
          selected={list.indexOf(v)}
          onChange={(i) => choose(batchKey(list[i]))}
        />
      )}
      <Delivery key={batchKey(v)} {...{ v, host, plan, act, farm, busy }} />
    </details>
  );
}
export function bedReading({ cell, state, farm }) {
  if (cell.topsoil) return 'Seasonal soil bonus earned.';
  return soilBonus(cell, state, season(farm.day))
    ? 'One more soil point after a watered, pest-free rest.'
    : cell.soil < 3
      ? soilNotes[season(farm.day)]
      : '';
}
export function SeasonStation({ farm, place, index: i, cell, act }) {
  const day = farm.day,
    sky = weather(day),
    phase = season(day);
  const grid = farm[place];
  const [grain, set] = useState('Wheat');
  const target = fasterGlass(sky, phase);
  const id = cell.item;
  const ration = (
    <div className="hs-form">
      <strong>
        Feed store · {farm.hay || 0} hay · {farm.mash || 0} mix
      </strong>
      {livestock[id] && !cell.fed && (
        <div className="hs-row">
          {id !== 'Hen' && (
            <button disabled={!farm.hay} onClick={() => act({ type: 'feedRation', name: 'Hay' })}>
              Feed hay
            </button>
          )}
          <button disabled={!farm.mash} onClick={() => act({ type: 'feedRation', name: 'Mix' })}>
            Feed mix
          </button>
        </div>
      )}
      <Pick
        label="Grain for mix"
        selected={grain}
        options={['Wheat', 'Oat', 'Barley']}
        onChange={set}
      />
      <button
        disabled={!farm.crops[grain] || !farm.crops.Carrot}
        onClick={() => act({ type: 'millFeed', name: grain })}
      >
        Mix 1 {grain.toLowerCase()} and 1 carrot · 3 portions
      </button>
      <small>
        With a brush, shelter and water, mixed feed gives an extra portion at the next rest.
      </small>
    </div>
  );
  if (livestock[id])
    return (
      <details>
        <summary>Stored feed and mixing</summary>
        {ration}
      </details>
    );
  if (id === 'Shelter') {
    const count = Object.values(grid).filter((c) => livestock[c.item] && c.brushed !== day).length;
    return (
      <div className="hs-field-card">
        <button disabled={!count} onClick={() => act({ type: 'brushHerd' })}>
          {count ? 'Groom herd · ' + count : 'Herd groomed today'}
        </button>
        {ration}
      </div>
    );
  }
  if (id === 'Pasture grass')
    return (
      <div className="hs-field-card">
        <small>Cut grass cannot feed nearby animals until tomorrow. Hay keeps for later.</small>
        <button disabled={alreadyCut(farm, place, i)} onClick={() => act({ type: 'dryGrass' })}>
          {alreadyCut(farm, place, i) ? 'Resting until tomorrow' : 'Cut 2 hay'}
        </button>
      </div>
    );
  if (id === 'Irrigation') {
    const beds = wateringBeds(grid, i).filter((c) => c.dressed !== day);
    return (
      <div className="hs-field-card">
        <button
          disabled={cell.cross || !waterReserve(farm)}
          onClick={() => act({ type: 'crossGate' })}
        >
          {cell.cross ? 'Both gates open until morning' : 'Open both gates · 1 stored rain'}
        </button>
        <small>
          Shared rain · {waterReserve(farm)}. Barrels catch one measure on a rainy rest.
        </small>
        <button
          disabled={!beds.length || cell.dressed === day || !farm.compost}
          onClick={() => act({ type: 'fertigate' })}
        >
          Enrich {beds.length} {beds.length === 1 ? 'bed' : 'beds'} · 1 compost
        </button>
        <small>The selected line carries compost once per day.</small>
      </div>
    );
  }
  if (id === 'Rain barrel')
    return (
      <div className="hs-field-card">
        <strong>Stored rain · {cell.charge || 0}/3</strong>
        <p>Each rainy rest adds one. Open a second channel on any field using a stored measure.</p>
      </div>
    );
  if (id === 'Greenhouse') {
    const mode = cell.mode || 'Steady';
    return (
      <div className="hs-field-card">
        <strong>
          {sky} · {mode === target && mode !== 'Steady' ? '3 growth' : '2 growth'}
        </strong>
        <Tabs
          label="Glasshouse setting"
          options={glassModes}
          chosen={mode}
          pick={(name) => act({ type: 'glassMode', name })}
        />
        <p>
          {target === 'Steady' ? 'Two growth today.' : target + ' gives three growth today.'} Vent
          in heat or breeze. Use the blanket in rain or mist and on still winter days.
        </p>
      </div>
    );
  }
  if (id === 'Orchard') {
    if (cell.selected)
      return (
        <small>
          One selected fruit waits for the kitchen or a premium sale. Pick it to restart the tree.
        </small>
      );
    if (cell.output) return null;
    return (
      <div className="hs-field-card">
        <button disabled={cell.thin} onClick={() => act({ type: 'thin' })}>
          {cell.thin ? 'Growing one selected fruit' : 'Thin for one selected fruit'}
        </button>
        <small>Pick for quality. Any extra fruit from the next rest becomes compost.</small>
      </div>
    );
  }
  if (id === 'Hive') {
    const entries = Object.entries(cell.lots || {});
    return (
      <div className="hs-field-card">
        <strong>{honeySeason[phase]} season</strong>
        <p>Choose this nectar and leave its flowers uncut for an extra comb.</p>
        {entries.map(([origin, n]) => (
          <button key={origin} onClick={() => act({ type: 'singleLot', name: origin })}>
            Jar {origin.toLowerCase()} honey × {n}
          </button>
        ))}
      </div>
    );
  }
  return null;
}

function today(farm) {
  const actions = [];
  const bonus = fasterGlass(weather(farm.day), season(farm.day));
  for (const field of activeFields) {
    const grid = farm[field];
    const summary = fieldSummary(farm, field, 'Pests');
    function add(i, label, order) {
      actions.push({ field, i, label, order });
    }
    if (summary.affected.length)
      add(summary.affected[0], 'Clear pests · ' + summary.affected.length, 0);
    const risks = summary.danger.filter((i) => !grid[i].pest);
    if (risks.length) add(risks[0], 'Guard ' + risks.length + ' at risk', 2);
    if (summary.ripe.length) add(summary.ripe[0], 'Pick ' + summary.ripe.length + ' ready', 3);
    const dry = Object.keys(grid).filter(
      (k) => grid[k].crop && !ready(grid[k]) && !growth(farm, +k, field).watered
    );
    if (dry.length) add(+dry[0], 'Water ' + dry.length + ' dry', 1);
    const shelter = Object.keys(grid).find((k) => grid[k].item === 'Shelter');
    const brush = Object.keys(grid).filter(
      (k) => livestock[grid[k].item] && grid[k].brushed !== farm.day
    );
    if (brush.length) add(+(shelter ?? brush[0]), 'Groom ' + brush.length, 4);
    const hungry = Object.keys(grid).filter(
      (k) =>
        livestock[grid[k].item] &&
        !grid[k].fed &&
        (grid[k].item === 'Hen' || !growth(farm, +k, field).graze)
    );
    if (hungry.length) add(+hungry[0], 'Feed ' + hungry.length, 1);
    const hive = Object.keys(grid).find(
      (k) => grid[k].item === 'Hive' && grid[k].brushed !== farm.day && !(grid[k].output >= 4)
    );
    if (hive) add(+hive, 'Tend hive', 6);
    const glass = Object.keys(grid).find(
      (k) => grid[k].item === 'Greenhouse' && grid[k].mode !== bonus
    );
    if (glass && bonus !== 'Steady') add(+glass, bonus + ' for 3 growth', 2);
  }
  return actions.sort((a, b) => a.order - b.order);
}
export function Morning({ farm, place, navigate, enterDoor, harvest }) {
  const [view, choose] = useState('');
  const picked = harvest?.place === place && farm.pickings?.length;
  const open = view === 'Morning round' ? today(farm) : null;
  return (
    <div className="hs-form">
      <div className="hs-row">
        <button onClick={() => navigate(place, 'Rounds')}>Walk the rows</button>
        {['Morning round', 'Harvest basket'].map((label) => (
          <button
            key={label}
            className={picked && label === 'Harvest basket' ? 'hs-primary' : undefined}
            aria-expanded={view === label}
            onClick={() => choose(label === view ? '' : label)}
          >
            {label}
          </button>
        ))}
      </div>
      {open && (
        <div className="hs-field-card hs-round-card">
          <strong>{soilNotes[season(farm.day)]} +1 soil once per crop.</strong>
          {open.length === 0 ? (
            <p>No jobs waiting. Rest for another day.</p>
          ) : (
            open.map(({ field, i, label }) => (
              <button
                key={field + '-' + label}
                onClick={() => {
                  choose('');
                  navigate(field, 'Collect', i);
                }}
              >
                {label} · {plotLabels[field]} {i + 1}
              </button>
            ))
          )}
        </div>
      )}
      {view === 'Harvest basket' && <HarvestBox {...{ farm, navigate, enterDoor }} />}
    </div>
  );
}
