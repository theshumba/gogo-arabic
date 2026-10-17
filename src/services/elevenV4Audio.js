import registry from '../data/opening/elevenV4Audio.json';

// Only completed, decoded clips enter this registry. Missing lines retain their existing audio.
export function generatedLine(speaker, language, text) {
  const id = registry.lookups[JSON.stringify([speaker || 'Narrator', language, text])];
  return registry.clips[id] || null;
}

export function generatedReplacement(target) {
  return registry.clips[registry.replacements[target]] || null;
}
