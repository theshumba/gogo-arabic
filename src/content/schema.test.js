import { describe, it, expect } from 'vitest';
import { validateCatalogue } from './schema.js';
import { WORDS } from '../../experiments/five/shared/data.js';

const word = () => ({ id: 'kitab', arabic: WORDS.kitab.ar, transliteration: WORDS.kitab.tr, english: WORDS.kitab.en, audio: null, review: 'native-pending', sources: ['experiments/five/shared/data.js#WORDS.kitab'] });
const place = id => ({ id, name: id, nameArabic: null, world: 'oasis', district: 'village', purpose: null, connections: [], people: [], things: [], words: [], story: [], trial: null });
function fixture() {
  const bedroom = place('bedroom'), village = place('village');
  bedroom.words.push(word());
  bedroom.connections.push({ id: 'door', to: 'village', requires: ['ready'] });
  bedroom.story.push({ id: 'wake', requires: [], sets: ['ready'] });
  village.things.push({ id: 'book', words: ['kitab'] });
  return [{ schemaVersion: 1, id: 'oasis', name: 'Oasis', order: 0, initialFlags: [], places: [bedroom, village], unassignedWords: [], unassignedLines: [] }];
}
const codes = worlds => validateCatalogue(worlds).map(e => e.code);

describe('content catalogue validation', () => {
  it('accepts a connected source catalogue with a defined word and story flag', () => expect(validateCatalogue(fixture())).toEqual([]));
  it('rejects doors leading to absent places', () => {
    const data = fixture(); data[0].places[0].connections[0].to = 'absent';
    expect(codes(data)).toContain('missing-place');
  });
  it('rejects undefined teaching words, including trial answers', () => {
    const data = fixture(); data[0].places[1].things[0].words = ['absent'];
    data[0].places[1].trial = { questions: [{ wordId: 'kitab', answerWordId: 'absent' }] };
    expect(codes(data).filter(c => c === 'undefined-word')).toHaveLength(2);
  });
  it('allows the same word in several places and rejects different Arabic under one ID', () => {
    const data = fixture(); data[0].places[1].words.push(word());
    expect(codes(data)).not.toContain('word-conflict');
    data[0].places[1].words[0].arabic = WORDS.bab.ar;
    expect(codes(data)).toContain('word-conflict');
  });
  it('checks retained source variants instead of silently accepting the preferred definition', () => {
    const data = fixture(); data[0].places[0].words[0].variants = [{ ...word(), arabic: WORDS.bab.ar }];
    expect(codes(data)).toContain('word-conflict');
  });
  it('checks character audio files and refuses paths outside public', () => {
    const data = fixture(); const line = { ...word(), audio: 'public/assets/missing.wav' };
    data[0].places[0].people = [{ id: 'speaker', name: 'Speaker', role: null, wants: null, lines: [line] }];
    expect(validateCatalogue(data, { fileExists: () => false }).map(e => e.code)).toContain('missing-audio');
    line.audio = 'public/../private.wav';
    expect(codes(data)).toContain('audio-path');
  });
  it('rejects required flags that are never set, but accepts initial and trial flags', () => {
    const data = fixture(); data[0].places[0].story = [];
    expect(codes(data)).toContain('unset-flag');
    data[0].initialFlags.push('ready'); expect(codes(data)).not.toContain('unset-flag');
    data[0].initialFlags = []; data[0].places[0].trial = { sets: ['ready'] };
    expect(codes(data)).not.toContain('unset-flag');
  });
  it('reports isolated places and isolated cycles', () => {
    const data = fixture(); const one = place('one'), two = place('two');
    one.connections = [{ to: 'two' }]; two.connections = [{ to: 'one' }];
    data[0].places.push(one, two);
    expect(codes(data).filter(c => c === 'unreachable-place')).toHaveLength(2);
  });
  it('accepts a path across worlds without inventing reverse doors', () => {
    const data = fixture(); const coast = place('coast'); coast.world = 'coast';
    data.push({ schemaVersion: 1, id: 'coast', name: 'Coast', order: 1, unassignedWords: [], unassignedLines: [], places: [coast] });
    data[0].places[1].connections = [{ to: 'coast' }];
    expect(validateCatalogue(data)).toEqual([]);
  });
  it('rejects missing fields, duplicate places, unsupported versions and missing starts', () => {
    const data = fixture(); delete data[0].places[0].name;
    data[0].schemaVersion = 2; data[0].places.push(place('village'));
    expect(codes(data)).toContain('schema'); expect(codes(data)).toContain('place-id');
    expect(validateCatalogue(data, { start: 'absent' }).map(e => e.code)).toContain('missing-start');
  });
  it('keeps copied Arabic pending native review', () => {
    const data = fixture(); data[0].places[0].words[0].review = 'approved';
    expect(codes(data)).toContain('review');
  });
  it('requires an explicit filesystem check when a line has audio', () => {
    const data = fixture(); data[0].places[0].words[0].audio = 'public/assets/model.wav';
    expect(codes(data)).toContain('audio-check-unavailable');
    expect(validateCatalogue(data, { fileExists: () => true })).toEqual([]);
  });
  it('checks travel destinations and their prerequisites separately from doors', () => {
    const data = fixture(); data[0].places.push(place('island'));
    data[0].travel = [{ to: 'island', requires: ['ready'] }];
    expect(validateCatalogue(data)).toEqual([]);
    data[0].travel[0] = { to: 'missing', requires: ['never-set'] };
    expect(codes(data)).toEqual(expect.arrayContaining(['missing-place', 'unset-flag', 'unreachable-place']));
  });
  it('records real setters even when their exact story location is still unknown', () => {
    const data = fixture(); data[0].places[0].story = [];
    data[0].unplacedStoryEffects = [{ sets: ['ready'], requires: ['earlier'] }];
    expect(codes(data)).toContain('unset-flag');
    data[0].initialFlags = ['earlier'];
    expect(validateCatalogue(data)).toEqual([]);
  });
  it('checks audio and word references on readable things as well as people', () => {
    const data = fixture(); data[0].places[1].things[0].lines = [{ ...word(), audio: 'public/assets/book.wav', words: ['absent'] }];
    const errors = validateCatalogue(data, { fileExists: () => false }).map(e => e.code);
    expect(errors).toEqual(expect.arrayContaining(['missing-audio', 'undefined-word']));
  });
  it('reports malformed nested rows instead of crashing the checker', () => {
    const data = fixture(), home = data[0].places[0];
    home.words.push(null); home.people.push(null); home.things.push(null); home.story.push(null);
    home.connections.push(null); home.trial = { questions: [null] };
    data[0].travel = [null]; data[0].unplacedStoryEffects = [null]; data.push(null);
    expect(() => validateCatalogue(data)).not.toThrow();
    expect(codes(data)).toContain('schema');
    expect(codes(null)).toContain('schema');
  });
});
