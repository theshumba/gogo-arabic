import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
import { NATIVE_WORDS } from '../src/data/oasis/roadCurriculum.js';
import { CAMPAIGN_WORLDS } from '../src/data/oasis/campaignJourney.js';
import { NATIVE_TRIALS, NATIVE_TRIAL_MOMENTS } from '../src/data/oasis/districtTrials.js';
import { POST_STORY_DESTINATIONS } from '../src/data/oasis/postStoryCompletePreviewPlaces.js';
import { PHRASES } from '../experiments/five/shared/data.js';
import { COASTAL_BOATYARD_AUDIO_REUSES } from '../src/data/oasis/coastalBoatyardAudio.js';
import { freshGardenOfHarmony, gardenOfHarmonyConversation, GARDEN_OF_HARMONY_PHASES, GARDEN_OF_HARMONY_RETURN_PHASES } from '../src/data/oasis/gardenOfHarmonyState.js';
import { gardenOfHarmonyTarget } from '../src/data/oasis/gardenOfHarmonyScene.js';
import { gardenOfHarmonyObjective } from '../src/data/oasis/gardenOfHarmonyObjectives.js';
import { GARDEN_OF_HARMONY_WORD_IDS } from '../src/data/oasis/gardenOfHarmonyWords.js';
import { GARDEN_OF_HARMONY_READINGS } from '../src/data/oasis/gardenOfHarmonyContent.js';
import { CONTINUING_LIFE_PATHS } from '../src/data/oasis/continuingLifeLines.js';
import { CONTINUING_LIFE_TALK_WORDS } from '../src/data/oasis/continuingLifeCurriculum.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => fs.readFile(path.join(root, name), 'utf8');
const json = async name => JSON.parse(await read(name));
const clean = value => typeof value === 'string' ? value.replaceAll('\u2014', ',').trim() : null;
const sources = [], definitions = new Map(), lineDefinitions = new Map();
const maps = OPENING_PLACEMENTS.maps;
const worldId = district => district.split(':')[0];
const worldOrder = [...CAMPAIGN_WORLDS.map(w => ({ id: w.id, name: w.name })), ...POST_STORY_DESTINATIONS.map(d => ({ id: worldId(d.id), name: d.label }))];
const worlds = new Map(worldOrder.map((w, order) => [w.id, {
  schemaVersion: 1, ...w, order, status: 'partial', review: 'native-pending',
  source: order < CAMPAIGN_WORLDS.length ? 'src/data/oasis/campaignJourney.js#CAMPAIGN_WORLDS' : 'src/data/oasis/postStoryCompletePreviewPlaces.js#POST_STORY_DESTINATIONS',
  initialFlags: [], unplacedStoryEffects: [], travel: POST_STORY_DESTINATIONS.map(d => ({ to: d.arrival.map, kind: 'travel-menu', conditions: 'postStoryAllowed(root, destination, demo)', source: 'src/data/oasis/postStoryCompletePreviewRuntime.js#postStoryTravelEntries' })), places: [], unassignedWords: [], unassignedLines: [],
  gaps: ['Dynamic dialogue branches and story effects are not exhaustively extracted.', 'Legacy RPG dialogue and vocabulary outside the native campaign are not yet catalogued.'],
}]));
const places = new Map();
for (const map of Object.values(maps)) {
  const world = worldId(map.districtId);
  if (!worlds.has(world)) throw Error('World has no source order: ' + world);
  const place = { id: map.id, name: clean(map.name), nameArabic: null, world, district: map.districtId,
    purpose: null, connections: [], people: [], things: [], words: [], story: [], trial: null,
    review: 'native-pending', sources: ['src/data/opening/placements.js#maps.' + map.id],
    gaps: ['Arabic place name is not supplied by the compiled place.'],
  };
  for (const thing of map.interactions || []) {
    if (thing.warp?.to) place.connections.push({ id: thing.id, to: thing.warp.to, kind: thing.kind,
      requires: [...new Set([...(thing.requires || []), ...(thing.gate ? [thing.gate === 'gotErrand' ? 'errand' : thing.gate] : [])])],
      ...(thing.gate === 'gotErrand' ? { sourceGate: 'gotErrand', gateSource: 'src/game/scenes/OpeningScene.js#interact' } : {}),
      conditions: Object.fromEntries(Object.entries(thing).filter(([key]) => key.startsWith('requires') && key !== 'requires')),
    });
    if (!['door', 'exit'].includes(thing.kind)) place.things.push({ id: thing.id, description: clean(thing.look),
      words: [...new Set([thing.word, thing.teach].filter(id => typeof id === 'string'))],
      activity: thing.activity || null,
    });
  }
  for (const person of map.people || []) place.people.push({ id: person.id, name: clean(person.name) || person.id,
    role: person.role || person.activity || null, wants: null, lines: [], sources: [...place.sources],
  });
  places.set(place.id, place);
  worlds.get(world).places.push(place);
}

