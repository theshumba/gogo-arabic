// A deliberately narrow shelf count. Read the game's own modules, ignoring
// estimates, assets, recordings, bonus options and any files on the owner's save.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

export function sink(canonical, onText) {
  const seen = new Set();
  const counts = new Map();
  function group(label) {
    assert(!counts.has(label));
    const pair = [0, 0];
    counts.set(label, pair);
    function add(row, col) {
      const text = typeof row === 'string' ? row : row?.ar;
      assert(text && /\p{Script=Arabic}/u.test(text), label + ' has no Arabic');
      onText?.(label, text, col);
      for (const sentence of text.split(/[.؟!…\n]+/u)) {
        const clean = canonical(sentence, false)
          .normalize('NFC')
          .replace(/[^\p{Script=Arabic}\s]/gu, ' ')
          .replace(/\s+/gu, ' ')
          .trim();
        if (!clean || seen.has(clean)) continue;
        seen.add(clean);
        pair[col] += clean.split(' ').length;
      }
    }
    return { read: (s) => add(s, 0), model: (s) => add(s, 1) };
  }
  return { group, rows: () => Array.from(counts, ([label, [r, m]]) => [label, r, m]) };
}
export async function countDrafts(root, onText) {
  const source = resolve(root, 'src/revamp');
  const get = (f) => import(pathToFileURL(resolve(source, f + '.js')).href);
  const present = (f) => existsSync(resolve(source, f + '.js'));
  const { canonical } = await get('study/text');
  const { group, rows } = sink(canonical, onText);
  if (present('mumsRoad/stories')) {
    const { stories } = await get('mumsRoad/stories');
    const { script } = await get('mumsRoad/script');
    const { read, model } = group('Mum’s road');
    for (const s of stories) {
      for (const [, line] of s.body) read(line);
      for (let j = 0; j < 6; j++) model(script(s, j)[0]);
    }
    if (present('mumsRoad/accounts/index')) {
      const { accounts } = await get('mumsRoad/accounts/index');
      for (const account of accounts) {
        for (const row of account.body) {
          read(row[1]);
          model(row[6][0]);
        }
      }
    }
  }
  if (present('threeRoads/stories/index')) {
    const { stories } = await get('threeRoads/stories/index');
    const { read, model } = group('Three roads');
    for (const story of stories)
      for (const part of story.parts) {
        for (const [ar] of part.document) read(ar);
        for (const turn of part.talk) read(turn.ar);
        model(part.line[0]);
      }
  }
  if (present('episodes/stories/index')) {
    const { stories } = await get('episodes/stories/index');
    const { read, model } = group('District stories');
    const lamp = present('episodes/lamp') ? await get('episodes/lamp') : null;
    const { turnFor } = lamp ? await get('episodes/text') : {};
    const records = {};
    for (const story of stories) {
      const route = '0'.repeat(story.turns.length);
      records[story.id] = { route, stage: 0 };
      for (const [index, base] of story.turns.entries()) {
        const turn = lamp ? turnFor(story, index, route) : base;
        if (turn.kind === 'line') model(turn.text[0]);
        else read(turn.text[0]);
      }
      if (story.coda) read(story.coda[0]);
    }
    if (lamp) {
      // Pick a single valid path. A recall and an alternative ending
      // must not count a second time even when the prose changes.
      const { isEpisodes, empty } = await get('episodes/archive');
      const journey = { ...empty(), records };
      assert(isEpisodes(journey));
      const post = group('By the lamp');
      for (const { id } of stories) {
        const letter = lamp.message(journey, id);
        const answered = lamp.answer(journey, { facts: { boundManuscript: true } }, id, 0);
        const reply = lamp.message(answered, id).response;
        post.read(letter.heard[0]);
        post.read(letter.question[0]);
        post.read(reply.offer[0]);
        post.read(reply.after[0]);
      }
    }
  }
  if (present('hands/questions')) {
    const { questions } = await get('hands/questions');
    const { lessons } = await get('hands/lessons');
    const { read } = group('Handwriting');
    assert.equal(questions.length, lessons.length);
    for (const [i, lesson] of lessons.entries()) {
      read(questions[i][0]);
      read(lesson.answer);
    }
  }
  {
    const { books } = await get('reading/catalogue');
    const { mainCount } = await get('reading/storage');
    const { read, model } = group('Cases');
    for (const b of books) {
      if (!b.source?.startsWith('CAS-')) continue;
      for (const letter of b.letters.slice(0, mainCount(b))) {
        letter.lines.forEach(read);
        model(letter.report);
      }
    }
  }
  {
    const { books } = await get('evenings/catalogue');
    const { serials } = await get('evenings/tales/serials');
    const { read } = group('Evenings');
    for (const b of books) b.pages.forEach(read);
    for (const nights of Object.values(serials)) {
      assert.equal(nights.length, 24);
      for (const night of nights) night.pages.forEach(read);
    }
  }
  {
    const { writers, incoming } = await get('letters/threads');
    const { read, model } = group('Long letters');
    for (const author of writers)
      for (const s of author.stories) {
        const replies = [];
        for (const turn of s.turns) {
          read(incoming(s, replies));
          model(turn.options[0]);
          replies.push(0);
        }
        read(incoming(s, replies));
      }
  }
  {
    const { titles, openVolume } = await get('bookshelf/volumes');
    const extended = present('bookshelf/long') ? await get('bookshelf/long') : null;
    const { read } = group('Long shelf');
    for (const title of titles) {
      const b = await openVolume(title);
      for (const page of b.pages) if (page.pair) read(page.pair);
      // The longer path interleaves new paragraphs with the short book.
      // Include only new prose, never its overlapping pages or a second subject.
      for (const ch of b.chapters)
        if (extended?.hasReading(b, ch.index)) {
          for (const addition of (await extended.unfold(b, ch.index)).extras) read(addition);
        }
    }
  }
  {
    const { requests } = await get('careers/requests/list');
    const { read, model } = group('At work');
    for (const r of requests) {
      read(r.speech);
      const route = r.paths[0];
      read(route.ask);
      read(route.answer);
      model(route.write);
      read(route.reply);
    }
  }
  {
    const { topics } = await get('conversations/table');
    const { read, model } = group('Conversations');
    for (const t of topics)
      for (const s of t.sides) {
        read(s.voice);
        read(s.clue);
        read(s.meaning);
        model(s.reply);
        read(s.test);
      }
  }
  {
    const { works } = await get('writers/cases');
    const { linesOn } = await get('writers/forms');
    const { read, model } = group('Writing room');
    for (const t of works)
      for (const page of t.pages) {
        read(page.witness);
        linesOn(
          page,
          page.parts.map(() => 0)
        ).forEach(model);
      }
  }
  {
    const { lessons } = await get('inquiry/catalogue');
    const { read, model } = group('Patterns');
    for (const l of lessons) {
      for (const [, ar] of [...l.example, ...l.sort]) read(ar);
      read(l.note[0]);
      for (const [, ar] of l.ink) model(ar);
    }
  }
  if (present('inquiry/docket')) {
    const { docket, readMatter } = await get('inquiry/docket');
    const { read, model } = group('Inquiries');
    for (const c of docket) {
      const book = await readMatter(c.id);
      for (const p of book.parts)
        for (const s of p.sources) {
          s.pages.forEach(read);
          s.ink.forEach(model);
          read(s.echo);
        }
    }
  }
  if (present('inquiry/greenThread')) {
    const { lettersByCase } = await get('inquiry/greenThread');
    const { read } = group('The green thread');
    for (const pair of Object.values(lettersByCase)) read(pair[0]);
  }
  if (present('expedition/baskets/returns')) {
    const { loads } = await get('expedition/baskets/orders');
    const { returns } = await get('expedition/baskets/returns');
    const { read, model } = group('Basket line');
    for (const [i, cluster] of loads.entries()) {
      for (const [j, order] of cluster.entries()) {
        read(order[3]);
        model(returns[i][j][0]);
      }
    }
  }
  if (present('household/scales/notices')) {
    const { notices } = await get('household/scales/notices');
    const { read } = group('Brass scales');
    for (const [, , ar] of Object.values(notices).flat()) read(ar);
  }
  if (present('vault/faults/cabinet')) {
    const { faults } = await get('vault/faults/cabinet');
    const { read } = group('Book of repairs');
    for (const order of faults) read(order);
  }
  if (present('vault/faults/letters')) {
    const { lettersByJob } = await get('vault/faults/letters');
    const { read } = group('Workshop post');
    for (const note of Object.values(lettersByJob)) read(note);
  }
  if (present('vault/glasshouse/calls')) {
    const { gardens } = await get('vault/glasshouse/calls');
    const { read } = group('Glasshouse');
    for (const garden of gardens) for (const message of garden.notes) read(message);
  }
  if (present('beacons/pennant/letters')) {
    const { slips, supper } = await get('beacons/pennant/letters');
    const { read } = group('The borrowed sash');
    for (const slip of slips) read(slip.ar);
    for (const [, request] of supper) read(request);
  }
  if (present('beacons/watch/calls')) {
    const { logs, aids, wrong, kits } = await get('beacons/watch/calls');
    const { read } = group('Harbour Watch');
    for (const l of logs) for (const call of [...l.steps.flat(), ...l.thanks, l.end]) read(call.ar);
    for (const row of [...aids, ...wrong, ...kits.slice(1)]) read(row.ar);
    const { notes } = await get('beacons/watch/after');
    for (const row of notes)
      for (const sentence of [row.need, ...row.items, row.thanks]) read(sentence.ar);
  }
  if (present('expedition/market/year')) {
    const { finds } = await get('expedition/market/secrets');
    const { orders } = await get('expedition/market/requests');
    const { print } = await get('expedition/market/machines');
    const { read } = group('Year market');
    for (const clue of finds) read(clue.ar);
    for (const order of orders.flat())
      for (const line of [order.call, ...order.lines]) read(line.ar);
    for (const [sentence] of print) read(sentence);
  }
  if (existsSync(resolve(source, 'study/paths/Paths.jsx'))) {
    const { visits, places } = await get('study/paths/roads');
    const { post } = await get('study/paths/mail');
    const { read, model } = group('Two paths');
    for (const v of visits) {
      // Either lane can be completed on this journey without erasing the
      // other one. Each sealed note, though, allows only one of two replies.
      read(v.order[0]);
      read(places[v.destination][0]);
      read(v.returnLine[0]);
      model(v.tag.ar);
      read(v.first[0]);
      read(v.second[0]);
      model(v.report[0]);
      read(v.question[0]);
    }
    for (const lane of post) for (const pair of lane) read(pair[0][1]);
  }
  return rows();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = resolve(process.argv[2] || '.');
  const sample = await countDrafts(root);
  const total = (k) => sample.reduce((a, r) => a + r[k], 0);
  console.table(sample);
  console.log('Words in the selected reading and models', total(1), total(2));
}
