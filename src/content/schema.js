// The catalogue is independent of the game and never changes a player's save.
// Null descriptive fields mean the source has not supplied that information.
export const CONTENT_SCHEMA = Object.freeze({
  version: 1,
  world: ['id', 'name', 'order', 'places', 'unassignedWords', 'unassignedLines'],
  place: ['id', 'name', 'nameArabic', 'world', 'district', 'purpose', 'connections', 'people', 'things', 'words', 'story', 'trial'],
  person: ['id', 'name', 'role', 'wants', 'lines'],
  word: ['id', 'arabic', 'transliteration', 'english', 'audio', 'review', 'sources'],
  line: ['id', 'arabic', 'transliteration', 'english', 'audio', 'review', 'sources'],
});

export function validateCatalogue(worlds, { start = 'bedroom', fileExists } = {}) {
  const errors = [];
  const add = (code, location, message) => errors.push({ code, location, message });
  const places = new Map(), definitions = new Map(), flags = new Set(), worldIds = new Set();
  const rows = [], requirements = [], audio = new Set();
  const list = value => Array.isArray(value) ? value : [];
  const array = (value, location) => {
    if (Array.isArray(value)) return value;
    add('schema', location, 'Expected a list.');
    return [];
  };
  const fields = (row, names, location) => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) {
      add('schema', location, 'Expected an object.');
      return false;
    }
    for (const key of names) if (!Object.hasOwn(row, key)) add('schema', location, 'Missing field: ' + key);
    return true;
  };
  function language(row, kind, location) {
    if (!fields(row, CONTENT_SCHEMA[kind], location)) return;
    if (typeof row.id !== 'string' || !row.id || typeof row.arabic !== 'string' || !row.arabic) {
      add('schema', location, 'A language entry needs an ID and Arabic text.');
      return;
    }
    if (row.review !== 'native-pending') add('review', location, 'Copied Arabic must remain native-pending.');
    for (const key of ['english', 'transliteration']) if (row[key] !== null && typeof row[key] !== 'string') add('schema', location, key + ' must be text or null.');
    if (row.audio !== null) {
      if (typeof row.audio !== 'string' || !row.audio.startsWith('public/') || row.audio.split('/').includes('..')) {
        add('audio-path', location, 'Audio must use a local public path.');
      } else if (!audio.has(row.audio)) {
        audio.add(row.audio);
        if (typeof fileExists !== 'function') add('audio-check-unavailable', location, 'Supply fileExists to check audio.');
        else if (!fileExists(row.audio)) add('missing-audio', location, 'Missing audio: ' + row.audio);
      }
    }
    if (kind === 'word') {
      const text = row.arabic.normalize('NFC').trim();
      const earlier = definitions.get(row.id);
      if (earlier && earlier !== text) add('word-conflict', location, 'Different Arabic definitions for word: ' + row.id);
      else definitions.set(row.id, text);
    }
    for (const variant of list(row.variants)) language({ ...row, ...variant, variants: [] }, kind, location + ':variant');
  }
  function requireFlags(value, location) {
    for (const flag of list(value)) requirements.push({ flag, location });
  }
  function effect(row, location) {
    if (!fields(row, ['sets'], location)) return;
    for (const flag of array(row.sets, location + ':sets')) flags.add(flag);
    requireFlags(row.requires, location);
  }
  for (const world of array(worlds, 'catalogue')) {
    if (!fields(world, CONTENT_SCHEMA.world, 'world')) continue;
    if (typeof world.id !== 'string' || !world.id || worldIds.has(world.id)) add('world-id', world.id, 'Invalid or duplicate world ID.');
    worldIds.add(world.id);
    if (world.schemaVersion !== CONTENT_SCHEMA.version) add('schema', world.id, 'Unsupported catalogue version.');
    for (const flag of list(world.initialFlags)) flags.add(flag);
    for (const row of list(world.unplacedStoryEffects)) effect(row, world.id + ':unplacedStoryEffect');
    for (const word of array(world.unassignedWords, world.id + ':unassignedWords')) language(word, 'word', world.id);
    for (const line of array(world.unassignedLines, world.id + ':unassignedLines')) language(line, 'line', world.id);
    for (const place of array(world.places, world.id + ':places')) {
      if (!fields(place, CONTENT_SCHEMA.place, world.id)) continue;
      if (typeof place.id !== 'string' || !place.id || places.has(place.id)) add('place-id', place.id, 'Invalid or duplicate place ID.');
      places.set(place.id, place);
      rows.push(place);
      if (place.world !== world.id) add('world-id', place.id, 'Place belongs to a different world.');
      for (const word of array(place.words, place.id + ':words')) language(word, 'word', place.id);
      for (const person of array(place.people, place.id + ':people')) {
        if (!fields(person, CONTENT_SCHEMA.person, place.id)) continue;
        for (const line of array(person.lines, place.id + ':' + person.id)) language(line, 'line', place.id + ':' + person.id);
      }
      for (const thing of array(place.things, place.id + ':things')) {
        if (!fields(thing, ['id', 'words'], place.id + ':thing')) continue;
        for (const line of list(thing?.lines)) language(line, 'line', place.id + ':' + thing.id);
      }
      for (const beat of array(place.story, place.id + ':story')) {
        effect(beat, place.id + ':' + beat?.id);
      }
      if (place.trial) {
        for (const flag of list(place.trial.sets)) flags.add(flag);
        requireFlags(place.trial.requires, place.id + ':trial');
      }
    }
  }
  function wordReference(id, location) {
    if (typeof id !== 'string' || !definitions.has(id)) add('undefined-word', location, 'Word used without a definition: ' + id);
  }
  const edges = new Map(rows.map(place => [place.id, []]));
  for (const place of rows) {
    for (const id of list(place.wordReferences)) wordReference(id, place.id);
    for (const door of array(place.connections, place.id + ':connections')) {
      if (!places.has(door?.to)) add('missing-place', place.id, 'Connection leads to an absent place: ' + door?.to);
      else edges.get(place.id).push(door.to);
      requireFlags(door?.requires, place.id + ':' + door?.id);
    }
    for (const thing of array(place.things, place.id + ':things')) {
      for (const id of list(thing?.words)) wordReference(id, place.id + ':' + thing?.id);
      for (const line of list(thing?.lines)) for (const id of list(line?.words)) wordReference(id, place.id + ':' + thing?.id);
    }
    for (const person of list(place.people)) for (const line of list(person?.lines)) {
      for (const id of list(line?.words)) wordReference(id, place.id + ':' + line?.id);
    }
    for (const beat of list(place.story)) for (const id of list(beat?.words)) wordReference(id, place.id + ':' + beat?.id);
    for (const id of list(place.trial?.words)) wordReference(id, place.id + ':trial');
    for (const q of list(place.trial?.questions)) {
      wordReference(q?.wordId, place.id + ':trial');
      wordReference(q?.answerWordId, place.id + ':trial');
    }
  }
  for (const world of list(worlds)) for (const connection of list(world?.travel)) {
    if (!places.has(connection?.to)) add('missing-place', world.id, 'Travel leads to an absent place: ' + connection?.to);
    else for (const place of list(world.places)) edges.get(place?.id)?.push(connection.to);
    requireFlags(connection?.requires, world.id + ':travel');
  }
  for (const { flag, location } of requirements) if (!flags.has(flag)) add('unset-flag', location, 'Required flag has no recorded setter: ' + flag);
  const seen = new Set(), queue = [start];
  if (!places.has(start)) add('missing-start', start, 'The starting place does not exist.');
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i];
    if (seen.has(id) || !places.has(id)) continue;
    seen.add(id);
    queue.push(...edges.get(id));
  }
  for (const place of rows) if (!seen.has(place.id)) add('unreachable-place', place.id, 'No recorded path from ' + start + '.');
  return errors;
}