function remember(bank, id, row, source) {
  if (!row || typeof row.ar !== 'string') return;
  const values = bank.get(id) || [];
  const prior = values.find(v => v.ar === row.ar && v.tr === row.tr && v.en === row.en);
  if (prior) prior.sources.push(source);
  else values.push({ ...row, sources: [source] });
  bank.set(id, values);
}
for (const [id, row] of Object.entries(NATIVE_WORDS)) remember(definitions, id, row, 'src/data/oasis/roadCurriculum.js#NATIVE_WORDS.' + id);
for (const [id, row] of Object.entries(PHRASES)) {
  remember(lineDefinitions, id, row, 'experiments/five/shared/data.js#PHRASES.' + id);
  remember(definitions, id, row, 'experiments/five/shared/data.js#PHRASES.' + id);
}

// Load only the existing data modules that export language or study declarations.
// No renderers, generators, tests or scripts are executed.
for (const name of (await fs.readdir(path.join(root, 'src/data/oasis'))).sort()) {
  if (!name.endsWith('.js') || name.endsWith('.test.js')) continue;
  const file = 'src/data/oasis/' + name, text = await read(file);
  if (!/export\s+(?:(?:const|let)\s+\w*(?:LINES|CONVERSATIONS|STUDY|DIALOGUE|WORDS)\b|(?:const|function)\s+\w+Conversation\b|\{[^}]*LINES)/.test(text)) continue;
  const module = await import(pathToFileURL(path.join(root, file)));
  const stem = name.replace(/(?:Curriculum|Lines|Words|Teaching|Dialogue|Content|State)\.js$/, '').replace(/\.js$/, '');
  const source = { file, text, module, stem, maps: new Set(), declarations: [module] };
  const workFile = 'src/data/oasis/' + stem + 'Work.js';
  if (existsSync(path.join(root, workFile))) source.declarations.push(await import(pathToFileURL(path.join(root, workFile))));
  const placesFile = 'src/data/oasis/' + stem + 'Places.js';
  if (existsSync(path.join(root, placesFile))) {
    const declarations = await import(pathToFileURL(path.join(root, placesFile)));
    source.declarations.push(declarations);
    for (const [key, value] of Object.entries(declarations)) if (key.endsWith('_SPACES') && value) {
      for (const id of Object.keys(value)) if (places.has(id)) source.maps.add(id);
    }
  }
  for (const [key, value] of Object.entries(module)) {
    if (!value || typeof value !== 'object') continue;
    if (/(?:WORDS|LINES|PHRASES)$/.test(key)) for (const [id, row] of Object.entries(value)) {
      remember(key.endsWith('WORDS') ? definitions : lineDefinitions, id, row, file + '#' + key + '.' + id);
    }
    if (key.endsWith('_STUDY')) for (const id of Object.keys(value)) if (places.has(id)) source.maps.add(id);
  }
  sources.push(source);
}

