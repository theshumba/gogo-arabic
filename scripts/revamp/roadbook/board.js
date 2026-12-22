/* global seafront */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const insert = (id, s) => {
    $(id).textContent = s;
  };
  const fmt = (n) => n.toLocaleString('en-GB');
  const time = (d, short = true) =>
    new Date(d).toLocaleString('en-GB', {
      timeZone: 'Europe/London',
      hour: '2-digit',
      minute: '2-digit',
      ...(!short ? { day: 'numeric', month: 'short' } : {}),
    });
  const local = location.protocol === 'file:';
  const onDisk = window.harbourSnapshot;
  const hash = new URLSearchParams(location.search);
  if (local && hash.has('check') && window.parent !== window) {
    window.parent.postMessage({ key: 'GoGo-progress', data: onDisk }, '*');
    return;
  }
  let current,
    mode = 'game';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let still = reduce.matches;
  let paint,
    pos = 0,
    target = 0,
    prev = 0,
    started = 0,
    ts = 0,
    ongoing = false;
  const cast = $('cast'),
    canvas = document.querySelector('canvas');
  function art() {
    paint = seafront(canvas, cast, still);
    $('crossing').classList.toggle('sail', !still);
    insert('move', still ? 'Play motion' : 'Pause motion');
  }
  function animate(t) {
    if (document.hidden) {
      ongoing = false;
      return;
    }
    if (!started) started = t;
    const elapsed = Math.min(1, (t - started) / Math.max(380, Math.abs(target - prev) * 4600));
    const walking = !still && elapsed < 1 && prev !== target;
    pos = walking ? prev + (target - prev) * elapsed : target;
    if (!walking && still) {
      paint(pos, 1, 0);
      ongoing = false;
      return;
    }
    if (t - ts >= (walking ? 45 : 92) || !ts) {
      ts = t;
      const tick = Math.floor(t / 112);
      paint(
        pos,
        tick,
        walking ? Math.floor((t - started) / (1000 / 15)) % 4 : 0,
        walking && prev > target ? -1 : 1
      );
    }
    requestAnimationFrame(animate);
  }
  function wake() {
    if (ongoing || !paint) return;
    ongoing = true;
    requestAnimationFrame(animate);
  }
  function meter(total, n, label, optional) {
    insert(
      'percent',
      optional || (n === total ? 100 : Math.min(99.9, Math.round((1000 * n) / total) / 10)) + '%'
    );
    insert('value', label);
    const bar = $('art');
    document.title = $('percent').textContent + ' · GoGo Arabic · ' + $('cap').textContent;
    bar.setAttribute('aria-valuemax', total);
    bar.setAttribute('aria-valuenow', n);
    bar.setAttribute('aria-valuetext', label);
    bar.setAttribute('aria-label', $('cap').textContent);
    if (target !== n / total) {
      prev = pos;
      target = n / total;
      started = 0;
    }
    wake();
  }
  function tag(t, label) {
    return '<span class="tag"><i class="dot ' + t + '" aria-hidden="true"></i>' + label + '</span>';
  }
  const labels = { P: 'Published', B: 'Ready here', W: 'Still open' };
  const legend =
    '<div class="legendKey">' +
    Object.keys(labels)
      .map((k) => tag(k, labels[k]))
      .join('') +
    '</div>';
  function group(name, total, n, live, detail) {
    return (
      '<details><summary><div class="line"><span class="label">' +
      name +
      '</span><span class="number">' +
      fmt(n) +
      ' / ' +
      fmt(total) +
      '</span></div><div class="track"><i class="B" style="width:' +
      (n / total) * 100 +
      '%"></i><i class="P" style="width:' +
      (live / total) * 100 +
      '%"></i></div></summary>' +
      detail +
      '</details>'
    );
  }
  const esc = (s) =>
    String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  function shelf(d, expanded) {
    if (!d.inventory || d.inventory[0] !== d.release) return '';
    const rows = d.inventory.slice(1);
    if (!rows.length || rows.some(([, a, b]) => ![a, b].every(Number.isSafeInteger))) return '';
    const total = (k) => fmt(rows.reduce((t, row) => t + row[k], 0));
    const t = (key, label) =>
      '<div><strong>' + total(key) + '</strong><span>' + label + '</span></div>';
    return (
      '<section class="shelf" aria-label="Selected Arabic words"><span class="eyebrow">In the published game · ' +
      esc(d.release) +
      '</span>' +
      '<div class="shelf-counts">' +
      t(1, 'words of reading') +
      t(2, 'words in model replies') +
      '</div>' +
      '<details id="shelf-ledger"' +
      (expanded ? ' open' : '') +
      '><summary><span class="label">See the count by room</span></summary>' +
      '<table><thead><tr><th scope="col">Room</th><th scope="col">Reading</th><th scope="col">Replies</th></tr></thead><tbody>' +
      rows
        .map(
          ([k, r, m]) =>
            '<tr><th scope="row">' +
            esc(k) +
            '</th><td>' +
            fmt(r) +
            '</td><td>' +
            (m ? fmt(m) : '0') +
            '</td></tr>'
        )
        .join('') +
      '</tbody></table><p>This counts selected Arabic passages and model answers in the released copy. We follow one choice at a fork, skip bonus pages and count a repeated sentence once. A zero means that kind of text was left out of the count. Your own writing stays private.</p></details></section>'
    );
  }
  let openCabinet = false,
    selectedShelf = 5;
  const shelfName = (r) => (r.grade ? 'Grade ' + r.grade : 'Circles');
  const totalSpines = (rows, k) => rows.reduce((sum, r) => sum + k(r), 0);
  function library(rows) {
    if (!Array.isArray(rows) || rows.length !== 8) return '';
    const total = totalSpines(rows, (r) => r.per * r.sizes.length);
    const complete = totalSpines(rows, (r) => r.ready);
    const extra = totalSpines(rows, (r) => r.extended);
    const gap = totalSpines(rows, (r) => r.gap);
    return (
      '<section class="cupboard" aria-labelledby="lengthTitle"><div class="cabinet-top">' +
      '<div><span class="eyebrow" id="lengthTitle">The long shelf · On this Mac</span><div class="fullCount"><b>' +
      fmt(complete) +
      '</b> of ' +
      fmt(total) +
      ' sittings at planned length</div></div>' +
      '<button id="seeShelves" type="button" aria-controls="insideShelf" aria-expanded="' +
      openCabinet +
      '">' +
      (openCabinet ? 'Fold shelves' : 'See by grade') +
      '</button></div>' +
      '<div class="book-strip" role="progressbar" aria-label="Sittings at the proposed length" aria-valuemin="0" aria-valuemax="' +
      total +
      '" aria-valuenow="' +
      complete +
      '"><i style="width:' +
      (complete / total) * 100 +
      '%"></i></div>' +
      '<div id="insideShelf"' +
      (openCabinet ? '' : ' hidden') +
      '><div class="cabinet-grid"><div class="bindings" role="group" aria-label="Choose a shelf">' +
      rows
        .map((r, i) => {
          const book = (n, j) => {
            const height = 14 + ((j * 11 + i * 7) % 8);
            const state = n < 0 ? 'empty' : n >= r.per ? 'complete' : n === 0 ? 'short' : 'part';
            return (
              '<i class="spine ' +
              state +
              '" style="--book-height:' +
              height +
              'px;--progress:' +
              Math.max(0, Math.min(100, (n / r.per) * 100)) +
              '%"></i>'
            );
          };
          return (
            '<button type="button" data-level="' +
            i +
            '" aria-pressed="' +
            (selectedShelf === i) +
            '" aria-controls="ribbonReading">' +
            '<span>' +
            shelfName(r) +
            '</span><span class="miniShelf" aria-hidden="true">' +
            r.sizes.map(book).join('') +
            '</span><span class="ribbon-count">' +
            fmt(r.ready) +
            ' / ' +
            fmt(r.per * r.sizes.length) +
            '</span></button>'
          );
        })
        .join('') +
      '</div><div class="ribbonNotes"><div id="ribbonReading" aria-live="polite"></div>' +
      '<p>Each spine is a book or circle. Mint means every sitting reaches its target. The gold stripe marks a shorter edition. Empty outlines are still to come.</p></div></div>' +
      '<p class="paper-note">' +
      fmt(extra) +
      ' longer chapters so far. Shared pages count once. The remaining sittings need ' +
      fmt(gap) +
      ' more Arabic words to reach their planned lengths. The twelve classical works and teacher review are separate.</p></div></section>'
    );
  }
  function openShelves(rows) {
    const button = $('seeShelves');
    if (!button) return;
    const details = () => {
      const r = rows[selectedShelf],
        target = r.sizes.length * r.per,
        many = r.sizes.filter((n) => n >= 0).length;
      $('ribbonReading').innerHTML =
        '<span class="eyebrow">' +
        shelfName(r) +
        ' · ' +
        fmt(r.target) +
        ' words per sitting</span><b>' +
        fmt(r.ready) +
        ' of ' +
        fmt(target) +
        '</b>' +
        '<p>' +
        many +
        ' of ' +
        r.sizes.length +
        ' ' +
        (r.grade ? 'books' : 'circles') +
        ' have a playable edition. ' +
        (r.ready === target
          ? 'Every sitting reaches the proposed length.'
          : fmt(target - r.ready) + ' sittings still need writing or expansion.') +
        '</p>' +
        (r.added
          ? '<p>Longer readings add ' +
            fmt(r.added) +
            ' words across ' +
            fmt(r.extended) +
            ' chapters.</p>'
          : '') +
        (r.gap ? '<p class="ribbon-gap">' + fmt(r.gap) + ' words to reach this plan.</p>' : '');
      for (const b of $('insideShelf').querySelectorAll('[data-level]'))
        b.setAttribute('aria-pressed', Number(b.dataset.level) === selectedShelf);
    };
    button.addEventListener('click', () => {
      openCabinet = !openCabinet;
      button.setAttribute('aria-expanded', openCabinet);
      button.textContent = openCabinet ? 'Fold shelves' : 'See by grade';
      $('insideShelf').hidden = !openCabinet;
    });
    for (const b of $('insideShelf').querySelectorAll('[data-level]'))
      b.addEventListener('click', () => {
        selectedShelf = Number(b.dataset.level);
        details();
      });
    details();
  }
  function refresh() {
    if (!current) return;
    const { steps, writing, estimates } = current;
    const plan = globalThis.harbourForecast(current);
    $('draftMeter').hidden = mode !== 'game' || !plan || !plan.count;
    if (plan && plan.count) {
      const total = writing.reduce((n, row) => n + row[3], 0) - 12;
      const ready = total - plan.count;
      const track = $('deskTrack');
      const label = fmt(ready) + ' of ' + fmt(total);
      insert('deskLeft', fmt(plan.count) + ' left');
      track.setAttribute('aria-valuemax', total);
      track.setAttribute('aria-valuenow', ready);
      track.setAttribute('aria-valuetext', label + ' original drafts');
      track.firstElementChild.style.width = (ready / total) * 100 + '%';
      insert('deskTime', 'Est. ' + forecastRange(plan.low, plan.high, true));
    }
    const content = $('content');
    const open = Array.from(content.querySelectorAll('details')).map((d) => d.open);
    let total = 0,
      n = 0,
      live = 0,
      inner = '';
    if (mode === 'time') {
      insert('cap', 'Arabic hours');
      insert('heading', 'One complete journey');
      const passed = steps
        .at(-1)[1]
        .slice(4, 7)
        .map((s) => s[0] === 'P' || s[0] === 'B');
      const count = passed.filter(Boolean).length;
      meter(3, count, count + ' of 3 routes confirmed', count ? '' : 'Open');
      insert('legend', 'A route needs 2,200 active hours on one save. Playing quietly counts too.');
      content.innerHTML =
        shelf(current, $('shelf-ledger')?.open) +
        '<p class="note">The hours below come from the original writing plan. We still need actual learners to time the three journeys. Word counts alone cannot tell us how long they take.</p><table id="hours-table"><thead><tr><th>Journey</th><th>On paper</th><th>2,200 hours in play</th></tr></thead><tbody>' +
        estimates
          .map(
            ([k, s], i) =>
              '<tr><td>' +
              esc(k) +
              '</td><td>' +
              fmt(Math.round(s / 3600)) +
              ' h</td><td>' +
              (passed[i] ? 'Confirmed' : 'Unverified') +
              '</td></tr>'
          )
          .join('') +
        '</tbody></table><p class="note">Each journey still needs evidence for all 2,200 hours. Only active reading, writing, speaking and listening count. Overlapping speech and text count once. Walking, waiting, repeat attempts and alternative endings add no time.</p>';
      return;
    }
    if (mode === 'game') {
      for (const [name, items] of steps) {
        const pub = items.filter((s) => s[0] === 'P').length;
        const done = pub + items.filter((s) => s[0] === 'B').length;
        live += pub;
        n += done;
        total += items.length;
        inner += group(
          esc(name),
          items.length,
          done,
          pub,
          '<ul>' +
            items
              .map(
                (s) =>
                  '<li><i class="dot ' +
                  s[0] +
                  '" role="img" aria-label="' +
                  labels[s[0]] +
                  '"></i>' +
                  esc(s.slice(2)) +
                  '</li>'
              )
              .join('') +
            '</ul>'
        );
      }
      insert('cap', 'Whole game · milestones');
      insert('heading', 'The road to release');
      meter(total, n, n + ' of ' + total + ' built');
      insert('legend', total - n + ' milestones left. Each counts once, however long it takes.');
    } else {
      for (const [k, pub, done, count, details] of writing) {
        total += count;
        live += pub;
        n += done;
        inner += group(
          esc(k),
          count,
          done,
          pub,
          '<p>' +
            fmt(pub) +
            ' published · ' +
            fmt(done - pub) +
            ' ready here · ' +
            fmt(count - done) +
            ' still open</p><p>' +
            esc(details) +
            '</p>'
        );
      }
      insert('cap', 'The nine writing lists');
      insert('heading', 'Stories taking shape');
      meter(total, n, fmt(n) + ' of ' + fmt(total) + ' adapted');
      insert(
        'legend',
        fmt(total - n) +
          ' subjects left. These are playable drafts. A book and a letter each count once.'
      );
    }
    content.innerHTML =
      '<div class="spread">' +
      legend +
      '<p>' +
      fmt(live) +
      ' published · ' +
      fmt(n - live) +
      ' ready here · ' +
      fmt(total - n) +
      ' still open</p></div>' +
      (mode === 'stories' ? library(current.lengths) : '') +
      '<div class="groups">' +
      inner +
      '</div>';
    if (mode === 'stories') openShelves(current.lengths);
    content.querySelectorAll('details').forEach((d, i) => {
      d.open = !!open[i];
    });
  }
  function waiting(minutes) {
    if (minutes < 60) return Math.max(1, minutes) + ' min';
    const h = Math.floor(minutes / 60),
      m = minutes % 60;
    return h + 'h' + (m ? ' ' + m + 'm' : '');
  }
  function countdown(text) {
    insert('when', text);
    insert('pocketTime', text);
  }
  function dates() {
    if (!current) return;
    const d = Date.now(),
      stamp = Date.parse(current.stamp),
      same =
        Math.abs(d - stamp) < 86400000 &&
        time(d, false).slice(0, 6) === time(stamp, false).slice(0, 6);
    const stale = d - stamp > 45 * 60 * 1000;
    insert('fresh', (same && !stale ? 'Updated ' : 'As of ') + time(stamp, same));
    insert('pocketFresh', $('fresh').textContent + ' UK');
    if (!current.next?.length) {
      countdown('To be set');
      insert('window', 'The latest release is available below.');
      return;
    }
    const [lo, hi] = current.next.map(Date.parse);
    const min = (x) => Math.ceil((x - d) / 60000);
    const oneDay = time(lo, false).slice(0, 6) === time(hi, false).slice(0, 6);
    const range = time(lo, false) + ' to ' + time(hi, oneDay);
    if (stale && d <= hi) {
      countdown('Awaiting news');
      insert(
        'window',
        'Last estimate · ' +
          range +
          '. No new checkpoint for ' +
          waiting(Math.floor((d - stamp) / 60000)) +
          '.'
      );
    } else if (d > hi) {
      countdown('Estimate passed');
      insert('window', 'Last target was ' + range + '. Waiting for a new checkpoint.');
    } else {
      countdown(
        d >= lo
          ? 'Within ' + waiting(min(hi))
          : min(lo) > 1440
            ? 'About ' + Math.ceil(min(hi) / 1440) + ' days'
            : min(hi) < 60
              ? min(lo) + ' to ' + min(hi) + ' min'
              : waiting(min(lo)) + ' to ' + waiting(min(hi))
      );
      insert('window', 'Rough target · ' + range);
    }
  }
  function arrivals(d) {
    const previous = d.trail || [];
    $('lookBack').hidden = !previous.length;
    const sum = (j) => d.writing.reduce((a, r) => a + r[j], 0);
    const scores = d.steps.flatMap((x) => x[1]).filter((s) => s[0] !== 'W').length;
    const rows = [[d.stamp, d.release, d.headline, d.note, scores, sum(2), sum(1)], ...previous];
    $('arrivals').innerHTML = rows
      .map(([stamp, rev, title, copy, milestones, drafts, live], i) => {
        const prior = rows[i + 1];
        const changes = [];
        const add = (num, word) => {
          if (num > 0) changes.push(fmt(num) + ' ' + word + (num === 1 ? '' : 's'));
        };
        if (prior) {
          if (rev !== prior[1]) changes.push('Published ' + esc(rev));
          add(milestones - prior[4], 'game milestone');
          add(drafts - prior[5], 'new draft');
          if (live > prior[6]) changes.push(fmt(live - prior[6]) + ' added to play');
        }
        const tally = changes.length
          ? changes.join(' · ')
          : fmt(drafts) + ' drafts · ' + fmt(milestones) + ' milestones';
        return (
          '<li><time>' +
          time(stamp, false) +
          '</time><div><strong>' +
          esc(title) +
          '</strong><p>' +
          esc(copy) +
          '</p><small>' +
          tally +
          '</small></div></li>'
        );
      })
      .join('');
  }
  function forecastRange(a, b, short = false) {
    if (!b) return 'Ready';
    if (a < 60) return a + ' to ' + b + ' min';
    return Math.floor(a / 60) + ' to ' + Math.ceil(b / 60) + (short ? ' hr' : ' working hours');
  }
  function showForecast(d) {
    const view = globalThis.harbourForecast(d);
    $('forecast').hidden = !view;
    if (!view) return;
    const { lanes, low, high, count, classics } = view;
    const range = forecastRange;
    insert('draftHours', range(low, high));
    insert(
      'teamEstimate',
      view.writers === 1
        ? 'One writer works through these lists. We add the time for all unfinished drafts.'
        : 'Each list has a writer. The longest list in hours sets the range.'
    );
    insert(
      'workLeft',
      (count
        ? count +
          (count === 1 ? ' draft left' : ' drafts left') +
          (view.writers === 1
            ? ' for one writer. Breaks and work on longer editions are extra.'
            : ' across four parallel lists.')
        : 'All the original subjects have a playable draft.') +
        (classics
          ? ' ' +
            classics +
            (classics === 1 ? ' classical text needs' : ' classical texts need') +
            ' a suitable edition and review, outside this estimate.'
          : '')
    );
    $('desks').innerHTML = lanes
      .map(({ queue, low: a, high: b }) => {
        const label = queue
          .map(([name, n]) => '<span class="deskJob">' + name + ' · <b>' + n + '</b></span>')
          .join(' / ');
        const unit = 100 / (high || 1);
        return (
          '<li><div>' +
          label +
          '</div><span>' +
          range(a, b, true) +
          '</span>' +
          '<div class="allowance" aria-hidden="true"><i style="width:' +
          unit * a +
          '%"></i><i style="width:' +
          unit * (b - a) +
          '%"></i></div></li>'
        );
      })
      .join('');
    $('assumptions').innerHTML = lanes
      .flatMap((row) => row.queue)
      .map(([name, , a, b]) => '<li>' + name + ' · ' + a + ' to ' + b + ' min</li>')
      .join('');
    $('showRates').hidden = !count;
    if (!count) $('rates').hidden = true;
  }
  $('showRates').onclick = () => {
    $('rates').hidden = !$('rates').hidden;
    $('showRates').setAttribute('aria-expanded', String(!$('rates').hidden));
    insert('showRates', $('rates').hidden ? 'How we estimate' : 'Hide estimates');
  };
  function beyond(d) {
    showForecast(d);
    const sum = (i) => d.writing.reduce((a, row) => a + row[i], 0);
    const open = d.steps
      .map(([k, rows]) => [k, rows.filter((s) => s[0] === 'W')])
      .filter(([, rows]) => rows.length);
    const total = open.reduce((a, [, rows]) => a + rows.length, 0);
    const queued = sum(2) - sum(1);
    const waiting = sum(3) - sum(2);
    const count = (n, noun) => fmt(n) + ' ' + noun + (n === 1 ? '' : 's');
    insert('pending', count(total, 'milestone') + ' left');
    insert(
      'balance',
      waiting
        ? count(waiting, 'writing subject') +
            (waiting === 1 ? ' still needs' : ' still need') +
            ' a playable draft.'
        : 'Every writing subject has a playable draft.'
    );
    if (queued)
      $('balance').append(
        ' ' +
          count(queued, 'draft') +
          (queued === 1 ? ' is' : ' are') +
          ' on this Mac waiting for publication.'
      );
    // Writing subjects can be drafted long before a milestone is finished.
    const drafted = new Map(
      [
        [0, 6, 0],
        [2, 1, 2],
        [2, 3, 4],
        [2, 7, 8],
      ].map(([world, step, i]) => [d.steps[world][1][step], d.writing[i]])
    );
    const item = (s) => {
      const row = drafted.get(s);
      const tail = row ? '<span> · ' + fmt(row[3] - row[2]) + ' left to adapt</span>' : '';
      return '<li>' + esc(s.slice(2)) + tail + '</li>';
    };
    $('stillOpen').innerHTML = open
      .map(
        ([name, rows]) =>
          '<section><h3>' + esc(name) + '</h3><ul>' + rows.map(item).join('') + '</ul></section>'
      )
      .join('');
  }
  // Once a copy is packed, later chapters wait for the following boat.
  // Only the published inventory can move the last marker to Live.
  function departure(d) {
    const sailing = d.boat?.base === d.release ? d.boat : null;
    const steps = d.steps
      .flatMap((row) => row[1])
      .filter((s) => s[0] === 'B')
      .map((s) => s.slice(2));
    const features = sailing?.features || steps;
    const amounts = d.writing.map((r, i) => Math.max(0, (sailing?.counts[i] ?? r[2]) - r[1]));
    const count = amounts.reduce((a, b) => a + b, 0);
    const after = d.writing.reduce((a, r) => a + r[2] - r[1], 0) - count;
    const stage = sailing?.stage ?? (count || features.length ? 0 : 3);
    const noun = (n, label) => fmt(n) + ' ' + label + (n === 1 ? '' : 's');
    const labels = ['Loading here', 'Packed on this Mac', 'Travelling to the site', 'Live now'];
    const descriptions = [
      'These additions are playable on this Mac. The next build can still change.',
      'This copy has been set aside for the next release. Anything finished later stays on the pier.',
      'The copy has been sent. The public tally changes once it opens from the site and works offline.',
      'The latest copy is live. This board will fill up when the next additions are ready.',
    ];
    insert('travelStatus', labels[stage]);
    const cross = $('crossing');
    cross.style.setProperty('--dock', stage * 25 + 12.5 + '%');
    cross.classList.toggle('sail', !still);
    [...$('stations').children].forEach((li, i) => {
      li.classList.toggle('passed', i < stage);
      if (i === stage) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    insert('manifest', (count ? noun(count, 'new draft') + '. ' : '') + descriptions[stage]);
    $('cargo').innerHTML = d.writing
      .map(([k], i) =>
        amounts[i] ? '<li><span>' + esc(k) + '</span><b>+' + fmt(amounts[i]) + '</b></li>' : ''
      )
      .join('');
    const names = new Map([
      [
        d.steps[1][1][5].slice(2),
        'Two paths in all eight worlds · Parcel rounds and the Witness book',
      ],
      [d.steps[0][1][6].slice(2), 'All 182 subjects from the first story list'],
      [d.steps[0][1][7].slice(2), 'Letters home that remember what you did along the way'],
      [d.steps[2][1][1].slice(2), 'All 216 evenings and 48 serials'],
      [d.steps[2][1][3].slice(2), 'The complete shelf of 176 books and circles'],
      [d.steps[2][1][7].slice(2), 'All 192 language puzzles, hearings and inquiries'],
    ]);
    $('onBoard').innerHTML = features.map((s) => '<p>' + esc(names.get(s) || s) + '</p>').join('');
    insert('docked', 'Last arrival · ' + d.release);
    insert(
      'ashore',
      after > 0
        ? noun(after, 'later draft') + (after === 1 ? ' is' : ' are') + ' waiting for another trip.'
        : ''
    );
    insert('lookOut', $('crossing').hidden ? 'Departure board' : 'Close board');
  }
  const boards = [
    ['lookOut', 'crossing', 'leavePier', 'Departure board', 'Close board'],
    ['lookAhead', 'horizon', 'foldUp', 'What’s left?', 'Close list'],
    ['lookBack', 'harbour', 'rollUp', 'Open harbour log', 'Close harbour log'],
  ];
  function drawer(active) {
    for (const [button, panel, , open, close] of boards) {
      const visible = panel === active;
      $(panel).hidden = !visible;
      $(button).setAttribute('aria-expanded', String(visible));
      insert(button, visible ? close : open);
    }
    if (!active) return;
    $(active).focus({ preventScroll: true });
    $(active).scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' });
  }
  for (const [button, panel, fold] of boards) {
    const shut = () => {
      drawer(null);
      $(button).focus();
    };
    $(button).onclick = () => ($(panel).hidden ? drawer(panel) : shut());
    $(fold).onclick = shut;
    $(panel).addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        shut();
      }
    });
  }
  function lights(batch) {
    const box = $('batch');
    box.hidden = true;
    if (!Array.isArray(batch)) return;
    const [title, done, total, step] = batch;
    if (
      !title ||
      ![done, total, step].every(Number.isSafeInteger) ||
      step < 1 ||
      total < 1 ||
      done < 0 ||
      done > total ||
      total % step ||
      total / step > 20
    )
      return;
    const text = title + ' · ' + fmt(done) + ' of ' + fmt(total) + ' built';
    box.setAttribute('role', 'progressbar');
    box.setAttribute('aria-label', title);
    box.setAttribute('aria-valuemin', 0);
    box.setAttribute('aria-valuemax', total);
    box.setAttribute('aria-valuenow', done);
    box.setAttribute('aria-valuetext', text);
    const rope = $('lanterns');
    rope.replaceChildren();
    for (let i = 0; i < total; i += step) {
      const lamp = document.createElement('i');
      if (done >= i + step) lamp.className = 'lit';
      else if (done > i) lamp.className = 'wick';
      rope.appendChild(lamp);
    }
    insert('batchLine', text);
    box.hidden = false;
  }
  function present(d, manual = false) {
    if (
      !d?.stamp ||
      !Array.isArray(d.steps) ||
      !Array.isArray(d.writing) ||
      !/^[0-9a-f]{8}$/.test(d.release)
    )
      return;
    if (!current || Date.parse(d.stamp) > Date.parse(current.stamp)) {
      current = d;
      insert('now', d.headline);
      insert('pocketTitle', d.headline);
      insert('note', d.note);
      insert('recent', d.recent);
      lights(d.batch);
      arrivals(d);
      beyond(d);
      departure(d);
      insert('version', 'Published · ' + d.release);
      $('play').href = 'https://theshumba.github.io/gogo-arabic/play/?v=' + d.release + '&quiet';
      refresh();
    }
    dates();
    insert('status', manual ? 'Showing the latest saved checkpoint.' : '');
  }
  let probe;
  // The standalone copy checks its own saved version, even with the game closed.
  // It reads only its embedded record. No request goes out to a remote server.
  async function sync(manual = false) {
    if (document.hidden && !manual) return;
    if (local) {
      if (probe) return;
      const frame = document.createElement('iframe');
      frame.hidden = true;
      frame.setAttribute('aria-hidden', 'true');
      frame.tabIndex = -1;
      const stop = () => {
        frame.remove();
        probe = null;
        window.removeEventListener('message', accept);
      };
      const timeout = setTimeout(() => {
        stop();
        if (manual) location.reload();
      }, 6000);
      function accept(e) {
        if (e.source !== frame.contentWindow || e.data?.key !== 'GoGo-progress') return;
        clearTimeout(timeout);
        stop();
        present(e.data.data, manual);
      }
      window.addEventListener('message', accept);
      const url = new URL(location.href);
      url.searchParams.set('check', String(Date.now()));
      probe = frame;
      frame.src = url.toString();
      document.body.append(frame);
      return;
    }
    try {
      const reply = await fetch('./progress.json', { cache: 'no-store' });
      if (!reply.ok) throw Error();
      present(await reply.json(), manual);
    } catch {
      insert('status', 'Local build unavailable. The Desktop copy keeps the last update.');
    }
  }
  document.querySelectorAll('[data-mode]').forEach((b) =>
    b.addEventListener('click', () => {
      if (mode === b.dataset.mode) return;
      mode = b.dataset.mode;
      document
        .querySelectorAll('[data-mode]')
        .forEach((el) => el.setAttribute('aria-pressed', el === b));
      $('content').replaceChildren();
      refresh();
      if ($('art').getBoundingClientRect().top < 0)
        $('art').scrollIntoView({ block: 'center', behavior: still ? 'instant' : 'smooth' });
    })
  );
  function pocket(enabled) {
    document.body.classList.toggle('pocket', enabled);
    $('pocketNews').hidden = !enabled;
    $('pocket').setAttribute('aria-pressed', String(enabled));
    insert('pocket', enabled ? 'Full view' : 'Pocket view');
    if (enabled && mode !== 'game') document.querySelector('[data-mode="game"]').click();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  $('pocket').onclick = () => pocket(!document.body.classList.contains('pocket'));
  pocket(hash.get('pocket') === '1');
  $('move').onclick = () => {
    still = !still;
    art();
    wake();
  };
  $('sync').onclick = () => sync(true);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      dates();
      sync();
      wake();
    }
  });
  cast.onload = () => {
    if (still) paint(target, 1, 0);
  };
  art();
  if (onDisk) present(onDisk);
  else sync();
  setInterval(() => {
    if (!document.hidden) dates();
  }, 15000);
  setInterval(() => sync(false), 45000);
})();