// Match the registry precedence in openingAudio.js without importing browser code.
const audioManifest = {};
for (const name of ['additionalAudioModels', 'audioModels', 'mountainHealerAudioModels', 'mountainHearthAudioModels', 'mountainWeatherAudioModels', 'mountainShelterAudioModels', 'mountainPassAudioModels', 'coastalArrivalAudioModels', 'coastalBoatyardAudioModels', 'coastalPlayerIntegrationAudioModels']) {
  Object.assign(audioManifest, await json('src/data/opening/' + name + '.json'));
}
const postStoryAudio = await json('src/data/opening/postStoryCompletePreviewAudio.json');
const v4 = await json('src/data/opening/elevenV4Audio.json');
const generatedReplacement = target => v4.clips[v4.replacements[target]] || null;
const audioByWorld = new Map();
for (const w of worlds.keys()) {
  const destination = POST_STORY_DESTINATIONS.find(d => worldId(d.id) === w)?.key;
  audioByWorld.set(w, { ...audioManifest, ...Object.fromEntries(Object.entries(postStoryAudio.bindings[destination] || {}).map(([id, binding]) => [id, binding.existing ? audioManifest[binding.existing] : postStoryAudio.rows[binding.row]])) });
}
function language(id, world, bank = definitions) {
  const values = bank.get(id) || [];
  const row = values[0];
  if (!row) return null;
  const canonicalId = id === 'caUnderstood' ? 'mhUnderstood' : COASTAL_BOATYARD_AUDIO_REUSES[id] || id;
  const model = audioByWorld.get(world)?.[canonicalId];
  const original = model ? 'public/' + (model.destination || 'assets/opening/audio/' + model.file) : null;
  const replacement = original && generatedReplacement(original);
  const audioArabic = replacement?.text || model?.ar;
  const convert = value => {
    const same = values.filter(v => v.ar === value.ar);
    const mismatch = audioArabic && value.ar.normalize('NFC').trim() !== audioArabic.normalize('NFC').trim();
    return { id, arabic: value.ar, transliteration: value.tr || same.find(v => v.tr)?.tr || null,
      english: clean(value.en) || clean(same.find(v => v.en)?.en) || (!mismatch ? clean(model?.en) : null),
      audio: replacement ? 'public/' + replacement.file : original, review: 'native-pending', sources: [...new Set(value.sources)],
      ...(mismatch ? { audioText: { arabic: audioArabic, english: clean(model?.en), review: 'native-pending' }, gaps: ['The playback registry text differs from this language definition. Both are retained.'] } : {}),
    };
  };
  const out = convert(row);
  const variants = values.filter(v => v.ar !== row.ar || v.en && row.en && v.en !== row.en || v.tr && row.tr && v.tr !== row.tr);
  if (variants.length) out.variants = variants.map(convert);
  return out;
}
function addWord(place, id) {
  place.wordReferences ||= [];
  if (!place.wordReferences.includes(id)) place.wordReferences.push(id);
  const word = language(id, place.world);
  if (word && !place.words.some(w => w.id === id)) place.words.push(word);
}
function person(place, id, name) {
  let row = place.people.find(p => p.id === id);
  if (!row) { row = { id, name: clean(name) || id, role: null, wants: null, lines: [], sources: [] }; place.people.push(row); }
  return row;
}
function addLine(place, speaker, id, source) {
  const line = language(id, place.world, lineDefinitions) || language(id, place.world);
  if (!speaker || !id) return;
  if (!line) {
    const gap = 'Missing language definition: ' + id;
    if (!place.gaps.includes(gap)) place.gaps.push(gap);
    return;
  }
  if (!speaker.lines.some(l => l.id === line.id && l.arabic === line.arabic)) speaker.lines.push({ ...line, sources: [...new Set([...line.sources, source])] });
}
function talkPlace(talk) {
  if (places.has(talk?.map)) return places.get(talk.map);
  const matches = [...places.values()].filter(p => p.people.some(person => person.id === talk?.person));
  return matches.length === 1 ? matches[0] : null;
}
function refs(value, bank, result = new Set()) {
  if (typeof value === 'string' && bank.has(value)) result.add(value);
  else if (Array.isArray(value)) for (const v of value) refs(v, bank, result);
  else if (value && typeof value === 'object') for (const [key, v] of Object.entries(value)) {
    if (!['ar', 'en', 'tr', 'source', 'review'].includes(key)) refs(v, bank, result);
  }
  return result;
}
for (const place of places.values()) for (const thing of place.things) for (const id of thing.words) addWord(place, id);
for (const source of sources) for (const [key, value] of Object.entries(source.module)) {
  if (key.endsWith('_STUDY') && value) for (const [map, study] of Object.entries(value)) {
    const place = places.get(map); if (!place) continue;
    if (!place.purpose) place.purpose = clean(study.title);
    for (const id of study.words || []) addWord(place, id);
  }
}

// Conversation functions are sampled using their own fresh state, declared phases
// and variants. Unsampled branches stay in the unassigned language lists.
for (const source of sources) {
  const fresh = Object.entries(source.module).find(([key, value]) => key.startsWith('fresh') && typeof value === 'function');
  const conversation = Object.entries(source.module).filter(([key, value]) => /Conversation$/.test(key) && typeof value === 'function');
  if (!fresh || !conversation.length) continue;
  let initial;
  try { initial = fresh[1](); } catch { continue; }
  if (!initial || typeof initial !== 'object') continue;
  const phases = new Set([initial.phase]);
  const variants = new Set([initial.variant]);
  for (const [key, value] of source.declarations.flatMap(module => Object.entries(module))) {
    if (key.endsWith('_PHASES') && Array.isArray(value)) for (const phase of value) phases.add(phase);
    if (key.endsWith('_VARIANTS') && Array.isArray(value)) for (const variant of value) variants.add(variant);
  }
  for (const match of source.text.matchAll(/['"]([\w-]+)['"]\s*:\s*\{\s*id\s*:/g)) phases.add(match[1]);
  for (const match of source.text.matchAll(/\.phase\s*===?\s*['"]([\w-]+)['"]/g)) phases.add(match[1]);
  for (const match of source.text.matchAll(/\.variant\s*===?\s*['"]([\w-]+)['"]/g)) variants.add(match[1]);
  for (const match of source.text.matchAll(/\[([^\]]+)\]\.includes\(\w+\.variant\)/g)) {
    for (const value of match[1].matchAll(/['"]([\w-]+)['"]/g)) variants.add(value[1]);
  }
  const samples = [];
  const demoFile = 'src/data/oasis/' + source.stem + 'Demo.js';
  if (existsSync(path.join(root, demoFile))) {
    const demo = await import(pathToFileURL(path.join(root, demoFile)));
    const preset = demo[source.stem + 'DemoMoment'];
    const moments = Object.entries(demo).find(([key]) => key.endsWith('_DEMO_MOMENTS'))?.[1];
    const ids = Array.isArray(moments) ? moments.map(m => m.id) : Object.keys(moments || {});
    if (preset) for (const id of ids) for (const variant of variants) {
      let state;
      try { state = variant === null || variant === undefined ? preset(id) : preset(id, variant); } catch { continue; }
      if (state) samples.push({ state, origin: demoFile + '#' + id });
    }
  }
  if (!samples.length) for (const phase of phases) for (const variant of variants) samples.push({ state: { ...structuredClone(initial), phase, variant }, origin: 'declared-phase-sample' });
  for (const [key, getConversation] of conversation) for (const { state, origin } of samples) {
    const { phase, variant } = state;
    let talk;
    try { talk = getConversation(structuredClone(state)); } catch { continue; }
    const place = talkPlace(talk);
    if (!place || !Array.isArray(talk?.turns)) continue;
    const npc = talk.person && person(place, talk.person);
    const location = source.file + '#' + key;
    if (npc && talk.brief && !npc.wants) npc.wants = clean(talk.brief);
    if (!place.purpose && talk.brief) place.purpose = clean(talk.brief);
    for (const id of refs(talk, definitions)) addWord(place, id);
    for (const id of talk.words || []) addWord(place, id);
    for (const [index, turn] of talk.turns.entries()) {
      const beatId = `${source.stem}:${phase}:${variant ?? 'default'}:${index}`;
      if (place.story.some(b => b.id === beatId)) continue;
      place.story.push({ id: beatId, order: index, phase, variant: variant ?? null,
        person: talk.person || null, prompt: turn.prompt || null, answer: turn.answer || null,
        choices: turn.choices || [], after: talk.after || talk.next || null, requires: [], sets: [],
        words: [...refs(turn, definitions)], source: location, stateSource: origin, gaps: ['State effects need extraction from the event reducer.'],
      });
      addLine(place, npc, turn.prompt, location);
      if (turn.repeat) addLine(place, npc, turn.repeat, location);
      for (const id of turn.choices || []) addLine(place, person(place, 'player', 'The player'), id, location);
    }
  }
  for (const [key, getReadings] of Object.entries(source.module).filter(([key, value]) => key.endsWith('Readings') && typeof value === 'function')) {
    for (const { state, origin } of samples) {
      let readings;
      try { readings = getReadings(structuredClone(state)); } catch { continue; }
      if (!Array.isArray(readings)) continue;
      for (const reading of readings) {
        const place = places.get(reading.map);
        if (!place || !reading.object) continue;
        let thing = place.things.find(t => t.id === reading.object);
        if (!thing) { thing = { id: reading.object, description: clean(reading.hint), words: [], activity: 'reading' }; place.things.push(thing); }
        thing.lines ||= [];
        for (const id of reading.models || []) addLine(place, thing, id, source.file + '#' + key);
        for (const id of reading.words || []) { addWord(place, id); if (!thing.words.includes(id)) thing.words.push(id); }
        const id = source.stem + ':reading:' + reading.id + ':' + (state.variant || 'default');
        if (!place.story.some(b => b.id === id)) place.story.push({ id, prompt: clean(reading.hint), answer: reading.answer || null, choices: reading.models || [], requires: [], sets: [], words: reading.words || [], source: source.file + '#' + key, stateSource: origin, gaps: ['Reading availability and completion effects still need mapping.'] });
      }
    }
  }
}

// Earlier districts expose one turn at a time, indexed by their completed orders.
// The speaker comes from the screen's existing actor prop, never from a guess.
for (const source of sources) {
  if (Object.keys(source.module).some(key => key.endsWith('Conversation'))) continue;
  const fresh = Object.entries(source.module).find(([key, value]) => key.startsWith('fresh') && typeof value === 'function');
  const turn = Object.entries(source.module).find(([key, value]) => key.endsWith('Turn') && typeof value === 'function');
  const selector = source.text.match(/([A-Z_]+)\[s\.(\w+)\.length\]/);
  const orders = selector && source.module[selector[1]];
  if (!fresh || !turn || !Array.isArray(orders)) continue;
  const screen = 'src/components/Opening/' + source.stem[0].toUpperCase() + source.stem.slice(1) + 'Moment.jsx';
  if (!existsSync(path.join(root, screen))) continue;
  const screenText = await read(screen);
  const fixedActor = screenText.match(/<ModelledExchange\b[^>]*\bactor="([^"]+)"/)?.[1];
  const usesOrderPerson = /<ModelledExchange\b[^>]*\bactor=\{\w+\.person\}/.test(screenText);
  for (const [index, order] of orders.entries()) {
    const actor = fixedActor || (usesOrderPerson ? order.person : null);
    if (!actor) continue;
    const candidates = [...places.values()].flatMap(place => place.people.filter(p => (p.id === actor || p.name === actor) && (!source.maps.size || source.maps.has(place.id))).map(speaker => ({ place, speaker })));
    if (candidates.length !== 1) continue;
    const { place, speaker } = candidates[0], state = fresh[1]();
    state[selector[2]] = orders.slice(0, index).map(o => o.id);
    if (order.cue && !speaker.wants) speaker.wants = clean(order.cue);
    if (order.cue && !place.purpose) place.purpose = clean(order.cue);
    const words = Object.entries(source.module).filter(([key, value]) => key.endsWith('_TALK_WORDS') && Array.isArray(value)).flatMap(([, value]) => value);
    for (const id of words) addWord(place, id);
    for (let n = 0; n < 100; n++) {
      const spec = turn[1]({ ...state, turn: n });
      if (!spec) break;
      const location = source.file + '#' + turn[0];
      addLine(place, speaker, spec.prompt, location);
      if (spec.repeat) addLine(place, speaker, spec.repeat, location);
      for (const id of spec.choices || []) addLine(place, person(place, 'player', 'The player'), id, location);
      place.story.push({ id: source.stem + ':' + order.id + ':' + n, order: n, person: speaker.id, prompt: spec.prompt, answer: spec.answer, choices: spec.choices || [], requires: [], sets: [], words, source: location, speakerSource: screen, condition: selector[2] + '.length === ' + index, gaps: ['State effects need extraction from the event reducer.'] });
    }
  }
}
for (const source of sources) for (const [key, rows] of Object.entries(source.module)) {
  if (!key.endsWith('_VISITORS') || !Array.isArray(rows)) continue;
  for (const visitor of rows) {
    const place = talkPlace({ person: visitor.id });
    if (!place || !visitor.request) continue;
    const location = source.file + '#' + key + '.' + visitor.id;
    addLine(place, person(place, visitor.id), visitor.request, location);
    if (visitor.answer) addLine(place, person(place, 'player', 'The player'), visitor.answer, location);
  }
}

// The garden keeps main and return dialogue in separate state leaves. Its own
// target selector supplies the existing speaker or readable object for each beat.
for (const scope of ['main', 'returns']) for (const index of scope === 'main' ? [0] : [0, 1]) {
  const phases = scope === 'main' ? GARDEN_OF_HARMONY_PHASES : GARDEN_OF_HARMONY_RETURN_PHASES;
  for (const [order, phase] of phases.entries()) {
    const state = freshGardenOfHarmony();
    state[scope].phase = phase; state[scope].index = index;
    const target = gardenOfHarmonyTarget(state, scope), place = places.get(target.map);
    if (!place) continue;
    const objective = clean(gardenOfHarmonyObjective(state, scope));
    place.purpose ||= objective;
    const source = 'src/data/oasis/gardenOfHarmonyState.js#' + scope + '.' + phase;
    let speaker = place.people.find(p => p.id === target.id);
    if (!speaker) {
      speaker = place.things.find(t => t.id === target.id);
      if (!speaker) { speaker = { id: target.id, description: objective, words: [], activity: 'garden-remembered-stories' }; place.things.push(speaker); }
    }
    speaker.lines ||= [];
    const talk = gardenOfHarmonyConversation(state, scope);
    for (const id of GARDEN_OF_HARMONY_WORD_IDS) addWord(place, id);
    const turns = talk?.turns || [];
    for (const turn of turns) {
      addLine(place, speaker, turn.prompt, source);
      for (const id of turn.choices) addLine(place, person(place, 'player', 'The player'), id, source);
    }
    if (scope === 'main' && GARDEN_OF_HARMONY_READINGS[phase]) addLine(place, speaker, GARDEN_OF_HARMONY_READINGS[phase], source);
    place.story.push({ id: 'garden:' + scope + ':' + index + ':' + phase, order, prompt: objective,
      person: place.people.includes(speaker) ? target.id : null, thing: place.things.includes(speaker) ? target.id : null,
      requires: [], sets: [], words: GARDEN_OF_HARMONY_WORD_IDS, turns, source,
      targetSource: 'src/data/oasis/gardenOfHarmonyScene.js#gardenOfHarmonyTarget',
      gaps: ['Work inputs, phase prerequisites and completion effects still need mapping.'],
    });
  }
}
// Continuing-life requests are attached to their authored plan objects.
for (const [id, path] of Object.entries(CONTINUING_LIFE_PATHS)) {
  const place = places.get(path.map);
  if (!place) continue;
  const source = 'src/data/oasis/continuingLifeLines.js#CONTINUING_LIFE_PATHS.' + id;
  let thing = place.things.find(t => t.id === path.target);
  if (!thing) { thing = { id: path.target, description: clean(path.name), activity: 'plan', words: [] }; place.things.push(thing); }
  thing.lines ||= [];
  for (const word of CONTINUING_LIFE_TALK_WORDS[id]) { addWord(place, word); if (!thing.words.includes(word)) thing.words.push(word); }
  for (const phase of ['requests', 'ack']) for (const [order, turn] of path[phase].entries()) {
    addLine(place, thing, turn.prompt, source);
    for (const line of turn.choices) addLine(place, person(place, 'player', 'The player'), line, source);
    place.story.push({ id: 'continuing-life:' + id + ':' + phase + ':' + order, order, phase, prompt: turn.prompt, answer: turn.answer, choices: turn.choices, requires: [], sets: [], words: CONTINUING_LIFE_TALK_WORDS[id], source, gaps: ['Work actions, acknowledgements and state effects still need mapping.'] });
  }
}

// The opening's branch conditions and phrase IDs are directly declared in this screen.
const openingSource = 'src/components/Opening/OpeningNormalMoment.jsx';
for (const [map, speakerId, lineIds] of [
  ['downstairs', 'umm', ['sabah']],
  ['downstairs', 'player', ['sabahReply', 'shukran']],
  ['bakery', 'fatima', ['salam', 'maadha', 'hadhaKhubz']],
  ['bakery', 'player', ['salamReply', 'sabahReply', 'wantBread', 'wantWater', 'shukranJazilan']],
  ['village', 'tariq', ['tariqTrial']],
]) {
  const place = places.get(map), speaker = person(place, speakerId, speakerId === 'player' ? 'The player' : undefined);
  for (const id of lineIds) { addLine(place, speaker, id, openingSource); addWord(place, id); }
}
person(places.get('downstairs'), 'umm').wants = "Bring a loaf from Fatima's bakery, east of our door.";
for (const [map, id, prompt, requires, sets] of [
  ['downstairs', 'greet-mum', "Answer Mum's good morning", [], ['metMum']],
  ['downstairs', 'bread-errand', "Bring a loaf from Fatima's bakery, east of our door.", ['metMum'], ['errand']],
  ['bakery', 'greet-fatima', "Answer Fatima's greeting", [], ['greetedFatima']],
  ['bakery', 'take-bread', 'Take the bread home', ['greetedFatima'], ['bread']],
  ['downstairs', 'deliver-bread', 'Give Mum the bread', ['metMum', 'bread'], ['delivered']],
].reverse()) places.get(map).story.unshift({ id, prompt, requires, sets, words: id.includes('bread') ? ['khubz'] : [], source: openingSource });

const story = await json('src/data/oasis/campaignCompleteStoryConnectionCatalog.json');
const storyPlaces = await json('src/data/oasis/campaignCompleteStoryConnectionPlacement.json');
for (const episode of Object.values(story.episodes)) {
  const targets = storyPlaces.episodes[episode.id];
  if (!targets) continue;
  for (const [index, step] of episode.steps.entries()) {
    const target = targets[step.role], place = places.get(target?.map);
    if (!place) continue;
    const source = 'src/data/oasis/campaignCompleteStoryConnectionCatalog.json#episodes.' + episode.id;
    const required = index ? [`storyConnection.episodes.${episode.id}.receipts.length=${index}`] : (episode.prerequisites || []).map(id => `storyConnection.episodes.${id}.receipts.length=${story.episodes[id]?.steps.length}`);
    place.story.push({ id: episode.id + ':' + step.id, order: index, title: clean(episode.title),
      prompt: clean(step.prompt), choices: step.options.map(o => ({ id: o.id, label: clean(o.label), outcome: clean(o.outcome) })),
      answer: step.answer || null, model: step.model || null, requires: required,
      sets: [`storyConnection.episodes.${episode.id}.receipts.length=${index + 1}`], words: [], source,
    });
    if (!place.purpose) place.purpose = clean(episode.work?.accepted) || clean(step.prompt);
    if (step.role === 'artifact') {
      let thing = place.things.find(t => t.id === target.id);
      if (!thing) { thing = { id: target.id, description: clean(target.name), words: [], lines: [], activity: 'story' }; place.things.push(thing); }
      thing.lines ||= [];
      addLine(place, thing, step.model, source);
    } else {
      const speaker = person(place, target.id, target.name);
      speaker.role ||= step.role;
      speaker.wants ||= clean(episode.work?.accepted);
      addLine(place, speaker, step.model, source);
    }
  }
}

for (const [id, trial] of Object.entries(NATIVE_TRIALS)) {
  // Arrival's mentor button is registered directly by CoastalArrivalMoment.
  const place = places.get(NATIVE_TRIAL_MOMENTS[id]?.map || (id === 'coastalArrival' ? 'harbourlookout' : null));
  if (!place) continue;
  place.trial = { id, title: clean(trial.title), words: trial.words || [],
    requires: [...new Set([...(trial.requires || []), ...(trial.gate ? [trial.gate] : [])])],
    sets: trial.fact ? [trial.fact] : [], unlocks: clean(trial.after), strengthRequired: trial.strong ?? null,
    questions: (trial.words || []).map(wordId => ({ wordId, answerWordId: wordId,
      arabic: NATIVE_WORDS[wordId]?.ar || null, english: clean(NATIVE_WORDS[wordId]?.en), review: 'native-pending' })),
    source: 'src/data/oasis/districtTrials.js#NATIVE_TRIALS.' + id,
    ...(id === 'coastalArrival' ? { locationSource: 'src/components/Opening/CoastalArrivalMoment.jsx#quayaminmentor' } : {}),
    questionMode: 'The game chooses listening or reading from the saved learning profile.',
  };
  for (const word of trial.words || []) addWord(place, word);
}

// These are real assignments, but their exact story moments still need mapping.
const openingReducer = await read('src/store/slices/openingSlice.js');
// The same reducer accepts these payload keys and writes payload + 'Ready'.
const integration = openingReducer.match(/rememberCoastalPlayerIntegration\(state,\{payload\}\)\{const before=\{([^}]+)\}\[payload\]/);
if (!integration) throw Error('The integration flag reducer has changed; update its catalogue extraction.');
for (const match of integration[1].matchAll(/(\w+):'([^']+)'/g)) {
  const [, id, before] = match, flag = id + 'Ready';
  const place = [...places.values()].find(p => p.trial?.requires.includes(flag));
  if (place) worlds.get(place.world).unplacedStoryEffects.push({ id: 'remember-' + id, requires: [before + 'Passed'], sets: [flag],
    condition: 'state.facts.' + before + 'Passed',
    source: 'src/store/slices/openingSlice.js#rememberCoastalPlayerIntegration',
    gaps: ['The exact moment within the district still needs mapping.'],
  });
}
for (const match of openingReducer.matchAll(/\.facts\.([a-zA-Z_]\w*)\s*=\s*true\b/g)) {
  const flag = match[1];
  if ([...places.values()].some(p => p.story.some(b => b.sets.includes(flag)) || p.trial?.sets.includes(flag))) continue;
  const place = [...places.values()].find(p => p.trial?.requires.includes(flag) || p.connections.some(c => c.requires.includes(flag)));
  const world = worlds.get(place?.world || 'oasis_village');
  if (world.unplacedStoryEffects.some(e => e.sets.includes(flag))) continue;
  world.unplacedStoryEffects.push({ sets: [flag], source: 'src/store/slices/openingSlice.js:' + (openingReducer.slice(0, match.index).split('\n').length), gap: 'The assignment exists; its place and story order still need mapping.' });
}

// Preserve unplaced language once, instead of assigning a line to an invented speaker.
const assignedWords = new Set([...places.values()].flatMap(p => p.words.map(w => w.id)));
const assignedLines = new Set([...places.values()].flatMap(p => [...p.people.flatMap(person => person.lines.map(line => line.id)), ...p.things.flatMap(thing => (thing.lines || []).map(line => line.id))]));
function sourceWorld(values) {
  for (const row of values) for (const location of row.sources) {
    const source = sources.find(s => location.startsWith(s.file + '#'));
    const map = source && [...source.maps][0];
    if (map) return places.get(map).world;
  }
  return null;
}
for (const [bank, assigned, field] of [[definitions, assignedWords, 'unassignedWords'], [lineDefinitions, assignedLines, 'unassignedLines']]) {
  for (const [id, values] of bank) if (!assigned.has(id)) {
    const world = sourceWorld(values);
    worlds.get(world || 'oasis_village')[field].push({ ...language(id, world || 'oasis_village', bank), world,
      gap: world ? 'The exact place and speaker have not been extracted.' : 'The world, place and speaker have not been extracted.',
    });
  }
}
// Keep actual doorway traversal order inside each world. Unreached places remain
// at the end and are reported by content:check, never given fabricated paths.
const order = new Map(), queue = ['bedroom'];
for (let i = 0; i < queue.length; i++) {
  const id = queue[i]; if (order.has(id) || !places.has(id)) continue;
  order.set(id, order.size);
  queue.push(...places.get(id).connections.map(c => c.to));
}
for (const world of worlds.values()) {
  world.places.sort((a, b) => (order.get(a.id) ?? Infinity) - (order.get(b.id) ?? Infinity) || a.id.localeCompare(b.id));
  for (const place of world.places) {
    if (!place.purpose) place.gaps.push('The purpose has not been extracted.');
    for (const person of place.people) {
      person.lines.sort((a, b) => a.id.localeCompare(b.id));
      if (!person.role || !person.wants) person.gaps = ['Role or request is not supplied by the compiled place.'];
    }
  }
  const folder = path.join(root, 'src/content', world.id);
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(path.join(folder, 'world.json'), JSON.stringify(world, null, 2) + '\n');
}
console.log(`Extracted ${worlds.size} worlds, ${places.size} places, ${definitions.size} word IDs and ${lineDefinitions.size} line IDs. Catalogue remains partial; run content:check for unresolved references.`);
